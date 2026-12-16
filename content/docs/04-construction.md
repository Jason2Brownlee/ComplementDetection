---
title: "Chapter 4: Education, synthesis, and search"
weight: 40
---

*When should we discover valid detectors through screening, and when should we construct them directly?*

Generate-and-test construction can be an attractive way to discover recognizers, particularly when their behavior is easier to test than to predict. When the recognition rules are accessible, however, we may be able to construct suitable candidates directly. The choice depends on what we can learn about candidates, how expensive testing is, and what we need the construction process to produce.

## 4.1 Screening candidates {#sec-4-1}

Negative education generates candidates and rejects those that match the known-class education data. Its distinctive construction mechanism is empirical elimination rather than deliberate construction of valid recognizers.

Screening may be attractive when candidates are inexpensive to generate and test but difficult to construct to specification. Whether this is true depends on the available information, representation and physical or computational access.

Survival establishes sample tolerance, not useful target recognition.

It is useful to think of negative education as a candidate filter. The generator produces a candidate recognizer, the education procedure tests whether it violates tolerance, and the filter retains or rejects it.

Panel D of [Figure 2.1](02-formal-problem.md#f14) illustrates the finite set of candidate identities. The six crosses identify rejected detectors, not removed objects. The two retained identities still have supports in object space, shown separately in Panels A–C.

This separation allows construction to be studied without immediately making assumptions about target encounters. We can ask how difficult it is to obtain surviving candidates before asking whether those candidates provide useful recognition.

The construction mechanism resembles testing generated software against a validation suite. Passing every available test establishes consistency with that suite, but does not establish correctness on every possible input.

### Rejection sampling

Fix the education sample $S_n$, detector language $D$, sample-valid detector set $V_n$ and proposal distribution $P_D$.

Let

$$
p=\Pr_{d\sim P_D}(d\in V_n).
$$

The survival probability $p$ measures the total proposal probability assigned to sample-valid detector identities. It is not generally the fraction of all candidate identities that are valid.

For example, a generator might strongly favor a few candidate patterns while rarely generating others. Two languages with the same number of valid candidates could then have different survival probabilities under their respective proposal laws.

In the canonical example, there are eight possible chunk identities and two sample-valid ones. If proposals are uniform over those eight identities, the survival probability is $2/8=1/4$. The number of target objects recognized by those detectors is not used in this calculation.

If the generator is nonuniform, the same two valid identities remain, but their total proposal mass may differ from one quarter.

Assume independent proposals from this fixed distribution, with repeated valid candidates retained.

For a requested repertoire of $M$ entries, let $Q$ be the number of candidate draws required to obtain those entries without a draw limit.

For $p>0$,

$$
\mathbb E[Q]=\frac{M}{p},
\qquad
\operatorname{Var}(Q)=\frac{M(1-p)}{p^2}.
$$

These identities follow because the waiting times between successive accepted candidates are independent geometric random variables with success probability $p$.

A geometric waiting time counts independent attempts up to and including the next success. When each attempt succeeds with probability $p$, its expected length is $1/p$. Obtaining $M$ retained entries requires the sum of $M$ such waiting times.

With the uniform proposal law of the running example, one successful proposal requires four draws in expectation. Obtaining two retained entries therefore requires eight draws in expectation.

An expectation is a long-run average, not a construction deadline. The variance describes the spread in the number of draws around that average. As survival becomes less likely, the number of draws generally becomes both larger and less predictable.

Repeated successful proposals count toward the requested number of entries under this contract. Two retained entries may therefore be two copies of the same detector, rather than the two distinct sample-valid detectors shown in [Figure 2.1](02-formal-problem.md#f14).

For example, if $p=0.01$, obtaining 100 survivors requires 10,000 candidate draws in expectation. This is an illustrative calculation, not a biological estimate or measured construction cost.

If $p=0$, rejection cannot produce a survivor under the specified proposal law. This can occur either because $V_n$ is empty or because the proposal law cannot access its members.

### Finite construction budgets

With a fixed budget of $b$ independent candidate draws, the number of valid proposals in those draws has distribution

$$
K_b\sim\operatorname{Binomial}(b,p).
$$

The probability of completing the requested repertoire within the budget is therefore

$$
\Pr(Q\leq b)=\Pr(K_b\geq M).
$$

An implementation may stop as soon as the requested repertoire is complete. Otherwise, it must report incomplete construction, including any retained partial repertoire.

The binomial distribution counts the number of successes in a specified number of independent attempts. Here, construction completes if at least $M$ of the first $b$ potential proposals would survive education. Proposals after the stopping point need not actually be generated.

Return to the eight-candidate example with $p=1/4$. Request two retained entries but allow only three candidate draws. [Table 4.1](#table-4-1) gives the exact probabilities of the possible numbers of successful proposals.

###### Table 4.1 — Success counts under a finite proposal budget {#table-4-1}

| Successful proposals in three potential draws | Probability |
|---:|---:|
| 0 | $27/64$ |
| 1 | $27/64$ |
| 2 | $9/64$ |
| 3 | $1/64$ |

Construction completes if two or three of those potential proposals succeed. Its completion probability is therefore $10/64=5/32$.

This is the probability of satisfying the requested entry count, not of obtaining both distinct valid detectors or recognizing every accessible target.

The corresponding expected stopped draw count is $47/16$. [§9.3](09-experiments.md#sec-9-3) develops the stopped-count identities and records the exact verification of this construction control.

A construction procedure that frequently fails to complete is not equivalent to one that always produces the requested output, even if their completed repertoires have identical distributions.

An exhausted proposal budget is also different from proof that no valid candidate exists. In the preceding example, the valid set contains two identities, yet construction usually fails to produce two retained entries within three draws.

A construction interface should therefore distinguish successful completion, incomplete output and any independently established infeasibility. Treating every unsuccessful search as evidence of an empty valid set would confuse a limitation of construction effort with a limitation of the recognition language.

It is worth pausing to appreciate the relationship with the preceding chapter. As education eliminates more candidates, the complementary representation may become smaller. Under a fixed proposal mechanism, however, the remaining candidates may become harder to discover through screening. We may therefore save resources at one stage of building a recognition system while spending more at another. Understanding this trade-off helps us decide where to invest our construction effort.

### Draws are not computational costs

A proposal may require several matching tests against education observations. Early rejection can reduce this cost, while testing a surviving candidate may require inspecting the entire sample.

Repeated candidate IDs may permit caching. Indexed observations may permit validity checks without scanning all examples. Rejecting duplicate survivors changes the stopping-time distribution.

These mechanisms affect different cost components. Count candidate generation, validity tests, preprocessing, auxiliary storage and retained output separately.

Consider the implementation of a candidate validity test. A scan-based implementation may examine education observations until it encounters a match. An indexed implementation may instead answer the same validity question through a lookup in precomputed state.

Both implementations can use the same generator and have the same survival probability. Nevertheless, their preprocessing requirements and costs per candidate can differ considerably.

The number of proposals is therefore a useful measure of search effort, but it cannot by itself establish elapsed time, total memory use or economic preference. A stronger screening implementation is a necessary comparator when those resources matter.

D'haeseleer et al. (1996, §2.1, manuscript pp. 2–3) analyze the rejection burden for string detectors using matching-probability and independence approximations. Exponential growth with education-set size in such an approximation is not a universal complexity bound for negative education.

For a fixed finite detector language and uniform proposals, the exact conditional survival probability is

$$
p=\frac{|V_n|}{|D|}.
$$

The construction difficulty is governed by this accessible valid fraction and the cost of testing candidates, not by education sample size alone.

## 4.2 Construct the survivors instead {#sec-4-2}

When candidate validity has accessible structure, an educator need not discover valid detectors by trial and error. It may be possible to construct them directly from the same education observations.

Imagine constructing a full-length detector one bit at a time. As soon as an entire window has been formed, we can check whether that window violates sample tolerance.

However, passing the current window test does not ensure that the partial detector can be completed successfully. A choice of bits may force every subsequent completion to violate a later constraint.

Rather than repeatedly discovering such dead ends, we can compute how many valid completions remain available from each possible window pattern. That information can then guide construction directly.

### Counting valid full-length detectors

[§3.4](03-representation.md#sec-3-4) establishes that a binary full-length r-contiguous-bit detector is sample-valid precisely when all its aligned windows are absent from the corresponding observed projection sets $P_i$.

The overlapping windows impose compatibility constraints. Adjacent patterns must agree on their shared $r-1$ bits.

D'haeseleer et al. (1996, §2.2, manuscript pp. 3–4) exploit this structure through dynamic programming.

The construction can be viewed as a sequence of layers in detector space. Each layer represents a window position, and each possible pattern is a state within that layer. A transition to the next layer appends one bit and removes the oldest bit from the current pattern.

A valid detector corresponds to a complete path through these layers that never visits an observed pattern. Different earlier choices can lead to the same current window, after which they face the same remaining constraints.

Dynamic programming exploits this shared subproblem. Instead of enumerating every complete detector separately, we compute the number of valid suffix completions once for each position and pattern.

The calculation proceeds backward. At the final position there are no further bits to choose. At each earlier position, the completion count is obtained from the two possible next-bit choices.

Let $t=\ell-r+1$ be the number of windows. For a pattern $u\in\{0,1\}^r$, define $C_i(u)$ as the number of compatible right completions of that pattern satisfying the absence constraints from window $i$ onward.

Write $\operatorname{shift}(u,a)$ for the pattern obtained by removing the first bit of $u$ and appending $a\in\{0,1\}$.

At the final window,

$$
C_t(u)=\mathbf{1}[u\notin P_t].
$$

For $i<t$, the recurrence is

$$
C_i(u)=
\begin{cases}
0, & u\in P_i,\\
\displaystyle\sum_{a\in\{0,1\}}
C_{i+1}(\operatorname{shift}(u,a)),
& u\notin P_i.
\end{cases}
$$

The first case excludes patterns that violate sample tolerance. The second counts the two possible next-bit branches, which describe disjoint sets of completions.

The two branches are disjoint because one appends zero and the other appends one. Every possible continuation must follow exactly one of them, so their counts can be added without counting a completed detector twice.

The observed-pattern test also matters at every position. A pattern can have many otherwise compatible suffixes but must still contribute zero completions if it violates tolerance at its own position.

This reasoning proves the recurrence backward from the final window. At each step, previously computed counts describe exactly the valid completions of the next window, and the current step combines only the compatible branches allowed by the current tolerance constraint.

Consequently,

$$
|V_n|=\sum_{u\in\{0,1\}^r}C_1(u).
$$

The recurrence counts valid full-length detectors without enumerating all $2^\ell$ candidate strings.

### An exact example

Reuse the language counterexample from [§3.4](03-representation.md#sec-3-4):

$$
\ell=3,\qquad r=2,\qquad S_n=\{000,001\}.
$$

The observed window sets are

$$
P_1=\{00\},\qquad P_2=\{00,01\}.
$$

The completion counts are given in [Table 4.2](#table-4-2).

###### Table 4.2 — Valid detector completion counts {#table-4-2}

| Pattern $u$ | $C_2(u)$ | $C_1(u)$ |
|---|---:|---:|
| 00 | 0 | 0 |
| 01 | 0 | 2 |
| 10 | 1 | 0 |
| 11 | 1 | 2 |

Start with the middle column of [Table 4.2](#table-4-2). At the final window, only 10 and 11 are absent from the education observations, so these patterns have one valid completion each. The other two patterns have none.

The first-window counts can then be computed by following the shared-bit transitions in [Table 4.3](#table-4-3).

###### Table 4.3 — Compatible window transitions {#table-4-3}

| First-window pattern | Compatible second-window patterns | Result |
|---|---|---|
| 00 | 00, 01 | Rejected at the first window |
| 01 | 10, 11 | Two valid completions |
| 10 | 00, 01 | No valid completion |
| 11 | 10, 11 | Two valid completions |

The interesting case is 10. It passes the first-window tolerance test, but every compatible second window fails its tolerance test. Its completion count is zero even though the initial pattern itself is absent.

By contrast, 01 and 11 each have two possible valid continuations. Summing the first-window completion counts therefore counts four complete valid detector strings.

There are four valid full-length detectors:

$$
V_n=\{010,011,110,111\}.
$$

The pattern 10 is absent from the first observed window set but has no valid right completion. Absence alone therefore does not establish that a chunk can occur in a valid full-length detector.

This is the same language restriction established in [§3.4](03-representation.md#sec-3-4), now expressed as a construction constraint.

### Sampling by rank

Order all valid detectors lexicographically and give each a distinct integer rank.

The completion counts identify how many valid detectors begin with each candidate initial pattern and how many continue through each subsequent bit branch.

A uniformly sampled rank can therefore be converted into a valid detector by selecting successive branches according to their completion counts. No invalid candidate needs to be generated.

In the preceding example, the valid strings in lexicographic order are $010$, $011$, $110$ and $111$. Assign them zero-based ranks from zero to three.

The first-window pattern 01 accounts for the first two ranks, while 11 accounts for the next two. Suppose the sampled rank is two. Skipping the first two completions selects the initial pattern 11 and leaves a residual rank of zero within that branch. Appending zero selects its first valid completion, producing detector $110$.

The other ranks are decoded in the same way. Because every valid detector has exactly one rank, uniformly sampling ranks produces a uniform distribution over the valid detector identities.

This procedure is called unranking: it constructs an item from its position in an ordered collection without explicitly materializing that collection. [Appendix A, §A.3](appendix-a-mathematical-foundations.md#sec-a-3), gives the general decoding procedure and explains why choosing among feasible branches uniformly would not generally be equivalent.

The method requires preprocessing, but thereafter produces valid detectors directly.

The dense count table contains $t2^r$ entries. Given the observed projection sets, its recurrence requires $O(t2^r)$ arithmetic operations.

Constructing the projections requires reading the education observations and extracting their windows. With constant-cost encoded-window operations after initialization, the input processing cost is $O(n\ell)$.

After preparing cumulative counts for the initial patterns, unranking one detector requires $O(\ell)$ arithmetic, comparison and output operations.

Under this operation-counting model, constructing the table and producing $M$ detectors therefore requires

$$
O(n\ell+t2^r+M\ell)
$$

operations, excluding the bit-level cost of sampling and arithmetic.

The three terms correspond to different parts of the work. The first reads the education observations and records their windows. The second prepares the completion-count structure. The third produces the requested output strings.

For a small requested repertoire, the preparation cost may dominate. For a sufficiently large repertoire, avoiding repeated unsuccessful proposals may become valuable. The operation-count expression alone does not determine which implementation is cheaper under a particular workload.

The exponential dependence on the matching width remains important. Counting over window patterns avoids enumerating every full-length candidate, but the dense table can itself become large when $r$ grows.

The boundary case $r=\ell$ has one window rather than zero windows. In that case, each complete pattern has completion count zero or one, and the table is effectively an explicit full-pattern representation.

This is a boundary-safe formulation of the construction described in D'haeseleer et al. (1996, §2.2). It is linear in input and output counts for fixed $\ell$ and $r$, but exponential in $r$.

Exact completion counts can require integers with up to $O(\ell)$ bits. Table-entry counts are therefore not storage in bits, and arithmetic operations are not necessarily constant-time machine operations. The cost of generating exact random ranks must also be included when measuring an implementation.

### Matching the rejection output

For a fixed education sample and $p>0$, an accepted independent rejection proposal has distribution

$$
P_{\mathrm{acc}}(d)=
\begin{cases}
P_D(d)/p, & d\in V_n,\\
0, & d\notin V_n.
\end{cases}
$$

This follows directly from conditioning the proposal distribution on sample validity.

Conditioning means discarding the probability mass assigned to rejected candidates and rescaling the remaining mass so that it sums to one. Each accepted identity retains its relative weight among the valid candidates.

In the canonical chunk example, both retained identities initially have proposal probability $1/8$ under uniform proposals. Their combined survival mass is $1/4$. Dividing either identity's original probability by the survival mass gives conditional probability $1/2$.

A constructive sampler can therefore produce the same accepted-identity distribution by directly choosing one of those two identities with equal probability. It does not need to reproduce the unsuccessful attempts that independent rejection would have made.

This equivalence concerns the distribution of retained identities, not the amount of work performed to obtain them.

For uniform proposals over a finite language $D$, this reduces to the uniform distribution over $V_n$. Uniform rank sampling from an exact valid-detector enumeration produces the same distribution.

For nonuniform proposals, uniform rank sampling is generally not equivalent. A matched constructive method must reproduce the proposal weights conditioned on validity.

With independent proposals, the same replacement policy and the same number of retained entries, the two methods produce identically distributed completed repertoires.

For a fixed draw budget, the equivalence remains true conditional on completing the requested number of entries, because the accepted candidate identities have the same conditional law independently of their acceptance waiting times. Incomplete construction and its costs must still be included in the comparison.

The distinction is important when interpreting construction measurements. Comparing only successful rejection runs would omit the unsuccessful runs that consume resources without producing the requested repertoire.

A direct sampler may always return the requested number of entries when valid candidates are accessible to its construction procedure. Rejection under a finite proposal budget may return fewer. Equivalent completed outputs do not establish equivalent construction reliability.

[Appendix A, §A.4](appendix-a-mathematical-foundations.md#sec-a-4), gives the short probability argument underlying the independence between accepted identities and acceptance waiting times.

The E02 results in [§9.3](09-experiments.md#sec-9-3) verify the finite-budget construction predictions and compare independent rejection with explicit conditional sampling in the position-specific chunk language. The comparison retains incomplete outputs and separates preprocessing from sampling costs.

The matched-state identity of [§2.4](02-formal-problem.md#sec-2-4) specifies when equivalent repertoire distributions also imply equivalent downstream behavior.

### Constructing for coverage rather than sampling

D'haeseleer et al. (1996, §2.3, manuscript pp. 4–5) also develop a greedy construction that favors valid detector templates associated with previously uncovered strings.

This changes the construction objective. It seeks useful recognition coverage rather than reproducing the distribution of a rejection-generated repertoire.

Return to [Figure 2.1](02-formal-problem.md#f14). A repertoire containing one copy of each retained detector recognizes three distinct objects. Two copies of either one recognize only two distinct objects, even though both repertoires contain two entries.

If the requirement is to reproduce the output of independent conditional sampling, repeated detector identities must remain possible. If the requirement is instead to maximize distinct recognition coverage under a two-entry budget, retaining both identities is preferable in this exact example.

The choice depends on the required output contract. In larger languages, selecting detectors for coverage can require additional computation, and choosing them for operational target coverage may require information about target membership or encounter probabilities that is unavailable during education.

A coverage-oriented constructor must therefore state which population or objective it can actually evaluate. Sample-relative coverage must not be presented as verified true-target coverage.

Such a method is a relevant competitor when repertoire size or coverage is the requirement, but it is not a matched-distribution sampler. Its local greedy choices do not establish a globally minimum repertoire.

The reported coverage results and their assumptions are considered in [Chapter 5](05-coverage-learning.md). [§5.2](05-coverage-learning.md#sec-5-2) also distinguishes exhaustive recognition coverage from the allocation of recognition resources under restricted querying. Optimizing that allocation can require a target encounter law, loss function or operational feedback beyond the information needed to construct sample-valid detectors.

The general lesson is that expensive rejection can motivate a change of construction algorithm without requiring any change to the detector language or recognition architecture.

## 4.3 Do not generate a repertoire at all {#sec-4-3}

If the actual requirement is a classification decision rather than a collection of individually deployable detectors, even direct generation of valid detectors may be unnecessary.

For the complete sample-valid detector set $V_n$, define the exhaustive recognition predicate

$$
h_{V_n}(x)=
\mathbf{1}[\exists d\in V_n:\ m(d,x)=1].
$$

An implicit classifier can reproduce this predicate without storing every member of $V_n$.

The central change is in the requested output. Instead of asking the constructor to return a collection of detector identities, we ask it to produce a procedure that answers whether any valid detector would recognize a supplied object.

The existential condition in the equation means that finding one matching valid detector would be sufficient. An implementation need not actually construct that detector if it can establish the existence of such a match through another computation.

This resembles compiling a collection of matching rules into a lookup structure or automaton. The compiled procedure can answer the required recognition question without individually instantiating every rule represented by that procedure.

### Position-specific chunks

For r-chunk detectors, the exhaustive recognition predicate is simply

$$
h_{V_n}(x)=
\mathbf{1}[\exists i:\ g_i(x)\notin P_i].
$$

This is the direct constraint-violation predicate established in [§3.2](03-representation.md#sec-3-2).

In the canonical example, determining whether $110$ is recognized requires only checking whether either of its two window patterns is absent. The shared bitmap in [§3.5](03-representation.md#sec-3-5) supplies that information directly.

A system can consequently reproduce the complete complementary recognition predicate using only the observed-pattern representation. This is a particularly simple example of avoiding explicit detector generation.

An implementation can store the observed patterns in indexed sets or prefix trees and test for an absent pattern. It need not enumerate all absent patterns.

For example, independent prefix-tree checks of the $t$ windows take $O(tr)$ symbol-processing operations in the worst case.

Elberfeld and Textor (2011, §3, Theorem 3.1, pp. 537–538) improve upon independent window checks by combining prefix trees with failure links. Its automaton reuses information from overlapping windows instead of restarting each pattern comparison.

A prefix tree stores common initial portions of patterns together. Failure links allow a pattern-matching procedure to reuse a partially matched suffix when its current match cannot continue, instead of restarting every comparison independently.

For overlapping windows, this sharing provides a way to avoid repeatedly processing the same input symbols. The cited construction exploits that structure while preserving the exhaustive r-chunk recognition predicate.

### Full-length contiguous detectors

For full-length contiguous detectors, testing for any absent chunk is insufficient.

Define the extendable pattern sets

$$
B_i=\{g_i(d):d\in V_n\}.
$$

These are the window patterns that occur in at least one valid full-length detector.

Then

$$
h_{V_n}(x)=
\mathbf{1}[\exists i:\ g_i(x)\in B_i].
$$

This identity follows from the definition of contiguous matching: a matching valid detector exists precisely when at least one object window occurs at the same position in some valid detector.

In general,

$$
B_i\subseteq\{0,1\}^r\setminus P_i,
$$

and the inclusion can be strict.

The construction example in [§4.2](#sec-4-2) demonstrates why pruning nonextendable patterns is necessary. Substituting the complete absent-chunk classifier would change the recognition predicate.

In that example, the four valid full-length detectors are $010$, $011$, $110$ and $111$. Reading their windows gives the distinction between absence and extendability shown in [Table 4.4](#table-4-4).

###### Table 4.4 — Absent patterns and extendable detector patterns {#table-4-4}

| Window | All absent patterns | Patterns occurring in valid full-length detectors |
|---|---|---|
| 1 | 01, 10, 11 | 01, 11 |
| 2 | 10, 11 | 10, 11 |

The first-window pattern 10 is absent but not extendable. The target object $100$ would be recognized by the complete absent-chunk classifier, yet neither of its windows belongs to the corresponding extendable-pattern set. The exhaustive full-length classifier therefore does not recognize it.

This is precisely the structural limitation established in [§3.4](03-representation.md#sec-3-4). Compilation must preserve it rather than silently replace the required language with another one.

The extendable-pattern sets describe the information needed for exhaustive recognition. They can be computed from compatible detector paths without materializing every complete path. A pattern must have both a compatible valid prefix and a compatible valid suffix to occur in a complete valid detector.

Elberfeld and Textor (2011, §4, Theorem 4.1 and Lemma 4.2, pp. 538–540) construct a compressed representation of the valid full-length detector language. The construction uses prefix trees, left and right completion checks, and a directed acyclic graph.

Theorem 4.6 subsequently constructs a classifier using weighted failure links. It detects a sufficiently long aligned match to some valid detector without enumerating those detectors.

### Scope of the complexity results

For nonempty training samples, write $n$ for the number of observations and $|\Sigma|$ for alphabet size. The bounds in [Table 4.5](#table-4-5) summarize the relevant results of Elberfeld and Textor (2011). The paper uses the cardinality of the distinct training set in its bounds; using the observation count $n$ gives a possibly looser upper bound.

###### Table 4.5 — Training complexity of alternative constructions {#table-4-5}

| Construction | Output | Training time |
|---|---|---|
| Theorem 3.1 | Exhaustive r-chunk classifier | $O(n\ell r\lvert\Sigma\rvert)$ |
| Theorem 4.1 | Valid full-length detector language | $O(n\ell r\lvert\Sigma\rvert)$ |
| Theorem 4.6 | Exhaustive contiguous classifier | $O(n\ell r\lvert\Sigma\rvert)$ |
| Corollary 4.7 | Finite-automaton contiguous classifier | $O(n\ell r^2\lvert\Sigma\rvert)$ |

The classifiers in Theorems 3.1 and 4.6 classify an object of length $\ell$ in $O(\ell)$ time under the stated transition-access and arithmetic assumptions.

For Theorem 4.6, the linear-time classification bound assumes unit-cost addition of the integer transition outputs. Corollary 4.7 incorporates the partial-sum state into a finite automaton, avoiding that accumulation assumption at an additional training factor $r$.

Theorem 4.1 concerns membership in the detector language, not the exhaustive classification of objects. These are different predicates.

The difference can be expressed as two distinct computational interfaces. A detector-language membership procedure receives a candidate detector and answers whether that candidate satisfies all education constraints. An exhaustive object-recognition procedure receives an encountered object and answers whether some valid detector would match it.

Both procedures may receive strings of the same length, but the strings play different roles. In the first case the input belongs to detector space; in the second case it belongs to object space.

In the complete-exposure example of [§3.4](03-representation.md#sec-3-4), $100$ is neither a valid full-length detector nor a recognized target. By contrast, $010$ is a valid detector identity and is also recognized when interpreted as an encountered object. These outcomes follow from different predicates and should not be conflated.

The training bounds in [Table 4.5](#table-4-5) concern the construction of the specified representations or classifiers. They are not bounds on producing an arbitrarily large explicit repertoire, which would also require writing its entries.

Elberfeld and Textor (2011, Corollary 4.4, p. 540) also establish efficient counting of valid contiguous detectors through the compressed graph. Exact counts can be exponentially large in string length, so the arithmetic-operation bound should not be interpreted directly as a bit-complexity bound.

Empty training samples can be handled separately: every detector is sample-valid. An empty valid-detector set instead induces the constant-zero exhaustive recognition predicate.

These are established algorithmic results for particular symbolic string languages. They are not measured speedups, universal complexity bounds or evidence of target-detection accuracy.

### Match the required output

###### Figure 4.1 — Alternative construction routes {#f05}

![Three construction routes with different possible output contracts](/ComplementDetection/figures/F05-construction.svg)

*Conceptual comparison of rejection, explicit synthesis and implicit compilation. All can produce a deployed recognition policy, but the common endpoint does not imply identical decisions or operational states. Compare explicit construction routes at matched repertoire distributions, and exhaustive classifiers at matched recognition predicates and decision policies.*

[Figure 4.1](#f05) shows three ways of using the same education information. The upper route discovers surviving candidates by generating and testing them. The middle route uses available structure to construct valid candidates. The lower route constructs a representation of the required recognition decision without necessarily producing individual detector entries.

The routes converge on a deployed decision policy in [Figure 4.1](#f05) because each is a possible preparation mechanism. This does not mean that they necessarily produce the same intermediate state, recognition predicate or operational behavior.

The first two routes can be compared by requiring the same repertoire distribution. The third is especially relevant when the actual requirement is an exhaustive recognition predicate rather than an explicit collection of detectors.

Three different requirements must be distinguished:

- Producing an explicit repertoire with a specified sampling distribution.
- Producing a repertoire satisfying tolerance, coverage and resource requirements.
- Producing the decisions of the complete valid-detector classifier.

A finite sampled repertoire need not recognize every object recognized by the exhaustive classifier.

The exhaustive compilation results of Elberfeld and Textor (2011) therefore do not establish identical decisions to arbitrary finite sampled repertoires, nor do they establish identical operational costs.

Conversely, if only exhaustive decisions are required, insisting on an explicit repertoire can impose unnecessary construction and storage costs.

Where the deployment contract requires individually instantiated detectors, autonomous agents or restricted local observations, a centralized compiled classifier may not be a feasible substitute. That restriction must be independently justified rather than imposed to favor screening.

Compilation removes an implementation obstacle. It does not remove the information limitations or structural holes of the matching language.

The practical choice may also be a hybrid. A system could retain explicit recognizers where individual deployment is required, use indexed constraints where direct checks are sufficient, and compile more complex matching rules where symbolic structure permits it.

Such an arrangement is an engineering possibility, not an established comparative advantage. Its suitability depends on the actual deployment contract, the cost of preparing and maintaining its components, and the recognition decisions they provide.

[Appendix C](appendix-c-scientific-evidence.md), [§C.3.1](appendix-c-scientific-evidence.md#sec-c-3-1)–[§C.3.2](appendix-c-scientific-evidence.md#sec-c-3-2), examines the construction and compilation results in their original scientific context, including complexity assumptions, distinct output contracts and a source-caption inconsistency.

The alternatives we have examined exploit our ability to understand something about the recognition rules. This is good news for the engineer: we have several ways of obtaining useful recognition capabilities. But it also brings us to a particularly interesting question. What if we can generate recognizers and test their behavior, yet cannot readily determine how to design the ones we want? This is where the original idea of negative selection takes on renewed significance.

## 4.4 Opaque access: a rationale for selection {#sec-4-4}

The preceding construction algorithms exploit known symbolic relationships between candidates and education observations.

What happens when this structure is unavailable, but individual candidates can still be generated and tested?

### Access model

Suppose $D$ contains $N$ individually accessible candidate IDs. An unknown subset of exactly $k$ candidates is valid, where $1\leq k\leq N$.

A deterministic validity oracle reports whether a queried candidate is valid under a specified criterion.

The objective is to return a candidate whose validity has been established by a successful oracle query. Returning an untested candidate does not count as success, even if it happens to be valid. The query budget counts attempts to obtain this verified result.

The algorithm has no other informative access to the validity subset. Candidate IDs, previous failed queries and externally available information reveal no structure distinguishing the remaining untested candidates.

For the following average-case analysis, the hidden valid subset is uniformly distributed over the $k$-element subsets of $D$.

This is an idealized access model. It is not a claim that real detectors have independently random validity or that biological tolerance supplies such an oracle.

Think of the oracle as a black-box validation interface. A system can submit a candidate ID and receive a Boolean result, but cannot inspect the constraints that determine that result. It may know how to generate candidates without knowing how to deliberately generate valid ones.

The candidate pool belongs to detector space $D$, not object space $X$. The oracle answers a question about the validity of an individual recognizer; it supplies no information about the size, shape or usefulness of that recognizer's support.

The quantities $N$ and $k$ describe the pool for analysis. The search procedure need not know $k$. In the computational control of [§8.4](08-model-system.md#sec-8-4), it receives the candidate count but not the valid count or the identities of the valid candidates.

The uniform-subset assumption makes untested candidate identities exchangeable: exchanging their labels does not change the conditional probability law. After a failed test, we have learned something about the tested candidate and the remaining valid fraction, but have obtained no reason to prefer one particular untested identity over another.

### Success within a query budget

After $j$ distinct failed queries, the $k$ valid candidates are uniformly distributed among the $N-j$ untested candidates.

The conditional success probability of any new candidate is therefore

$$
\frac{k}{N-j}.
$$

Repeating a previously failed deterministic query cannot improve the probability of success.

For at most $b$ distinct queries, where $0\leq b\leq N$, the probability of failure is the probability that the queried candidates are all invalid:

$$
\Pr(\text{failure})=
\frac{\binom{N-k}{b}}{\binom{N}{b}}.
$$

Use the convention that the numerator is zero when $b>N-k$.

The notation $\binom{N}{b}$ counts the distinct subsets of size $b$ that can be chosen from $N$ candidates. A failed search must have selected its entire tested subset from the $N-k$ invalid candidates. The ratio therefore compares the number of all-invalid selections with the number of possible selections.

Equivalently, imagine revealing candidates one at a time without replacement. Each failure removes an invalid candidate while leaving the number of valid candidates unchanged. The next distinct test consequently has a greater chance of success, until either a valid candidate is found or no invalid candidates remain.

Thus the optimal average first-success probability is

$$
\Pr(\text{success})=
1-\frac{\binom{N-k}{b}}{\binom{N}{b}}.
$$

Adaptively choosing among untested candidates cannot improve this bound under the stated prior: following each failure, their conditional validity probabilities are identical.

Randomized enumeration without replacement attains the bound for every fixed valid subset of size $k$. It is therefore also optimal for worst-case success probability over such subsets.

The first valid candidate returned by random enumeration is uniform among the valid candidates, conditional on success.

These conclusions concern the discovery of one verified valid identity. They do not depend on the recognition behavior of that identity. [Appendix A, §A.5](appendix-a-mathematical-foundations.md#sec-a-5), develops the average-case and worst-case arguments and the corresponding expected query count in more detail.

### Expected first-success cost

In a uniformly random ordering of all candidates, let $Q$ be the position of the first valid candidate.

The probability that this position exceeds $b$ is equivalently

$$
\Pr(Q>b)=
\frac{\binom{N-b}{k}}{\binom{N}{k}}.
$$

Using the tail-sum identity for a positive integer-valued random variable,

$$
\mathbb E[Q]
=\sum_{b=0}^{N-k}\Pr(Q>b).
$$

The binomial summation identity gives

$$
\mathbb E[Q]
=\frac{\binom{N+1}{k+1}}{\binom{N}{k}}
=\frac{N+1}{k+1}.
$$

By comparison, independent uniform rejection with replacement has success probability $k/N$ per draw. Its expected first-success draw count is

$$
\mathbb E[Q]=\frac{N}{k}.
$$

Under a budget of $b$ independent draws, its success probability is

$$
1-\left(1-\frac{k}{N}\right)^b.
$$

### An exact finite comparison

For an illustrative model, let $N=6$, $k=2$ and $b=3$.

Imagine six candidate IDs, labeled A through F, of which two are valid. These labels carry no useful information about validity. Under the uniform-subset model, any pair of IDs could be the valid pair.

[Table 4.6](#table-4-6) tracks the remaining candidate pool along a path on which every distinct test so far has failed. The valid count is shown for explanation; the search procedure need not know it.

###### Table 4.6 — Remaining candidates during opaque search {#table-4-6}

| Distinct failures so far | Untested candidates | Valid candidates remaining | Probability that the next distinct test succeeds |
|---:|---:|---:|---:|
| 0 | 6 | 2 | $2/6=1/3$ |
| 1 | 5 | 2 | $2/5$ |
| 2 | 4 | 2 | $2/4=1/2$ |

This is a table of candidate identities and conditional probabilities, not a recognition map of the objects they might match.

The probability of failing all three distinct tests is $(4/6)(3/5)(2/4)=1/5$. In contrast, independent uniform rejection selects from all six IDs on every draw, including previously failed ones. Its per-draw success probability remains $1/3$.

Randomized enumeration succeeds with probability

$$
1-\frac{\binom{4}{3}}{\binom{6}{3}}
=\frac45.
$$

Independent rejection succeeds with probability

$$
1-\left(\frac23\right)^3
=\frac{19}{27}.
$$

The resulting comparison is given in [Table 4.7](#table-4-7).

###### Table 4.7 — Exact comparison of opaque search policies {#table-4-7}

| Search policy | Probability of success within three attempts | Expected attempts to first success without a budget |
|---|---:|---:|
| Randomized enumeration without replacement | $4/5=80\%$ | $7/3$ |
| Independent uniform rejection with replacement | $19/27\approx70.37\%$ | $3$ |

The expected counts in the final column describe searches allowed to continue until success, not the expected numbers of attempts in searches stopped after three draws. The finite-budget success probabilities describe a different property: the reliability of completing the search within the specified limit.

These quantities are not necessarily equivalent resource costs. Enumeration needs a mechanism for accessing distinct candidates, whereas independent rejection may repeat candidate IDs.

Caching previous deterministic validity results can reduce repeated oracle tests, at the cost of auxiliary storage and candidate-management operations.

If the assumption of at least one valid candidate is withdrawn, $k=0$ becomes possible. No method can then return a valid candidate. When the valid count is unknown, exhaustive testing can certify that the pool is empty of valid candidates in this opaque finite model, but an unsuccessful search that leaves candidates untested cannot generally provide that certificate.

[§8.4](08-model-system.md#sec-8-4) describes the corresponding computational control, including the distinction between verified success, certified exhaustion and unsuccessful budget termination.

### What the result establishes

Under completely opaque validity access, empirical testing is a justified search mechanism. Structured synthesis cannot exploit relationships that the access model excludes.

The result is a standard unstructured-search argument, not a property unique to complementary recognition. It establishes first-success query optimality under explicit assumptions, not the optimality of independent rejection or of a complete recognition system.

It does not establish useful detector supports, sufficient coverage, representative education, low physical testing costs or economical deployment.

If informative candidate features, symbolic constraints, correlated test outcomes or surrogate models become available, the exchangeability argument no longer applies. A structured search exploiting that information becomes a necessary comparator.

D'haeseleer et al. (1996, §2.2) identify the broad applicability of generate-and-test construction and the potential benefit of exploiting specific matching-rule structure.

## 4.5 When is screening the appropriate construction route? {#sec-4-5}

As summarized in [Table 4.8](#table-4-8), the construction choice depends on what the system can access and what it must produce.

###### Table 4.8 — Construction requirements and alternatives to rejection {#table-4-8}

| Requirement or access condition | Relevant alternative to rejection |
|---|---|
| Accessible symbolic validity constraints | Direct construction or counting |
| Specified finite repertoire distribution | Exact conditional sampling |
| Coverage under a repertoire budget | Coverage-oriented construction |
| Exhaustive classification decisions | Direct constraints or implicit compilation |
| Only opaque deterministic validity tests | Systematic or randomized search |

These are alternative mechanisms to assess, not universal rankings.

A useful way to choose among these routes is to begin with the required output. If the requirement is one verified valid candidate, the opaque-search result addresses that objective directly. If the requirement is a collection drawn from a specified distribution, conditional sampling becomes relevant. If the requirement is broad target recognition under a storage budget, the supports of the constructed detectors must also enter the analysis.

If only recognition decisions are required, an explicit detector repertoire may not be necessary at all. The direct and compiled alternatives of [§4.3](#sec-4-3), including hybrid arrangements, remain relevant.

These objectives are not interchangeable. A search policy that minimizes the number of queries needed to find the first valid candidate need not minimize the cost of constructing a useful collection of recognizers.

Rejection can remain economical when the accessible valid fraction is sufficiently large, proposals and tests are cheap, and the requested repertoire is small. More elaborate construction can incur unnecessary preparation costs.

Conversely, symbolic structure can make rejection unnecessary, and compilation can remove the need for explicit repertoire construction altogether.

The string examples and opaque-oracle model identify conditions under which screening deserves consideration. They do not establish a real recognition system in which useful candidate diversity, inexpensive screening, difficult deliberate synthesis and deployment requirements jointly make screening preferable to the strongest feasible alternatives.

Establishing such an advantage requires evidence about the particular application, rather than further analysis of the abstract construction mechanism alone.

The construction problem ends with a description of which recognizers have been obtained, how they were obtained and what resources that required. It does not yet tell us what those recognizers will accomplish during encounters.

[Chapter 5](05-coverage-learning.md) therefore returns from candidate space to object space. We will examine the supports of retained detectors, determine which targets they can recognize, and investigate how incomplete exposure and finite recognition resources affect that behavior. [Chapter 6](06-architecture-economics.md) then considers whether the complete construction and deployment arrangement is economical over its lifetime.

## What this means in practice {#practical-meaning}

Imagine that you need a collection of recognizers but do not know how to design them. If you can generate candidates and reliably test whether they behave acceptably, you already have the ingredients for a simple construction mechanism.

This can be a perfectly reasonable engineering approach. When candidates are cheap to produce and test, acceptable candidates are sufficiently common, and the required collection is modest, there may be little reason to build a sophisticated construction algorithm.

The approach becomes particularly interesting when candidate behavior is difficult to predict. In that situation, empirical testing may provide knowledge that is otherwise difficult to obtain. Selection can help us discover recognition capabilities rather than requiring us to specify their design in advance.

On the other hand, when we have access to useful structural information, we should take advantage of it. Direct construction, informed search, and combinations of deliberate design and screening may provide better routes to the desired recognizers.

Also ask whether individually instantiated recognizers are actually required. Sometimes a direct recognition procedure can provide the same answers.

The opportunity is to use selection where discovery is easier than design, while exploiting structure wherever it is available.


