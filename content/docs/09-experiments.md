---
title: "Chapter 9: Predictions, reproduction, and experiments"
weight: 90
---

*Which mathematical predictions are verified by computation, and what do those results leave unresolved?*

The computational results support the mathematical predictions about representation size, candidate survival, and finite-budget construction. This gives us confidence in the selected relationships established by the models. It also helps us understand which questions have been answered and which still require evidence from the particular application we wish to build.

## 9.1 Evidence types {#sec-9-1}

Suppose a mathematical model predicts that a particular education process will leave an average of five absent patterns. We can implement the process, repeat it and compare the measured average with the prediction.

Agreement would tell us something useful about the relationship between the mathematics and the implemented process. It would not tell us that real network traffic, molecular binding or another application follows the assumed education law.

The distinction between verifying a model and validating its applicability is central to the experiments in this chapter.

A unit test checks an implementation against a known result. Mathematical reproduction independently implements a published or derived prediction. Sensitivity analysis changes assumptions to examine their consequences. Exploratory experiments seek relationships not already specified by the model.

These activities provide different kinds of evidence. Agreement with an exact identity verifies an implementation; it does not independently establish the empirical usefulness of its assumptions.

The computational investigation combines exact finite checks of the reference implementation with two systematic numerical experiments. E01 examines exposure-dependent representation counts, while E02 examines construction under finite proposal budgets. Both compare computed outcomes with mathematical predictions established independently of the measurements.

These experiments are computational reproductions and sensitivity analyses, rather than exploratory investigations or empirical studies of application performance.

For reproducibility, the two experiments are identified as E01 and E02. Their recorded computational execution is identified as R-T10-01, and the reference implementation verification is identified as R-T08-V01. These identifiers allow the results presented in this chapter to be traced to the accompanying software, configurations, verification records, and experimental data described in [Appendix B](appendix-b-computational-methods.md).

The reference implementation uses the information boundaries, matching language, binary decision policy and resource-accounting conventions of [Chapter 8](08-model-system.md). Equal-information comparisons share accessible observations and permitted queries. Equal-repertoire comparisons additionally match the required repertoire distribution or collection. Exhaustive-classifier comparisons match the modeled decision predicate.

Neither E01 nor E02 uses target labels to select parameters or construction policies.

## 9.2 E01 — Explicit representation and closure {#sec-9-2}

**Question:** How do the expected size and variability of complete explicit r-chunk representations depend on education exposure?

Imagine maintaining a catalogue of every pattern observed during education. An equivalent recognition mechanism could instead maintain a catalogue of the patterns that have never been observed. As education continues, the first catalogue generally grows and the second shrinks.

The mathematical prediction from [Chapter 3](03-representation.md) is that their expected sizes depend on the distribution of education observations, not merely on the number of observations.

E01 examines this prediction across fourteen exposure configurations, each using 4,096 independently generated education samples under its declared sampling law. All fourteen measured mean comparisons agree with their analytical predictions within the prespecified uncertainty tolerance.

The experiment also demonstrates an important engineering qualification: a shared byte table can represent the same recognition information more economically than either explicit list in the reference implementation.

Thus the question is not simply whether the complement becomes smaller. It is whether the resulting recognition information has a useful representation.

### Predictions

The direct and complementary exhaustive r-chunk classifiers agree on every object ([§3.2](03-representation.md#sec-3-2)).

Their complete explicit entry counts satisfy

$$
N_P+N_N=t2^r.
$$

For independent uniform education observations, the expected absent count is

$$
\mathbb E[N_N]=t2^r(1-2^{-r})^n.
$$

This reproduces the complete-list count relationship in Esponda et al. (2004, §V-A, Eqs. 1–3), under the independent-draw assumptions of [§3.3](03-representation.md#sec-3-3).

For independent nonuniform education observations,

$$
\mathbb E[N_N]=
\sum_{i=1}^{t}\sum_u(1-p_{i,u})^n.
$$

Window dependencies do not invalidate this expectation, but they affect count variability.

Uniform chunk marginals minimize the expected absent count at a fixed sample size. The skewed-exposure comparison is a sensitivity analysis of this relationship.

The underlying calculation treats each possible position-specific pattern as a separate question: what is the probability that education has never encountered it? Adding these absence probabilities gives the expected size of the complementary list.

Patterns need not disappear from that list at the same rate. Under skewed exposure, common patterns are learned quickly while rare patterns can remain absent for much longer. Consequently, the complementary list can remain large even after many observations.

### Fixed configurations

E01 uses binary strings of length four and the following configurations.

[Table 9.1](#table-9-1) specifies the E01 configurations.

###### Table 9.1 — E01 experimental configurations {#table-9-1}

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

Recognition evaluation is conducted separately using the proper known classes and education samples in [§8.3](08-model-system.md#sec-8-3).

The four controls examine structural holes at two matching widths, incomplete education and the integrated example of [§7.4](07-conditions.md#sec-7-4). Each enumerates the complete object universe and compares the decisions and logical window-probe counts of all three indexed representations.

The exact evaluation results are reported in [§9.4](#sec-9-4). Held-out known-class evaluation is conditional on absence from the education sample and is not an independent operational validation sample.

### Interpretation

E01 reproduces the uniform-exposure count expectation and examines its sensitivity to nonuniform exposure. The analytical crossover in [§3.3](03-representation.md#sec-3-3) remains the canonical result; measurements close to that crossover need not resolve the exact side of the boundary.

The comparison of equivalent representations distinguishes explicit entry counts from implementation storage. Reachable Python object sizes are descriptive measurements, not estimates of minimum representation size, exclusive allocation or peak memory.

### Results — R-T10-01

The experiment used 4,096 education samples per configuration, producing
57,344 E01 trial records. Independent reconstruction of the observed and
absent pattern sets from every recorded sample found no disagreement
with the recorded entry counts or logical construction counters.

All 14 mean absent-count comparisons satisfied the prespecified simultaneous prediction tolerance in [§9.5](#sec-9-5).

[Table B.9](appendix-b-computational-methods.md#table-b-9) reports all fourteen predicted and measured means, sample standard deviations, standard errors and prediction-check outcomes. [Figure 9.1](#f11) presents the same primary results graphically.

###### Figure 9.1 — E01 representation-count results {#f11}

![Measured normalized absent-pattern counts and analytical predictions for three exposure and width combinations](/ComplementDetection/figures/F11-e01-counts.svg)

*E01 results from R-T10-01. Binary strings of length four, with 4,096 education samples per point. Counts are divided by the complete language size. Dashed segments connect analytical predictions at the tested sample sizes; symbols show measured means. Error bars show the prespecified simultaneous Hoeffding intervals, clipped to the valid range. The horizontal guide at one half marks equal explicit list counts.*

Read the vertical axis as the fraction of possible detector identities that remain absent from education. Above the horizontal guide, the absent-pattern list is larger than the observed-pattern list. Below it, the absent-pattern list is smaller.

The two width-two series show why exposure matters. They have the same complete recognition language, but the skewed distribution leaves more patterns unseen at the tested sample sizes. The complementary list consequently remains larger for longer.

The symbols and dashed segments answer a different question: whether the measured averages agree with the predicted averages. The error bars indicate the prespecified uncertainty intervals for those comparisons, rather than the spread of individual education samples.

Neither axis measures target recognition accuracy. In these configurations the education laws have full support on the entire object universe, so there is no target class against which to evaluate such accuracy.

The measured means reproduce the predicted direction of the count crossover. For uniform exposure, the complementary list becomes smaller in expectation at six observations for width three and three observations for width two. The skewed two-bit exposure law delays this crossover to seven observations.

These crossover locations are analytical results from [§3.3](03-representation.md#sec-3-3), not independently estimated experimental thresholds. In particular, the interval around the measured skewed-exposure mean at seven observations includes equal list counts.

The representation comparison also illustrates why explicit count economy is not sufficient to establish implementation economy.

For width two and 12 uniformly sampled observations, [Table 9.2](#table-9-2) reports the measured mean reachable representation sizes:

###### Table 9.2 — E01 reachable representation sizes in a selected configuration {#table-9-2}

| Representation | Mean reachable bytes |
|---|---:|
| Complete observed index | 2,054.91 |
| Complete absent index | 267.77 |
| Shared observed-pattern byte table | 45.00 |

The byte table implements the same exhaustive recognition predicate and has the smallest recorded mean reachable size in all 14 configurations. [Table B.10](appendix-b-computational-methods.md#table-b-10) reports the complete set of configuration-level storage measurements.

These sizes describe the particular Python implementation and runtime. They include reachable shared objects and container overhead, rather than measuring exclusive allocation, peak memory, portable encoding size, or minimum representation size.

The count reproduction therefore supports the representation analysis in [Chapter 3](03-representation.md) while reinforcing its qualification: a smaller complementary list need not be preferable to a shared or compiled representation.

An engineer encountering a favorable count crossover should first ask whether the application actually requires explicit detector identities. If the required output is an exhaustive recognition decision, an indexed, shared or compiled representation may avoid the cost of maintaining either explicit list.

The result supports comparing representation choices. It does not support choosing complementary representation solely because the complement contains fewer entries.

## 9.3 E02 — Screening and construction {#sec-9-3}

**Question:** How do survival probability and finite construction budgets affect screening effort and construction reliability relative to direct conditional construction?

Suppose a deployment requires four detector entries, but preparation can examine only sixteen candidate proposals. Even if valid detectors exist, screening might not produce the required output before the budget expires.

E02 examines this problem at three survival probabilities. It compares the predicted and measured behavior of independent rejection with a constructive alternative that derives the valid detector list from the same education sample.

The experiment contains 4,096 rejection trials for each survival probability. All twelve primary prediction comparisons satisfy the prespecified uncertainty tolerance. The measured probability of completing the requested repertoire falls substantially as survival becomes less likely.

Direct conditional construction produces all four requested entries in each fixed configuration because it can exploit the accessible matching structure.

This illustrates a distinction with practical consequences: the existence of a valid solution, the probability of obtaining it within a budget, and the cost of constructing it are separate properties.

### Predictions

For independent proposals with replacement and survival probability $p$, the unbounded number of draws required to obtain $M$ survivors has expectation $M/p$ and variance $M(1-p)/p^2$, provided $p>0$ ([§4.1](04-construction.md#sec-4-1)).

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

The three quantities answer different operational questions.

- Completion probability asks whether enough valid candidates arrive before the budget expires.
- Expected actual proposal count asks how much screening is performed, allowing successful construction to stop early.
- Expected retained-entry count asks how much output is obtained, including partial repertoires from unsuccessful construction attempts.

A construction method can have a high average proposal count without producing much useful output. Likewise, an incomplete repertoire may contain valid entries without satisfying the deployment contract.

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

[Table 9.3](#table-9-3) specifies the E02 configurations.

###### Table 9.3 — E02 experimental configurations {#table-9-3}

| Configuration | Ordered education sample | Valid entries | Survival probability |
|---|---|---:|---:|
| High | 000 | 6 | 3/4 |
| Intermediate | 000, 011, 101 | 2 | 1/4 |
| Low | 000, 001, 010, 011, 100, 101 | 1 | 1/8 |

Each configuration has a fixed education sample and 4,096 rejection repetitions.

The construction algorithms receive only the ordered education sample, matching language, requested output size, applicable construction budget and random inputs. The evaluator independently enumerates candidate validity and first-match test costs to establish the predictions.

The rejection implementation generates independent uniform proposals and retains repeated survivors. It returns partial output when the proposal budget is exhausted.

The constructive comparator builds the complete valid list from the same education sample and independently samples uniform survivor ranks with replacement. It receives no externally supplied validity set.

Under the assumptions of [§4.2](04-construction.md#sec-4-2), the methods produce identically distributed completed repertoires. Their probabilities of completing construction need not agree.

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

All 12 primary mean comparisons satisfied the prespecified simultaneous prediction tolerance in [§9.5](#sec-9-5).

[Table B.12](appendix-b-computational-methods.md#table-b-12) reports all twelve primary numerical comparisons, including means, sample standard deviations, standard errors and prediction-check outcomes. The completion results are particularly useful for understanding the consequences of a fixed proposal budget.

###### Figure 9.2 — E02 repertoire-completion results {#f12}

![Predicted and measured probabilities of completing the requested repertoire within 16 proposals](/ComplementDetection/figures/F12-e02-completion.svg)

*E02 completion results from R-T10-01. Each configuration requests four retained entries within 16 independent proposals. Open diamonds show exact analytical probabilities; filled circles show measured completion fractions. Error bars show the prespecified simultaneous Hoeffding intervals, with half-width approximately 0.02912 before clipping to the probability range.*

[Figure 9.2](#f12) compares the predicted probability of completing construction with the observed fraction of completed trials. The open diamonds describe the mathematical prediction; the filled circles describe the retained experimental results.

[Table 9.4](#table-9-4) gives the corresponding numerical results and mean retained-entry counts.

###### Table 9.4 — Principal E02 construction outcomes {#table-9-4}

| Candidate survival | Predicted completion | Measured completion | Completed trials | Mean retained entries |
|---:|---:|---:|---:|---:|
| 3/4 | 99.9996% | 100.00% | 4,096 of 4,096 | 4.0000 |
| 1/4 | 59.50% | 61.25% | 2,509 of 4,096 | 3.3638 |
| 1/8 | 13.02% | 14.18% | 581 of 4,096 | 1.9695 |

*Principal E02 construction outcomes from R-T10-01. Each trial requests four retained entries within sixteen proposals. Percentages are rounded; [Table B.12](appendix-b-computational-methods.md#table-b-12) provides the full comparison statistics and uncertainty checks.*

At high survival, screening usually terminates well before exhausting its budget: the measured mean proposal count is approximately 5.38. At intermediate and low survival, this rises to approximately 13.28 and 15.53 proposals.

In the low-survival configuration, rejection uses nearly its entire proposal budget on average yet returns fewer than two entries on average. Exactly one valid detector identity exists and repeated entries are permitted, so obtaining four entries is feasible; most trials nevertheless fail to complete within the budget. This is a construction reliability problem, not an absence of valid candidates.

Every completed repertoire in this configuration contains four copies of the same detector identity. Completion therefore establishes satisfaction of the requested construction contract, not detector diversity, increased recognition coverage, or operational suitability. The distinction between repertoire size and recognition coverage is established in [§2.1](02-formal-problem.md#sec-2-1) and [§7.4](07-conditions.md#sec-7-4).

The high-survival configuration produced no incomplete repertoires. This observation is consistent with the small but nonzero predicted failure probability. Zero measured failures do not establish certain completion, and a zero empirical standard deviation does not establish zero underlying variability.

The constructive comparator produced four valid entries in every configuration. It examined the eight candidate identities once when constructing each valid list, then made four survivor-rank draws. Its observed-pattern preprocessing required two, six or twelve window updates, depending on the education sample.

[Table B.13](appendix-b-computational-methods.md#table-b-13) reports the complete deterministic counters, and [Table B.14](appendix-b-computational-methods.md#table-b-14) records the retained constructive outputs.

Unlike independent rejection, this construction method exploits the explicit structure of the matching language. It computes the valid list from the same education observations and requires no additional validity oracle or target labels.

The construction methods match completed-repertoire distributions under the assumptions of [§4.2](04-construction.md#sec-4-2). They do not match incomplete-output behavior, and the rejection proposal budget is not a shared total-resource budget.

The increase in rejection matching tests across the configurations reflects both the survival probability and the education-sample testing costs. The samples differ in length and content, so these results do not isolate the effect of survival probability on matching-test cost.

The logical counters must not be combined into a single operation count without a justified cost model. Indexed or cached rejection could also change the screening costs.

The practical implication is that an unfavorable survival probability should prompt examination of the available construction access. If valid candidates can be derived directly, repeated screening may be unnecessary. If their behavior is genuinely opaque, the search mechanisms of [§4.4](04-construction.md#sec-4-4) become more relevant.

Even in the latter case, the costs of testing, retaining candidates, avoiding repeated queries and preparing the final deployment still require comparison.

## 9.4 Coverage and opaque-access controls {#sec-9-4}

R-T08-V01 verifies the following exact finite controls:

- Exhaustive direct and complementary decision equivalence.
- Structural holes and matching-width dependence.
- Incomplete-exposure false-positive and target-coverage behavior.
- Integrated representation, survival and coverage relationships.
- Conditional sampling and budgeted rejection identities.
- Empty-valid-set termination.
- Opaque verified-first-success search.

The deterministic recognition controls recorded in R-T10-01 were independently reconstructed from their declared known classes and education samples. All decisions, evaluation counts, and logical window-probe totals agreed exactly.

[Table 9.5](#table-9-5) summarizes the exact recognition control outcomes.

###### Table 9.5 — Exact finite recognition controls {#table-9-5}

| Control | Known objects | Target objects | False positives | True positives | Held-out known errors | Probes per classifier |
|---|---:|---:|---:|---:|---|---:|
| Correlated bits, width 1 | 2 | 2 | 0 | 0 | Undefined (empty class) | 8 |
| Correlated bits, width 2 | 2 | 2 | 0 | 2 | Undefined (empty class) | 4 |
| Incomplete exposure | 2 | 2 | 1 | 2 | 1 of 1 | 6 |
| Integrated example | 3 | 5 | 0 | 3 | Undefined (empty class) | 14 |

*Exact finite recognition controls recorded in R-T10-01. The complete observed index, complete absent index, and shared byte table agree on every object and visit the same number of windows under their common evaluation order.*

These are exhaustive finite-population evaluations, not sampled operational performance estimates. They confirm that representation equivalence does not eliminate structural holes or false positives caused by incomplete education.

Read the four rows as four deliberately different recognition situations.

- The first correlated-bit control cannot recognize either target because neither individual bit provides a sound target witness.
- The second control changes the matching width, making both targets recognizable without introducing known-class errors.
- The incomplete-exposure control recognizes both targets but also incorrectly flags an unseen known object.
- The integrated example recognizes three of five targets while preserving complete known-class tolerance.

All three indexed representations agree within each row. The important differences are between the recognition problems, not between the equivalent representations.

This is why computational agreement must not be confused with generalization: several implementations can agree perfectly on an inadequate recognition rule.

The integrated example uses the complete valid detector set. Its target coverage is therefore 3/5, which must not be confused with the expected coverage of 1/2 for the two-entry sampled repertoire in [§7.4](07-conditions.md#sec-7-4).

The opaque comparison retains the access contract in [§8.4](08-model-system.md#sec-8-4). Randomized enumeration avoids repeated candidate queries but requires an explicit candidate pool in the reference implementation. Independent rejection requires no such pool.

Exact finite enumeration verifies success probabilities, stopped
attempt counts, returned-candidate distributions and termination states
for the opaque-access controls. These quantities do not require
additional stochastic estimation.

The analytical locality, communication and renewal controls are developed in [Chapter 6](06-architecture-economics.md). The computational evidence does not include a distributed simulator or a stochastic coverage experiment.

## 9.5 Execution, uncertainty and stopping rule {#sec-9-5}

Both experiments follow a fixed computational protocol established before execution. Each stochastic configuration uses 4,096 repetitions under a specified sampling law, with predetermined parameters and random seed schedules. Neither the experimental design nor the acceptance criteria are adjusted in response to the measured results.

The primary comparisons concern fourteen expected absent counts in E01 and twelve expected construction outcomes in E02. Their predictions are mathematical expectations, not fitted estimates.

### How close should measurements be to predictions?

Even a correctly implemented stochastic process will not generally produce a sample mean identical to its mathematical expectation.

For a primary metric bounded between zero and $A$, the protocol uses the simultaneous Hoeffding half-width

$$
A\sqrt{\frac{\ln(2K/\alpha)}{2R}},
$$

where $K=26$ is the number of primary comparisons, $\alpha=0.05$ is the permitted simultaneous error probability and $R=4096$ is the repetition count for each configuration.

The normalized half-width is approximately 0.02912. The union bound gives simultaneous coverage of at least 95 percent under the specified independent-sampling assumptions.

In practical terms, the tolerance accounts for the fact that the experiment examines many predictions together. A measured mean is consistent with its prediction under this criterion when their absolute difference does not exceed the corresponding half-width.

The intervals concern expected values, not the variability of individual trials. Sample standard deviations and standard errors are additionally reported as descriptive statistics in [Appendix B](appendix-b-computational-methods.md). A zero observed standard deviation does not prove that the underlying process is deterministic.

Exact identities are checked differently: their acceptance tolerance is zero disagreement.

[Appendix B](appendix-b-computational-methods.md), [§B.4](appendix-b-computational-methods.md#sec-b-4)–[§B.7](appendix-b-computational-methods.md#sec-b-7), specifies the complete configurations, seed schedules, metric bounds, numerical comparisons and reproducibility procedure.

### Agreement with mathematical predictions

The combined experiments comprise 69,632 stochastic trials across seventeen configurations, together with three constructive comparator executions and four exact recognition controls.

All 26 primary numerical comparisons agree with their mathematical predictions within the prespecified simultaneous uncertainty tolerance. The largest observed discrepancy is approximately 60 percent of its permitted tolerance. The exact recognition controls agree with their predicted outcomes without discrepancy.

Independent calculations reproduce the analytical predictions, and reconstruction of the recorded trial data reproduces the reported primary statistics. Exact implementation tests provide additional checks of the recognition and construction mechanisms.

Together, these results provide consistent computational support for the mathematical relationships examined in this chapter. The complete numerical results, checking methods, reproducibility instructions and limitations of the recorded evidence are presented in [Appendix B](appendix-b-computational-methods.md), particularly [§B.7](appendix-b-computational-methods.md#sec-b-7).

The retained experiments provide bounded computational reproduction and sensitivity analysis. E01 supports the exposure-dependent count analysis while illustrating the importance of stronger equivalent representations. E02 supports the finite-budget construction analysis while demonstrating why accessible symbolic structure provides a substantive alternative to rejection.

Agreement with the predictions verifies selected consequences of the model and its implementation. It does not independently validate the modeling assumptions, establish useful operational generalization, or demonstrate superiority of negative education over the strongest feasible alternatives.

The computational evidence therefore supports a bounded set of conclusions. Equivalent exhaustive recognition can have different representations. Exposure changes their explicit entry counts. Survival probability affects the reliability and effort of finite-budget screening. Accessible construction structure can provide an alternative to repeated rejection.

The exact controls also establish what these results do not resolve: missing information, structural recognition holes, incomplete education and application-specific operating costs.

The next question is not whether these mechanisms can be implemented. They can. It is whether a particular application possesses the properties that make one mechanism preferable to another. [Chapter 10](10-applications.md) examines that question using a documented immune-inspired network recognition system.


## What this means in practice {#practical-meaning}

The encouraging result of these experiments is that several important aspects of complement detection can be understood and predicted.

Under the specified models, we can explain how exposure changes the relative sizes of positive and complementary lists. We can estimate the effort required to discover surviving detectors and the chance of obtaining a requested collection within a limited construction budget.

These relationships give an engineer something useful to work with. Rather than choosing a repertoire size or construction budget entirely by trial and error, we can begin with an understanding of the quantities that influence the outcome.

The exact controls also help us identify problems that additional computation will not necessarily solve, such as recognition mechanisms that cannot distinguish certain objects.

What remains is to establish whether the assumptions behind these results describe the application of interest. That requires evidence about its recognition behavior, construction costs, available alternatives, and operating requirements.

The experiments provide a foundation for that investigation. We are no longer relying solely on the appeal of the biological metaphor: we have mathematical relationships, working implementations, and computational evidence with which to examine specific engineering proposals.

