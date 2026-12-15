---
title: "Predictions, reproduction, and experiments"
weight: 90
---

*Which mathematical predictions are verified by computation, and what do those results leave unresolved?*

## 9.1 Evidence types

A unit test checks an implementation against a known result. Mathematical reproduction independently implements a published or derived prediction. Sensitivity analysis changes assumptions to examine their consequences. Exploratory experiments seek relationships not already specified by the model.

These activities provide different kinds of evidence. Agreement with an exact identity verifies an implementation; it does not independently establish the empirical usefulness of its assumptions.

Run R-T08-V01 verifies the exact finite controls and reference implementation. Run R-T10-01 provides the retained numerical reproduction of exposure-dependent representation counts and finite-budget construction behavior. Neither run constitutes an exploratory experiment or an empirical application study.

The reference implementation uses the information boundaries, matching language, binary decision policy and resource-accounting conventions of Chapter 8. Equal-information comparisons share accessible observations and permitted queries. Equal-repertoire comparisons additionally match the required repertoire distribution or collection. Exhaustive-classifier comparisons match the modeled decision predicate.

Neither E01 nor E02 uses target labels to select parameters or construction policies.

## 9.2 E01 — Explicit representation and closure

**Question:** How do the expected size and variability of complete explicit r-chunk representations depend on education exposure?

### Predictions

The direct and complementary exhaustive r-chunk classifiers agree on every object (§3.2).

Their complete explicit entry counts satisfy

$$
N_P+N_N=t2^r.
$$

For independent uniform education observations, the expected absent count is

$$
\mathbb E[N_N]=t2^r(1-2^{-r})^n.
$$

This reproduces the complete-list count relationship in Esponda et al. (2004, §V-A, Eqs. 1–3), under the independent-draw assumptions of §3.3.

For independent nonuniform education observations,

$$
\mathbb E[N_N]=
\sum_{i=1}^{t}\sum_u(1-p_{i,u})^n.
$$

Window dependencies do not invalidate this expectation, but they affect count variability.

Uniform chunk marginals minimize the expected absent count at a fixed sample size. The skewed-exposure comparison is a sensitivity analysis of this relationship.

### Fixed configurations

E01 uses binary strings of length four and the following configurations.

| Width | Education law | Sample sizes |
|---|---|---|
| 3 | Uniform full-string draws | 1, 5, 6, 12 |
| 2 | Uniform full-string draws | 2, 3, 6, 7, 12 |
| 2 | Independent bits, probability of one equal to 0.9 | 2, 3, 6, 7, 12 |

Education observations are independent draws with replacement. The uniform distribution assigns every string integer weight one. The skewed distribution assigns a string containing $h$ ones integer weight $9^h$.

Both distributions have full support on the object universe. Under the known-class sampling model, the target class is therefore empty. These configurations examine representation counts, not target recognition accuracy.

The protocol specifies 4,096 sample repetitions per configuration. Each ordered education sample is supplied to three independently constructed representations:

- Complete observed-pattern index.
- Complete absent-pattern index.
- Shared observed-pattern byte table.

The retained trial records identify the configuration, random seed and education observations. They record explicit entry counts, logical construction and workspace counters, bitmap initialization and copy costs, and reachable representation sizes.

The primary stochastic metric is the absent count. The observed count follows exactly from the count identity and requires no separate statistical test. Sample standard deviations describe variability; the prespecified prediction checks concern expected counts rather than an independently specified variance model.

### Exact recognition controls

Recognition evaluation is conducted separately using the proper known classes and education samples in §8.3.

The four controls examine structural holes at two matching widths, incomplete education and the integrated example of §7.4. Each enumerates the complete object universe and compares the decisions and logical window-probe counts of all three indexed representations.

The exact evaluation results are reported in §9.4. Held-out known-class evaluation is conditional on absence from the education sample and is not an independent operational validation sample.

### Interpretation

E01 reproduces the uniform-exposure count expectation and examines its sensitivity to nonuniform exposure. The analytical crossover in §3.3 remains the canonical result; measurements close to that crossover need not resolve the exact side of the boundary.

The comparison of equivalent representations distinguishes explicit entry counts from implementation storage. Reachable Python object sizes are descriptive measurements, not estimates of minimum representation size, exclusive allocation or peak memory.

### Results — R-T10-01

The experiment used 4,096 education samples per configuration, producing
57,344 E01 trial records. Independent reconstruction of the observed and
absent pattern sets from every recorded sample found no disagreement
with the recorded entry counts or logical construction counters.

All 14 mean absent-count comparisons satisfied the prespecified simultaneous prediction tolerance in §9.5.

| Width | Exposure | Sample size | Predicted mean | Measured mean | Sample SD | SE |
|---:|---|---:|---:|---:|---:|---:|
| 3 | Uniform | 1 | 14.0000 | 14.0000 | 0.0000 | 0.0000 |
| 3 | Uniform | 5 | 8.2065 | 8.1880 | 1.2520 | 0.0196 |
| 3 | Uniform | 6 | 7.1807 | 7.1643 | 1.3548 | 0.0212 |
| 3 | Uniform | 12 | 3.2227 | 3.2537 | 1.4473 | 0.0226 |
| 2 | Uniform | 2 | 6.7500 | 6.7278 | 0.8861 | 0.0138 |
| 2 | Uniform | 3 | 5.0625 | 5.0688 | 1.2022 | 0.0188 |
| 2 | Uniform | 6 | 2.1357 | 2.1404 | 1.2514 | 0.0196 |
| 2 | Uniform | 7 | 1.6018 | 1.6096 | 1.1793 | 0.0184 |
| 2 | Uniform | 12 | 0.3801 | 0.3840 | 0.6311 | 0.0099 |
| 2 | Skewed | 2 | 8.0172 | 8.0088 | 1.0244 | 0.0160 |
| 2 | Skewed | 3 | 7.4529 | 7.4663 | 1.2829 | 0.0200 |
| 2 | Skewed | 6 | 6.2318 | 6.2256 | 1.5572 | 0.0243 |
| 2 | Skewed | 7 | 5.8968 | 5.9329 | 1.5713 | 0.0246 |
| 2 | Skewed | 12 | 4.5940 | 4.6189 | 1.5572 | 0.0243 |

Table: E01 complete absent-pattern counts. Predictions are analytical expectations; measured means, sample standard deviations (SD), and standard errors (SE) are reconstructed from R-T10-01. Values are rounded for presentation. The prespecified simultaneous half-widths are approximately 0.4659 entries for width three and 0.3494 entries for width two.

![Measured normalized absent-pattern counts and analytical predictions for three exposure and width combinations](/ComplementDetection/figures/F11-e01-counts.svg)

*Figure F11. E01 results from R-T10-01. Binary strings of length four, with 4,096 education samples per point. Counts are divided by the complete language size. Dashed segments connect analytical predictions at the tested sample sizes; symbols show measured means. Error bars show the prespecified simultaneous Hoeffding intervals, clipped to the valid range. The horizontal guide at one half marks equal explicit list counts.*

The measured means reproduce the predicted direction of the count crossover. For uniform exposure, the complementary list becomes smaller in expectation at six observations for width three and three observations for width two. The skewed two-bit exposure law delays this crossover to seven observations.

These crossover locations are analytical results from §3.3, not independently estimated experimental thresholds. In particular, the interval around the measured skewed-exposure mean at seven observations includes equal list counts.

The representation comparison also illustrates why explicit count economy is not sufficient to establish implementation economy.

For width two and 12 uniformly sampled observations, the measured mean reachable representation sizes were:

| Representation | Mean reachable bytes |
|---|---:|
| Complete observed index | 2,054.91 |
| Complete absent index | 267.77 |
| Shared observed-pattern byte table | 45.00 |

The byte table implements the same exhaustive recognition predicate and has the smallest recorded mean reachable size in all 14 configurations.

These sizes describe the particular Python implementation and runtime. They include reachable shared objects and container overhead, rather than measuring exclusive allocation, peak memory, portable encoding size, or minimum representation size.

The count reproduction therefore supports the representation analysis in Chapter 3 while reinforcing its qualification: a smaller complementary list need not be preferable to a shared or compiled representation.

## 9.3 E02 — Screening and construction

**Question:** How do survival probability and finite construction budgets affect screening effort and construction reliability relative to direct conditional construction?

### Predictions

For independent proposals with replacement and survival probability $p$, the unbounded number of draws required to obtain $M$ survivors has expectation $M/p$ and variance $M(1-p)/p^2$, provided $p>0$ (§4.1).

Let $K_j$ denote the number of valid proposals in $j$ independent draws, including hypothetical draws after an implementation would stop.

Then

$$
K_j\sim\operatorname{Binomial}(j,p).
$$

For a budget $b$, completion probability is

$$
\Pr(Q\leq b)=\Pr(K_b\geq M).
$$

The expected actual proposal count is

$$
\mathbb E[\min(Q,b)]
=\sum_{j=0}^{b-1}\Pr(K_j<M).
$$

The expected number of retained entries is

$$
\mathbb E[\min(K_b,M)]
=\sum_{a=1}^{M}\Pr(K_b\geq a).
$$

These identities follow by expressing each stopped count as a sum of indicators.

Let $c(d)$ be the number of education-observation matching tests required by candidate $d$, using the specified sample order and early rejection. Under uniform proposals, define

$$
\bar c=\frac{1}{|D|}\sum_{d\in D}c(d).
$$

Whether another proposal is required depends only on previous proposals. Its expected matching-test count, conditional on being required, is therefore $\bar c$.

The expected total number of matching tests is consequently

$$
\bar c\,\mathbb E[\min(Q,b)].
$$

This prediction counts logical matching tests, not elapsed time.

The exact integrated example with two requested survivors and a three-proposal budget has completion probability $5/32$ and expected stopped draw count $47/16$. R-T08-V01 verifies these quantities and the conditional distribution of completed repertoires.

### Fixed configurations

E02 uses three-bit objects, width two, four requested retained entries and a rejection budget of 16 proposals.

| Configuration | Ordered education sample | Valid entries | Survival probability |
|---|---|---:|---:|
| High | 000 | 6 | 3/4 |
| Intermediate | 000, 011, 101 | 2 | 1/4 |
| Low | 000, 001, 010, 011, 100, 101 | 1 | 1/8 |

Each configuration has a fixed education sample and 4,096 rejection repetitions.

The construction algorithms receive only the ordered education sample, matching language, requested output size, applicable construction budget and random inputs. The evaluator independently enumerates candidate validity and first-match test costs to establish the predictions.

The rejection implementation generates independent uniform proposals and retains repeated survivors. It returns partial output when the proposal budget is exhausted.

The constructive comparator builds the complete valid list from the same education sample and independently samples uniform survivor ranks with replacement. It receives no externally supplied validity set.

Under the assumptions of §4.2, the methods produce identically distributed completed repertoires. Their probabilities of completing construction need not agree.

The protocol specifies one constructive execution per configuration to record deterministic logical preprocessing and sampling counters. The completed-repertoire distribution is established analytically and verified by exact controls in R-T08-V01; repeated stochastic estimation of that distribution is unnecessary.

### Metrics and comparison contract

The rejection trial records retain ordered repertoires, including duplicate entries and incomplete outputs, together with:

- Completion status.
- Actual candidate proposals.
- Actual education matching tests.
- Retained entries.
- Reachable output-repertoire bytes.

Completion, stopped proposal count, matching-test count and retained-entry count are the four primary stochastic metrics. All trials, including unsuccessful ones, contribute to these finite-budget comparisons.

For the constructive comparator, the records include window updates, candidate-language tests, observed workspace entries, valid-list entries, rank draws, retained output and reachable output bytes.

Its logical preprocessing and sampling counters are deterministic for each fixed education sample. Its single recorded output size is illustrative rather than an estimate of a storage distribution.

No target recognition metric is used for construction selection.

### Interpretation

E02 compares scan-based independent rejection with explicit conditional construction under equal education information and matched completed-repertoire distributions.

The rejection proposal budget is not a shared total-resource budget. Preprocessing, validity tests, sampling and output costs are distinct accounting components.

Indexed validity checks and caching are also feasible with the same information and can change rejection costs without changing proposal survival probability.

The experiment examines construction effort and reliability. It does not establish a universal runtime ordering, an advantage over all rejection implementations or equivalent downstream behavior for incomplete and complete outputs.

### Results — R-T10-01

The experiment produced 12,288 rejection trials, with 4,096 repetitions
in each of the three fixed configurations.

All retained detector entries were sample-valid. All recorded completion states, retained-entry counts, proposal counts, and matching-test totals were consistent with the specified stopping and testing rules.

All 12 primary mean comparisons satisfied the prespecified simultaneous prediction tolerance in §9.5.

| Survival | Metric | Predicted mean | Measured mean | Sample SD | SE |
|---:|---|---:|---:|---:|---:|
| 3/4 | Completion | 0.999996 | 1.000000 | 0.000000 | 0.000000 |
| 3/4 | Proposals | 5.3333 | 5.3843 | 1.3731 | 0.0215 |
| 3/4 | Matching tests | 5.3333 | 5.3843 | 1.3731 | 0.0215 |
| 3/4 | Retained entries | 4.0000 | 4.0000 | 0.0000 | 0.0000 |
| 1/4 | Completion | 0.595013 | 0.612549 | 0.487228 | 0.007613 |
| 1/4 | Proposals | 13.2976 | 13.2817 | 3.1914 | 0.0499 |
| 1/4 | Matching tests | 29.9196 | 30.0061 | 6.4289 | 0.1005 |
| 1/4 | Retained entries | 3.3244 | 3.3638 | 0.9334 | 0.0146 |
| 1/8 | Completion | 0.130159 | 0.141846 | 0.348934 | 0.005452 |
| 1/8 | Proposals | 15.5766 | 15.5342 | 1.5216 | 0.0238 |
| 1/8 | Matching tests | 48.6770 | 48.4695 | 6.3819 | 0.0997 |
| 1/8 | Retained entries | 1.9471 | 1.9695 | 1.2184 | 0.0190 |

Table: E02 finite-budget rejection results. Predictions follow from the exact stopped-count identities. Measured summaries use all 4,096 trials per configuration, including incomplete outputs. Values are rounded for presentation. In the high-survival configuration, the predicted retained-entry mean is approximately 3.999996 before rounding.

![Predicted and measured probabilities of completing the requested repertoire within 16 proposals](/ComplementDetection/figures/F12-e02-completion.svg)

*Figure F12. E02 completion results from R-T10-01. Each configuration requests four retained entries within 16 independent proposals. Open diamonds show exact analytical probabilities; filled circles show measured completion fractions. Error bars show the prespecified simultaneous Hoeffding intervals, with half-width approximately 0.02912 before clipping to the probability range.*

The numbers of completed rejection trials were 4,096, 2,509, and 581 for survival probabilities 3/4, 1/4, and 1/8, respectively.

The low-survival configuration illustrates the distinction between feasibility and construction reliability. Exactly one valid detector identity exists, and repeated accepted entries are permitted, but most rejection trials fail to produce the requested four entries within the budget.

Every completed repertoire in this configuration contains four copies of the same detector identity. Completion therefore establishes satisfaction of the requested construction contract, not detector diversity, increased recognition coverage, or operational suitability. The distinction between repertoire size and recognition coverage is established in §§2.1 and 7.4.

The high-survival configuration produced no incomplete repertoires. This observation is consistent with the small but nonzero predicted failure probability. Zero measured failures do not establish certain completion, and a zero empirical standard deviation does not establish zero underlying variability.

The constructive comparator produced four valid entries in every configuration. Its deterministic logical counters were:

| Survival | Window updates | Language tests | Observed workspace entries | Valid-list entries | Rank draws |
|---:|---:|---:|---:|---:|---:|
| 3/4 | 2 | 8 | 2 | 6 | 4 |
| 1/4 | 6 | 8 | 6 | 2 | 4 |
| 1/8 | 12 | 8 | 7 | 1 | 4 |

Table: R-T10-01 conditional-construction counters. Each configuration is evaluated once because these counters are deterministic for its fixed education sample.

Unlike independent rejection, this construction method exploits the explicit structure of the matching language. It computes the valid list from the same education observations and requires no additional validity oracle or target labels.

The construction methods match completed-repertoire distributions under the assumptions of §4.2. They do not match incomplete-output behavior, and the rejection proposal budget is not a shared total-resource budget.

The increase in rejection matching tests across the configurations reflects both the survival probability and the education-sample testing costs. The samples differ in length and content, so these results do not isolate the effect of survival probability on matching-test cost.

The logical counters must not be combined into a single operation count without a justified cost model. Indexed or cached rejection could also change the screening costs.

E02 verifies the construction predictions for the specified implementations. It does not establish a universal runtime, storage, recognition, or lifecycle ordering.

## 9.4 Coverage and opaque-access controls

R-T08-V01 verifies the following exact finite controls:

- Exhaustive direct and complementary decision equivalence.
- Structural holes and matching-width dependence.
- Incomplete-exposure false-positive and target-coverage behavior.
- Integrated representation, survival and coverage relationships.
- Conditional sampling and budgeted rejection identities.
- Empty-valid-set termination.
- Opaque verified-first-success search.

The deterministic recognition controls recorded in R-T10-01 were independently reconstructed from their declared known classes and education samples. All decisions, evaluation counts, and logical window-probe totals agreed exactly.

| Control | Known objects | Target objects | False positives | True positives | Held-out known errors | Probes per classifier |
|---|---:|---:|---:|---:|---|---:|
| Correlated bits, width 1 | 2 | 2 | 0 | 0 | Undefined (empty class) | 8 |
| Correlated bits, width 2 | 2 | 2 | 0 | 2 | Undefined (empty class) | 4 |
| Incomplete exposure | 2 | 2 | 1 | 2 | 1 of 1 | 6 |
| Integrated example | 3 | 5 | 0 | 3 | Undefined (empty class) | 14 |

Table: Exact finite recognition controls recorded in R-T10-01. The complete observed index, complete absent index, and shared byte table agree on every object and visit the same number of windows under their common evaluation order.

These are exhaustive finite-population evaluations, not sampled operational performance estimates. They confirm that representation equivalence does not eliminate structural holes or false positives caused by incomplete education.

The integrated example uses the complete valid detector set. Its target coverage is therefore 3/5, which must not be confused with the expected coverage of 1/2 for the two-entry sampled repertoire in §7.4.

The opaque comparison retains the access contract in §8.4. Randomized enumeration avoids repeated candidate queries but requires an explicit candidate pool in the reference implementation. Independent rejection requires no such pool.

Exact finite enumeration verifies success probabilities, stopped
attempt counts, returned-candidate distributions and termination states
for the opaque-access controls. These quantities do not require
additional stochastic estimation.

The analytical locality, communication and renewal controls are
developed in Chapter 6. The computational evidence does not include
a distributed simulator or a stochastic coverage experiment.

## 9.5 Execution, uncertainty and stopping rule

The experiments follow the prespecified protocol T09-v1, implemented
in `models/run_experiments.py`. Reproduction instructions and artifact
locations are recorded in `models/README.md`.

The deterministic plan mode verifies configured predictions and exact recognition controls without executing the stochastic experiments.

The protocol uses the following seed schedules, with zero-based configuration index $c$ and repetition index $j$:

| Procedure | Seed |
|---|---|
| E01 education sampling | 1000000 + 10000c + j |
| E02 rejection | 2000000 + 10000c + j |
| E02 constructive comparator | 3000000 + c |

These schedules allocate distinct deterministic seeds. Exact random-stream reproduction depends on the Python implementation and version. Statistical interpretation assumes independent sampling under the specified laws.

There are 14 E01 primary comparisons and 12 E02 primary comparisons, the latter comprising four metrics for each of three configurations. Each stochastic configuration uses 4,096 repetitions.

For a primary metric bounded between zero and $A$, the prespecified simultaneous Hoeffding half-width is

$$
A\sqrt{\frac{\ln(2K/\alpha)}{2R}},
$$

where $K=26$, $\alpha=0.05$ and $R=4096$.

The normalized half-width is approximately 0.02912. The union bound gives simultaneous coverage of at least 95 percent under the independent-sampling assumptions.

For E01, the metric bound is the complete language size. The E02 bounds are one for completion, the proposal budget for draws, the budget times sample length for matching tests, and the requested repertoire size for retained entries.

The retained summaries report empirical means, sample standard deviations and standard errors. The bounded-variable intervals provide the prespecified prediction checks; storage summaries are descriptive.

Exact identities require zero disagreement. Numerical predictions are retained as exact rational values in the run configuration.

The protocol specifies a single execution with fixed repetition counts
and no changes to seeds, sample sizes or parameters in response to
observed results. The original execution artifacts provide the record
against which discrepancies and subsequent verification can be assessed.

The archived run packet records its run ID, source hashes, Python version, platform, configuration, seeds, exact control outputs, raw trial records and summary statistics.

### Executed run and verification

Run R-T10-01 executed the prespecified protocol T09-v1. Its configuration,
execution metadata, compressed raw trial records and summaries are
retained in `models/runs/R-T10-01/`.

The recorded runtime was CPython 3.15.2 on macOS 13.7.8, x86-64. The recorded SHA-256 hashes of the model, test suite, and experiment runner match the supplied source files.

The packet contains exactly 69,632 stochastic trial records and three separately recorded conditional-construction outputs. Every trial identifier and seed conforms to the frozen schedule.

Independent weighted marginal calculations reproduced all 14 E01 rational predictions. Independent finite-state probability propagation reproduced all 12 E02 rational predictions.

All primary statistics and descriptive storage summaries were reconstructed from the raw records. All 26 prespecified prediction comparisons passed. The largest absolute prediction discrepancy relative to its permitted half-width was approximately 0.602, for intermediate-survival completion probability.

For E02, retained entries and stopping states were checked directly. Recorded matching-test totals were checked against attainable costs for the possible rejected candidates. Individual rejected candidate identities are not preserved in the raw records.

The seed schedule and sampling implementation were inspected, but the original random-number streams were not replayed. Distinct seed identifiers do not by themselves prove statistical independence; the uncertainty interpretation retains the independent-sampling assumptions of the protocol.

The pre-run verification log, `models/R-T10-01-verification.txt`, is empty. This is a provenance limitation. The later `models/R-T10-01-postrun-verification.txt` records ten successful tests and a deterministic plan identical to the saved run configuration.

Separate deterministic verification passed all ten tests under
Python 3.13.5. The regenerated plan agreed with the recorded
configuration apart from seven implementation-dependent reachable-byte
measurements. No logical prediction, exact decision or operation-count
discrepancy was found.

This later verification supports implementation correctness but does not establish that the verification suite passed immediately before the original execution. The original runtime and its memory measurements were not independently reproduced.

The stochastic experiments were not rerun during assessment. No experimental repair was necessary.

F04 remains an analytical prediction figure. F11 and F12 distinguish the retained measurements from their corresponding predictions.

The retained experiments provide bounded computational reproduction and sensitivity analysis. E01 supports the exposure-dependent count analysis while illustrating the importance of stronger equivalent representations. E02 supports the finite-budget construction analysis while demonstrating why accessible symbolic structure provides a substantive alternative to rejection.

Agreement with the predictions verifies selected consequences of the model and its implementation. It does not independently validate the modeling assumptions, establish useful operational generalization, or demonstrate superiority of negative education over the strongest feasible alternatives.

The exact controls establish the relevant information, recognition-language, coverage and construction limitations. Together, these results are sufficient for the bounded model system's explanatory purpose. Application suitability must be assessed separately using Chapter 7.


