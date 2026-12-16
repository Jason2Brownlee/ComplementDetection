---
title: "Chapter 8: A minimal computational model system"
weight: 80
---

*How can small computational models isolate and verify the mechanisms developed in the preceding chapters?*

A small recognition world lets us examine ideas that would be difficult to isolate in a realistic application. By knowing the complete set of possible encounters, we can distinguish correct implementation from useful recognition and compare different ways of constructing recognizers. We can also examine what happens when the information needed for deliberate construction is unavailable.

## 8.1 Purpose and constraints {#sec-8-1}

The preceding chapters develop mathematical arguments about recognition, construction and deployment. A useful next step is to turn selected arguments into small programs whose behavior can be inspected completely.

The purpose is not to build a realistic artificial immune system. It is to create a computational world small enough that we know the correct answers, can account for the information available to each algorithm, and can identify precisely why two implementations agree or differ.

Two complementary models serve this purpose.

The finite string world asks whether different representations produce the same recognition decisions, how much information each representation retains, and how reliably screening constructs a requested repertoire. It brings together the recurring examples from [Chapter 3](03-representation.md), [Chapter 4](04-construction.md), [Chapter 5](05-coverage-learning.md), [Chapter 6](06-architecture-economics.md) and [Chapter 7](07-conditions.md).

The opaque validity-oracle control removes accessible recognition structure. It asks how a construction algorithm should search when it can test candidate validity but cannot deliberately infer which candidates will survive.

The first model gives the algorithm symbolic structure that it can exploit. The second deliberately withholds that structure. Together they illustrate why the appropriate construction mechanism depends on access, rather than on the appeal of negative education as a metaphor.

Neither model simulates a biological immune system or establishes the performance of a real application.

The environment owns $X=\{0,1\}^\ell$, the true known class $S$, the education law $P_E$ and the class-conditional encounter laws $P_S$ and $P_T$. The educator receives only $S_n$, declared feature and matching rules, and permitted construction access. The evaluator uses ground truth to compute recognition performance; full-information controls must be explicitly identified.

The reference implementation supports $1\leq\ell\leq8$ and $1\leq r\leq\ell$. Education is an ordered collection of known-class observations, including repeated values. Where exposure is random, independent draws from a declared finite distribution are used. Nonnegative integer weights specify that distribution exactly.

Candidate proposals are independent and uniform over the complete position-specific r-chunk language. Repeated accepted detectors are retained. Recognition uses the binary match-as-target decision policy, without abstention or restricted deployment.

Evaluation enumerates the complete modeled object universe. Known-class and target-class rates use uniform encounters within their respective classes. Held-out known-class evaluation additionally restricts the evaluation population to known objects absent from the education sample. An empty evaluation class has an undefined rate. These are exact finite-population evaluations, not estimates from independently sampled operational encounters.

Neither the true class nor evaluation outcomes are used to select matching widths, repertoire sizes or construction policies.

This separation is familiar in software testing: a test harness can know the expected result without giving that result to the code under test. Here the evaluator can enumerate the complete world and determine the correct class of every object, while the educator must work with its limited observations.

The evaluator can therefore distinguish a representation that faithfully implements its recognition rule from a recognition rule that correctly classifies the world. These are different achievements.

## 8.2 State and algorithm interfaces {#sec-8-2}

[Figure 8.1](#f10) illustrates the model information flow and access boundaries.

###### Figure 8.1 — Model information flow and access boundaries {#f10}

![Environment, educator, deployment and evaluator with access boundary](/ComplementDetection/figures/F10-model.svg)

*Information flow for the finite string world. The educator receives known-class observations and declared recognition rules. The deployed recognizer receives encounter inputs without their true labels. Ground truth is reserved for evaluation unless an explicitly declared full-information control is used. The separate validity-oracle access boundary is defined in [§8.4](#sec-8-4).*

### Walking through one recognition problem

Return to the three-bit world of [§3.2](03-representation.md#sec-3-2) and [§7.4](07-conditions.md#sec-7-4). The evaluator defines the eight possible objects and the true known class consisting of `000`, `011` and `101`. In this particular control, the educator receives all three known objects.

Using position-specific two-bit chunks, the educator can construct a six-entry observed-pattern index, a two-entry absent-pattern index, or a shared table recording which of the eight possible chunks have been observed.

Now present the object `010` to each exhaustive classifier. Its second window contains `10`, which was absent from that window during education. The observed index finds a missing entry, the absent index finds a matching entry, and the shared table finds a zero. All three identify the same target witness.

Present `001` instead. Both of its windows contain patterns observed during education. None of the three exhaustive classifiers identifies a target witness, even though the evaluator knows that `001` belongs to the target class.

The recognition map of [Figure 2.1](02-formal-problem.md#f14) explains these two outcomes: `010` lies within the recognizable target region, while `001` is a structural hole for this language.

The experiment can therefore check two different things. First, do the three implementations agree on every object? Second, how much of the true target region does their shared recognition rule identify?

Construction introduces a third question. If the educator must return two individually instantiated detector entries, rather than a complete recognition index, independent screening and direct conditional sampling provide different routes to the required output. Their completed output distributions can agree even when their construction effort and probability of completion differ.

These distinctions determine the model's interfaces.

The reference implementation separates environment sampling, education, representation construction, recognition and evaluation through explicit function interfaces. These interfaces model information access; they are not security boundaries.

Two output contracts are retained.

The distinction is important. A program that answers every possible recognition query need not contain a collection of individually instantiated detectors. Conversely, an application that requires a particular finite repertoire cannot necessarily substitute a Boolean classifier for that repertoire.

### Exhaustive recognition

Construct the complete observed-pattern index, complete absent-pattern index or shared observed-pattern bitmap from the same education sample. All three implement the exhaustive predicate established in [§3.2](03-representation.md#sec-3-2).

Each indexed classifier visits windows in ascending position order and stops at the first absent-pattern witness. A complete or finite explicit repertoire can alternatively be scanned in its supplied detector order. A finite repertoire can also be indexed without changing its recognition predicate.

Count observed-window updates, candidate-language membership tests, visited-window probes and detector matching tests separately. Include representation conversion and indexing costs where applicable.

### Finite repertoire construction

Compare independent uniform rejection with explicit conditional sampling from the sample-valid detector set.

Rejection stops when the requested number of entries is retained or the proposal budget is exhausted. Return the ordered retained repertoire, actual draw count, matching-test count and completion status, including partial outputs.

Conditional sampling constructs the valid list directly from the same sample, then draws independent uniform survivor ranks. Count preprocessing, candidate-language tests, auxiliary entries and rank draws separately. An empty valid list establishes infeasibility for a positive repertoire request; an unsuccessful finite rejection run does not generally establish this.

The two methods produce identically distributed completed repertoires under the assumptions of [§4.2](04-construction.md#sec-4-2). Incomplete construction must remain visible in the comparison.

### Resource accounting

Report logical representation counts separately from implementation storage. The reference bitmap uses one byte per possible chunk, rather than a packed bit vector. Its initialization, temporary payload and final copy are accounted for separately.

The implementation reports reachable Python object sizes, including container overhead and shared objects reachable from a representation. These measurements are not exclusive allocation costs, portable serialized sizes or peak-memory measurements.

The operation counters describe specified logical operations. They exclude interpreter overhead, random-number internals and the detailed costs of hashing, string conversion and allocation. Heterogeneous counters must not be summed as though they were equivalent machine operations.

The reference implementation is therefore suitable for verifying decisions, construction behavior and explicit accounting distinctions, not for establishing runtime or lifecycle superiority.

For example, a membership probe into a set, a lookup into a byte table and a comparison against an education string are all recognizable operations in the implementation. They need not take the same amount of time or consume the same resources. Counting each accurately is useful; treating them as interchangeable units of work is not.

[Appendix B](appendix-b-computational-methods.md), [§B.1](appendix-b-computational-methods.md#sec-b-1)–[§B.2](appendix-b-computational-methods.md#sec-b-2), specifies the executable interfaces, their termination states and the exact meaning of each counter.

## 8.3 Exact control cases {#sec-8-3}

A small example is particularly useful when it can distinguish competing explanations for failure. If a detector language cannot express the required distinction, constructing more detectors from that language will not solve the problem. If education is incomplete, additional observations may change what can be recognized soundly. If a construction method fails within its budget, valid detectors may nevertheless exist.

The following controls separate these possibilities. Their correct outcomes can be determined independently of the implementation.

For $\ell=2,r=1,S_n=S=\{00,11\}$, the observed sets at both positions contain both bits. There are zero valid r-chunks and the closure is all four objects. Both direct and complementary exhaustive decisions miss the two target objects. For $r=2$, there are two valid full-window chunks and the exhaustive classifier recognizes both targets. The comparison illustrates a language limitation rather than a construction problem.

With the same correlated known class but education restricted to $S_n=\{00\}$, uniform independent surviving one-bit detectors give expected target coverage $1-2^{-M}$ and expected false-positive rate $1/2$ for $M\geq1$, under uniform within-class evaluation ([§5.2](05-coverage-learning.md#sec-5-2)).

The exact reference checks enumerate small ordered repertoires in the incomplete-exposure case. They distinguish the exhaustive observed-pattern and absent-chunk decisions from those of sampled finite repertoires.

The three-bit example in [§3.2](03-representation.md#sec-3-2) provides a second exact control with unequal, nonzero explicit representation counts but identical exhaustive decisions.

[§7.4](07-conditions.md#sec-7-4) extends this example to connect representation count, proposal survival and finite-repertoire coverage. Its survival probability of $1/4$ and expected target coverage of $1/2$ follow from the complete detector language and enumeration of the four possible ordered repertoires of two independently sampled survivors.

The full-length counterexample in [§3.4](03-representation.md#sec-3-4) is a separate conceptual language control. It does not require implementing a full-length detector simulator: the candidate detectors can be enumerated directly from the stated three-bit example.

The two-world example in [§2.2](02-formal-problem.md#sec-2-2) supplies a separate information control: the same education sample can admit different correct classifications of an unseen object. This is distinct from a structural hole caused by a restricted detector language. The former concerns unavailable information; the latter can persist even when the true known class is completely known.

The Python reference implementation provides executable versions of these recognition and construction models. Its ten-test verification suite includes all 804 education-subset and matching-width configurations for binary lengths one through three, evaluating every object in each configuration. All ten tests passed in the recorded reference verification (R-T08-V01).

The checks cover exact representation equivalence, operation counts, structural holes, incomplete exposure, finite-repertoire coverage, conditional sampling, budgeted construction, exposure laws and opaque search. The full-length language counterexample is checked by direct enumeration of its eight candidate strings rather than by introducing another executable model.

These are exact implementation checks, distinct from the numerical experiments in [Chapter 9](09-experiments.md). [Appendix B, §B.3](appendix-b-computational-methods.md#sec-b-3) describes the verification methods and enumeration domains.

## 8.4 Opaque construction control {#sec-8-4}

In the string world, a constructive algorithm can inspect the education strings, derive the observed patterns and directly enumerate the survivors. Screening must compete with that accessible structure.

What happens if candidate identities reveal nothing useful about their validity? Imagine a collection of numbered configurations and a testing service that returns only pass or fail. The algorithm cannot inspect the internal reason for either answer.

This deliberately restricted interface isolates the search argument of [§4.4](04-construction.md#sec-4-4). It provides a computational control for one condition under which empirical screening deserves consideration.

Expose $N$ candidate IDs with a hidden validity subset of size $k$. The construction algorithm receives the candidate count, an attempt budget, random inputs and access to a deterministic Boolean validity oracle. It receives neither the validity subset nor its size.

Compare independent uniform rejection with randomized enumeration without replacement for the objective of obtaining a candidate verified as valid by a successful oracle query, as established in [§4.4](04-construction.md#sec-4-4).

Both algorithms terminate at the first successful query or exhaustion of the specified attempt budget $b$, where $0\leq b\leq N$. Every attempted candidate incurs one oracle call, including repeated candidates. Returning an untested candidate does not count as success.

Randomized enumeration uses an explicit list of remaining candidate IDs. At each attempt it selects a uniformly random list position, removes the selected ID and queries its validity. Independent rejection instead selects a uniformly random candidate ID on every attempt.

Record candidate attempts, actual oracle calls, distinct and repeated IDs, initial candidate-list allocation and list updates separately. A diagnostic set records visited IDs but does not influence candidate selection. Its storage is reported separately from the search workspace.

Return verified success, certified exhaustion of all candidate IDs, or unsuccessful budget termination. An unsuccessful run with untested candidates does not certify emptiness.

The exact controls include $N=6$, $k=2$, $b=3$ from [§4.4](04-construction.md#sec-4-4) and empty-valid-subset cases. Independent enumeration of possible random rank paths verifies first-success probabilities, stopped attempt counts and the conditional distribution of successful candidate IDs.

The oracle does not model detector supports or target coverage. Its purpose is to verify construction-access analysis, not comparative recognition performance.

## 8.5 Analytical controls outside the implementation {#sec-8-5}

The two-site example in [§6.1](06-architecture-economics.md#sec-6-1) establishes the communication mechanism under matched final classifications, observation access and delivery guarantees. Together with the correlated-bit structural-hole control, it distinguishes locally available target witnesses from cases requiring joint observations or additional communication.

The full-length matching counterexample in [§3.4](03-representation.md#sec-3-4), the local-witness example in [§6.1](06-architecture-economics.md#sec-6-1) and the renewal model in [§6.3](06-architecture-economics.md#sec-6-3) remain analytical controls. Their conclusions do not require separate executable model families.

The recognition-resource allocation example in [§5.2](05-coverage-learning.md#sec-5-2) is also analytical. It assumes a specified target encounter law and a random operational querying policy that differ from the retained experimental contracts. It is not implemented or included in [E01](09-experiments.md#sec-9-2) or [E02](09-experiments.md#sec-9-3).

The retained model system verifies selected recognition and construction results. It does not measure physical screening costs, network performance, biological behavior or comparative application-level lifecycle costs.

[Chapter 9](09-experiments.md) uses the finite string world to investigate two specific questions: how exposure changes the relative sizes of equivalent representations, and how candidate survival changes the effort and reliability of finite-budget construction. The opaque control and the other exact examples establish the relevant boundaries without requiring additional stochastic experiments.

[Appendix B](appendix-b-computational-methods.md) provides the computational methods, full numerical comparisons and reproducibility records supporting these investigations.

## What this means in practice {#practical-meaning}

A useful way to explore a new recognition mechanism is to begin with a problem small enough that you understand the correct answers.

The models in this chapter allow us to compare complementary and direct representations, examine different construction mechanisms, and identify objects that the available recognizers cannot distinguish. By keeping the problems small, we can understand why the mechanisms behave as they do.

For your own application, consider building a similarly controlled example before committing to a complex implementation. Can you enumerate a small set of possible encounters? Can you independently determine which recognizers should survive? Can you establish whether two implementations actually make the same decisions?

You can also examine the information required by each construction method. The distinction between having a rule that describes candidate validity and having only a way to test individual candidates is particularly revealing.

These exercises can help establish whether you have a promising mechanism and which parts of it deserve further investigation.

The value of a small model is not that it reproduces the complexity of the real world. It is that it allows us to understand the mechanism we intend to take into that world.
