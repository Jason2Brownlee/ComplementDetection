---
title: "Chapter 5: Coverage, tolerance, and learning"
weight: 50
---

*What determines whether surviving detectors recognize useful targets without incorrectly recognizing known objects?*

A collection of educated recognizers can respond usefully to unfamiliar objects, particularly when the recognition mechanisms capture properties shared by many objects. But surviving education is only the beginning. Useful recognition depends on what the detectors can distinguish, which candidates are obtained, and whether education prepares them for the encounters that matter.

## 5.1 Surviving is not detecting {#sec-5-1}

Consider a system that has successfully obtained its requested repertoire. Every retained detector has passed the education tests. Does this mean that the system will recognize the objects we want it to recognize?

Return to the object-space recognition map in [Figure 2.1](02-formal-problem.md#f14). Passing education establishes a property of a detector: its support does not intersect the education observations. Useful recognition is a different property: the support must contain objects that the system needs to recognize.

A detector whose support is empty illustrates the distinction immediately. It cannot violate strict tolerance, but it cannot contribute to recognition either.

Even with complete knowledge of the known class, the recognition language may be incapable of describing some targets without also recognizing known objects. To separate this representational limitation from the effects of construction and deployment, first consider every truly valid detector that the language permits.

Under exact knowledge of $S$, the maximum sound detection region of the language is

$$
T^*=\bigcup_{d:A_d\cap S=\varnothing}A_d\subseteq T.
$$

Because $X$ is finite, the region $T^*$ can be covered by a finite repertoire in principle: for each object in $T^*$, choose one truly valid detector that recognizes it. The union of these detector supports is exactly $T^*$.

This establishes the attainable recognition boundary of the language when detector access, construction, storage and deployment are unrestricted. Perfect sound recognition is possible under those conditions precisely when $T^*=T$.

The union in this definition combines the supports of all truly valid detectors. Each target belongs to this region if at least one detector in the language can recognize it without violating true tolerance.

The definition establishes what the language makes possible, not what a particular construction process has achieved. It also concerns true validity rather than merely passing the available education tests. A sample-valid detector may recognize an unseen known-class object, as Panel C of [Figure 2.1](02-formal-problem.md#f14) illustrates.

### Where recognition can fail

A missed target does not identify the cause of the failure. [Table 5.1](#table-5-1) distinguishes the stages at which useful recognition can become unavailable.

###### Table 5.1 — Distinct causes of recognition holes {#table-5-1}

| Type of hole | What prevents sound recognition? | What would need to change? |
|---|---|---|
| Structural | No truly valid detector in the language recognizes the object. | Recognition language, observation access or tolerance requirements |
| Proposal | A truly valid matching detector exists, but the proposal law assigns zero probability to generating such a detector. | Candidate-generation or access mechanism |
| Finite-repertoire | A truly valid matching detector has positive proposal probability, but the constructed repertoire contains no matching detector. | Repertoire composition or construction effort |
| Deployment | A useful retained detector exists but is unavailable, or cannot obtain its required observations, during the encounter. | Deployment, availability or observation arrangements |

Structural holes are precisely the objects in $T\setminus T^*$. Enlarging a repertoire within the same language while preserving true tolerance cannot remove them.

The distinctions can be seen in the complete-exposure example in Panel B of [Figure 2.1](02-formal-problem.md#f14). Detector a recognizes $\{110,111\}$ and detector b recognizes $\{010,110\}$.

The target $001$ is a structural hole: neither truly valid detector recognizes it. If the generator is restricted to proposing a, then $010$ becomes a proposal hole. If both detectors can be proposed but a finite repertoire happens to contain only copies of a, then $010$ is instead a finite-repertoire hole. If b is retained but cannot examine an encounter with $010$, that encounter exhibits a deployment hole.

In the last three cases, the recognition language and its maximum sound detection region remain unchanged. What changes is access to the recognition capabilities permitted by that language.

These distinctions concern sound recognition. A detector that is sample-valid but not truly valid may recognize a structural hole at the cost of violating true tolerance. Apparent coverage gained by allowing such detectors is not an enlargement of $T^*$.

A particularly important structural limitation arises when the distinction between known and target objects depends on a relationship between features rather than on the individual feature values. [Figure 5.1](#f06) isolates this problem using two bits.

###### Figure 5.1 — Structural holes under local matching {#f06}

![A two-by-two object grid with known squares at 00 and 11 and target diamonds at 01 and 10, projected onto two local observations that each contain both known bit values](/ComplementDetection/figures/F06-holes.svg)

*Exact finite counterexample under complete exposure: $S=S_n=\{00,11\}$ and $T=\{01,10\}$. Squares identify observed known objects; diamonds identify targets. Both values occur in the known class at each position, leaving no absent one-bit pattern. The grid indexes complete objects and does not imply a distance metric. Joint observation can distinguish the classes; a truly tolerant one-bit repertoire cannot.*

Read the left panel as four complete objects. Known objects have equal bits, while targets have different bits. Now examine the right panel, which records only the possible known values at each position separately.

Both positions admit both values. A detector that sees just one bit cannot determine whether that bit belongs to an equal-bit or unequal-bit object. Whichever value it recognizes, it also recognizes at least one known object.

Consequently, the truly valid one-bit detector set is empty and $T^*=\varnothing$. No amount of screening or repertoire enlargement can change that result.

A recognizer allowed to examine both bits together can instead distinguish equality from inequality. An exact full-string representation or a direct comparison of the two bits can therefore solve this particular recognition problem. The missing capability was joint observation, not construction effort.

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

For the complete-exposure three-bit example in [Figure 2.1](02-formal-problem.md#f14), $T^*=\{010,110,111\}$. The maximum uniform-target sound coverage is therefore $3/5$, and the minimum miss probability is $2/5$.

The same three recognized objects would not necessarily account for three fifths of real encounters. Uniform coverage counts every target object equally; coverage under $P_T$ instead weights each target by its encounter probability.

If even one structural hole exists, an encounter distribution concentrated on that hole gives zero sound target recognition. Thus there is no positive worst-case coverage guarantee over unrestricted target encounter distributions.

If every truly valid detector covers at most $b>0$ target objects, then a repertoire of $M$ detectors covers at most $Mb$ distinct target objects. Achieving conditional target miss probability at most $P_f$ under uniform target encounters therefore requires

$$
M\geq\frac{(1-P_f)|T|}{b}.
$$

This is a necessary count bound, not a sufficient construction result. Overlap between detector supports may make the required repertoire larger.

The underlying argument is the union bound on the sizes of the supports: the number of distinct objects in a union cannot exceed the sum of the sizes of its constituent sets. Counting objects separately for every detector may count the same object more than once.

In the running example, each of the two valid detectors recognizes two targets, but their combined support contains only three distinct targets because both recognize $110$. Two detectors therefore provide four detector-to-object matches but only three recognized objects.

The bound uses $b$ as an upper limit on support size and $P_f$ as the permitted conditional target miss probability. Since a repertoire contains an integer number of entries, any fractional lower bound on $M$ must be rounded upward. Satisfying the resulting count requirement is not enough to establish feasibility: structural holes or unavoidable overlaps can prevent the desired coverage.

D'haeseleer et al. (1996, §2.4 and Eq. 3) motivate such coverage bounds. When each valid detector has support size $P_m|X|$, the corresponding bound is

$$
M\geq
\frac{(1-P_f)|T|}{P_m|X|}.
$$

Here $P_m$ expresses detector support size as a fraction of the complete object universe. The coverage requirement, however, is conditional on target encounters. The factor $|T|/|X|$ reconciles those two populations under the uniform-target assumption.

Replacing $|T|$ by $|X|$ gives a sparse-known-class approximation rather than a generally valid conditional bound. [Appendix C, §C.3.1](appendix-c-scientific-evidence.md#sec-c-3-1), examines the corresponding normalization issue in D'haeseleer et al. (1996) and distinguishes conditional nonself failure from probabilities defined over the full object universe.

For example, let $X=\{00,01,10,11\}$, let $S=\{00,01,10\}$, and use exact full-string matching. The single detector matching $11$ provides perfect sound target recognition. Here $P_m=1/4$, but four detectors are not necessary.

When evaluating recognition relative to the education set rather than the true known class, use $X\setminus S_n$ as the reference population. Such evaluation can establish sample-relative coverage but must not be reported as true target coverage when $S_n\neq S$.

## 5.2 The probability of recognizing an object {#sec-5-2}

### Coverage from independently sampled survivors

Fix the education sample, detector language and proposal distribution. Let $p=P_D(V_n)>0$ be the survival probability defined in [§4.1](04-construction.md#sec-4-1).

Define the conditional per-object match probability

$$
q(x)=\Pr_{d\sim P_D}(x\in A_d\mid d\in V_n).
$$

The conditioning is important. We are no longer asking how likely an arbitrary generated candidate is to recognize $x$. We are asking how likely a candidate is to recognize $x$ after it has passed education.

The denominator of this conditional probability is the total surviving proposal mass $p$. It depends on the education observations and the proposal law. The numerator is the part of that mass assigned to surviving detectors that recognize $x$.

The quantity $q(x)$ is therefore specific to an object and a particular conditional sampling law. It is not a probability that the object belongs to the target class.

For a completed repertoire containing $M$ independent surviving draws with replacement, the probability that every retained detector misses $x$ is $(1-q(x))^M$. Consequently,

$$
\Pr(h_R(x)=1)=1-(1-q(x))^M.
$$

It is easier to calculate the probability of complete failure than to enumerate all the ways a repertoire might succeed. Each independently retained detector misses $x$ with probability $1-q(x)$. All $M$ must miss for the repertoire to fail. Subtracting that joint miss probability from one gives the probability of at least one match.

This is a probability over possible constructed repertoires. Once a particular repertoire has been constructed and fixed, its raw recognition predicate is deterministic under the matching and availability assumptions used here.

Under the binary match-as-target policy of [Chapter 2](02-formal-problem.md), the expected class-conditional rates are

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

### Reading recognition probabilities from the running example

Return to Panel B of [Figure 2.1](02-formal-problem.md#f14). Under the uniform proposal law, conditioning on survival makes the two retained candidate identities, a and b, equally probable.

An object belonging to neither support has conditional match probability zero. An object belonging to just one support has probability one half. The object $110$, belonging to both supports, has probability one, as summarized in [Table 5.2](#table-5-2).

###### Table 5.2 — Recognition probabilities under complete exposure {#table-5-2}

| Objects | True class under complete exposure | Matching valid identities | $q(x)$ | Recognition probability with two independent surviving draws |
|---|---|---|---:|---:|
| 000, 011, 101 | Known | None | 0 | 0 |
| 001, 100 | Target | None | 0 | 0 |
| 010 | Target | b | $1/2$ | $3/4$ |
| 110 | Target | a, b | 1 | 1 |
| 111 | Target | a | $1/2$ | $3/4$ |

The overlapping supports make $110$ particularly easy to recognize under this sampling law: every surviving draw recognizes it. Recognizing $010$ or $111$ depends on whether the corresponding detector identity occurs in the repertoire.

The two structural holes remain invisible regardless of repertoire size. The integrated calculation in [§7.4](07-conditions.md#sec-7-4) uses these same recognition capabilities to connect representation size, construction effort and expected target coverage.

Now consider the explicitly incomplete-exposure variant in Panel C of [Figure 2.1](02-formal-problem.md#f14). The true known class additionally contains $010$, but the education observations, candidate language and proposal law remain unchanged.

Every value of $q(x)$ in [Table 5.2](#table-5-2) remains exactly the same. What changes is the interpretation of recognition: matching $010$ now constitutes a false positive under the binary match-as-target policy.

With two independent surviving draws and uniform encounters within each true class, the expected target recognition rate becomes $(0+0+1+3/4)/4=7/16$. The expected false-positive rate becomes $(3/4)/4=3/16$.

The class denominators are now both four. These values differ from the complete-exposure example even though the learner's recognition mechanism is unchanged.

This is an exact analytical illustration of the information limitation in [Chapter 2](02-formal-problem.md). The available education information determines the constructed recognition behavior, but need not determine whether that behavior is correct.

For a fixed class encounter distribution, let $F(M)$ denote its expected miss probability. Then

$$
F(M)=\mathbb E_x[(1-q(x))^M].
$$

For the finite universe used here,

$$
\lim_{M\to\infty}F(M)=\Pr_x(q(x)=0).
$$

Increasing repertoire size can reduce finite-sampling misses but cannot recognize objects having zero conditional match probability. Objects with positive $q(x)$ are eventually recognized with probability approaching one, while objects with zero $q(x)$ remain inaccessible under the specified sampling law.

For $M\geq1$, the reduction in expected miss probability obtained by adding one independent surviving draw is

$$
F(M)-F(M+1)
=\mathbb E_x[q(x)(1-q(x))^M].
$$

This follows by subtracting the two miss-probability expressions. The improvement is nonnegative, and it cannot increase as $M$ grows. Additional independent draws therefore give diminishing returns under the fixed conditional sampling law and encounter distribution.

The reason is that the added detector must recognize an object that every preceding detector has missed. Easily recognized objects soon contribute little additional coverage, while completely inaccessible objects never contribute any.

When sampling truly valid rather than merely sample-valid detectors, structural holes necessarily have zero match probability. Proposal restrictions can create additional zero-probability objects.

Saturation is not itself evidence of good recognition. A repertoire may saturate at low target coverage because of structural or proposal holes. It may also increasingly recognize unseen known objects if its retained detectors are only sample-valid. The consequences for the two classes must be examined separately.

### An exact incomplete-exposure example

Return to the correlated-bit world in [Figure 5.1](#f06), with $S=\{00,11\}$, one-bit detectors and education restricted to $S_n=\{00\}$.

Uniform proposals conditioned on survival select either the detector matching 1 at the first position or the detector matching 1 at the second position.

[Table 5.3](#table-5-3) gives the resulting conditional match probabilities for all four objects.

###### Table 5.3 — Conditional recognition under incomplete exposure {#table-5-3}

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

Notice that the two classes behave differently. The targets $01$ and $10$ each require a particular retained identity, while the unseen known object $11$ matches every possible surviving identity. Even a one-entry repertoire necessarily recognizes $11$.

Adding more sampled survivors improves the chance of obtaining both target-recognition capabilities, but cannot restore tolerance to $11$. Complete education restores tolerance only by eliminating those capabilities altogether in this restricted language.

The problem is not that education has failed to discover a sufficiently large repertoire of sound one-bit recognizers. No such recognizers exist. Incomplete education has instead allowed recognizers that appear useful when evaluated against the sample but violate the true class boundary.

This is why target coverage, false alarms and the assumed observation language must be considered together.

### Exposure and generalization

For a fixed candidate detector, let

$$
a_d=P_E(A_d)
$$

be its probability of matching an education observation.

The quantity $a_d$ weights the detector's support using the education distribution. It need not equal the fraction of all objects in that support, or the probability of matching an operational known-class encounter.

Each new independent education observation is an opportunity to discover that this detector violates sample tolerance. A detector whose support contains frequently presented objects is tested more effectively by the education process than one whose support contains rarely presented objects.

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

In software terms, passing a test suite says most about the behaviors exercised by that suite. A large collection of repeated or narrowly distributed tests may provide little evidence about a behavior that occurs elsewhere in operation.

The survival formula describes the candidate's exposure to the education process. It does not provide a generalization guarantee against a different encounter distribution.

For a finite detector language, independent exposure with full support on the finite known class eventually reveals every known object with probability one. In that limit, sample validity converges to true validity. Structural and proposal holes can nevertheless remain.

### More education need not reduce conditional match probabilities

For nested education samples, the sample-valid set can only shrink. Hence the exhaustive sample-valid recognition region can only shrink.

But $q(x)$ is normalized by the surviving proposal mass. Both its numerator and denominator may decrease, so the conditional probability need not decrease.

Think of education as removing entries from a candidate pool. Removing detectors that do not recognize a particular object can increase the relative frequency of the remaining detectors that do recognize it, even though no new recognition capability has been created.

For example, change the true known class to $S=\{00,01\}$ while retaining uniform one-bit proposals. The language contains four candidate identities: matching zero or one at either of the two positions.

After education on $00$ alone, the two detectors matching value 1 survive. Only the detector matching 1 at the first position recognizes target $10$.

After adding the known object $01$ to education, the detector matching 1 at the second position is eliminated. The first-position detector remains valid, producing the comparison in [Table 5.4](#table-5-4).

###### Table 5.4 — Conditional match probabilities as education changes {#table-5-4}

| Education observations | Surviving proposal mass $p$ | Surviving proposal mass recognizing $10$ | Conditional match probability $q(10)$ |
|---|---:|---:|---:|
| $\{00\}$ | $1/2$ | $1/4$ | $1/2$ |
| $\{00,01\}$ | $1/4$ | $1/4$ | 1 |

The numerator of the conditional probability is unchanged, but its denominator has been halved. Every surviving draw now recognizes $10$.

Meanwhile, the exhaustive sample-valid recognition region has shrunk from $\{01,10,11\}$ to $\{10,11\}$. Additional education has removed a false-match capability without removing the detector that recognizes $10$.

Thus additional education can reduce the exhaustive recognition region while improving detection by a fixed-size sampled repertoire. There is no contradiction: exhaustive recognition and the conditional distribution over surviving detectors are different quantities.

Neither sample size, survivor count nor surviving detector fraction alone determines operational recognition quality.

### Allocating finite recognition resources

A repertoire may contain enough detectors to recognize every target and still allocate its recognition capacity poorly. The relevant distinction arises when recognition depends on which detector is available or queried, rather than on exhaustive access to every retained detector.

For example, a collection of recognizers might be distributed among operational agents, or a system might examine only one recognizer during each processing opportunity. In these settings, having a suitable recognizer somewhere in the repertoire does not establish how quickly an encounter will reach it.

The construction question asks which valid identities are retained. The allocation question asks how the available recognition resources are distributed among those identities. The operational decision policy determines what the system does with the resulting recognition events.

The following example isolates allocation by assuming a persistent target, a fixed repertoire and independent random querying. It is an analytical policy model, not an assumption that biological receptors or practical monitoring systems literally perform these queries.

Mayer et al. (2015, p. 5951, Eq. 1 and Fig. 1) develop a complementary perspective in which a finite receptor population is allocated to minimize the expected cost of delayed pathogen recognition. Their objective depends on the encounter distribution, cross-reactivity and the harm associated with delayed recognition.

For a computational specialization, let $w(d)$ be the probability of selecting detector identity $d$ during an operational recognition attempt. These weights describe deployment or querying, not the candidate proposal distribution $P_D$.

For a fixed repertoire and binary matching, the probability of recognizing object $x$ on one such attempt is

$$
q_w(x)=\sum_d w(d)m(d,x),
$$

where the weights are nonnegative, sum to one and are supported on retained detector identities.

This quantity corresponds to the recognition coverage used by Mayer et al. (2015) when receptor–antigen recognition is specialized to a binary matching predicate. It need not equal the conditional proposal match probability $q(x)$ or the exhaustive repertoire predicate $h_R(x)$.

The three quantities answer different questions. The conditional proposal probability $q(x)$ concerns the identity obtained through construction. The weighted probability $q_w(x)$ concerns the detector selected during operation. The exhaustive predicate $h_R(x)$ asks whether any retained detector recognizes the object at all.

An object may therefore have exhaustive recognition value one while having a small probability of recognition on any particular operational attempt.

Suppose a persistent target object is tested against independently selected detectors until a match occurs. For $q_w(x)>0$, the number of tests to recognition has a geometric distribution with mean $1/q_w(x)$.

For a supplied target encounter law, define its positive-probability support as

$$
T_+=\{x\in T:P_T(x)>0\}.
$$

The expected number of tests per target encounter is therefore

$$
L(w)=\sum_{x\in T_+}\frac{P_T(x)}{q_w(x)}.
$$

For each target, the reciprocal of its per-attempt recognition probability gives the expected number of attempts required to recognize it. The encounter probability then weights that delay by how frequently the target occurs.

The objective is an average of reciprocals, not the reciprocal of an average recognition probability. A poorly recognized target can incur a large delay even when the overall fraction of successful recognition attempts appears favorable.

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

[Table 5.5](#table-5-5) compares the resulting allocation with alternative allocations.

###### Table 5.5 — Resource allocation and expected query counts {#table-5-5}

| Allocation | Entries for frequent target | Entries for rare target | Expected tests |
|---|---:|---:|---:|
| Uniform | 10 | 10 | 2.0 |
| Proportional to encounter frequency | 18 | 2 | 2.0 |
| Minimum expected test count | 15 | 5 | 1.6 |

The difference between the proportional and optimized allocations is particularly informative. Assigning 18 entries to the frequent target makes it very easy to recognize, but leaves the rare target with only a one-in-ten chance on each attempt. The resulting expected delay on rare encounters is large enough to offset the improvement on frequent ones.

The minimum-delay allocation transfers three entries from the frequent target to the rare target. It reduces the rare target's mean waiting time substantially while increasing the frequent target's waiting time only modestly.

This is an example of diminishing returns to recognition resources. When a target already has a high recognition probability, increasing that probability further produces a relatively small reduction in its expected waiting time. Allocating the same resource to a poorly recognized target can have a larger effect.

All three repertoires have the same size, satisfy true tolerance and recognize the complete target class under exhaustive access. Their expected recognition delays differ under the specified operational policy.

The result illustrates the square-root allocation described by Mayer et al. (2015, pp. 5951–5952 and Table 1). Allocating resources in proportion to threat frequency need not minimize recognition delay, because additional resources can provide diminishing improvements for already well-recognized targets.

[Appendix A, §A.6](appendix-a-mathematical-foundations.md#sec-a-6), derives the general square-root allocation for the corresponding non-cross-reactive computational model with continuously divisible querying resources. It also explains why that result cannot automatically be used for overlapping detector supports or discrete deployment constraints.

Mayer et al. (2015) also show that the preferred allocation depends on the loss function. When the cost of delayed recognition saturates, or when recognition must occur before a specified threshold, the optimum can omit sufficiently low-priority threats.

Cross-reactivity further changes the allocation problem. Receptors recognizing several antigens can reduce the number of distinct receptor types required, and different receptor populations can provide similar functional coverage (Mayer et al., 2015, pp. 5952–5954, Figs. 2–4). These are results of the source's specified models, not universal optimality claims for negatively educated detectors.

In the computational setting, broader target supports can improve recognition opportunities, provided the tolerance requirements remain satisfied. Overlapping supports may provide useful repeated recognition opportunities or redundancy, but can also consume capacity that would otherwise serve poorly recognized targets.

The allocation problem is distinct from constructing valid detectors. The example assumes exact tolerance, a supplied target encounter law and a particular random-query policy. None follows from normal-only education.

The expected test count is conditional on target encounters; it is not a complete classification-loss measure. Normal encounters require a separate clearance or deadline rule, and a direct indexed classifier may avoid repeated random querying altogether.

This is an analytical illustration, not an additional executable model or experimental result. It establishes that equal repertoire size and exhaustive recognition coverage need not imply equal recognition delay.

[Appendix C, §C.7.1](appendix-c-scientific-evidence.md#sec-c-7-1), examines the broader allocation model, including its cross-reactivity assumptions, cost-function dependence and the distinction between an optimum and the ability of population dynamics to reach it.

We have now seen that a collection of recognizers is more than a collection of acceptable candidates. Its usefulness depends on what those candidates recognize, how their capabilities overlap, how often different encounters occur, and which recognizers are available to examine them. This gives us several ways to improve a system besides simply making the collection larger. It also helps us distinguish problems that additional recognizers can solve from those that require a different recognition mechanism or better information.

## 5.3 Limits of replication and calibration {#sec-5-3}

### Independent repertoires

Fix the education sample, proposal law and deployment conditions.

One possible response to incomplete repertoire coverage is to construct several independent repertoires and accept recognition from any of them. This can provide additional opportunities to recognize an object, but the improvement depends on why the original repertoire missed it.

The key distinction is between independent attempts to recognize the same object and independent encounters with potentially different objects.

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

The order of the probability calculation matters. First fix an encountered object and calculate the probability that every repertoire misses that object. Then average those probabilities over the encounter distribution.

Raising the average miss probability to the power $k$ would instead behave as though the difficulty of the object were independently resampled for every repertoire. That is not the operational situation being modeled.

Jensen's inequality expresses this distinction mathematically: averaging the powers $f(x)^k$ gives a value at least as large as taking the same power of their average. For $k>1$, equality requires the miss probability to be constant across objects with positive encounter probability.

For example, suppose half of the target encounter probability is assigned to objects that are always recognized and half to structural holes. Then

$$
F_1=\frac12,\qquad F_k=\frac12
$$

for every positive $k$, rather than $F_k=2^{-k}$.

For a particular object with $0<f(x)<1$, independent replication does reduce its miss probability exponentially. Objects with $f(x)=1$ remain undetected.

Shared random education, shared environmental limitations and correlated deployment failures can introduce further dependencies. Condition on the relevant shared variables before multiplying failure probabilities.

D'haeseleer et al. (1996, §§1 and 4.5) motivate independently generated distributed repertoires, while §2.4 of that source recognizes structural holes. Replication cannot remove these holes without changing the recognition language, accessible observations or tolerance requirements.

Replication can also increase false alarms when a match by any repertoire produces an alert. It is therefore not sufficient to report only the reduction in target misses.

Replication is consequently a possible remedy for finite-repertoire uncertainty and some availability limitations, not a general remedy for inadequate recognition. A useful comparison should include enlarging a single repertoire, constructing for coverage, changing proposal access and using direct or compiled recognition where these alternatives are feasible.

If multiple independently constructed repertoires simply concatenate independent surviving entries under otherwise identical recognition conditions, their combined any-match predicate has the same distribution as that of a single repertoire containing the same total number of independent surviving entries. Any additional benefit of distributed replication must therefore come from relevant differences in access, availability, deployment or other operational conditions.

### Calibration with known-class observations

Representative held-out known-class observations can estimate operational false alarms. For a fixed binary classifier evaluated on $v$ independent observations from $P_S$, the number of false alarms has a binomial distribution with parameters $v$ and its true false-positive rate.

Even zero observed false alarms does not establish a zero population false-positive rate.

A classifier can have a small but nonzero probability of raising an incorrect alert and still produce no alerts in a finite validation sample. The question is how strongly the observed absence of false alarms constrains that unknown probability.

This is a statistical question about future encounters from the specified known-class distribution, rather than a proof that every member of the known class is tolerated.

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

The bound is obtained by asking which hypothetical false-positive rate would make the observed zero-alarm outcome occur with probability $\delta$. For $v\geq1$ independent validation encounters and $0<\delta<1$, that boundary is the value satisfying $(1-\alpha_U)^v=\delta$.

A larger false-positive rate would make the zero-alarm outcome even less probable. This provides the one-sided confidence procedure; it does not assign a posterior probability to the unknown false-positive rate.

Thus observing no false alarms in 100 encounters provides useful but limited evidence. It does not establish perfect tolerance, and substantially more validation may be required for an application with a very small permitted false-alarm rate.

This calculation requires a fixed classifier independent of the validation sample. If validation observations are used to select thresholds, representations or repertoires, use separate evaluation data or an appropriate selection-adjusted analysis.

The bound concerns $P_S$, not every member of the known class. It does not automatically transfer to another encounter distribution.

### Target performance remains unidentified

Normal-only calibration cannot establish recognition performance against arbitrary target distributions.

Even a classifier that never raises a false alarm could achieve this result simply by never recognizing anything. Known-class validation constrains inappropriate recognition, but cannot by itself determine whether appropriate recognition occurs.

The distinction is fundamental to the evaluation of both complementary and direct recognition methods. A target-performance claim requires information about the targets, or assumptions connecting their recognition-relevant properties to the available known-class information.

[§2.2](02-formal-problem.md#sec-2-2) demonstrates the underlying information limitation through an exact indistinguishability example. The same limitation applies to direct one-class methods such as the method of Schölkopf et al. (1999) discussed in [§2.5](02-formal-problem.md#sec-2-5) of this book.

Target examples used to choose a threshold, matching width, self-radius or detector language provide additional information, even when candidate education itself uses only known-class observations.

Separate normal-only fitting, parameter calibration and final evaluation. Target-supervised calibration is a legitimate additional-information control, but it is not an equal-information comparison with a method denied those labels.

Without representative target data or justified structural assumptions, report normal-class calibration, the assumed recognition region and the remaining uncertainty about target performance separately.

## 5.4 When does negative education generalize? {#sec-5-4}

A learning mechanism is useful when information obtained from examples improves behavior on other encounters. Negative education can produce such an effect even though it never explicitly teaches a detector which targets to recognize.

The mechanism is shared recognition. Eliminating a detector because it matches one observed known object also removes its recognition capability for every other object in its support.

This can improve tolerance to unseen known objects, but it can also remove recognition of targets. Whether the resulting generalization is useful depends on the relationship between detector supports, education exposure and the true class structure.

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

Read the equation as an accounting identity. Start with all proposal probability assigned to detectors capable of recognizing $x$. Subtract the probability assigned to those matching detectors that failed education. The remainder is the unnormalized surviving recognition mass.

This remainder cannot increase as a fixed candidate pool is subjected to additional education observations under the same proposal law. The conditional probability $q(x)$ can nevertheless increase because the total surviving mass $p$ may decrease more rapidly, as the counterexample in [§5.2](#sec-5-2) demonstrates.

This identity identifies the mechanism of generalization. Exposure to a known object can reduce recognition of an unseen object if the two objects share detectors. Whether this is desirable depends on the true class of the unseen object.

For known-class objects, such shared recognition can extend tolerance beyond the education sample. For targets, education can remove detectors that recognize both target and known-class objects.

Under correctly labeled known-class exposure and strict matching, a truly valid detector cannot be eliminated by education. The lost target recognition therefore comes from detectors that also violate true tolerance. This distinguishes a reduction in unconstrained target coverage from a reduction in achievable sound coverage.

Generalization is therefore a consequence of the geometry induced by detector supports and the education policy. It is not necessarily beneficial.

Here geometry means the pattern of shared memberships in detector supports, not necessarily spatial distance. A useful recognition language places objects that should receive similar treatment into shared supports while permitting enough distinctions between objects that require different treatment.

Highly specific detectors may share too little recognition for education to affect unseen objects. Broad detectors may share recognition so extensively across the two classes that maintaining tolerance removes useful-looking recognition capabilities. Neither extreme is universally preferable.

The following reported sequence-recognition studies illustrate this interaction between matching specificity, education and class structure.

### Evidence from sequence recognition

Wortel et al. (2020) investigate this mechanism using complete repertoires of six-position motifs with aligned contiguous matching.

Their language model distinguishes unseen English strings from Xhosa strings following education on English examples. Intermediate matching thresholds give better discrimination than the extreme thresholds tested (Wortel et al., 2020, §§2.2–2.3, Figs. 3–4).

At the most specific threshold, removing detectors for observed strings does not generalize to distinct strings. At very broad matching thresholds, recognition is shared extensively across classes and education can remove nearly the entire repertoire.

The modeled human and pathogen peptide sequences are more difficult to discriminate because of their shared recognition structure. Randomly selected education peptides produce relatively weak discrimination in these experiments (Wortel et al., 2020, §2.4, Fig. 5).

These results establish favorable intermediate specificity in the studied sequence models, not a universal optimal matching threshold.

An important distinction is the decision score. Wortel et al. (2020) count surviving motifs recognizing each test sequence and assess discrimination partly through the proportion of foreign sequences among the highest-scoring 10% of a balanced test set (Wortel et al., 2020, their Appendix A.5).

For a nonempty complete repertoire and uniform proposals, its normalized recognition count corresponds to $q(x)$ in the notation of this book.

This is not the binary any-match predicate $h_R(x)$. A score can discriminate between two classes even when at least one surviving detector recognizes nearly every object in both classes.

Successful ranking does not, by itself, establish a useful binary operating threshold, low false-alarm rate or complete target recognition.

The distinction is already visible in the recognition map. In the complete-exposure example of [Figure 2.1](02-formal-problem.md#f14), $110$ matches two valid detector identities, while $010$ and $111$ each match one. A recognition count distinguishes these objects even though the exhaustive binary any-match predicate assigns the same result to all three.

A count-based decision rule and an any-match decision rule can therefore obtain different discrimination behavior from exactly the same detector repertoire. When comparing reported learning results, the decision rule must be treated as part of the mechanism being evaluated.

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

The direct representation treats each observed known example as the center of a modeled known neighborhood. An object belongs to the modeled known class if it falls inside at least one of those neighborhoods.

Unlike the earlier recognition maps, this example explicitly assumes a geometric representation and a distance-based neighborhood. The selected radii determine which objects are treated as sufficiently similar to the observations.

Its binary target prediction is membership outside this union.

A sound complementary detector repertoire relative to these balls recognizes only a subset of that complement. Unless it covers the entire complement, the two classifiers need not agree.

Stibor et al. (2005, §§4–6 and Figs. 3–4) describe this difference between filling the modeled target space with detectors and directly representing the known region.

For example, in the Biomedical data experiment using all available normal training observations and self-radius 0.05, the reported direct self-detector detection rate is 88.05%, compared with 40.51% for the variable-sized negative detector method. Both report zero false alarms in that setting (Stibor et al., 2005, Table 2).

These are the authors' reported benchmark results, not independently reproduced measurements. The evaluation includes training observations.

The comparison demonstrates a substantive reason to consider direct recognition: a finite target cover can introduce misses that are absent from direct exclusion of the modeled known region.

This mechanism can be understood without assuming that either representation correctly identifies the true class boundary. First fix the modeled known region $\widehat S$. Direct exclusion recognizes its entire complement. A finite complementary detector collection may recognize only part of that same complement.

The direct approach avoids the additional problem of constructing a complete target cover, provided the modeled known-region membership test is feasible. It does not eliminate errors caused by an inadequate modeled known region.

The reported benchmark comparison is consistent with this distinction, but does not isolate finite-cover incompleteness as the sole cause of the measured performance difference.

The paper also uses both target detection and false-alarm rates to select some radius values (Stibor et al., 2005, §5.2, Eq. 2 and §8.1). Those calibrated settings are not strictly normal-only learning.

The appropriate conclusion is that radius and geometry require justification. The experiments do not establish that all negative-selection methods necessarily require target examples, nor that one-class SVMs universally outperform them.

[Appendix C](appendix-c-scientific-evidence.md), [§C.4.1](appendix-c-scientific-evidence.md#sec-c-4-1) and [§C.5.3](appendix-c-scientific-evidence.md#sec-c-5-3), provides the detailed methodological assessments of these sequence-learning and geometric-recognition studies, including their evaluation conditions, additional information requirements and unresolved source-specific qualifications.

### What is attributable to negative education?

An observed learning effect must be distinguished from an advantage of the construction method.

The surviving match score can be computed from the pre-education recognition mass minus the mass removed by education, without necessarily instantiating every surviving detector. Symbolic or indexed computation of that score is a competing representation when the required structure is available.

Constructively sampling the same conditional survivor law also reproduces the recognition behavior of independent rejection, as established in [§4.2](04-construction.md#sec-4-2).

For r-chunks, the exhaustive direct observed-pattern classifier reproduces the complementary any-match decisions exactly ([§3.2](03-representation.md#sec-3-2)).

Other direct one-class learners can exploit different geometric or statistical assumptions ([§2.5](02-formal-problem.md#sec-2-5)). Their decisions need not agree with the negatively educated repertoire, so compare their actual errors and resource requirements under matched information.

Negative education is therefore a viable learning mechanism under suitable conditions, but its learning capability does not establish a unique computational advantage.

A favorable application requires independently justified class structure, useful detector supports, informative education, acceptable recognition performance and an economical construction and deployment arrangement. [Chapter 6](06-architecture-economics.md) examines the last of these requirements.

The appropriate explanation for a recognition improvement therefore depends on which component in [Table 5.6](#table-5-6) changed.

###### Table 5.6 — Components contributing to recognition improvements {#table-5-6}

| Changed component | Effect to investigate |
|---|---|
| Representation and observation access | Which distinctions and shared supports are possible |
| Education observations and tolerance criterion | Which recognition capabilities are retained or eliminated |
| Proposal law and construction method | Which valid capabilities are obtained and with what probability and cost |
| Repertoire allocation and deployment | Which capabilities are available during an encounter |
| Decision policy | How recognition events become predictions, alerts or unresolved outcomes |

These components can interact, but their contributions should not be conflated. For example, a better decision threshold may improve discrimination without changing education, while a constructive sampler may reproduce the recognition distribution of rejection without performing repeated screening.

Evidence that an educated repertoire learns is therefore not, on its own, evidence that negative education is the preferable way to construct it.

## What this means in practice {#practical-meaning}

One of the most exciting possibilities of negative education is that a recognizer may respond to objects that were never encountered during its construction. A collection of recognizers can therefore prepare for a variety of future encounters without having to enumerate them in advance.

To make this work, we need recognizers whose behavior captures meaningful properties of the problem. We also need education examples that help us eliminate inappropriate recognition without unnecessarily losing useful capabilities.

When evaluating a collection, measure what it recognizes rather than simply how many detectors survived. Where suitable evaluation information is available, examine both its ability to tolerate acceptable behavior and its ability to detect objects of interest.

If something important is missed, investigate why. Perhaps the right detector was not generated, perhaps it was not retained in the deployed collection, or perhaps none of the available detectors can make the required distinction. Each explanation suggests a different improvement.

The useful insight is that recognition quality can be engineered. Candidate generation, education, recognition mechanisms, repertoire composition, and decision policies all provide opportunities for improvement.

Understanding their separate contributions gives us a better chance of building a system that does something useful with the detectors it has acquired.

