---
title: "Education, synthesis, and search"
weight: 40
---

*When should we discover valid detectors through screening, and when should we construct them directly?*

## 4.1 Screening candidates

Negative education generates candidates and rejects those that match the known-class education data. Its distinctive construction mechanism is empirical elimination rather than deliberate construction of valid recognizers.

Screening may be attractive when candidates are inexpensive to generate and test but difficult to construct to specification. Whether this is true depends on the available information, representation and physical or computational access.

Survival establishes sample tolerance, not useful target recognition.

### Rejection sampling

Fix the education sample $S_n$, detector language $D$, sample-valid detector set $V_n$ and proposal distribution $P_D$.

Let

$$
p=\Pr_{d\sim P_D}(d\in V_n).
$$

Assume independent proposals from this fixed distribution, with repeated valid candidates retained.

For a requested repertoire of $M$ entries, let $Q$ be the number of candidate draws required to obtain those entries without a draw limit.

For $p>0$,

$$
\mathbb E[Q]=\frac{M}{p},
\qquad
\operatorname{Var}(Q)=\frac{M(1-p)}{p^2}.
$$

These identities follow because the waiting times between successive accepted candidates are independent geometric random variables with success probability $p$.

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

A construction procedure that frequently fails to complete is not equivalent to one that always produces the requested output, even if their completed repertoires have identical distributions.

### Draws are not computational costs

A proposal may require several matching tests against education observations. Early rejection can reduce this cost, while testing a surviving candidate may require inspecting the entire sample.

Repeated candidate IDs may permit caching. Indexed observations may permit validity checks without scanning all examples. Rejecting duplicate survivors changes the stopping-time distribution.

These mechanisms affect different cost components. Count candidate generation, validity tests, preprocessing, auxiliary storage and retained output separately.

D'haeseleer et al. (1996, §2.1, manuscript pp. 2–3) analyze the rejection burden for string detectors using matching-probability and independence approximations. Exponential growth with education-set size in such an approximation is not a universal complexity bound for negative education.

For a fixed finite detector language and uniform proposals, the exact conditional survival probability is

$$
p=\frac{|V_n|}{|D|}.
$$

The construction difficulty is governed by this accessible valid fraction and the cost of testing candidates, not by education sample size alone.

## 4.2 Construct the survivors instead

When candidate validity has accessible structure, an educator need not discover valid detectors by trial and error. It may be possible to construct them directly from the same education observations.

### Counting valid full-length detectors

Section 3.4 establishes that a binary full-length r-contiguous-bit detector is sample-valid precisely when all its aligned windows are absent from the corresponding observed projection sets $P_i$.

The overlapping windows impose compatibility constraints. Adjacent patterns must agree on their shared $r-1$ bits.

D'haeseleer et al. (1996, §2.2, manuscript pp. 3–4) exploit this structure through dynamic programming.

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

Consequently,

$$
|V_n|=\sum_{u\in\{0,1\}^r}C_1(u).
$$

The recurrence counts valid full-length detectors without enumerating all $2^\ell$ candidate strings.

### An exact example

Reuse the language counterexample from §3.4:

$$
\ell=3,\qquad r=2,\qquad S_n=\{000,001\}.
$$

The observed window sets are

$$
P_1=\{00\},\qquad P_2=\{00,01\}.
$$

The completion counts are:

| Pattern $u$ | $C_2(u)$ | $C_1(u)$ |
|---|---:|---:|
| 00 | 0 | 0 |
| 01 | 0 | 2 |
| 10 | 1 | 0 |
| 11 | 1 | 2 |

There are four valid full-length detectors:

$$
V_n=\{010,011,110,111\}.
$$

The pattern 10 is absent from the first observed window set but has no valid right completion. Absence alone therefore does not establish that a chunk can occur in a valid full-length detector.

This is the same language restriction established in §3.4, now expressed as a construction constraint.

### Sampling by rank

Order all valid detectors lexicographically and give each a distinct integer rank.

The completion counts identify how many valid detectors begin with each candidate initial pattern and how many continue through each subsequent bit branch.

A uniformly sampled rank can therefore be converted into a valid detector by selecting successive branches according to their completion counts. No invalid candidate needs to be generated.

The method requires preprocessing, but thereafter produces valid detectors directly.

The dense count table contains $t2^r$ entries. Given the observed projection sets, its recurrence requires $O(t2^r)$ arithmetic operations.

Constructing the projections requires reading the education observations and extracting their windows. With constant-cost encoded-window operations after initialization, the input processing cost is $O(n\ell)$.

After preparing cumulative counts for the initial patterns, unranking one detector requires $O(\ell)$ arithmetic, comparison and output operations.

Under this operation-counting model, constructing the table and producing $M$ detectors therefore requires

$$
O(n\ell+t2^r+M\ell)
$$

operations, excluding the bit-level cost of sampling and arithmetic.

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

For uniform proposals over a finite language $D$, this reduces to the uniform distribution over $V_n$. Uniform rank sampling from an exact valid-detector enumeration produces the same distribution.

For nonuniform proposals, uniform rank sampling is generally not equivalent. A matched constructive method must reproduce the proposal weights conditioned on validity.

With independent proposals, the same replacement policy and the same number of retained entries, the two methods produce identically distributed completed repertoires.

For a fixed draw budget, the equivalence remains true conditional on completing the requested number of entries, because the accepted candidate identities have the same conditional law independently of their acceptance waiting times. Incomplete construction and its costs must still be included in the comparison.

The E02 results in §9.3 verify the finite-budget construction predictions and compare independent rejection with explicit conditional sampling in the position-specific chunk language. The comparison retains incomplete outputs and separates preprocessing from sampling costs.

The matched-state identity of §2.4 specifies when equivalent repertoire distributions also imply equivalent downstream behavior.

### Constructing for coverage rather than sampling

D'haeseleer et al. (1996, §2.3, manuscript pp. 4–5) also develop a greedy construction that favors valid detector templates associated with previously uncovered strings.

This changes the construction objective. It seeks useful recognition coverage rather than reproducing the distribution of a rejection-generated repertoire.

Such a method is a relevant competitor when repertoire size or coverage is the requirement, but it is not a matched-distribution sampler. Its local greedy choices do not establish a globally minimum repertoire.

The reported coverage results and their assumptions are considered in Chapter 5. Section 5.2 also distinguishes exhaustive recognition coverage from the allocation of recognition resources under restricted querying. Optimizing that allocation can require a target encounter law, loss function or operational feedback beyond the information needed to construct sample-valid detectors.

The general lesson is that expensive rejection can motivate a change of construction algorithm without requiring any change to the detector language or recognition architecture.

## 4.3 Do not generate a repertoire at all

If the actual requirement is a classification decision rather than a collection of individually deployable detectors, even direct generation of valid detectors may be unnecessary.

For the complete sample-valid detector set $V_n$, define the exhaustive recognition predicate

$$
h_{V_n}(x)=
\mathbf{1}[\exists d\in V_n:\ m(d,x)=1].
$$

An implicit classifier can reproduce this predicate without storing every member of $V_n$.

### Position-specific chunks

For r-chunk detectors, the exhaustive recognition predicate is simply

$$
h_{V_n}(x)=
\mathbf{1}[\exists i:\ g_i(x)\notin P_i].
$$

This is the direct constraint-violation predicate established in §3.2.

An implementation can store the observed patterns in indexed sets or prefix trees and test for an absent pattern. It need not enumerate all absent patterns.

For example, independent prefix-tree checks of the $t$ windows take $O(tr)$ symbol-processing operations in the worst case.

Elberfeld and Textor (2011, §3, Theorem 3.1, pp. 537–538) improve upon independent window checks by combining prefix trees with failure links. Its automaton reuses information from overlapping windows instead of restarting each pattern comparison.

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

The construction example in §4.2 demonstrates why pruning nonextendable patterns is necessary. Substituting the complete absent-chunk classifier would change the recognition predicate.

Elberfeld and Textor (2011, §4, Theorem 4.1 and Lemma 4.2, pp. 538–540) construct a compressed representation of the valid full-length detector language. The construction uses prefix trees, left and right completion checks, and a directed acyclic graph.

Theorem 4.6 subsequently constructs a classifier using weighted failure links. It detects a sufficiently long aligned match to some valid detector without enumerating those detectors.

### Scope of the complexity results

For nonempty training samples, write $n$ for the number of observations and $|\Sigma|$ for alphabet size. The following bounds summarize the relevant results of Elberfeld and Textor (2011). The paper uses the cardinality of the distinct training set in its bounds; using the observation count $n$ gives a possibly looser upper bound.

| Construction | Output | Training time |
|---|---|---|
| Theorem 3.1 | Exhaustive r-chunk classifier | $O(n\ell r\lvert\Sigma\rvert)$ |
| Theorem 4.1 | Valid full-length detector language | $O(n\ell r\lvert\Sigma\rvert)$ |
| Theorem 4.6 | Exhaustive contiguous classifier | $O(n\ell r\lvert\Sigma\rvert)$ |
| Corollary 4.7 | Finite-automaton contiguous classifier | $O(n\ell r^2\lvert\Sigma\rvert)$ |

The classifiers in Theorems 3.1 and 4.6 classify an object of length $\ell$ in $O(\ell)$ time under the stated transition-access and arithmetic assumptions.

For Theorem 4.6, the linear-time classification bound assumes unit-cost addition of the integer transition outputs. Corollary 4.7 incorporates the partial-sum state into a finite automaton, avoiding that accumulation assumption at an additional training factor $r$.

Theorem 4.1 concerns membership in the detector language, not the exhaustive classification of objects. These are different predicates.

Elberfeld and Textor (2011, Corollary 4.4, p. 540) also establish efficient counting of valid contiguous detectors through the compressed graph. Exact counts can be exponentially large in string length, so the arithmetic-operation bound should not be interpreted directly as a bit-complexity bound.

Empty training samples can be handled separately: every detector is sample-valid. An empty valid-detector set instead induces the constant-zero exhaustive recognition predicate.

These are established algorithmic results for particular symbolic string languages. They are not measured speedups, universal complexity bounds or evidence of target-detection accuracy.

### Match the required output

![Three construction routes with different possible output contracts](/ComplementDetection/figures/F05-construction.svg)

*Figure F05. Conceptual comparison of rejection, explicit synthesis and implicit compilation. All can produce a deployed recognition policy, but the common endpoint does not imply identical decisions or operational states. Compare explicit construction routes at matched repertoire distributions, and exhaustive classifiers at matched recognition predicates and decision policies.*

Three different requirements must be distinguished:

- Producing an explicit repertoire with a specified sampling distribution.
- Producing a repertoire satisfying tolerance, coverage and resource requirements.
- Producing the decisions of the complete valid-detector classifier.

A finite sampled repertoire need not recognize every object recognized by the exhaustive classifier.

The exhaustive compilation results of Elberfeld and Textor (2011) therefore do not establish identical decisions to arbitrary finite sampled repertoires, nor do they establish identical operational costs.

Conversely, if only exhaustive decisions are required, insisting on an explicit repertoire can impose unnecessary construction and storage costs.

Where the deployment contract requires individually instantiated detectors, autonomous agents or restricted local observations, a centralized compiled classifier may not be a feasible substitute. That restriction must be independently justified rather than imposed to favor screening.

Compilation removes an implementation obstacle. It does not remove the information limitations or structural holes of the matching language.

Appendix C, §§C.3.1–C.3.2, examines the construction and compilation results in their original scientific context, including complexity assumptions, distinct output contracts and a source-caption inconsistency.

## 4.4 Opaque access: a rationale for selection

The preceding construction algorithms exploit known symbolic relationships between candidates and education observations.

What happens when this structure is unavailable, but individual candidates can still be generated and tested?

### Access model

Suppose $D$ contains $N$ individually accessible candidate IDs. An unknown subset of exactly $k$ candidates is valid, where $1\leq k\leq N$.

A deterministic validity oracle reports whether a queried candidate is valid under a specified criterion.

The objective is to return a candidate whose validity has been established by a successful oracle query. Returning an untested candidate does not count as success, even if it happens to be valid. The query budget counts attempts to obtain this verified result.

The algorithm has no other informative access to the validity subset. Candidate IDs, previous failed queries and externally available information reveal no structure distinguishing the remaining untested candidates.

For the following average-case analysis, the hidden valid subset is uniformly distributed over the $k$-element subsets of $D$.

This is an idealized access model. It is not a claim that real detectors have independently random validity or that biological tolerance supplies such an oracle.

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

Thus the optimal average first-success probability is

$$
\Pr(\text{success})=
1-\frac{\binom{N-k}{b}}{\binom{N}{b}}.
$$

Adaptively choosing among untested candidates cannot improve this bound under the stated prior: following each failure, their conditional validity probabilities are identical.

Randomized enumeration without replacement attains the bound for every fixed valid subset of size $k$. It is therefore also optimal for worst-case success probability over such subsets.

The first valid candidate returned by random enumeration is uniform among the valid candidates, conditional on success.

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

The expected first-success costs are $7/3$ distinct tests and three independent draws, respectively.

These quantities are not necessarily equivalent resource costs. Enumeration needs a mechanism for accessing distinct candidates, whereas independent rejection may repeat candidate IDs.

Caching previous deterministic validity results can reduce repeated oracle tests, at the cost of auxiliary storage and candidate-management operations.

If $k=0$, no method can return a valid candidate. Exhaustive testing can certify emptiness in this opaque finite model, but a smaller unsuccessful query budget generally cannot.

### What the result establishes

Under completely opaque validity access, empirical testing is a justified search mechanism. Structured synthesis cannot exploit relationships that the access model excludes.

The result is a standard unstructured-search argument, not a property unique to complementary recognition. It establishes first-success query optimality under explicit assumptions, not the optimality of independent rejection or of a complete recognition system.

It does not establish useful detector supports, sufficient coverage, representative education, low physical testing costs or economical deployment.

If informative candidate features, symbolic constraints, correlated test outcomes or surrogate models become available, the exchangeability argument no longer applies. A structured search exploiting that information becomes a necessary comparator.

D'haeseleer et al. (1996, §2.2) identify the broad applicability of generate-and-test construction and the potential benefit of exploiting specific matching-rule structure.

## 4.5 When is screening the appropriate construction route?

The construction choice depends on what the system can access and what it must produce.

| Requirement or access condition | Relevant alternative to rejection |
|---|---|
| Accessible symbolic validity constraints | Direct construction or counting |
| Specified finite repertoire distribution | Exact conditional sampling |
| Coverage under a repertoire budget | Coverage-oriented construction |
| Exhaustive classification decisions | Direct constraints or implicit compilation |
| Only opaque deterministic validity tests | Systematic or randomized search |

These are alternative mechanisms to assess, not universal rankings.

Rejection can remain economical when the accessible valid fraction is sufficiently large, proposals and tests are cheap, and the requested repertoire is small. More elaborate construction can incur unnecessary preparation costs.

Conversely, symbolic structure can make rejection unnecessary, and compilation can remove the need for explicit repertoire construction altogether.

The string examples and opaque-oracle model identify conditions under which screening deserves consideration. They do not establish a real recognition system in which useful candidate diversity, inexpensive screening, difficult deliberate synthesis and deployment requirements jointly make screening preferable to the strongest feasible alternatives.

Establishing such an advantage requires evidence about the particular application, rather than further analysis of the abstract construction mechanism alone.

Chapter 5 examines whether the resulting valid detectors provide useful coverage. Chapter 6 considers whether the complete construction and deployment arrangement is economical over its lifetime.

