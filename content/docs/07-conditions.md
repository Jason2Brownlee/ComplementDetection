---
title: "Chapter 7: A framework of suitability conditions"
weight: 70
---

*How can we decide whether complementary recognition, negative education or distributed deployment is appropriate for a particular problem?*

We can make the choice much more manageable by separating three questions: what should we represent, how should we obtain the recognizers, and where should we use them? A problem may strongly favor one of these immune-inspired ideas without favoring the others. Examining the requirements separately allows us to identify worthwhile opportunities and combine them with conventional engineering approaches.

## 7.1 The three decisions {#sec-7-1}

Suppose an engineer has a recognition problem for which examples of acceptable behavior are readily available, but examples of unacceptable or unfamiliar behavior are difficult to obtain. Should the engineer adopt an immune-inspired architecture?

There is no single decision to make. The engineer must choose how to represent recognition information, how to construct the representation, and how to deploy the resulting mechanism.

A system can recognize the complement of a known class without negative education, and it can use negative education without distributed deployment. An architecture inspired by immunity may therefore contain useful mechanisms even when other parts of the biological metaphor have no engineering advantage.

The purpose of this chapter is to separate these choices and identify the evidence needed to justify each one.

Three design decisions are particularly important:

- Representation: should recognition use known-class models, complementary detectors, or another representation of the required decision?
- Construction: should the recognition mechanism be obtained through empirical screening, deliberate synthesis, statistical fitting, or compilation?
- Deployment: should recognition occur centrally, locally, or through a hybrid arrangement?

The available information and required decision policy constrain all three choices. They must be specified before attributing an advantage to any mechanism.

[Figure 7.1](#f09) summarizes the suitability framework.

###### Figure 7.1 — Recognition-system suitability framework {#f09}

![Three distinct design choices contributing to comparison at matched requirements](/ComplementDetection/figures/F09-conditions.svg)

*Conceptual assessment framework. The three choices are analytically distinct but may constrain one another. The diagram is not a necessary-and-sufficient decision tree.*

The three branches of [Figure 7.1](#f09) identify questions that can have different answers within the same application.

A complementary representation might be useful even when direct construction is preferable to rejection. Local deployment might be economical even when the installed predicates describe permitted rather than complementary patterns. Empirical screening might be justified for obtaining a required recognizer even when a distributed architecture offers no benefit.

Information access and the required decision policy constrain all three branches. For example, a method that requires representative target labels cannot be treated as an equal-information alternative to one that receives only known-class observations. An alerting system cannot be treated as equivalent to a complete binary classifier without accounting for what happens after an alert or a nonmatch.

The framework is intended to help identify a feasible combination of mechanisms and compare it against other feasible combinations, rather than to assign an overall score to an immune-inspired design.

The following diagnostics synthesize the established results and limitations of [Chapter 2](02-formal-problem.md), [Chapter 3](03-representation.md), [Chapter 4](04-construction.md), [Chapter 5](05-coverage-learning.md) and [Chapter 6](06-architecture-economics.md). They are not a universal theorem or a numerical suitability score.

## 7.2 Conditions and their scope {#sec-7-2}

The questions in [Table 7.1](#table-7-1) provide a practical way to navigate the diagnostics developed in this section. Begin with the required distinction and available information, then examine whether the proposed recognition mechanism can make that distinction before investing in its construction or deployment.

###### Table 7.1 — Navigation guide to suitability diagnostics {#table-7-1}

| Assessment question | Relevant diagnostic |
|---|---|
| Is enough information available to justify the required distinction? | [Information access](#diagnostic-information-access); [education and generalization](#diagnostic-education) |
| Can the proposed recognizers distinguish the required objects? | [Recognition geometry and coverage](#diagnostic-geometry) |
| Is the representation useful relative to feasible alternatives? | [Representation economy](#diagnostic-representation) |
| How should the required recognition mechanism be obtained? | [Construction access and screening economics](#diagnostic-construction) |
| Where can recognition occur, and what must be communicated? | [Local evidence and communication](#diagnostic-local-evidence) |
| Will the mechanism remain useful and affordable in operation? | [Operating lifetime and renewal](#diagnostic-lifetime) |

The order is a guide to reasoning, not a rigid algorithm. Construction constraints may require a different representation, and deployment constraints may change which observations are available. Revisit earlier decisions when such dependencies become apparent.

### Information access {#diagnostic-information-access}

Known-class observations may be substantially easier to obtain than representative target examples. This favors considering one-class learning, provided the available observations and structural assumptions support the required distinctions.

The competing explanation is that the advantage comes from learning with one-class information rather than from negative education. Direct one-class fitting can use the same observations.

The two-world example in [§2.2](02-formal-problem.md#sec-2-2) demonstrates the failure condition: identical education information can be consistent with different correct classifications of an unseen object.

Evidence: the indistinguishability derivation in [§2.2](02-formal-problem.md#sec-2-2) and the direct one-class alternative in [§2.5](02-formal-problem.md#sec-2-5) (Schölkopf et al., 1999, technical report §3 and §5, Proposition 4).

Decision consequence: specify the information boundary before choosing a construction method. If the required distinction is not identifiable under that boundary, obtain additional information, justify a structural assumption, permit abstention, or narrow the recognition requirement.

### Recognition geometry and coverage {#diagnostic-geometry}

Negative education is useful only if the available recognition language contains sufficiently tolerant and informative detector supports, and the construction and deployment mechanisms can make those supports available.

Under strict true tolerance, the maximum sound recognition region is $T^*$ from [§5.1](05-coverage-learning.md#sec-5-1). For a nonempty target class, its encounter probability $P_T(T^*)$ is an upper bound on sound target recognition coverage within that language.

This bound applies to sound detector recognition, not arbitrary decision policies or classifiers permitted to violate true tolerance.

Structural holes, inaccessible proposals, insufficient repertoire size and unavailable deployment resources impose distinct limitations. Enlarging a repertoire cannot remove a structural hole while preserving its language and true tolerance.

A competing explanation for good performance is the suitability of the recognition geometry itself. Direct constraints, geometric known-class models and other one-class representations may exploit that structure equally well or better.

Evidence: the exact structural-hole example in [§5.1](05-coverage-learning.md#sec-5-1), the full-length matching counterexample in [§3.4](03-representation.md#sec-3-4), and the direct geometric comparison in [§5.4](05-coverage-learning.md#sec-5-4) (Stibor et al., 2005, §§4–6 and Table 2).

Where operational recognition depends on limited querying or detector availability, repertoire allocation is an additional consideration. Equal exhaustive coverage and detector count need not establish equal recognition delay, as shown by the exact allocation example in [§5.2](05-coverage-learning.md#sec-5-2) and motivated by Mayer et al. (2015, pp. 5951–5954, Eq. 1 and Table 1).

Decision consequence: determine whether the required recognition performance is achievable before optimizing detector generation. If the representation is inadequate, change the language, observation access, decision policy or requirement rather than merely increasing the number of detectors. Where recognition resources must be allocated among targets, specify the encounter law, loss objective and permitted information, and compare alternative allocation and querying policies.

### Education and generalization {#diagnostic-education}

Representative or deliberately informative education can remove detectors that recognize unseen known-class objects through shared recognition supports.

The same mechanism can remove detectors that recognize targets as well as known-class objects. It cannot remove truly valid detectors under correctly labeled known-class exposure and strict matching ([§5.4](05-coverage-learning.md#sec-5-4)). Sample tolerance does not imply true tolerance, and the operational encounter distribution need not match the education distribution.

The incomplete-exposure example in [§5.2](05-coverage-learning.md#sec-5-2) demonstrates that increasing repertoire size can improve target coverage while retaining substantial false alarms. More education can also increase some conditional match probabilities by changing the surviving proposal distribution.

Evidence: the exact probability identities and counterexamples in [§5.2](05-coverage-learning.md#sec-5-2)–[§5.3](05-coverage-learning.md#sec-5-3), and the sequence-recognition and education-design experiments in Wortel et al. (2020, §§2.2–2.5 and Figs. 3–7).

Wortel et al. (2020) establish discrimination in their studied models, including benefits from particular education choices. These results do not establish an optimal universal matching threshold or the superiority of empirical screening over equivalent constructive or direct methods.

Decision consequence: assess held-out known-class performance, target performance under stated encounter laws, and the final decision policy. Account for additional information used to design education or calibrate thresholds. Where target performance is not identifiable, report that uncertainty rather than inferring it from known-class validation.

### Representation economy {#diagnostic-representation}

Complementary representation can be attractive when the required language admits a smaller or otherwise more useful representation of the target region.

The relevant constraint must be operationally consequential. If an existing Boolean decision can simply be inverted, or both polarities can use the same indexed representation, an explicit complement may offer no advantage.

The complete r-chunk count crossover in [§3.3](03-representation.md#sec-3-3) establishes a precise condition for fewer complementary entries. It does not establish smaller minimum storage, cheaper construction, or improved recognition.

Evidence: [§3.1](03-representation.md#sec-3-1)–[§3.5](03-representation.md#sec-3-5); Esponda et al. (2004, §IV-D, Theorems 4.2–4.3 and §V-A); Darwiche and Marquis (2002, §§3–5); E01 numerical reproduction and representation comparison in [§9.2](09-experiments.md#sec-9-2) (R-T10-01).

Decision consequence: compare equivalent decisions using the strongest feasible representations, including shared bitmaps, indexed constraints and compiled predicates. Retain a representation advantage only if it survives the relevant complete storage and operation accounting.

### Construction access and screening economics {#diagnostic-construction}

Empirical screening is a candidate construction strategy when useful candidates can be generated and tested more economically than they can be deliberately synthesized.

For independent proposals, the survival probability $p$ determines the expected draw count and finite-budget completion probability under the assumptions of [§4.1](04-construction.md#sec-4-1). The actual costs also depend on candidate generation, testing, caching, preprocessing and the required output.

Accessible symbolic structure can permit direct conditional sampling or coverage-oriented construction. When only exhaustive recognition decisions are required, compilation may remove the need to generate individual detectors at all.

Evidence: [§4.1](04-construction.md#sec-4-1)–[§4.3](04-construction.md#sec-4-3); D'haeseleer et al. (1996, §§2.1–2.3); Elberfeld and Textor (2011, Theorems 3.1 and 4.6); E02 finite-budget construction verification in [§9.3](09-experiments.md#sec-9-3) (R-T10-01).

The opaque-oracle control in [§4.4](04-construction.md#sec-4-4) establishes a narrower positive result. Under its unstructured access assumptions, testing candidates is a justified search mechanism. Randomized enumeration without replacement is optimal for the stated first-success query objective; independent rejection with replacement need not be.

This result does not establish adequate detector coverage or an economical complete recognition system.

Decision consequence: compare construction routes at the actual output contract. Use matched conditional sampling for a required repertoire distribution, coverage-oriented construction for a repertoire-quality requirement, and direct or compiled predicates for exhaustive classification. Include incomplete construction and test costs.

### Local evidence and communication {#diagnostic-local-evidence}

Encounter-local recognition can be attractive when locally available observations provide useful witnesses and communication or centralized access is consequentially constrained.

The local projection result in [§6.1](06-architecture-economics.md#sec-6-1) characterizes when complete sound target recognition is possible through unrestricted local target predicates combined by logical OR.

Direct local constraint violations can provide exactly the same witnesses as complementary detectors. Consequently, a reduction in communication may arise from locality and the reporting policy rather than negative education.

Failure cases include targets distinguishable only through joint observations, unreliable alert delivery, incomplete coverage and unjustified interpretation of silence as clearance.

Evidence: the projection and message-accounting derivations in [§6.1](06-architecture-economics.md#sec-6-1); Hofmeyr (1999, §§3.1.2–3.1.6); Garofalakis and Samoladas (2017, §1, pp. 14:1–14:4).

Decision consequence: compare direct local checks, complementary detectors, routed recognition and hybrid escalation under matched observation access, reliability and decision deadlines. Distinguish a sound target witness from a condition that merely triggers further evaluation.

### Operating lifetime and renewal {#diagnostic-lifetime}

Preparation can be economical when a recognition mechanism is reused sufficiently often and its incremental operating costs are lower than those of feasible alternatives.

The crossover in [§6.2](06-architecture-economics.md#sec-6-2) establishes this possibility under stationary scalar cost assumptions. It does not establish that complementary recognition actually has a lower incremental cost.

A changing known class can invalidate previously tolerant detectors. Renewal can require further education, construction resources, communication and temporary loss of recognition capacity. Direct representations may be repaired equally economically.

Evidence: the accounting and renewal derivations in [§6.2](06-architecture-economics.md#sec-6-2)–[§6.3](06-architecture-economics.md#sec-6-3); Hofmeyr (1999, §§5.1.1–5.1.5).

Decision consequence: assess construction, deployment, operation, maintenance, availability and decision losses over a common operating horizon. Do not extrapolate a preparation advantage or a steady-state recognition result across unexamined changes in the environment.

## 7.3 From feasibility to preference {#sec-7-3}

Begin by defining the required recognition outcomes, permitted information, available observations, operational constraints and resource budgets.

A viable architecture meets the stated recognition and decision requirements under its information and deployment constraints. An efficient architecture additionally meets the stated resource budgets. A preferable architecture offers a justified comparative advantage over feasible alternatives.

These assessments require different evidence.

For engineering purposes, it is useful to treat these as successive questions.

Viability asks whether the system can produce acceptable outcomes at all. A recognizer whose structural coverage is inadequate cannot become viable merely because it is inexpensive to construct.

Efficiency asks whether a viable system fits its resource budgets. A correct recognition mechanism that exceeds the available memory or decision deadline may be unsuitable for deployment.

Preference asks whether a viable and affordable system is a better choice than its feasible competitors. Showing that a mechanism works does not establish that it is the most appropriate implementation.

The distinction also helps identify what evidence is missing. A failed feasibility argument calls for a change in information, representation or requirements. An unresolved cost comparison calls for relevant resource measurements. Neither is resolved simply by observing that candidate detectors survive education.

For example, a strict truly tolerant repertoire cannot meet a target recognition coverage requirement exceeding $P_T(T^*)$. Even below that bound, proposal accessibility, construction budgets and deployment availability may prevent the requirement from being achieved.

Conversely, a method with a high construction cost may still be efficient over a sufficiently long operating horizon. The relevant question is whether the complete lifecycle meets the stated budgets.

When methods produce different decisions, report their class-conditional outcomes, abstentions and losses rather than treating their recognition rates as interchangeable. Include relevant uncertainty in those estimates.

When methods produce the same complete operational state and use the same subsequent operational rules under matched conditions, [§2.4](02-formal-problem.md#sec-2-4) establishes that their downstream behavior cannot differ merely because of their construction history. Construction costs can still differ.

For architectures meeting the same hard requirements, compare their resource and outcome vectors. One architecture Pareto-dominates another if it is no worse in every stated comparison dimension and strictly better in at least one.

Where alternatives involve trade-offs, preference requires explicit constraints, loss assumptions or scenario weights. A favorable count, runtime or communication metric alone does not establish overall preference.

If the evidence is insufficient to establish feasibility or comparative preference, record the result as undetermined. Lack of a demonstrated advantage is not proof that no advantage is possible.

## 7.4 Interactions and exceptions {#sec-7-4}

The favorable diagnostics need not reinforce one another.

Consider the complete explicit observed and absent r-chunk representations of [§3.2](03-representation.md#sec-3-2). Under uniform proposals over the complete chunk language,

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

This follows directly from the representation identity in [§3.3](03-representation.md#sec-3-3) and the uniform proposal survival probability in [§4.1](04-construction.md#sec-4-1). It is restricted to these complete explicit representations and this proposal law.

Return to the complete-exposure three-bit example of [§3.2](03-representation.md#sec-3-2) and [Figure 2.1](02-formal-problem.md#f14). The known class is $S=S_n=\{000,011,101\}$, and the recognition language consists of the eight position-specific chunks of width two.

We can now examine the engineering choices for this small system using the results developed throughout the book.

### Representation: how much recognition information is required?

The complete direct list contains six observed chunks. The complete complementary list contains two absent chunks, namely

$$
a=(1,11),\qquad b=(2,10).
$$

For these explicit lists, the complementary representation is smaller by entry count. Nevertheless, both complete representations produce the same recognition decisions.

The entry-count advantage is real but restricted to the comparison being made. A shared bitmap or indexed predicate may implement both decision polarities using the same underlying representation ([§3.5](03-representation.md#sec-3-5)).

### Construction: how should the recognizers be obtained?

Suppose candidates are proposed uniformly and independently from the eight possible position-specific chunks. Only two candidates are valid, so the survival probability is

$$
p=\frac28=\frac14.
$$

Obtaining two retained entries by independent rejection with replacement requires

$$
\mathbb E[Q]=\frac{2}{p}=8
$$

candidate draws in expectation, without a draw limit.

This describes construction effort in candidate draws, not elapsed time or total resource expenditure.

There is another complication: obtaining two retained entries is not the same as obtaining both distinct valid detectors. Conditional on acceptance, either detector is equally likely to be retained on each draw.

The four possible ordered repertoires illustrate the difference.

[Table 7.2](#table-7-2) compares the four possible ordered repertoires.

###### Table 7.2 — Coverage of possible two-entry repertoires {#table-7-2}

| Retained entries | Recognized target objects | Coverage under uniform target encounters |
|---|---|---:|
| $a,a$ | 110, 111 | $2/5$ |
| $a,b$ | 010, 110, 111 | $3/5$ |
| $b,a$ | 010, 110, 111 | $3/5$ |
| $b,b$ | 010, 110 | $2/5$ |

Each ordered outcome has probability $1/4$. Only two of the four outcomes contain both valid detector identities, so the probability of obtaining the complete complementary repertoire is $1/2$.

The expected target recognition coverage of the two independently sampled survivors is therefore

$$
\frac12\frac35+\frac12\frac25
=\frac12.
$$

The first term accounts for repertoires containing both detectors. The second accounts for repertoires containing a repeated detector.

The representation result alone has therefore not justified random screening. In this example, the valid chunks can be obtained constructively by enumerating the absent patterns. If the required output is instead an independently sampled repertoire with a specified distribution, the construction comparison must match that distribution rather than silently substitute complete enumeration.

### Coverage: what can the complete representation achieve?

Even obtaining both valid detectors does not recognize every target.

The supports overlap at $110$, and their union contains only three of the five target objects. Objects $001$ and $100$ remain structural holes, as illustrated in Panel B of [Figure 2.1](02-formal-problem.md#f14).

Under the stated uniform target encounter distribution, the complete direct and complementary representations both achieve target recognition coverage of $3/5$, with zero false positives under complete exposure.

Consequently, a requirement for complete sound target recognition cannot be met using this recognition language alone. More candidate draws cannot remove that limitation. The representation, available information or decision arrangement must change.

### Deployment: where can the distinctions be made?

[§6.1](06-architecture-economics.md#sec-6-1) considers the same example with one site observing each of the two windows. The three recognizable targets have at least one local witness, so equivalent direct and complementary predicates can recognize them locally.

Neither site can supply a sound witness for either structural hole. Reliable delivery of all generated alerts would not solve that problem.

The usefulness of local deployment therefore depends on the required recognition outcome and communication arrangement. It cannot be inferred from the two-entry complementary list.

### Reading the example as an engineering assessment

[Table 7.3](#table-7-3) brings together the established results and their limits.

###### Table 7.3 — Integrated assessment of the finite recognition example {#table-7-3}

| Property | Established result |
|---|---|
| Complete explicit representation | Six observed entries versus two absent entries |
| Independent rejection | Survival probability $1/4$ |
| Construction effort | Eight candidate draws in expectation for two survivors |
| Repertoire completeness | Probability $1/2$ of obtaining both valid identities |
| Expected finite-repertoire coverage | $1/2$ under uniform target encounters |
| Complete-language coverage | $3/5$ under uniform target encounters |
| False positives | Zero under the complete-exposure assumptions |
| Local deployment | Witnesses exist for the same three recognizable targets |
| Comparative lifecycle economy | Not established by this example |

All numerical results in this example are exact analytical consequences of its stated assumptions, not experimental measurements.

The example illustrates the independence of several engineering questions. Complementary representation reduces the complete explicit entry count. Independent rejection introduces construction effort and finite-repertoire uncertainty. Neither complete representation removes the structural holes of the chosen language. Local recognition provides useful witnesses but does not restore the missing distinctions.

A smaller representation is therefore not sufficient evidence for preferring negative education, and successful construction is not sufficient evidence for preferring the resulting complete architecture.

Other interactions follow from the earlier results. Increasing education can improve tolerance while reducing accessible detector mass. Replication can improve detection of accessible targets while increasing false alarms. Local deployment can reduce communication while losing distinctions requiring joint observations. Renewal can improve adaptation while reducing availability.

A particularly promising candidate for negative education would be a system in which useful individual recognizers are inexpensive to generate and test, their validity is difficult to determine through available analytical structure, and deployment genuinely requires such recognizers.

This is a conditional engineering rationale. Even under opaque validity access, useful coverage, reliable education, affordable construction and acceptable lifecycle behavior must be established separately.

Conversely, opacity is not necessary for economical screening: a small repertoire with high survival probability and inexpensive testing may be cheaper to obtain through rejection than through elaborate preprocessing.

No conjunction of these informal favorable diagnostics establishes universal superiority. Their value lies in identifying what must be compared and what observations could change the decision.

## 7.5 Applying the framework {#sec-7-5}

For a candidate recognition system, construct a compact assessment record containing:

1. The recognition requirement, permitted errors and abstentions, information access, education law and operational encounter assumptions.
2. The achievable recognition geometry, tolerance, coverage and relevant structural or accessibility limitations.
3. The proposed representation and construction mechanism, including candidate-generation and validity-test access.
4. The strongest feasible direct, constructive, compiled and hybrid alternatives, with any excluded alternative justified by an independently established constraint.
5. The deployment and decision policies, operating horizon, resource budgets, reliability and renewal requirements.
6. The evidence supporting each consequential premise, the comparative conclusion, and the smallest additional observation or test that could change it.

The assessment should lead to an explicit decision rather than merely a collection of favorable properties.

If the information or recognition geometry is inadequate, reconsider the representation, available observations or required outcome. If screening is the weak component, retain the useful representation while comparing constructive, indexed or compiled alternatives. If the proposed deployment is unsuitable, consider central recognition or a hybrid arrangement.

Where several complete architectures remain feasible, compare their construction and operating requirements over the same horizon. Where the evidence does not distinguish them, preserve the conclusion as undetermined rather than selecting a mechanism on the strength of its biological inspiration.

Distinguish established mathematical or source-supported results from assumed application premises, unverified empirical properties and measured outcomes.

Report separately whether complementary representation is useful, whether empirical screening is justified, and whether the proposed complete architecture is preferable.

A diagnostic can fail without invalidating the other design choices. For example, rejecting random screening may leave a useful complementary architecture constructed by another method.

The framework provides a way to turn the biological inspiration into engineering questions that can be examined independently. It identifies where complementary recognition may be useful, where empirical screening may be justified, and where local deployment may reduce operating costs. It also identifies circumstances in which conventional methods provide the same advantages or avoid important limitations.

The mathematical results establish several of these relationships exactly under specified assumptions. They do not establish comparative superiority in a consequential real application.

[Chapter 8](08-model-system.md) and [Chapter 9](09-experiments.md) examine selected parts of the framework computationally. A small finite string system allows the recognition outcomes of different representations and construction methods to be checked exactly. An opaque validity-oracle control isolates the search for one verified valid candidate when candidate validity cannot be inferred from accessible structure.

These models are deliberately limited. Their value is that the relevant mechanisms, predictions and outcomes can be separated clearly before considering the more complicated question of transferring them to an application.

## What this means in practice {#practical-meaning}

If you have been reading this book with a particular application in mind, you now have a way to examine that application.

Start with the recognition problem rather than the algorithm. Identify what you can observe, what should be tolerated, and which unfamiliar encounters you would like the system to recognize.

Then look for opportunities. Would describing what lies outside the known class simplify the representation? Could you discover useful recognizers through testing when deliberate design is difficult? Would preparing and distributing recognition capabilities help the system operate more economically?

You do not need affirmative answers to all three questions. One worthwhile advantage may be enough to justify exploring a particular mechanism.

Compare that mechanism with other feasible ways of achieving the same outcome. If direct construction works better than screening, use it. If local recognition is valuable but complementary representation offers no advantage, retain the local architecture.

The framework is intended to help you discover useful designs, not merely reject unsuitable ones. It also helps identify the most important uncertainty to resolve before investing in a larger implementation.

A good outcome might be a negative selection system, a hybrid system, or a conventional system that incorporates one particularly useful immune-inspired idea.

