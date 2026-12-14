"""Exact verification checks; not E01–E03 empirical experiments."""
import unittest
from itertools import combinations
from random import Random
from model import (universe, language, observed, absent, matches, direct_alert,
                   complementary_alert, rejection, conditional_sample,
                   evaluate, structural_holes, opaque_success_probability)


class ReferenceChecks(unittest.TestCase):
    def test_every_small_training_subset(self):
        # Exhaustive independent brute-force detector validity and classifier checks.
        # Include empty and full samples, all widths, lengths 1–3.
        for length in (1, 2, 3):
            objects = universe(length)
            for size in range(len(objects) + 1):
                for sample in combinations(objects, size):
                    for width in range(1, length + 1):
                        seen = observed(sample, length, width)
                        missing = absent(sample, length, width)
                        brute = frozenset(d for d in language(length, width)
                                          if not any(matches(d, x) for x in sample))
                        self.assertEqual(missing, brute)
                        self.assertEqual(len(seen) + len(missing),
                                         (length - width + 1) * 2**width)
                        for x in objects:
                            self.assertEqual(direct_alert(x, seen, width),
                                             complementary_alert(x, missing))

    def test_correlated_bits(self):
        known = ('00', '11')
        self.assertEqual(absent(known, 2, 1), frozenset())
        self.assertEqual(structural_holes(2, 1, known), {'01', '10'})
        self.assertEqual(structural_holes(2, 2, known), frozenset())
        self.assertEqual(evaluate(2, known, absent(known, 2, 2))['target_coverage'], 1)

    def test_unseen_self_can_alert(self):
        self.assertEqual(evaluate(2, ('00', '11'), absent(('00',), 2, 1))['false_positives'], 1)

    def test_sampling_contract(self):
        sample = ('00',)
        valid = absent(sample, 2, 1)
        rep, counts = rejection(sample, 2, 1, 20, 200, Random(9))
        self.assertEqual(len(rep), 20)
        self.assertTrue(set(rep) <= valid)
        self.assertEqual(counts['draws'], counts['match_tests'])
        self.assertTrue(set(conditional_sample(sample, 2, 1, 20, Random(9))) <= valid)

    def test_no_survivors_and_budget(self):
        rep, counts = rejection(('00', '11'), 2, 1, 2, 7, Random(3))
        self.assertEqual(rep, ())
        self.assertEqual(counts['draws'], 7)
        with self.assertRaises(ValueError):
            conditional_sample(('00', '11'), 2, 1, 1, Random(3))

    def test_opaque_probability_exact(self):
        n, k, b = 6, 2, 3
        valid = {0, 1}
        queries = list(combinations(range(n), b))
        success = sum(bool(valid.intersection(q)) for q in queries) / len(queries)
        self.assertAlmostEqual(opaque_success_probability(n, k, b), success)
        self.assertEqual(opaque_success_probability(6, 0, 6), 0)
        self.assertEqual(opaque_success_probability(6, 2, 6), 1)


if __name__ == '__main__':
    unittest.main()
