# Research charter

Status: investigation closed at G0 following literature
review and residual feasibility audit · 2026-12-14

## Motivation and thesis

The original inspiration is thymic negative selection: generate recognition mechanisms, expose them to examples of one class, exclude those that recognize it too strongly, and deploy survivors against previously unfamiliar objects. The target is not directly sampled during education. The research asks not whether that strategy can work, but **whether there is a principled reason to choose it**.

**Primary research question (Q0):** Under what independently justified information, representation, and resource constraints, if any, does negative detector education offer a construction or lifecycle advantage over the strongest feasible equal-information alternatives, including constructive synthesis of the same recognition mechanisms?

**Working thesis:** Knowledge accessible during construction can sometimes be converted into reusable, autonomous local recognition mechanisms. Where detector language and operating constraints favor local positive evidence of target membership over establishing absence of membership in the known class, savings in recurring computation, communication, latency or decision loss may offset education, deployment, imperfect coverage and renewal costs. This is a conditional possibility, not a claim about evolutionary optimality.

**Strong competing thesis (H0):** Any advantage attributed to negative detector selection is a benefit of representation, precomputation, locality, indexing, constraints, or distribution that a direct or hybrid model can obtain at equal or lower cost. Rejection-based education adds no unique advantage once these are controlled.

A weaker finding (H1) may be that negative education is a viable construction route to an advantageous architecture, though not the cause of the architecture's advantage. Distinguish H1 from evidence that education itself reduces cost. Do not treat failure to reject H0 as proof of universal equivalence.

## Razor and scope

An instance of the focal mechanism requires (1) candidate recognizers, (2) exposure to examples/properties of a known class, (3) rejection of recognizers based on responses to that class, (4) use of survivors as evidence of membership in the target complement. The unit of selection is the recognizer; the unit of detection is an object or encounter. A negative label, negative score, or logical complement alone is insufficient.

Core: artificial negative selection, local detector repertoires, matched direct recognition and one-class learning, alternative synthesis of the same repertoire, distributed operation, cost of education and use. Biology supplies constraints and inspiration, not a claim that engineered models reproduce all immunity. Out of scope: new biological experiments, general theory of selection, broad comparative survey of philosophy, full-scale intrusion detection deployment, general-purpose recommendation, new neural architecture. Negative databases, complementary labels, epistemology and engineering are related only where they sharpen the model or challenge novelty. At most one concrete transfer case in the report; no obligation to demonstrate multiple domains.

## Definitions

- Universe X: fixed modeled objects and context for a given run; self S, target T = X minus S. These are ground truth in a toy model only. Real immune responses are not equivalent to self/nonself classification or harmful/harmless judgments.
- Education data: sampled known-class observations, not an oracle over X except explicit oracle controls. Specify sampling distribution, exposure, noise, and permitted membership queries.
- Detector: bounded representation of a recognition predicate, possibly with restricted local observations. Repertoire: collection of detectors, including location and multiplicity where relevant.
- Recognition: evidence/score, not necessarily action. A no-match may mean unresolved, not normal. Compare binary classification or explicit abstention/escalation using the same decision semantics and deadlines.
- Direct recognition: model the observed class and use membership/nonmembership to decide; direct constraint models may emit a local violation. Complementary recognition: represent target membership; negative education is one construction method. Direct target training using target labels is a separate oracle/upper-bound comparator, never an equal-information baseline.
- Advantage: lower lifecycle cost at matched performance constraints, or Pareto improvement across specified resource/loss dimensions. Report cost vectors before choosing weights; meaningful quantities include bits, matches, bytes stored, messages/bytes moved, delay, errors and abstentions.

## Subquestions and initial conjectures

| ID | Question / conjecture | Key discriminator / falsifier |
|---|---|---|
| Q1 | What is the mechanism and its biologically supported abstraction? | Evidence of positive selection, self exposure, peripheral control, cross-reactivity; distinguish modeled assumptions from biological claims. |
| C1 | Restricted target cover may be more compact/evaluable than a direct self cover. | Exact or bounded cover costs, same predicate language; if direct constraints or general Boolean negation close gap, attribute it to language, not selection. |
| C2 (architectural explanation) | Local target witnesses may avoid coordination for time-critical alerts under limited access. | Compare both polarities with direct local constraints, routing/indexing, replicated/partitioned models and hybrid escalation. If matched local witnesses close gap, locality is the explanation. |
| C3 | Upfront education can amortize over repeated encounters, if savings survive matched error and coverage costs. | Derive per-encounter costs from model, estimate crossover, test at held-out horizons. A tautological break-even given assumed savings is not a finding. |
| C4 (optional) | Environmental change alters advantage via invalidation and repair. Direction may reverse for local updates. | Matched drift, access to feedback and update budgets; contrast full retraining and local repair. |
| C5 (support) | Detector cross-reactivity can trade off survival, coverage and errors; an interior cost optimum may occur in specific regimes. | Test boundaries and optimize both sides. Reject universal claim; account for dependencies. |
| Q2 | Is negative education itself cheaper or more useful than constructive synthesis of the same detectors? | Hold deployed repertoire/predicate and decision rule fixed; compare construction routes and accessible information. |
| Q3 | What conditions prevent recognition in either architecture? | Structural holes, insufficient samples, indistinguishable local observations, no-free-lunch cases. |
| Q4 | Where does the abstraction transfer? | One external case sharing the constraints; compare mechanism rather than verbal analogy. |

Q2 is the primary discriminator. C1–C3 characterize possible advantages of the deployed representation and architecture, but do not establish an advantage of negative education. Retain Q1 and Q3 as validity and boundary checks. C4 and Q4 are outside active scope; C5 is retained only where necessary to explain a surviving construction result. At G1, replace speculative claims with precise propositions about explicit model families or retire them.

L02, L05 and L10 establish substantial prior art for
C1, the structural component of Q3, and the
construction, evaluation and coverage trade-offs
underlying C3 and C5.

L02 and L05 anticipate C2 without isolating a
coordination advantage against strong matched
alternatives.

These results are benchmarks rather than candidate
original contributions. L05 replaces rejection
education with constructive detector generation.
L10 additionally eliminates explicit detector
generation when exhaustive classification is the
required output.

Q2 remains logically open but is substantially
narrowed. Its remaining relevance depends on an
independently motivated setting in which symbolic
construction, implicit compilation or direct
constraint recognition cannot obtain equivalent
outcomes at equal or lower lifecycle cost.

The inability to deploy an implicit classifier does
not by itself establish an advantage of rejection
over explicit constructive generation.

Do not continue investigating ordinary string-based
negative selection solely for detector-count,
coverage, construction-complexity, classification-
complexity or distributed-recognition advantages
already characterized in the literature.

The residual feasibility audit identified opaque
candidate matching with required explicit recognizers
as the strongest remaining construction-specific
mechanism.

Under unstructured validity-oracle access, empirical
screening is query-optimal, but its optimality follows
from generic black-box search rather than complementary
recognition. L05 already anticipates the generality of
generate-and-test construction under arbitrary matching
rules.

No independently motivated model family preserving a
consequential and potentially original construction
comparison has been established.

Q2 remains logically open but is retired from active
investigation. This is a contribution and feasibility
decision, not a proof of H0.

## Contribution razor

A result must change a reasonable choice of architecture, establish a nontrivial bound or impossibility, discriminate competing explanations, or materially correct an established claim. An elegant taxonomy, arithmetic identity, or simulation where one side wins due to arbitrary costs is insufficient. Novelty must be relative to Esponda, Hofmeyr, D'haeseleer, Stibor, Wortel and strong external baselines. Prefer a modest precise result over a universal slogan.

Success can be a supported conditional advantage, a no-advantage/equivalence result, or identification of a missing assumption that changes published conclusions. Simulations cannot prove universal statements or establish biological optimality. If the question is already answered, stop or integrate into parent project. If a direct comparator dominates, report that; do not restrict it after seeing results. See README gates and review log.

A construction-specific claim requires a comparison against feasible alternative construction methods with matched information, prior knowledge, representation capabilities, and resource constraints. An architectural advantage alone is insufficient unless it constitutes a distinct, consequential contribution not already established in prior work.

Stop before implementation if no independently motivated model family and unresolved discriminating question survive the literature review.
