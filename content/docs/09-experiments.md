---
title: "Predictions, reproduction, and experiments"
weight: 90
---


## 9.1 Evidence types

A unit test checks code against a known case. A mathematical reproduction independently implements a published or derived result. Sensitivity analysis changes assumptions to identify limits. An exploratory experiment can suggest a new relationship but does not establish it without suitable follow-up. Report these separately. The prior project ran no computational experiments; this chapter starts with protocols and exact expectations only.

Unless a protocol explicitly declares another decision policy, the core finite-model classification experiments use the binary match-as-target convention of Chapter 2. Report raw recognition coverage separately where it differs from final decisions. An alert-only or abstaining extension must specify its terminal decision states, clearance or escalation rules, and class-conditional outcome probabilities before execution.

Equal-information comparisons share accessible data and queries. Equal-repertoire comparisons additionally match the retained collection, including its multiplicity or distribution where relevant. Exhaustive-classifier comparisons match the modeled decision predicate. Do not infer equal operational costs from decision equivalence alone.

## 9.2 E01 — Explicit representation and closure

**Question:** Under the r-chunk language, how do modeled decisions and explicit counts change with sample size and structure?

**Prediction:** The exhaustive direct and complementary r-chunk classifiers agree on every object. The complete explicit counts always sum to $t2^r$. Under iid uniform full-string draws, expected counts cross at the value derived in §3.3. Under iid nonuniform exposure, use the exact chunk-marginal expectation derived in the same section. Uniform marginals minimize the expected absent count at fixed sample size; skew can delay or eliminate the expected count crossover. These predictions concern complete explicit representations, not minimum storage or lifecycle cost.

**Protocol:** Exhaustively enumerate tiny universes and training subsets. For count verification, generate iid full-string observations from prespecified uniform and skewed laws and compare observed sets, absent sets and bitmaps.

Use the uniform and independent skewed-bit examples in §3.3 as analytical reference cases. For the skewed case, record the generating bit probability and derive the window marginals from that law rather than estimating the predicted means from the same samples used for verification.

Include the exact unequal-list example in §3.2. Record the logical count of entries separately from actual representation storage, including bitmap allocation and indexing overhead.

Keep representation-count verification distinct from recognition evaluation. Uniform sampling over the entire object universe corresponds to a full-support known-class distribution and therefore has no nonempty target complement. Do not report target-detection rates for that setting.

For recognition evaluation, use separately specified proper known classes, education laws, held-out known-class encounters and target encounter laws. Record counts, modeled closure size, true errors and storage accounting separately. Include the exact structural-hole and incomplete-exposure controls, whether or not E03 is retained.

For the incomplete-exposure control, verify the exact conditional coverage prediction in §5.2 by enumerating small ordered repertoires with replacement. Record false-positive and true-positive rates separately. This is an exact identity check, not a stochastic generalization benchmark.

Do not use evaluation labels to select the matching width, repertoire size or education policy. If a target-informed parameter-selection control is retained, identify its additional information explicitly.

Use repeated independent sample draws, seeds and uncertainty for empirical means. Reproduce analytical curves and overlay measured means only after execution.

**Interpretation:** Failure of exact equality indicates a code or definition error. A shifted count crossover under skew is a sensitivity result, not evidence against the uniform theorem. A smaller repertoire does not imply lower error.

## 9.3 E02 — Screening and construction

**Question:** When does rejection become costly, and how does empirical access affect the construction choice?

**Prediction:** For independent uniform candidate draws with replacement and positive survival probability $p$, the expected number of draws required to obtain $M$ survivors without a draw limit is $M/p$, with variance $M(1-p)/p^2$. Completion probability within a draw budget follows the binomial-tail identity in §4.1. Exact conditional sampling produces the same completed survivor law at matched replacement policy. Under a fixed draw budget, compare that law conditional on completion and report incomplete construction separately. Under the opaque oracle, first-success probabilities and expected attempt counts follow §4.4 for independent rejection and randomized enumeration.

**Protocol:** For shared education samples, compare rejection and explicit conditional sampling at matched requested repertoire size, uniform proposal distribution and replacement policy. Computing the valid set is part of the constructive method's cost. Record preprocessing, candidate generation, matching tests, early exits, auxiliary storage, retained output and incomplete construction.

Separately compare deterministic absent-set construction and direct observed-pattern constraints under the same exhaustive recognition predicate. Do not compare exhaustive decisions against arbitrary finite-repertoire decisions as though they were necessarily equivalent.

For the opaque control, vary $N$, $k$ and attempt budget $b$ under the access contract in §8.4. Verify the exact six-candidate example before repeated trials. Record actual oracle calls and repeated candidate IDs separately from attempts. For $k=0$, terminate at a declared finite budget rather than loop indefinitely.

T09 specifies the parameter grid, repetitions, seeds, uncertainty and stopping rules before execution.

**Interpretation:** A test-count improvement is not a universal runtime or lifecycle result. The opaque oracle verifies search behavior only.

Computing a valid detector set from shared education observations is an equal-information construction route, provided its preprocessing and storage costs are included. Supplying a hidden valid set externally, when it is not available through the shared information and permitted queries, is an additional-information control.

## 9.4 E03 — Coverage and local constraints (conditional)

**Question:** How do exposure, language and locality constrain useful recognition?

**Prediction:** Structural holes persist regardless of repertoire size when true tolerance and the detector language are preserved. Incomplete exposure can admit detectors that recognize previously unreachable targets while also introducing false alarms. Direct local constraint violations and exhaustive complementary local detectors produce identical raw recognition outcomes when they use the same chunk constraints. Their final decisions agree under matched decision policies.

**Protocol:** Enumerate correlated and simple-constraint worlds; hold out normal cases and use prespecified target laws. Vary $r$, sample size, and repertoire budget. Measure false alarms, misses, coverage and abstentions separately. If a local-deployment extension is justified, count messages and deadline outcomes using the same observation schedule for all methods. Include the one-bit correlated-world negative control.

The exact message-accounting example in §6.1 already establishes the relevant alert-only communication mechanism and its dependence on clearance guarantees. Reproducing its arithmetic in a network simulator would not resolve an additional scientific question.

Retain the local-deployment component of E03 only if a specific unresolved comparison survives T08 and T09. Otherwise, keep the architectural results analytical and omit the distributed simulation.

## 9.5 Reporting template and stopping rule

For each retained run record ID, purpose, code commit, Python version, configuration, seed(s), raw output path, sample sizes, metrics, uncertainty, prediction, comparison, result and limitations. Save the plot generator or underlying data. Use actual numerical results and figures only after inspecting outputs. Exact identities need exact verification, not arbitrary significance testing. Prespecify stochastic repetitions and tolerances at T09 before running; if a prediction fails, isolate the cause before rerunning.

Stop after the core two experiment families and any small coverage control that resolves a remaining question. A full distributed or continuous model is not required. No run IDs, measured plots or experimental results have yet been entered here. T09 converts the protocols into a frozen run packet; T10 integrates inspected outputs and interpretations.
