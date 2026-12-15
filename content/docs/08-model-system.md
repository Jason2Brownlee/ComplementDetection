---
title: "A minimal computational model system"
weight: 80
---

*How can small computational models isolate and verify the mechanisms developed in the preceding chapters?*

## 8.1 Purpose and constraints

The model system consists of a finite string world connecting the
preceding mathematics to executable behavior, and an opaque
validity-oracle control isolating construction access.

The string world examines recognition languages, education,
representation and repertoire construction. The opaque control
examines search when candidate validity can be tested but its
underlying structure is unavailable.

These models isolate computational questions. They are not simulations
of biological immune systems.

The environment owns $X=\{0,1\}^\ell$, the true known class $S$, the education law $P_E$ and the class-conditional encounter laws $P_S$ and $P_T$. The educator receives only $S_n$, declared feature and matching rules, and permitted construction access. The evaluator uses ground truth to compute recognition performance; full-information controls must be explicitly identified.

The reference implementation supports $1\leq\ell\leq8$ and $1\leq r\leq\ell$. Education is an ordered collection of known-class observations, including repeated values. Where exposure is random, independent draws from a declared finite distribution are used. Nonnegative integer weights specify that distribution exactly.

Candidate proposals are independent and uniform over the complete position-specific r-chunk language. Repeated accepted detectors are retained. Recognition uses the binary match-as-target decision policy, without abstention or restricted deployment.

Evaluation enumerates the complete modeled object universe. Known-class and target-class rates use uniform encounters within their respective classes. Held-out known-class evaluation additionally restricts the evaluation population to known objects absent from the education sample. An empty evaluation class has an undefined rate. These are exact finite-population evaluations, not estimates from independently sampled operational encounters.

Neither the true class nor evaluation outcomes are used to select matching widths, repertoire sizes or construction policies.

## 8.2 State and algorithm interfaces

![Environment, educator, deployment and evaluator with access boundary](/ComplementDetection/figures/F10-model.svg)

*Figure F10. Information flow for the finite string world. The educator receives known-class observations and declared recognition rules. The deployed recognizer receives encounter inputs without their true labels. Ground truth is reserved for evaluation unless an explicitly declared full-information control is used. The separate validity-oracle access boundary is defined in §8.4.*

The reference implementation separates environment sampling, education, representation construction, recognition and evaluation through explicit function interfaces. These interfaces model information access; they are not security boundaries.

Two output contracts are retained.

### Exhaustive recognition

Construct the complete observed-pattern index, complete absent-pattern index or shared observed-pattern bitmap from the same education sample. All three implement the exhaustive predicate established in §3.2.

Each indexed classifier visits windows in ascending position order and stops at the first absent-pattern witness. A complete or finite explicit repertoire can alternatively be scanned in its supplied detector order. A finite repertoire can also be indexed without changing its recognition predicate.

Count observed-window updates, candidate-language membership tests, visited-window probes and detector matching tests separately. Include representation conversion and indexing costs where applicable.

### Finite repertoire construction

Compare independent uniform rejection with explicit conditional sampling from the sample-valid detector set.

Rejection stops when the requested number of entries is retained or the proposal budget is exhausted. Return the ordered retained repertoire, actual draw count, matching-test count and completion status, including partial outputs.

Conditional sampling constructs the valid list directly from the same sample, then draws independent uniform survivor ranks. Count preprocessing, candidate-language tests, auxiliary entries and rank draws separately. An empty valid list establishes infeasibility for a positive repertoire request; an unsuccessful finite rejection run does not generally establish this.

The two methods produce identically distributed completed repertoires under the assumptions of §4.2. Incomplete construction must remain visible in the comparison.

### Resource accounting

Report logical representation counts separately from implementation storage. The reference bitmap uses one byte per possible chunk, rather than a packed bit vector. Its initialization, temporary payload and final copy are accounted for separately.

The implementation reports reachable Python object sizes, including container overhead and shared objects reachable from a representation. These measurements are not exclusive allocation costs, portable serialized sizes or peak-memory measurements.

The operation counters describe specified logical operations. They exclude interpreter overhead, random-number internals and the detailed costs of hashing, string conversion and allocation. Heterogeneous counters must not be summed as though they were equivalent machine operations.

The reference implementation is therefore suitable for verifying decisions, construction behavior and explicit accounting distinctions, not for establishing runtime or lifecycle superiority.

## 8.3 Exact control cases

For $\ell=2,r=1,S_n=S=\{00,11\}$, the observed sets at both positions contain both bits. There are zero valid r-chunks and the closure is all four objects. Both direct and complementary exhaustive decisions miss the two target objects. For $r=2$, there are two valid full-window chunks and the exhaustive classifier recognizes both targets. The comparison illustrates a language limitation rather than a construction problem.

With the same correlated known class but education restricted to $S_n=\{00\}$, uniform independent surviving one-bit detectors give expected target coverage $1-2^{-M}$ and expected false-positive rate $1/2$ for $M\geq1$, under uniform within-class evaluation (§5.2).

The exact reference checks enumerate small ordered repertoires in the incomplete-exposure case. They distinguish the exhaustive observed-pattern and absent-chunk decisions from those of sampled finite repertoires.

The three-bit example in §3.2 provides a second exact control with unequal, nonzero explicit representation counts but identical exhaustive decisions.

Section 7.4 extends this example to connect representation count, proposal survival and finite-repertoire coverage. Its survival probability of $1/4$ and expected target coverage of $1/2$ follow from the complete detector language and enumeration of the four possible ordered repertoires of two independently sampled survivors.

The full-length counterexample in §3.4 is a separate conceptual language control. It does not require implementing a full-length detector simulator: the candidate detectors can be enumerated directly from the stated three-bit example.

The two-world example in §2.2 supplies a separate information control: the same education sample can admit different correct classifications of an unseen object. This is distinct from a structural hole caused by a restricted detector language. The former concerns unavailable information; the latter can persist even when the true known class is completely known.

The standard-library reference implementation in `models/model.py` implements the retained recognition and construction contracts. Its independent verification suite in `models/test_model.py` includes all 804 education-subset and matching-width configurations for binary lengths 1–3, with evaluation of every object.

Run R-T08-V01 passed all ten tests under Python 3.13.5. The checks include exact representation equivalence, operation counters, structural holes, incomplete exposure, the integrated count-survival-coverage example, conditional sampling, finite construction budgets, declared exposure laws and opaque search.

The full-length language counterexample is verified by direct enumeration of its eight candidate strings, not by introducing an additional executable model family.

The actual verification output and source hashes are retained in `models/R-T08-V01.txt`. These are exact implementation checks, not executions of E01 or E02.

## 8.4 Opaque construction control

Expose $N$ candidate IDs with a hidden validity subset of size $k$. The construction algorithm receives the candidate count, an attempt budget, random inputs and access to a deterministic Boolean validity oracle. It receives neither the validity subset nor its size.

Compare independent uniform rejection with randomized enumeration without replacement for the objective of obtaining a candidate verified as valid by a successful oracle query, as established in §4.4.

Both algorithms terminate at the first successful query or exhaustion of the specified attempt budget $b$, where $0\leq b\leq N$. Every attempted candidate incurs one oracle call, including repeated candidates. Returning an untested candidate does not count as success.

Randomized enumeration uses an explicit list of remaining candidate IDs. At each attempt it selects a uniformly random list position, removes the selected ID and queries its validity. Independent rejection instead selects a uniformly random candidate ID on every attempt.

Record candidate attempts, actual oracle calls, distinct and repeated IDs, initial candidate-list allocation and list updates separately. A diagnostic set records visited IDs but does not influence candidate selection. Its storage is reported separately from the search workspace.

Return verified success, certified exhaustion of all candidate IDs, or unsuccessful budget termination. An unsuccessful run with untested candidates does not certify emptiness.

The exact controls include $N=6$, $k=2$, $b=3$ from §4.4 and empty-valid-subset cases. Independent enumeration of possible random rank paths verifies first-success probabilities, stopped attempt counts and the conditional distribution of successful candidate IDs.

The oracle does not model detector supports or target coverage. Its purpose is to verify construction-access analysis, not comparative recognition performance.

## 8.5 Analytical controls outside the implementation

The two-site example in §6.1 establishes the communication mechanism under matched final classifications, observation access and delivery guarantees. Together with the correlated-bit structural-hole control, it distinguishes locally available target witnesses from cases requiring joint observations or additional communication.

The full-length matching counterexample in §3.4, the local-witness example in §6.1 and the renewal model in §6.3 remain analytical controls. Their conclusions do not require separate executable model families.

The recognition-resource allocation example in §5.2 is also analytical. It assumes a specified target encounter law and a random operational querying policy that differ from the retained experimental contracts. It is not implemented or included in E01 or E02.

The retained model system verifies selected recognition and construction results. It does not measure physical screening costs, network performance, biological behavior or comparative application-level lifecycle costs.


