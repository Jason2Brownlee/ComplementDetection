---
title: "A framework of suitability conditions"
weight: 70
---


## 7.1 The three decisions

A useful assessment asks separately whether a target representation is desirable, whether local or autonomous recognizers are desirable, and whether negative education is the appropriate construction route. These may lead to different answers. This chapter synthesizes Chapters 2–6; it does not assert a new universal theorem.

![Three distinct choices leading to a comparative assessment](/figures/F09-conditions.svg)

*Figure F09. Assessment sequence, not a necessary-and-sufficient decision tree. Any proposed benefit must survive matched alternatives.*

## 7.2 Conditions and their scope

| Condition or diagnostic | What it favors | Countercondition / evidence |
|---|---|---|
| Known-class access, scarce target data | One-class learning generally | Direct one-class learning shares the information; target labels remain underdetermined without additional assumptions (§§2.2, 2.5; L14). |
| Economical target supports under a required representation language | Complementary representation | Output negation or shared indexed constraints may eliminate the advantage. Explicit entry counts do not determine complete costs; different matching languages may also recognize different regions (§§3.1–3.5; L02, L15). |
| Cheap proposals and empirical tests | Screening | Low survival probability, expensive tests, duplicates (Ch. 4). |
| Difficult deliberate synthesis | Selection as a construction route | Symbolic structure, counting, compilation (Ch. 4; L05, L10). |
| Useful recognition structure and informative education | Generalization and coverage at acceptable tolerance | Structural and proposal holes, shared recognition across classes, exposure bias, score/decision differences and calibration limitations (§§5.1–5.4; L01, L04). |
| Local evidence and restricted communication | Autonomous recognition | Direct local constraint checks or local indistinguishability (Ch. 6). |
| Reuse and sufficiently long useful life | Amortized preparation | Renewal, poor coverage, short horizon, cheaper preparation (Ch. 6). |
| Stable or cheaply repairable known class | Reusable tolerance | Drift invalidates detectors; direct models may repair equally well (Ch. 6; open empirical question). |

These are favorable diagnostics, not individually necessary or jointly sufficient. For example, even expensive synthesis need not make screening practical if almost no candidate survives. Conversely, cheap rejection may be economical for a small repertoire even when symbolic synthesis is available.

## 7.3 Define feasibility before preference

For a stated system and performance requirements, form the set of architectures that can satisfy those requirements under their access and resource constraints. If a negatively educated repertoire cannot achieve sufficient coverage or tolerance, it is not viable, regardless of its speed. If it is viable, compare the cost vector with those of other feasible systems. A Pareto improvement means no worse in every stated dimension and strictly better in at least one; otherwise preferences require explicit trade-off weights or constraints. If an equivalent state can be constructed more cheaply, reject a construction-specific advantage even if the deployed architecture remains useful.

## 7.4 What would constitute a particularly good fit?

A candidate favorable system combines access to representative known-class encounters, useful candidate diversity, cheap generation and screening, difficult deliberate synthesis, a practical target cover, and a need for reusable autonomous recognition. These are premises to assess, not a jointly sufficient condition.

Empirical test access without economical synthesis is a candidate construction-specific rationale. The fully opaque idealization in §4.4 isolates the unstructured-search component of this rationale but does not establish that real recognition problems have this access structure.

Whether these properties favor negative education depends on achievable recognition performance, total costs and the available alternatives. T07 evaluates this proposed combination after the foundational comparisons are complete.

## 7.5 Open questions

T07 should replace the initial diagnostics with an evidence-linked assessment rubric, including what is known, what is conditional, what is empirically unverified and what would change a decision. Do not add a numerical suitability score with arbitrary weights. This chapter is the foundation freeze target: a reader should be able to use it without re-reading every source.
