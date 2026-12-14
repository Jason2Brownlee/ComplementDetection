"""T08 exact verification, not E01/E02 experimental runs."""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import comb, prod
from random import Random
import unittest

from model import (universe, language, observed, absent, direct_alert,
                   complementary_alert, rejection, conditional_sample,
                   evaluate, evaluate_predicate, structural_holes,
                   build_index, bitmap_decision, indexed_decision, scan_decision,
                   reachable_bytes, education_draws, expected_absent,
                   opaque_search, opaque_success_probability)


class ScriptedRanks:
    """Supply exact equally likely rank paths; unused suffix allowed on stop."""
    def __init__(self, ranks):
        self.ranks = iter(ranks)
        self.calls = 0

    def randrange(self, stop):
        rank = next(self.ranks)
        if not 0 <= rank < stop:
            raise AssertionError((rank, stop))
        self.calls += 1
        return rank


def strings(length):
    return tuple(format(x, f'0{length}b') for x in range(2**length))


def mask_match(x, i, u, length, width):
    return ((x >> (length - width - i)) & (2**width - 1)) == u


def exact_rate(count, total):
    return F(count, total) if total else None


class ReferenceChecks(unittest.TestCase):
    def test_every_small_training_subset(self):
        cases = 0
        for length in (1, 2, 3):
            objects = strings(length)
            self.assertEqual(universe(length), objects)
            for size in range(len(objects) + 1):
                for sample_ids in combinations(range(len(objects)), size):
                    sample = tuple(objects[j] for j in sample_ids)
                    for width in range(1, length + 1):
                        cases += 1
                        t = length - width + 1
                        candidates = tuple(product(range(t), range(2**width)))
                        valid = [(i, u) for i, u in candidates
                                 if all(not mask_match(j, i, u, length, width)
                                        for j in sample_ids)]
                        as_chunk = lambda d: (d[0], format(d[1], f'0{width}b'))
                        self.assertEqual(language(length, width), tuple(map(as_chunk, candidates)))
                        missing = frozenset(map(as_chunk, valid))
                        self.assertEqual(absent(sample, length, width), missing)
                        self.assertEqual(observed(sample, length, width),
                                         frozenset(map(as_chunk, candidates)) - missing)
                        seen, sc = build_index(sample, length, width, 'observed')
                        negative, nc = build_index(sample, length, width, 'absent')
                        bitmap, bc = build_index(sample, length, width, 'bitmap')
                        self.assertEqual(negative, missing)
                        self.assertEqual(len(seen) + len(negative), len(candidates))
                        self.assertEqual(sc['window_updates'], size*t)
                        self.assertEqual(sc['language_tests'], 0)
                        self.assertEqual(nc['language_tests'], len(candidates))
                        self.assertEqual(nc['observed_workspace_entries'], len(seen))
                        self.assertEqual(len(bitmap), len(candidates))
                        self.assertEqual(bc['bitmap_payload_bytes'], len(candidates))
                        self.assertEqual(bc['bitmap_copy_bytes'], len(candidates))
                        self.assertEqual(bc['bitmap_workspace_bytes'], len(candidates))
                        ordered = tuple(sorted(negative))
                        for j, x in enumerate(objects):
                            hits = [i for i, u in valid if mask_match(j, i, u, length, width)]
                            result = bool(hits)
                            probes = min(hits) + 1 if hits else t
                            self.assertEqual(direct_alert(x, seen, width), result)
                            self.assertEqual(complementary_alert(x, negative), result)
                            self.assertEqual(indexed_decision(x, seen, width, absent_index=False), (result, probes))
                            self.assertEqual(indexed_decision(x, negative, width, absent_index=True), (result, probes))
                            self.assertEqual(bitmap_decision(x, bitmap, width), (result, probes))
                            scan_hits = [a for a, (i, u) in enumerate(valid, 1)
                                         if mask_match(j, i, u, length, width)]
                            self.assertEqual(scan_decision(x, ordered),
                                             (result, min(scan_hits) if scan_hits else len(valid)))
        self.assertEqual(cases, 804)

    def test_correlated_bits(self):
        known = ('00', '11')
        self.assertEqual(absent(known, 2, 1), frozenset())
        self.assertEqual(structural_holes(2, 1, known), {'01', '10'})
        self.assertEqual(structural_holes(2, 2, known), frozenset())
        self.assertEqual(evaluate(2, known, absent(known, 2, 2))['target_coverage'], 1)
        self.assertEqual(evaluate(2, known, (), education=known)['heldout_false_positive_rate'], None)

    def test_incomplete_exposure_all_repertoires(self):
        known = ('00', '11')
        sample = ('00',)
        valid = ((0, '1'), (1, '1'))
        self.assertEqual(absent(sample, 2, 1), set(valid))
        for m in range(1, 7):
            tp = fp = 0
            for rep in product(valid, repeat=m):
                out = evaluate(2, known, rep, education=sample)
                # Independently stated object-level predicates.
                self.assertEqual(out['true_positives'], len(set(rep)))
                self.assertEqual(out['false_positives'], 1)
                self.assertEqual(out['heldout_false_positive_rate'], 1)
                tp += out['true_positives']
                fp += out['false_positives']
                for x in strings(2):
                    self.assertEqual(indexed_decision(x, frozenset(rep), 1, absent_index=True)[0],
                                     complementary_alert(x, rep))
            self.assertEqual(F(tp, 2*2**m), 1-F(1, 2**m))
            self.assertEqual(F(fp, 2*2**m), F(1, 2))

    def test_integrated_example(self):
        sample = ('000', '011', '101')
        valid = ((0, '11'), (1, '10'))
        self.assertEqual(absent(sample, 3, 2), set(valid))
        self.assertEqual(len(observed(sample, 3, 2)), 6)
        self.assertEqual(F(len(valid), 8), F(1, 4))
        flags = {x for x in strings(3) if complementary_alert(x, valid)}
        self.assertEqual(flags, {'010', '110', '111'})
        self.assertEqual(structural_holes(3, 2, sample), {'001', '100'})
        self.assertEqual(evaluate(3, sample, valid)['true_positives'], 3)
        tp = 0
        for rep in product(valid, repeat=2):
            result = evaluate(3, sample, rep)
            self.assertEqual(result['true_positives'], 2 if rep[0] == rep[1] else 3)
            self.assertEqual(result['false_positives'], 0)
            tp += result['true_positives']
        self.assertEqual(F(tp, 4*5), F(1, 2))

    def test_two_world_information_control(self):
        sample = ('00',)
        seen = observed(sample, 2, 2)
        decision = lambda x: direct_alert(x, seen, 2)
        a = evaluate_predicate(2, ('00', '01'), decision, education=sample)
        b = evaluate_predicate(2, ('00', '10'), decision, education=sample)
        # Identical decision for 01, but known in A and target in B.
        self.assertTrue(decision('01'))
        self.assertEqual(a['false_positives'], 1)
        self.assertEqual(b['false_positives'], 1)
        self.assertEqual(a['heldout_false_positive_rate'], 1)
        self.assertEqual(b['heldout_false_positive_rate'], 1)

    def test_full_length_language_counterexample_only(self):
        # Direct enumeration of the eight stated objects; no new model family.
        known = (0, 1)
        match = lambda a, b: any(mask_match(a, i, (b >> (1-i)) & 3, 3, 2)
                                 for i in (0, 1))
        valid = {d for d in range(8) if not any(match(d, x) for x in known)}
        self.assertEqual(valid, {2, 3, 6, 7})
        self.assertFalse(any(match(d, 4) for d in valid))
        self.assertTrue(complementary_alert('100', absent(('000', '001'), 3, 2)))

    def test_exact_budgeted_rejection_and_conditional_law(self):
        sample = ('000', '011', '101')
        valid = {3: (0, '11'), 6: (1, '10')}
        # Every length-three rank path is equally probable. Stopping early
        # leaves unused ranks, which correctly preserve each prefix's mass.
        complete = Counter()
        retained_counts = Counter()
        draws_total = 0
        for ranks in product(range(8), repeat=3):
            rng = ScriptedRanks(ranks)
            rep, counts = rejection(sample, 3, 2, 2, 3, rng)
            expected = tuple(valid[j] for j in ranks if j in valid)[:2]
            self.assertEqual(rep, expected)
            self.assertEqual(counts['retained_entries'], len(expected))
            self.assertEqual(counts['complete'], len(expected) == 2)
            stopping = next((i for i in range(1, 4)
                             if sum(j in valid for j in ranks[:i]) == 2), 3)
            # Independent per-ID costs from education order.
            cost = (1, 2, 3, 3, 1, 3, 3, 2)
            self.assertEqual(counts['draws'], stopping)
            self.assertEqual(rng.calls, stopping)
            self.assertEqual(counts['match_tests'], sum(cost[j] for j in ranks[:stopping]))
            retained_counts[len(rep)] += 1
            draws_total += stopping
            if counts['complete']:
                complete[rep] += 1
        self.assertEqual(F(sum(complete.values()), 8**3), F(5, 32))
        self.assertEqual(retained_counts, {0: 216, 1: 216, 2: 80})
        self.assertEqual(F(draws_total, 8**3), F(47, 16))
        constructed = Counter()
        for ranks in product(range(2), repeat=2):
            rep, counts = conditional_sample(sample, 3, 2, 2, ScriptedRanks(ranks))
            self.assertEqual(rep, tuple(valid[(3, 6)[j]] for j in ranks))
            self.assertEqual(counts['rank_draws'], 2)
            self.assertEqual(counts['window_updates'], 6)
            self.assertEqual(counts['language_tests'], 8)
            self.assertEqual(counts['valid_list_entries'], 2)
            constructed[rep] += 1
        self.assertEqual({r: F(c, sum(complete.values())) for r, c in complete.items()},
                         {r: F(c, 4) for r, c in constructed.items()})

    def test_sampling_and_boundaries(self):
        sample = ('00',)
        valid = absent(sample, 2, 1)
        rep, counts = rejection(sample, 2, 1, 20, 200, Random(9))
        self.assertTrue(counts['complete'])
        self.assertTrue(set(rep) <= valid)
        self.assertEqual(counts['draws'], counts['match_tests'])
        self.assertTrue(set(conditional_sample(sample, 2, 1, 20, Random(9))[0]) <= valid)
        rep, counts = rejection(('00', '11'), 2, 1, 2, 7, Random(3))
        self.assertEqual((rep, counts['draws'], counts['status']), ((), 7, 'budget'))
        self.assertEqual(conditional_sample(('00', '11'), 2, 1, 1, Random(3))[1]['status'], 'no_valid')
        self.assertEqual(rejection(sample, 2, 1, 2, 0, Random(3))[1]['status'], 'budget')
        self.assertEqual(rejection(sample, 2, 1, 0, 0, Random(3))[1]['status'], 'complete')
        self.assertEqual(conditional_sample(sample, 2, 1, 0, Random(3))[1]['language_tests'], 0)
        self.assertEqual(rejection((), 2, 1, 2, 2, Random(3))[1]['match_tests'], 0)
        # Repeated observations really are repeated tests for a survivor.
        self.assertEqual(rejection(('00', '00'), 2, 1, 1, 1, ScriptedRanks([1]))[1]['match_tests'], 2)
        self.assertIsNone(evaluate(2, strings(2), ())['target_coverage'])
        self.assertIsNone(evaluate(2, (), ())['false_positive_rate'])
        with self.assertRaises(ValueError):
            evaluate(2, ('00',), (), education=('11',))
        with self.assertRaises(ValueError):
            rejection(('x0',), 2, 1, 2, 2, Random(3))
        with self.assertRaises(ValueError):
            universe(9)
        # Shared reachable objects counted once, not once per reference.
        one = (0, '11')
        from sys import getsizeof
        self.assertEqual(reachable_bytes((one, one)), getsizeof((one, one)) + reachable_bytes(one))

    def test_exposure_sampling_and_count_prediction(self):
        objects = strings(2)
        # 0-weight objects cannot be drawn; repeated values retained.
        for weights in ((1, 1, 1, 1), (1, 9, 9, 81), (0, 2, 0, 1)):
            actual = Counter(education_draws(objects, 1, ScriptedRanks([j]), weights)[0]
                             for j in range(sum(weights)))
            self.assertEqual(actual, Counter({x: w for x, w in zip(objects, weights) if w}))
            for n in range(4):
                for width in (1, 2):
                    weighted_total = 0
                    for indices in product(range(4), repeat=n):
                        sample = tuple(objects[j] for j in indices)
                        # Independent finite population weighting of exact count.
                        weight = prod(weights[j] for j in indices)
                        missing = sum(all(not mask_match(j, i, u, 2, width) for j in indices)
                                      for i in range(3-width) for u in range(2**width))
                        self.assertEqual(len(absent(sample, 2, width)), missing)
                        weighted_total += weight * missing
                    self.assertEqual(expected_absent(2, width, objects, weights, n),
                                     F(weighted_total, sum(weights)**n))
        for n in (6, 7):
            prediction = expected_absent(2, 2, objects, (1, 9, 9, 81), n)
            self.assertEqual(prediction, F(99, 100)**n + 2*F(91, 100)**n + F(19, 100)**n)
            self.assertEqual(prediction < 2, n == 7)
        for n in (5, 6):
            self.assertEqual(expected_absent(3, 3, strings(3), (1,)*8, n) < 4, n == 6)

    def test_opaque_exhaustive_rank_paths(self):
        # Every rank path equally probable, independent of the hidden subset.
        # Enumerate every subset for small populations plus the chapter case.
        configs = [(n, subset, b) for n in range(1, 5)
                   for k in range(n+1) for subset in combinations(range(n), k)
                   for b in range(n+1)]
        configs += [(6, (0, 1), 3), (6, (), 3), (6, (), 6), (6, (0, 1), 6)]
        for n, valid, budget in configs:
            k = len(valid)
            for replacement in (True, False):
                ranges = [range(n if replacement else n-j) for j in range(budget)]
                successes = draws = paths = 0
                winners = Counter()
                for ranks in product(*ranges):
                    calls = []
                    def oracle(candidate):
                        self.assertTrue(0 <= candidate < n)
                        calls.append(candidate)
                        return candidate in valid
                    rng = ScriptedRanks(ranks)
                    result = opaque_search(n, budget, oracle, rng, replacement=replacement)
                    paths += 1
                    successes += result['success']
                    draws += len(calls)
                    self.assertEqual(result['draws'], len(calls))
                    self.assertEqual(result['oracle_calls'], len(calls))
                    self.assertEqual(rng.calls, len(calls))
                    self.assertEqual(result['distinct_ids'], len(set(calls)))
                    self.assertEqual(result['repeated_ids'], len(calls)-len(set(calls)))
                    self.assertEqual(result['pool_initial_slots'], 0 if replacement else n)
                    self.assertEqual(result['pool_updates'], 0 if replacement else len(calls))
                    if not replacement:
                        self.assertEqual(len(calls), len(set(calls)))
                    if result['success']:
                        self.assertEqual(result['found'], calls[-1])
                        self.assertIn(calls[-1], valid)
                        self.assertTrue(all(c not in valid for c in calls[:-1]))
                        winners[calls[-1]] += 1
                    else:
                        self.assertIsNone(result['found'])
                        self.assertEqual(len(calls), budget)
                        self.assertEqual(result['status'], 'exhausted' if len(set(calls)) == n else 'budget')
                        self.assertTrue(all(c not in valid for c in calls))
                def failure(b):
                    return F(n-k, n)**b if replacement else F(comb(n-k, b), comb(n, b))
                self.assertEqual(F(successes, paths), 1-failure(budget))
                self.assertEqual(F(draws, paths), sum(failure(b) for b in range(budget)))
                if successes:
                    self.assertEqual(set(winners), set(valid))
                    self.assertEqual(len(set(winners.values())), 1)
                if not replacement:
                    self.assertEqual(opaque_success_probability(n, k, budget), 1-failure(budget))
                    if k and budget == n:
                        self.assertEqual(F(draws, paths), F(n+1, k+1))
        self.assertEqual(opaque_success_probability(6, 2, 3), F(4, 5))
        self.assertEqual(1-F(2, 3)**3, F(19, 27))


if __name__ == '__main__':
    unittest.main()
