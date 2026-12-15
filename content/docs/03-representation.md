---
title: "Positive and complementary representations"
weight: 30
---

*When is representing the complement of a known class simpler than representing the class itself?*

## 3.1 Description depends on the language

If a model must enumerate the states of a finite universe, representing a class with five elements can be cheaper than representing its complement with ninety-five. This difference concerns the chosen representation, not logical negation itself.

![A 100-state universe with five target states](/ComplementDetection/figures/F03-enumeration.svg)

*Figure F03. Illustrative exact enumeration: five target states versus ninety-five known states. Both lists describe the same partition when membership negation is allowed. This is a count example, not a universal memory comparison.*

Given a Boolean membership predicate for either class, negating its output produces a membership predicate for the other class. This requires no additional information about the partition.

However, negating the output of an existing predicate is not the same operation as constructing an explicit representation of its complement in a restricted language.

Darwiche and Marquis (2002, §§3–5) distinguish the succinctness of a representation language from the queries and transformations that it supports efficiently. Succinctness concerns the existence of compact equivalent representations, not necessarily the cost of constructing them.

For example, an ordered binary decision diagram can represent its logical complement by exchanging its accepting and rejecting terminal values. Its decision structure need not grow.

By contrast, a disjunction of conjunctions of literals need not have a comparably compact complement in the same form. Darwiche and Marquis (2002, Appendix A of their article, p. 247) give a family demonstrating the corresponding exponential separation between conjunctive and disjunctive normal forms.

These examples distinguish three questions:

- Can an existing membership decision simply be inverted?
- Can the complementary class be represented compactly in the required language?
- Can the required representation be constructed, queried, and maintained economically?

A representation advantage requires a constraint that makes the distinction operationally relevant. Logical complementation alone supplies no computational advantage.

## 3.2 Position-specific detectors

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

A direct constraint model accepts an object as modeled known class if all its window patterns have been observed. A complete complementary repertoire flags an object if any of its windows matches an absent chunk.

Under the binary decision convention of Chapter 2,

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

The two window positions give the following complete representations.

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

The smaller complementary representation does not improve discrimination. It implements the same modeled boundary with fewer explicit entries.

## 3.3 The detector-count crossover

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

If instead $n$ distinct strings are sampled uniformly without replacement, the exact probability of a particular chunk remaining absent is

$$
\frac{\binom{2^\ell-2^{\ell-r}}{n}}
{\binom{2^\ell}{n}}.
$$

This holds for $0\leq n\leq2^\ell$, with a zero numerator when insufficient nonmatching strings exist.

Window overlap introduces dependence between chunk occurrences, but linearity of expectation does not require independence between windows. Dependencies matter for the variance and joint distribution of the counts.

![Expected positive and negative list counts as a function of sample size](/ComplementDetection/figures/F04-crossover.svg)

*Figure F04. Analytical prediction for $r=3$, normalized per window. Independent uniform full-string draws with replacement. The curves interpolate between integer sample sizes; no experimental measurements are shown.*

Uniform exposure over the full universe is a count-verification setting. Under the known-class sampling assumptions of Chapter 2, it implies $S=X$ and hence an empty target class. It must not be interpreted as a target-detection accuracy experiment.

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

For integer $n\geq2$, the function $(1-p)^n$ is convex in $p$ on $[0,1]$. Since the marginal probabilities at each window sum to one, Jensen's inequality gives

$$
\sum_u(1-p_{i,u})^n
\geq 2^r(1-2^{-r})^n.
$$

Equality holds when the window marginal is uniform.

Uniform chunk marginals therefore minimize the expected absent-list size at a given sample size. Nonuniformity cannot make the expected count advantage occur earlier than the uniform benchmark for the same $r$ and $t$.

For an illustrative full-support distribution, let bits be independent with probability $0.9$ of being one, and take $r=2$. The probabilities of the four window patterns are $0.01$, $0.09$, $0.09$, and $0.81$.

The expected absent count per window is

$$
0.99^n+2(0.91)^n+0.19^n.
$$

At six draws this is approximately $2.077$, and at seven draws it is approximately $1.966$.

The complementary list first becomes smaller in expectation at seven draws, compared with three draws under uniform two-bit marginals.

If some patterns have zero education probability, those patterns remain absent regardless of the number of independent draws. A count crossover may never occur.

These results explain why the size of the education sample alone is insufficient to predict the relative size of the representations.

## 3.4 Full-length contiguous matching is a different language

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

### Detector-complement duality

Esponda et al. (2004, §IV-B) distinguish positive and negative interpretations of window matches, and conjunctive and disjunctive aggregation.

In this subsection, $D$ denotes the complete detector language for the scheme being considered: either the position-specific chunk language defined in §3.2 or the full-length detector language $D=\{0,1\}^{\ell}$. Although full-length detectors share the object encoding, their role remains distinct from that of objects.

For a detector set $B\subseteq D$, let $M_i(B,x)$ be the proposition that some detector in $B$ matches object $x$ at window $i$.

Using the paper's convention that each scheme describes the accepted known region:

| Scheme | Condition for accepting $x$ as known |
|---|---|
| Positive conjunctive (PC) | Every window has a match |
| Negative disjunctive (ND) | No window has a match |
| Positive disjunctive (PD) | Some window has a match |
| Negative conjunctive (NC) | Not every window has a match |

Object-set complementation gives the identities $ND(B)=X\setminus PD(B)$ and $NC(B)=X\setminus PC(B)$.

For position-specific r-chunks, exactly one detector in the complete language matches a specified object at a specified window. Thus complementing the detector set reverses each window membership test, and

$$
ND(B)=PC(D\setminus B),
$$

$$
NC(B)=PD(D\setminus B).
$$

These detector-set complement identities need not hold for full-length rcb detectors, because multiple different full-length detectors can match the same window.

Consider $\ell=3$, $r=2$, and the full-length detector set $B=\{000\}$.

The object $000$ is rejected by $ND(B)$ because it matches the detector. Nevertheless, it is accepted by $PC(D\setminus B)$: detector $001$ matches its first window and detector $100$ matches its second window.

Therefore the full-length extension of detector-set complement duality in Esponda et al. (2004, Theorem 4.1) fails under the stated definitions.

### Recognizable regions also differ

The difference extends beyond complementing a particular detector set.

Positive conjunctive full-length recognition using the observed strings themselves accepts exactly $CC_r(S_n)$, because each window is accepted when some observed string has that pattern at that position.

More generally, every region representable by positive conjunctive r-chunk constraints can also be represented by positive conjunctive full-length detectors. For a crossover-closed region $C$, take the full-length detector set to be $C$ itself. This establishes representability, not economical construction or storage.

Negative disjunctive full-length recognition does not have this expressive power.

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

Consequently, negative disjunctive full-length recognition cannot represent this known region exactly.

This finite counterexample also contradicts the full-length language-class equivalence inferred after Theorem 4.1 of Esponda et al. (2004). The positive conjunctive full-length restriction claimed at the end of §IV-C and beginning of p. 366 does not follow and is contradicted by the construction above.

The r-chunk equivalence of Theorems 4.2–4.3 remains valid.

Chapter 4 examines construction and compilation of the full-length detector language. These methods must preserve its actual matching semantics, not substitute the more expressive absent-chunk classifier.

Appendix C, §C.2.1, relates these counterexamples to the original theorem statements and distinguishes the valid r-chunk characterization from the unsupported full-length extension.

## 3.5 Representation count is not implementation cost

The explicit count comparison assumes that each position-specific pattern is represented separately.

If all entries have identical storage costs, then fewer entries imply less entry storage. This is a conditional advantage of the smaller explicit representation.

But actual implementations need not store patterns as individual records.

For example, an observed-chunk bitmap can allocate one bit for each possible pattern at each window. Its pattern table occupies $t2^r$ bits, excluding shared indexing and implementation overhead.

For a fully observed object, either recognition scheme can use the same table, inspect the same window bits, and stop at the first absent pattern. The direct constraint violation and the complementary match produce identical evidence.

The two implementations can therefore share the same representation and query mechanism. A smaller absent list does not imply an advantage over this comparator.

The E01 results in §9.2 reproduce the exposure-dependent count relationship and illustrate this distinction using matched observed and absent indexes and a shared byte table.

Alternatively, when bitmaps are too large or explicit detector instances are required, sparse lists, sorted indexes, hash tables, or other compiled structures may be preferable. Their complete storage and operational costs must be compared.

Esponda et al. (2004, §V-A1–2, Eqs. 4–5) also describe reductions in explicit detector counts that exploit dependencies between overlapping windows. The corresponding positive representation may require additional information to distinguish implicit matches. The paper explicitly excludes this information from its reduced positive detector-count plot.

The complete-list crossover should therefore not be treated as a crossover in minimum representation size, let alone minimum lifecycle cost.

Esponda et al. (2004, §VII-E) further discuss detector generation, storage, and indexed lookup. These implementation choices matter independently of whether the model is described positively or negatively.

The established conclusion is narrow but useful: under a fixed position-specific chunk language and identical exhaustive decisions, the preferred polarity of an explicit list can depend on the structure and extent of education exposure.

Whether this count advantage survives stronger implementations, required deployment constraints, construction expenses, and maintenance is a separate question addressed in Chapters 4 and 6.
