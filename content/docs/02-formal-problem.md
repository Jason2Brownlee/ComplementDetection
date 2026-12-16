---
title: "Chapter 2: The recognition problem"
weight: 20
---

*What does a recognition system actually know, and what can it infer about objects it has never encountered?*

Examples of acceptable behavior can provide a useful starting point for recognition, even when examples of undesirable behavior are unavailable. However, what we have observed is not the same as everything that is acceptable. The key to making progress is to understand what our observations, assumptions, and recognition mechanisms allow us to distinguish.

## 2.1 Objects and recognizers {#sec-2-1}

Suppose we want a system to recognize unfamiliar patterns in software execution. We first need to distinguish two things: the execution patterns that can occur and the mechanisms we can construct to recognize them.

We also need to distinguish the patterns we have observed from those that really belong to the known class. An execution pattern can be perfectly legitimate even if it has never appeared in our training data.

These distinctions are the foundation of the recognition problem.

### A map of the object space

Throughout this book, we use a recognition map to show relationships between objects and recognition mechanisms.

The object universe is a finite set $X$ containing the objects considered by the model. The true known class is a subset $S\subseteq X$. Everything in the universe outside that class belongs to the target complement:

$$
T=X\setminus S.
$$

The backslash denotes set difference: remove the members of $S$ from $X$.

We use the convention that the true label of an object $x$ is

$$
y(x)=\mathbf{1}[x\in T].
$$

Here $\mathbf{1}[\cdot]$ is an indicator: its value is one when the condition inside the brackets is true and zero otherwise. A target object therefore has label one, and a known-class object has label zero.

The true partition is part of the modeled environment. It need not be available to the learner.

The education sample is an ordered collection $S_n=(s_1,\ldots,s_n)$ of known-class observations. Repeated observations are allowed. In set operations, $S_n$ denotes the set of distinct observed values.

Every education observation belongs to the true known class, but the observations need not exhaust that class:

$$
S_n\subseteq S.
$$

This leaves three relevant categories of objects: observed known objects, unseen known objects and target objects. Only the first category is identified by the education sample itself.

When exposure is modeled probabilistically, let $P_E$ denote the education distribution. Its support is the collection of objects with nonzero probability of being presented. That support is contained in $S$ but need not equal $S$. Independent sampling is an additional assumption, not part of the definition of education.

### What a detector sees

A detector is a recognition mechanism. It might be a short string pattern, a Boolean predicate or a physical mechanism that responds to particular inputs.

The available detector language is denoted by $D$. It specifies the recognizers that can be expressed or instantiated under the model.

For each detector $d\in D$, define a matching predicate

$$
m(d,x)\in\{0,1\}.
$$

A value of one means that detector $d$ matches object $x$. A value of zero means that it does not.

The detector's support is the set of all objects it matches:

$$
A_d=\{x\in X:m(d,x)=1\}.
$$

The support tells us what the detector sees. A single detector can match several objects, and different detectors can match some of the same objects.

This is why object space $X$ and detector space $D$ must be kept separate. A detector is an element of $D$ whose support is a subset of $X$. Different detectors may have identical supports, even when their representations differ.

For local recognition, let $g_i(x)$ denote the observation available at site $i$. A detector operating there can use only that observation. Two objects producing the same local observation cannot be distinguished by a deterministic predicate using that observation alone.

### A small recognition world

We will repeatedly return to a universe of eight three-bit objects:

$$
X=\{000,001,010,011,100,101,110,111\}.
$$

Let the distinct education observations be

$$
S_n=\{000,011,101\}.
$$

A detector in this example examines either the first two bits or the last two bits of an object and tests whether those bits equal a specified pattern.

The detector is identified by a pair $(i,u)$, where $i$ is the starting position of the window, numbered from one, and $u$ is the required two-bit pattern. There are two possible positions and four possible patterns per position, giving eight distinct candidate detectors. [Chapter 3](03-representation.md) develops this position-specific detector language formally.

Observation access is already relevant. A detector examining the first two bits sees the same observation, $00$, for objects $000$ and $001$. It cannot distinguish those complete objects by itself.

Consider the three candidates in [Table 2.1](#table-2-1).

###### Table 2.1 — Candidate supports and education outcomes {#table-2-1}

| Candidate | Matching objects | Education result |
|---|---|---|
| $(1,00)$ | $000,001$ | Reject: matches observed object $000$ |
| $(1,11)$ | $110,111$ | Retain: no observed match |
| $(2,10)$ | $010,110$ | Retain: no observed match |

The labels a and b in [Figure 2.1](#f14) identify the last two candidates, respectively.

Notice that rejecting the first candidate does not reject either of its matched objects from the universe. It removes a recognition mechanism because that mechanism responds to an education example.

The two retained detectors have overlapping supports. Both recognize $110$, but each also recognizes a different additional object.

###### Figure 2.1 — The finite recognition map {#f14}

![Recognition maps showing the same education observations and retained detector supports under complete and incomplete exposure, with a separate panel showing rejected and retained candidates](/ComplementDetection/figures/F14-recognition-map.svg)

*Exact finite recognition map for the three-bit example of [§3.2](03-representation.md#sec-3-2). Panel A shows the information available from the education observations and the declared matching language. Panels B and C reveal alternative true classes for evaluation; these labels are not additional information supplied to the learner. Panel D shows detector space, with rows identifying window positions and columns identifying candidate patterns. The retained detectors a and b have the same supports in both cases. Dashed tags identify support memberships, including overlap at $110$. The object-space rows encode the first bit and columns encode the remaining two bits. This indexing layout implies neither a distance metric nor probability proportional to area.*

In Panel B of [Figure 2.1](#f14), suppose that the true known class consists of exactly the three observed objects. The two retained detectors match three of the five target objects, with no matches to known objects. Under uniform target encounters, this corresponds to target coverage of $3/5$.

The targets $001$ and $100$ cannot be recognized by any detector satisfying the strict tolerance criterion in this language. This is a limitation of the available recognition mechanisms, not a shortage of candidate proposals. [Chapter 5](05-coverage-learning.md) calls these structural holes.

Panel C of [Figure 2.1](#f14) changes only the true known class: $010$ is now also a known object, but it has not been observed during education.

The same two detectors still survive the same education tests. Their supports have not changed. However, detector b now matches an unseen known object. The repertoire recognizes two of the four target objects and one of the four known objects.

The target denominator has changed as well as the interpretation of the matches. Under uniform encounters within each class, target recognition coverage is now $2/4$ and known-class recognition coverage is $1/4$.

Panel A of [Figure 2.1](#f14) is compatible with either true class. Without additional information, the learner cannot determine which situation it faces.

### Sample validity and true validity

The preceding example distinguishes two different tolerance requirements.

Under strict negative education, a candidate survives if its support contains none of the education observations. The set of sample-valid detectors is

$$
V_n=\{d\in D:A_d\cap S_n=\varnothing\}.
$$

The intersection $A_d\cap S_n$ contains objects that are both matched by the detector and present in the sample. An empty intersection means that the candidate passes education.

True validity makes the stronger requirement that the detector match no object anywhere in the true known class:

$$
V=\{d\in D:A_d\cap S=\varnothing\}.
$$

Because every observed known object belongs to the true known class, every truly valid detector must also be sample-valid:

$$
V\subseteq V_n.
$$

The reverse inclusion need not hold. In Panel C of [Figure 2.1](#f14), both a and b belong to $V_n$, but only a belongs to $V$.

A passed education test is therefore evidence of sample tolerance, not a certificate of true tolerance.

A candidate proposal law $P_D$ specifies how candidate detectors are generated. It is distinct from the available language $D$: some detectors in the language may have zero proposal probability. [Chapter 4](04-construction.md) examines the implications of this distinction for construction.

### From individual detectors to a repertoire

A repertoire is a finite collection of sample-valid detector entries, whether it is being constructed or has already been installed for use:

$$
R=(d_1,\ldots,d_M).
$$

The number of entries is $M$. The repertoire can retain order and repeated entries. A deterministic collection without repetitions is a special case.

Under complete access to the repertoire, its raw recognition predicate is

$$
h_R(x)=\mathbf{1}
\left[x\in\bigcup_{j=1}^{M}A_{d_j}\right].
$$

The union symbol means that an object is recognized whenever at least one detector matches it. In programming terms, the repertoire combines its individual match results using a logical OR.

For the repertoire containing a and b in the running example, the support union is

$$
\{110,111\}\cup\{010,110\}
=\{010,110,111\}.
$$

The object $110$ is recognized by both detectors, but it occurs only once in the union.

An empty repertoire has $h_R(x)=0$ everywhere. Repeated copies of a detector do not enlarge the recognized region, although they may affect storage, deployment, search order and operational availability.

Under restricted deployment, the operational system may not have access to every detector or its required observation for every encounter. [Chapter 6](06-architecture-economics.md) examines how such restrictions affect recognition and decision costs.

The expression $h_R(x)$ describes raw recognition, not necessarily a final classification. A policy may convert a match into a target prediction, request more information or leave a nonmatch unresolved. [§2.3](#sec-2-3) separates these decisions from recognition itself.

This small world provides a recurring example. [Chapter 3](03-representation.md) uses it to compare explicit representations, [Chapter 4](04-construction.md) examines alternative construction mechanisms, [Chapter 5](05-coverage-learning.md) explains incomplete coverage, and [§7.4](07-conditions.md#sec-7-4) shows how favorable representation counts can coexist with construction effort and finite-repertoire uncertainty.


## 2.2 Information and access {#sec-2-2}

The information available to a recognition system determines which distinctions it can learn and which construction routes are feasible.

Panels B and C of [Figure 2.1](#f14) illustrate two environments that are compatible with the same education observations. The learner can determine which candidates pass education, but cannot determine their true validity from those observations alone. Additional information might resolve this ambiguity, although obtaining that information can have a cost.

In computer science, an oracle is an abstract interface that answers a specified question. Defining an oracle does not imply that an efficient implementation of that interface exists. Different oracle interfaces can expose fundamentally different information.

Important access conditions include:

- Exact knowledge of the known class, through enumeration or symbolic rules.
- A finite sample of known-class observations.
- An object-membership oracle that reports whether a queried object belongs to the known class.
- A detector-validity oracle that reports whether a candidate satisfies a specified tolerance criterion.
- Additional unlabeled encounters, representative target examples or operational feedback.

These conditions are not equivalent. For example, testing a candidate against observed normal examples does not provide an oracle for its true validity. A membership oracle and a detector-validity oracle also answer different questions.

A separate, even smaller recognition world isolates the limitation of learning from known-class observations. Imagine two possible implementations of a software service. Both produce exactly the same observed execution trace during testing, but they permit different additional traces. Can a learner determine which unobserved traces are legitimate without knowing which implementation it faces?

Consider the universe

$$
X=\{00,01,10,11\}.
$$

[Table 2.2](#table-2-2) describes two possible environments that have different true known classes but provide the same education sample.

###### Table 2.2 — Indistinguishable education environments {#table-2-2}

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

The reason is that the two error probabilities sum to one. Increasing the probability of predicting target makes the learner more accurate in World B and less accurate in World A. Randomization can balance these errors, but it cannot supply the missing information.

The result concerns a particular object under the stated information conditions. It does not establish an overall error rate of one half for every recognition problem. Its significance is that success on the available known-class observations cannot, by itself, certify accuracy on the unobserved target class.

Even if the education distribution has full support on its known class, a finite sample containing only $00$ can occur in both worlds. The same conditional ambiguity remains, although additional representative observations may resolve it.

This is an indistinguishability result about available information, not a limitation peculiar to negative selection. Abstention can avoid committing to the wrong label, but does not establish the correct one.

A fair comparison supplies methods with the same permissible information, including training observations, accessible features, queries, prior information, validation data and feedback. Additional information must be identified and its acquisition cost accounted for. Target-supervised methods can serve as additional-information controls but are not equal-information baselines for normal-only learning.

## 2.3 Separate comparison axes {#sec-2-3}

[Figure 2.2](#f02) distinguishes the five comparison axes.

###### Figure 2.2 — Five axes of recognition-system comparison {#f02}

![Separate axes for information, representation, construction, deployment and decisions](/ComplementDetection/figures/F02-axes.svg)

*Five analytically distinct comparison axes. Isolate an axis when testing a specific explanation; compare complete configurations when assessing system-level preference.*

When comparing recognition systems, it is tempting to give each system a single name and attribute all its behavior to the named algorithm. A more useful approach is to ask the five axes in [Figure 2.2](#f02) and the corresponding questions in [Table 2.3](#table-2-3).

###### Table 2.3 — Questions for comparing recognition systems {#table-2-3}

| Axis | Question to ask |
|---|---|
| Information | What examples, features, queries and feedback can the system access? |
| Representation | What recognition rule or data structure does it store? |
| Construction | How does it obtain that representation? |
| Deployment | Where is the representation available, and which observations can reach it? |
| Decision policy | How does it turn recognition evidence into an operational outcome? |

For example, two systems might learn from the same observations, construct different data structures and nevertheless implement the same recognition predicate. Alternatively, they might store the same detector repertoire but deploy it in different locations, making different observations available during operation.

These distinctions allow us to identify the actual source of a benefit or limitation rather than attributing it to the biological inspiration.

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

Return to [Figure 2.1](#f14). The object $001$ is a target in both truth panels, but neither retained detector recognizes it. A binary any-match classifier therefore assigns it label zero and makes an error. An alert-only system can instead leave it unresolved, but still has not recognized the target.

In Panel C of [Figure 2.1](#f14), the object $010$ is a known-class object matched by detector b. A policy that converts every match into a final target prediction produces a false positive. A policy that treats the match as a request for further inspection need not make that final classification immediately.

The raw recognition mechanism has not changed in these comparisons. What changes is the interpretation of its evidence and the action taken in response.

### Evaluation

Let $P_S$ and $P_T$ be the encounter distributions conditional on the known and target classes, respectively. Their supports are contained in $S$ and $T$. They are evaluation laws, not necessarily information available to the learner.

These distributions need not agree with the education distribution. When both classes are nonempty, let $\pi$ denote target prevalence in the operational encounter distribution.

Imagine collecting a large set of operational encounters and separating them by their true labels for evaluation. The known-class encounter distribution describes the first group; the target encounter distribution describes the second. Target prevalence describes how frequently encounters belong to the second group in the first place.

These are different quantities. A system can recognize a large proportion of targets even when target encounters are rare. It can also recognize no observed education examples while incorrectly recognizing unseen known objects encountered during operation.

In the finite recognition map, counting equally weighted objects gives a class-conditional coverage rate only when encounters are uniform within that class. If some objects occur more frequently than others, their recognition outcomes contribute correspondingly more probability mass. Neither the size of a drawn region nor the number of education observations determines that mass.

Let $\widehat y(x)$ denote the final predicted decision: $0$ for known, $1$ for target, or $\bot$ for abstention when permitted. Define the false-positive rate (FPR) and false-negative rate (FNR) by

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

The subscripts on the probability expressions identify their denominators. The false-positive rate concerns known-class encounters, whereas the false-negative and true-positive rates concern target encounters. In [Figure 2.1](#f14), the target denominator changes from five objects in Panel B to four in Panel C because the evaluator's true class changes, not because a detector has been added or removed.

Under uniform encounters and binary any-match decisions, Panel B of [Figure 2.1](#f14) has $TPR=3/5$ and $FPR=0$. Panel C has $TPR=2/4$ and $FPR=1/4$. These are exact conditional rates for the specified worlds, not estimates obtained from the education observations.

For systems that abstain, report the probabilities of all three terminal decision states separately within each class. Do not count abstentions as successful classifications or silently exclude them when comparing error rates.

Recognition coverage is the proportion or encounter probability of a specified class matched by the raw recognition predicate. When a match is exactly the event that produces a final target prediction, target recognition coverage equals the true-positive rate, and known-class recognition coverage equals the false-positive rate.

This correspondence does not require every nonmatch to receive a known-class prediction: a nonmatch may instead produce abstention. In general, recognition coverage and final decision rates must be reported separately when their underlying events differ.

Equal recognition coverage does not necessarily imply equal false-positive rates, decisions, losses or costs. [Chapter 6](06-architecture-economics.md) develops the lifecycle comparison.

## 2.4 A matched-state identity {#sec-2-4}

A detector construction method is not itself the deployed recognition mechanism. Once construction is complete, operational behavior is determined by the state and rules available to the deployed system.

Consider two implementations that prepare a lookup table for an operational service. One constructs the table by generating candidates and rejecting unsuitable entries. The other computes the same entries directly. If they install exactly the same table, index, ordering and associated state, and subsequently execute the same operations on the same inputs, the service cannot behave differently merely because the tables were constructed differently.

The construction processes may nevertheless require very different amounts of time, memory or information. Their later behavior may also differ if they retain different information or use different procedures when updating the table.

The following identity makes the conditions for downstream equivalence explicit.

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

This is a conditional identity, not a claim that all negative-selection and direct-recognition systems are equivalent. [Chapter 3](03-representation.md) and [Chapter 4](04-construction.md) examine particular representation and construction equivalences drawing on Esponda et al. (2004), D'haeseleer et al. (1996), and Elberfeld and Textor (2011).

A comparison can therefore have several different strengths:

- Equal recognition predicates establish equal raw recognition on the modeled objects.
- Equal decision policies with matched observations, decision-relevant state and random inputs establish equal decisions.
- Equal complete states and operational rules establish equal downstream behavior and costs under matched conditions.

When complete state matching is unnecessary or infeasible, compare the actual decisions, errors, abstentions and resources rather than claiming this stronger equivalence.

## 2.5 Direct one-class learning as a comparator {#sec-2-5}

Learning from normal observations without representative target examples is not distinctive to negative selection.

Schölkopf et al. (1999, technical report §2, pp. 2–5, and §3, pp. 5–7) develop a direct method for estimating a region containing most of an underlying distribution's probability mass. Their method is a one-class support vector algorithm.

The approach maps observations into a feature space and fits a regularized separating hyperplane relative to the origin. In the original object space, the resulting boundary can be nonlinear.

In the notation of this book, its decision score has the form

$$
f(x)=\sum_{j=1}^{n}\alpha_j k(s_j,x)-\rho,
$$

where $k$ is a kernel, $\alpha_j$ are fitted coefficients and $\rho$ is a fitted offset.

The coefficients are found by constrained quadratic optimization. The score is computed from the training observations with nonzero coefficients, without constructing a repertoire of negatively educated detectors (Schölkopf et al., 1999, technical report §3, Eqs. 5–13).

In programming terms, the fitted model stores information derived from selected training observations and uses it to compute a score for a new object. The kernel supplies inner products in the chosen feature space, allowing the model to express a potentially richer recognition rule than direct comparison in the original input representation.

The score is not itself a probability that the object belongs to either class. A decision rule determines which scores are interpreted as known-class membership.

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

Third, learning a region that contains most normal probability mass does not establish its coverage of the target class. The indistinguishability example in [§2.2](#sec-2-2) applies to both approaches.

The method of Schölkopf et al. (1999) establishes a substantive direct alternative, not a universal performance ranking. For the finite model in [Chapter 8](08-model-system.md), exact direct constraint checks provide the primary matched-language comparator. A kernel-based model is relevant only when its additional representational flexibility addresses a specified comparison question.

[Appendix C, §C.5.2](appendix-c-scientific-evidence.md#sec-c-5-2), identifies the statistical results and assumptions in the original technical report, including the limits of interpreting probability-coverage guarantees as operational recognition performance.

## What this means in practice {#practical-meaning}

Suppose you want to recognize unusual behavior in a system, but all you have are examples of ordinary behavior. You have a useful starting point, but not a complete description of the problem.

The encouraging possibility is that these examples may reveal regularities that extend beyond the individual observations. A suitable recognizer can exploit those regularities when it encounters something new. Negative education is one way of using this information.

Before choosing an algorithm, think carefully about what your system can observe, which properties distinguish acceptable behavior from behavior of interest, and what additional assumptions you are willing to make.

Also decide what a recognition event should mean. An unfamiliar observation might justify further investigation rather than immediate rejection. In some applications, this is already a useful outcome.

The central lesson is that better recognition often begins with a better formulation of the problem. Additional observations, a more informative representation, or a different decision policy may accomplish something that a larger collection of detectors cannot.

This applies to negative selection just as it does to other learning methods.

