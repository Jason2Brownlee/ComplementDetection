---
title: "Appendix B — Computational methods and reproducibility"
weight: 104
---

[Chapter 8](08-model-system.md) and [Chapter 9](09-experiments.md) explain the computational models, their mathematical predictions and the interpretation of their results. This appendix specifies the executable contracts, verification procedures, experimental configurations, numerical comparisons and retained evidence needed to examine those results in greater detail.

The reference models use finite binary strings and a separate opaque validity oracle. They verify selected recognition and construction relationships; they do not simulate biological immune systems or establish application-level performance.

## B.1 Reference implementation and information boundaries {#sec-b-1}

The reference implementation uses the Python standard library and requires Python 3.10 or later. Its principal model and verification files are `models/model.py` and `models/test_model.py`.

### B.1.1 Object and detector representation {#sec-b-1-1}

The string model accepts binary object lengths and matching widths satisfying

$$
1\leq r\leq\ell\leq8.
$$

For an object length $\ell$ and width $r$, the number of window positions is

$$
t=\ell-r+1.
$$

The complete position-specific detector language contains $t2^r$ identities. Each detector is represented by a pair consisting of its window position and binary chunk.

The mathematical examples use window positions numbered from one. The implementation uses zero-based positions, with a deterministic candidate ordering by window position and binary chunk value. Candidate integer IDs range from zero to $t2^r-1$.

Education samples are ordered sequences of binary strings. Repeated observations remain in the sequence, even though constructing a set of observed patterns removes duplicate pattern identities.

The environment owns the exposure population and its sampling law. The educator receives the education sample and declared recognition parameters. Ground truth is supplied separately to the evaluator.

For environment sampling, `education_draws` accepts a population of distinct objects and optional nonnegative integer weights. At least one positive weight is required for a positive sample request. Each draw selects an independent uniform integer rank within the total weight and maps it to a population object using cumulative weights. Sampling is with replacement.

The evaluator's `expected_absent` function computes the exact rational expectation from the declared weighted window marginals, as developed in [§3.3](03-representation.md#sec-3-3). It does not fit the expectation to experimental measurements.

### B.1.2 Exhaustive recognition and representation interfaces {#sec-b-1-2}

The interface `build_index(sample, length, width, kind)` returns a representation and its construction counters. The supported representation kinds are `observed`, `absent` and `bitmap`.

The observed index contains the distinct position-specific patterns encountered during education. The absent index enumerates the complete language and retains the identities not contained in the observed index.

The shared byte table has one byte for each possible detector identity. An observed pattern sets the corresponding byte to one. The remaining zero bytes identify absent patterns. The table is not a packed bit vector.

The functions `indexed_decision`, `bitmap_decision` and `scan_decision` return a Boolean target decision and the number of actual recognition operations.

The indexed classifiers and byte-table classifier visit windows in ascending position order. They terminate immediately upon finding an absent-pattern witness, or after visiting all windows if no witness exists.

The explicit repertoire scan visits detector entries in their supplied order and terminates at the first match. Repeated entries are permitted.

The complete observed index, complete absent index and shared byte table implement the same exhaustive predicate. An explicit finite repertoire may also be converted into a `frozenset` and queried through `indexed_decision` with `absent_index=True`. This preserves the finite repertoire's recognition predicate, not necessarily the exhaustive predicate.

Conversion, sorting or indexing required by a comparison must be charged separately. The recognition functions assume compatible representation dimensions and validated encounter objects.

### B.1.3 Finite repertoire construction {#sec-b-1-3}

The interfaces `rejection` and `conditional_sample` both return an ordered repertoire and construction counters.

Independent rejection draws a uniform candidate ID from the complete language on each proposal. It tests that candidate against the education observations in their original order, terminating its validity check at the first match.

A candidate is retained only if no education observation matches it. Repeated surviving identities are retained as separate repertoire entries.

Rejection stops when the requested number of entries has been obtained or the proposal budget is exhausted. Its output includes all entries obtained before termination, including incomplete repertoires.

The conditional construction method first builds the observed-pattern set, then enumerates the sample-valid detector identities in deterministic candidate-ID order. It samples independent uniform ranks within that valid list, with replacement.

It requires no externally supplied validity set, target labels or additional oracle. The validity list is constructed from the same education information supplied to rejection.

The construction methods have the following termination contracts.

[Table B.1](#table-b-1) specifies the termination states.

###### Table B.1 — Repertoire construction termination states {#table-b-1}

| Termination | Meaning |
|---|---|
| `complete` | The requested number of repertoire entries has been returned. |
| `budget` | Rejection has exhausted its proposal budget before completing the request. |
| `no_valid` | Conditional construction has enumerated an empty valid set for a positive repertoire request. |

A zero-entry request completes without constructing a valid list or drawing candidates. Rejection with a zero proposal budget cannot satisfy a positive request. Exhausting a rejection proposal budget does not generally certify that the valid set is empty.

Under the assumptions of [§4.2](04-construction.md#sec-4-2), conditional sampling matches the distribution of completed independent-rejection repertoires, including their ordering and repeated identities. This equality does not extend to completion probabilities, incomplete outputs, construction costs or Python object identity relationships.

### B.1.4 Evaluation {#sec-b-1-4}

The evaluator functions `evaluate_predicate` and `evaluate` enumerate the complete binary object universe. They calculate known-class errors, target recognition and held-out known-class errors using the true class supplied to the evaluator.

The held-out known population consists of known objects absent from the education sample. It is not an independently sampled operational test population.

All reported recognition rates are uniform finite-population rates within the relevant evaluation class. Empty evaluation classes return `None`, indicating that their rates are undefined.

The `structural_holes` function constructs the complete valid language using the true known class. It is explicitly a full-information control, not an educator operation.

The implementation does not use target labels to fit recognition parameters, choose construction policies or tune repertoire sizes. It uses the binary match-as-target policy and does not implement abstention or restricted deployment.

### B.1.5 Opaque validity-oracle control {#sec-b-1-5}

The separate function `opaque_search(n, budget, oracle, rng, replacement=...)` receives a candidate count, a query budget, a deterministic Boolean validity callback and a source of random ranks.

Its candidate IDs range from zero to $N-1$, with

$$
N\geq1,\qquad 0\leq b\leq N.
$$

The algorithm receives neither the hidden valid subset nor its cardinality. Candidate IDs carry no informative validity features.

Independent rejection selects a uniform candidate ID at each query. Randomized enumeration without replacement uses an explicitly allocated list of remaining IDs, selects a uniform list position and removes the selected identity using a swap-and-pop operation.

Both terminate at the first verified successful oracle response or exhaustion of the attempt budget. Every query is charged, including repeated IDs. Returning an untested identity does not count as success.

A separate diagnostic set records visited IDs. It does not guide candidate selection, cache validity answers or skip queries.

The result distinguishes verified success, certified unsuccessful exhaustion of all candidate IDs, and unsuccessful budget termination with untested identities. The returned candidate is `None` when no success has been verified.

The `opaque_success_probability` function returns the exact rational probability for randomized distinct-query search derived in [§4.4](04-construction.md#sec-4-4).

Python function interfaces express the intended information boundary. They do not constitute a security sandbox.

## B.2 Resource accounting {#sec-b-2}

The reference implementation records specified logical operations and representation measurements separately. These quantities must not be interpreted as equivalent machine instructions.

### B.2.1 Representation construction {#sec-b-2-1}

Let $n$ be the ordered education sample length, $t$ the number of windows, and $L=t2^r$ the complete detector-language size.

Each education observation contributes one window update for every position, including updates for repeated observations or previously observed patterns.

The complete absent index requires an observed-pattern workspace and one membership test for every possible candidate identity. The complete observed index does not require this enumeration.

[Table B.2](#table-b-2) defines the representation construction counters.

###### Table B.2 — Representation construction counters {#table-b-2}

| Counter | Meaning |
|---|---|
| `window_updates` | Observed-window insertion attempts or bitmap writes; equal to $nt$ for complete representation construction. |
| `language_tests` | Candidate-ID membership tests during explicit absent-index or valid-list construction. |
| `observed_workspace_entries` | Distinct observed entries held as auxiliary construction workspace. |
| `index_entries` | Logical entries in the returned explicit index. |
| `bitmap_zero_slots` | Number of slots initialized in the byte table. |
| `bitmap_workspace_bytes` | Temporary byte-table payload. |
| `bitmap_payload_bytes` | Final immutable byte-table payload. |
| `bitmap_copy_bytes` | Bytes copied when creating the final immutable representation. |

The reference byte table initializes, holds and copies $L$ bytes. These counters describe different aspects of the construction and must not be summed as a peak-memory measurement.

The observed and absent explicit index sizes satisfy

$$
N_P+N_N=L.
$$

For the absent-index construction, the observed workspace has $N_P$ logical entries and the returned index has $N_N$ entries. These occupancies are not exclusive allocation sizes.

### B.2.2 Recognition and finite construction {#sec-b-2-2}

[Table B.3](#table-b-3) defines the recognition and finite construction counters.

###### Table B.3 — Recognition and finite construction counters {#table-b-3}

| Counter or returned quantity | Meaning |
|---|---|
| Indexed or bitmap probes | Actual visited windows up to the first witness or complete traversal. |
| Scan matching tests | Actual detector entries examined in supplied repertoire order. |
| `draws` | Actual rejection candidate proposals before termination. |
| `match_tests` | Actual candidate-to-education-observation tests, including early termination at the first match. |
| `retained_entries` | Number of output entries, including duplicates. |
| `rank_draws` | Uniform survivor-rank draws during conditional construction. |
| `valid_list_entries` | Number of sample-valid identities in the constructed list. |
| `complete` | Whether the requested output count was obtained. |
| `status` | Construction termination state. |

Rejection performs no valid-set preprocessing or validity caching. Its matching-test count depends on the education sample order and candidate validity.

Conditional construction records its observed-window updates, complete-language membership tests, observed workspace entries and valid-list entries separately from survivor-rank sampling.

Equal indexed probe counts do not establish equal hashing, slicing, conversion or storage costs.

### B.2.3 Opaque search {#sec-b-2-3}

[Table B.4](#table-b-4) defines the quantities recorded by the opaque search control.

###### Table B.4 — Opaque search counters {#table-b-4}

| Counter | Meaning |
|---|---|
| `draws` | Actual candidate attempts. |
| `oracle_calls` | Actual validity queries, including repeated IDs. |
| `distinct_ids` | Number of distinct queried identities. |
| `repeated_ids` | Query count minus distinct identity count. |
| `pool_initial_slots` | Initially allocated candidate-list slots; zero for replacement search and $N$ for explicit randomized enumeration. |
| `pool_updates` | Swap-and-pop removals; zero for replacement search and one per attempted distinct query. |
| `diagnostic_entries` | Number of identities in the instrumentation set. |

Diagnostic storage is accounted for separately from the search workspace. Randomized enumeration avoids repeat queries but the reference implementation requires an explicit candidate pool.

The opaque model isolates oracle-access behavior. It does not establish the total runtime or memory ordering of every possible implementation of distinct-query search.

### B.2.4 Reachable representation storage {#sec-b-2-4}

The function `reachable_bytes` recursively sums Python `getsizeof` measurements for supported representation objects, including tuples, lists, sets, frozen sets, binary payloads, strings and integers.

Each object identity is counted once within a representation root. References to shared objects are therefore included, but repeated references within that root do not charge the same reachable object repeatedly.

This measurement includes Python container overhead and reachable shared objects. It is not an exclusive allocation measurement, a portable serialized size, a minimum encoding size, an allocator-overhead measurement or a peak-memory measurement.

Separate representation roots may reach the same objects, so their reported sizes need not be additive. Auxiliary logical occupancies and payloads are reported separately.

Common input validation, random-number internals, object allocation, detailed hash operations, interpreter overhead, string and integer conversion and measurement instrumentation are not expressed as equivalent logical operations.

A comparative runtime or lifecycle claim would require a justified cost model or matched operational measurements.

## B.3 Exact implementation verification {#sec-b-3}

Run R-T08-V01 records the reference verification suite under Python 3.13.5. All ten tests passed.

The verification uses independently formulated matching checks and exact enumeration where possible. Integer counts, Boolean decisions and rational probabilities require zero disagreement. These checks do not estimate an operational recognition rate.

### B.3.1 Exhaustive small string worlds {#sec-b-3-1}

The suite enumerates every education subset and every valid matching width at binary object lengths one, two and three.

The number of subset-and-width configurations is

$$
\sum_{\ell=1}^{3}\ell\,2^{2^\ell}=804.
$$

For each configuration, the suite independently determines candidate validity using integer-mask matching and evaluates every object in the universe.

It checks complete observed and absent pattern counts, equivalent exhaustive recognition decisions, indexed window probes and explicit detector scan counts. Representation construction counters and bitmap payload and copy counters are also checked.

### B.3.2 Recognition and information controls {#sec-b-3-2}

The correlated-bit controls use the true known class consisting of `00` and `11`. Complete education is examined with matching widths one and two, distinguishing a structural language limitation from successful full-window recognition.

The incomplete-exposure control uses the same true class but supplies only `00` during education. Every ordered repertoire of sizes one through six is examined for the corresponding independent uniform survivor model. This verifies the exact coverage and known-class error relationships of [§5.2](05-coverage-learning.md#sec-5-2).

The integrated three-bit control uses the known class and education sample consisting of `000`, `011` and `101`, with matching width two.

The complete valid detector set consists of the first-window chunk `11` and the second-window chunk `10`. The suite examines all four ordered two-entry repertoires, confirming the expected coverage and representation relationships in [§7.4](07-conditions.md#sec-7-4).

The two-world information counterexample of [§2.2](02-formal-problem.md#sec-2-2) and the full-length contiguous detector counterexample of [§3.4](03-representation.md#sec-3-4) are separately checked through exact enumeration. They do not require additional executable model families.

### B.3.3 Finite-budget construction {#sec-b-3-3}

For the integrated three-bit example, the verification examines a request for two entries with a budget of three proposals.

The complete language contains eight candidate identities, of which two are valid. There are therefore

$$
8^3=512
$$

equally probable length-three proposal paths.

Paths that complete construction early contain unused trailing proposal ranks. Enumerating these ranks preserves the probability mass of their shared stopping prefix.

[Table B.5](#table-b-5) gives the exact distribution of retained-entry counts over the enumerated proposal paths.

###### Table B.5 — Exact enumeration of finite-budget proposal paths {#table-b-5}

| Number of retained entries | Number of proposal paths |
|---:|---:|
| 0 | 216 |
| 1 | 216 |
| 2 | 80 |

The exact completion probability is

$$
\frac{80}{512}=\frac{5}{32}.
$$

The exact expected stopped proposal count is

$$
\frac{47}{16}.
$$

With candidate IDs ordered as specified in [§B.1.1](#sec-b-1-1), the education-matching test costs for the eight identities are

$$
(1,2,3,3,1,3,3,2).
$$

The verification checks these costs along every stopped proposal path.

The two valid candidate IDs are 3 and 6. Conditional construction is checked against all four ordered pairs of survivor ranks. The normalized distribution of completed rejection repertoires agrees exactly with the distribution produced by conditional sampling.

Additional checks cover zero budgets, zero requested entries, empty education, empty valid sets, repeated education observations, invalid input dimensions, empty evaluation classes and shared-object storage accounting.

Fixed-seed smoke checks use seeds 9 and 3. Their particular random sequences are not experimental findings.

### B.3.4 Weighted exposure {#sec-b-3-4}

For binary strings of length two, in lexicographic order, the verification examines integer exposure weights

$$
(1,1,1,1),\qquad
(1,9,9,81),\qquad
(0,2,0,1).
$$

These specify uniform, skewed and restricted-support laws, respectively.

Every weighted education path is enumerated for sample lengths zero through three and matching widths one and two. Exact weighted enumeration independently verifies the expected absent counts.

Additional checks verify the analytical count crossover under the declared uniform and skewed exposure laws, including the skewed full-window crossover between six and seven observations.

### B.3.5 Opaque first-success search {#sec-b-3-5}

The opaque verification enumerates every hidden valid subset and permitted query budget for candidate populations of sizes one through four.

Additional cases use six candidates with either valid IDs `0` and `1`, or an empty valid subset, and budgets three and six.

For both replacement and distinct-query search, the suite enumerates the complete possible random-rank paths. It verifies success probabilities, stopped query counts, returned-candidate distributions, actual oracle traces, repeated and distinct query counts and termination states.

For six candidates, two valid identities and three permitted queries, the exact success probabilities are

$$
P_{\mathrm{replacement}}=\frac{19}{27},
\qquad
P_{\mathrm{distinct}}=\frac45.
$$

The expected first-success position for a complete random ordering is checked against the derivation in [Appendix A, §A.5](appendix-a-mathematical-foundations.md#sec-a-5).

These tests concern verified first-success construction under opaque access. They do not measure target coverage.

## B.4 Experimental protocol and uncertainty {#sec-b-4}

The E01 and E02 experiments use protocol T09-v1, implemented in `models/run_experiments.py`.

The protocol specifies fourteen E01 configurations and three E02 configurations, with 4,096 repetitions in each stochastic configuration. E01 has one primary metric per configuration and E02 has four.

There are therefore 26 primary prediction comparisons.

### B.4.1 Seed schedules {#sec-b-4-1}

Let $c$ be the zero-based configuration index within an experiment, and let $j$ be the zero-based repetition index.

[Table B.6](#table-b-6) specifies the deterministic seed schedules.

###### Table B.6 — Experimental seed schedules {#table-b-6}

| Procedure | Seed |
|---|---|
| E01 education sampling | `1000000 + 10000*c + j` |
| E02 independent rejection | `2000000 + 10000*c + j` |
| E02 conditional construction | `3000000 + c` |

Each stochastic trial uses a newly initialized Python `Random` instance with its assigned seed. The conditional comparator uses one recorded execution per fixed education sample.

Distinct seed identifiers provide a reproducible schedule but do not themselves prove statistical independence. The uncertainty interpretation assumes independent sampling under the specified laws.

Exact random-stream reproduction depends on the Python implementation and version.

### B.4.2 Prediction and uncertainty contract {#sec-b-4-2}

For a metric bounded between zero and $A$, the simultaneous prediction-check half-width is

$$
H_A=A\sqrt{\frac{\ln(2K/\alpha)}{2R}},
$$

with

$$
K=26,\qquad \alpha=0.05,\qquad R=4096.
$$

The normalized half-width is approximately 0.0291207749.

Under the independent-sampling assumptions, Hoeffding's inequality and a union bound give simultaneous coverage of at least 95 percent for the primary expectations.

The comparison passes when

$$
|\widehat{\mu}-\mu|\leq H_A,
$$

where $\widehat{\mu}$ is the measured mean and $\mu$ the analytical expectation.

Displayed intervals are clipped to the metric's valid range. The acceptance comparison uses the absolute prediction discrepancy and the prespecified half-width.

The empirical sample standard deviation describes variability across trials. The standard error is the sample standard deviation divided by the square root of the repetition count. These descriptive quantities are not substitutes for the prespecified simultaneous prediction checks.

The prediction bounds are:

[Table B.7](#table-b-7) specifies the prediction bounds.

###### Table B.7 — Bounds used in the prediction uncertainty contract {#table-b-7}

| Primary metric | Bound $A$ |
|---|---:|
| E01 absent-pattern count | Complete language size |
| E02 completion indicator | 1 |
| E02 stopped proposal count | Proposal budget |
| E02 matching-test count | Proposal budget times education sample length |
| E02 retained-entry count | Requested repertoire size |

The predictions are stored as exact rational values in the run configuration. Numerical comparisons use their floating-point conversions.

Storage summaries are descriptive and do not enter the 26 primary prediction comparisons.

The protocol specifies fixed parameters, seeds and repetition counts, without adaptation to the observed results. Exact recognition controls require zero disagreement.

## B.5 E01 — Complete explicit representation counts {#sec-b-5}

E01 examines the expected absent-pattern count of [§3.3](03-representation.md#sec-3-3) under independent education sampling.

### B.5.1 Configurations and methods {#sec-b-5-1}

The object universe consists of all sixteen binary strings of length four, in lexicographic order.

The uniform law assigns every string weight one. The skewed law assigns a string containing $h$ ones weight $9^h$, corresponding to independently distributed bits with probability 0.9 of being one.

Both laws have full support on the entire universe. Consequently, their modeled target classes are empty. These stochastic configurations examine representation counts, not target recognition accuracy.

The configuration order is:

[Table B.8](#table-b-8) specifies the E01 configuration order.

###### Table B.8 — Complete E01 configuration schedule {#table-b-8}

| Configuration IDs | Width | Exposure law | Sample sizes, in order |
|---|---:|---|---|
| 0–3 | 3 | Uniform | 1, 5, 6, 12 |
| 4–8 | 2 | Uniform | 2, 3, 6, 7, 12 |
| 9–13 | 2 | Skewed | 2, 3, 6, 7, 12 |

For each trial, an ordered education sample is drawn with replacement. The observed index, absent index and shared byte table are independently constructed from that same sample.

The runner checks the complete explicit count identity and the byte-table length.

The retained record contains the configuration ID, repetition index, seed, complete education sample, absent-pattern count, representation-specific logical construction counters and reachable representation sizes.

For width three the complete language contains sixteen identities. For width two it contains twelve.

The predicted mean is calculated from the uniform or nonuniform window-marginal absence expectation derived in [§3.3](03-representation.md#sec-3-3). Window dependence affects variability but does not invalidate the linear expectation calculation.

### B.5.2 Complete primary comparisons {#sec-b-5-2}

Run R-T10-01 contains 57,344 E01 trial records.

[Table B.9](#table-b-9) reports the complete primary comparisons summarized in [§9.2](09-experiments.md#sec-9-2).

###### Table B.9 — Complete E01 primary comparison outcomes {#table-b-9}

| Width | Exposure | Sample size | Predicted mean | Measured mean | Sample SD | SE | Outcome |
|---:|---|---:|---:|---:|---:|---:|---|
| 3 | Uniform | 1 | 14.0000 | 14.0000 | 0.0000 | 0.0000 | Pass |
| 3 | Uniform | 5 | 8.2065 | 8.1880 | 1.2520 | 0.0196 | Pass |
| 3 | Uniform | 6 | 7.1807 | 7.1643 | 1.3548 | 0.0212 | Pass |
| 3 | Uniform | 12 | 3.2227 | 3.2537 | 1.4473 | 0.0226 | Pass |
| 2 | Uniform | 2 | 6.7500 | 6.7278 | 0.8861 | 0.0138 | Pass |
| 2 | Uniform | 3 | 5.0625 | 5.0688 | 1.2022 | 0.0188 | Pass |
| 2 | Uniform | 6 | 2.1357 | 2.1404 | 1.2514 | 0.0196 | Pass |
| 2 | Uniform | 7 | 1.6018 | 1.6096 | 1.1793 | 0.0184 | Pass |
| 2 | Uniform | 12 | 0.3801 | 0.3840 | 0.6311 | 0.0099 | Pass |
| 2 | Skewed | 2 | 8.0172 | 8.0088 | 1.0244 | 0.0160 | Pass |
| 2 | Skewed | 3 | 7.4529 | 7.4663 | 1.2829 | 0.0200 | Pass |
| 2 | Skewed | 6 | 6.2318 | 6.2256 | 1.5572 | 0.0243 | Pass |
| 2 | Skewed | 7 | 5.8968 | 5.9329 | 1.5713 | 0.0246 | Pass |
| 2 | Skewed | 12 | 4.5940 | 4.6189 | 1.5572 | 0.0243 | Pass |

*Predictions are analytical expectations; measured means, sample standard deviations (SD) and standard errors (SE) are reconstructed from R-T10-01. Values are rounded for presentation. The prespecified simultaneous half-widths are approximately 0.4659 entries for width three and 0.3494 entries for width two. Outcomes use the unrounded values.*

All fourteen prediction checks pass. Independent reconstruction of the observed and absent sets from the recorded samples found no disagreement with their logical counts or construction counters.

The observed-pattern count follows exactly from the absent count and complete language size. It is not an additional independent primary comparison.

[Figure 9.1](09-experiments.md#f11) in [§9.2](09-experiments.md#sec-9-2) presents these measurements and analytical predictions normalized by the complete language size.

The count crossover is an analytical result, not a threshold independently estimated from these measurements. In particular, the interval around the skewed-exposure mean at seven observations includes equal observed and absent list counts.

### B.5.3 Descriptive storage measurements {#sec-b-5-3}

The retained mean reachable representation sizes are reported below. These are measurements of the particular Python objects created by R-T10-01, subject to the limitations of [§B.2.4](#sec-b-2-4).

[Table B.10](#table-b-10) reports the retained mean reachable representation sizes.

###### Table B.10 — E01 reachable representation size measurements {#table-b-10}

| Configuration ID | Observed index bytes | Absent index bytes | Shared table bytes |
|---:|---:|---:|---:|
| 0 | 488.00 | 2,296.00 | 49.00 |
| 1 | 1,625.45 | 1,668.30 | 49.00 |
| 2 | 1,737.00 | 1,548.25 | 49.00 |
| 3 | 2,160.60 | 711.73 | 49.00 |
| 4 | 1,286.38 | 1,531.87 | 45.00 |
| 5 | 1,540.13 | 1,186.87 | 45.00 |
| 6 | 1,866.98 | 518.40 | 45.00 |
| 7 | 1,923.77 | 440.18 | 45.00 |
| 8 | 2,054.91 | 267.77 | 45.00 |
| 9 | 907.93 | 1,668.94 | 45.00 |
| 10 | 1,043.60 | 1,602.90 | 45.00 |
| 11 | 1,316.24 | 1,403.28 | 45.00 |
| 12 | 1,374.56 | 1,348.81 | 45.00 |
| 13 | 1,581.40 | 1,054.39 | 45.00 |

*Mean reachable representation bytes from the retained E01 summaries, rounded to two decimal places. Configuration IDs are defined in [Table B.8](#table-b-8). Each mean uses 4,096 trials.*

The complete descriptive means, standard deviations and standard errors are preserved in `models/runs/R-T10-01/summary.json`. Individual trial measurements remain in the compressed raw records.

The shared table has the smallest recorded mean reachable representation size in every configuration. This establishes a storage measurement for the reference implementations, not a universal minimum encoding size or runtime advantage.

## B.6 E02 — Finite-budget screening and construction {#sec-b-6}

E02 examines the finite-budget predictions developed in [§4.1](04-construction.md#sec-4-1) and [§9.3](09-experiments.md#sec-9-3).

### B.6.1 Configurations and methods {#sec-b-6-1}

All three configurations use binary objects of length three, matching width two, four requested retained entries and a rejection proposal budget of sixteen.

The complete detector language contains eight identities.

[Table B.11](#table-b-11) specifies the E02 configurations.

###### Table B.11 — Complete E02 configuration schedule {#table-b-11}

| Configuration ID | Ordered education sample | Valid identities | Survival probability |
|---:|---|---:|---:|
| 0 | `000` | 6 | 3/4 |
| 1 | `000`, `011`, `101` | 2 | 1/4 |
| 2 | `000`, `001`, `010`, `011`, `100`, `101` | 1 | 1/8 |

Each rejection configuration uses 4,096 repetitions.

The evaluator independently enumerates candidate validity and first-match testing costs using integer-mask matching. Completion probability, expected stopped proposal count, expected retained-entry count and expected matching-test count follow from the exact predictions in [§9.3](09-experiments.md#sec-9-3).

For matching-test cost, the average per-proposal cost is obtained by enumerating the eight possible candidates in the fixed education order. Its product with the expected stopped proposal count gives the predicted total matching-test count.

All rejection trials, including incomplete and empty outputs, contribute to the primary comparisons.

Each retained trial record contains the configuration ID, repetition index, seed, ordered retained repertoire, construction counters and reachable repertoire size.

The constructive comparator explicitly constructs the valid list from the same fixed education sample, then draws four independent uniform survivor ranks. Its deterministic preprocessing and sampling counters require only one recorded execution per configuration.

The comparator matches the completed-repertoire distribution of independent rejection under the assumptions of [§4.2](04-construction.md#sec-4-2). It does not match the rejection completion probability or incomplete-output distribution.

The sixteen-proposal rejection budget is not a common total-resource budget for the two construction mechanisms.

### B.6.2 Complete primary comparisons {#sec-b-6-2}

Run R-T10-01 contains 12,288 E02 rejection trial records.

[Table B.12](#table-b-12) reports the complete primary comparisons summarized in [§9.3](09-experiments.md#sec-9-3).

###### Table B.12 — Complete E02 primary comparison outcomes {#table-b-12}

| Survival | Metric | Predicted mean | Measured mean | Sample SD | SE | Outcome |
|---:|---|---:|---:|---:|---:|---|
| 3/4 | Completion | 0.999996 | 1.000000 | 0.000000 | 0.000000 | Pass |
| 3/4 | Proposals | 5.3333 | 5.3843 | 1.3731 | 0.0215 | Pass |
| 3/4 | Matching tests | 5.3333 | 5.3843 | 1.3731 | 0.0215 | Pass |
| 3/4 | Retained entries | 4.0000 | 4.0000 | 0.0000 | 0.0000 | Pass |
| 1/4 | Completion | 0.595013 | 0.612549 | 0.487228 | 0.007613 | Pass |
| 1/4 | Proposals | 13.2976 | 13.2817 | 3.1914 | 0.0499 | Pass |
| 1/4 | Matching tests | 29.9196 | 30.0061 | 6.4289 | 0.1005 | Pass |
| 1/4 | Retained entries | 3.3244 | 3.3638 | 0.9334 | 0.0146 | Pass |
| 1/8 | Completion | 0.130159 | 0.141846 | 0.348934 | 0.005452 | Pass |
| 1/8 | Proposals | 15.5766 | 15.5342 | 1.5216 | 0.0238 | Pass |
| 1/8 | Matching tests | 48.6770 | 48.4695 | 6.3819 | 0.0997 | Pass |
| 1/8 | Retained entries | 1.9471 | 1.9695 | 1.2184 | 0.0190 | Pass |

*Predictions follow from the exact stopped-count identities. Measured summaries use all 4,096 trials per configuration, including incomplete outputs. Values are rounded for presentation; outcomes use the unrounded values. In the high-survival configuration, the predicted retained-entry mean is approximately 3.999996 before rounding.*

The simultaneous half-width for completion is approximately 0.02912, for stopped proposals approximately 0.46593, and for retained entries approximately 0.11648.

The matching-test half-widths are approximately 0.46593, 1.39780 and 2.79559 for the three configurations, reflecting their respective education sample lengths of one, three and six.

All twelve prediction checks pass. The largest absolute prediction discrepancy relative to its permitted half-width among all 26 E01 and E02 comparisons is approximately 0.602, for intermediate-survival completion probability.

The completed rejection trial counts are 4,096, 2,509 and 581. [Figure 9.2](09-experiments.md#f12) in [§9.3](09-experiments.md#sec-9-3) presents their completion fractions alongside the analytical probabilities.

A completed repertoire in the lowest-survival configuration necessarily contains four copies of the same valid identity. Completion is not evidence of detector diversity or increased recognition coverage.

The absence of incomplete outputs in the highest-survival configuration is consistent with the small nonzero predicted failure probability.

### B.6.3 Conditional-construction results {#sec-b-6-3}

The three conditional-construction outputs are stored separately from the repeated rejection trials.

[Table B.13](#table-b-13) records the logical construction counters.

###### Table B.13 — Conditional-construction operation counts {#table-b-13}

| Survival | Window updates | Language tests | Observed workspace entries | Valid-list entries | Rank draws |
|---:|---:|---:|---:|---:|---:|
| 3/4 | 2 | 8 | 2 | 6 | 4 |
| 1/4 | 6 | 8 | 6 | 2 | 4 |
| 1/8 | 12 | 8 | 7 | 1 | 4 |

*Deterministic conditional-construction counters from R-T10-01. Each configuration is evaluated once.*

All three outputs contain four retained entries and have termination status `complete`.

The recorded constructive outputs, using zero-based window positions, are:

[Table B.14](#table-b-14) gives the recorded constructive outputs.

###### Table B.14 — Recorded conditional-construction repertoires {#table-b-14}

| Configuration ID | Seed | Ordered repertoire |
|---:|---:|---|
| 0 | 3000000 | `(1,01)`, `(1,10)`, `(0,11)`, `(0,11)` |
| 1 | 3000001 | `(0,11)`, `(1,10)`, `(1,10)`, `(0,11)` |
| 2 | 3000002 | `(0,11)`, `(0,11)`, `(0,11)`, `(0,11)` |

These individual realizations are retained for reproducibility. They do not independently estimate the distribution of conditional repertoires, which is established analytically and checked by exact enumeration.

The construction counters must not be summed with rejection matching tests as if they were equivalent operations. Indexed or cached rejection could change screening costs without changing independent proposal survival probabilities.

### B.6.4 Descriptive repertoire storage {#sec-b-6-4}

[Table B.15](#table-b-15) reports the retained reachable output-repertoire size measurements.

###### Table B.15 — E02 reachable repertoire size measurements {#table-b-15}

| Survival | Rejection mean reachable bytes | Sample SD | SE | Conditional output bytes |
|---:|---:|---:|---:|---:|
| 3/4 | 560.17 | 9.63 | 0.15 | 457 |
| 1/4 | 483.39 | 114.73 | 1.79 | 350 |
| 1/8 | 299.25 | 145.54 | 2.27 | 215 |

*Retained E02 reachable output-repertoire measurements. Rejection summaries use all 4,096 outputs, including incomplete outputs. Conditional measurements concern the single recorded realization in each configuration.*

The rejection means therefore combine outputs of different lengths. They must not be interpreted as a matched comparison of storage required by completed repertoires.

The conditional measurements are individual output sizes rather than estimates of a storage distribution. Neither set of measurements includes a complete account of peak construction memory.

## B.7 Reproducibility and execution provenance {#sec-b-7}

### B.7.1 Exact recognition controls in the experiment packet {#sec-b-7-1}

The deterministic experiment plan includes four recognition controls in addition to the reference verification suite.

[Table B.16](#table-b-16) specifies the exact recognition control configurations.

###### Table B.16 — Exact recognition control configurations {#table-b-16}

| Configuration | Length | Width | True known class | Education sample |
|---|---:|---:|---|---|
| `correlated-r1` | 2 | 1 | `00`, `11` | `00`, `11` |
| `correlated-r2` | 2 | 2 | `00`, `11` | `00`, `11` |
| `incomplete` | 2 | 1 | `00`, `11` | `00` |
| `integrated` | 3 | 2 | `000`, `011`, `101` | `000`, `011`, `101` |

Each control independently derives its exhaustive recognition predicate by determining whether every window of an encounter has been observed at the corresponding position.

The complete observed index, complete absent index and shared byte table must agree with that predicate on every object. They must also visit the same number of windows under their common traversal order.

[Table B.17](#table-b-17) records the corresponding objects flagged as targets.

###### Table B.17 — Exact recognition control outcomes {#table-b-17}

| Configuration | Objects flagged as targets |
|---|---|
| `correlated-r1` | None |
| `correlated-r2` | `01`, `10` |
| `incomplete` | `01`, `10`, `11` |
| `integrated` | `010`, `110`, `111` |

The exact evaluation counts and aggregate probe totals are reported in [§9.4](09-experiments.md#sec-9-4). The complete object-level decisions, class denominators, false-positive and true-positive counts, held-out known-class errors, modeled known counts, logical counters and representation measurements are retained in the run configuration. The corresponding counts are summarized in [Table 9.5](09-experiments.md#table-9-5).

The deterministic controls distinguish equivalence between implementations from correctness relative to the true known class. They are not stochastic operational performance estimates.

### B.7.2 Deterministic reproduction {#sec-b-7-2}

From the repository root, the reference verification suite and deterministic experiment plan can be executed with:

```sh
make verify
```

The equivalent direct commands are:

```sh
cd models
python3 -m unittest -v test_model.py
python3 run_experiments.py --plan
```

Plan mode does not execute E01 or E02 stochastic trials.

It independently computes the configured analytical predictions, compares them with the reference expectation and validity functions, and evaluates the four exact recognition controls.

A successful plan contains fourteen E01 configurations, three E02 configurations, 4,096 repetitions per stochastic configuration, 26 primary comparisons, four exact recognition controls and the normalized half-width specified in [§B.4.2](#sec-b-4-2).

Implementation-dependent reachable-byte measurements in the deterministic plan may differ across Python versions and runtime environments. Such differences must be distinguished from discrepancies in logical predictions, decisions or counts.

### B.7.3 Original experimental execution {#sec-b-7-3}

Run R-T10-01 is the retained execution of protocol T09-v1.

The documented repository-level procedure for the original execution was:

```sh
make run
```

The Makefile defines a verification step followed by execution of the experiment runner. It refuses to overwrite an existing run directory or verification log. The retained execution metadata establishes the runner's arguments, but does not independently record the parent invocation through the Makefile.

The command recorded in the execution metadata, from the `models` directory, is:

```sh
python3 run_experiments.py --approved-run R-T10-01 --output runs/R-T10-01
```

The `python3` invocation represents the repository's default Python command; the recorded argument vector begins with `run_experiments.py`.

These commands document the original execution procedure. Reproducing the analysis of the retained measurements does not require another stochastic execution. Existing evidence must not be overwritten to repair missing provenance.

The runner records configuration and execution metadata before generating trials. It refuses to overwrite an existing output directory. Its final exit status indicates whether all 26 primary comparisons satisfy the prespecified tolerance, provided execution completes successfully.

The recorded execution environment was CPython 3.15.2 on macOS 13.7.8, x86-64. The metadata platform string is `macOS-13.7.8-x86_64-i386-64bit-Mach-O`.

The execution metadata records these source SHA-256 values:

[Table B.18](#table-b-18) gives the source SHA-256 values recorded in the execution metadata.

###### Table B.18 — Original execution source hashes {#table-b-18}

| Source | SHA-256 |
|---|---|
| `model.py` | `dfe864048680b7d36f493f56966f96d808b9c5c94ee41d09124bc35b069b1d72` |
| `test_model.py` | `70c06360d4e5720feec1aeed76f6efe082860cbc1f5a243c52e41415e4444d6e` |
| `run_experiments.py` | `fd3bdb90065c60433acf5e8fd8c9ed676d5063ce1fffd68f90bf18387aa617cb` |

All three values match the retained source files. The model and test-suite hashes also match the earlier exact verification record R-T08-V01.

### B.7.4 Retained artifacts {#sec-b-7-4}

Paths in [Table B.19](#table-b-19) are relative to the repository root.

###### Table B.19 — Retained computational evidence artifacts {#table-b-19}

| Artifact | Contents |
|---|---|
| `models/model.py` | Executable reference recognition and construction models. |
| `models/test_model.py` | Independent exact verification suite. |
| `models/run_experiments.py` | Experimental configuration, prediction calculations, execution and summary generation. |
| `models/R-T08-V01.txt` | Original exact reference verification output and source hashes. |
| `models/R-T10-01-verification.txt` | Original pre-run verification log; empty in the retained evidence. |
| `models/R-T10-01-postrun-verification.txt` | Later successful verification output and deterministic plan. |
| `models/runs/R-T10-01/config.json` | Complete configuration grid, weights, seed bases, exact rational predictions, uncertainty specification and exact recognition controls. |
| `models/runs/R-T10-01/metadata.json` | Run ID, execution arguments, Python version, platform and source hashes. |
| `models/runs/R-T10-01/trials.jsonl.gz` | Compressed JSON Lines containing 69,632 stochastic trial records. |
| `models/runs/R-T10-01/summary.json` | Primary statistics, prediction checks, descriptive storage summaries and three conditional-construction outputs. |
| `models/generate_result_figures.py` | Deterministic generator of the measured-result SVG figures. |

Every raw trial identifies its experiment, configuration index, repetition index and assigned seed.

E01 records additionally contain the ordered education sample, absent count and the three representation records.

E02 records contain the ordered retained repertoire, including repeated and partial outputs, construction counters and reachable output size.

Primary summary records contain the repetition count, measured mean, sample standard deviation, standard error, exact rational prediction, half-width, clipped interval and prediction-check outcome.

Storage records contain descriptive statistics but do not constitute additional primary comparisons.

The expected and retained stochastic record counts are given in [Table B.20](#table-b-20).

###### Table B.20 — Retained stochastic trial record counts {#table-b-20}

| Experiment | Configurations | Repetitions per configuration | Trial records |
|---|---:|---:|---:|
| E01 | 14 | 4,096 | 57,344 |
| E02 | 3 | 4,096 | 12,288 |
| Total | 17 | | 69,632 |

The three separately retained conditional-construction outputs are not included in this count.

### B.7.5 Verification of the retained evidence {#sec-b-7-5}

Independent weighted marginal calculations reproduce all fourteen E01 rational predictions. Independent finite-state probability propagation reproduces all twelve E02 rational predictions.

The primary statistics and descriptive storage summaries have been reconstructed from the raw trial records. Every recorded trial identifier and seed conforms to the declared schedule. All 26 primary comparisons satisfy the prespecified uncertainty tolerance.

The four exact recognition controls have also been independently reconstructed. Their object-level decisions, evaluation counts and logical probe totals agree exactly with the retained results.

For E02, the retained detector entries, their sample validity, output lengths, completion states and stopping counts have been checked directly. Recorded matching-test totals have been checked against attainable costs for the possible rejected candidates.

Individual rejected candidate identities are not preserved in the raw trial records. Complete proposal-by-proposal reconstruction is therefore unavailable from those records alone.

The original random-number streams have not been replayed. Inspection of the seed schedule and sampling implementation does not independently establish the statistical independence of the realized streams.

### B.7.6 Verification and runtime limitations {#sec-b-7-6}

The original pre-run verification log, `models/R-T10-01-verification.txt`, is empty. This is a limitation of the retained execution provenance.

The later `models/R-T10-01-postrun-verification.txt` records ten successful tests and a deterministic plan identical to the saved run configuration.

Separate deterministic verification under Python 3.13.5 also passed all ten tests. Its regenerated plan agreed with the recorded configuration except for seven implementation-dependent reachable-byte measurements.

No logical prediction, exact recognition decision or operation-count discrepancy was found in that verification.

The later verification supports implementation correctness but does not establish that the verification suite passed immediately before the original stochastic execution.

The original CPython 3.15.2 macOS runtime and its storage measurements have not been independently reproduced. The retained measurements belong to that recorded execution environment.

The original stochastic experiments have not been rerun. Their retained artifacts provide the empirical computational evidence used throughout [Chapter 9](09-experiments.md).

### B.7.7 Reproducing the measured figures {#sec-b-7-7}

The measured SVG figures are generated directly from the retained configuration, metadata and summary records.

From the repository root:

```sh
python3 models/generate_result_figures.py
```

The generator writes:

- `static/figures/F11-e01-counts.svg`
- `static/figures/F12-e02-completion.svg`

The repository also provides:

```sh
make figures
```

This regenerates the generator-owned conceptual, analytical and measured figures without executing or modifying an experiment. [Figure 1.1](01-motivation.md#f13) (F13) and [Figure 2.1](02-formal-problem.md#f14) (F14) remain hand-authored figures.

[Figure 3.2](03-representation.md#f04) presents analytical predictions, while [Figure 9.1](09-experiments.md#f11) and [Figure 9.2](09-experiments.md#f12) distinguish measured results from their corresponding analytical predictions and display the prespecified uncertainty intervals.

The run configuration, execution metadata, raw records, summaries and measured-figure generator should remain together so that the plotted evidence can be traced to its retained numerical source.

## B.8 Scope of the computational evidence {#sec-b-8}

The reference verification and experimental results establish selected consequences of the declared recognition and construction models.

They verify equivalent exhaustive predicates, exact finite recognition controls, exposure-dependent representation count predictions and finite-budget construction predictions.

The opaque-access controls isolate verified first-success search without assuming accessible candidate structure.

The models do not independently validate the exposure assumptions, establish operational target generalization, measure real application lifecycle costs or demonstrate a universal preference for negative education.

The analytical locality, allocation and renewal controls remain in [Chapter 5](05-coverage-learning.md) and [Chapter 6](06-architecture-economics.md) and [Appendix A](appendix-a-mathematical-foundations.md). The executable model does not contain a distributed simulator, a physical recognition model or an additional stochastic coverage experiment.

The computational evidence supports the distinctions necessary for the comparative assessment in [Chapter 7](07-conditions.md). Application-specific evidence and matched alternatives remain essential to an engineering preference.