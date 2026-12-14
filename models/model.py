"""Exact, unoptimized finite r-chunk reference model (Python 3.10+).

Education uses samples only. Ground truth is passed to evaluation functions.
Window positions in code are zero-based; book notation is one-based.
No empirical benchmark, distributed simulator, or L10 automaton is implemented.
"""
from itertools import product
from math import comb
from random import Random
from typing import Iterable, Sequence

Chunk = tuple[int, str]


def universe(length: int) -> tuple[str, ...]:
    if not isinstance(length, int) or length < 1:
        raise ValueError("length must be a positive integer")
    return tuple(''.join(bits) for bits in product('01', repeat=length))


def language(length: int, width: int) -> tuple[Chunk, ...]:
    if not 1 <= width <= length:
        raise ValueError("require 1 <= width <= length")
    return tuple((i, chunk) for i in range(length - width + 1)
                 for chunk in universe(width))


def observed(sample: Iterable[str], length: int, width: int) -> frozenset[Chunk]:
    if not 1 <= width <= length:
        raise ValueError("require 1 <= width <= length")
    result = set()
    for x in sample:
        if len(x) != length or set(x) - {'0', '1'}:
            raise ValueError("sample must contain binary strings of declared length")
        result.update((i, x[i:i + width]) for i in range(length - width + 1))
    return frozenset(result)


def absent(sample: Iterable[str], length: int, width: int) -> frozenset[Chunk]:
    return frozenset(language(length, width)) - observed(sample, length, width)


def matches(detector: Chunk, x: str) -> bool:
    i, chunk = detector
    return x[i:i + len(chunk)] == chunk


def direct_alert(x: str, seen: frozenset[Chunk], width: int) -> bool:
    """Any unobserved window is a target prediction, for valid x and width."""
    return any((i, x[i:i + width]) not in seen
               for i in range(len(x) - width + 1))


def complementary_alert(x: str, repertoire: Iterable[Chunk]) -> bool:
    return any(matches(d, x) for d in repertoire)


def rejection(sample: Sequence[str], length: int, width: int,
              count: int, budget: int, rng: Random) -> tuple[tuple[Chunk, ...], dict[str, int]]:
    """Uniform proposals with replacement; keep duplicates; stop at draw budget.

    Counters are candidate draws and actual match tests, not elapsed time.
    Does not precompute the valid set or receive true class labels.
    """
    if count < 0 or budget < 0:
        raise ValueError("count and budget must be nonnegative")
    if not 1 <= width <= length:
        raise ValueError("require 1 <= width <= length")
    # Validate the sample without computing observed or absent sets.
    if any(len(x) != length or set(x) - {'0', '1'} for x in sample):
        raise ValueError("invalid sample")
    accepted = []
    draws = tests = 0
    while len(accepted) < count and draws < budget:
        d = (rng.randrange(length - width + 1),
             ''.join(str(rng.randrange(2)) for _ in range(width)))
        draws += 1
        valid = True
        for x in sample:
            tests += 1
            if matches(d, x):
                valid = False
                break
        if valid:
            accepted.append(d)
    return tuple(accepted), {'draws': draws, 'match_tests': tests}


def conditional_sample(sample: Sequence[str], length: int, width: int,
                       count: int, rng: Random) -> tuple[Chunk, ...]:
    """Explicit valid-set construction followed by iid conditional draws."""
    if count < 0:
        raise ValueError("count must be nonnegative")
    valid = sorted(absent(sample, length, width))
    if not valid and count:
        raise ValueError("no valid candidates")
    return tuple(rng.choice(valid) for _ in range(count))


def evaluate(length: int, true_self: Iterable[str], repertoire: Iterable[Chunk]) -> dict:
    """Uniform within-class evaluation; no prevalence assumption.

    None denotes an undefined class-conditional rate for an empty class.
    The repertoire is frozen to avoid consuming a generator across objects.
    """
    objects = set(universe(length))
    known = set(true_self)
    if not known <= objects:
        raise ValueError("true class must be a subset of the universe")
    target = objects - known
    rep = tuple(repertoire)
    fp = sum(complementary_alert(x, rep) for x in known)
    tp = sum(complementary_alert(x, rep) for x in target)
    return {'known_count': len(known), 'target_count': len(target),
            'false_positives': fp, 'true_positives': tp,
            'false_positive_rate': fp / len(known) if known else None,
            'target_coverage': tp / len(target) if target else None}


def structural_holes(length: int, width: int, true_self: Iterable[str]) -> frozenset[str]:
    known = frozenset(true_self)
    valid = absent(known, length, width)
    return frozenset(x for x in universe(length)
                     if x not in known and not complementary_alert(x, valid))


def opaque_success_probability(n: int, k: int, b: int) -> float:
    """Analytical success for b distinct uniform queries, not a simulation."""
    if not (0 <= k <= n and 0 <= b <= n):
        raise ValueError("require 0 <= k,b <= n")
    return 1 - comb(n-k, b) / comb(n, b)
