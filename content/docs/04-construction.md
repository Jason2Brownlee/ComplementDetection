---
title: "Education, synthesis, and search"
weight: 40
---


## 4.1 Screening candidates

Negative education generates candidates and rejects those that match the known-class education data. It is particularly plausible when candidates are inexpensive to generate and empirically test but difficult to design to specification. Survival is a necessary property for the strict sample-tolerance rule, not proof of useful target recognition.

Let $p=\Pr_{d\sim P_D}(d\in V_n)$ for independent candidate draws from a fixed proposal distribution $P_D$. For $M$ survivors, with repeated valid candidates allowed, the expected number of draws and its variance are

$$
\mathbb E[Q]=\frac{M}{p},\qquad \operatorname{Var}(Q)=\frac{M(1-p)}{p^2}.
$$

For $p>0$, these expressions follow from the sum of $M$ independent geometric waiting times, conditional on the education sample and fixed proposal law. If $p=0$, no survivor can be obtained under that proposal law, even if $V_n$ contains candidates that the proposal cannot generate. A draw is not a match comparison; early exit, deduplication, adaptive proposals and the cost of candidate generation change the lifecycle account.

## 4.2 Construct the survivors instead

Section 3.4 establishes the validity condition for a full-length r-contiguous-bit detector: every position-specific chunk of the detector must be absent from its corresponding observed projection set. Consequently, valid full-length detectors correspond to compatible paths through absent window patterns.

L05 §2.2 describes how to exploit this structure to count and generate valid full-length detectors without rejection sampling. The paper uses a recurrence over overlapping chunks and generates detectors by sampling valid enumeration ranks. For fixed string and matching lengths, the reported construction time is linear in the input and output counts, while its dependence on matching length is exponential. L05 §2.3 also develops greedy coverage-oriented construction.

These inherited algorithmic findings remain subject to the independent source and complexity verification scheduled for T04.

For a fixed education sample, a uniform proposal over a finite detector language $D$ with nonempty $V_n$ produces accepted rejection draws that are uniform over $V_n$. Uniform rank sampling from an exact enumeration of $V_n$ produces the same conditional distribution.

With independent draws, the same replacement policy and the same number of retained entries, the completed repertoires have the same distribution. For rejection subject to a fixed draw budget, this equivalence holds conditional on obtaining the requested number of entries. Incomplete construction remains a separate outcome whose probability and cost must be included in the comparison.

The matched-state identity of §2.4 establishes when equivalent repertoire distributions also give equivalent downstream outcomes. Constructive methods still incur preprocessing, memory and output costs; they do not universally dominate.

## 4.3 Do not generate a repertoire at all

L10 Theorems 3.1, 4.1 and 4.6 show that particular string-based exhaustive negative-selection classifiers can be compiled without enumerating individual detectors. For an alphabet $\Sigma$, their training bounds are $O(n\ell r|\Sigma|)$ and classification takes $O(\ell)$ (subject to the stated arithmetic model for the relevant construction; Corollary 4.7 supplies a finite-automaton alternative with an extra training factor $r$). These are scoped complexity results, not measured speedups or universal bounds. For full-length contiguous detectors, an absent substring may not extend to any valid detector; compilation must preserve that distinction. L10 Fig. 2 illustrates it.

![Three routes to a recognition policy](/figures/F05-construction.svg)

*Figure F05. Rejection, explicit synthesis, and implicit compilation can be compared at matched repertoire distribution or matched exhaustive decisions, as appropriate.*

## 4.4 Opaque access: a rationale for selection

Suppose $D$ has $N$ individually testable candidates, exactly $k>0$ of which are valid. No structure informs the choice of an untested candidate; a deterministic oracle reports validity. Under a uniform $k$-subset prior, all untested candidates are exchangeable after failures. For at most $b\le N$ distinct tests, the optimal average probability of finding at least one valid candidate is

$$
1-\frac{\binom{N-k}{b}}{\binom{N}{b}}.
$$

Random enumeration without replacement attains the bound for every fixed valid subset of size $k$; the first valid candidate is uniform among valid candidates. The expected number of tests is $(N+1)/(k+1)$, the mean minimum of $k$ uniformly selected positions in a random ordering. Independent uniform rejection instead takes $N/k$ expected draws. The difference is a memory and repeated-test trade-off, not a theorem about all empirical learning. The derivation is generic unstructured search (prior feasibility audit, archive/theory.md); L05 §2.2 anticipates the applicability of generate-and-test under arbitrary matching rules.

## 4.5 Open questions

T04 verifies source complexity and matching definitions, then reviews what kinds of candidate access actually make screening feasible. T08 supplies an opaque-oracle extension to the toy model. No real system has yet been established that combines full opacity, cheap testing and required explicit deployment. Do not assume one merely to make screening win.
