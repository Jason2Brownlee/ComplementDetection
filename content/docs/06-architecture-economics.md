---
title: "Architecture and lifecycle economics"
weight: 60
---

*When can local recognition, preparation and renewal improve the economics of an operating system?*

## 6.1 Local evidence

A distributed recognition system may benefit from acting on locally available evidence rather than transferring every encounter to a central classifier.

Whether this is possible depends on what each location observes, what information has been installed there, and what decision the system must produce.

### Local witnesses

Suppose site $i$ observes only $g_i(x)$ for an encountered object $x$.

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

Equivalently,

$$
T_{\mathrm{loc}}^*
=X\setminus
\bigcap_i g_i^{-1}(g_i(S)).
$$

This is the local-observation specialization of the maximum sound recognition region in §5.1, assuming that every absent local observation can be represented and all relevant sites are available.

Complete sound target recognition using local witnesses is possible precisely when

$$
S=\bigcap_i g_i^{-1}(g_i(S)).
$$

In this case, the known class can be characterized entirely by the conjunction of its local projection constraints.

This condition is not generally satisfied. The correlated-bit example in Fig. F06 fails it: each bit value is compatible with the known class, even though some combinations are not.

Communication, richer observations or an alternative representation may therefore be necessary.

With incomplete education, replacing $g_i(S)$ by $g_i(S_n)$ establishes sample-relative absence, not true target membership.

### Equivalent local mechanisms

A local witness can be implemented in several ways:

- Checking whether an observation violates an allowed-pattern constraint.
- Matching the observation against an explicit complementary detector.
- Looking up the observation in a shared bitmap or compiled predicate.

These mechanisms can produce identical local recognition outcomes.

![Local constraint and local detector architectures](/ComplementDetection/figures/F07-locality.svg)

*Figure F07. Conceptual equivalence under matched local predicates: a direct constraint violation and a complementary detector match supply the same local alert. The figure does not establish a clearance rule, equivalent implementation costs or true tolerance.*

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

Compare three reporting arrangements:

| Arrangement | Site behavior | Coordinator behavior |
|---|---|---|
| Central raw reporting | Each site sends its observed bit. | Classify from the two bits. |
| Local status reporting | Each site sends its binary witness result. | Flag if either result is positive. |
| Local alert-only reporting | Each site sends a message only for a positive witness. | Flag on receipt of an alert; otherwise clear at the deadline under the delivery guarantees below. |

Assume that every encounter is known to all participants, both sites observe their bit, and messages are reliably delivered within a known deadline. The coordinator knows that both sites participate. Encounter synchronization and these delivery guarantees are supplied by the model.

For this example, count one application-level message per report. Assume that both sites complete their scheduled processing without cancellation after an early alert. Exclude setup traffic only because the common schedule and delivery guarantees have already been supplied.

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

This is an exact count comparison for the stated protocols, not a communication lower bound or a measured network result.

The savings are available equally to the direct and complementary local methods. Other centralized, routed or hybrid protocols may also improve on unconditional raw reporting.

Local processing additionally requires two local tests per encounter. Raw reporting instead transfers the observations for evaluation at the coordinator. Message counts alone do not establish lower computational or total resource costs.

### Alerting is not clearing

The alert-only protocol works because its silence has a specified operational meaning.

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

Redundancy can protect an existing witness against site failure. It cannot create a witness for an object that is structurally indistinguishable at every site.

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

Appendix C, §§C.6.1–C.6.2, examines the assumptions and limitations of the original distributed detection and geometric monitoring studies, including the scope of their communication and robustness arguments.

## 6.2 Cost accounting over a lifetime

A recognition architecture should be compared over its required operating life, not merely at the point where detector generation finishes.

For architecture $a$ and horizon $H$, distinguish five accounting components:

$$
C_a(H)=B_a+D_a+M_a(H)+O_a(H)+L_a(H).
$$

Their meanings are:

| Component | Included costs |
|---|---|
| Construction $B_a$ | Initial education, synthesis, preprocessing, calibration and representation construction. |
| Deployment $D_a$ | Initial installation, transfer, replication and configuration. |
| Maintenance $M_a(H)$ | Updating, revalidation, replacement, redistribution and ongoing storage occupancy. |
| Operation $O_a(H)$ | Encounter processing, routine communication, decision aggregation and escalation. |
| Loss $L_a(H)$ | Consequences of wrong decisions, unresolved decisions and harmful delay. |

The terms may be added as a scalar only after compatible units or explicit scenario weights have been supplied.

First retain an unweighted accounting record:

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

![Illustrative lifecycle cost crossover](/ComplementDetection/figures/F08-lifecycle.svg)

*Figure F08. Hypothetical scalar accounting: $C_d=500+2N$ and $C_c=5000+0.5N$, giving equal costs of 6,500 chosen units at 3,000 encounters. Equal decisions and the cost parameters are assumptions. The curves illustrate amortization, not a measured advantage of educated detectors.*

The fixed and incremental costs must be estimated against the strongest feasible comparator.

If direct recognition, constructive generation or implicit compilation produces an equally useful state with lower preparation costs, the supposed education advantage may disappear.

Section 2.4 explains why matched complete operational states cannot yield a downstream advantage attributable solely to their different construction histories.

## 6.3 Change and renewal

A useful repertoire may not remain useful indefinitely.

A change in the known class can invalidate previously tolerant detectors. A change in target encounters can alter recognition coverage without changing detector validity.

Changes in observation access, site availability or operational requirements can also invalidate the original deployment assumptions.

These cases require separate assessments.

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

The reported LISYS experiments illustrating these mechanisms are considered in §10.2.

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

It may provide a different implementation or additional redundancy, but it does not establish new coverage.

Enlarging sound coverage requires additional information or justified structural assumptions that exclude some possibilities within the previous known-region approximation.

### Direct and complementary repair

Return to the two-site example in §6.1.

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

Detector turnover can vary finite-repertoire coverage across time, but it does not remove structural holes or proposal restrictions established in Chapter 5.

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

They are not biological lifetime estimates or reproductions of the stochastic turnover model of Hofmeyr (1999).

More frequent replacement can increase maintenance costs and reduce active availability. Preparing replacements in parallel can reduce downtime, but requires additional resources.

The unavailable fraction is not automatically an encounter miss probability. That relationship depends on encounter timing, alternative recognition mechanisms and the decision policy.

A lifecycle comparison must therefore include the conditions that trigger renewal, the information required to perform it, its resource costs and its effect on recognition during the transition.

## 6.4 Architectural suitability

The local-witness, communication, amortization and renewal results establish distinct architectural mechanisms and their limitations. None requires negative education as its construction method.

Chapter 7 integrates these results with the representation, construction and learning conditions established in Chapters 3–5. No comparative architectural superiority has been established for a consequential real application.
