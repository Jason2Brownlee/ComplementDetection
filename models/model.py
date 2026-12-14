"""Finite reference models, Python 3.10+, standard library only.

Zero-based window positions; binary match-as-target decisions. Ground truth and
exposure laws belong to the environment/evaluator, not the educator. Counters
are logical operations, not machine instructions, elapsed time or peak memory.
"""
from bisect import bisect_right
from fractions import Fraction
from itertools import accumulate, product
from math import comb
from random import Random
from sys import getsizeof
from typing import Callable, Iterable, Sequence

Chunk = tuple[int, str]
Predicate = Callable[[str], bool]


def _dimensions(length: int, width: int) -> int:
    if type(length) is not int or type(width) is not int or not 1 <= width <= length <= 8:
        raise ValueError("require 1 <= width <= length <= 8")
    return length - width + 1


def _nonnegative(*values: int) -> None:
    if any(type(v) is not int or v < 0 for v in values):
        raise ValueError("counts must be nonnegative integers")


def _sample(sample: Iterable[str], length: int) -> tuple[str, ...]:
    values = tuple(sample)
    if any(len(x) != length or set(x) - {'0', '1'} for x in values):
        raise ValueError("sample must contain binary strings of declared length")
    return values


def universe(length: int) -> tuple[str, ...]:
    _dimensions(length, length)
    return tuple(''.join(bits) for bits in product('01', repeat=length))


def language(length: int, width: int) -> tuple[Chunk, ...]:
    t = _dimensions(length, width)
    return tuple((i, u) for i in range(t) for u in universe(width))


def _decode(j: int, width: int) -> Chunk:
    i, u = divmod(j, 2**width)
    return i, format(u, f'0{width}b')


def _observed(sample: Sequence[str], width: int, t: int) -> frozenset[Chunk]:
    return frozenset((i, x[i:i + width]) for x in sample for i in range(t))


def observed(sample: Iterable[str], length: int, width: int) -> frozenset[Chunk]:
    t = _dimensions(length, width)
    return _observed(_sample(sample, length), width, t)


def absent(sample: Iterable[str], length: int, width: int) -> frozenset[Chunk]:
    t = _dimensions(length, width)
    seen = _observed(_sample(sample, length), width, t)
    return frozenset(d for d in language(length, width) if d not in seen)


def matches(detector: Chunk, x: str) -> bool:
    i, chunk = detector
    return x[i:i + len(chunk)] == chunk


def direct_alert(x: str, seen: frozenset[Chunk], width: int) -> bool:
    return indexed_decision(x, seen, width, absent_index=False)[0]


def complementary_alert(x: str, repertoire: Iterable[Chunk]) -> bool:
    return scan_decision(x, repertoire)[0]


def scan_decision(x: str, repertoire: Iterable[Chunk]) -> tuple[bool, int]:
    """Return decision and actual detector match tests, in supplied order."""
    tests = 0
    for d in repertoire:
        tests += 1
        if matches(d, x):
            return True, tests
    return False, tests


def indexed_decision(x: str, index: frozenset[Chunk], width: int,
                     *, absent_index: bool) -> tuple[bool, int]:
    """One membership probe per visited window; valid x/width/index assumed.

    A finite repertoire index can use absent_index=True, with the same decision
    as its scan (not necessarily the exhaustive decision).
    """
    probes = 0
    for i in range(len(x) - width + 1):
        probes += 1
        present = (i, x[i:i + width]) in index
        if present == absent_index:
            return True, probes
    return False, probes


def build_index(sample: Iterable[str], length: int, width: int, kind: str
                ) -> tuple[frozenset[Chunk] | bytes, dict[str, int]]:
    """Build only the requested representation, from the same sample.

    Bitmap stores one byte per possible chunk (not a packed bit vector).
    Absent index scans candidate IDs, using an observed index as workspace.
    """
    t = _dimensions(length, width)
    values = _sample(sample, length)
    slots = t * 2**width
    counts = {'window_updates': len(values) * t, 'language_tests': 0,
              'bitmap_zero_slots': 0, 'bitmap_copy_bytes': 0,
              'bitmap_workspace_bytes': 0, 'observed_workspace_entries': 0,
              'index_entries': 0, 'bitmap_payload_bytes': 0}
    if kind == 'bitmap':
        table = bytearray(slots)
        for x in values:
            for i in range(t):
                table[i * 2**width + int(x[i:i + width], 2)] = 1
        counts.update(bitmap_zero_slots=slots, bitmap_copy_bytes=slots,
                      bitmap_workspace_bytes=slots, bitmap_payload_bytes=slots)
        return bytes(table), counts
    if kind not in ('observed', 'absent'):
        raise ValueError("kind must be observed, absent or bitmap")
    seen = _observed(values, width, t)
    if kind == 'observed':
        counts['index_entries'] = len(seen)
        return seen, counts
    missing = frozenset(d for j in range(slots)
                        if (d := _decode(j, width)) not in seen)
    counts.update(language_tests=slots, observed_workspace_entries=len(seen),
                  index_entries=len(missing))
    return missing, counts


def reachable_bytes(value: object) -> int:
    """Python object sizes reachable from one representation, counted once by ID.

    Includes shared objects reachable from this root, not their incremental
    allocation cost. Supports only the containers used by the reference models;
    not peak memory, native allocator overhead or portable storage size.
    """
    seen = set()

    def visit(item: object) -> int:
        if id(item) in seen:
            return 0
        seen.add(id(item))
        size = getsizeof(item)
        if isinstance(item, (tuple, list, frozenset, set)):
            size += sum(visit(child) for child in item)
        elif not isinstance(item, (bytes, bytearray, str, int)):
            raise TypeError("unsupported representation object")
        return size

    return visit(value)


def bitmap_decision(x: str, table: bytes, width: int) -> tuple[bool, int]:
    """Shared observed-pattern table: zero means complementary witness."""
    probes = 0
    for i in range(len(x) - width + 1):
        probes += 1
        if not table[i * 2**width + int(x[i:i + width], 2)]:
            return True, probes
    return False, probes


def education_draws(population: Sequence[str], count: int, rng: Random,
                    weights: Sequence[int] | None = None) -> tuple[str, ...]:
    """Environment only. IID draws; integer weights define an exact finite law.

    Population must contain distinct objects; zero-weight objects are allowed.
    """
    _nonnegative(count)
    if len(set(population)) != len(population):
        raise ValueError("population must contain distinct objects")
    if weights is None:
        weights = (1,) * len(population)
    if len(weights) != len(population):
        raise ValueError("one weight per object required")
    _nonnegative(*weights)
    cumulative = tuple(accumulate(weights))
    if count and (not cumulative or cumulative[-1] == 0):
        raise ValueError("positive exposure mass required")
    return tuple(population[bisect_right(cumulative, rng.randrange(cumulative[-1]))]
                 for _ in range(count))


def rejection(sample: Sequence[str], length: int, width: int,
              count: int, budget: int, rng: Random) -> tuple[tuple[Chunk, ...], dict]:
    """Uniform independent proposals; retain repeats; no validity index/cache."""
    _nonnegative(count, budget)
    t = _dimensions(length, width)
    values = _sample(sample, length)
    accepted = []
    draws = tests = 0
    while len(accepted) < count and draws < budget:
        d = _decode(rng.randrange(t * 2**width), width)
        draws += 1
        for x in values:
            tests += 1
            if matches(d, x):
                break
        else:
            accepted.append(d)
    return tuple(accepted), {'draws': draws, 'match_tests': tests,
                             'retained_entries': len(accepted),
                             'complete': len(accepted) == count,
                             'status': 'complete' if len(accepted) == count else 'budget'}


def conditional_sample(sample: Sequence[str], length: int, width: int,
                       count: int, rng: Random) -> tuple[tuple[Chunk, ...], dict]:
    """Explicit valid-set construction, then IID uniform survivor ranks.

    Deterministic candidate-ID order, no sort, no extra information. An empty
    valid set is certified by complete enumeration, not by failed sampling.
    """
    _nonnegative(count)
    t = _dimensions(length, width)
    values = _sample(sample, length)
    if count == 0:
        return (), dict(window_updates=0, language_tests=0,
                        observed_workspace_entries=0, valid_list_entries=0,
                        rank_draws=0, retained_entries=0, complete=True,
                        status='complete')
    seen = _observed(values, width, t)
    slots = t * 2**width
    valid = [d for j in range(slots) if (d := _decode(j, width)) not in seen]
    rep = tuple(valid[rng.randrange(len(valid))] for _ in range(count)) if valid else ()
    return rep, dict(window_updates=len(values) * t, language_tests=slots,
                     observed_workspace_entries=len(seen), valid_list_entries=len(valid),
                     rank_draws=len(rep), retained_entries=len(rep),
                     complete=len(rep) == count,
                     status='complete' if len(rep) == count else 'no_valid')


def evaluate_predicate(length: int, true_self: Iterable[str], predicate: Predicate,
                       *, education: Iterable[str] = ()) -> dict:
    """Evaluator only: uniform full and held-out known class, uniform target.

    Held-out population is S minus distinct education values. No prevalence or
    independent encounter sample is implied. Empty class rates are None.
    """
    objects = set(universe(length))
    known = set(true_self)
    exposed = set(education)
    if not exposed <= known <= objects:
        raise ValueError("require education subset of true class subset of universe")
    flagged = {x for x in sorted(objects) if predicate(x)}
    target = objects - known
    held = known - exposed
    fp, tp, held_fp = len(known & flagged), len(target & flagged), len(held & flagged)
    return dict(known_count=len(known), target_count=len(target),
                heldout_known_count=len(held), false_positives=fp, true_positives=tp,
                heldout_false_positives=held_fp, false_negatives=len(target) - tp,
                modeled_known_count=len(objects - flagged),
                false_positive_rate=fp / len(known) if known else None,
                heldout_false_positive_rate=held_fp / len(held) if held else None,
                target_coverage=tp / len(target) if target else None)


def evaluate(length: int, true_self: Iterable[str], repertoire: Iterable[Chunk],
             *, education: Iterable[str] = ()) -> dict:
    rep = tuple(repertoire)
    return evaluate_predicate(length, true_self, lambda x: complementary_alert(x, rep),
                              education=education)


def structural_holes(length: int, width: int, true_self: Iterable[str]) -> frozenset[str]:
    known = frozenset(true_self)
    valid = absent(known, length, width)
    return frozenset(x for x in universe(length)
                     if x not in known and not complementary_alert(x, valid))


def expected_absent(length: int, width: int, population: Sequence[str],
                    weights: Sequence[int], count: int) -> Fraction:
    """Evaluator prediction from declared IID exposure law, never fitted data."""
    t = _dimensions(length, width)
    _nonnegative(count, *weights)
    values = _sample(population, length)
    total = sum(weights)
    if len(values) != len(weights) or len(set(values)) != len(values) or total == 0:
        raise ValueError("require distinct population and positive law mass")
    mass = {(i, u): 0 for i in range(t) for u in universe(width)}
    for x, w in zip(values, weights):
        for i in range(t):
            mass[i, x[i:i + width]] += w
    return sum((Fraction(total - w, total)**count for w in mass.values()), Fraction(0))


def opaque_search(n: int, budget: int, oracle: Callable[[int], bool],
                  rng: Random, *, replacement: bool) -> dict:
    """Verified first success; IDs 0..n-1, same budget for both methods.

    No k, valid set, cache or informative features available to search. For
    distinct search, swap-pop from an explicitly allocated list of IDs. The
    diagnostic set counts distinct queries but never guides either algorithm.
    """
    _nonnegative(n, budget)
    if not 1 <= n or budget > n:
        raise ValueError("require n >= 1 and 0 <= budget <= n")
    pool = None if replacement else list(range(n))
    visited = set()  # instrumentation only; not consulted in selection
    found = None
    calls = 0
    for _ in range(budget):
        if pool is None:
            candidate = rng.randrange(n)
        else:
            j = rng.randrange(len(pool))
            candidate = pool[j]
            pool[j] = pool[-1]
            pool.pop()
        visited.add(candidate)
        calls += 1
        if oracle(candidate):
            found = candidate
            break
    status = ('success' if found is not None else
              'exhausted' if len(visited) == n else 'budget')
    return dict(found=found, status=status, success=found is not None,
                draws=calls, oracle_calls=calls, distinct_ids=len(visited),
                repeated_ids=calls - len(visited), pool_initial_slots=0 if replacement else n,
                pool_updates=0 if replacement else calls,
                diagnostic_entries=len(visited))


def opaque_success_probability(n: int, k: int, b: int) -> Fraction:
    """Analytical distinct-query success, not simulation."""
    _nonnegative(n, k, b)
    if not 1 <= n or k > n or b > n:
        raise ValueError("require n >= 1 and 0 <= k,b <= n")
    return 1 - Fraction(comb(n-k, b), comb(n, b))
