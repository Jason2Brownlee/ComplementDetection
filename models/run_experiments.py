"""T09 frozen packet. --plan is deterministic; --approved-run requires G3."""
import argparse
import gzip
import hashlib
import json
import math
import platform
import statistics
import sys
from fractions import Fraction as F
from pathlib import Path
from random import Random

import model as m

R = 4096
ALPHA = 0.05
L = 4
M, B = 4, 16
E01 = [(r, law, n) for r, law, sizes in (
    (3, 'uniform', (1, 5, 6, 12)),
    (2, 'uniform', (2, 3, 6, 7, 12)),
    (2, 'skew', (2, 3, 6, 7, 12)),
) for n in sizes]
E02 = [
    ('high', ('000',), 6),
    ('middle', ('000', '011', '101'), 2),
    ('low', ('000', '001', '010', '011', '100', '101'), 1),
]
K = len(E01) + 4 * len(E02)
EPS = math.sqrt(math.log(2 * K / ALPHA) / (2 * R))


def require(ok, message):
    if not ok:
        raise AssertionError(message)


def count_prediction(r, law, n):
    per_window = (2**r * (1-F(1, 2**r))**n if law == 'uniform' else
                  sum(math.comb(r, h)*(1-F(9**h, 10**r))**n for h in range(r+1)))
    return (L-r+1) * per_window


def weights(law):
    return [1 if law == 'uniform' else 9**x.count('1') for x in m.universe(L)]


def tail(n, j, p):
    return sum((math.comb(n, i)*p**i*(1-p)**(n-i)
                for i in range(j, n+1)), F(0))


def screening_prediction(sample, valid_count):
    # Independent integer-mask validity and first-match test costs.
    costs, survivors = [], set()
    for pos in range(2):
        for u in range(4):
            cost = 0
            for x in sample:
                cost += 1
                if ((int(x, 2) >> (1-pos)) & 3) == u:
                    break
            else:
                survivors.add((pos, format(u, '02b')))
            costs.append(cost)
    require(len(survivors) == valid_count, 'declared valid count')
    p = F(valid_count, 8)
    draws = sum((1-tail(j, M, p) for j in range(B)), F(0))
    return survivors, {
        'complete': tail(B, M, p),
        'draws': draws,
        'match_tests': draws * F(sum(costs), 8),
        'retained_entries': sum((tail(B, j, p) for j in range(1, M+1)), F(0)),
    }


def representation(sample, length, width):
    indexes, records = {}, {}
    for kind in ('observed', 'absent', 'bitmap'):
        index, counters = m.build_index(sample, length, width, kind)
        indexes[kind] = index
        records[kind] = dict(counters=counters, reachable_bytes=m.reachable_bytes(index))
    slots = (length-width+1)*2**width
    require(len(indexes['observed']) + len(indexes['absent']) == slots, 'counts')
    require(len(indexes['bitmap']) == slots, 'bitmap')
    return indexes, records


def exact_controls():
    cases = [
        ('correlated-r1', 2, 1, ('00', '11'), ('00', '11'), (0, 0, 0, 4)),
        ('correlated-r2', 2, 2, ('00', '11'), ('00', '11'), (0, 2, 0, 2)),
        ('incomplete', 2, 1, ('00', '11'), ('00',), (1, 2, 1, 1)),
        ('integrated', 3, 2, ('000', '011', '101'), ('000', '011', '101'), (0, 3, 0, 5)),
    ]
    out = []
    for name, length, width, known, sample, prediction in cases:
        idx, records = representation(sample, length, width)
        decisions, probes = {}, dict(observed=0, absent=0, bitmap=0)
        for x in m.universe(length):
            expected = not all(any(x[i:i+width] == s[i:i+width] for s in sample)
                               for i in range(length-width+1))
            results = {
                'observed': m.indexed_decision(x, idx['observed'], width, absent_index=False),
                'absent': m.indexed_decision(x, idx['absent'], width, absent_index=True),
                'bitmap': m.bitmap_decision(x, idx['bitmap'], width),
            }
            require(all(v[0] == expected for v in results.values()), name)
            require(len({v[1] for v in results.values()}) == 1, name + ' probes')
            for kind, (flag, count) in results.items():
                probes[kind] += count
            decisions[x] = results['observed'][0]
        evaluation = m.evaluate_predicate(length, known, decisions.__getitem__, education=sample)
        require(tuple(evaluation[k] for k in ('false_positives', 'true_positives',
                'heldout_false_positives', 'modeled_known_count')) == prediction, name)
        out.append(dict(case=name, length=length, width=width, known=known, sample=sample,
                        representations=records, decisions=decisions, probes=probes,
                        evaluation=evaluation))
    return out


def make_plan():
    count_cells, screen_cells = [], []
    for c, (r, law, n) in enumerate(E01):
        pred = count_prediction(r, law, n)
        require(pred == m.expected_absent(L, r, m.universe(L), weights(law), n), 'expectation')
        count_cells.append(dict(cell=c, length=L, width=r, law=law, n=n,
                                weights=weights(law), population=m.universe(L),
                                seed_base=1000000+10000*c,
                                expected_absent=str(pred)))
    for c, (name, sample, valid_count) in enumerate(E02):
        valid, pred = screening_prediction(sample, valid_count)
        require(valid == m.absent(sample, 3, 2), name + ' valid set')
        screen_cells.append(dict(cell=c, name=name, sample=sample, length=3, width=2,
                                 valid_count=valid_count, survival=str(F(valid_count, 8)),
                                 requested=M, budget=B, seed_base=2000000+10000*c,
                                 conditional_seed=3000000+c,
                                 prediction={k: str(v) for k, v in pred.items()}))
    return dict(protocol='T09-v1', repetitions=R, alpha=ALPHA, comparisons=K,
                normalized_halfwidth=EPS, E01=count_cells, E02=screen_cells,
                exact_controls=exact_controls())


def summary(values, prediction=None, bound=None):
    avg = statistics.mean(values)
    sd = statistics.stdev(values)
    out = dict(n=len(values), mean=avg, sd=sd, se=sd/math.sqrt(len(values)))
    if prediction is not None:
        half = EPS*bound
        out.update(prediction=str(prediction), halfwidth=half,
                   interval=[max(0, avg-half), min(bound, avg+half)],
                   within_tolerance=abs(avg-float(prediction)) <= half)
    return out


def dump(path, value):
    path.write_text(json.dumps(value, indent=2, sort_keys=True)+'\n', encoding='utf-8')


def execute(output, run_id, plan):
    output.mkdir(parents=True, exist_ok=False)
    root = Path(__file__).resolve().parent
    dump(output/'config.json', plan)
    dump(output/'metadata.json', dict(run_id=run_id, python=platform.python_version(),
         implementation=sys.implementation.name, platform=platform.platform(), command=sys.argv,
         sha256={name: hashlib.sha256((root/name).read_bytes()).hexdigest()
                 for name in ('model.py', 'test_model.py', 'run_experiments.py')}))
    reports = {'E01': [], 'E02': []}
    with gzip.open(output/'trials.jsonl.gz', 'wt', encoding='utf-8') as raw:
        def emit(row):
            raw.write(json.dumps(row, sort_keys=True)+'\n')

        for cfg in plan['E01']:
            r, n = cfg['width'], cfg['n']
            counts, storage = [], {k: [] for k in ('observed', 'absent', 'bitmap')}
            for j in range(R):
                seed = cfg['seed_base']+j
                sample = m.education_draws(cfg['population'], n, Random(seed), cfg['weights'])
                idx, records = representation(sample, L, r)
                count = len(idx['absent'])
                counts.append(count)
                for k in storage:
                    storage[k].append(records[k]['reachable_bytes'])
                emit(dict(experiment='E01', cell=cfg['cell'], trial=j, seed=seed,
                          sample=sample, absent_count=count, representations=records))
            slots = (L-r+1)*2**r
            reports['E01'].append(dict(cell=cfg['cell'],
                absent=summary(counts, F(cfg['expected_absent']), slots),
                reachable_bytes={k: summary(v) for k, v in storage.items()}))

        for cfg in plan['E02']:
            sample = cfg['sample']
            valid, _ = screening_prediction(sample, cfg['valid_count'])
            bounds = dict(complete=1, draws=B, match_tests=B*len(sample), retained_entries=M)
            values = {k: [] for k in bounds}
            storage = []
            rep, counters = m.conditional_sample(sample, 3, 2, M, Random(cfg['conditional_seed']))
            require(counters['complete'] and len(rep) == M and set(rep) <= valid, 'conditional')
            require((counters['window_updates'], counters['language_tests'],
                     counters['valid_list_entries'], counters['rank_draws']) ==
                    (2*len(sample), 8, len(valid), M), 'conditional counters')
            reports['E02'].append(dict(cell=cfg['cell'], conditional=dict(
                seed=cfg['conditional_seed'], repertoire=rep, counters=counters,
                reachable_bytes=m.reachable_bytes(rep))))
            for j in range(R):
                seed = cfg['seed_base']+j
                rep, counters = m.rejection(sample, 3, 2, M, B, Random(seed))
                require(set(rep) <= valid and len(rep) == counters['retained_entries'], 'rejection')
                require(counters['complete'] == (len(rep) == M), 'completion')
                require(counters['draws'] == B or counters['complete'], 'stop')
                for k, bound in bounds.items():
                    require(0 <= counters[k] <= bound, k)
                    values[k].append(int(counters[k]))
                size = m.reachable_bytes(rep)
                storage.append(size)
                emit(dict(experiment='E02', cell=cfg['cell'], trial=j, seed=seed,
                          repertoire=rep, counters=counters, reachable_bytes=size))
            reports['E02'][-1]['rejection'] = {
                k: summary(v, F(cfg['prediction'][k]), bounds[k]) for k, v in values.items()}
            reports['E02'][-1]['rejection_reachable_bytes'] = summary(storage)
    checks = [c['absent']['within_tolerance'] for c in reports['E01']]
    checks += [v['within_tolerance'] for c in reports['E02'] for v in c['rejection'].values()]
    require(len(checks) == K, 'comparison count')
    reports['within_all_tolerances'] = all(checks)
    dump(output/'summary.json', reports)
    print(f'{run_id}: {len(checks)} comparisons; all within tolerance: {all(checks)}')
    return 0 if all(checks) else 1


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument('--plan', action='store_true')
    group.add_argument('--approved-run', metavar='RUN_ID')
    parser.add_argument('--output', type=Path)
    args = parser.parse_args()
    if args.approved_run and args.output is None:
        parser.error('--approved-run requires --output')
    plan = make_plan()
    if args.plan:
        print(json.dumps(plan, indent=2, sort_keys=True))
        return 0
    return execute(args.output, args.approved_run, plan)


if __name__ == '__main__':
    sys.exit(main())