# Literature queue and evidence ledger

Status: initial research leads, not completed critical reviews. Links point to publication records, DOI landing pages or available author/full texts; access, versions and bibliographic metadata must be checked against the actual source. No claim of exhaustive novelty search. The prior parent-catalog reading can be reused only with exact source locators and review coverage.

## A. Closest prior art — first pass (10 works)

First batch, in descending redundancy-risk order: L02, L12, L10, L05, L04. Review sequentially and stop early if the remaining research question is resolved. Inspect dissertation contents and relevant chapters; document omissions. Use exact source versions and locators.

Remaining A/B/C entries are conditional candidates, not mandatory readings. Admit each only to resolve a named uncertainty that could change a research decision.

| ID | Work | Question to extract / threat to novelty |
|---|---|---|
| L01 | Wortel et al. (2020), [Is T Cell Negative Selection a Learning Algorithm?](https://pmc.ncbi.nlm.nih.gov/articles/PMC7140671/) | Generalization, representative self samples, cross-reactivity and limits of discrimination. |
| L02 | Esponda, Forrest & Helman (2004), [A Formal Framework for Positive and Negative Detection Schemes](https://doi.org/10.1109/TSMCB.2003.817026) ([author draft](https://www.cs.unm.edu/~forrest/publications/Positive%20and%20Negative%20Detection.pdf)) | Detector cover duality, holes, costs, distributed advantages. Extract exact propositions; highest overlap risk. |
| L03 | Hofmeyr (1999), [An Immunological Model of Distributed Detection and Its Application to Computer Security](https://www.cs.unm.edu/~forrest/dissertations/hofmeyr-dissertation.pdf) | Distributed communication, detection and scaling; precise constraints and comparisons. |
| L04 | Stibor, Mohr, Timmis & Eckert (2005), [Is Negative Selection Appropriate for Anomaly Detection?](https://doi.org/10.1145/1068009.1068061) | Direct recognition, calibration and empirical failure; identify assumptions and test comparators. |
| L05 | D'haeseleer, Forrest & Helman (1996), [An Immunological Approach to Change Detection: Algorithms, Analysis and Implications](https://dblp.uni-trier.de/rec/conf/sp/DhaeseleerFH96.html) | Detector generation, distribution, holes, bounds and possible economic results. |
| L06 | Klein, Kyewski, Allen & Hogquist (2014), [Positive and negative selection of the T cell repertoire: what thymocytes see (and don't see)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4757912/) | Actual education architecture and its limits; positive selection and regulatory fates. |
| L07 | Kappler, Roehm & Marrack (1987), [T Cell Tolerance by Clonal Elimination in the Thymus](https://doi.org/10.1016/0092-8674(87)90568-X) | Evidence for deletion, unit of selection, limitations. |
| L08 | Mayer, Balasubramanian, Mora & Walczak (2015), [How a well-adapted immune system is organized](https://pmc.ncbi.nlm.nih.gov/articles/PMC4434741/) | Expected cost, receptor coverage, encounter delay; distinguish pathogen adaptation from tolerance. |
| L09 | Forrest et al. (1994), [Self-Nonself Discrimination in a Computer](https://doi.org/10.1109/RISP.1994.296580) | Original motivating assumptions and detector generation. |
| L10 | Elberfeld & Textor (2011), [Negative selection algorithms on strings with efficient training and linear-time classification](https://research.uni-luebeck.de/en/publications/negative-selection-algorithms-on-strings-with-efficient-training-/) | Efficient implicit representations; strong negative baseline, not merely random detector sampling. |

## B. Comparators, biological constraints and extensions (12 works)

Review after G1a. Order may change based on A. Keep the cumulative cap; some sources may be redundant with a dissertation.

| ID | Work | Question to extract |
|---|---|---|
| L11 | Hofmeyr & Forrest (2000), [Architecture for an artificial immune system](https://doi.org/10.1162/106365600568257) | ARTIS/LISYS architecture, measured cost, positive feedback and activation. |
| L12 | Esponda, [Negative Representations](https://www.cs.unm.edu/~fesponda/articles/dissertation.pdf) (doctoral dissertation; verify year on title page) | General negative representation and complement data structures, direct overlap with theory. |
| L13 | Ji & Dasgupta (2009), [V-detector: An efficient negative selection algorithm with “probably adequate” detector coverage](https://digitalcommons.memphis.edu/facpubs/3327/) | Variable detector size, coverage guarantees and accounting. |
| L14 | Schölkopf et al. (2001), [Estimating the Support of a High-Dimensional Distribution](https://doi.org/10.1162/089976601750264965) | Direct one-class model, information and assumptions. |
| L15 | Darwiche & Marquis (2002), [A Knowledge Compilation Map](https://doi.org/10.1613/JAIR.989) | Preprocessing, representation size, tractable operations and negation. Does it subsume our explanation? |
| L16 | Garofalakis & Samoladas (2017), [Distributed Query Monitoring through Convex Analysis: Towards Composable Safe Zones](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ICDT.2017.14) | Local constraint certificates; competing explanation for coordination savings. |
| L17 | Scott & Nowak (2006), [Learning Minimum Volume Sets](https://jmlr.org/papers/v7/scott06a.html) | One-class support estimation, reference measure and sample limits. |
| L18 | Tax & Duin (2001), [Uniform Object Generation for Optimizing One-class Classifiers](https://jmlr.csail.mit.edu/papers/v2/tax01a.html) | Synthetic outliers, implicit priors, tuning without real target labels. |
| L19 | [Theories and Quantification of Thymic Selection](https://pmc.ncbi.nlm.nih.gov/articles/PMC3912788/) (2014) | Mathematical selection models and measured/assumed parameters. |
| L20 | Anderson et al. (2002), [Projection of an Immunological Self Shadow Within the Thymus by the Aire Protein](https://doi.org/10.1126/science.1075958) | Mechanism of self exposure and coverage. |
| L21 | [Revisiting negative selection algorithms](https://pubmed.ncbi.nlm.nih.gov/17535140/) (2007) | Historical algorithms, known holes, scalability, and citations to criticisms. |
| L22 | [Negative selection in anomaly detection—A survey](https://www.sciencedirect.com/science/article/pii/S1574013723000242) (2023) | More recent state of the field; locate primary work that may close remaining gap. |

## C. Reserve queue (14 works)

Do not read automatically. Select only to resolve a named claim, replace a redundant A/B reading, or red-team a surviving conjecture. Total full-text review cap 30. For papers with only a landing link, obtain full text independently before review.

| ID | Work | Trigger |
|---|---|---|
| L23 | Stibor (2006), [On the Appropriateness of Negative Selection for Anomaly Detection and Network Intrusion Detection](https://tuprints.ulb.tu-darmstadt.de/681/1/dissertation_thomas_stibor.pdf) | L04 insufficient to settle calibration or complexity objection. |
| L24 | Ji & Dasgupta, [Real-valued negative selection algorithm with variable-sized detectors](https://digitalcommons.memphis.edu/facpubs/3128/) | Compare original and improved detector construction. |
| L25 | Ashby & Hogquist, [A guide to thymic selection of T cells](https://www.nature.com/articles/s41577-023-00911-8) | Update biological abstraction after older work. |
| L26 | [Quantifying selection in immune receptor repertoires](https://pmc.ncbi.nlm.nih.gov/articles/PMC4103359/) (2014) | Empirical proposal and selection distributions. |
| L27 | Mayer et al. (2019), [How a well-adapting immune system remembers](https://pubmed.ncbi.nlm.nih.gov/30988203/) | If drift/renewal remains in scope. |
| L28 | Khan & Madden (2014), [One-class classification: taxonomy of study and review of techniques](https://www.cambridge.org/core/journals/knowledge-engineering-review/article/oneclass-classification-taxonomy-of-study-and-review-of-techniques/EEDBC97CFD54B2B65BEB5FCD71593782) | Ensure relevant comparator classes are not omitted. |
| L29 | [On the evaluation of outlier detection and one-class classification: a comparative study of algorithms, model selection, and ensembles](https://doi.org/10.1007/s10618-023-00931-x) (2023) | Fair model selection and evaluation protocol. |
| L30 | [Critical Review for One-Class Classification: Recent Advances and Reality Behind Them](https://doi.org/10.1002/widm.70058) | Newer challenges to baseline claims; verify publication date/edition. |
| L31 | Ishida et al. (2017), [Learning from Complementary Labels](https://arxiv.org/abs/1705.07541) | If information-acquisition economics or label polarity is retained. |
| L32 | Frolov & Oseledets (2016), [Fifty Shades of Ratings: How to Benefit from a Negative Feedback in Top-N Recommendations Tasks](https://arxiv.org/abs/1607.04228) | If exploring one transfer case; hidden positive/population information. |
| L33 | Esponda et al., [Negative Surveys](https://arxiv.org/abs/math/0608176) (2006 preprint) | Distinguish negative information acquisition from detector education. |
| L34 | Mitchell (1977), [Version Spaces: A Candidate Elimination Approach to Rule Learning](https://ijcai.org/proceedings/1977/68) | Detector/hypothesis elimination and distributed intersection. |
| L35 | Ashby (1960), [Design for a Brain](https://doi.org/10.1007/978-94-015-1320-3), §§11/5–10, Chs. 15–17 | Selective repair, resampling, adaptation cost; use targeted sections. |
| L36 | Aubin (1991), [Viability Theory](https://doi.org/10.1007/978-0-8176-4910-4), §§4.1, 4.4–4.5 | Local vs joint feasibility if transfer to constraint monitoring is justified. |

## Targeted novelty search (bounded)

At G1 search backward and forward citations of L02/L03/L04/L01, then one targeted query set for (a) cost-based positive/negative detection, complement covers, local witnesses, distributed monitoring, communication complexity, knowledge compilation; (b) post-2023 NSA theory and direct one-class baselines. Log search date, query, inclusion/exclusion criteria, top relevant sources and what remains uncertain. No exhaustive claim. Reserve at most two more targeted searches at G2/G5. Look actively for a paper whose results make this project unnecessary.

## Evidence ledger — append compact records here, not separate notes

Review status is recorded in individual ledger entries. Unreviewed works remain research leads. Preserve imported reviews only with verified source editions and locators. Use P1 for each paper; use P2 to consolidate.

Template (≤250 words per source, plus critical locators):

```markdown
### Lxx — Author, title (year), status: full / partial / inaccessible / skipped
- Source/version/access and actual reading coverage:
- Problem, mechanism, assumptions and comparator:
- Strongest relevant result(s), exact section/page/figure/equation:
- What this establishes / does not establish:
- Overlap or conflict with Q/C IDs; proposed update to theory or protocol:
- One highest-value follow-up (or none):
```

### L02 — Esponda, Forrest & Helman, A Formal Framework for Positive and Negative Detection Schemes (2004), status: full

- Source/version/access and actual reading coverage: IEEE Transactions on Systems, Man, and Cybernetics—Part B: Cybernetics, 34(1), 357–373. [Published full text](https://www.cs.unm.edu/~forrest/publications/PositiveAndNegativeDetectionAsPublished-02.pdf); [DOI](https://doi.org/10.1109/TSMCB.2003.817026). Sections I–VIII inspected; references and biographies excluded. Supplied July 17, 2002 draft: title page verified; remaining pages not reviewed separately because of corrupted text extraction.
- Problem, mechanism, assumptions and comparator: Shared normal samples; finite binary strings; position-specific r-chunks and contiguous-bit detectors. Positive/negative, conjunctive/disjunctive schemes classify membership in a generalized language. Statistical interpretation assumes uniform malicious-pattern probabilities. Both rejection and constructive generation are described. Distributed deployment is motivated rather than costed.
- Strongest relevant result(s), exact section/page/figure/equation: Positive conjunctive and negative disjunctive r-chunk schemes recognize identical crossover closures. Expected explicit detector counts cross at approximately $0.693\,2^r$ random self strings. Reduced repertoires preserve this crossover. Permutations improve discrimination but cannot eliminate all structural holes. [A–E]
- What this establishes / does not establish: Conditional representation advantage at matched modeled classification. Detector counts are not comprehensive computational costs. Construction, storage and lookup receive separate complexity analysis; communication and lifecycle costs remain unquantified. Quantitative plots are analytical, not independent comparative experiments. [F–G]
- Overlap or conflict with Q/C IDs; proposed update to theory or protocol: C1 substantially established for this family; C2 anticipated; Q3 structural limits established. C3 and Q2 remain open. Constructive generation is a mandatory comparator. Q1 receives analogy, not biological validation.
- One highest-value follow-up (or none): L05, for construction complexity and alternatives to rejection.

### L05 — D'haeseleer, Forrest & Helman, An Immunological Approach to Change Detection: Algorithms, Analysis and Implications (1996), status: full

- Source/version/access and actual reading coverage: Patrik D'haeseleer, Stephanie Forrest and Paul Helman. IEEE Symposium on Security and Privacy, 110–119. [Author prepublication manuscript](https://www.cs.unm.edu/~forrest/publications/ieee-sp-96-neg-selec.pdf); [DOI](https://doi.org/10.1109/SECPRI.1996.502674). Supplied PDF pp. 1–10, §§1–5, equations, figures and tables inspected; acknowledgments and cited works excluded. Published edition not separately reviewed.
- Problem, mechanism, assumptions and comparator: Explicit self strings; full-length binary r-contiguous-bit detectors. Rejection sampling versus dynamic-programming counting/unranking and greedy coverage construction. Any detector match signals change. Deployment may be intermittent, partitioned or replicated. [A–C]
- Strongest relevant result(s), exact section/page/figure/equation: Constructive random generation is linear in input/output counts for fixed matching parameters, but exponential in matching length. Greedy repertoires are reportedly 8–41% smaller than independence-based predictions, not measured random-repertoire baselines. Structural holes persist across repertoires. Emacs-file experiments demonstrate coverage saturation and parameter-dependent trade-offs. [B–E]
- What this establishes / does not establish: Complementary recognition does not require rejection education. Construction/storage/coverage trade-offs are established; comprehensive lifecycle savings and superiority over direct recognition are not. [F–G]
- Overlap or conflict with Q/C IDs; proposed update to theory or protocol: Q2 substantially narrowed; H0 supported, not proved. C3 anticipated, C5 substantially precedented, Q3 established. C1/C2 lack matched direct comparisons. Q1 receives analogy only. Require constructive conditional sampling and greedy synthesis baselines.
- One highest-value follow-up (or none): L10, to assess whether implicit representation further removes explicit detector-generation and classification costs.

Critical locators:

- [A] §1–2, pp. 1–2, Fig. 1: information access, detector/object spaces, matching semantics and distributed motivation.
- [B] §§2.1–2.2, pp. 2–4, Eqs. (1)–(2), counting recurrence and unranking: rejection burden, constructive conditional sampling and time/space complexities.
- [C] §2.3, pp. 4–5, Eqs. (3)–(4): greedy construction, coverage tracking and stopping criterion. Local greedy choices do not establish globally optimal repertoires.
- [D] §2.4, p. 5, Eq. (5): structural-hole counterexample using recombined self strings, exact hole counting, matching-rule diversity and parameter heuristic.
- [E] §§3.1–3.2, pp. 6–8, Table 1, Fig. 2, Eqs. (6)–(7): randomly generated self files and a 3.2 MB Emacs binary. Fig. 2 uses one generated repertoire per r and 1,000 tested nonself strings; nested repertoire prefixes yield dependent observations. No repeated-run uncertainty or direct-recognition comparison is reported.
- [F] §§4.1–4.5, pp. 8–9, Table 2: parameter-selection heuristics, operational schemes and acknowledgment that conventional methods may be preferable for exhaustive checking.
- [G] §5, p. 10: construction memory can be discarded after generation; greedy generation exchanges construction speed for compactness and coverage control. Positive-versus-negative detection remains explicitly unresolved.

### L10 — Elberfeld & Textor, Negative selection algorithms on strings with efficient training and linear-time classification (2011), status: full

- Source/version/access and actual reading coverage: Michael Elberfeld and Johannes Textor. Theoretical Computer Science, 412(6), 534–542. [DOI](https://doi.org/10.1016/j.tcs.2010.09.022). Supplied published journal edition; §§1–5, all proofs, Figs. 1–7 and Table 1 inspected. References inspected selectively; cited works and preliminary conference edition not separately reviewed.
- Problem, mechanism, assumptions and comparator: Explicit normal samples, finite alphabet, fixed-length strings and known position-specific matching rules. Prefix trees encode absent substrings; pruning, DAG construction and failure links compile the complete valid detector repertoire. Automaton membership determines binary classification without generating individual detectors. [A–C]
- Strongest relevant result(s), exact section/page/figure/equation: Training takes $O(|S|\ell r|\Sigma|)$ and classification $O(\ell)$ for both detector families. Contiguous-detector counting is polynomial under arithmetic-operation accounting. A finite-automaton alternative removes the classification arithmetic assumption at an additional training factor $r$. [C–E]
- What this establishes / does not establish: Exact simulation of exhaustive negative selection without rejection education or explicit repertoire enumeration. Table 1 compares asymptotic algorithms, not measured performance. No empirical accuracy, distributed deployment, lifecycle or direct one-class comparison. Optimal time and space bounds remain open. [F–G]
- Overlap or conflict with Q/C IDs; proposed update to theory or protocol: Q2 substantially narrowed; H0 strengthened but not proved. C1/C3 computational benefits are achievable through compilation; C2 remains untested. Q3 structural holes persist. Q1 receives analogy only. Implicit compilation becomes a mandatory comparator wherever deployable.
- One highest-value follow-up (or none): Conditionally, Liśkiewicz & Textor (2010), reference [27], for detector-independent simulation complexity.

Critical locators:

- [A] §§1–1.1, pp. 534–535, Fig. 1: one-class information access, induced versus true partition, binary decision semantics.
- [B] §2.3, p. 537, Definitions 2.1–2.2; Fig. 2, p. 536: complete valid detector families and distinct induced classifications. An absent chunk need not extend to a valid contiguous detector.
- [C] §3, pp. 537–538, Theorem 3.1 and Fig. 3: observed-substring tries, missing branches and failure links; deterministic compilation with linear-time classification.
- [D] §4, pp. 538–540, Theorem 4.1, Lemma 4.2, Fact 4.3, Figs. 4–5: bidirectional pruning of nonextendable substrings and construction of a DAG representing all valid contiguous detectors.
- [E] §4, pp. 540–541, Corollary 4.4, Definition 4.5, Theorem 4.6, Corollary 4.7, Figs. 6–7: detector counting, weighted failure links, threshold classification and arithmetic-cost qualification.
- [F] §1.2, p. 536, Table 1: asymptotic comparisons against D'haeseleer et al., Wierzchoń, Stibor et al. and the authors' 2009 algorithm. Explicit algorithms have an output-size parameter; the compiled classifier instead simulates the maximal repertoire. No universal dominance over small explicit repertoires follows.
- [G] §5, pp. 541–542: polynomial-time detector existence decision; optimal time and space complexity explicitly unresolved.
- [H] Presentation error: Fig. 7's caption identifies the threshold language as cont(S,r), whereas Theorem 4.6 and Fig. 6 correctly identify it as cont-nonself(S,r) on fixed-length inputs. The detector language and classification language must not be conflated.

## Integrated synthesis (replace after each batch)

- Established results and precise scope: L02 establishes representation-dependent trade-offs and structural limits; L05 establishes constructive detector generation; L10 establishes implicit exhaustive classification.
- Closest prior art and unresolved difference: L05 §2.2 explicitly anticipates the generality of generate-and-test construction under arbitrary matching rules. No independently justified residual construction problem has been identified.
- Unsupported assumptions / contradictions: Complete symbolic opacity, restricted candidate synthesis and mandatory explicit deployment are not established jointly for a concrete application.
- Candidate new propositions, including null results: The residual opaque-oracle model reduces to standard unstructured search. Its query-optimality result is not claimed as original.
- Biological abstraction and appropriate comparators: Biological motivation remains an analogy; no comparative biological efficiency claim is supported.
- Queue additions, deletions and reasons; next question: No additions or further readings recommended. Defer all remaining entries indefinitely, subject to a separately justified reopening decision.

## Bibliographic provenance

This queue combines primary references already in the supplied catalog with targeted checks of publication records/abstracts and related literature. It is a curated starting list, not a systematic review or a verified full-text bibliography. Direct links were selected where available, not every PDF link was downloaded. Verify metadata and full-text coverage in the review step.
