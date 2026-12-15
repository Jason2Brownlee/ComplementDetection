---
title: "Coverage, tolerance, and learning"
weight: 50
---

*What determines whether surviving detectors recognize useful targets without incorrectly recognizing known objects?*

## 5.1 Surviving is not detecting

Under exact knowledge of $S$, the maximum sound detection region of the language is

$$
T^*=\bigcup_{d:A_d\cap S=\varnothing}A_d\subseteq T.
$$

Because $X$ is finite, the region $T^*$ can be covered by a finite repertoire in principle: for each object in $T^*$, choose one truly valid detector that recognizes it. The union of these detector supports is exactly $T^*$.

This establishes the attainable recognition boundary of the language when detector access, construction, storage and deployment are unrestricted. Perfect sound recognition is possible under those conditions precisely when $T^*=T$.

Practical attainment of this boundary is a separate question. A detector with empty support survives every education test but recognizes nothing. A sample-valid detector may also recognize an unseen known-class object. Sample tolerance is not true tolerance.

Structural holes are the objects in $T\setminus T^*$: no truly valid detector in the language recognizes them. They cannot be recognized by enlarging a repertoire that remains truly tolerant.

Proposal holes occur when an object belongs to $T^*$ but the proposal law assigns zero probability to generating a truly valid detector that recognizes it. Finite-repertoire holes occur when such a detector is accessible in principle but none is retained. Deployment holes occur when useful retained detectors or their required observations are unavailable at an encounter.

These distinctions concern sound recognition. A detector that is sample-valid but not truly valid may recognize a structural hole at the cost of violating true tolerance.

![Two correlated bits and the structural hole](/ComplementDetection/figures/F06-holes.svg)

*Figure F06. Exact counterexample: $S=\{00,11\}$, $T=\{01,10\}$, with one-bit observations. Each bit value occurs in self at both positions. No sound one-bit target detector exists, even with exhaustive education. Joint observation can distinguish the classes.*

For example, retain the true known class $S=\{00,11\}$ but educate using only $S_n=\{00\}$. The one-bit detectors matching value 1 at either position survive education. Together they recognize both target objects, $01$ and $10$, but also recognize the unseen known object $11$.

The structural holes have not been removed under the soundness requirement. Instead, incomplete education has allowed a repertoire that violates that requirement.

### The maximum achievable sound coverage

For a nonempty target class and an encounter distribution $P_T$, the maximum sound target recognition coverage, ignoring deployment and resource restrictions, is

$$
P_T(T^*).
$$

Under uniform target encounters, the corresponding minimum miss probability is

$$
P_{f,\min}=\frac{|T\setminus T^*|}{|T|}.
$$

The denominator is the target-class size, not the size of the entire object universe.

If even one structural hole exists, an encounter distribution concentrated on that hole gives zero sound target recognition. Thus there is no positive worst-case coverage guarantee over unrestricted target encounter distributions.

If every truly valid detector covers at most $b>0$ target objects, then a repertoire of $M$ detectors covers at most $Mb$ distinct target objects. Achieving conditional target miss probability at most $P_f$ under uniform target encounters therefore requires

$$
M\geq\frac{(1-P_f)|T|}{b}.
$$

This is a necessary count bound, not a sufficient construction result. Overlap between detector supports may make the required repertoire larger.

D'haeseleer et al. (1996, §2.4 and Eq. 3) motivate such coverage bounds. When each valid detector has support size $P_m|X|$, the corresponding bound is

$$
M\geq
\frac{(1-P_f)|T|}{P_m|X|}.
$$

Replacing $|T|$ by $|X|$ gives a sparse-known-class approximation rather
than a generally valid conditional bound. Appendix C, §C.3.1, examines
the corresponding normalization issue in D'haeseleer et al. (1996)
and distinguishes conditional nonself failure from probabilities
defined over the full object universe.

For example, let $X=\{00,01,10,11\}$, let $S=\{00,01,10\}$, and use exact full-string matching. The single detector matching $11$ provides perfect sound target recognition. Here $P_m=1/4$, but four detectors are not necessary.

When evaluating recognition relative to the education set rather than the true known class, use $X\setminus S_n$ as the reference population. Such evaluation can establish sample-relative coverage but must not be reported as true target coverage when $S_n\neq S$.

## 5.2 The probability of recognizing an object

### Coverage from independently sampled survivors

Fix the education sample, detector language and proposal distribution. Let $p=P_D(V_n)>0$ be the survival probability defined in §4.1.

Define the conditional per-object match probability

$$
q(x)=\Pr_{d\sim P_D}(x\in A_d\mid d\in V_n).
$$

For a completed repertoire containing $M$ independent surviving draws with replacement, the probability that every retained detector misses $x$ is $(1-q(x))^M$. Consequently,

$$
\Pr(h_R(x)=1)=1-(1-q(x))^M.
$$

Under the binary match-as-target policy of Chapter 2, the expected class-conditional rates are

$$
\mathbb E_R[TPR]
=\mathbb E_{x\sim P_T}[1-(1-q(x))^M],
$$

$$
\mathbb E_R[FPR]
=\mathbb E_{x\sim P_S}[1-(1-q(x))^M].
$$

The expectation over repertoires is conditional on the fixed education sample. Averaging over random education samples requires an additional expectation.

These identities do not require recognition events for different objects to be independent. They do require independent retained draws for the fixed-object calculation.

Deduplication, adaptive proposals, coverage-oriented construction and incomplete construction can change the repertoire distribution. If $p=0$, the conditional survivor law is undefined; an empty deployed repertoire recognizes nothing.

For a fixed class encounter distribution, let $F(M)$ denote its expected miss probability. Then

$$
F(M)=\mathbb E_x[(1-q(x))^M].
$$

For the finite universe used here,

$$
\lim_{M\to\infty}F(M)=\Pr_x(q(x)=0).
$$

Increasing repertoire size can reduce finite-sampling misses but cannot recognize objects having zero conditional match probability.

When sampling truly valid rather than merely sample-valid detectors, structural holes necessarily have zero match probability. Proposal restrictions can create additional zero-probability objects.

### An exact incomplete-exposure example

Return to the correlated-bit world in Fig. F06, with $S=\{00,11\}$, one-bit detectors and education restricted to $S_n=\{00\}$.

Uniform proposals conditioned on survival select either the detector matching 1 at the first position or the detector matching 1 at the second position.

| Object | True class | Conditional match probability |
|---|---|---:|
| 00 | Known | 0 |
| 01 | Target | 1/2 |
| 10 | Target | 1/2 |
| 11 | Known | 1 |

For uniform encounters within each class and $M\geq1$,

$$
\mathbb E_R[TPR]=1-2^{-M},
$$

$$
\mathbb E_R[FPR]=\frac12.
$$

These are exact analytical predictions, not measured performance.

The expected target coverage approaches one while the false-alarm rate remains one half. Under complete education, no one-bit detector survives and both targets remain structurally undetectable.

### Exposure and generalization

For a fixed candidate detector, let

$$
a_d=P_E(A_d)
$$

be its probability of matching an education observation.

If the $n$ education observations are independent draws from a fixed education distribution, the probability that this candidate survives is

$$
\Pr(d\in V_n)=(1-a_d)^n.
$$

This follows from independence of the exposure tests for that candidate. It does not establish independence between the survival events of different candidates exposed to the same sample.

The expected surviving proposal mass is therefore

$$
\mathbb E_{S_n}[p]
=\mathbb E_{d\sim P_D}[(1-a_d)^n].
$$

Detectors frequently matching the education distribution tend to be removed. However, a detector with $a_d=0$ survives every such test, even if it recognizes known-class objects outside the support of $P_E$.

The relevant operational false-alarm distribution is $P_S$, which need not equal $P_E$.

For a finite detector language, independent exposure with full support on the finite known class eventually reveals every known object with probability one. In that limit, sample validity converges to true validity. Structural and proposal holes can nevertheless remain.

### More education need not reduce conditional match probabilities

For nested education samples, the sample-valid set can only shrink. Hence the exhaustive sample-valid recognition region can only shrink.

But $q(x)$ is normalized by the surviving proposal mass. Both its numerator and denominator may decrease, so the conditional probability need not decrease.

For example, change the true known class to $S=\{00,01\}$ while retaining uniform one-bit proposals. After education on $00$ alone, the conditional probability of matching target $10$ is one half.

After adding the known object $01$ to education, only the detector matching 1 at the first position survives. The conditional probability of recognizing $10$ increases to one.

Thus additional education can reduce the exhaustive recognition region while improving detection by a fixed-size sampled repertoire.

Neither sample size, survivor count nor surviving detector fraction alone determines operational recognition quality.

### Allocating finite recognition resources

A repertoire may contain enough detectors to recognize every target and still allocate its recognition capacity poorly. The relevant distinction arises when recognition depends on which detector is available or queried, rather than on exhaustive access to every retained detector.

Mayer et al. (2015, p. 5951, Eq. 1 and Fig. 1) develop a complementary perspective in which a finite receptor population is allocated to minimize the expected cost of delayed pathogen recognition. Their objective depends on the encounter distribution, cross-reactivity and the harm associated with delayed recognition.

For a computational specialization, let $w(d)$ be the probability of selecting detector identity $d$ during an operational recognition attempt. These weights describe deployment or querying, not the candidate proposal distribution $P_D$.

For a fixed repertoire and binary matching, the probability of recognizing object $x$ on one such attempt is

$$
q_w(x)=\sum_d w(d)m(d,x),
$$

where the weights are nonnegative, sum to one and are supported on retained detector identities.

This quantity corresponds to the recognition coverage used by Mayer et al. (2015) when receptor–antigen recognition is specialized to a binary matching predicate. It need not equal the conditional proposal match probability $q(x)$ or the exhaustive repertoire predicate $h_R(x)$.

Suppose a persistent target object is tested against independently selected detectors until a match occurs. For $q_w(x)>0$, the number of tests to recognition has a geometric distribution with mean $1/q_w(x)$.

For a supplied target encounter law, define its positive-probability support as

$$
T_+=\{x\in T:P_T(x)>0\}.
$$

The expected number of tests per target encounter is therefore

$$
L(w)=\sum_{x\in T_+}\frac{P_T(x)}{q_w(x)}.
$$

If any object in $T_+$ has zero match probability, the expected test count is infinite under this policy.

Targets with zero encounter probability do not contribute to this expectation. They may nevertheless matter if the recognition requirement demands coverage beyond the specified encounter distribution.

The objective measures recognition delay in numbers of tests. Interpreting it as elapsed time additionally requires assumptions about the duration and scheduling of those tests.

Consider an illustrative exact finite world:

$$
X=\{00,01,10,11\},
$$

$$
S=S_n=\{00,01\},
\qquad T=\{10,11\}.
$$

Use exact full-string detectors, so that the two valid detector identities recognize $10$ and $11$, respectively.

Assume a repertoire of 20 entries, with repeated identities permitted. Each operational test selects one entry uniformly and independently with replacement.

Let the target encounter probabilities be $0.9$ and $0.1$, and let $z$ be the fraction of detector entries recognizing the more frequent target.

The expected test count is

$$
L(z)=\frac{0.9}{z}+\frac{0.1}{1-z}.
$$

For $0<z<1$, differentiation gives

$$
L'(z)=-\frac{0.9}{z^2}
+\frac{0.1}{(1-z)^2}.
$$

The second derivative is positive. Setting the first derivative to zero gives the unique minimum at $z=3/4$.

| Allocation | Entries for frequent target | Entries for rare target | Expected tests |
|---|---:|---:|---:|
| Uniform | 10 | 10 | 2.0 |
| Proportional to encounter frequency | 18 | 2 | 2.0 |
| Minimum expected test count | 15 | 5 | 1.6 |

All three repertoires have the same size, satisfy true tolerance and recognize the complete target class under exhaustive access. Their expected recognition delays differ under the specified operational policy.

The result illustrates the square-root allocation described by Mayer et al. (2015, pp. 5951–5952 and Table 1). Allocating resources in proportion to threat frequency need not minimize recognition delay, because additional resources can provide diminishing improvements for already well-recognized targets.

Mayer et al. (2015) also show that the preferred allocation depends on the loss function. When the cost of delayed recognition saturates, or when recognition must occur before a specified threshold, the optimum can omit sufficiently low-priority threats.

Cross-reactivity further changes the allocation problem. Receptors recognizing several antigens can reduce the number of distinct receptor types required, and different receptor populations can provide similar functional coverage (Mayer et al., 2015, pp. 5952–5954, Figs. 2–4). These are results of the source's specified models, not universal optimality claims for negatively educated detectors.

In the computational setting, broader target supports can improve recognition opportunities, provided the tolerance requirements remain satisfied. Overlapping supports may provide useful repeated recognition opportunities or redundancy, but can also consume capacity that would otherwise serve poorly recognized targets.

The allocation problem is distinct from constructing valid detectors. The example assumes exact tolerance, a supplied target encounter law and a particular random-query policy. None follows from normal-only education.

The expected test count is conditional on target encounters; it is not a complete classification-loss measure. Normal encounters require a separate clearance or deadline rule, and a direct indexed classifier may avoid repeated random querying altogether.

This is an analytical illustration, not an additional executable model or experimental result. It establishes that equal repertoire size and exhaustive recognition coverage need not imply equal recognition delay.

Appendix C, §C.7.1, examines the broader allocation model, including its cross-reactivity assumptions, cost-function dependence and the distinction between an optimum and the ability of population dynamics to reach it.

## 5.3 Limits of replication and calibration

### Independent repertoires

Fix the education sample, proposal law and deployment conditions.

Let $f(x)$ denote the probability that one randomly constructed repertoire misses object $x$. Suppose $k$ identically distributed repertoires have conditionally independent recognition outcomes given that object and the fixed conditions.

If a match by any repertoire produces recognition, the combined population miss probability is

$$
F_k=\mathbb E_x[f(x)^k].
$$

By Jensen's inequality,

$$
F_k\geq(\mathbb E_x[f(x)])^k.
$$

For target misses, the expectation is over $P_T$.

Independent construction does not establish independent failures after averaging over objects. The same difficult objects are encountered by every repertoire.

For example, suppose half of the target encounter probability is assigned to objects that are always recognized and half to structural holes. Then

$$
F_1=\frac12,\qquad F_k=\frac12
$$

for every positive $k$, rather than $F_k=2^{-k}$.

For a particular object with $0<f(x)<1$, independent replication does reduce its miss probability exponentially. Objects with $f(x)=1$ remain undetected.

Shared random education, shared environmental limitations and correlated deployment failures can introduce further dependencies. Condition on the relevant shared variables before multiplying failure probabilities.

D'haeseleer et al. (1996, §§1 and 4.5) motivate independently generated distributed repertoires, while §2.4 of that source recognizes structural holes. Replication cannot remove these holes without changing the recognition language, accessible observations or tolerance requirements.

Replication can also increase false alarms when a match by any repertoire produces an alert. It is therefore not sufficient to report only the reduction in target misses.

### Calibration with known-class observations

Representative held-out known-class observations can estimate operational false alarms. For a fixed binary classifier evaluated on $v$ independent observations from $P_S$, the number of false alarms has a binomial distribution with parameters $v$ and its true false-positive rate.

Even zero observed false alarms does not establish a zero population false-positive rate.

If the true false-positive rate is $\alpha$, the probability of observing no false alarms is

$$
(1-\alpha)^v.
$$

Inverting this expression gives the exact one-sided upper confidence bound

$$
\alpha_U=1-\delta^{1/v}
$$

after zero observed false alarms, at confidence level $1-\delta$.

For example, 100 independent normal validation encounters with no false alarms give an upper 95% confidence bound of approximately 2.95%, under these assumptions.

This calculation requires a fixed classifier independent of the validation sample. If validation observations are used to select thresholds, representations or repertoires, use separate evaluation data or an appropriate selection-adjusted analysis.

The bound concerns $P_S$, not every member of the known class. It does not automatically transfer to another encounter distribution.

### Target performance remains unidentified

Normal-only calibration cannot establish recognition performance against arbitrary target distributions.

Section 2.2 demonstrates the underlying information limitation through an exact indistinguishability example. The same limitation applies to direct one-class methods such as the method of Schölkopf et al. (1999) discussed in §2.5 of this book.

Target examples used to choose a threshold, matching width, self-radius or detector language provide additional information, even when candidate education itself uses only known-class observations.

Separate normal-only fitting, parameter calibration and final evaluation. Target-supervised calibration is a legitimate additional-information control, but it is not an equal-information comparison with a method denied those labels.

Without representative target data or justified structural assumptions, report normal-class calibration, the assumed recognition region and the remaining uncertainty about target performance separately.

## 5.4 When does negative education generalize?

Negative education generalizes when exposure to known objects changes recognition of other objects in a useful way. Whether this occurs depends on which objects share detector supports.

### Generalization through shared recognition

For a fixed education sample, define the pre-education match probability

$$
q_0(x)=P_D(\{d:x\in A_d\}).
$$

The unnormalized surviving match probability is

$$
p\,q(x)
=q_0(x)-P_D(\{d:x\in A_d,\ d\notin V_n\}),
$$

when $p>0$.

The second term is the proposal mass of detectors that recognize $x$ but were eliminated during education.

This identity identifies the mechanism of generalization. Exposure to a known object can reduce recognition of an unseen object if the two objects share detectors. Whether this is desirable depends on the true class of the unseen object.

For known-class objects, such shared recognition can extend tolerance beyond the education sample. For targets, education can remove detectors that recognize both target and known-class objects.

Under correctly labeled known-class exposure and strict matching, a truly valid detector cannot be eliminated by education. The lost target recognition therefore comes from detectors that also violate true tolerance. This distinguishes a reduction in unconstrained target coverage from a reduction in achievable sound coverage.

Generalization is therefore a consequence of the geometry induced by detector supports and the education policy. It is not necessarily beneficial.

### Evidence from sequence recognition

Wortel et al. (2020) investigate this mechanism using complete repertoires of six-position motifs with aligned contiguous matching.

Their language model distinguishes unseen English strings from Xhosa strings following education on English examples. Intermediate matching thresholds give better discrimination than the extreme thresholds tested (Wortel et al., 2020, §§2.2–2.3, Figs. 3–4).

At the most specific threshold, removing detectors for observed strings does not generalize to distinct strings. At very broad matching thresholds, recognition is shared extensively across classes and education can remove nearly the entire repertoire.

The modeled human and pathogen peptide sequences are more difficult to discriminate because of their shared recognition structure. Randomly selected education peptides produce relatively weak discrimination in these experiments (Wortel et al., 2020, §2.4, Fig. 5).

These results establish favorable intermediate specificity in the studied sequence models, not a universal optimal matching threshold.

An important distinction is the decision score. Wortel et al. (2020) count surviving motifs recognizing each test sequence and assesses discrimination partly through the proportion of foreign sequences among the highest-scoring 10% of a balanced test set (Wortel et al., 2020, their Appendix A.5).

For a nonempty complete repertoire and uniform proposals, its normalized recognition count corresponds to $q(x)$ in the notation of this book.

This is not the binary any-match predicate $h_R(x)$. A score can discriminate between two classes even when at least one surviving detector recognizes nearly every object in both classes.

Successful ranking does not, by itself, establish a useful binary operating threshold, low false-alarm rate or complete target recognition.

### Education design and information access

Wortel et al. (2020) also investigate whether choosing less redundant known-class education examples can improve generalization.

Its greedy selection procedure uses a large collection of modeled self peptides and selects examples that eliminate many remaining self-reactive motifs. It obtains approximate coverage-oriented education subsets rather than proving global optimality (Wortel et al., 2020, §2.5, Fig. 6 and their Appendix A.3).

Such education improves discrimination in some of the reported peptide experiments. A sampling bias favoring peptides containing relatively rare amino acids also improves the reported discrimination metric (Fig. 7).

The computational implication is conditional: access to informative or less redundant known-class examples can improve the usefulness of education. Obtaining that access and computing the sampling policy are additional requirements.

The optimized subsets use information from a much larger self-peptide collection than the selected education subset alone. A comparison with passive sampling must account for that information access and preprocessing.

Wortel et al. (2020, Fig. 7B) also report discrimination when a randomly reserved group of self peptides is treated as foreign. This is a finite-population experiment in which education is restricted to the remaining group and education examples are excluded from testing.

It does not establish discrimination between identical conditional encounter laws. For any fixed score, if two groups have identical feature distributions under the evaluation conditions, their score distributions are identical. No score-based decision can distinguish them better than those distributions permit.

The authors' proposal that biological thymic presentation exploits a comparable education strategy remains a hypothesis. Their discussion explicitly identifies the absence of direct experimental validation (Wortel et al., 2020, §4).

### Direct geometric recognition as a competing explanation

Stibor et al. (2005) compare variable-sized real-valued negative detectors with a direct method that places known-class recognition regions around observed normal examples.

Let $B(s,r_s)$ denote a ball centered at education observation $s$, with radius $r_s$. The direct method accepts the modeled known region

$$
\widehat S=\bigcup_{s\in S_n}B(s,r_s).
$$

Its binary target prediction is membership outside this union.

A sound complementary detector repertoire relative to these balls recognizes only a subset of that complement. Unless it covers the entire complement, the two classifiers need not agree.

Stibor et al. (2005, §§4–6 and Figs. 3–4) describe this difference between filling the modeled target space with detectors and directly representing the known region.

For example, in the Biomedical data experiment using all available normal training observations and self-radius 0.05, the reported direct self-detector detection rate is 88.05%, compared with 40.51% for the variable-sized negative detector method. Both report zero false alarms in that setting (Stibor et al., 2005, Table 2).

These are the authors' reported benchmark results, not independently reproduced measurements. The evaluation includes training observations.

The comparison demonstrates a substantive reason to consider direct recognition: a finite target cover can introduce misses that are absent from direct exclusion of the modeled known region.

The paper also uses both target detection and false-alarm rates to select some radius values (Stibor et al., 2005, §5.2, Eq. 2 and §8.1). Those calibrated settings are not strictly normal-only learning.

The appropriate conclusion is that radius and geometry require justification. The experiments do not establish that all negative-selection methods necessarily require target examples, nor that one-class SVMs universally outperform them.

Appendix C, §§C.4.1 and C.5.3, provides the detailed methodological assessments of these sequence-learning and geometric-recognition studies, including their evaluation conditions, additional information requirements and unresolved source-specific qualifications.

### What is attributable to negative education?

An observed learning effect must be distinguished from an advantage of the construction method.

The surviving match score can be computed from the pre-education recognition mass minus the mass removed by education, without necessarily instantiating every surviving detector. Symbolic or indexed computation of that score is a competing representation when the required structure is available.

Constructively sampling the same conditional survivor law also reproduces the recognition behavior of independent rejection, as established in §4.2.

For r-chunks, the exhaustive direct observed-pattern classifier reproduces the complementary any-match decisions exactly (§3.2).

Other direct one-class learners can exploit different geometric or statistical assumptions (§2.5). Their decisions need not agree with the negatively educated repertoire, so compare their actual errors and resource requirements under matched information.

Negative education is therefore a viable learning mechanism under suitable conditions, but its learning capability does not establish a unique computational advantage.

A favorable application requires independently justified class structure, useful detector supports, informative education, acceptable recognition performance and an economical construction and deployment arrangement. Chapter 6 examines the last of these requirements.
