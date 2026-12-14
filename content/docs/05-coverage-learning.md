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

Structural holes are the objects in $T\setminus T^*$: no truly valid detector in the language recognizes them. They cannot be recognized by enlarging a repertoire that remains truly tolerant.

Proposal holes occur when an object belongs to $T^*$ but the proposal law assigns zero probability to generating a truly valid detector that recognizes it. Finite-repertoire holes occur when such a detector is accessible in principle but none is retained. Deployment holes occur when useful retained detectors or their required observations are unavailable at an encounter.

These distinctions concern sound recognition. A detector that is sample-valid but not truly valid may recognize a structural hole at the cost of violating true tolerance.

![Two correlated bits and the structural hole](/figures/F06-holes.svg)

*Figure F06. Exact counterexample: $S=\{00,11\}$, $T=\{01,10\}$, with one-bit observations. Each bit value occurs in self at both positions. No sound one-bit target detector exists, even with exhaustive education. Joint observation can distinguish the classes.*

For example, retain the true known class $S=\{00,11\}$ but educate using only $S_n=\{00\}$. The one-bit detectors matching value 1 at either position survive education. Together they recognize both target objects, $01$ and $10$, but also recognize the unseen known object $11$.

The structural holes have not been removed under the soundness requirement. Instead, incomplete education has allowed a repertoire that violates that requirement.

## 5.2 The probability of recognizing an object

For a fixed education sample with positive survival probability $p$, define $q(x)=\Pr_{d\sim P_D}(x\in A_d\mid d\in V_n)$ under the proposal law. Conditional on that sample and $M$ independent surviving draws with replacement,

$$
\Pr(h_R(x)=1)=1-(1-q(x))^M.
$$

The formula is an elementary independent-draw identity. Average over $P_T$ for expected target recognition coverage and over $P_S$ for expected known-class recognition coverage. Under the binary match-as-target policy of Chapter 2, these are the expected true-positive rate and false-positive rate, respectively. Do not substitute the mean of $q$ into this nonlinear expression. For a structural hole, the corresponding recognition probability under truly valid detectors is zero whenever the conditional proposal law over such detectors is defined. Adding more detectors subject to the same constraint does not remove the hole.

For a fixed detector with education-distribution matching probability $a=P_E(A_d)$, $n$ independent exposure tests are all passed with probability $(1-a)^n$. This is a probability concerning the education distribution, not necessarily the operational known-class encounter distribution $P_S$. Selecting many candidates changes the distribution of survivors; this single-detector probability is not a guarantee of population-level generalization. Evaluate on held-out known-class data representative of $P_S$, and specify the target evaluation law $P_T$ separately.

## 5.3 Limits of replication and calibration

For a fixed education sample and fixed proposal and deployment conditions, let $f(x)$ denote the probability that a randomly constructed repertoire misses object $x$. If $k$ repertoires have conditionally independent recognition outcomes given the object and these fixed conditions, their population miss probability is $\mathbb E_x[f(x)^k]$, which by Jensen's inequality is at least $(\mathbb E_x[f(x)])^k$. Here the expectation is over the specified encounter distribution. For target misses, use $P_T$. Shared hard-to-recognize objects limit the improvement. L05, §§1 and 4.5, motivates independently generated distributed repertoires, while §2.4 identifies structural holes that persist across repertoires using the same matching language and validity constraints. Exponential reduction of a fixed object's miss probability requires conditional independence and a nonzero chance of recognizing that object. It does not establish exponential reduction of population miss probability at the rate obtained by substituting the mean miss probability.

Normal-only calibration can estimate false alarms on representative normal validation data but cannot, without additional assumptions, identify performance against all possible targets. Section 2.2 establishes this information limitation through an exact indistinguishability example. The direct one-class method described in §2.5 (L14) shares this information limitation.

## 5.4 Open questions

T05 examines learning evidence, class geometry, exposure bias and calibration. Use the L05 findings verified during T04 and revisit that source only for an unresolved coverage question. Revisit L14 only if a specific statistical question requires it.

No distribution-free guarantee of nonzero worst-case sound target recognition exists when a structural hole is possible.
