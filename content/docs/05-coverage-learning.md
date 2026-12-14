---
title: "Coverage, tolerance, and learning"
weight: 50
---


## 5.1 Surviving is not detecting

Under exact knowledge of $S$, the maximum sound detection region of the language is

$$
T^*=\bigcup_{d:A_d\cap S=\varnothing}A_d\subseteq T.
$$

Perfect sound detection requires $T^*=T$ and a deployable covering repertoire. A detector with empty support survives every education test but recognizes nothing. With finite sample exposure, a detector can survive despite matching an unseen normal object. Sample tolerance is not true tolerance.

Structural holes are $T\setminus T^*$: no valid detector in the language recognizes them. Proposal holes occur when a useful valid detector cannot be generated. Finite sampling or deployment holes occur when possible detectors are not retained or available at the encounter. These require different remedies.

![Two correlated bits and the structural hole](/figures/F06-holes.svg)

*Figure F06. Exact counterexample: $S=\{00,11\}$, $T=\{01,10\}$, with one-bit observations. Each bit value occurs in self at both positions. No sound one-bit target detector exists, even with exhaustive education. Joint observation can distinguish the classes.*

## 5.2 The probability of recognizing an object

For a fixed education sample with positive survival probability $p$, define $q(x)=\Pr_{d\sim P_D}(x\in A_d\mid d\in V_n)$ under the proposal law. Conditional on that sample and $M$ independent surviving draws with replacement,

$$
\Pr(h_R(x)=1)=1-(1-q(x))^M.
$$

The formula is an elementary independent-draw identity. Average over $P_T$ for expected target recognition coverage and over $P_S$ for expected known-class recognition coverage. Under the binary match-as-target policy of Chapter 2, these are the expected true-positive rate and false-positive rate, respectively. Do not substitute the mean of $q$ into this nonlinear expression. For a structural hole, the corresponding recognition probability under truly valid detectors is zero whenever the conditional proposal law over such detectors is defined. Adding more detectors subject to the same constraint does not remove the hole.

For a fixed detector with education-distribution matching probability $a=P_E(A_d)$, $n$ independent exposure tests are all passed with probability $(1-a)^n$. This is a probability concerning the education distribution, not necessarily the operational known-class encounter distribution $P_S$. Selecting many candidates changes the distribution of survivors; this single-detector probability is not a guarantee of population-level generalization. Evaluate on held-out known-class data representative of $P_S$, and specify the target evaluation law $P_T$ separately.

## 5.3 Limits of replication and calibration

If $f(x)$ is the conditional miss probability for a repertoire and $k$ repertoires are independently generated under identical conditions, the population miss probability is $\mathbb E_x[f(x)^k]$, which by Jensen's inequality is at least $(\mathbb E_x[f(x)])^k$. Shared hard-to-recognize objects limit the improvement. L05 §2.4 discusses structural holes; its exponential-improvement statements must be read with detectability and independence assumptions (archive/theory.md contains the derivation).

Normal-only calibration can estimate false alarms on representative normal validation data but cannot, without additional assumptions, identify performance against all possible targets. Section 2.2 establishes this information limitation through an exact indistinguishability example. The direct one-class method in L14 (§2.5) shares this limitation. L01 and L04 remain reading leads for the learning and calibration questions addressed at T05.

## 5.4 Open questions

T05 should integrate learning evidence, distinguish exact versus sample tolerance, examine class geometry and exposure bias, and decide whether any additional one-class comparator is needed for the toy system. Validate the prior L05 bound cautions before publishing them as corrections. No distribution-free guarantee of nonzero worst-case detection exists when a target hole is possible.
