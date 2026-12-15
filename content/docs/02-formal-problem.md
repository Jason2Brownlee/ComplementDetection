---
title: "The recognition problem"
weight: 20
---

*What does a recognition system actually know, and what can it infer about objects it has never encountered?*

## 2.1 Objects and recognizers

A recognition problem begins with a distinction between the objects to be classified and the mechanisms available to classify them.

Let $X$ be a finite universe of modeled objects, $S\subseteq X$ the true known class, and $T=X\setminus S$ its target complement. The true binary label is $y(x)=\mathbf{1}[x\in T]$. The learner need not know this label for an arbitrary object.

The education sample is an ordered collection $S_n=(s_1,\ldots,s_n)$ of known-class observations. Repeated observations are allowed. In set operations, $S_n$ denotes the set of distinct observed values.

Let $P_E$ denote the education distribution when exposure is modeled probabilistically. Its support is contained in $S$ but need not equal $S$. Independent sampling is an additional assumption, not part of the definition of education.

Let $D$ be the available detector language. Each detector $d\in D$ has a matching predicate

$$
m(d,x)\in\{0,1\}
$$

and support

$$
A_d=\{x\in X:m(d,x)=1\}.
$$

The support is the set of objects recognized by the detector. The detector space $D$ and object space $X$ are conceptually distinct, even if their elements share an encoding. Different detectors may have identical supports.

For local recognition, the detector can use only the observation $g_i(x)$ available at site $i$. Objects with the same local observation cannot be distinguished by a deterministic predicate using that observation alone.

Under strict negative education, a candidate survives if it matches none of the education observations. The sample-valid detector set is

$$
V_n=\{d\in D:A_d\cap S_n=\varnothing\}.
$$

The truly valid detector set is

$$
V=\{d\in D:A_d\cap S=\varnothing\}.
$$

Since $S_n\subseteq S$, every truly valid detector is sample-valid:

$$
V\subseteq V_n.
$$

The converse need not hold. Education can therefore admit detectors that recognize unseen known-class objects.

A candidate proposal law $P_D$ specifies how candidate detectors are generated. It is distinct from the available language $D$: some detectors in the language may have zero proposal probability.

A deployed repertoire $R=(d_1,\ldots,d_M)$ is a finite collection of sample-valid detectors, potentially retaining order and repeated entries. A deterministic collection without repetitions is a special case.

Its raw recognition predicate under complete access to the repertoire is

$$
h_R(x)=\mathbf{1}
\left[x\in\bigcup_{j=1}^{M}A_{d_j}\right].
$$

An empty repertoire has $h_R(x)=0$ everywhere.

Repeated copies of a detector do not enlarge the union of recognized objects, but may affect storage, deployment, search order and operational availability. Under restricted deployment, the operational system may not have access to every detector for every encounter.

## 2.2 Information and access

The information available to a recognition system determines which distinctions it can learn and which construction routes are feasible.

Important access conditions include:

- Exact knowledge of the known class, through enumeration or symbolic rules.
- A finite sample of known-class observations.
- An object-membership oracle that reports whether a queried object belongs to the known class.
- A detector-validity oracle that reports whether a candidate satisfies a specified tolerance criterion.
- Additional unlabeled encounters, representative target examples or operational feedback.

These conditions are not equivalent. For example, testing a candidate against observed normal examples does not provide an oracle for its true validity. A membership oracle and a detector-validity oracle also answer different questions.

An exact finite example demonstrates the limitation of normal-only observations.

Consider the universe

$$
X=\{00,01,10,11\}.
$$

Two possible environments have different true known classes but provide the same education sample.

| Property | World A | World B |
|---|---|---|
| Known class | $\{00,01\}$ | $\{00,10\}$ |
| Target complement | $\{10,11\}$ | $\{01,11\}$ |
| Education sample | $(00,\ldots,00)$ | $(00,\ldots,00)$ |

Suppose the education distribution assigns probability one to $00$ in both worlds. The learner receives identically distributed observations regardless of sample size.

For the object $01$, the correct classification is known in World A and target in World B.

Let $a$ be the probability that a randomized binary learner predicts target for this object, conditional on the shared information. Its error probabilities in the two worlds are respectively $a$ and $1-a$.

It follows that

$$
\max(a,1-a)\geq \frac12.
$$

No such learner can guarantee a smaller error probability on this object in both worlds. A deterministic learner necessarily misclassifies it in one world.

Even if the education distribution has full support on its known class, a finite sample containing only $00$ can occur in both worlds. The same conditional ambiguity remains, although additional representative observations may resolve it.

This is an indistinguishability result about available information, not a limitation peculiar to negative selection. Abstention can avoid committing to the wrong label, but does not establish the correct one.

A fair comparison supplies methods with the same permissible information, including training observations, accessible features, queries, prior information, validation data and feedback. Additional information must be identified and its acquisition cost accounted for. Target-supervised methods can serve as additional-information controls but are not equal-information baselines for normal-only learning.

## 2.3 Separate comparison axes

![Separate axes for information, representation, construction, deployment and decisions](/ComplementDetection/figures/F02-axes.svg)

*Figure F02. Five analytically distinct comparison axes. Isolate an axis when testing a specific explanation; compare complete configurations when assessing system-level preference.*

Representation may use known-class supports, target supports, necessary constraints or general Boolean predicates. Construction may use random rejection, systematic screening, direct synthesis, fitting or compilation. Deployment may be central, replicated, partitioned or encounter-local.

The axes are analytically distinct but need not be independently configurable in a real system. An information constraint may restrict the available representations or construction routes. A deployment constraint may restrict the feasible decision policies.

A complementary representation can be constructed without rejection and deployed centrally. A direct model can be distributed and issue local target alerts.

### Recognition and final decisions

The raw recognition predicate $h_R$ describes whether an object is matched by the repertoire. A decision policy determines what to do with this evidence.

Use three possible terminal decision states:

- $0$: predict or clear as known class.
- $1$: predict or flag as target.
- $\bot$: leave unresolved or abstain.

A binary classifier must return either $0$ or $1$. In the simplest complementary classifier, its prediction is $h_R(x)$.

An alert-only system may issue a target alert when a detector matches but leave a nonmatch unresolved. A clearance, escalation or deadline rule is then necessary to determine the eventual outcome.

A nonmatch is not intrinsically evidence of known-class membership. A match is not intrinsically a correct target prediction.

### Evaluation

Let $P_S$ and $P_T$ be the encounter distributions conditional on the known and target classes, respectively. Their supports are contained in $S$ and $T$. They are evaluation laws, not necessarily information available to the learner.

These distributions need not agree with the education distribution. When both classes are nonempty, let $\pi$ denote target prevalence in the operational encounter distribution.

For a binary prediction $\widehat y(x)$, define

$$
FPR=\Pr_{x\sim P_S}(\widehat y(x)=1),
$$

$$
FNR=\Pr_{x\sim P_T}(\widehat y(x)=0).
$$

The true-positive rate is the conditional probability of predicting target for a target object:

$$
TPR=\Pr_{x\sim P_T}(\widehat y(x)=1).
$$

For binary classification, $TPR=1-FNR$. When abstention is permitted, these two rates need not sum to one because some target encounters may remain unresolved.

The probabilities also average over decision randomness when applicable. A class-conditional rate is undefined when the corresponding class is empty.

For systems that abstain, report the probabilities of all three terminal decision states separately within each class. Do not count abstentions as successful classifications or silently exclude them when comparing error rates.

Recognition coverage is the proportion or encounter probability of a specified class matched by the raw recognition predicate. When a match is exactly the event that produces a final target prediction, target recognition coverage equals the true-positive rate, and known-class recognition coverage equals the false-positive rate.

This correspondence does not require every nonmatch to receive a known-class prediction: a nonmatch may instead produce abstention. In general, recognition coverage and final decision rates must be reported separately when their underlying events differ.

Equal recognition coverage does not necessarily imply equal false-positive rates, decisions, losses or costs. Chapter 6 develops the lifecycle comparison.

## 2.4 A matched-state identity

A detector construction method is not itself the deployed recognition mechanism. Once construction is complete, operational behavior is determined by the state and rules available to the deployed system.

Let $Z$ denote the complete initial operational state, including the repertoire or compiled representation, ordering, indexing, placement and any additional retained information that can influence operation.

Let $\omega$ denote the subsequent external encounter and resource conditions, including permitted feedback and operational random inputs.

For fixed operational implementation and state-transition rules, write the downstream trace as

$$
\Psi(Z,\omega).
$$

The trace includes decisions, resource use and relevant state changes.

If two construction methods produce the same complete state $Z$ and are operated under the same rules and conditions $\omega$, their downstream traces are identical. This follows directly because the trace has the same inputs in both cases.

Equality of the detector set alone is insufficient for this conclusion. Different indexes, detector multiplicities, search orders or placements may yield different operational costs.

For randomized construction, equality in distribution of the complete deployed states gives equality in distribution of downstream outcomes when the conditional operational environment and transition rules are also matched. Consequently, expected downstream costs and losses are equal whenever those expectations exist.

Construction costs are not included in this identity. Nor does it establish equality of renewal costs if the systems subsequently invoke different construction procedures.

This is a conditional identity, not a claim that all negative-selection and direct-recognition systems are equivalent. Chapters 3 and 4 examine particular representation and construction equivalences drawing on Esponda et al. (2004), D'haeseleer et al. (1996), and Elberfeld and Textor (2011).

A comparison can therefore have several different strengths:

- Equal recognition predicates establish equal raw recognition on the modeled objects.
- Equal decision policies with matched observations, decision-relevant state and random inputs establish equal decisions.
- Equal complete states and operational rules establish equal downstream behavior and costs under matched conditions.

When complete state matching is unnecessary or infeasible, compare the actual decisions, errors, abstentions and resources rather than claiming this stronger equivalence.

## 2.5 Direct one-class learning as a comparator

Learning from normal observations without representative target examples is not distinctive to negative selection.

Schölkopf et al. (1999, technical report §2, pp. 2–5, and §3, pp. 5–7) develop a direct method for estimating a region containing most of an underlying distribution's probability mass. Their method is a one-class support vector algorithm.

The approach maps observations into a feature space and fits a regularized separating hyperplane relative to the origin. In the original object space, the resulting boundary can be nonlinear.

In the notation of this book, its decision score has the form

$$
f(x)=\sum_{j=1}^{n}\alpha_j k(s_j,x)-\rho,
$$

where $k$ is a kernel, $\alpha_j$ are fitted coefficients and $\rho$ is a fitted offset.

The coefficients are found by constrained quadratic optimization. The score is computed from the training observations with nonzero coefficients, without constructing a repertoire of negatively educated detectors (Schölkopf et al., 1999, technical report §3, Eqs. 5–13).

For a binary comparison, one may define the modeled known region and its complementary prediction as

$$
\widehat S=\{x\in X:f(x)\geq 0\},
$$

$$
\widehat y(x)=\mathbf{1}[x\notin\widehat S].
$$

The inclusion of boundary points in the known region is an explicit decision convention for this book.

The algorithm includes a parameter $\nu$ that controls the fitting trade-off. Proposition 4 of Schölkopf et al. (1999, technical report §5, pp. 12–13) establishes, under its stated conditions, an upper bound on the fraction of training outliers and a lower bound on the fraction of support vectors.

These are not unconditional guarantees about future false alarms. The asymptotic part of the proposition also has assumptions that do not apply directly to the finite discrete model in this book.

The method estimates a region of high probability under the sampled distribution. Such a region need not equal the true known class. In particular, intentionally excluding some normal observations is a different tolerance objective from strict negative education.

The implications for this book are threefold.

First, access to normal examples alone motivates one-class learning generally, rather than a specific construction method.

Second, a fair comparison must match information and decision requirements while identifying differences in representation, including the kernel or other structural prior.

Third, learning a region that contains most normal probability mass does not establish its coverage of the target class. The indistinguishability example in §2.2 applies to both approaches.

The method of Schölkopf et al. (1999) establishes a substantive direct alternative, not a universal performance ranking. For the finite model in Chapter 8, exact direct constraint checks provide the primary matched-language comparator. A kernel-based model is relevant only when its additional representational flexibility addresses a specified comparison question.

Appendix C, §C.5.2, identifies the statistical results and assumptions in the original technical report, including the limits of interpreting probability-coverage guarantees as operational recognition performance.

