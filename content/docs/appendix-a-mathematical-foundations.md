---
title: "Appendix A — Mathematical foundations and extended analysis"
weight: 102
---

The main chapters develop the mathematical argument alongside its recognition examples and engineering interpretation. This appendix supplies additional derivations, exact counting arguments and algorithmic details for readers who wish to examine those results more closely.

The notation follows [Chapter 2](02-formal-problem.md) and the [glossary](11-glossary.md). Unless otherwise specified, the examples concern finite computational recognition models rather than biological mechanisms.

## A.1 Exact pattern absence under sampling without replacement {#sec-a-1}

[§3.3](03-representation.md#sec-3-3) derives the expected complete observed and absent r-chunk counts for independent education draws with replacement. A different sampling law applies when education observations are selected uniformly without replacement from the complete binary string universe.

Let the object universe be $X=\{0,1\}^{\ell}$, with $1\leq r\leq\ell$. Fix a window position $i$ and a particular binary pattern $u$ of length $r$.

There are $2^\ell$ objects in the universe. Fixing the $r$ bits of the selected window leaves $\ell-r$ bits unconstrained, so exactly $2^{\ell-r}$ objects contain the specified pattern at that position.

Consequently, the number of objects not containing that pattern at that position is

$$
2^\ell-2^{\ell-r}.
$$

Suppose $n$ distinct objects are selected uniformly without replacement. Every unordered subset of $n$ objects is equally likely. The number of possible subsets is the binomial coefficient

$$
\binom{2^\ell}{n}.
$$

The selected pattern remains absent precisely when every selected object belongs to the nonmatching portion of the universe. The number of subsets satisfying this condition is

$$
\binom{2^\ell-2^{\ell-r}}{n}.
$$

The exact absence probability is therefore

$$
\Pr(u\notin P_i)=
\frac{\binom{2^\ell-2^{\ell-r}}{n}}
{\binom{2^\ell}{n}}.
$$

This expression holds for $0\leq n\leq2^\ell$, with the numerator defined as zero when insufficient nonmatching objects exist.

Let $t=\ell-r+1$ be the number of window positions. Every position-specific pattern has the same absence probability under this sampling law. Summing the corresponding absence indicators gives

$$
\mathbb E[N_N]
=t2^r
\frac{\binom{2^\ell-2^{\ell-r}}{n}}
{\binom{2^\ell}{n}}.
$$

The expected observed count is

$$
\mathbb E[N_P]=t2^r-\mathbb E[N_N].
$$

As in [§3.3](03-representation.md#sec-3-3), these expectations do not require independence between the absence indicators for overlapping windows. The expected absent-list count is smaller precisely when the absence probability is less than one half.

The calculation is a finite-population counting result, not an accuracy prediction. Sampling uniformly from the complete object universe is a count-verification setting and does not supply a nonempty target class under the known-class education assumptions.

Esponda et al. (2004, §V-A, Eqs. 1–3) use independent sampling with replacement to approximate uniform selection of distinct strings from a large universe. [§3.3](03-representation.md#sec-3-3) states the independent-draw result exactly under its own sampling assumptions. The expression above supplies the corresponding exact without-replacement calculation.

## A.2 Why uniform window marginals minimize expected absence {#sec-a-2}

Consider independent education observations drawn from a fixed distribution $P_E$. For a particular position $i$, let $p_{i,u}$ be the probability of observing pattern $u$.

For binary windows of length $r$,

$$
\sum_{u\in\{0,1\}^r}p_{i,u}=1.
$$

There are $2^r$ possible patterns, so the arithmetic mean of these probabilities is $2^{-r}$.

After $n$ independent observations, the probability that pattern $u$ remains absent is $(1-p_{i,u})^n$. The expected number of absent patterns at that position is the sum of these probabilities.

For integer $n\geq2$, define

$$
f(p)=(1-p)^n.
$$

For $0<p<1$, its first and second derivatives are

$$
f'(p)=-n(1-p)^{n-1},
$$

$$
f''(p)=n(n-1)(1-p)^{n-2}.
$$

The second derivative is positive in the interior of the interval. The function is continuous on the closed interval and strictly convex on $[0,1]$.

Jensen's inequality states that the arithmetic mean of the function values is at least the function evaluated at the arithmetic mean of the inputs. Applying it to the $2^r$ marginal probabilities gives

$$
\frac{1}{2^r}\sum_u f(p_{i,u})
\geq
f\left(\frac{1}{2^r}\sum_u p_{i,u}\right).
$$

Using the normalization of the marginal probabilities,

$$
\sum_u(1-p_{i,u})^n
\geq
2^r(1-2^{-r})^n.
$$

Equality holds precisely when all pattern probabilities at that position are equal.

Summing the inequality over all positions gives the uniform-exposure lower bound on expected absence in [§3.3](03-representation.md#sec-3-3). For zero observations every pattern is absent. For one observation exactly one pattern at each position has been observed. Those two boundary cases give equal expected counts for all education distributions; strict convexity is needed only for $n\geq2$.

The derivation concerns the window marginals rather than independence between bits. Different full-string education distributions can have the same uniform window marginals and therefore attain the same minimum expected absent count.

Neither the inequality nor the equality condition establishes recognition accuracy, variance of the complete detector count, or minimum implementation storage.

## A.3 Decoding a valid detector from its completion rank {#sec-a-3}

The completion-count recurrence in [§4.2](04-construction.md#sec-4-2) assigns a count $C_i(u)$ to each pattern $u$ at position $i$. That count describes the number of ways to complete a detector to its right while satisfying the remaining absence constraints.

Assume that the initial total is positive:

$$
|V_n|=\sum_u C_1(u)>0.
$$

Order the initial patterns lexicographically. Each pattern defines a consecutive block of valid full-length detectors in lexicographic order, and its block size is $C_1(u)$. Patterns with zero completions occupy no ranks.

A zero-based rank $k$ is an integer satisfying

$$
0\leq k<|V_n|.
$$

The following procedure decodes that rank.

1. Find the initial pattern whose block contains rank $k$. Subtract the total sizes of preceding blocks to obtain a residual rank within the selected block.
2. At the current window position $i<t$, compute the two next-pattern states obtained by appending zero or one. Their completion counts give the sizes of the two consecutive continuation blocks.
3. If the residual rank lies in the zero-branch block, append zero. Otherwise, subtract the size of that block and append one. Update the current window by shifting in the selected bit.
4. Continue until the final window has been reached. The resulting string is the required valid detector.

Every step preserves the condition that the residual rank lies within the selected continuation block. A branch with zero completions can never be selected by a rank satisfying this condition.

At the final window, any selected state has completion count one. Its residual rank is therefore zero, and the decoder has produced exactly one complete detector.

Conversely, every valid detector follows a unique initial-pattern choice and sequence of subsequent bit choices. Those choices identify a unique rank. The rank-decoding procedure is therefore a bijection between the permitted integer ranks and the valid detector identities.

Choosing a rank uniformly gives every valid detector probability $1/|V_n|$.

Choosing randomly between feasible branches with equal probabilities would not generally produce the same law. If one branch contains three valid completions and another contains one, equal branch probabilities assign half of the probability mass to each branch rather than allocating three quarters to the larger block.

The completion counts correct this imbalance. Uniform rank selection implicitly chooses branches in proportion to the numbers of valid complete detectors that they contain.

For repeated independent samples, the procedure can draw a fresh independent uniform rank for each requested output entry. Previously selected ranks remain available when the required repertoire law permits repeated detector identities.

A cumulative table of the initial block sizes permits binary search over at most $2^r$ initial patterns. This requires $O(r)$ comparisons, followed by at most $\ell-r$ constant-branch decisions and the output of $\ell$ bits. Under the arithmetic-operation assumptions of [§4.2](04-construction.md#sec-4-2), the resulting unranking cost is $O(\ell)$.

The counts and ranks can require integers of order $\ell$ bits. An implementation must include the costs of storing those integers, manipulating them and sampling exact uniform ranks. The arithmetic-operation count is not an unconditional bit-complexity or runtime guarantee.

This procedure implements the completion-count and enumeration-rank construction discussed by D'haeseleer et al. (1996, §2.2, manuscript pp. 3–4). [§4.2](04-construction.md#sec-4-2) gives the exact three-bit example and the corresponding dense-table operation count. [Table 4.2](04-construction.md#table-4-2) gives the completion counts, and [Table 4.3](04-construction.md#table-4-3) shows the compatible window transitions.

## A.4 Accepted identities and waiting times in independent rejection {#sec-a-4}

[§4.2](04-construction.md#sec-4-2) establishes that independent rejection and direct conditional sampling can produce the same completed-repertoire distribution. The equivalence under a finite proposal budget requires a distinction between the identities that survive and the waiting times required to obtain them.

Fix the education sample, detector language and proposal law $P_D$. Let $V_n$ be the sample-valid detector set, and suppose

$$
p=P_D(V_n)>0.
$$

First consider $0<p<1$. Let $G$ denote the number of independent proposals up to and including the next successful proposal, and let $J$ denote the identity of that accepted detector.

For a valid detector $d$ and an integer $j\geq1$, the event that $G=j$ and $J=d$ consists of $j-1$ failed proposals followed by a proposal of identity $d$.

Independence of the proposals gives

$$
\Pr(G=j,J=d)
=(1-p)^{j-1}P_D(d).
$$

The waiting-time probability is

$$
\Pr(G=j)=(1-p)^{j-1}p.
$$

Dividing the joint probability by the waiting-time probability gives

$$
\Pr(J=d\mid G=j)
=\frac{P_D(d)}{p}.
$$

This conditional identity law does not depend on $j$. Equivalently,

$$
\Pr(G=j,J=d)
=\Pr(G=j)P_{\mathrm{acc}}(d),
$$

where $P_{\mathrm{acc}}$ is the proposal distribution conditioned on validity.

Thus the accepted identity and its waiting time are independent under the stated fixed independent-proposal model. When $p=1$, the waiting time is always one and the same independence conclusion holds trivially.

Successive accepted entries arise from independent blocks of proposals. If repeated valid candidates are retained, the accepted identities are independent draws from $P_{\mathrm{acc}}$, and their joint distribution is independent of their successive acceptance waiting times.

Completing a requested repertoire within a fixed proposal budget is an event determined by those waiting times. Conditioning on completion therefore does not change the distribution of the accepted identities, provided the completion event has positive probability.

This establishes the completed-output equivalence used in [§4.2](04-construction.md#sec-4-2) and [§9.3](09-experiments.md#sec-9-3). It does not establish equivalence of total construction costs, completion probabilities or partial outputs.

The argument need not hold if proposal probabilities adapt to previous outcomes, accepted duplicates are discarded, the tolerance test changes, or the stopping policy depends on accepted detector identities rather than only the required entry count.

## A.5 First-success search under opaque validity access {#sec-a-5}

[§4.4](04-construction.md#sec-4-4) considers a finite pool of $N$ candidate identities containing exactly $k$ valid identities, with $1\leq k\leq N$. The hidden valid subset is uniformly distributed over all subsets of size $k$ for the average-case analysis.

The search algorithm can obtain deterministic validity results for individually queried candidates. It receives no other information distinguishing the validity of untested identities. Success requires an actual successful query.

### Conditional exchangeability

Suppose $j$ distinct candidates have been tested and found invalid. All valid identities must belong to the remaining $N-j$ candidates.

Conditional on this failure history, every subset of size $k$ of the remaining candidates is equally likely. For any particular untested candidate, the number of such subsets containing it is $\binom{N-j-1}{k-1}$, while the total number is $\binom{N-j}{k}$.

Its conditional validity probability is therefore

$$
\frac{\binom{N-j-1}{k-1}}
{\binom{N-j}{k}}
=\frac{k}{N-j}.
$$

This applies to every feasible failure history, with $0\leq j\leq N-k$.

Consequently, choosing one untested identity rather than another cannot improve the next-query success probability. Repeating a previously failed deterministic query has success probability zero.

A search maximizing success within a fixed query budget can therefore continue by testing distinct untested identities until success or exhaustion. Neither adaptive selection among those identities nor randomization can increase the average success probability beyond that obtained by making the permitted distinct queries.

For a budget of $b$ distinct queries, the all-failure probability is

$$
\Pr(Q>b)
=\prod_{j=0}^{b-1}\frac{N-k-j}{N-j}
=\frac{\binom{N-k}{b}}{\binom{N}{b}},
$$

for $0\leq b\leq N-k$, where the empty product at $b=0$ equals one. For $N-k<b\leq N$, the all-failure probability is zero.

Here $Q$ denotes the position of the first success in a distinct-candidate ordering. The result follows from the conditional probabilities along a failure path and does not assume that successive distinct queries have independent outcomes.

### Average-case and worst-case optimality

For any fixed valid subset of size $k$, a uniformly random permutation of the candidate identities places the valid identities at uniformly random positions.

Testing this permutation until success or exhaustion consequently achieves the same first-success probability for every fixed valid subset. Its success probability within a budget of $b$ is the complement of the failure probability derived above.

No algorithm can have a worst-case success probability greater than its average success probability under the uniform prior. The average-case upper bound therefore also bounds the best possible worst-case success probability.

Because randomized enumeration attains that upper bound for every fixed valid subset of size $k$, it is optimal for the worst-case success probability as well as for the stated average-case objective.

Permutation symmetry also makes the identity of the first successful candidate uniform among the valid identities, conditional on finding a success within a specified positive budget.

The argument does not require the algorithm to know $k$. It does require that all candidate identities can be accessed distinctly and that no additional informative structure is available.

### Expected position of the first success

In a uniformly random ordering, the event $Q>b$ means that all $k$ valid identities occupy positions after the first $b$ positions.

Counting the possible position subsets gives the alternative expression

$$
\Pr(Q>b)=
\frac{\binom{N-b}{k}}{\binom{N}{k}},
$$

for $0\leq b\leq N-k$.

The positive integer $Q$ can be written as a sum of indicators for the events $Q>b$. For example, if the first success occurs at position three, the indicators for $b=0,1,2$ are one and all subsequent indicators are zero.

Taking expectations gives the tail-sum identity

$$
\mathbb E[Q]
=\sum_{b=0}^{N-k}\Pr(Q>b).
$$

Substituting the position-count expression and changing the summation variable to $u=N-b$ yields

$$
\mathbb E[Q]
=\frac{\sum_{u=k}^{N}\binom{u}{k}}
{\binom{N}{k}}.
$$

Pascal's identity implies

$$
\binom{u}{k}
=\binom{u+1}{k+1}-\binom{u}{k+1}.
$$

Summing this difference cancels the intermediate terms and leaves

$$
\sum_{u=k}^{N}\binom{u}{k}
=\binom{N+1}{k+1}.
$$

Hence

$$
\mathbb E[Q]
=\frac{\binom{N+1}{k+1}}{\binom{N}{k}}
=\frac{N+1}{k+1}.
$$

This is the expected unbounded first-success query count for random enumeration, not the expected number of attempts made under a smaller stopping budget.

The same tail probabilities also establish average-case and worst-case expected-query optimality under the stated access model for searches required to obtain a verified success: distinct testing minimizes the failure probability at every query budget, and randomized enumeration attains those probabilities for every fixed valid subset.

For comparison, independent uniform draws with replacement have a fixed success probability $k/N$ per draw. Their geometric first-success waiting time has mean $N/k$, as in the rejection calculation of [§4.1](04-construction.md#sec-4-1).

The finite example $N=6$, $k=2$, $b=3$ in [§4.4](04-construction.md#sec-4-4) follows directly from these expressions. [§8.4](08-model-system.md#sec-8-4) describes the corresponding exact computational control. [Table 4.7](04-construction.md#table-4-7) compares the resulting exact search probabilities and expected first-success costs.

These results count queries or draws under the specified access contract. They do not account for candidate-generation costs, distinct-candidate management, caching, oracle implementation costs or recognition quality. They also do not apply unchanged when informative validity relationships can be exploited.

## A.6 Square-root allocation under independent random querying {#sec-a-6}

[§5.2](05-coverage-learning.md#sec-5-2) gives an exact computational illustration of the resource-allocation problem motivated by Mayer et al. (2015, pp. 5951–5952 and Table 1). The following derivation explains the square-root rule for the corresponding general non-cross-reactive model.

Assume a finite collection of targets with positive encounter probabilities $\pi_i$, where $\sum_i\pi_i=1$. The encounter probabilities are supplied rather than inferred from known-class education.

For each target there is a truly valid detector identity that recognizes that target and no other target. Each operational attempt independently selects one of these detector identities with probability $w_i$, where

$$
w_i>0,\qquad \sum_iw_i=1.
$$

Assume that the encountered target persists until recognition and that every attempt has the same counted cost.

The probability of recognizing target $i$ on an attempt is $w_i$. Its expected recognition delay in numbers of attempts is therefore $1/w_i$.

The expected number of attempts per target encounter is

$$
L(w)=\sum_i\frac{\pi_i}{w_i}.
$$

The continuous allocation problem is to choose the fractions $w_i$ minimizing this expression.

The Cauchy–Schwarz inequality states that the square of the sum of pairwise products of two real sequences cannot exceed the product of their sums of squares. Apply it to the sequences $\sqrt{\pi_i/w_i}$ and $\sqrt{w_i}$:

$$
\left(\sum_i\sqrt{\pi_i}\right)^2
\leq
\left(\sum_i\frac{\pi_i}{w_i}\right)
\left(\sum_iw_i\right).
$$

Using the normalization of the allocation fractions gives

$$
L(w)\geq
\left(\sum_i\sqrt{\pi_i}\right)^2.
$$

Equality holds when the two sequences are proportional. This requires

$$
\sqrt{\frac{\pi_i}{w_i}}
=c\sqrt{w_i}
$$

for a positive constant $c$ shared by all targets.

Solving for the allocation fractions and imposing their normalization gives

$$
w_i^*=
\frac{\sqrt{\pi_i}}{\sum_j\sqrt{\pi_j}}.
$$

All encounter probabilities are positive, so this allocation assigns positive resources to every target and attains the lower bound. The equality condition determines the unique continuous optimum.

Thus the resource fraction assigned to a target is proportional to the square root of its encounter probability, rather than to the encounter probability itself.

For the two-target example of [§5.2](05-coverage-learning.md#sec-5-2), the probabilities $0.9$ and $0.1$ have square roots in the ratio three to one. The optimum therefore assigns three quarters of the querying resources to the more frequent target and one quarter to the less frequent target.

The corresponding minimum expected test count is

$$
(\sqrt{0.9}+\sqrt{0.1})^2
=1+2\sqrt{0.09}
=1.6.
$$

A repertoire containing 20 uniformly queried entries can realize these fractions exactly using 15 entries for the frequent target and five for the rare target. [Table 5.5](05-coverage-learning.md#table-5-5) compares this allocation with the alternative finite allocations.

For a general finite entry budget, the continuous optimal fractions need not correspond to integer numbers of entries. The continuous optimum is then a lower bound on the achievable discrete objective, rather than a guarantee that the bound can be attained.

If detector supports overlap, the per-attempt match probability becomes the weighted sum $q_w(x)$ in [§5.2](05-coverage-learning.md#sec-5-2) rather than a single allocation fraction. The square-root solution does not automatically apply to that problem.

If the cost function changes, the optimal allocation can also change. A deadline, saturating loss, differing attempt costs or a decision policy that permits unresolved encounters can produce a different objective from expected first-recognition test count.

This derivation assumes true tolerance, a supplied target encounter distribution and a particular random-query mechanism. It does not establish that negative education learns the required allocation or that such querying is preferable to direct indexed recognition.

[Appendix C, §C.7.1](appendix-c-scientific-evidence.md#sec-c-7-1), examines the broader source model and its cost-function, cross-reactivity, population-dynamics and biological interpretation limitations.