---
title: "A minimal computational model system"
weight: 80
---


## 8.1 Purpose and constraints

Use one finite string world to connect the preceding mathematics to executable behavior. A second, opaque validity-oracle control isolates construction access. A local-deployment extension is optional. These are instruments for understanding, not proposed biological simulations or claims of novelty.

The environment owns $X=\{0,1\}^\ell$, the true known class $S$, the education law $P_E$ and the class-conditional encounter laws $P_S$ and $P_T$. The educator receives only $S_n$, declared feature and matching rules, and permitted oracle access. The evaluator uses ground truth to compute recognition performance; full-information controls must be explicitly identified. Start with $1\leq\ell\leq 8$ for exact enumeration and increase only where the reference computation remains tractable. Choose $1\leq r\leq\ell$. Include normal-class geometries with simple constraints, correlations and fragmented sets. Do not use evaluation labels to tune learners.

## 8.2 State and algorithm interfaces

![Environment, educator, deployment and evaluator with access boundary](/figures/F10-model.svg)

*Figure F10. Information flow for the toy system. Ground truth is reserved for evaluation unless the task explicitly declares a full-information control.*

The environment samples education observations and evaluation encounters. A construction method takes the same education sample and creates a representation or repertoire. A decision function evaluates an object or local observation. The evaluator computes errors, coverage and cost counters. An independent reference enumerates the complete modeled language for small cases.

Implement the position-specific r-chunk family first.

For exhaustive recognition, compare direct observed-pattern constraints, the complete absent-chunk representation and a bitmap or indexed implementation of the same predicate.

For finite-repertoire construction, compare random rejection with explicit conditional sampling from the sample-valid detector set. Match the proposal law, replacement policy and requested repertoire size. Account separately for incomplete construction under finite budgets.

The conceptual distinction between r-chunk and full-length contiguous matching is required by Chapters 3–4. Executable full-length matching and L10-style compilation are optional only if they resolve a question not answered by the simpler model. Do not label a simple lookup baseline as a reproduction of L10's automaton.

## 8.3 Exact control cases

For $\ell=2,r=1,S_n=S=\{00,11\}$, the observed sets at both positions contain both bits. There are zero valid r-chunks and the closure is all four objects. Both direct and complementary exhaustive decisions miss the two target objects. For $r=2$, there are two valid full-window chunks and the exhaustive classifier recognizes both targets. The comparison illustrates a language limitation rather than a construction problem.

With the same correlated known class but education restricted to $S_n=\{00\}$, uniform independent surviving one-bit detectors give expected target coverage $1-2^{-M}$ and expected false-positive rate $1/2$ for $M\geq1$, under uniform within-class evaluation (§5.2).

Include the incomplete-exposure case in the exact reference checks. Enumerate the small repertoire space where needed rather than introducing a separate simulation family. Compare the complete absent-chunk repertoire with direct observed-pattern constraints, and distinguish those exhaustive decisions from the decisions of sampled finite repertoires.

Section 3.2 supplies a second exact r-chunk control with unequal, nonzero explicit representation counts. Its two classifiers agree despite their different list sizes. Include this case in the T08 reference checks.

Section 7.4 uses the same example to connect explicit representation counts, proposal survival and finite-repertoire coverage. Verify its survival probability of $1/4$ and the expected target coverage of $1/2$ by enumerating the four possible ordered repertoires of two independently sampled survivors. This extends the existing exact control, not the model family or experimental scope.

The full-length counterexample in §3.4 is a separate conceptual language control. It does not require implementing a full-length detector simulator: the candidate detectors can be enumerated directly from the stated three-bit example.

The two-world example in §2.2 supplies a separate information control: the same education sample can admit different correct classifications of an unseen object. This is distinct from a structural hole caused by a restricted detector language. The former concerns unavailable information; the latter can persist even when the true known class is completely known.

The standard-library starter in `models/model.py` enumerates binary strings, observed and absent chunks, exhaustive classification, structural holes, and target coverage under uniform evaluation. It includes independently stated exact unit tests in `models/test_model.py`. It is a reference, not an optimized implementation. T08 audits and extends it, and records the run output before using results in this chapter.

## 8.4 Opaque construction control

Expose $N$ candidate IDs with a hidden validity subset of size $k$. The construction algorithm can access candidate IDs and query deterministic validity but cannot inspect the hidden subset.

Compare independent uniform rejection with randomized enumeration without replacement for the first-success objective established in §4.4.

For the core comparison, evaluate success at matched candidate-attempt budgets, charging one oracle call per attempted candidate in the uncached implementations. Record candidate draws, distinct candidate IDs, actual oracle calls and auxiliary storage separately.

If caching is introduced, distinguish its effect on oracle calls from its effect on candidate draws. Do not compare a cached oracle-call budget directly with an uncached draw budget as though they were identical resources.

The evaluator knows $k$; reveal it to the construction algorithms only if equally permitted.

Include the empty-valid-subset control with finite termination and the exact example $N=6$, $k=2$, $b=3$ from §4.4.

The oracle does not model detector supports or target coverage. Its purpose is to verify the construction-access analysis, not comparative recognition performance.

A partial-structure extension is justified only if it resolves a named uncertainty and specifies the additional information, its acquisition cost and a comparator exploiting that structure.

## 8.5 Optional local extension

Section 6.1 establishes an exact two-site message-accounting example with matched final classifications, explicit observation access and a specified delivery deadline.

Together with the correlated-bit structural-hole control, it distinguishes useful local witnesses from cases requiring joint observations or additional communication.

These analytical examples are sufficient for the architectural foundation. They do not require an executable network model.

Retain a local-deployment experiment only if T08 identifies a consequential unresolved question that cannot be answered by these exact examples.

Any retained extension must match observation schedules, synchronization, reliability assumptions, decision deadlines and information access. Count alert, clearance, escalation and recovery traffic rather than alert messages alone.

A centralized full-information oracle may serve as an explicitly labeled control, not an automatically equal-information comparator.

## 8.6 Open questions

T08 freezes the model contract, chooses parameters, validates code against independent finite oracles and decides whether to retain the optional extensions. Keep Python, mathematical notation, diagrams and chapter definitions synchronized.
