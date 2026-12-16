---
title: "Chapter 3: Positive and complementary representations"
weight: 30
---

*When is representing the complement of a known class simpler than representing the class itself?*

Sometimes describing what lies outside a known class really is simpler than describing the class itself. We can identify conditions under which this happens and even predict when one representation becomes smaller than the other. Whether this advantage translates into a better recognition system depends on the language, implementation, and intended use.

## 3.1 Description depends on the language {#sec-3-1}

Suppose a service must decide whether an input belongs to a known class. It could store a list of permitted inputs and reject everything else, or store a list of excluded inputs and accept everything else. If both lists describe the complete partition of the same universe, either representation can implement exactly the same decisions.

Which list is preferable depends partly on what must be stored. In a finite universe of one hundred objects containing ninety-five known objects and five targets, an explicit target list requires only five entries, whereas an explicit known-class list requires ninety-five.

This is the simplest possible representation advantage. It arises because we have required the system to enumerate individual objects. It is not an advantage inherent in logical negation.

[Figure 3.1](#f03) illustrates the two explicit enumerations.

###### Figure 3.1 — Known-class and complementary enumeration {#f03}

![Two views of the same one-hundred-object universe, highlighting ninety-five known-class entries on the left and five target entries on the right](/ComplementDetection/figures/F03-enumeration.svg)

*Exact illustrative enumeration of the same finite partition. Squares identify known objects and diamonds identify targets. Highlighted marks identify entries stored by the corresponding explicit list; pale marks remain part of the object universe. The counts are not estimates of implementation memory.*

The two panels of [Figure 3.1](#f03) represent the same recognition problem. Only the stored side of the partition changes. Neither panel requires the system to discover additional facts about the objects, provided the complete partition is already known.

Given a Boolean membership predicate for either class, negating its output produces a membership predicate for the other class. This requires no additional information about the partition.

However, negating the output of an existing predicate is not the same operation as constructing an explicit representation of its complement in a restricted language.

A representation language specifies what kinds of descriptions a system is allowed to use. Explicit lists, Boolean formulas, decision diagrams and collections of local constraints are different languages. A description that is short in one language may require many entries or operations in another.

For a software engineer, this is the distinction between reversing the result of a function and producing a new data structure that explicitly represents every input for which the reversed result is true. The first operation may be trivial even when the second is expensive.

Darwiche and Marquis (2002, §§3–5) distinguish the succinctness of a representation language from the queries and transformations that it supports efficiently. Succinctness concerns the existence of compact equivalent representations, not necessarily the cost of constructing them.

For example, an ordered binary decision diagram can represent its logical complement by exchanging its accepting and rejecting terminal values. Its decision structure need not grow.

By contrast, a disjunction of conjunctions of literals need not have a comparably compact complement in the same form. Darwiche and Marquis (2002, Appendix A of their article, p. 247) give a family demonstrating the corresponding exponential separation between conjunctive and disjunctive normal forms.

These examples distinguish three questions:

- Can an existing membership decision simply be inverted?
- Can the complementary class be represented compactly in the required language?
- Can the required representation be constructed, queried, and maintained economically?

A representation advantage requires a constraint that makes the distinction operationally relevant. Logical complementation alone supplies no computational advantage.

[Appendix C, §C.5.1](appendix-c-scientific-evidence.md#sec-c-5-1), examines these distinctions in the broader theory of representation languages, including the separation between representation size, efficient queries and efficient transformations.

## 3.2 Position-specific detectors {#sec-3-2}

The enumeration example assumes that complete objects must be stored individually. A recognition language can instead describe groups of objects that share particular features.

Return to the recognition map in [Figure 2.1](02-formal-problem.md#f14). A three-bit object has two overlapping windows of length two. The detector examining the first window cannot see the final bit, and the detector examining the second window cannot see the initial bit.

This restriction is consequential. It allows one detector to recognize several complete objects, potentially reducing the number of stored descriptions. It also prevents that detector from distinguishing objects with the same local pattern.

The position of a pattern is part of its identity. A detector for 10 in the first window is not interchangeable with a detector for 10 in the second window.

Consider the binary object universe $X=\{0,1\}^{\ell}$. For a window of length $r$, with $1\leq r\leq\ell$, let $g_i$ extract the substring at position $i$ and let $t=\ell-r+1$ be the number of windows.

Define the observed projection set

$$
P_i=g_i(S_n).
$$

An r-chunk detector is a pair $(i,u)$ that matches precisely when $g_i(x)=u$. Its support is the cylinder of objects having pattern $u$ at position $i$.

The complete detector language is

$$
D=\{(i,u):1\leq i\leq t,\ u\in\{0,1\}^r\}.
$$

Define the observed and absent chunk sets as

$$
W_P=\{(i,u)\in D:u\in P_i\},
$$

$$
W_N=D\setminus W_P.
$$

The absent set is exactly the sample-valid detector set $V_n$ for this language.

The observed sets can be constructed by scanning the education observations and recording their patterns separately at each position. The absent sets contain the remaining possible position-specific patterns.

This is a partition of detector space, not a partition of object space. An absent chunk is a candidate recognizer that matches none of the observed known objects. Its support may nevertheless contain several unseen objects, some of which could belong to the true known class.

In [Figure 2.1](02-formal-problem.md#f14), Panel D shows this detector-space partition. The six rejected candidates correspond to observed patterns, and the two retained candidates correspond to absent patterns. Panels A–C show what those retained candidates recognize in object space.

The same education observations therefore provide both an explicit description of the observed patterns and an explicit description of the sample-valid chunks. Neither description supplies the missing true labels.

A direct constraint model accepts an object as modeled known class if all its window patterns have been observed. A complete complementary repertoire flags an object if any of its windows matches an absent chunk.

Under the binary decision convention of [Chapter 2](02-formal-problem.md),

$$
\begin{aligned}
\widehat y_P(x)
&=1-\mathbf{1}[\forall i,\ g_i(x)\in P_i]\\
&=\mathbf{1}[\exists i,\ g_i(x)\notin P_i]\\
&=\widehat y_N(x).
\end{aligned}
$$

Both methods induce exactly the same modeled known region, the crossover closure

$$
CC_r(S_n)=\bigcap_{i=1}^{t}g_i^{-1}(P_i).
$$

The equivalence is an application of De Morgan's law. Saying that an object fails at least one required constraint is the same as saying that it does not satisfy all the constraints. The positive model checks the permitted patterns; the negative model looks for witnesses that a permitted-pattern constraint has been violated.

Crossover closure is the collection of complete objects that pass every observed-pattern constraint. Here $g_i^{-1}(P_i)$ denotes the inverse image of the observed-pattern set: all complete objects whose window at position $i$ belongs to $P_i$. This notation does not require $g_i$ to have an inverse function. The intersection retains an object only if it satisfies every window's constraint.

The word closure is useful because the construction can admit combinations that were never present in the original education observations. Each individual pattern may be familiar even when their combination forms an unfamiliar complete object.

This establishes the observed/absent r-chunk identity in Esponda et al. (2004, §IV-D, Theorem 4.2).

More generally, let $C$ be a proposed known region. If $C$ can be expressed as a conjunction of position-specific allowed-pattern constraints, then

$$
CC_r(C)=C.
$$

To see this, every member of $C$ satisfies its own projections, so $C\subseteq CC_r(C)$. Conversely, each projection of $C$ is contained in the corresponding allowed-pattern set. An object satisfying all those projections therefore satisfies the original constraints.

Conversely, if $CC_r(C)=C$, constructing the observed and absent chunk sets from $C$ yields an exact classifier for $C$.

Thus the representable known regions under positive conjunctive and negative disjunctive r-chunk recognition are exactly the regions closed under crossover closure. This independently establishes the characterization in Esponda et al. (2004, Theorem 4.3).

The equality concerns the modeled region, not necessarily the true known class $S$. Both classifiers can miss target objects within the closure and flag unseen known-class objects outside it.

### An exact finite example

Let $\ell=3$, $r=2$, and

$$
S_n=\{000,011,101\}.
$$

The two window positions give the complete representations in [Table 3.1](#table-3-1).

###### Table 3.1 — Observed and absent patterns in the finite example {#table-3-1}

| Window | Observed patterns | Absent patterns |
|---|---|---|
| 1 | 00, 01, 10 | 11 |
| 2 | 00, 01, 11 | 10 |

The direct representation contains six position-specific entries, whereas the complementary representation contains two.

Enumerating all eight objects gives

$$
CC_2(S_n)=\{000,001,011,100,101\}.
$$

The complementary repertoire flags exactly $\{010,110,111\}$.

If the true known class is exactly $S=S_n$, both classifiers have zero false positives and recognize three of the five target objects. Under uniform target encounters, their true-positive rate is $3/5$.

The remaining targets, $001$ and $100$, are structural holes of this detector language. Their individual windows have all been observed, although the complete objects have not.

Consider $001$. Its first window, 00, is observed in $000$. Its second window, 01, is observed in $101$. Neither local observation can therefore provide a sample-tolerant target witness. The object passes the direct constraints and matches neither absent-chunk detector.

Panel B of [Figure 2.1](02-formal-problem.md#f14) makes this distinction visible. The five target diamonds include three objects carrying support tags and two carrying none. Because the example assumes complete exposure, those two untagged targets cannot be recognized by any truly tolerant detector in the language. Generating additional copies of the existing detectors cannot change that fact.

Panel C of [Figure 2.1](02-formal-problem.md#f14) demonstrates a separate limitation. If $010$ is actually an unseen known object, the two explicit lists and their recognition predicates remain unchanged, but one retained detector is no longer truly tolerant. This is an incomplete-exposure variant, not a change to the complete-exposure control used here.

The smaller complementary representation does not improve discrimination. It implements the same modeled boundary with fewer explicit entries. The economy is in the description, not in additional knowledge about the objects or improved recognition coverage.

## 3.3 The detector-count crossover {#sec-3-3}

The complete explicit observed and absent chunk lists have counts

$$
N_P=\sum_{i=1}^{t}|P_i|,
$$

$$
N_N=t2^r-N_P.
$$

Consequently,

$$
N_N<N_P
\quad\Longleftrightarrow\quad
N_P>t2^{r-1}.
$$

The complementary list is smaller exactly when more than half of all possible position-specific chunks have been observed. This is a deterministic identity for any education sample.

At each window position there are $2^r$ possible binary patterns. Every position-specific pattern contributes exactly one entry to either the observed list or the absent list, never both.

The count comparison is therefore a fixed-capacity accounting problem. Each newly observed distinct chunk transfers one entry from the absent list to the observed list. Repeated observations of an already recorded chunk do not transfer another entry.

In the running example, the complete language contains eight entries. Six have been observed, leaving only two absent. The crossover condition is satisfied because six exceeds half of eight.

This result compares complete explicit lists for a particular education sample. To predict when the crossover might occur during education, we must additionally specify how the observations are obtained.

### Uniform independent exposure

Suppose the $n$ education observations are independent uniform draws from the full binary string universe. Repeated observations are allowed.

A particular chunk at a particular position has probability $2^{-r}$ of occurring in one draw. Its probability of remaining absent after $n$ draws is

$$
(1-2^{-r})^n.
$$

Summing the absence indicators gives

$$
\mathbb E[N_N]=t2^r(1-2^{-r})^n,
$$

$$
\mathbb E[N_P]
=t2^r[1-(1-2^{-r})^n].
$$

Imagine maintaining one flag for each possible position-specific pattern, initially marking every pattern as absent. A flag remains absent only if every education draw fails to produce that pattern at its position.

The factor $(1-2^{-r})^n$ is the probability of that event for one flag. Multiplying by the number of possible flags gives the expected number still absent. This calculation averages over possible education samples; it does not assert that every sample of length $n$ produces the expected count.

The corresponding observed count follows by subtraction because every pattern must belong to exactly one of the two lists.

The expected counts are equal at the real-valued crossover

$$
n^*=\frac{\ln(1/2)}{\ln(1-2^{-r})}.
$$

For large $r$,

$$
n^*\sim(\ln 2)2^r.
$$

For $r=3$, $n^*\approx5.19$. The first integer sample size with a strictly smaller expected absent list is therefore six draws.

This is the count relationship reported in Esponda et al. (2004, §V-A, Eqs. 1–3). The paper uses independent sampling with replacement to approximate sampling distinct strings from a large universe. Under the independent-draw assumption used here, the expectation is exact.

Sampling distinct strings without replacement gives a different probability because previously selected objects cannot be selected again. The corresponding exact finite-population formula and its derivation are given in [Appendix A, §A.1](appendix-a-mathematical-foundations.md#sec-a-1). The independent-draw crossover above must not be treated as an exact crossover for that alternative sampling process.

Window overlap introduces dependence between chunk occurrences, but linearity of expectation does not require independence between windows. Dependencies matter for the variance and joint distribution of the counts.

[Figure 3.2](#f04) shows the expected entry counts under the stated assumptions.

###### Figure 3.2 — Expected representation-count crossover {#f04}

![Expected positive and negative list counts as a function of sample size](/ComplementDetection/figures/F04-crossover.svg)

*Analytical prediction for $r=3$, normalized per window. Independent uniform full-string draws with replacement. The curves interpolate between integer sample sizes; no experimental measurements are shown.*

Read [Figure 3.2](#f04) as two views of the same eight available patterns at one window position. The solid curve counts patterns expected to have been observed, and the dashed curve counts patterns expected to remain absent. Their values always sum to eight.

The intersection occurs at four entries in each representation. To the right of the intersection, the expected absent list is smaller. Since actual education consists of whole observations, the first applicable integer sample size is six, not 5.19.

[Figure 3.2](#f04) predicts entry counts. It says nothing directly about how many target objects will be recognized, the cost of generating detectors or the resources needed to query the resulting representation.

Uniform exposure over the full universe is a count-verification setting. Under the known-class sampling assumptions of [Chapter 2](02-formal-problem.md), it implies $S=X$ and hence an empty target class. It must not be interpreted as a target-detection accuracy experiment.

### Nonuniform exposure

Now suppose education observations are independent draws from an arbitrary fixed education distribution $P_E$.

Define the chunk marginal probability

$$
p_{i,u}=\Pr_{x\sim P_E}(g_i(x)=u).
$$

The expected absent and observed counts become

$$
\mathbb E[N_N]
=\sum_{i=1}^{t}\sum_{u\in\{0,1\}^r}
(1-p_{i,u})^n,
$$

$$
\mathbb E[N_P]=t2^r-\mathbb E[N_N].
$$

The expected complementary list is smaller precisely when the first expression is less than $t2^{r-1}$.

This derivation requires independent draws of complete objects, but does not require independent bits or independent windows.

Uniform exposure makes every pattern equally likely to be observed at its position. Real education data need not behave this way. Some patterns may appear repeatedly, while others remain difficult or impossible to encounter.

Repeated appearances of common patterns do not increase the observed-list count after their first appearance. The rarer patterns can therefore determine how quickly the complete absent list becomes smaller.

Can a nonuniform exposure distribution nevertheless produce a smaller expected absent list than uniform exposure? The following convexity argument gives an exact answer.

For integer $n\geq2$, the function $(1-p)^n$ is convex in $p$ on $[0,1]$. Since the marginal probabilities at each window sum to one, Jensen's inequality gives

$$
\sum_u(1-p_{i,u})^n
\geq 2^r(1-2^{-r})^n.
$$

Equality holds when the window marginal is uniform.

Jensen's inequality compares the average value of a convex function with the value of that function at the average input. Here the inputs are the probabilities of the possible patterns at one window position. Their average must be $2^{-r}$ because their sum is one.

The inequality says that making those probabilities unequal cannot reduce the expected number of absent patterns. Frequent appearances of already observed patterns do not compensate for the patterns that remain unobserved.

This argument concerns the marginal distribution at each window. It does not require the bits within a string, or the overlapping windows of that string, to be independent. [Appendix A, §A.2](appendix-a-mathematical-foundations.md#sec-a-2), gives the supporting convexity calculation.

Uniform chunk marginals therefore minimize the expected absent-list size at a given sample size. Nonuniformity cannot make the expected count advantage occur earlier than the uniform benchmark for the same $r$ and $t$.

For an illustrative full-support distribution, let bits be independent with probability $0.9$ of being one, and take $r=2$. The probabilities of the four window patterns are $0.01$, $0.09$, $0.09$, and $0.81$.

The expected absent count per window is

$$
0.99^n+2(0.91)^n+0.19^n.
$$

At six draws this is approximately $2.077$, and at seven draws it is approximately $1.966$.

The complementary list first becomes smaller in expectation at seven draws, compared with three draws under uniform two-bit marginals.

In this example, the pattern 11 is very common, while 00 has probability only $0.01$ at each position. Most education observations contribute patterns that are already familiar. The expected absent count consequently falls more slowly than it does under uniform exposure.

The relevant engineering distinction is between acquiring more observations and acquiring more distinct information about the recognition language. A larger education sample does not necessarily contain a proportionally larger collection of useful patterns.

If some patterns have zero education probability, those patterns remain absent regardless of the number of independent draws. A count crossover may never occur.

These results explain why the size of the education sample alone is insufficient to predict the relative size of the representations.

## 3.4 Full-length contiguous matching is a different language {#sec-3-4}

So far, each detector has specified one pattern at one position. This allows the system to select and retain absent chunks independently.

Another possibility is to represent each detector as a complete string and allow it to recognize an object whenever any sufficiently long aligned substring agrees. Although both languages use the same window observations, they do not offer the same freedom to construct recognizers.

The difference is particularly important for negative education. A candidate full-length detector must survive every window constraint simultaneously.

A full-length r-contiguous-bit detector, abbreviated rcb, is an element $d\in\{0,1\}^{\ell}$. It matches an object when at least one aligned window agrees:

$$
m(d,x)=\mathbf{1}
[\exists i,\ g_i(d)=g_i(x)].
$$

Each full-length detector is equivalent, for this matching predicate, to a collection of its position-specific chunks. This is the expansion established in Esponda et al. (2004, §IV-C, Lemma 3.1 and Theorem 3.1).

However, a full-length detector couples its chunks through their overlapping positions. An arbitrary collection of absent chunks need not correspond to a collection of sample-valid full-length detectors.

A full-length detector is sample-valid precisely when

$$
\forall i,\quad g_i(d)\notin P_i.
$$

An absent chunk can therefore exist without any valid full-length detector containing it.

For example, in a three-bit detector, a first-window pattern of 10 can be followed only by the second-window pattern 00 or 01. The shared middle bit must be zero. Combining 10 with a second-window pattern of 11 would require that middle bit to be both zero and one.

An independent chunk repertoire does not impose this consistency requirement between its entries. A full-length detector does.

In the canonical example of [§3.2](#sec-3-2), the two absent chunks happen to be compatible: the pattern 11 at the first position and 10 at the second position form the full-length detector $110$. In this particular case, a single valid full-length detector supplies the same recognition union as the two independent absent chunks.

That agreement is a property of this sample and language configuration, not a general equivalence. The following two counterexamples identify precisely where the more general equivalence fails.

### Detector-complement duality

Esponda et al. (2004, §IV-B) distinguish positive and negative interpretations of window matches, and conjunctive and disjunctive aggregation.

In this subsection, $D$ denotes the complete detector language for the scheme being considered: either the position-specific chunk language defined in [§3.2](#sec-3-2) or the full-length detector language $D=\{0,1\}^{\ell}$. Although full-length detectors share the object encoding, their role remains distinct from that of objects.

For a detector set $B\subseteq D$, let $M_i(B,x)$ be the proposition that some detector in $B$ matches object $x$ at window $i$.

Using the paper's convention that each scheme describes the accepted known region, [Table 3.2](#table-3-2) compares the four schemes:

###### Table 3.2 — Positive and negative detector matching schemes {#table-3-2}

| Scheme | Condition for accepting $x$ as known |
|---|---|
| Positive conjunctive (PC) | Every window has a match |
| Negative disjunctive (ND) | No window has a match |
| Positive disjunctive (PD) | Some window has a match |
| Negative conjunctive (NC) | Not every window has a match |

[Table 3.2](#table-3-2) separates two choices. The first is whether a match supplies evidence for known membership or against it. The second is whether matches are combined across windows using logical AND or logical OR.

The resulting accepted regions can be complemented in object space by reversing the final Boolean decision. Complementing a collection of detector identities in detector space is a different operation.

Object-set complementation gives the identities $ND(B)=X\setminus PD(B)$ and $NC(B)=X\setminus PC(B)$.

For position-specific r-chunks, exactly one detector in the complete language matches a specified object at a specified window. Thus complementing the detector set reverses each window membership test, and

$$
ND(B)=PC(D\setminus B),
$$

$$
NC(B)=PD(D\setminus B).
$$

These detector-set complement identities need not hold for full-length rcb detectors, because multiple different full-length detectors can match the same window.

For r-chunks, membership in a detector set acts like a Boolean lookup at each position. The lookup concerns exactly one candidate identity. Moving that identity to the complementary detector set reverses the lookup result.

For full-length detectors, the same window can be matched by several different detector identities. Removing one identity from a set does not necessarily remove that window match, because another detector may provide it. The following example isolates this distinction.

Consider $\ell=3$, $r=2$, and the full-length detector set $B=\{000\}$.

The object $000$ is rejected by $ND(B)$ because it matches the detector. Nevertheless, it is accepted by $PC(D\setminus B)$: detector $001$ matches its first window and detector $100$ matches its second window.

Therefore the full-length extension of detector-set complement duality in Esponda et al. (2004, Theorem 4.1) fails under the stated definitions.

The problem is not a failure of Boolean complementation. The final object-membership decision can still be inverted. What fails is the assumption that complementing a collection of full-length detector identities must reverse the existence of a match at every window.

### Recognizable regions also differ

The difference extends beyond complementing a particular detector set.

Positive conjunctive full-length recognition using the observed strings themselves accepts exactly $CC_r(S_n)$, because each window is accepted when some observed string has that pattern at that position.

More generally, every region representable by positive conjunctive r-chunk constraints can also be represented by positive conjunctive full-length detectors. For a crossover-closed region $C$, take the full-length detector set to be $C$ itself. This establishes representability, not economical construction or storage.

Negative disjunctive full-length recognition does not have this expressive power.

The preceding counterexample establishes that complementing a particular detector set can fail to preserve the intended representation relationship. A stronger question is whether another full-length negative detector set could nevertheless implement the required known region exactly.

To show that an entire language is insufficient, rather than merely that one detector-set transformation fails, we need an object that should be recognized as a target but cannot be matched by any truly tolerant detector in that language.

Let $\ell=3$, $r=2$, and let the true known class and complete education sample be

$$
S=S_n=\{000,001\}.
$$

This set is closed under crossover closure. Positive conjunctive recognition accepts exactly these two strings.

Consider the target object $100$. Any full-length detector matching it must begin with 10 or end with 00. The only possibilities are $100$, $101$, and $000$.

Every one matches a known-class object:

- $100$ matches $000$ at the second window.
- $101$ matches $001$ at the second window.
- $000$ matches itself.

Thus no sample-valid full-length detector recognizes $100$, even though its first window, 10, is absent from the education sample.

This example uses a different education sample from the canonical recognition map. Here the absence of the first-window pattern 10 provides a perfectly sound target witness when that pattern can be represented as an independent chunk.

A full-length detector beginning with 10 must end with either 00 or 01. Both possibilities violate the second-window tolerance constraint. A detector matching $100$ through its second window likewise violates tolerance.

The difficulty is therefore not a shortage of proposals. The required recognizer does not exist in the specified full-length language. Even an exhaustive search over all candidate detectors cannot solve this representation problem.

The same compatibility obstruction will become a zero completion count in the constructive algorithm of [§4.2](04-construction.md#sec-4-2).

Consequently, negative disjunctive full-length recognition cannot represent this known region exactly.

This finite counterexample also contradicts the full-length language-class equivalence inferred after Theorem 4.1 of Esponda et al. (2004). The positive conjunctive full-length restriction claimed at the end of §IV-C and beginning of p. 366 does not follow and is contradicted by the construction above.

The r-chunk equivalence of Theorems 4.2–4.3 remains valid.

[Chapter 4](04-construction.md) examines construction and compilation of the full-length detector language. These methods must preserve its actual matching semantics, not substitute the more expressive absent-chunk classifier.

[Appendix C, §C.2.1](appendix-c-scientific-evidence.md#sec-c-2-1), relates these counterexamples to the original theorem statements and distinguishes the valid r-chunk characterization from the unsupported full-length extension.

## 3.5 Representation count is not implementation cost {#sec-3-5}

The explicit count comparison assumes that each position-specific pattern is represented separately.

If all entries have identical storage costs, then fewer entries imply less entry storage. This is a conditional advantage of the smaller explicit representation.

But actual implementations need not store patterns as individual records.

For example, an observed-chunk bitmap can allocate one bit for each possible pattern at each window. Its pattern table occupies $t2^r$ bits, excluding shared indexing and implementation overhead.

For a fully observed object, either recognition scheme can use the same table, inspect the same window bits, and stop at the first absent pattern. The direct constraint violation and the complementary match produce identical evidence.

The two implementations can therefore share the same representation and query mechanism. A smaller absent list does not imply an advantage over this comparator.

The running example makes this particularly easy to see. Assign one bit to each possible pattern at each of the two positions. A bit value of one indicates an observed pattern. [Table 3.3](#table-3-3) shows the resulting bitmap.

###### Table 3.3 — Shared bitmap representation of observed patterns {#table-3-3}

| Window | 00 | 01 | 10 | 11 |
|---|---:|---:|---:|---:|
| 1 | 1 | 1 | 1 | 0 |
| 2 | 1 | 1 | 0 | 1 |

The object $110$ selects the 11 entry in the first row and the 10 entry in the second row. Both entries contain zero. A direct constraint implementation interprets either zero as a violated requirement; a complementary implementation interprets it as a detector match.

The object $001$ instead selects entries containing one in both rows. Neither implementation recognizes it as a target, illustrating that changing storage format has not changed the structural hole.

The logical pattern table requires eight bits in this example, regardless of which interpretation is used. An actual implementation may allocate more space for indexing, alignment, containers or other state. The reference implementation in [Chapter 8](08-model-system.md) and [Chapter 9](09-experiments.md) uses a byte table rather than an ideally packed bit vector.

The useful comparison is therefore not simply six positive records versus two negative records. It is a comparison among feasible implementations of the same required recognition predicate.

The E01 results in [§9.2](09-experiments.md#sec-9-2) reproduce the exposure-dependent count relationship and illustrate this distinction using matched observed and absent indexes and a shared byte table.

Alternatively, when bitmaps are too large or explicit detector instances are required, sparse lists, sorted indexes, hash tables, or other compiled structures may be preferable. Their complete storage and operational costs must be compared.

Esponda et al. (2004, §V-A1–2, Eqs. 4–5) also describe reductions in explicit detector counts that exploit dependencies between overlapping windows. The corresponding positive representation may require additional information to distinguish implicit matches. The paper explicitly excludes this information from its reduced positive detector-count plot.

The complete-list crossover should therefore not be treated as a crossover in minimum representation size, let alone minimum lifecycle cost.

Esponda et al. (2004, §VII-E) further discuss detector generation, storage, and indexed lookup. These implementation choices matter independently of whether the model is described positively or negatively.

The established conclusion is narrow but useful: under a fixed position-specific chunk language and identical exhaustive decisions, the preferred polarity of an explicit list can depend on the structure and extent of education exposure.

Whether this count advantage survives stronger implementations, required deployment constraints, construction expenses, and maintenance is a separate question addressed in [Chapter 4](04-construction.md) and [Chapter 6](06-architecture-economics.md).

The representation analysis leaves one particularly interesting tension. Education can make a complementary list smaller by eliminating more candidate patterns. But if those remaining patterns are to be discovered by random generation and testing, eliminating more candidates can also make survivors harder to obtain.

[Chapter 4](04-construction.md) examines this construction problem. [§7.4](07-conditions.md#sec-7-4) later brings the representation and construction results together using the same three-bit example.

## What this means in practice {#practical-meaning}

Complementary representation offers a genuine engineering opportunity. If acceptable behavior occupies much of the space described by a recognition language, it may be more economical to record the remaining possibilities.

For someone designing a recognition system, this suggests trying both ways of representing the problem. What would you need to store if you described the known patterns? What would you need to store if you described the patterns that were absent?

The smaller representation may be attractive when recognition information must be stored in limited memory, communicated to other components, or installed as individual recognizers.

But remember that an explicit list is not the only way to implement recognition. A shared table, an index, or a compiled rule may provide the same behavior more economically. Also, different recognition languages may distinguish different objects even when they appear superficially similar.

The important discovery is not that the complement is always simpler. It is that choosing which side of a recognition problem to represent can make a meaningful difference.

We can exploit that opportunity without necessarily using negative education to construct the representation.
