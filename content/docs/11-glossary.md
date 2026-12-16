---
title: "Glossary and notation"
weight: 110
---

 The following tables provide a reference for [computational terminology](#table-g-1), [biological terminology](#table-g-2) and [mathematical notation](#table-g-3).

## Terminology {#terminology}

[Table G.1](#table-g-1) defines computational recognition terminology.

###### Table G.1 — Computational recognition terminology {#table-g-1}

| Term | Meaning in this book |
|---|---|
| Known class / self | True modeled class $S$; not a synonym for safe in biology |
| Target / complement | $T=X\setminus S$, not necessarily harmful |
| Education sample | Known-class observations $S_n$, potentially ordered and repeated |
| Education distribution | Law $P_E$ governing exposure when modeled probabilistically; its support need not exhaust the known class |
| Encounter distribution | Operational evaluation law, distinguished from education exposure |
| Recognition map | Depiction of class membership, education observations and recognition supports in object space; does not itself define a metric or probability measure |
| Object space | Universe $X$ of modeled objects that recognition mechanisms examine |
| Detector space | Available language $D$ of candidate recognition mechanisms, distinct from object space |
| Observed known object | Object appearing in the education sample |
| Unseen known object | Member of the true known class absent from the education sample |
| Observation access | Information about an object available to a particular learner, detector or operational site |
| Detector | Element of a recognition language with a matching predicate and support |
| Detector support | Set $A_d$ of modeled objects recognized by detector $d$ |
| Position-specific r-chunk | Detector specifying a window position and an exact pattern of length $r$ |
| Full-length r-contiguous-bit detector (rcb) | Full-length string detector matching an object when at least one aligned window of length $r$ agrees |
| Crossover closure | Region containing exactly the objects whose patterns at every selected window position occur in the corresponding sample projection |
| Representation succinctness | Relative ability of a language to express equivalent predicates compactly; distinct from construction cost |
| Representation language | Permitted form of a recognition description, including its available structures and operations |
| Complete-list crossover | Point at which the complete absent-pattern list becomes smaller than the complete observed-pattern list; not necessarily a storage or runtime crossover |
| Extendable pattern | Position-specific pattern occurring in at least one complete valid full-length detector |
| Repertoire | Finite collection $R$ of sample-valid detector entries, whether constructed or deployed; order and multiplicity may matter operationally |
| Negative education / negative selection | In the computational model, construction by exposing candidate recognizers to known-class observations and rejecting those that violate a specified tolerance criterion; distinct from subsequent deployment and the fuller biological process of thymic selection |
| Complementary recognition | Representing a modeled target region, regardless of construction route; the modeled region need not equal the true complement |
| Direct recognition | Modeling known-class membership or constraints and deciding from that model |
| One-class learning | Learning a recognition model from observations of one class without requiring representative labeled examples of the other class |
| Constructive synthesis | Building valid mechanisms using available structure rather than rejecting proposals |
| Conditional sampling | Sampling from the proposal distribution conditioned on candidate validity |
| Proposal mass | Total candidate-generation probability assigned to a specified collection of detector identities |
| Rejection sampling | Repeated candidate generation with retention conditional on satisfying a specified acceptance criterion |
| Completion count | Number of compatible valid continuations from a specified pattern and window position |
| Unranking | Constructing the item associated with a specified rank in an ordered collection without explicitly enumerating the collection |
| Exhaustive recognition | Recognition by the complete sample-valid detector set under the declared matching language; not necessarily true-target recognition |
| Opaque validity oracle | Access mechanism reporting individual candidate validity without exposing informative structure linking untested candidates; verified first success requires a successful query |
| Implicit compilation | Constructing a representation of a detector language or recognition predicate without explicitly enumerating every detector |
| Structural hole | Target object not recognized by any truly tolerant detector in the language |
| Proposal hole | Object recognizable by a truly valid detector, but with zero probability of recognition by a truly valid proposal |
| Finite-repertoire hole | Object accessible to valid proposals but not recognized by any retained detector |
| Deployment hole | Recognition unavailable at an encounter because useful detectors or their required observations are unavailable |
| Local witness | Evidence available from a local observation that suffices for a specified recognition conclusion |
| Sound local target witness | Local observation that cannot be produced by any object in the true known class |
| Clearance | Final known-class decision under a specified decision policy; not automatically implied by an absence of alerts |
| Renewal | Replacement, revalidation or updating of an installed recognition mechanism during its operating lifetime |
| Sample tolerance / empirical tolerance | No match to any observed known-class example in the strict model |
| True tolerance | No match to any object in the true known class in the strict model |
| Recognition coverage | Fraction or encounter probability of a specified class matched by a recognition mechanism; state the measure |
| Conditional match probability | Probability that a candidate drawn from the surviving proposal distribution recognizes a specified object; distinct from class-membership probability |
| Recognition-resource allocation | Distribution of available recognition capacity or querying opportunities among retained detector identities |
| Recognition saturation | Limiting recognition behavior under increasing independent repertoire size; inaccessible objects can remain unrecognized |
| Independent replication | Combining repertoires with conditionally independent recognition outcomes; does not imply independent failures after averaging over objects |
| Recognition score | Quantitative recognition measure, such as the number or conditional fraction of surviving detectors matching an object; not itself a final decision |
| Generalization | Recognition behavior on objects absent from the education sample; useful generalization must be assessed against specified classes and encounter distributions |
| Cross-reactivity | Ability of one detector to recognize multiple objects; its usefulness depends on the resulting shared recognition structure |
| Calibration | Selection or assessment of recognition parameters and decision thresholds against stated performance objectives |
| Recognition predicate | Raw match or modeled recognition outcome, distinguished from the final decision |
| Decision policy | Rule mapping available evidence and operational state to a decision |
| Abstention | Terminal unresolved decision, distinct from either class prediction |
| Matched state | Complete operationally relevant state, not merely an equal detector set |
| Viable / efficient / preferable | Meets requirements / meets stated resource budgets / offers justified comparative advantage |

## Biological terminology {#biological-terminology}

[Table G.2](#table-g-2) defines biological terminology.

###### Table G.2 — Biological terminology {#table-g-2}

| Term | Meaning in [Chapter 1](01-motivation.md) |
|---|---|
| Antigen | Molecular entity or feature recognized by an antigen receptor |
| T-cell receptor (TCR) | Recognition receptor carried by a T cell; conventional alpha-beta T-cell recognition involves presented peptide–MHC complexes |
| Major histocompatibility complex (MHC) | Molecules involved in presenting peptide fragments for T-cell recognition |
| Antigen-presenting cell (APC) | Cell presenting antigen-derived structures for recognition by T cells |
| Thymocyte | Developing T cell in the thymus |
| Positive selection | Developmental selection supporting maturation of thymocytes with suitable recognition interactions |
| Negative selection | In the biological context, elimination of thymocytes through selection-associated cell death |
| Regulatory T cell | T-cell population contributing to regulation of immune activity and tolerance |
| Central tolerance | Tolerance mechanisms operating during lymphocyte development |
| Peripheral tolerance | Tolerance mechanisms operating outside the central developmental environment |

## Symbols {#symbols}

[Table G.3](#table-g-3) collects the mathematical notation.

###### Table G.3 — Mathematical notation {#table-g-3}

| Symbol | Meaning |
|---|---|
| $X,S,T,S_n$ | Object universe, true known class, target complement, education observations |
| $y(x),\widehat y(x)$ | True binary label and predicted decision |
| $P_E,P_S,P_T$ | Education distribution, known-class encounter distribution, target encounter distribution |
| $D,V_n,V,R$ | Detector language, sample-valid set, truly valid set, repertoire |
| $m(d,x),A_d,h_R$ | Match predicate, detector support, raw repertoire recognition predicate |
| $g_i,P_i,t$ | Local/window projection, observed projection set, number of windows |
| $\ell,r,\Sigma$ | String length, matching/window length, alphabet |
| $N_P,N_N$ | Explicit positive and negative chunk counts |
| $W_P,W_N$ | Complete observed and absent position-specific chunk sets |
| $CC_r(C)$ | Crossover closure of object set $C$ at window length $r$ |
| $p_{i,u}$ | Probability under the education distribution of observing pattern $u$ at window position $i$ |
| $C_i(u)$ | Number of valid right completions from pattern $u$ at window position $i$ |
| $B_i$ | Set of patterns occurring at window position $i$ in at least one sample-valid full-length detector |
| $T^*$ | Maximum sound detection region under exact known-class knowledge |
| $T_{\mathrm{loc}}^*$ | Maximum sound target recognition region obtainable through the union of unrestricted predicates over the specified local observations |
| $P_D,p,q(x),M$ | Candidate proposal law, survival probability, conditional per-object match probability, number of retained detector entries |
| $P_{\mathrm{acc}}$ | Candidate proposal distribution conditioned on sample validity, defined when survival probability is positive |
| $q_0(x)$ | Probability that a candidate drawn from the proposal law recognizes object $x$ before conditioning on education survival |
| $a_d$ | Probability under the education distribution that candidate detector $d$ matches an education observation |
| $P_m,P_f$ | In [§5.1](05-coverage-learning.md#sec-5-1), detector support fraction relative to the complete universe and permitted conditional target miss probability |
| $F(M)$ | Expected class-conditional miss probability for $M$ independent surviving entries under fixed education and proposal conditions |
| $w(d),q_w(x)$ | Operational detector-selection probability and resulting per-attempt recognition probability for object $x$ |
| $T_+$ | Target objects having positive probability under the specified target encounter distribution |
| $L(w)$ | Expected recognition delay in numbers of tests per target encounter under the allocation model |
| $f(x),F_k$ | Per-object miss probability for one repertoire and combined class-conditional miss probability for $k$ conditionally independent repertoires in [§5.3](05-coverage-learning.md#sec-5-3) |
| $v,\alpha,\alpha_U,\delta$ | Validation encounter count, population false-positive rate, one-sided upper confidence bound and confidence error probability in [§5.3](05-coverage-learning.md#sec-5-3) |
| $TPR$ | True-positive rate; probability of a target prediction conditional on the true target class |
| $Q,K_b$ | Unbounded proposal count to the requested repertoire size and number of successful proposals in $b$ independent potential draws in rejection sampling |
| $N,k,b,Q$ | Candidate count, valid count, query budget and first-success query count in the opaque search control |
| $H,N$ | Lifecycle horizon and encounter count; $N$ is context-specific |
| $\pi,FPR,FNR$ | Target prevalence, false-positive rate, false-negative rate |
| $\bot$ | Abstention or unresolved terminal decision |
| $Z,\omega,\Psi$ | Complete initial operational state, subsequent operational inputs and conditions, downstream trace |
| $B_a,D_a,M_a,O_a,L_a$ | Initial construction, initial deployment, ongoing maintenance and storage, encounter operation, and decision-loss components for architecture $a$ |
| $F_a,v_a$ | Fixed and incremental scalar costs in the stationary lifecycle model |
| $w(x),f$ | Number of available witness sites for object $x$ and maximum number of site removals in the deterministic robustness model |

[Chapter 2](02-formal-problem.md) establishes the canonical recognition notation. Additional symbols used in particular models or cited algorithms are defined locally. The symbol $N$ denotes candidate count in the opaque search model and encounter count in the lifecycle model; these uses have separate, explicitly stated contexts.

