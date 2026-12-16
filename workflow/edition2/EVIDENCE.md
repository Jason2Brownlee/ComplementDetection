---
title: "References and evidence ledger"
weight: 120
---


## Reading status and citation policy

Stable L-identifiers are preserved from the earlier investigation. The entries below identify the publications, editions inspected, reading coverage, precise source locators, findings and limitations supporting the monograph.

L02, L05 and L10 were reviewed during the earlier investigation and subsequently independently reinspected for their retained foundational results. The other reviewed sources were selected to establish the biological abstraction, direct recognition comparators, learning limitations and distributed architecture conditions.

Inline citations use the form `L02, §IV-D, Theorems 4.2–4.3`. Where the reviewed edition differs from the final published edition, page locators refer to the edition identified in the corresponding ledger entry.

The ledger distinguishes source findings from independent mathematical derivations, interpretations and qualifications. Subsequent synthesis relies on the recorded source inspections unless independent reinspection is explicitly stated.

The application assessment uses the recorded selective reinspection of L03, the established computational results and the additional primary-source review of L11.

T13 independently reviewed the supplied versions of L08 and L11 to enrich the treatment of repertoire allocation and the historical application assessment. Both publications are admitted as reviewed sources within the stated limits of their evidence. Publications identified as future application reading leads in Chapter 10 remain outside the substantively reviewed evidence set.

The final editorial and release reviews checked consistency between the active chapters and this ledger. The original source editions were not bundled with the G5 snapshot. The release review therefore relies on the recorded primary-source inspections and does not constitute a new independent inspection of every publication or a fresh verification of every external link.

Unresolved source-specific issues are retained where relevant to the interpretation of the evidence. Results that depend on resolving those issues are not adopted as established findings.

Detailed task history and prior verification records are retained in the project workflow and repository history.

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

### L11 — Hofmeyr & Forrest (2000)

*Architecture for an Artificial Immune System*. Evolutionary Computation, 8(4), 443–473. [DOI](https://doi.org/10.1162/106365600568257) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/11130924/).

T13 review, 2026-12-15: supplied 31-page typeset manuscript, including §§1–7, figures, experimental tables, limitations, discussion and references. The PDF has defective machine-readable character encoding; substantive inspection used the rendered typeset pages.

The supplied version contains a journal footer inconsistent with the verified publication metadata. Locators below refer to the supplied PDF's page sequence, not the pagination of the final published article. The final publisher edition was not independently inspected.

Reason for review: assess whether the related ARTIS/LISYS article adds useful architectural or application evidence beyond the previously reviewed L03 dissertation.

Architecture and information:

- §§2 and 3.1, PDF pp. 3–4: distinction between recognition and harmful behavior, binary object representation and possible ambiguity of represented observations.
- §§3.2–3.3, PDF pp. 5–7 and Figs. 2–3: approximate matching, temporal activation and asynchronous detector tolerization using operational exposure.
- §§3.4–3.7, PDF pp. 7–11 and Fig. 4: memory, local sensitivity, human confirmation, finite detector lifetimes, replacement and bounded memory allocation.
- §3.8, PDF pp. 11–12 and Figs. 5–6: recognition holes and use of different representations to vary recognition coverage.
- §§4.1 and 4.4, PDF pp. 14–16 and 20–21, Fig. 7: LISYS connection representation and broadcast observation access; detector mobility, replication and automated response are not established evaluated implementation capabilities.

Reported experimental evidence:

- §4.2, PDF pp. 15–19, Tables 2–4 and Fig. 8: recorded normal traffic, seven recorded intrusive incidents, empirical-frequency simulation of normal observations and 30 simulation repetitions of the reported configuration.
- Table 3, PDF p. 18: the reported configuration uses 50 detection nodes, 100 detector entries per node, a 49-bit representation, match length 12, temporal activation and specified renewal parameters.
- Table 4, PDF p. 19: mean immature fraction 0.23 and mean false positives per simulated day 1.76, with reported 90 percent confidence intervals of plus or minus 0.01 and 0.20, respectively. All seven recorded incidents were detected under the reported evaluation conditions.
- §4.2, PDF p. 19: at least 44 percent of the nonself strings present in each incident were detected.
- §4.3, PDF pp. 19–20: reported effects of activation thresholds, sensitivity, tolerization, costimulation, multiple representations, memory and finite detector lifetimes.
- §4.3, PDF p. 20: the separate synthetic nonself challenge experiment reports recognition of 25 percent initially and 75 percent on a repeated challenge 20 simulated days later, with bounded memory retention and reduced activation thresholds.
- §4.6, PDF pp. 22–23: limitations involving traffic visibility, represented protocols, unstable normal behavior, temporal thresholds and ambiguous events.

Relationship to L03: L11 describes the same research program. Its §4.3 explicitly identifies the summarized mechanism-specific results as originating in its reference 20, the L03 dissertation. The article is not an independent empirical replication of L03. It does not resolve the previously documented apparent inequality inconsistency in L03, p. 28.

Limitations: reported results concern offline simulations using a limited set of recorded incidents and a normal traffic process generated from empirical pattern frequencies. They do not establish prospective operational performance, complete recognition coverage, actual distributed communication costs or superiority over matched direct alternatives.

The original experimental data, source code and simulation outputs were not independently inspected or reproduced.

Implication: admit complementary application evidence and architectural clarification in Chapters 6 and 10. Distinguish negative education, operational activation, confirmation, renewal, memory allocation and response. Do not attribute the performance of their combination uniquely to negative education.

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

## Reviewed repertoire allocation theory

### L08 — Mayer, Balasubramanian, Mora & Walczak (2015)

*How a well-adapted immune system is organized*. Proceedings of the National Academy of Sciences, 112(19), 5950–5955. [DOI](https://doi.org/10.1073/pnas.1421827112) · [Open-access full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4434741/) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/25918407/).

T13 review, 2026-12-15: supplied published six-page main article, pp. 5950–5955. Inspected the mathematical development, Eqs. 1–3, Table 1, Figs. 1–5, numerical findings and discussion. Publication metadata and DOI were independently corroborated.

The separately referenced supplementary appendices and supplementary figures were not supplied and were not independently inspected.

Reason for review: determine whether resource-allocation and cross-reactivity results provide a useful computational perspective beyond detector validity, repertoire size and exhaustive recognition coverage.

Relevant mathematical results:

- p. 5950 and p. 5951, Eq. 1 and Fig. 1: optimization of receptor population fractions for a specified antigen encounter distribution, probabilistic cross-reactivity and harm associated with delayed recognition.
- pp. 5951–5952 and Table 1: optimal allocation for several effective-time cost functions. In the non-cross-reactive power-law case, the optimal receptor fraction is proportional to the corresponding threat weight raised to the power $1/(1+\alpha)$. Linear effective-time cost gives square-root allocation.
- p. 5952, Table 1: dependence of the optimum on the cost function, including cases in which sufficiently low-priority antigens receive no dedicated receptors.
- pp. 5952–5953 and Fig. 2: model-specific analytical relationship between Gaussian cross-reactivity width, receptor concentration and optimized cost. The figure's normalized cost comparison must not be interpreted as a universal disadvantage of broad recognition.
- pp. 5952–5953 and Fig. 3: numerical concentration of optimized repertoires into separated receptor groups, with relatively smooth functional coverage.
- pp. 5953–5954 and Fig. 4: different optimized receptor populations can provide similar antigen coverage despite differing experiences of the modeled environment.
- pp. 5953–5954, Eqs. 2–3 and Fig. 5: competitive population dynamics can approach the specified optimum when their availability function is appropriately related to the cost function.

Assumptions and scope: the principal framework assumes a fixed antigen encounter distribution, limited total receptor resources, specified cross-reactivity and an effective cost of delayed recognition. The optimization is a theoretical characterization, not an experimentally established account of biological optimality.

The source reports numerical studies and model predictions rather than direct validation of the proposed optimal repertoire composition in biological populations.

The self-exclusion sensitivity analysis described on p. 5953 restricts available receptors near modeled self-antigens. Its supplementary details were not independently inspected. It does not establish empirical negative education or the recovery of true tolerance from incomplete normal observations.

The multiplicative dynamics of Eq. 2 also preserve a zero population for any initially absent receptor type unless an additional introduction mechanism is supplied. This is a direct mathematical consequence of the displayed equation, illustrating the distinction between an optimum's existence and its accessibility.

Computational interpretation: Chapter 5 maps the source's weighted recognition probability to a binary detector repertoire under an explicitly specified operational querying policy. The square-root allocation example in §5.2 is independently derived for a finite computational world and is not a reproduction of the biological simulations.

Implication: admit recognition-resource allocation, loss-dependent recognition priority and the distinction between receptor composition and functional coverage as complementary explanatory material. Do not treat these results as evidence that negative education constructs an optimal repertoire or offers comparative computational superiority.

Limitations: supplementary proofs, detailed numerical sensitivity analyses and the original simulation implementation were not independently audited or reproduced. No claim in the retained computational treatment requires their independent reproduction.


---

# Second-edition evidence record

## ED01 — Evidence migration and citation crosswalk

Date: 2026-12-16.

The preceding 43,327 bytes reproduce the complete original published
reference ledger from the supplied v1 working copy.

Original SHA-256:
34355c40dfb5ec13c73cb2d8e5040acea15681d3e2437c2afafb5a35db73a957

The historical record is preserved verbatim. Subsequent evidence additions
belong below this boundary.

### Citation and published-home mapping

| Original ID | Reader-facing citation | Published critical assessment | Principal chapter homes |
|---|---|---|---|
| L01 | Wortel et al. (2020) | C.4.1 | 5.4, 7.2 |
| L02 | Esponda et al. (2004) | C.2.1 | 2.4, 3.2–3.5, 7.2, 9.2 |
| L03 | Hofmeyr (1999) | C.6.1 | 6.1, 6.3, 7.2, 10.2 |
| L04 | Stibor et al. (2005) | C.5.3 | 5.4, 7.2 |
| L05 | D'haeseleer et al. (1996) | C.3.1 | 4.1–4.3, 5.1, 5.3, 7.2, 10.2 |
| L06 | Klein et al. (2014) | C.1.2 | 1.2 |
| L07 | Kappler et al. (1987) | C.1.1 | 1.2 |
| L08 | Mayer et al. (2015) | C.7.1 | 5.2, 7.2 |
| L10 | Elberfeld and Textor (2011) | C.3.2 | 2.4, 4.3, 7.2, 10.2 |
| L11 | Hofmeyr and Forrest (2000) | C.8.1 | 6.3, 10.2 |
| L14 | Schölkopf et al. (1999) | C.5.2 | 2.5, 5.3, 7.2 |
| L15 | Darwiche and Marquis (2002) | C.5.1 | 3.1, 7.2 |
| L16 | Garofalakis and Samoladas (2017) | C.6.2 | 6.1, 7.2, 10.2 |

The chapter homes identify principal uses; they do not replace the
claim-specific locator and source information in the original ledger.

### Metadata checks

Publication identities were checked against available bibliographic,
publisher and institutional records. No new substantive source
inspection or empirical reproduction was conducted during ED01's
first pass.

L14: retain the original 1999 technical report as the inspected edition.
The 2001 journal counterpart does not supply the report's page locators.

L04: the University of Kent repository record identifies Stibor, Mohr,
Timmis and Eckert as authors. The Aberystwyth institutional record lists
three authors. Retain the inherited four-author attribution with the
recorded manuscript qualification.

Metadata records:
- https://kar.kent.ac.uk/view/publisher/ACM.html
- https://research.aber.ac.uk/en/publications/is-negative-selection-appropriate-for-anomaly-detection/

L05, L06 and L11 retain manuscript-specific page locators. L03 retains
printed dissertation pagination. L10 retains the published article
edition identified in the original record.

The original source files are not bundled with the ED01 snapshot.
Original full-text inspections and source-specific scientific
qualifications remain inherited evidence.

### Preservation dispositions

All thirteen substantive source assessments are assigned published homes
in Appendix C. Existing main-text derivations, examples, findings and
limitations remain in place.

The original ledger introduction is replaced by a reader-facing
explanation of scientific evidence, inspected editions and limitations.
Administrative task identifiers, approval history, review chronology and
instructions for further investigation are not reproduced in Appendix C.

Bibliographic metadata are consolidated in the single bibliography.
Source-specific scientific critiques, corrections, coverage of source
inspection and limitations remain published in Appendix C or at their
cross-referenced main-text homes.

### Unreviewed application reading leads

The following six publications were identified in v1 §10.4 as possible
starting points for later application assessments. They are not admitted
as substantive scientific evidence. Their bibliographic identities had
been checked as recorded in v1; no new substantive inspection is claimed.

- Shangguan et al. (2006), *Aptamers evolved from live cells as effective molecular probes for cancer study*. [DOI](https://doi.org/10.1073/pnas.0602615103).
- *Machine learning guided aptamer refinement and discovery* (2021). [DOI](https://doi.org/10.1038/s41467-021-22555-9).
- *Evolution of Electronic Circuits using Carbon Nanotube Composites* (2016). [DOI](https://doi.org/10.1038/srep32197).
- Ernst et al. (2007), *The Daikon system for dynamic detection of likely invariants*. [DOI](https://doi.org/10.1016/j.scico.2007.01.015).
- Canham and Tyrrell (2003), *A Hardware Artificial Immune System and Embryonic Array for Fault Tolerant Systems*. [DOI](https://doi.org/10.1023/A:1026143128448) · [University publication record](https://pure.york.ac.uk/portal/en/publications/a-hardware-artificial-immune-system-and-embryonic-array-for-fault/).
- *Designing and optimizing microsensor arrays for recognizing chemical hazards in complex environments* (2009). [DOI](https://doi.org/10.1016/j.snb.2008.11.053).

The five conditional application candidates and their comparative
assessment remain published in Chapter 10. Moving the reading leads
does not remove an established scientific finding.

## ED01 second pass — Preservation and citation reconciliation

Date: 2026-12-16.

The first 43,327 bytes of this file were checked against the recorded original ledger SHA-256 and matched exactly:

`34355c40dfb5ec13c73cb2d8e5040acea15681d3e2437c2afafb5a35db73a957`

The applied first-pass manuscript contained all thirteen thematic Appendix C source sections but omitted substantial source-specific scientific assessments. The second-pass editorial reconciliation restores those assessments to their existing canonical sections, retaining main-text derivations and counterexamples in their original homes.

| Original ID | Published home | Reconciled scientific content |
|---|---|---|
| L01 | C.4.1; §5.4 | Sequence-recognition results, education access, ranking metric, conditional evaluation populations, graph-threshold discrepancy and reproduction limits |
| L02 | C.2.1; §§3.2–3.5 | Formal result locators, full-length corrections, PD/PC proof-notation caution, reduced-count qualifications and unverified approximation/permutation results |
| L03 | C.6.1; §§6.1, 6.3, 10.2 | Architectural assumptions, application details, robustness scope, reversed-inequality caution, descriptive-complexity qualification and renewal-analysis limitations |
| L04 | C.5.3; §5.4 | Direct geometry comparison, evaluation and target-calibration qualifications, statistical comparator scope and manuscript authorship qualification |
| L05 | C.3.1; §§4.1–4.2, 5.1 | Rejection and constructive algorithms, operation-count boundary case, reported coverage studies, conditional normalization equations, exact counterexample and reproduction limits |
| L06 | C.1.2; §1.2 | Thymic selection mechanisms, source locators, incomplete exposure, regulatory outcomes and biological abstraction boundaries |
| L07 | C.1.1; §1.2 | Experimental controls and developmental interpretation, population measurements, strain variation and limits of the receptor marker |
| L08 | C.7.1; §5.2 | Allocation mathematics, cost-function dependence, cross-reactivity, population dynamics, zero-population consequence and supplementary limitations |
| L10 | C.3.2; §4.3 | Algorithmic results, precise theorem mapping, training/classification assumptions, integer widths, caption correction and output-contract boundaries |
| L11 | C.8.1; §§6.3, 10.2 | Architecture and experimental evidence, numerical findings, implementation scope, nonreplication and relationship to L03 |
| L14 | C.5.2; §2.5 | Direct one-class alternative, original report edition, fitting guarantees, statistical theorem scope and unverified proofs |
| L15 | C.5.1; §§3.1, 3.5 | Succinctness, query and transformation distinctions, precise source appendix locator and review limitations |
| L16 | C.6.2; §6.1 | Convex sufficient condition, synchronization information, local versus global violations and communication-cost qualifications |

The supplied main chapters contained 100 L-ID occurrences across 92 lines. The second-pass manual edit set converts these to author-year references in grammatical context, retaining their source-specific locators. References to the appendices of Wortel et al. (2020) and Darwiche and Marquis (2002) explicitly identify the source publication.

The existing bibliography and thirteen-source internal crosswalk are retained. No new publication, substantive source inspection, source-derived scientific claim, computational experiment or model family is introduced.

The original publications and Git metadata were not bundled in the second-pass snapshot. The preservation audit relies on the inherited full-text inspection record and the original ledger's recorded integrity hash. External publication links and source locators were not independently reverified against every original edition.

This record describes the proposed second-pass manual edits. Their application is to be confirmed from the next supplied authoritative snapshot.

## ED02 — Biological orientation and recognition-map foundation

Date: 2026-12-16.

Purpose: strengthen the biological orientation in Chapter 1 and establish the exact recognition-map vocabulary in Chapter 2 without reopening the frozen v1 scientific investigation.

The original evidence ledger and all inherited L-ID mappings are preserved. The SHA-256 of the original 43,327-byte ledger prefix remains 34355c40dfb5ec13c73cb2d8e5040acea15681d3e2437c2afafb5a35db73a957.

### L06 — Klein et al. (2014): targeted reinspection

Source: Positive and negative selection of the T cell repertoire: what thymocytes see (and don't see). PMC author manuscript: https://pmc.ncbi.nlm.nih.gov/articles/PMC4757912/.

Inspection in ED02: relevant online manuscript text concerning positive and negative selection, cortical and medullary organization, self-antigen presentation, regulatory differentiation and limitations of the classical affinity model. Relevant box text and figure captions were examined. The inherited inspection record provides the manuscript pagination and broader original figure-inspection scope.

Supported claims: conventional T-cell recognition of presented peptide–MHC complexes; distinct developmental outcomes; contextual dependence of selection; incomplete and heterogeneous exposure to self-associated antigens; regulatory differentiation and limitations of central tolerance.

Published homes: §1.2, Fig. F13 and Appendix C §C.1.2.

Preserve original locators: manuscript pp. 1–10 and 13–15, Boxes 1–2, Figs. 1 and 3.

Boundary: no independent inspection of the cited primary studies or new complete inspection of the typeset article. No quantitative biological survival law, uniform receptor proposal law, exhaustive self exposure or engineering optimality follows.

### L07 — Kappler et al. (1987): targeted reinspection

Source: T cell tolerance by clonal elimination in the thymus. Cell, 49, 273–280. Published article scan: https://www.umassmed.edu/globalassets/immunology-and-microbiology/documents/papers-for-bbs821-2015/kapplercellnegsel.pdf.

Inspection in ED02: directly examined the published Fig. 6, p. 277, and its associated population comparison. The broader experimental-control assessment remains grounded in the inherited published-article inspection record.

Confirmed values: KJ23a-positive weakly staining thymocytes, SJL 3.2% and C57BR 2.9%; brightly staining thymocytes, SJL 2.5% and C57BR 0.1%.

Published homes: §1.2 and Appendix C §C.1.1.

Preserve original locators: Table 1, Table 2, Figs. 1–7 and relevant Results and Discussion on pp. 274–279, including the representative comparison in Fig. 6, p. 277.

Boundary: these are population measurements, not individual deletion probabilities or direct longitudinal cell observations. Strain variation, marker specificity and alternative tolerance mechanisms remain material qualifications. The separate KJ23a characterization study was not independently inspected.

### L17 — Chi, Pepper and Thomas (2024)

Reason for admission: two named explanatory gaps in the Chapter 1 biological orientation. The first concerns generation of diverse recognition capabilities before antigen encounters. The second concerns the distinction between receptor recognition and later activation, differentiation, effector responses, memory and regulation.

Publication: Chi, H., Pepper, M., and Thomas, P. G. (2024). Principles and therapeutic applications of adaptive immunity. Cell, 187(9), 2052–2078.

DOI: https://doi.org/10.1016/j.cell.2024.03.037

PMID: 38670065.

Inspected edition: PMC author manuscript, https://pmc.ncbi.nlm.nih.gov/articles/PMC11177542/.

Metadata verification: PubMed and publisher publication records agree on authors, title, year, journal, volume, issue, pages and DOI.

Inspection scope: targeted full-text sections available through indexed PMC manuscript retrieval, including the Introduction, Antigen receptor recognition, Treg cells limit autoimmunity and inflammation, and Extrinsic signals drive adaptive immunity. Direct PMC retrieval was intermittently obstructed by access verification. This was a bounded section inspection, not an uninterrupted cover-to-cover reading of the article.

| Claim family | Source locator | Published home |
|---|---|---|
| Adaptive immune organization, B and T cells, effector and memory functions | Introduction | §1.2, C.1.3 |
| Receptor generation, diversity and specificity | Antigen receptor recognition | §1.2, C.1.3, F13 |
| Regulatory functions and peripheral tolerance | Treg cells limit autoimmunity and inflammation | §1.2, C.1.3 |
| Additional signals and context influencing activation and differentiation | Extrinsic signals drive adaptive immunity | §1.2, C.1.3, F13 |

Assessment: this authoritative review supplies the limited biological context necessary to understand thymic selection without treating it as the whole adaptive immune system. It supports the separation of receptor generation, developmental education, subsequent recognition and context-dependent response. It is not evidence that negative education is computationally superior.

Inspection limitations: the complete final typeset edition, every manuscript section and the underlying cited primary studies were not independently inspected. Section-name locators refer to the retrieved author manuscript. No quantitative receptor diversity estimate, individual biological deletion rate or deterministic activation model is introduced.

### Exact analytical illustration

F14 reuses the canonical three-bit, two-position, width-two chunk language of §§3.2 and 7.4. All eight object values and all eight candidate detectors were enumerated deterministically.

Observed set: S_n={000,011,101}. Sample-valid candidates: a=(1,11), b=(2,10). Supports: A_a={110,111}, A_b={010,110}. Union: {010,110,111}.

Complete-exposure case: S=S_n. Both retained candidates are truly valid. Structural holes: 001 and 100. Uniform-target coverage is 3/5; uniform-known coverage is zero.

Incomplete-exposure variant: S=S_n∪{010}. The same education observations yield the same sample-valid candidates and raw recognition union. Only a is truly valid. Uniform-target coverage is 2/4 and uniform-known coverage is 1/4 for the repertoire containing both sample-valid candidates.

The variant is an exact explanatory calculation already specified by edition2 STYLE. It is not a new stochastic experiment, empirical finding or replacement for the canonical complete-exposure control. Under binary any-match decisions, these class-conditional recognition rates equal the corresponding TPR and FPR.

Published homes: §§2.1–2.3 and F14. The original complete-exposure derivation remains in §3.2 and its integrated construction and coverage interpretation remains in §7.4.

The original two-world indistinguishability control and matched-state identity remain unchanged.

### Evidence admission boundary

One additional publication, L17, is admitted for the named biological orientation gaps. L06 and L07 receive bounded reinspection records without replacing the inherited inspection scope. No broad immunology survey, new computational model family, new experiment, stochastic execution or new comparative performance claim is introduced.

No unresolved biological background gap requires additional source admission for the present Chapter 1 abstraction. More detailed immunological claims would require further specific evidence and are outside ED02.


## ED05 — Bounded application evidence strengthening

### L18 — Shangguan et al. (2006): empirical molecular recognition and counter-selection

Publication: Shangguan, D., Li, Y., Tang, Z., Cao, Z. C., Chen, H. W., Mallikaratchy, P., Sefah, K., Yang, C. J., and Tan, W. (2006). Aptamers evolved from live cells as effective molecular probes for cancer study. Proceedings of the National Academy of Sciences, 103(32), 11838–11843.

Stable records: https://doi.org/10.1073/pnas.0602615103 ; https://pubmed.ncbi.nlm.nih.gov/16873550/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC1567664/.

Named question EGAP-02: Does a documented physical recognition system demonstrate empirical counter-selection without prior identification of the molecular binding targets, and what limitations distinguish this mechanism from known-only negative education?

Inspection: published six-page article, relevant introductory and results text, experimental procedures and figure captions. Bibliographic metadata checked against the publication and PubMed records. Retrieval of rendered publisher figure pages was unsuccessful. No independently extracted graphical measurements, supplementary-material findings or raw-data claims are admitted.

Relevant locators:

- P. 11838: motivation and molecular-recognition context.
- P. 11839, Results and Discussion, Fig. 1 and Fig. 2 captions and associated text: selection architecture and reported enrichment.
- P. 11840, individual aptamer characterization: retained control binding and incomplete target-cell recognition.
- Pp. 11840–11841, Fig. 4 discussion and caption: reported recognition of a target-cell subpopulation.
- Pp. 11842–11843, Experimental Procedures: selection, amplification and binding-measurement conditions.

Admitted evidence: empirical physical recognition can be constructed using target selection, control counter-selection and amplification without prior identification of the particular molecular binding targets. The reported individual characterization provides examples of residual unwanted binding and incomplete target recognition.

Interpretation: counter-selection is analogous to negative education at the component-mechanism level. The full procedure has positive target access and additional construction mechanisms. Its results do not resolve the known-only information limitation, establish strict true validity, isolate the contribution of counter-selection or demonstrate comparative engineering preference.

Published homes: §10.4, Molecular recognition through aptamer counter-selection; §C.8.2, Empirical molecular recognition and counter-selection; alphabetical bibliography entry for Shangguan et al. (2006).

Claim mapping: the main-text mechanism and reported limitations are supported by the inspected results and methods text. Appendix C contains the specific reported findings, source locators and inspection limitations. Engineering economics and generalization remain conditional rather than source-established.

Disposition: the original aptamer reading lead is now admitted within this bounded inspection scope. Preserve the original reading-lead record as historical evidence of its earlier status. Other unreviewed application leads remain unadmitted and do not support manuscript claims.

Further-reading decision: another reading is not required to support the proposed text. Direct visual inspection of the published figures would improve source-verification completeness but is not necessary for the text-supported claims admitted here. Comparative molecular-recognizer economics, alternative construction performance and clinical evaluation would require separate questions and evidence; they are outside the second-edition editorial task.

No new stochastic experiment, computational model family, biological optimality claim or application-level comparative result is introduced.
