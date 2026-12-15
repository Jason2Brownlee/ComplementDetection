---
title: "Application conjectures and conclusions"
weight: 100
---

## 10.1 Transfer by properties, not analogy

An application should share the relevant information, representation, construction and deployment constraints of the model, not merely resemble an immune system.

Chapter 7 provides the assessment framework. Its application requires distinguishing what the candidate system establishes from what the mathematical models predict under their own assumptions.

The following assessment examines a documented implementation rather than assuming a hypothetical system possesses every property favorable to negative education.

## 10.2 Distributed network intrusion detection

### The recognition requirement

Hofmeyr's distributed intrusion detection system, LISYS, is a historical implementation of immune-inspired negative education (L03 and L11). LISYS implements part of the more general artificial immune system architecture called ARTIS. The distinction matters because some mechanisms proposed for ARTIS were not incorporated into the evaluated LISYS implementation.

The system monitors TCP connection initiation. Its base representation encodes communicating computers, their roles and the service category in a 49-bit string. Individual detectors are full-length binary strings, and the matching rules include Hamming and aligned contiguous-bit matching (L03, §§3.2.1 and 4.1–4.1.1, pp. 30, 45–46).

The intended distinction is between legitimate and illegitimate connection behavior. For the present assessment, let $X$ contain the modeled connection observations and $S$ contain those admitted by the operational normality criterion. The target complement is $T=X\setminus S$.

This modeled distinction must not be confused with the distinction between harmless and harmful activity.

For example, a legitimate use of a service and a harmful use of the same service may produce identical connection descriptors. No recognition method restricted to those descriptors can reliably distinguish the two on that information alone.

A complete security decision may therefore require additional observations, incident context or human judgment.

### Established system properties

The original architecture assumes a broadcast local network and a common policy domain. Local monitors can observe the same traffic while retaining different detector collections. Initial detector generation occurs centrally before deployment (L03, §4.1, p. 45).

The implementation also uses secondary representations, temporal activation criteria and changing detector sensitivity. The later architecture introduces confirmation, local tolerization, detector replacement and memory (L03, §§4.1.2–4.1.3 and 5.1.1–5.1.5).

The experiments described in §4.2 used collected network traffic and simulated multiple computers on a single computer. Consequently, these experiments do not directly measure the communication, scheduling and failure behavior of an actual distributed deployment.

Limited observation access and incomplete normal exposure are real concerns in this application. However, the necessity of explicit individual detectors, the comparative cost of constructing them and the superiority of distributed negative detection over other local monitoring arrangements are not independently established requirements.

### Reported application performance and its scope

The related article by Hofmeyr and Forrest (L11, §4.2, PDF pp. 15–19) reports an evaluation of LISYS using recorded network incidents and simulated normal traffic.

The normal traffic trace was collected over 50 days from a network of 50 computers. After filtering, approximately 1.5 million connection observations and 3,900 distinct represented strings remained.

The simulation generated normal observations using the empirical frequencies of strings in that trace. Figure 8 compares the original and simulated frequency distributions.

This procedure approximates the empirical distribution of represented normal events, but does not preserve their complete temporal dependence or establish generalization to future changes in normal behavior.

The reported configuration used 50 simulated detection nodes, each containing 100 detector entries. The parameters included a 49-bit representation, match length 12, an activation threshold of 10 matches, a four-day tolerization period and a 14-day expected ordinary detector lifetime (L11, Table 3).

Table 4 summarizes 30 simulation repetitions:

| Reported outcome | Result |
|---|---:|
| Mean fraction of immature detectors | 0.23 |
| Mean false positives per simulated day | 1.76 |
| Recorded intrusion incidents detected | 7 of 7 |

The reported 90 percent confidence intervals accompanying the two means are plus or minus 0.01 and 0.20, respectively.

The authors also report detection of at least 44 percent of the nonself strings present in each incident. Incident-level detection therefore did not require recognition of every constituent anomalous observation.

These results establish useful behavior of the combined architecture under the studied conditions. They are source-reported results, not measurements independently reproduced in this book.

The simulation repetitions do not provide independent new intrusion incidents, and the normal traffic model does not constitute prospective validation against a changing operational environment.

The source also distinguishes the general ARTIS architecture from the implemented system. Although an online prototype existed, the reported experimental results concern offline simulation. Detector mobility, replication and automated response remained extensions rather than evaluated LISYS mechanisms (L11, §§4.1–4.2 and 4.4).

The detector count alone does not establish total system storage or operating cost. No matched comparison with a direct, constructive or hybrid architecture establishes comparative economic preference.

L11 is a related primary account of the L03 research program, not an independent empirical replication. Its mechanism-specific observations in §4.3 explicitly summarize results reported in the dissertation.

### Information and education

Map the presumed normal training observations to $S_n$. During initial education, detector rejection is based on matches to those observations.

The corresponding exposure law $P_E$ describes how the training traffic is obtained. Its relationship to subsequent known-class encounters must be established rather than assumed.

L03, §4.2.1, p. 50, reports previously unseen normal connection patterns in the later test period. This directly illustrates the distinction between sample tolerance and true tolerance.

The reported observation does not establish the probability that a surviving detector will match unseen normal traffic. That probability depends on the detector supports and the encounter distribution, as explained in Chapter 5.

The information-indistinguishability result in §2.2 also applies. Normal-only education cannot establish whether an ambiguous unseen behavior is legitimate.

For comparative assessment, normal-class observations, available features and permitted feedback must be shared with direct and constructive alternatives. Incident labels used only for evaluation do not become training information. Operational confirmation, when used, is additional information and must be accounted for.

### Recognition geometry

For each detector, its support $A_d$ consists of observations satisfying its matching rule under the selected representation.

The structural coverage bound in §5.1 applies to a fixed language and a well-defined known class. Changing representations can change detector supports and therefore the achievable recognition region.

However, the original application is not the position-specific r-chunk model of Chapter 8. Its full-length contiguous detectors couple overlapping windows, and its Hamming matching variant defines another recognition language.

The full-length counterexample in §3.4 is therefore relevant. The existence of an absent local pattern does not by itself establish the existence of a valid full-length detector recognizing that pattern.

Different secondary representations may reduce shared structural holes, but improvement is not guaranteed. If two behaviors have identical base observations, transformations of those observations cannot recover the missing distinction.

The exact controls in §9.4 illustrate structural holes and incomplete exposure. They do not quantify their frequency in network traffic.

### Representation and construction

The original detector language has accessible symbolic structure. Candidate validity can be evaluated from the represented education observations and the matching rule.

This supports several construction alternatives:

| Alternative | Relevant comparison |
|---|---|
| Direct recognition | Learn permitted connection patterns, structured constraints or a one-class decision function from the same observations. |
| Constructive synthesis | For the contiguous matching variant, construct valid full-length detectors using the completion-count method of §4.2. |
| Coverage-oriented construction | Choose a valid repertoire to improve a specified coverage objective, using only the information permitted to competing methods. |
| Implicit compilation | Compile the exhaustive contiguous recognition predicate as described in §4.3, when the required output is exhaustive recognition rather than individual detector state. |
| Negative education | Generate candidates and reject those matching the education observations. |
| Hybrid recognition | Combine local anomaly indicators with direct constraints, incident correlation and additional evaluation. |

The full-length contiguous construction results of L05, §2.2, and L10, Theorems 4.1 and 4.6, are relevant to the corresponding symbolic matching variant.

They must not be transferred unchanged to Hamming matching or to the complete adaptive architecture.

When comparing finite repertoires, match the required output distribution or repertoire-quality requirement. When comparing exhaustive classifiers, match the exhaustive recognition predicate.

An exhaustive classifier returning only one Boolean result is not automatically a replacement for individually stateful detectors. A compiled or indexed implementation of the existing repertoire could instead preserve individual match information and the associated state transitions. Its resource costs would need assessment.

The opaque-oracle argument in §4.4 does not justify rejection as the optimal construction mechanism here. The explicit matching structure violates its assumption that no informative relationships between candidate validities are accessible.

Screening may nevertheless be economical for sufficiently small repertoires, favorable survival probabilities and inexpensive validity tests. E02 verifies the relevant finite-budget behavior in a simpler language, not the comparative costs of this application.

The representation count results in E01 also do not establish a storage advantage for these full-length detectors.

### Deployment and decisions

The original network architecture distributes recognition across monitors with common traffic visibility.

This may allow local recognition without transferring every encounter to a central classifier. However, direct local predicates and compiled local recognition mechanisms can exploit the same observation access.

The local-witness result in §6.1 identifies the underlying architectural condition. Its benefits cannot be attributed uniquely to negative education.

The original architecture distinguishes detector matching from temporal activation and confirmation. Match accumulation, decay and local sensitivity modify whether and when recognition produces an alert (L11, §§3.2 and 3.5).

The reported mechanism comparisons indicate that temporal activation thresholds can reduce false alarms, while local sensitivity can improve recognition of temporally clustered anomalous observations (L11, §4.3, PDF pp. 19–20).

These benefits are conditional on encounter timing. The authors also identify reduced sensitivity to sufficiently infrequent anomalous observations as a limitation of accumulated-match thresholds (L11, §4.6, PDF p. 22).

These are properties of the operational recognition and decision policy rather than of negative education alone. A direct or hybrid recognizer can also accumulate evidence and apply temporal thresholds.

A raw match is not necessarily a final incident decision, and the absence of a match does not establish that the network is secure.

An appropriate comparison must retain the same observation availability, aggregation rules, confirmation information, reliability assumptions and decision deadlines.

Where a direct local observation is insufficient, conditional escalation is a substantive alternative. L16, §1, provides an established example of direct distributed monitoring using sufficient local conditions, although its particular geometric monitoring problem differs from intrusion detection.

### Operating lifetime

Changing legitimate traffic can invalidate previously tolerant detectors. Detector replacement may vary finite-repertoire coverage, while confirmation can supply information unavailable during initial education.

L11, §4.3, PDF p. 20, reports a separate memory experiment using 1,000 synthetically generated nonself strings representing new internal connections.

The initial challenge produced recognition of 25 percent of those strings. After allowing up to 10 percent of detectors to become memory detectors, with their activation thresholds reduced from 10 to one, the authors repeated the challenge 20 simulated days later and reported recognition of 75 percent.

This illustrates the potential value of retaining recognition mechanisms associated with previous encounters. It does not isolate a construction-specific benefit of negative education: retained state, activation thresholds and detector turnover affect the comparison.

Direct signature caching and hybrid anomaly-and-signature recognition can exploit similar operational information. A matched comparison must account for the information supplied by the initial challenge, memory allocation, update costs and the subsequent decision policy.

These mechanisms do not remove the need to assess maintenance costs, temporary recognition unavailability, incorrect tolerization and operator workload.

The lifecycle framework in §§6.2–6.3 applies to these costs. Its illustrative crossover and renewal models are not measurements of this network architecture.

The comparative operating lifetime, communication requirements and resource budgets remain undetermined for any proposed new deployment.

## 10.3 Application assessment record

The documented system supports the following assessment under the diagnostics of Chapter 7.

| Assessment dimension | Conclusion |
|---|---|
| Recognition feasibility | Conditional on the connection representation, incident definition and permissible errors. Some relevant distinctions require additional observations. |
| Complementary representation | A feasible option. No matched implementation establishes comparative economy. |
| Negative education | A demonstrated construction mechanism. Accessible symbolic alternatives prevent an inference of construction-specific superiority. |
| Distributed architecture | A plausible arrangement under the stated observation and resource assumptions. Its advantages are also available to direct or compiled local recognition. |
| Generalization | Dependent on normal exposure, target encounters, representation and decision policy. The finite models do not establish operational accuracy. |
| Lifecycle preference | Undetermined without matched construction, operation, maintenance and decision accounting. |

The existence of the historical implementation establishes practical possibility within its studied scope. It does not establish that a contemporary deployment should adopt the same architecture.

### Smallest decision-changing assessment

A further application investigation would first require a particular deployment with independently specified recognition requirements and resource budgets.

The smallest useful comparative test would be a bounded paired replay of the same labeled operational trace, using the same observation access and an education period preceding evaluation.

Compare negative education with a feasible direct local recognizer and, for contiguous matching, a constructive alternative producing the same required repertoire distribution. Use compilation as an additional comparator when the required recognition and state contracts permit it.

Fix the construction budget, deployment limits, decision rules, evaluation period and acceptable error and delay criteria before evaluation. If adaptation is essential to the proposed advantage, include one specified update or renewal event.

Record construction completion, resource use, held-out normal errors, incident-level target outcomes, unresolved decisions, delay, communication and maintenance. Evaluation labels must not be used for selecting the construction strategy or tuning its parameters.

The immediate question is whether screening provides a consequential benefit under these matched requirements. If a feasible alternative achieves the required decisions and resource limits more economically, the rationale for preferring negative education is weakened.

If the available observations cannot support acceptable decisions, the recognition problem must be revised before construction methods are optimized.

One bounded replay would provide evidence for that deployment and trace, not a universal performance ranking. If its outcomes are insufficient to distinguish the alternatives, retain the assessment as undetermined.

No such comparative application experiment has been conducted as part of this book.

## 10.4 What transfers to other applications?

The transferable results of this book concern relationships between recognition mechanisms and their constraints.

A restricted recognition language can favor complementary representation. Accessible symbolic structure can favor deliberate synthesis or compilation. Opaque validity access can favor empirical search. Sufficient local evidence can favor distributed operation.

These conditions are distinct and need not hold simultaneously.

The network intrusion detection assessment illustrates a system with accessible symbolic matching structure. A contrasting application would involve recognizers whose physical configurations can be generated and tested but whose complete recognition behavior is difficult to predict.

Such a system could provide a stronger rationale for empirical education, particularly if deployment requires individually instantiated recognizers. The opaque search model explains one component of this rationale, but does not establish the necessary physical, statistical or economic premises.

### Future application considerations

The following candidates illustrate different possible applications of the suitability framework. They are preliminary conjectures, not completed application assessments.

#### Molecular recognition through aptamer counter-selection

A candidate molecular recognizer can be specified by its sequence without necessarily possessing an accurate predictive description of its recognition behavior.

An application of negative education would screen candidate molecules against a specified control population and retain those satisfying a binding or response criterion.

The relevant question is whether empirical counter-selection can economically construct useful physical recognizers when deliberate synthesis is difficult.

A substantive assessment must distinguish counter-selection from positive selection, amplification and iterative enrichment. It must also account for condition-dependent binding, imperfect tolerance, candidate accessibility and structure-guided or machine-learning-assisted alternatives.

#### Configurable physical computing

A configurable physical substrate could provide a recognition mechanism whose behavior is determined empirically rather than through a fully specified symbolic model.

Candidate configurations would be generated, exposed to acceptable inputs and rejected if their responses violate the tolerance criterion.

The important unresolved premises are configuration stability, inexpensive screening, useful candidate diversity and a deployment requirement for physical recognizers. Direct calibration, evolutionary optimization and surrogate-assisted search remain substantive alternatives.

#### Automatic software invariant discovery

Consider a candidate invariant $I_d(x)$ intended to hold for acceptable program executions.

An associated complementary matching predicate is

$$
m(d,x)=\mathbf{1}[\neg I_d(x)].
$$

Rejecting an invariant when an observed acceptable execution violates it is equivalent, under this mapping, to rejecting the associated complementary detector during education.

This equivalence concerns a specified filtering operation, not the entire invariant discovery process.

The accessible symbolic structure of candidate invariants permits strong competing approaches, including direct inference, constraint solving and compilation. Observational consistency also does not establish validity for every acceptable execution.

#### Distributed robotic and embedded fault detection

A local detector repertoire could be educated using observations of acceptable component behavior and deployed to initiate recovery, reconfiguration or escalation.

The suitability question concerns construction, maintenance and response requirements under constrained computation, communication or energy.

Faults that share observations with acceptable behavior remain indistinguishable at the relevant interface. Direct residual monitoring, local consistency checks, redundancy and hybrid diagnosis can exploit the same architectural opportunities.

#### Chemical sensor arrays and environmental monitoring

Candidate sensing elements could be generated or configured and screened against acceptable environmental conditions. Elements producing unwanted alarm responses would be rejected.

The important question is whether individually tolerant recognizers are preferable to collective interpretation of partially selective sensors.

Rejecting every individually reactive sensor could discard useful joint information. Environmental variation, interference and sensor degradation also complicate operational tolerance.

Multivariate classification, differential sensing, sensor fusion and adaptive baseline monitoring are substantive alternatives.

#### Preliminary comparative assessment

The following assessment concerns investigative relevance, not measured performance or the likelihood of application success.

| Candidate | Principal condition to investigate | Main competing explanation or limitation | Investigative relevance |
|---|---|---|---|
| Aptamer counter-selection | Empirical access to difficult-to-predict physical recognition | Hybrid selection and amplification complicate attribution | Strong physical-recognition contrast |
| Configurable physical computing | Economical construction of useful physical recognizers | Predictive calibration, stability and deployment requirements remain uncertain | Strong construction contrast |
| Software invariant discovery | Equivalence between constraint filtering and complementary detector rejection | Accessible symbolic structure favors direct inference and synthesis | Strong conceptual comparison |
| Robotic and embedded fault detection | Local recognition and affordable maintenance | Locality and fault recovery are not unique to negative education | Architectural comparison |
| Chemical sensor arrays | Individual tolerance versus collective recognition | Sensor fusion may exploit responses removed by individual screening | Recognition-geometry comparison |

Molecular recognition is the most informative candidate for examining construction through empirical selection because it provides a potential contrast with the accessible symbolic structure of the documented network application.

Configurable physical computing offers a related contrast within a more explicitly computational setting. Both require independent evidence about their actual recognition and construction properties before a comparative advantage can be claimed.

The remaining candidates examine other boundaries of the framework: accessible constraint languages, distributed operating requirements and the relationship between individual and collective recognition.

#### Reading leads

The following publications are starting points for possible future assessments. Their bibliographic identities have been checked, but they have not been admitted as substantively reviewed evidence for this book.

- Shangguan et al. (2006), *Aptamers evolved from live cells as effective molecular probes for cancer study*. [DOI](https://doi.org/10.1073/pnas.0602615103).
- *Machine learning guided aptamer refinement and discovery* (2021). [DOI](https://doi.org/10.1038/s41467-021-22555-9).
- *Evolution of Electronic Circuits using Carbon Nanotube Composites* (2016). [DOI](https://doi.org/10.1038/srep32197).
- Ernst et al. (2007), *The Daikon system for dynamic detection of likely invariants*. [DOI](https://doi.org/10.1016/j.scico.2007.01.015).
- Canham and Tyrrell (2003), *A Hardware Artificial Immune System and Embryonic Array for Fault Tolerant Systems*. [DOI](https://doi.org/10.1023/A:1026143128448) · [University publication record](https://pure.york.ac.uk/portal/en/publications/a-hardware-artificial-immune-system-and-embryonic-array-for-fault/).
- *Designing and optimizing microsensor arrays for recognizing chemical hazards in complex environments* (2009). [DOI](https://doi.org/10.1016/j.snb.2008.11.053).

These directions are optional applications of the framework. Their investigation is not required for completion of the monograph.

A future assessment should establish a particular recognition requirement, independently justified system properties, feasible competing mechanisms and the smallest comparison that could change the application decision.

## 10.5 Final conclusions and reopening rule

Negative education is a legitimate computational construction mechanism, not a generally preferable way of performing complement classification.

The investigation establishes five principal conclusions.

1. **Information determines what can be learned.** Known-class education alone cannot establish the correct classification of every unseen object. Direct one-class recognition shares this limitation.

2. **Representation determines what can be expressed.** Complementary representations can be economical in restricted languages, but logical complementation alone supplies no computational advantage. Equivalent representations may have different construction, storage and query costs.

3. **Access determines how recognizers can be constructed.** Empirical screening can be useful when candidate behavior is accessible through testing but difficult to synthesize deliberately. Accessible symbolic structure can instead favor direct construction or implicit compilation.

4. **Recognition geometry determines achievable coverage.** Education, repertoire enlargement and replication cannot remove structural holes while preserving the same language and strict tolerance requirements. Incomplete education can improve apparent target coverage at the expense of true tolerance.

5. **Architecture determines operational value.** Local evidence, preparation, redundancy and renewal can support economical recognition, but these advantages are not unique to negative education. Comparative preference requires matched information, decision requirements and lifecycle accounting.

The exact models and retained computational experiments verify selected consequences of these conclusions. They establish neither biological optimality nor universal computational superiority.

The documented application assessment demonstrates how to transfer the framework while preserving its assumptions and limitations. No application-level comparative advantage has been established.

The resulting reference provides a basis for identifying when negative education deserves consideration, which alternatives must be compared and what evidence would justify preferring it.

A future application can be investigated without reopening the conceptual foundation. Foundational or experimental work should be reopened only for a concrete error, failed verification, consequential missing constraint or material new evidence.

