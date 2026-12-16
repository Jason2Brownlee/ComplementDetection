---
title: "Chapter 6: Architecture and lifecycle economics"
weight: 60
---

*When can local recognition, preparation and renewal improve the economics of an operating system?*

Preparing recognition capabilities in advance and placing them close to future observations can offer important engineering advantages. Local recognition may reduce communication, distribute computation, and allow a system to respond without consulting a central service for every encounter. Whether these advantages are realized depends on the information available locally and the cost of maintaining useful recognition over time.

## 6.1 Local evidence {#sec-6-1}

The preceding chapters have concentrated on what recognizers can distinguish and how they can be constructed. An operating system introduces another question: where should recognition take place?

Imagine a system whose observations are distributed across several processors. Each processor sees only part of an encounter. One design sends every observation to a central classifier. Another installs recognition mechanisms at the processors themselves and communicates only when their observations provide useful evidence.

The attraction of the second design is that recognition can occur near the information that supports it. A processor may be able to identify a violation without reconstructing the complete object or consulting a central database.

However, local processing does not create information. An observation that is insufficient to distinguish known from target objects remains insufficient regardless of the recognition algorithm used.

Whether local recognition is useful therefore depends on what each location observes, what recognition information has been installed there, how reports are combined, and what final decision the system must produce. These are architectural choices that can be examined independently of the biological inspiration and the method used to construct the recognizers.

### Local witnesses

A local witness is an observation that provides sufficient evidence for a recognition conclusion without requiring the complete object.

Suppose site $i$ observes only $g_i(x)$ for an encountered object $x$. The function $g_i$ describes the information available at that site. It might extract a window from a string, a field from a record, or some other specified feature.

The set $g_i(S)$ contains all observations that the site could receive from members of the true known class. It is the site's projection of the known class, rather than a separate collection of complete known objects.

Under exact knowledge of the known class $S$, a local observation provides sound evidence of target membership whenever

$$
g_i(x)\notin g_i(S).
$$

No known-class object can produce that observation.

Conversely, if $g_i(x)\in g_i(S)$, at least one known-class object produces the same observation. A deterministic predicate using that observation alone cannot flag $x$ without also flagging a known-class object.

The maximum sound recognition region obtainable by combining unrestricted local target predicates through logical OR is therefore

$$
T_{\mathrm{loc}}^*
=\bigcup_i g_i^{-1}
\left(g_i(X)\setminus g_i(S)\right).
$$

Here $g_i^{-1}$ denotes the inverse image of a set of observations.

Each inverse image collects the complete objects that would produce an excluded observation at a particular site. The union collects the objects for which at least one site can provide such a witness.

The expression therefore describes the largest recognition region that sound local predicates could collectively cover under the stated information access. It is an upper boundary on achievable recognition, not a guarantee that a particular finite deployment reaches that boundary.

Equivalently,

$$
T_{\mathrm{loc}}^*
=X\setminus
\bigcap_i g_i^{-1}(g_i(S)).
$$

This is the local-observation specialization of the maximum sound recognition region in [§5.1](05-coverage-learning.md#sec-5-1), assuming that every absent local observation can be represented and all relevant sites are available.

Complete sound target recognition using local witnesses is possible precisely when

$$
S=\bigcap_i g_i^{-1}(g_i(S)).
$$

In this case, the known class can be characterized entirely by the conjunction of its local projection constraints.

The equality says that an object satisfying every local constraint must actually belong to the known class. If additional objects satisfy all the constraints, no individual site can provide a sound target witness for those objects, and combining such witnesses through logical OR cannot recognize them. Combining the underlying observations or using a different aggregation mechanism may nevertheless reveal distinctions that no individual site can establish.

Return to the complete-exposure three-bit example of [§3.2](03-representation.md#sec-3-2) and Panel B of [Figure 2.1](02-formal-problem.md#f14). Imagine that the first site observes the first two bits and the second site observes the last two bits. The known class remains $S=S_n=\{000,011,101\}$.

[Table 6.1](#table-6-1) identifies the observations and available target witnesses.

###### Table 6.1 — Local observations and target witnesses {#table-6-1}

| Encountered object | First site's observation | Second site's observation | Available target witness |
|---|---|---|---|
| 010 | 01: allowed | 10: absent | Second site |
| 110 | 11: absent | 10: absent | Both sites |
| 111 | 11: absent | 11: allowed | First site |
| 001 | 00: allowed | 01: allowed | Neither site |
| 100 | 10: allowed | 00: allowed | Neither site |

The three recognized target objects have at least one locally excluded pattern. The two structural holes have no such pattern. Their local observations are individually compatible with the known class, even though the complete objects are not members of it.

The correlated-bit example of [§5.1](05-coverage-learning.md#sec-5-1) and [Figure 5.1](05-coverage-learning.md#f06) demonstrates this limitation in an even smaller world. When the true known class is $S=\{00,11\}$ and each site observes one bit, both possible values are allowed at both sites. Neither site can soundly recognize either target object using its own observation alone. Joint observation can distinguish the combinations.

These examples show why the relevant question is not simply whether processing can be distributed, but whether the distinctions required by the recognition problem survive the distribution of information. Communication, richer observations or an alternative representation may be necessary.

With incomplete education, replacing $g_i(S)$ by $g_i(S_n)$ establishes sample-relative absence, not true target membership. A locally unfamiliar observation can therefore provide a reason to investigate without establishing a sound target witness.

### Equivalent local mechanisms

A local witness can be implemented in several ways:

- Checking whether an observation violates an allowed-pattern constraint.
- Matching the observation against an explicit complementary detector.
- Looking up the observation in a shared bitmap or compiled predicate.

These mechanisms can produce identical local recognition outcomes.

[Figure 6.1](#f07) illustrates the alternative local recognition mechanisms.

###### Figure 6.1 — Equivalent local recognition mechanisms {#f07}

![Local constraint and local detector architectures](/ComplementDetection/figures/F07-locality.svg)

*Conceptual equivalence under matched local predicates: a direct constraint violation and a complementary detector match supply the same local alert. The figure does not establish a clearance rule, equivalent implementation costs or true tolerance.*

Read the two branches of [Figure 6.1](#f07) as alternative implementations, not as two processing stages that must both be executed. In the upper branch, the observation violates a constraint describing permitted behavior. In the lower branch, the same observation matches a complementary recognizer.

If both mechanisms express the same predicate, the information available to the recipient of the alert is identical. Whether one implementation requires less memory, construction effort or processing remains a separate question.

The distinction between a union and a conjunction matters.

If a known-class database is partitioned as $S=\bigcup_i S_i$, then membership in any partition establishes global membership. Absence from one partition does not establish global nonmembership.

In the absence of routing, indexing or other sufficient information, establishing nonmembership may require checking every partition.

By contrast, when normality requires satisfying a conjunction of necessary constraints, violation of any one constraint establishes failure of that conjunction.

A direct implementation of these constraints has the same local witness property as a complementary implementation.

The communication advantage belongs to the information decomposition and deployment arrangement, not to logical complementation or negative education alone.

### An exact message-accounting example

Consider

$$
X=\{00,01,10,11\},
\qquad S=S_n=\{00\}.
$$

There are two sites. Each observes one bit of the same object. A separate coordinator must produce the final binary classification.

Both sites know their complete local allowed-pattern set, namely $\{0\}$.

The direct method tests whether the observed bit is outside $\{0\}$. The complementary method matches the local detector for value 1.

Both methods produce the same local witness and the same exact global classification.

Compare the three reporting arrangements in [Table 6.2](#table-6-2):

###### Table 6.2 — Alternative reporting arrangements {#table-6-2}

| Arrangement | Site behavior | Coordinator behavior |
|---|---|---|
| Central raw reporting | Each site sends its observed bit. | Classify from the two bits. |
| Local status reporting | Each site sends its binary witness result. | Flag if either result is positive. |
| Local alert-only reporting | Each site sends a message only for a positive witness. | Flag on receipt of an alert; otherwise clear at the deadline under the delivery guarantees below. |

Assume that every encounter is known to all participants, both sites observe their bit, and messages are reliably delivered within a known deadline. The coordinator knows that both sites participate. Encounter synchronization and these delivery guarantees are supplied by the model.

For this example, count one application-level message per report. Assume that both sites complete their scheduled processing without cancellation after an early alert. Exclude setup traffic only because the common schedule and delivery guarantees have already been supplied.

[Table 6.3](#table-6-3) compares the resulting message counts under these assumptions.

###### Table 6.3 — Message counts under matched decisions {#table-6-3}

| Object | Correct decision | Raw or status messages | Alert-only messages |
|---|---:|---:|---:|
| 00 | 0 | 2 | 0 |
| 01 | 1 | 2 | 1 |
| 10 | 1 | 2 | 1 |
| 11 | 1 | 2 | 2 |

Every arrangement produces the same final classification by the deadline.

Let target prevalence be $\pi$, with uniform encounters within the target class. The expected number of alert-only messages per encounter is

$$
(1-\pi)0+
\pi\frac{1+1+2}{3}
=\frac{4\pi}{3}.
$$

The other two specified reporting arrangements send exactly two messages per encounter.

The important difference is not the logical classification but the reporting arrangement. Central reporting communicates observations, local status reporting communicates the results of tests, and alert-only reporting communicates only positive results.

For a known-class encounter in this example, the alert-only arrangement sends no application-level messages. For a target encounter, it sends one or two, depending on how many witnesses exist.

When target encounters are uncommon, the average number of these messages can consequently be small. The system is exploiting the frequency of reportable events under an agreed protocol, rather than obtaining a communication advantage merely by changing the representation from known patterns to complementary detectors.

This is an exact count comparison for the stated protocols, not a communication lower bound or a measured network result.

The savings are available equally to the direct and complementary local methods. Other centralized, routed or hybrid protocols may also improve on unconditional raw reporting.

Local processing additionally requires two local tests per encounter. Raw reporting instead transfers the observations for evaluation at the coordinator. Message counts alone do not establish lower computational or total resource costs.

### Alerting is not clearing

An alert and a clearance have different information requirements.

Receiving a sound local witness can be sufficient to establish target membership. Receiving nothing is more difficult to interpret: the absence of a report does not necessarily establish the absence of a witness.

The alert-only protocol in the preceding example works because its silence has a specified operational meaning. The coordinator knows which encounter is being evaluated, which sites must participate, and when any generated alerts must have arrived. It also knows that the deployed predicates collectively recognize every target object in this particular example.

The situations in [Table 6.4](#table-6-4) illustrate why both recognition and communication matter.

###### Table 6.4 — Interpretation of local reporting outcomes {#table-6-4}

| Situation | What the coordinator can observe | Interpretation |
|---|---|---|
| Known object; all tests completed correctly | Silence | Clearance is justified under the complete example's guarantees |
| Recognizable target; its alert is lost | Silence | A witness exists, but the reporting mechanism has failed |
| Target outside the deployed recognition region | Silence | No witness exists within the deployed predicates |
| Required site does not process the encounter | Silence | The required recognition evaluation is incomplete |

These situations can produce the same observation at the coordinator. Reliable communication addresses reporting failure, whereas sufficient recognition coverage addresses the absence of a witness. Neither property substitutes for the other.

If a site can fail, omit an encounter or lose a message, the coordinator may see the same silence for a normal object and an undelivered target witness.

Without additional information, these cases cannot be distinguished.

Possible remedies include explicit status reports, acknowledgments, failure detection, redundant observations or escalation to another classifier. Their costs must be included.

If the required information is unavailable at the decision deadline, the system may need to abstain rather than issue a justified clearance.

Even with reliable delivery, a nonmatch establishes true known-class membership only if the deployed predicates have sufficient target coverage. Incomplete recognition cannot be repaired by a messaging guarantee.

### Architectural evidence and robustness

Hofmeyr (1999, §§3.1.2–3.1.6, pp. 24–28) develops a distributed recognition framework based on local detection systems, limited memory and shared observations.

The framework models communication as memory sharing between locations. Its scalability criterion requires nonincreasing global error counts and at most linear growth in communication cost as locations are added to a fixed detection problem.

Computational time complexity is explicitly excluded. The analysis also assumes complete known-class training, overlapping observation sets and useful local detection.

The relevant architectural observation can be derived more generally for a fixed evaluation population.

Let $B_i$ denote the set of objects flagged at site $i$. Under an OR aggregation policy, the global alert region is

$$
B=\bigcup_i B_i.
$$

Adding an available local predicate cannot shrink $B$, provided the existing predicates and observation availability are unchanged.

Consequently, target recognition cannot decrease, but known-class false alerts cannot decrease either.

If every local predicate is truly tolerant, their union remains truly tolerant. These properties do not depend on how the local predicates were constructed.

The scalability argument of Hofmeyr (1999) identifies a possible all-to-all memory-sharing burden when local classifiers depend on other locations to correct their errors. It is not a general communication lower bound: routing, replication, indexing and other coordination policies fall outside that particular argument.

Hofmeyr's (1999) robustness criterion also permits partial target detection. It requires the remaining system to avoid false positives and retain some correct target detection after locations are removed. It does not require every target object to remain detectable.

For a particular object $x$, let $w(x)$ be the number of independently removable sites providing a positive witness at its encounter.

Under removal of at most $f$ sites, with all other observations and predicates unchanged, the object is guaranteed to remain flagged precisely when

$$
w(x)>f.
$$

If there are at most $f$ witnesses, removing all witness sites eliminates the alert. Otherwise, at least one remains.

This is a deterministic failure-count result, not an assumption of statistically independent detection.

In the distributed three-bit example, object $110$ has two witnesses, so its alert survives removal of either one of the two sites. Objects $010$ and $111$ each have only one witness and can lose recognition if the corresponding site is removed. Objects $001$ and $100$ have no witnesses to protect.

This distinction separates redundancy from coverage. Replicating or distributing useful recognition information can make an existing distinction more resistant to failure. It does not necessarily enlarge the set of distinguishable objects.

The result also does not cover malicious reports, correlated infrastructure failures or the availability of a final decision service.

### A stronger distributed comparator

Garofalakis and Samoladas (2017, §1, pp. 14:1–14:4) describe geometric monitoring of global conditions over distributed streams.

Suppose local drift states $u_i$ combine to form the global state

$$
z=\sum_i \alpha_i u_i,
\qquad
\alpha_i\geq0,\quad \sum_i\alpha_i=1.
$$

Let $A$ be the admissible global region and let $K\subseteq A$ be a convex safe zone.

Convexity establishes

$$
(\forall i,\ u_i\in K)
\Longrightarrow
z\in K\subseteq A.
$$

The local sites can monitor membership in $K$ without transmitting every update.

However, a local departure from $K$ does not necessarily imply that the global state has left $A$.

For example, suppose the global state is the mean of two scalar local states and the admissible region is $A=(-\infty,1]$. Taking $K=A$, the local states 2 and 0 violate one local constraint, while their global mean is still admissible.

The violation is a reason to coordinate or reevaluate, not necessarily a final target decision.

Garofalakis and Samoladas (2017) therefore supply an established direct architectural alternative based on sufficient local safety conditions and conditional communication.

Its information assumptions differ from normal-only learning: the monitored global condition is specified, and the local monitoring constraints depend on a synchronized reference state.

The paper's safe-zone quality criteria do not themselves establish communication-cost optimality (Garofalakis and Samoladas, 2017, §1, p. 14:4).

The comparison demonstrates that useful local computation and deferred communication are not specific to immune-inspired recognition.

[Appendix C](appendix-c-scientific-evidence.md), [§C.6.1](appendix-c-scientific-evidence.md#sec-c-6-1)–[§C.6.2](appendix-c-scientific-evidence.md#sec-c-6-2), examines the assumptions and limitations of the original distributed detection and geometric monitoring studies, including the scope of their communication and robustness arguments.

## 6.2 Cost accounting over a lifetime {#sec-6-2}

A software engineer choosing between two recognition architectures faces a familiar trade-off: doing more work in advance may reduce the work required later. Building an index, compiling a representation or preparing a repertoire can all move computation away from the encounter-processing path.

However, preparation is only one part of the system's cost. A constructed representation must be installed, stored, evaluated and maintained. Its errors and delays can also have operational consequences.

The appropriate comparison therefore follows each architecture through the same required operating lifetime. Measuring only detector construction can favor a method that is expensive to operate; measuring only encounter processing can favor a method whose preparation or maintenance is prohibitively expensive.

For architecture $a$ and horizon $H$, distinguish five accounting components:

$$
C_a(H)=B_a+D_a+M_a(H)+O_a(H)+L_a(H).
$$

Their meanings are summarized in [Table 6.5](#table-6-5):

###### Table 6.5 — Components of lifecycle cost {#table-6-5}

| Component | Included costs |
|---|---|
| Construction $B_a$ | Initial education, synthesis, preprocessing, calibration and representation construction. |
| Deployment $D_a$ | Initial installation, transfer, replication and configuration. |
| Maintenance $M_a(H)$ | Updating, revalidation, replacement, redistribution and ongoing storage occupancy. |
| Operation $O_a(H)$ | Encounter processing, routine communication, decision aggregation and escalation. |
| Loss $L_a(H)$ | Consequences of wrong decisions, unresolved decisions and harmful delay. |

The terms may be added as a scalar only after compatible units or explicit scenario weights have been supplied.

The equation is an accounting framework rather than a prediction of cost. Its purpose is to prevent a favorable result in one part of the system from hiding expenditure elsewhere.

For example, a representation might require fewer entries but more auxiliary memory, or fewer encounter messages but more local processing. A single numerical total cannot be obtained by adding bytes, messages, seconds and incorrect decisions directly.

The unweighted measurements remain valuable even when no defensible scalar conversion exists. They allow an engineer to determine whether an architecture satisfies separate memory, communication, latency and reliability requirements before attempting to express trade-offs in a common unit.

First retain an unweighted accounting record using measurements such as those in [Table 6.6](#table-6-6):

###### Table 6.6 — Resource and outcome measurements {#table-6-6}

| Resource or outcome | Suggested measurement |
|---|---|
| Construction effort | Proposals, validity queries, matching comparisons and preprocessing operations. |
| Deployment size | Representation bytes, auxiliary state and installed replicas. |
| Storage | Peak bytes per site, total bytes and byte-time where relevant. |
| Communication | Messages and transmitted bytes, separated by phase. |
| Processing and delay | Operation counts, elapsed time and time to final decision. |
| Maintenance | Updates, revalidations, replacement attempts and redistribution traffic. |
| Availability | Time or encounter fraction during which required recognition or decision services are unavailable. |
| Decision outcomes | Class-conditional frequencies of all terminal decisions. |

Count actual resource use once.

For example, the computational and communication costs of constructing a replacement belong to maintenance rather than both initial construction and maintenance. A deployment message should not also be counted as routine encounter communication.

Peak storage, storage occupancy and elapsed time are different measurements, not automatically additive costs.

Likewise, measured delay and a loss caused by that delay must not be given overlapping monetary charges without justification.

The relevant communication boundary must be specified. Local observation acquisition, initial synchronization, acknowledgments, feedback and recovery may themselves require messages.

Reporting no detector-to-detector memory sharing does not establish zero system communication.

### Decision losses

For binary classification with target prevalence $\pi$, let $c_{FN}$ and $c_{FP}$ be the losses associated with false-negative and false-positive decisions.

The expected error loss per encounter is

$$
\mathcal L
=\pi c_{FN}\,FNR
+(1-\pi)c_{FP}\,FPR.
$$

For a policy that may abstain, specify losses for all three terminal decisions in each true class.

The first term accounts for target encounters that are incorrectly cleared. It combines how often target encounters occur, how often they are missed, and the consequence of each miss. The second term performs the corresponding calculation for known-class encounters that are incorrectly flagged.

Two classifiers with the same error count can therefore have different operational consequences. Missing a rare but consequential target may matter more than generating several inexpensive alerts, or the cost of investigating frequent false alerts may dominate. Which situation applies must be established for the application rather than assumed from the recognition mechanism.

Writing $c(y,j)$ for the loss of decision $j$ when the true class is $y$, the corresponding expected loss is

$$
\mathcal L
=\sum_{y\in\{0,1\}}
\Pr(y)
\sum_{j\in\{0,1,\bot\}}
c(y,j)\Pr(\widehat y=j\mid y).
$$

Additional escalation and delay losses may be included if separately defined and not already represented by these terminal losses.

Abstention should not be treated as successful classification.

Neither operational target prevalence nor target errors are generally identifiable from known-class education alone.

### Amortizing preparation

Consider a stationary scalar cost model with $N$ encounters:

$$
C_a(N)=F_a+Nv_a.
$$

Here $F_a$ is the fixed initial cost, and $v_a$ is the total incremental cost per encounter under the chosen accounting weights.

This simplified model assumes that relevant costs are either fixed or linear in the encounter count. Any included maintenance and losses must satisfy that approximation.

Suppose complementary architecture $c$ has a larger fixed cost than direct architecture $d$,

$$
F_c>F_d,
$$

but a smaller incremental cost,

$$
v_c<v_d.
$$

Their real-valued crossover is

$$
N^*=\frac{F_c-F_d}{v_d-v_c}.
$$

The complementary architecture is cheaper for $N>N^*$.

If its incremental cost is no smaller, a larger initial cost cannot be recovered within this stationary model.

[Figure 6.2](#f08) illustrates the lifecycle cost crossover.

###### Figure 6.2 — Lifecycle cost crossover {#f08}

![Illustrative lifecycle cost crossover](/ComplementDetection/figures/F08-lifecycle.svg)

*Hypothetical scalar accounting: $C_d=500+2N$ and $C_c=5000+0.5N$, giving equal costs of 6,500 chosen units at 3,000 encounters. Equal decisions and the cost parameters are assumptions. The curves illustrate amortization, not a measured advantage of educated detectors.*

The vertical intercept of each line in [Figure 6.2](#f08) is its fixed preparation cost. The slope is the additional cost incurred for each encounter. The complementary architecture begins at a disadvantage but accumulates costs more slowly.

In this chosen scenario, preparation costs an additional 4,500 units and each encounter saves 1.5 units. Recovering the additional preparation cost therefore requires 3,000 encounters, as shown in [Table 6.7](#table-6-7).

###### Table 6.7 — Lifecycle cost comparison by encounter count {#table-6-7}

| Number of encounters | Direct architecture | Complementary architecture | Lower total cost |
|---:|---:|---:|---|
| 0 | 500 | 5,000 | Direct |
| 1,500 | 3,500 | 5,750 | Direct |
| 3,000 | 6,500 | 6,500 | Equal |
| 6,000 | 12,500 | 8,000 | Complementary |

These are exact values from the hypothetical cost functions, not empirical measurements.

The example illustrates amortization: a fixed investment is recovered through repeated incremental savings. The general crossover equation divides the additional fixed cost by the saving per encounter, producing an encounter count.

An architecture that is replaced or substantially rebuilt before reaching its crossover may never recover its preparation expenditure. Conversely, a stable, frequently reused recognition mechanism may justify considerable initial work. Both conclusions depend on the cost and lifetime assumptions being appropriate.

The fixed and incremental costs must be estimated against the strongest feasible comparator.

If direct recognition, constructive generation or implicit compilation produces an equally useful state with lower preparation costs, the supposed education advantage may disappear.

[§2.4](02-formal-problem.md#sec-2-4) explains why matched complete operational states cannot yield a downstream advantage attributable solely to their different construction histories.

## 6.3 Change and renewal {#sec-6-3}

Preparation assumes that the resulting recognition mechanism will remain useful long enough to justify its construction. An operating environment may change before this happens.

Consider an educated repertoire on the recognition map. Its detectors were selected to avoid particular known-class observations. If the true known region changes, a previously valid support may now overlap that region. The recognizer itself has not changed, but its validity has.

Other changes have different consequences. A change in the target encounter distribution may alter how often useful detectors are encountered without changing their validity. Loss of a site may remove an existing witness without changing the recognition language. A changed decision requirement may make an otherwise unchanged repertoire inadequate.

[Table 6.8](#table-6-8) distinguishes changes that may require different forms of reassessment.

###### Table 6.8 — Recognition-system changes and reassessment requirements {#table-6-8}

| What changes? | What may need reassessment? |
|---|---|
| True known class | Detector validity and permitted-pattern constraints |
| Education observations | Sample tolerance and the evidence supporting generalization |
| Target encounter distribution | Operational coverage and allocation of recognition resources |
| Observation access or site availability | Which distinctions can actually be made |
| Decision requirements | Acceptable errors, abstentions, delays and resource use |

These cases are related but not interchangeable. Renewal is useful only when it addresses the relevant change with sufficient information. Replacing detectors without obtaining the information needed to identify a changed known class does not guarantee correct adaptation.

### Local renewal in the distributed immune-inspired model

Hofmeyr (1999, §§5.1.1–5.1.5, pp. 72–78) describes several mechanisms for maintaining its distributed intrusion detection system:

- Removing activated detectors that do not receive timely confirmation.
- Generating and tolerizing new detectors from local operational exposure.
- Replacing detectors after finite lifetimes.
- Retaining some confirmed detectors as a form of memory.

The mechanisms address changing normal behavior, incomplete coverage and the recognition of repeated anomalies.

The related ARTIS architecture described by Hofmeyr and Forrest (2000, §§3.3–3.7, manuscript PDF pp. 6–11 and Fig. 4) includes asynchronous detector tolerization, temporal activation, confirmation, finite lifetimes and memory retention.

During local tolerization, an immature detector is exposed to operational observations and is removed if it matches one of them. This exposure can contain both known-class and target observations.

Normal behavior can therefore be missed during education, and target behavior presented during tolerization can cause useful candidates to be rejected. The mechanism depends on the relationship between the education environment and the intended class distinction, not on operational exposure alone.

After maturation, a detector can accumulate matches until an activation threshold is reached. The confirmation mechanism removes activated detectors that do not receive timely confirmation.

This can correct some inappropriate recognition, but absent confirmation need not establish that recognition was incorrect. Delayed feedback, unavailable operators and erroneous judgments can also affect repertoire maintenance.

Human confirmation introduces additional information and operational costs. It is not an equal-information comparison against a static normal-only classifier.

Confirmed detectors can also become memory detectors. Hofmeyr and Forrest (2000, §§3.4 and 3.7) describe enhanced sensitivity for subsequent recognition, a limit on the fraction of memory detectors, and demotion of the least recently activated memory detector when replacement is required.

The memory limit illustrates a resource-allocation trade-off: retaining recognition mechanisms useful for previous encounters can reduce the capacity available for exploring new recognition possibilities.

This is distinct from negative education. Direct adaptive recognition and signature-based mechanisms can also retain useful state, allocate memory and exploit operational feedback.

The reported LISYS experiments illustrating these mechanisms are considered in [§10.2](10-applications.md#sec-10-2).

The architecture also depends on traffic visibility. Hofmeyr (1999, Fig. 5.1 and §7.3, pp. 104–105) identifies the broadcast-network assumption and important limitations of the represented traffic.

### What the existing repertoire can establish

Hofmeyr (1999, §5.1.2, p. 73) identifies a fundamental limitation of educating new detectors using only the current complementary repertoire.

Let

$$
B=\bigcup_{d\in R}A_d
$$

be its current recognition region.

If every retained detector is truly tolerant, then $S\subseteq X\setminus B$.

Suppose no further information about $S$ is available and a new detector $d'$ must be certified tolerant using only this existing known-region approximation.

A sufficient conservative requirement is

$$
A_{d'}\cap(X\setminus B)=\varnothing.
$$

This implies

$$
A_{d'}\subseteq B.
$$

The newly certified detector cannot extend the existing recognition region.

On the recognition map, the existing truly tolerant repertoire establishes that its recognized region contains no known-class objects. It does not establish which of the remaining objects belong to the known class and which are unrecognized targets.

Without further information, conservative certification must treat that remaining region as potentially known. A new detector that extends into it might recognize an additional target, but it might also violate tolerance.

The system can consequently reorganize or replicate recognition that it has already justified. It cannot certify an enlarged sound recognition region merely by testing new candidates against the information represented by its existing coverage.

It may provide a different implementation or additional redundancy, but it does not establish new coverage.

Enlarging sound coverage requires additional information or justified structural assumptions that exclude some possibilities within the previous known-region approximation.

### Direct and complementary repair

Return to the two-site example in [§6.1](#sec-6-1).

Initially, let $S=\{00\}$. Now suppose the true known class expands to

$$
S'=\{00,10\}.
$$

Assume that this change is explicitly and correctly communicated to both construction methods.

The original detector matching value 1 at the first site becomes invalid.

The complementary representation must remove or disable it. The direct representation must permit value 1 at the first site.

The second site's constraint remains unchanged.

Both architectures can perform this repair locally once the change information is available. In a shared bitmap implementation, both can make the same bit update.

This is an exact example of equivalent local maintenance, not a claim that all updates have equal costs.

If the change is not observed or communicated, neither representation is guaranteed to repair itself correctly.

### Renewal has a cost

Detector turnover can vary finite-repertoire coverage across time, but it does not remove structural holes or proposal restrictions established in [Chapter 5](05-coverage-learning.md).

It can also make recognition resources temporarily unavailable during education.

Consider an illustrative single-slot renewal model. A slot is occupied by an active detector for exactly $u$ time units and is then unavailable for $\tau$ time units while a replacement is prepared and validated.

Assume identical repeating cycles, with no overlapping preparation or spare slot.

The active fraction of time is

$$
\frac{u}{u+\tau}.
$$

The unavailable fraction is

$$
\frac{\tau}{u+\tau}.
$$

If each renewal has a chosen scalar resource cost $J$, its long-run contribution to the cost rate is

$$
\frac{J}{u+\tau}.
$$

These expressions are derived by dividing active time, unavailable time and renewal cost by the cycle length.

For example, suppose the slot contains an active detector for nine chosen time units and replacement requires one further time unit. Each complete cycle lasts ten time units, so the slot is active for nine-tenths of the time and unavailable for one-tenth.

If replacement costs 20 chosen resource units per cycle, the renewal cost rate is two resource units per time unit.

These are illustrative accounting values. They show how detector lifetime, replacement duration and replacement expenditure contribute separately to operating behavior.

Preparing a replacement while the old detector remains active could change the availability calculation, but would violate the single-slot, nonoverlapping preparation assumption of this example. Such an architecture would require its own resource accounting.

They are not biological lifetime estimates or reproductions of the stochastic turnover model of Hofmeyr (1999).

More frequent replacement can increase maintenance costs and reduce active availability. Preparing replacements in parallel can reduce downtime, but requires additional resources.

The unavailable fraction is not automatically an encounter miss probability. That relationship depends on encounter timing, alternative recognition mechanisms and the decision policy.

A lifecycle comparison must therefore include the conditions that trigger renewal, the information required to perform it, its resource costs and its effect on recognition during the transition.

## 6.4 Architectural suitability {#sec-6-4}

The engineering attraction of the immune-inspired architecture is now more specific. Recognition may be prepared in advance, installed where useful observations become available, combined across locations, and maintained as the environment changes.

Each mechanism has its own requirements. Local recognition needs informative observations. Alert-only reporting needs a justified interpretation of silence. Amortization needs sufficient reuse and lower incremental costs. Renewal needs information about what has changed, together with the resources required to maintain recognition.

None of these architectural mechanisms requires negative education as its construction method. Direct constraints, indexed recognition, constructive generation, compiled predicates and hybrid architectures can exploit the same opportunities where their information and deployment arrangements permit them.

The relevant comparison is therefore between complete feasible systems, not between isolated biological and conventional mechanisms. No comparative architectural superiority has been established for a consequential real application.

[Chapter 7](07-conditions.md) brings these architectural considerations together with the representation, construction and learning results of [Chapter 3](03-representation.md), [Chapter 4](04-construction.md) and [Chapter 5](05-coverage-learning.md) to form a practical framework for choosing and evaluating recognition systems.


## What this means in practice {#practical-meaning}

A particularly attractive possibility inspired by the immune system is to prepare recognition capabilities before they are needed and distribute them throughout a system.

Consider an application in which many components continuously observe their surroundings. If useful recognition can occur locally, the components may only need to communicate selected events rather than every observation. A local recognizer might also support a timely response when communication with a central service is expensive or unavailable.

This is an opportunity worth investigating in systems with limited bandwidth, energy, or central processing capacity.

The important design question is whether the available local observations are sufficient for the desired decisions. Some distinctions require information from several locations. A lack of local alerts does not necessarily establish that everything is acceptable.

It is also worth considering how often the recognizers will be used and how they will be updated. Expensive preparation may be worthwhile when its results can be reused many times.

Negative education may provide one way to prepare these recognition capabilities. But the architectural idea is valuable in its own right, and we can combine it with whichever construction mechanism best suits the problem.

