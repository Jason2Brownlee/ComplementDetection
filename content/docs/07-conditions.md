---
title: "A framework of suitability conditions"
weight: 70
---

*How can we decide whether complementary recognition, negative education or distributed deployment is appropriate for a particular problem?*

## 7.1 The three decisions

A system can recognize the complement of a known class without negative education, and it can use negative education without distributed deployment. The suitability of these mechanisms must therefore be assessed separately.

Three design decisions are particularly important:

- Representation: should recognition use known-class models, complementary detectors, or another representation of the required decision?
- Construction: should the recognition mechanism be obtained through empirical screening, deliberate synthesis, statistical fitting, or compilation?
- Deployment: should recognition occur centrally, locally, or through a hybrid arrangement?

The available information and required decision policy constrain all three choices. They must be specified before attributing an advantage to any mechanism.

![Three distinct design choices contributing to comparison at matched requirements](/ComplementDetection/figures/F09-conditions.svg)

*Figure F09. Conceptual assessment framework. The three choices are analytically distinct but may constrain one another. The diagram is not a necessary-and-sufficient decision tree.*

The following diagnostics synthesize the established results and limitations of Chapters 2–6. They are not a universal theorem or a numerical suitability score.

## 7.2 Conditions and their scope

### Information access

Known-class observations may be substantially easier to obtain than representative target examples. This favors considering one-class learning, provided the available observations and structural assumptions support the required distinctions.

The competing explanation is that the advantage comes from learning with one-class information rather than from negative education. Direct one-class fitting can use the same observations.

The two-world example in §2.2 demonstrates the failure condition: identical education information can be consistent with different correct classifications of an unseen object.

Evidence: the indistinguishability derivation in §2.2 and the direct one-class alternative in §2.5 (Schölkopf et al., 1999, technical report §3 and §5, Proposition 4).

Decision consequence: specify the information boundary before choosing a construction method. If the required distinction is not identifiable under that boundary, obtain additional information, justify a structural assumption, permit abstention, or narrow the recognition requirement.

### Recognition geometry and coverage

Negative education is useful only if the available recognition language contains sufficiently tolerant and informative detector supports, and the construction and deployment mechanisms can make those supports available.

Under strict true tolerance, the maximum sound recognition region is $T^*$ from §5.1. For a nonempty target class, its encounter probability $P_T(T^*)$ is an upper bound on sound target recognition coverage within that language.

This bound applies to sound detector recognition, not arbitrary decision policies or classifiers permitted to violate true tolerance.

Structural holes, inaccessible proposals, insufficient repertoire size and unavailable deployment resources impose distinct limitations. Enlarging a repertoire cannot remove a structural hole while preserving its language and true tolerance.

A competing explanation for good performance is the suitability of the recognition geometry itself. Direct constraints, geometric known-class models and other one-class representations may exploit that structure equally well or better.

Evidence: the exact structural-hole example in §5.1, the full-length matching counterexample in §3.4, and the direct geometric comparison in §5.4 (Stibor et al., 2005, §§4–6 and Table 2).

Where operational recognition depends on limited querying or detector availability, repertoire allocation is an additional consideration. Equal exhaustive coverage and detector count need not establish equal recognition delay, as shown by the exact allocation example in §5.2 and motivated by Mayer et al. (2015, pp. 5951–5954, Eq. 1 and Table 1).

Decision consequence: determine whether the required recognition performance is achievable before optimizing detector generation. If the representation is inadequate, change the language, observation access, decision policy or requirement rather than merely increasing the number of detectors. Where recognition resources must be allocated among targets, specify the encounter law, loss objective and permitted information, and compare alternative allocation and querying policies.

### Education and generalization

Representative or deliberately informative education can remove detectors that recognize unseen known-class objects through shared recognition supports.

The same mechanism can remove detectors that recognize targets as well as known-class objects. It cannot remove truly valid detectors under correctly labeled known-class exposure and strict matching (§5.4). Sample tolerance does not imply true tolerance, and the operational encounter distribution need not match the education distribution.

The incomplete-exposure example in §5.2 demonstrates that increasing repertoire size can improve target coverage while retaining substantial false alarms. More education can also increase some conditional match probabilities by changing the surviving proposal distribution.

Evidence: the exact probability identities and counterexamples in §§5.2–5.3, and the sequence-recognition and education-design experiments in Wortel et al. (2020, §§2.2–2.5 and Figs. 3–7).

Wortel et al. (2020) establish discrimination in their studied models, including benefits from particular education choices. These results do not establish an optimal universal matching threshold or the superiority of empirical screening over equivalent constructive or direct methods.

Decision consequence: assess held-out known-class performance, target performance under stated encounter laws, and the final decision policy. Account for additional information used to design education or calibrate thresholds. Where target performance is not identifiable, report that uncertainty rather than inferring it from known-class validation.

### Representation economy

Complementary representation can be attractive when the required language admits a smaller or otherwise more useful representation of the target region.

The relevant constraint must be operationally consequential. If an existing Boolean decision can simply be inverted, or both polarities can use the same indexed representation, an explicit complement may offer no advantage.

The complete r-chunk count crossover in §3.3 establishes a precise condition for fewer complementary entries. It does not establish smaller minimum storage, cheaper construction, or improved recognition.

Evidence: §§3.1–3.5; Esponda et al. (2004, §IV-D, Theorems 4.2–4.3 and §V-A); Darwiche and Marquis (2002, §§3–5); E01 numerical reproduction and representation comparison in §9.2 (R-T10-01).

Decision consequence: compare equivalent decisions using the strongest feasible representations, including shared bitmaps, indexed constraints and compiled predicates. Retain a representation advantage only if it survives the relevant complete storage and operation accounting.

### Construction access and screening economics

Empirical screening is a candidate construction strategy when useful candidates can be generated and tested more economically than they can be deliberately synthesized.

For independent proposals, the survival probability $p$ determines the expected draw count and finite-budget completion probability under the assumptions of §4.1. The actual costs also depend on candidate generation, testing, caching, preprocessing and the required output.

Accessible symbolic structure can permit direct conditional sampling or coverage-oriented construction. When only exhaustive recognition decisions are required, compilation may remove the need to generate individual detectors at all.

Evidence: §§4.1–4.3; D'haeseleer et al. (1996, §§2.1–2.3); Elberfeld and Textor (2011, Theorems 3.1 and 4.6); E02 finite-budget construction verification in §9.3 (R-T10-01).

The opaque-oracle control in §4.4 establishes a narrower positive result. Under its unstructured access assumptions, testing candidates is a justified search mechanism. Randomized enumeration without replacement is optimal for the stated first-success query objective; independent rejection with replacement need not be.

This result does not establish adequate detector coverage or an economical complete recognition system.

Decision consequence: compare construction routes at the actual output contract. Use matched conditional sampling for a required repertoire distribution, coverage-oriented construction for a repertoire-quality requirement, and direct or compiled predicates for exhaustive classification. Include incomplete construction and test costs.

### Local evidence and communication

Encounter-local recognition can be attractive when locally available observations provide useful witnesses and communication or centralized access is consequentially constrained.

The local projection result in §6.1 characterizes when complete sound target recognition is possible through unrestricted local target predicates combined by logical OR.

Direct local constraint violations can provide exactly the same witnesses as complementary detectors. Consequently, a reduction in communication may arise from locality and the reporting policy rather than negative education.

Failure cases include targets distinguishable only through joint observations, unreliable alert delivery, incomplete coverage and unjustified interpretation of silence as clearance.

Evidence: the projection and message-accounting derivations in §6.1; Hofmeyr (1999, §§3.1.2–3.1.6); Garofalakis and Samoladas (2017, §1, pp. 14:1–14:4).

Decision consequence: compare direct local checks, complementary detectors, routed recognition and hybrid escalation under matched observation access, reliability and decision deadlines. Distinguish a sound target witness from a condition that merely triggers further evaluation.

### Operating lifetime and renewal

Preparation can be economical when a recognition mechanism is reused sufficiently often and its incremental operating costs are lower than those of feasible alternatives.

The crossover in §6.2 establishes this possibility under stationary scalar cost assumptions. It does not establish that complementary recognition actually has a lower incremental cost.

A changing known class can invalidate previously tolerant detectors. Renewal can require further education, construction resources, communication and temporary loss of recognition capacity. Direct representations may be repaired equally economically.

Evidence: the accounting and renewal derivations in §§6.2–6.3; Hofmeyr (1999, §§5.1.1–5.1.5).

Decision consequence: assess construction, deployment, operation, maintenance, availability and decision losses over a common operating horizon. Do not extrapolate a preparation advantage or a steady-state recognition result across unexamined changes in the environment.

## 7.3 From feasibility to preference

Begin by defining the required recognition outcomes, permitted information, available observations, operational constraints and resource budgets.

A viable architecture meets the stated recognition and decision requirements under its information and deployment constraints. An efficient architecture additionally meets the stated resource budgets. A preferable architecture offers a justified comparative advantage over feasible alternatives.

These assessments require different evidence.

For example, a strict truly tolerant repertoire cannot meet a target recognition coverage requirement exceeding $P_T(T^*)$. Even below that bound, proposal accessibility, construction budgets and deployment availability may prevent the requirement from being achieved.

Conversely, a method with a high construction cost may still be efficient over a sufficiently long operating horizon. The relevant question is whether the complete lifecycle meets the stated budgets.

When methods produce different decisions, report their class-conditional outcomes, abstentions and losses rather than treating their recognition rates as interchangeable. Include relevant uncertainty in those estimates.

When methods produce the same complete operational state and use the same subsequent operational rules under matched conditions, §2.4 establishes that their downstream behavior cannot differ merely because of their construction history. Construction costs can still differ.

For architectures meeting the same hard requirements, compare their resource and outcome vectors. One architecture Pareto-dominates another if it is no worse in every stated comparison dimension and strictly better in at least one.

Where alternatives involve trade-offs, preference requires explicit constraints, loss assumptions or scenario weights. A favorable count, runtime or communication metric alone does not establish overall preference.

If the evidence is insufficient to establish feasibility or comparative preference, record the result as undetermined. Lack of a demonstrated advantage is not proof that no advantage is possible.

## 7.4 Interactions and exceptions

The favorable diagnostics need not reinforce one another.

Consider the complete explicit observed and absent r-chunk representations of §3.2. Under uniform proposals over the complete chunk language,

$$
p=\frac{N_N}{N_P+N_N}.
$$

Consequently,

$$
N_N<N_P
\quad\Longleftrightarrow\quad
p<\frac12.
$$

Thus the condition favoring the complementary list by entry count is exactly the condition under which fewer than half of uniform candidate proposals survive education.

This follows directly from the representation identity in §3.3 and the uniform proposal survival probability in §4.1. It is restricted to these complete explicit representations and this proposal law.

In the three-bit example of §3.2, the direct list contains six entries and the complementary list contains two. The survival probability is therefore $1/4$.

Obtaining two retained entries by independent rejection with replacement requires eight candidate draws in expectation, without a draw limit.

However, two retained entries need not constitute the complete complementary repertoire. Conditional on acceptance, each entry is equally likely to be either valid detector. The probability that both valid detectors occur in the two retained entries is only $1/2$.

Under the uniform target encounters of §3.2, the complete repertoire recognizes three of five targets. A repeated copy of either detector recognizes two of five. The expected target recognition coverage of two independently sampled survivors is therefore

$$
\frac12\frac35+\frac12\frac25
=\frac12.
$$

These are exact analytical consequences of the existing finite example, not experimental measurements.

The example distinguishes three effects:

- Complementary representation reduces the complete explicit entry count.
- Independent rejection introduces construction effort and finite-repertoire uncertainty.
- Neither complete representation removes the structural holes of the chosen language.

A smaller representation is therefore not sufficient evidence for preferring negative education.

Other interactions follow from the earlier results. Increasing education can improve tolerance while reducing accessible detector mass. Replication can improve detection of accessible targets while increasing false alarms. Local deployment can reduce communication while losing distinctions requiring joint observations. Renewal can improve adaptation while reducing availability.

A particularly promising candidate for negative education would be a system in which useful individual recognizers are inexpensive to generate and test, their validity is difficult to determine through available analytical structure, and deployment genuinely requires such recognizers.

This is a conditional engineering rationale. Even under opaque validity access, useful coverage, reliable education, affordable construction and acceptable lifecycle behavior must be established separately.

Conversely, opacity is not necessary for economical screening: a small repertoire with high survival probability and inexpensive testing may be cheaper to obtain through rejection than through elaborate preprocessing.

No conjunction of these informal favorable diagnostics establishes universal superiority. Their value lies in identifying what must be compared and what observations could change the decision.

## 7.5 Applying the framework

For a candidate recognition system, construct a compact assessment record containing:

1. The recognition requirement, permitted errors and abstentions, information access, education law and operational encounter assumptions.
2. The achievable recognition geometry, tolerance, coverage and relevant structural or accessibility limitations.
3. The proposed representation and construction mechanism, including candidate-generation and validity-test access.
4. The strongest feasible direct, constructive, compiled and hybrid alternatives, with any excluded alternative justified by an independently established constraint.
5. The deployment and decision policies, operating horizon, resource budgets, reliability and renewal requirements.
6. The evidence supporting each consequential premise, the comparative conclusion, and the smallest additional observation or test that could change it.

Distinguish established mathematical or source-supported results from assumed application premises, unverified empirical properties and measured outcomes.

Report separately whether complementary representation is useful, whether empirical screening is justified, and whether the proposed complete architecture is preferable.

A diagnostic can fail without invalidating the other design choices. For example, rejecting random screening may leave a useful complementary architecture constructed by another method.

The foundation establishes conditional representation, construction, learning and architectural results together with exact limitations and substantive competing approaches. It does not yet establish comparative superiority in a consequential real application.

The finite string model and opaque validity-oracle control examine selected components of this framework. They cannot establish all the application premises jointly.