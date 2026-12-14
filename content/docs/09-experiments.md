---
title: "Predictions, reproduction, and experiments"
weight: 90
---

## 9.1 Evidence types

A unit test checks an implementation against a known result. Mathematical reproduction independently implements a published or derived prediction. Sensitivity analysis changes assumptions to examine their consequences. Exploratory experiments seek relationships not already specified by the model.

These activities provide different kinds of evidence. Agreement with an exact identity verifies an implementation; it does not independently establish the empirical usefulness of its assumptions.

Run R-T08-V01 verifies the exact finite controls and reference implementation. The remaining experiments examine exposure-dependent representation counts and finite-budget construction behavior. No exploratory experiment is required.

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

This reproduces the complete-list count relationship in L02, §V-A, Eqs. 1–3, under the independent-draw assumptions of §3.3.

For independent nonuniform education observations,

$$
\mathbb E[N_N]=
\sum_{i=1}^{t}\sum_u(1-p_{i,u})^n.
$$

Window dependencies do not invalidate this expectation, but they affect count variability.

Uniform chunk marginals minimize the expected absent count at a fixed sample size. The skewed-exposure comparison is a sensitivity analysis of this relationship.

### Fixed configurations

Use binary strings of length four.

| Width | Education law | Sample sizes |
|---|---|---|
| 3 | Uniform full-string draws | 1, 5, 6, 12 |
| 2 | Uniform full-string draws | 2, 3, 6, 7, 12 |
| 2 | Independent bits, probability of one equal to 0.9 | 2, 3, 6, 7, 12 |

Draw independently with replacement. The uniform distribution assigns every string integer weight one. The skewed distribution assigns a string containing $h$ ones integer weight $9^h$.

Both distributions have full support on the object universe. Thus these count experiments have no nonempty target class and do not estimate target recognition accuracy.

Use 4,096 independent sample repetitions per configuration. The widths, distributions and sample sizes are fixed before execution.

For every sampled education sequence, independently build the complete observed-pattern index, complete absent-pattern index and shared observed-pattern bitmap. The three methods receive the same ordered sample.

Record:

- Ordered education observations, configuration and random seed.
- Complete observed and absent entry counts.
- Window updates, language membership tests and logical workspace counts.
- Bitmap initialization, temporary payload and final-copy counts.
- Reachable Python object sizes for each representation.

The primary stochastic metric is the absent count. The observed count follows exactly from the count identity and does not require a separate statistical test.

Report count variability descriptively through the sample standard deviation. The prespecified prediction checks concern expected counts, not an independently specified variance model.

Storage measurements are descriptive and implementation-specific. They do not estimate minimum representation size, exclusive allocation or peak memory.

### Exact recognition controls

Recognition evaluation is separate from the full-support count experiments.

Use the proper known classes and education samples of §8.3. Evaluate the complete observed index, absent index and bitmap on every object. Record all class denominators, modeled closure size, false positives, true positives, false negatives, held-out known-class errors and indexed window probes.

Retain the structural-hole controls at widths one and two, the incomplete-exposure control and the integrated example of §7.4.

Held-out known-class evaluation is conditional on absence from the education sample. It is not an independent operational validation sample.

The exact ordered-repertoire enumeration in R-T08-V01 verifies incomplete-exposure coverage and the integrated two-entry repertoire prediction. No additional stochastic coverage experiment is required.

### Interpretation

The uniform comparison reproduces an analytical count relationship. The skewed comparison illustrates its dependence on the exposure law.

A measured count mean outside its prespecified tolerance requires diagnosis. It does not by itself invalidate the mathematical expectation.

The analytical crossover remains the canonical crossover result. The stochastic means need not resolve the exact side of the boundary at nearby sample sizes.

A smaller explicit representation does not imply lower recognition error or lower implementation storage than every equivalent alternative.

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

Use three-bit objects, width two, four requested retained entries and a rejection budget of 16 proposals.

| Configuration | Ordered education sample | Valid entries | Survival probability |
|---|---|---:|---:|
| High | 000 | 6 | 3/4 |
| Intermediate | 000, 011, 101 | 2 | 1/4 |
| Low | 000, 001, 010, 011, 100, 101 | 1 | 1/8 |

Each configuration receives 4,096 rejection repetitions. The education sample remains fixed within a configuration.

The construction algorithms receive only the ordered education sample, matching language, requested output size, permitted budget where applicable and random inputs.

The evaluator independently enumerates candidate validity and first-match test costs to establish the analytical predictions.

The constructive comparator builds the complete valid list from the same education sample and independently samples uniform survivor ranks with replacement. It receives no externally supplied validity set.

The completed-repertoire laws agree under the assumptions of §4.2. Completion probabilities need not agree. Rejection retains and reports partial output when its budget expires.

Execute the constructive comparator once per configuration to record its deterministic logical preprocessing and sampling counters. Repeated stochastic estimation of its completed-repertoire law is unnecessary because the law is established analytically and checked exactly in R-T08-V01.

### Metrics

For every rejection trial, retain the ordered output, including duplicates and incomplete repertoires, and record:

- Completion status.
- Actual candidate proposals.
- Actual education matching tests.
- Retained entries.
- Reachable output-repertoire bytes.

For the constructive comparator, record window updates, candidate-language tests, observed workspace entries, valid-list entries, rank draws, retained output and reachable output bytes.

The primary stochastic metrics are completion, stopped proposal count, matching-test count and retained-entry count.

Compare all rejection trials with the exact finite-budget predictions. Do not estimate unbounded construction effort by discarding unsuccessful trials.

The constructive comparator's logical preprocessing and sampling counters are deterministic for each fixed sample. Its single recorded output size is illustrative rather than an estimate of a storage distribution.

No target recognition metric is used for construction selection.

### Interpretation

A declining valid fraction can reduce construction reliability even when a nonempty valid set exists.

The comparison examines independent rejection against a feasible equal-information constructive route. The latter's preprocessing and workspace costs must remain visible.

The proposal budget applies to independent rejection and is not a common total-resource budget for both construction methods. This experiment compares a specified scan-based rejection implementation with explicit conditional construction under equal education information and matched completed-repertoire laws.

Indexed validity checks and cached rejection are also feasible with this information. They can change screening costs without changing the proposal survival probability. The experiment does not establish an ordering among all screening implementations.

These counters do not establish a universal runtime ordering or lifecycle advantage. The methods' completed-output distributions agree, but an incomplete rejection output is not operationally equivalent to a complete constructive output.

## 9.4 Coverage and opaque-access controls

R-T08-V01 establishes the mandatory exact finite controls:

- Exhaustive direct and complementary decision equivalence.
- Structural holes and matching-width dependence.
- Incomplete-exposure false-positive and target-coverage behavior.
- Integrated representation, survival and coverage relationships.
- Conditional sampling and budgeted rejection identities.
- Empty-valid-set termination.
- Opaque verified-first-success search.

The opaque comparison retains the access contract in §8.4. Randomized enumeration avoids repeated candidate queries but requires an explicit candidate pool in the reference implementation. Independent rejection requires no such pool.

Exact finite enumeration already verifies success probabilities, stopped attempt counts, returned-candidate distributions and termination states. Another opaque stochastic experiment would not resolve a remaining scientific question.

The analytical locality, communication and renewal controls remain in Chapter 6. There is no separate E03, distributed simulator or stochastic coverage experiment.

## 9.5 Execution, uncertainty and stopping rule

The frozen protocol is implemented in `models/run_experiments.py`, with execution instructions in `models/README.md`.

The deterministic plan mode verifies the configured predictions and exact recognition controls without executing the stochastic experiments.

Use the following seed schedules, with zero-based configuration index $c$ and repetition index $j$:

| Procedure | Seed |
|---|---|
| E01 education sampling | 1000000 + 10000c + j |
| E02 rejection | 2000000 + 10000c + j |
| E02 constructive comparator | 3000000 + c |

The schedules allocate distinct deterministic seeds. Reproducibility requires recording the Python implementation and version. Statistical interpretation assumes independent sampling under the specified laws.

There are 14 E01 count comparisons and 12 E02 construction comparisons. Each uses 4,096 repetitions.

For a primary metric bounded between zero and $A$, use the simultaneous Hoeffding half-width

$$
A\sqrt{\frac{\ln(2K/\alpha)}{2R}},
$$

where $K=26$, $\alpha=0.05$ and $R=4096$.

The normalized half-width is approximately 0.02912. The union bound gives simultaneous coverage of at least 95 percent under the independent-sampling assumptions.

Use the complete language size as the E01 count bound. The E02 bounds are one for completion, the proposal budget for draws, the budget times sample length for matching tests, and the requested repertoire size for retained entries.

Report empirical means, sample standard deviations and standard errors. The bounded-variable intervals provide the prespecified prediction checks; storage summaries are descriptive.

Exact identities require zero disagreement. Numerical predictions are retained as exact rational values in the run configuration.

Preserve the run ID, source hashes, Python version, platform, configuration, seeds, exact control outputs, raw trial records and summary statistics.

Execute the frozen packet once following G3 approval. Stop after the fixed repetitions. Do not increase sample sizes, change seeds or tune configurations in response to the observed results.

If an exact check fails, diagnose the implementation or definition error. If a stochastic prediction falls outside its tolerance, preserve the original output and investigate sampling, implementation and prediction assumptions before considering a repair.

At most one justified experimental repair cycle is permitted under PLAN.md. Narrow or discard an unreliable result rather than indefinitely extending the experiment program.

No formal E01 or E02 stochastic results have yet been obtained. F04 remains an analytical prediction figure. Measured plots and numerical findings will be added only after approved execution and inspection of the returned outputs.