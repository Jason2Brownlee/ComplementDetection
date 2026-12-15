---
title: "References and evidence ledger"
weight: 120
---


## Reading status and citation policy

Stable L-identifiers are preserved from the earlier investigation. L02, L05 and L10 were reviewed in full during that investigation and subsequently independently reinspected for the relevant foundational results. The evidence ledger below is the canonical record of their findings, reading coverage and limitations.

L06 and L07 were directly inspected during T01. L14 was selectively inspected during T02 using the supplied November 1999 technical report. L02 was independently reinspected for its relevant representation results during T03, and L15 was selectively inspected as a representation-language comparator. L05 and L10 were independently reinspected for their construction, complexity and classification results during T04.

L01 and L04 were directly inspected during T05 for learning, recognition geometry, exposure design and calibration. L05's previously verified coverage findings and L14's existing statistical qualifications were retained without further source review.

L03 was selectively inspected during T06 for distributed detection, scalability, robustness and detector renewal. L16 was admitted and selectively inspected to establish a substantive direct distributed-monitoring comparator. L11 was not required because its architectural role overlaps L03.

T07 synthesizes the recorded T01–T06 findings into the suitability framework in Chapter 7. No primary source was independently reinspected or newly admitted during T07. Its integrated finite example follows from the established representation and rejection-sampling identities and was checked using the existing reference implementation.

The entries below record the editions inspected, reading coverage, precise locators, substantive findings and limitations. Inline citations use the form `L02, §IV-D, Theorems 4.2–4.3`. Subsequent synthesis relies on these recorded findings unless independent reinspection is explicitly stated. Superseded literature records are preserved in repository history.

T11 selectively reinspects L03 to establish the representation, matching access and deployment assumptions of the retained application. Other application comparisons rely on the existing evidence ledger and established mathematical results. No additional literature source is admitted.

## Reviewed computational foundations

### L02 — Esponda, Forrest & Helman (2004)

*A Formal Framework for Positive and Negative Detection Schemes*. IEEE Transactions on Systems, Man, and Cybernetics—Part B: Cybernetics, 34(1), 357–373. [DOI](https://doi.org/10.1109/TSMCB.2003.817026) · [Published full text](https://www.cs.unm.edu/~forrest/publications/PositiveAndNegativeDetectionAsPublished-02.pdf) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/15369078/).

Prior review: published §§I–VIII inspected, excluding biographies and references.

T03 review, 2026-12-15: supplied 17-page published article. Independently reinspected the relevant material in §§III-A, IV, V, VI-B and VII-E. Matching definitions, theorem statements, count equations and reduced-repertoire qualifications were checked against the typeset pages. Publication metadata, DOI and public full-text access were independently verified.

Evidence and scope:

- §III-A2, pp. 362–363: crossover closure and its relationship to projected relations and natural joins.
- §§IV-A–C, pp. 364–365: matching-rule and decision-aggregation distinctions; expansion of full-length detectors into position-specific chunks.
- §IV-D, p. 365, Theorems 4.2–4.3: the r-chunk observed/absent equivalence and crossover-closed language characterization. Independently derived in §3.2 of this book.
- §V-A, pp. 366–367, Eqs. 1–3 and Fig. 2: expected complete-list counts under an independent-draw approximation for distinct uniformly sampled strings. The same expectation is exact for iid draws with replacement.
- §V-A1–2, pp. 366–367, Eqs. 4–5: reduced detector counts using overlapping-window dependencies. The positive count comparison excludes information needed to identify implicit matches.
- §V-B and §VI-B, pp. 367–369: structural generalization, closure and limitations of the matching languages.
- §VII-E, p. 371: implementation considerations for detector generation, storage and lookup.

Verified correction: Theorem 4.1 extends detector-set complement duality to full-length rcb detectors. Under the stated definitions, this extension fails. The independent counterexample in §3.4 of this book establishes the failure of this identity under the stated definitions.

The inferred equality of the positive conjunctive and negative disjunctive full-length language classes also fails. Positive conjunctive full-length matching can represent every crossover-closed region, whereas negative disjunctive full-length matching cannot. Section 3.4 gives the construction and an exact three-bit counterexample. This also invalidates the associated claim of a strict expressive restriction for positive conjunctive full-length matching relative to r-chunks.

The statement of Theorem 4.3 for r-chunks is correct; its proof contains an apparent PD/PC typographical substitution when invoking Theorem 4.2. The independent proof in §3.2 avoids reliance on that substitution.

Implication: retain the exact r-chunk representation equivalence and complete-list count crossover. Do not transfer the detector-complement identity to full-length rcb detectors. The nonuniform-marginal expectation and convexity comparison in §3.3 are elementary derivations extending the uniform count benchmark.

Limitations: reduced-count optimality, the expected closure-size approximation and all permutation results were not independently reproduced during T03. No general storage, construction, communication, accuracy or lifecycle advantage follows from the complete-list count result. The paper's implementation comparisons are not a matched comprehensive economic assessment.

### L05 — D'haeseleer, Forrest & Helman (1996)

*An Immunological Approach to Change Detection: Algorithms, Analysis and Implications*. IEEE Symposium on Security and Privacy, 110–119. [DOI](https://doi.org/10.1109/SECPRI.1996.502674) · [Author manuscript](https://www.cs.unm.edu/~forrest/publications/ieee-sp-96-neg-selec.pdf) · [DBLP record](https://dblp.uni-trier.de/rec/conf/sp/DhaeseleerFH96.html).

T04 review, 2026-12-15: supplied ten-page author prepublication manuscript. Reinspected §§1–5, the construction recurrences, complexity expressions, coverage analysis, Table 1 and Fig. 2. Publication metadata were independently corroborated and the public manuscript link was accessible. The final proceedings edition and cited technical reports were not separately inspected. Locators refer to the supplied manuscript's page sequence.

Construction evidence:

- §2.1, pp. 2–3, Eqs. 1–2: rejection generation and approximate repertoire-size and generation-cost analysis. The matching-probability and independence assumptions limit these estimates.
- §2.2, pp. 3–4: dynamic-programming counting of valid full-length contiguous detectors and constructive sampling through enumeration ranks.
- §2.3, pp. 4–5: coverage-oriented greedy construction with updated completion counts.
- §5, p. 10: construction-memory and repertoire-size trade-offs; no established general superiority of positive or negative detection.

The construction recurrence uses overlapping windows and has been independently derived in §4.2 of this book. Its dense table has $(\ell-r+1)2^r$ entries. The revised operation-counting formulation handles the boundary case $r=\ell$ explicitly rather than reproducing the manuscript's $\ell-r$ complexity factors. Integer widths, input processing and output costs must be accounted for separately.

Coverage evidence for T05:

- §2.4, p. 5: structural holes persist when the complete valid repertoire cannot recognize particular nonself strings. Independent repertoires using unchanged matching and tolerance constraints cannot remove these holes.
- §3.1, pp. 6–7, Table 1: the reported 8–41% greedy repertoire reductions are relative to independence-based repertoire-size predictions, not a measured matched random-construction baseline.
- §3.2, pp. 7–8, Fig. 2: the experiment uses a 3.2 MB Emacs binary, one generated repertoire for each tested matching width, and 1,000 nonself test strings. The nested repertoire prefixes produce dependent curve points. The results illustrate coverage saturation and parameter-dependent trade-offs; they do not establish generalization to unseen normal behavior or comparative deployment superiority.
- §4.5, p. 9: operational schemes include exhaustive, intermittent, weighted and distributed checking. The authors acknowledge that conventional approaches may be preferable for exhaustive checking.

Normalization caution: the paper introduces failure probability over nonself strings while its matching probability and several bounds use the full string universe. If failure is conditional on uniform sampling from $X\setminus S_n$, and $H_n$ is the set of structurally undetectable objects outside the distinct education set, its exhaustive miss probability is

$$
\frac{|H_n|}{|X\setminus S_n|},
$$

provided the denominator is nonzero. The manuscript's hole-count condition using $2^\ell$ is weaker than the corresponding conditional bound.

Likewise, if each valid detector covers $P_m|X|$ objects, a repertoire achieving conditional failure probability $P_f$ must satisfy

$$
M\geq
\frac{(1-P_f)|X\setminus S_n|}{P_m|X|}.
$$

This follows from the union bound on covered object counts. It does not require detector independence. The manuscript's Eq. 3 omits the universe-to-nonself normalization factor under this interpretation.

For example, with exact full-string matching, one unobserved string and all other strings observed, one detector suffices for perfect conditional detection. A bound requiring $1/P_m=|X|$ detectors would be incorrect for this setting.

These normalization observations concern the stated probability convention. They do not assert that every reported numerical result is incorrectly normalized. The experimental implementation was not reproduced.

The manuscript's additional repertoire-size bounds and parameter heuristics are not adopted as independently established results.

Implication: expensive rejection is not inherent to the full-length contiguous detector language. Constructive conditional sampling and coverage-oriented synthesis are substantive competitors. The study does not establish an advantage over matched direct recognition or provide a complete lifecycle comparison.

Limitations: the published implementation, numerical experiments, technical-report proofs and additional repertoire-size bounds were not independently reproduced. Further source review requires a specific unresolved question that could change a retained conclusion.

### L10 — Elberfeld & Textor (2011)

*Negative selection algorithms on strings with efficient training and linear-time classification*. Theoretical Computer Science, 412(6), 534–542. [DOI](https://doi.org/10.1016/j.tcs.2010.09.022) · [University publication record](https://research.uni-luebeck.de/en/publications/negative-selection-algorithms-on-strings-with-efficient-training-/).

T04 review, 2026-12-15: supplied nine-page published journal edition, including §§1–5, definitions, theorem statements, construction proofs, figures and Table 1. Publication metadata were independently corroborated through the publisher and university record. Direct retrieval of the public author PDF and DOI resolution through the web tool were unsuccessful; the supplied published PDF was readable and used for substantive verification. Cited works and the preliminary conference edition were not separately inspected.

Evidence and scope:

- §2.3, p. 537, Definitions 2.1–2.2: position-specific r-chunk detectors and full-length r-contiguous detectors, with different validity and matching constraints.
- Fig. 2, p. 536: the complete detector families can induce different object classifications.
- §3, Theorem 3.1 and Fig. 3, pp. 537–538: prefix-tree and failure-link construction of an exhaustive r-chunk classifier.
- §4, Theorem 4.1, Lemma 4.2, Fact 4.3 and Figs. 4–5, pp. 538–540: pruning and graph construction for the valid full-length detector language.
- §4, Corollary 4.4, p. 540: counting valid full-length detectors using dynamic programming over the compressed graph.
- §4, Definition 4.5, Theorem 4.6 and Fig. 6, pp. 540–541: weighted failure links and threshold-language classification equivalent to exhaustive contiguous recognition.
- §4, Corollary 4.7, p. 541: finite-automaton classification without integer-output accumulation, at an additional training factor $r$.
- §1.2, p. 536, Table 1: asymptotic comparisons with earlier construction and classification algorithms. The explicitly generated repertoire size is a parameter of the earlier algorithms, whereas the compiled classifiers simulate the complete valid repertoire.
- §5, pp. 541–542: polynomial-time valid-detector existence and an explicitly unresolved question concerning optimal time and space complexity.

For nonempty training sets, the principal construction time is $O(|S_n|\ell r|\Sigma|)$. Here the source's training-set cardinality corresponds to the number of distinct education strings. Using the observation count gives a possibly looser bound.

Classification takes $O(\ell)$ under the relevant transition-access and arithmetic assumptions. The weighted contiguous classifier assumes unit-cost integer addition; Corollary 4.7 avoids that accumulation assumption. Exact detector counts also require attention to integer width.

Verified caption caution: Fig. 7, p. 541, identifies its threshold language as the valid contiguous-detector language. Theorem 4.6 and Fig. 6 instead specify the exhaustive contiguous-nonself classification language on fixed-length inputs. This is a caption inconsistency, not evidence that the two languages are equal.

Implication: explicit detector generation is unnecessary for the exhaustive binary classification contracts studied in this paper. Compilation preserves the recognition predicate and therefore its structural limitations. It does not generally reproduce the decisions of a finite sampled repertoire, and does not establish operational equivalence where explicit detector instances or restricted local deployment are required.

Limitations: the algorithmic constructions were inspected but not independently implemented or benchmarked. The paper does not establish optimal compilation complexity, comparative target accuracy, distributed deployment costs or universal superiority over small explicit repertoires and direct constraint implementations. No automaton reproduction is required for the current core model.

## Reviewed representation-language comparator

### L15 — Darwiche & Marquis (2002)

*A Knowledge Compilation Map*. Journal of Artificial Intelligence Research, 17, 229–264. [DOI](https://doi.org/10.1613/JAIR.989) · [Published full text](https://www.cril.univ-artois.fr/~marquis/darwiche-marquis-jair02.pdf).

T03 review, 2026-12-15: supplied 36-page published article. Selectively inspected §§1–3, the query and transformation distinctions in §§4–5, Tables 3, 5 and 7, and the relevant succinctness example in Appendix A. Publication metadata, DOI and public full-text access independently verified.

Evidence and scope:

- §§1–2, pp. 229–234: offline compilation, representation languages, and restricted target compilation languages.
- §3, Definition 3.1, p. 236, and Table 3, p. 237: succinctness is defined through the existence of polynomial-size equivalent representations, without requiring polynomial-time construction.
- §4, pp. 238–240: tractability of specified queries is a separate property from representation size.
- §5, Definition 5.2, p. 240, and Table 7, p. 242: efficient same-language negation is a transformation property that differs across representation languages.
- Appendix A, p. 247, proof of Proposition 3.1: a family of conjunctive formulas with exponentially large disjunctive representations.

Implication: distinguish inversion of an existing Boolean membership decision from explicit complement construction within a required language. Compactness, compilation cost, and the supported operations must be assessed separately.

Limitations: this selective review does not establish the best compiled language for negative selection. The complete compilation map, its proofs, and developments subsequent to the 2002 paper were not audited. No additional knowledge-compilation implementation or experiment is required for the current book.

## Reviewed biological foundations

### L06 — Klein, Kyewski, Allen & Hogquist (2014)

*Positive and negative selection of the T cell repertoire: what thymocytes see (and don't see).* Nature Reviews Immunology, 14(6), 377–391. [DOI](https://doi.org/10.1038/nri3667) · [Author manuscript](https://pmc.ncbi.nlm.nih.gov/articles/PMC4757912/) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/24830344/).

T01 review, 2026-12-15: supplied 33-page PMC author manuscript. Relevant main text, manuscript pp. 1–15, glossary, Boxes 1–2 and Figs. 1 and 3 inspected. Publication metadata and PMC identifier independently checked. The final typeset edition and cited primary studies were not separately reviewed. Page locators in this book refer to the manuscript's pagination.

Evidence and scope:

- Manuscript pp. 1–6, Box 1 and Fig. 1: positive selection, negative selection, alternative developmental outcomes and cortical/medullary organization.
- Manuscript pp. 6–10, Box 2 and Fig. 3: heterogeneous self-antigen expression, processing, direct and indirect presentation.
- Manuscript pp. 13–14: regulatory differentiation and potential gaps in central tolerance.
- Manuscript pp. 14–15: limitations of an affinity-only account of selection.

This is a biological review, not an engineering comparison. It supports the abstraction's biological motivation and identifies omitted mechanisms. It does not establish uniform candidate generation, independent exposure, complete tolerance or computational efficiency.

Implication: distinguish education observations from the true known class and recognition from the final response. Quantitative generalization is reserved for Chapter 5.

### L07 — Kappler, Roehm & Marrack (1987)

*T Cell Tolerance by Clonal Elimination in the Thymus*. Cell, 49(2), 273–280. [DOI](https://doi.org/10.1016/0092-8674(87)90568-X) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/3494522/).

T01 review, 2026-12-15: supplied eight-page published article, including Results, Discussion, Experimental Procedures, Tables 1–2 and relevant figures. Publication metadata and DOI independently checked. The accompanying study characterizing KJ23a was not separately inspected.

Evidence and scope:

- Table 1 and Figs. 1–4, pp. 274–276: association between I-E expression and depletion of Vβ17a-bearing peripheral T cells, including genetic-cross controls.
- Fig. 5 and Table 2, p. 276: receptor staining and developmental markers used to distinguish immature and mature thymocyte populations.
- Figs. 6–7, p. 277: selective depletion in mature populations despite detectable immature populations.
- Discussion, pp. 277–279: interpretation as clonal elimination, variation between strains, alternative tolerance mechanisms and limitations of developmental interpretation.

The study provides direct experimental evidence for selective clonal elimination in the studied system. Its population measurements are not longitudinal observations of individual cell death, and Vβ17a expression is not a universal marker of self-reactivity.

Implication: selective elimination is a defensible biological starting point for detector education. Neither completeness of tolerance nor comparative computational advantage follows.

## Reviewed one-class learning comparator

### L14 — Schölkopf, Platt, Shawe-Taylor, Smola & Williamson (1999/2001)

*Estimating the Support of a High-Dimensional Distribution*.

Reviewed edition: Microsoft Research Technical Report MSR-TR-99-87, dated 27 November 1999. [Technical report record](https://www.microsoft.com/en-us/research/publication/estimating-the-support-of-a-high-dimensional-distribution/).

Subsequent journal publication: Neural Computation, 13(7), 1443–1471, 2001. [DOI](https://doi.org/10.1162/089976601750264965) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/11440593/).

T02 review, 2026-12-15: supplied original technical report in PostScript format, converted locally to a readable 28-page PDF. Publication and report metadata independently checked. Relevant material inspected in the abstract, §§1–3 and selected portions of §5, including Proposition 4 and Theorems 7 and 9. The principal algorithm equations on printed pp. 6–7 were checked against rendered pages.

The later revised technical report and final journal edition were not independently reviewed. All substantive locators in this book refer to the supplied original report's printed pagination.

Evidence and scope:

- Abstract and §§1–2, pp. 1–5: the problem concerns estimating a region containing most probability mass from observations of an underlying distribution.
- §3, pp. 5–7, Eqs. 3–13: a regularized kernel-based decision function constructed through quadratic optimization, without requiring representative target examples or negative detector education.
- §5, Proposition 4, pp. 12–13: conditional bounds relating the parameter $\nu$ to training outlier and support-vector fractions. Its asymptotic statement has additional distribution and kernel assumptions.
- §5, Theorems 7 and 9, pp. 14–15: statistical bounds concern probability under the sampled distribution, subject to the stated function-class and margin conditions.

Implication: normal-only information access does not uniquely favor negative education. Direct one-class fitting provides a substantive competing approach. Estimation of a high-probability region is not necessarily estimation of the entire true known class, and neither implies target-detection accuracy.

Limitations: the detailed statistical proofs, optimization implementation and empirical experiments were not audited or reproduced during T02. No comparative superiority over negative selection is established here. Revisit this source only if a specific unresolved statistical or representation question requires it.

## Reviewed learning and calibration evidence

### L01 — Wortel, Keşmir, de Boer, Mandl & Textor (2020)

*Is T Cell Negative Selection a Learning Algorithm?* Cells, 9(3), 690. [DOI](https://doi.org/10.3390/cells9030690) · [Published full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7140671/).

T05 review, 2026-12-15: supplied 20-page published article. Inspected §§1–4 and Appendix A, with particular attention to the model, recognition metric, education selection and Figs. 3–7. Publication metadata and public full-text access were independently verified.

Evidence and scope:

- §2.1 and Fig. 2, pp. 3–4: aligned contiguous matching of six-position motifs.
- §§2.2–2.3 and Figs. 3–4, pp. 4–7: discrimination of unseen language strings after incomplete education; dependence on recognition overlap and matching threshold.
- §2.4 and Fig. 5, pp. 7–8: relatively weak modeled self-pathogen discrimination under random self-peptide education.
- §2.5 and Figs. 6–7, pp. 8–10: improved discrimination in some settings using greedy education-subset construction and biased peptide sampling.
- §3.2 and Appendix A.3, pp. 11, 15–16: training-set construction, reuse of optimized sets, and access to the larger modeled self-peptide collection.
- Appendix A.5, pp. 17–18: normalized surviving-receptor match counts and balanced-test-set top-decile discrimination.
- §4, pp. 11–13: interpretation as a possible biological learning mechanism and explicit absence of direct experimental validation.

Implication: incomplete negative education can produce useful discrimination in an appropriate recognition language. Its generalization mechanism is shared detector recognition, conditioned on education.

The reported ranking metric is not equivalent to the binary any-match classifier used in the core finite model of this book.

The optimized education subsets require access beyond the selected training subset itself. The randomly partitioned self-peptide control in Fig. 7B also requires attention to education exclusion and conditional evaluation populations. It does not establish distinguishability of identical conditional feature distributions.

Methodological caution: Figs. 4–5 describe graph adjacency using five shared motifs per million, whereas Appendix A.4 specifies absolute thresholds of 10,000 string motifs and 100 peptide motifs. These do not yield the stated common normalized threshold under the complete repertoire sizes in Appendix A.2. The discrepancy was not resolved through implementation inspection; no quantitative graph-statistic reproduction is claimed.

Limitations: supplementary files, original implementation and numerical experiments were not independently reproduced. The study establishes model-based learning capability, not biological confirmation or superiority over matched direct or constructive alternatives.

### L04 — Stibor, Mohr, Timmis & Eckert (2005)

*Is Negative Selection Appropriate for Anomaly Detection?* Proceedings of the 2005 Genetic and Evolutionary Computation Conference (GECCO), 321–328. [DOI](https://doi.org/10.1145/1068009.1068061) · [Author-hosted full text](https://www.stibor.net/papers/2005/gecco2005c.pdf).

T05 review, 2026-12-15: supplied eight-page conference manuscript. The first page lists Stibor, Mohr and Timmis; §10 identifies Eckert as an additional author. Publication metadata and author-hosted full-text access were independently corroborated. Locators below refer to the supplied manuscript's page sequence.

Evidence and scope:

- §3.3, p. 3, Figs. 1–2: holes, generalization and crossover-closure limitations of string matching.
- §§4–5, pp. 3–5, Figs. 3–4: variable-sized complementary detectors and direct known-class ball recognition.
- §5.2, p. 5, Eq. 2: radius selection using both target detection and false-alarm rates.
- §§7.1 and 8.1, pp. 6–7: one-class SVM comparator, normalization, training fractions and evaluation procedure.
- §8.2 and Tables 1–2, pp. 6–7: reported detection and false-alarm comparisons.
- §9, p. 7: the authors' critical interpretation of real-valued negative selection and its calibration requirements.

Implication: a direct known-region model is a substantive comparator to a finite complementary target cover. Geometry and calibration can dominate comparative recognition performance.

The reported evaluation includes training observations. Some radius settings use target-class information through the ROC-based selection criterion. These settings do not establish matched normal-only learning performance on independent evaluation data.

The claim that appropriate self-radii necessarily require target examples is stronger than the experiments establish. Normal-only calibration can target known-class probability coverage, while structural assumptions or additional information are required to justify target performance.

The one-class SVM is a genuine one-class alternative, but its fitting guarantees should be interpreted according to L14 rather than as unconditional operational false-alarm guarantees.

Limitations: no original code, independent benchmark rerun or matched lifecycle comparison was inspected. The paper's broad complexity and biological claims are not adopted as established results; Chapters 1, 3 and 4 provide narrower supported formulations.

## Reviewed distributed architecture and monitoring evidence

### L03 — Hofmeyr (1999)

*An Immunological Model of Distributed Detection and Its Application to Computer Security*. PhD dissertation, University of New Mexico, May 1999. [Full text](https://www.cs.unm.edu/~forrest/dissertations/hofmeyr-dissertation.pdf).

T06 review, 2026-12-15: supplied 135-page dissertation PDF. Relevant portions of the abstract, §§3.1.1–3.1.6, 5.1.1–5.1.5 and 7.3 were inspected. Architectural assumptions, the robustness discussion, detector renewal and Fig. 5.1 were checked against the typeset pages. Dissertation metadata and public full-text access were independently corroborated.

T11 selective reinspection, 2026-12-15: the publicly available 135-page dissertation was reopened to establish the concrete application representation, symbolic matching access and experimental deployment scope. Inspected the rendered printed pp. 30–31 and 45–50.

Additional application evidence:

- §§3.2.1–3.2.2, pp. 30–31: Hamming and aligned contiguous-bit matching; negative education against training observations.
- §§4.1–4.1.1, pp. 45–47 and Fig. 4.1: 49-bit TCP connection representation, broadcast visibility, common policy assumptions and traffic exclusions.
- §§4.1.2–4.1.3, pp. 47–49: secondary representations and temporal activation mechanisms.
- §§4.2–4.2.1, pp. 49–50: single-computer simulation using recorded traffic, chronological education and testing periods, and unseen normal patterns.

The accessible matching structure makes the corresponding symbolic construction alternatives in L05 and L10 relevant. This is an application inference, not a comparison established by L03.

The original application experiments and their numerical performance results were not independently reproduced or fully audited during T11.

Relevant evidence:

- §§3.1.1–3.1.3, pp. 23–26: finite recognition universe, fixed local memory, overlapping observations, memory-sharing communication model and complete known-class training assumption.
- §3.1.5, pp. 26–27: scalability analysis under a fixed detection problem, nonincreasing global error counts and bounded communication-cost growth. Computational time complexity is excluded.
- §3.1.6, pp. 27–28: robustness analysis under site removal, with failure defined to include any global false positive or complete loss of correct target detection.
- §§5.1.1–5.1.4, pp. 72–76: confirmation, distributed tolerization, finite detector lifetimes and memory mechanisms.
- §5.1.2, p. 73: conservative education based solely on the existing complementary recognition region cannot extend that region.
- §5.1.5, pp. 76–78 and Fig. 5.1: broadcast-network architecture and retained detector state.
- §7.3, pp. 104–105: limitations involving broadcast visibility, operator dependence, representation, ambiguous events and anomaly-detection assumptions.

Scope qualification: the communication analysis concerns a particular memory-sharing architecture rather than arbitrary distributed protocols. The robustness criterion does not require complete target coverage. Local sound recognition and resilience to site removal are also available to direct predicates under equivalent information and deployment conditions.

The displayed modified classification function on p. 28 apparently reverses the inequality in its communication-sufficiency condition. It gives normal classification when $C\geq k$, whereas the accompanying explanation requires normal classification when too few memories are available. The displayed function is not adopted as written.

The descriptive-complexity argument in §3.1.4 is not used as an exact implementation-storage identity.

The renewal mechanisms provide architectural motivation. Their stochastic analyses, including Eq. 5.3, and their experimental performance have not been independently reproduced. Chapter 6 instead uses a separately defined exact renewal-cycle accounting example.

Implication: retain distributed recognition, local tolerance, redundancy and renewal as conditional engineering mechanisms. Do not attribute their advantages uniquely to negative education or infer superiority over matched direct architectures.

Remaining uncertainty: comparative lifecycle performance under realistic observation access, communication, reliability and maintenance constraints.

### L16 — Garofalakis & Samoladas (2017)

*Distributed Query Monitoring through Convex Analysis: Towards Composable Safe Zones*. 20th International Conference on Database Theory (ICDT 2017), LIPIcs 68, Article 14, pp. 14:1–14:18. [DOI and published full text](https://doi.org/10.4230/LIPIcs.ICDT.2017.14).

T06 review, 2026-12-15: supplied published 18-page article. Selective inspection of §1, pp. 14:1–14:4, including the geometric monitoring setup and Fig. 1. Publication metadata, DOI and public full-text access were independently verified.

Reason for admission: L03 motivates avoiding communication between local recognition systems. L16 supplies a substantive non-immune-inspired comparator for local monitoring and communication triggered by constraint violations.

The model represents the global stream state as a convex combination of local states. Local drift vectors maintain this relationship relative to a synchronized reference state.

If every local drift vector belongs to a common convex safe zone contained in the global admissible region, the global state is also admissible (§1, p. 14:2).

This is a sufficient global admissibility condition. A local safe-zone violation need not establish global inadmissibility.

The paper develops additional safe-zone composition and quality results. The relevant geometric criteria are introduced in §1, p. 14:3. The authors explicitly distinguish such criteria from guarantees about communication cost on p. 14:4.

Implication: direct distributed monitoring can use local sufficient conditions and conditional communication. Its monitored global condition and synchronized reference state constitute information that must be supplied and accounted for.

Limitations: the full safe-zone composition theory was not independently audited or implemented. No comparison with negatively educated detectors is established. No continuous-space model or distributed monitoring simulator is required for the present book.

## Prioritized reading leads (not yet evidence)

| ID | Work and access lead | Gap / task |
|---|---|---|
| L11 | Hofmeyr & Forrest (2000), [Architecture for an artificial immune system](https://doi.org/10.1162/106365600568257) | Reserve; overlaps reviewed L03. Reopen only for a specific unresolved architectural question. |
| L08 | Mayer et al. (2015), [How a well-adapted immune system is organized](https://pmc.ncbi.nlm.nih.gov/articles/PMC4434741/) | Reserve; biological economics remains outside the computational foundation unless needed to resolve a specific question. |

Read only the sources needed to resolve a named question. The planning ceiling is governed by workflow/PLAN.md. Unreviewed leads are not evidence. Recheck publication metadata, links, editions and exact locators whenever a new source is admitted.


