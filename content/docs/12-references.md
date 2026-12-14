---
title: "References and evidence ledger"
weight: 120
---


## Reading status and citation policy

Stable L-identifiers are preserved from the prior project. L02, L05 and L10 were reviewed in full in that project, as recorded in `archive/literature.md`. L05 and L10 retain their inherited review status pending independent verification during T04.

L06 and L07 were directly inspected during T01. L14 was selectively inspected during T02 using the supplied November 1999 technical report. L02 was independently reinspected for its relevant representation results during T03, and L15 was selectively inspected as a representation-language comparator.

At each review replace or extend the entry with actual edition, access, coverage, exact locators, substantive findings and limitations. Inline citations use the form `L02, §IV-D, Theorems 4.2–4.3`. The archive remains historical evidence, not a second active bibliography.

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

Verified correction: Theorem 4.1 extends detector-set complement duality to full-length rcb detectors. Under the stated definitions, this extension fails. The counterexample in §3.4 of this book independently confirms the caution recorded in the archived theory.

The inferred equality of the positive conjunctive and negative disjunctive full-length language classes also fails. Positive conjunctive full-length matching can represent every crossover-closed region, whereas negative disjunctive full-length matching cannot. Section 3.4 gives the construction and an exact three-bit counterexample. This also invalidates the associated claim of a strict expressive restriction for positive conjunctive full-length matching relative to r-chunks.

The statement of Theorem 4.3 for r-chunks is correct; its proof contains an apparent PD/PC typographical substitution when invoking Theorem 4.2. The independent proof in §3.2 avoids reliance on that substitution.

Implication: retain the exact r-chunk representation equivalence and complete-list count crossover. Do not transfer the detector-complement identity to full-length rcb detectors. The nonuniform-marginal expectation and convexity comparison in §3.3 are elementary derivations extending the uniform count benchmark.

Limitations: reduced-count optimality, the expected closure-size approximation and all permutation results were not independently reproduced during T03. No general storage, construction, communication, accuracy or lifecycle advantage follows from the complete-list count result. The paper's implementation comparisons are not a matched comprehensive economic assessment.

### L05 — D'haeseleer, Forrest & Helman (1996)

*An Immunological Approach to Change Detection: Algorithms, Analysis and Implications*. IEEE Symposium on Security and Privacy, 110–119. [DOI](https://doi.org/10.1109/SECPRI.1996.502674) · [Author manuscript](https://www.cs.unm.edu/~forrest/publications/ieee-sp-96-neg-selec.pdf).

Prior review: supplied author manuscript pp. 1–10, §§1–5, figures and tables; published edition not separately inspected. §§2.1–2.2, pp. 2–4: rejection, counting and constructive rank sampling; §2.3, pp. 4–5: greedy coverage; §2.4, p. 5: structural holes; §§3.1–3.2, pp. 6–8: experiments including Emacs file. Greedy sizes are reported relative to independence-based predictions, not a matched measured random baseline. §5, p. 10: trade-offs and open positive/negative comparison. Prior theory identifies normalization and independence cautions; recheck before incorporating as corrections. No comprehensive lifecycle or direct recognition comparison.

### L10 — Elberfeld & Textor (2011)

*Negative selection algorithms on strings with efficient training and linear-time classification*. Theoretical Computer Science, 412(6), 534–542. [DOI](https://doi.org/10.1016/j.tcs.2010.09.022).

Prior review: published §§1–5, proofs, figures and Table 1; cited works not separately reviewed. Theorem 3.1, pp. 537–538: r-chunk compilation. Theorem 4.1, pp. 538–540: DAG for valid contiguous detectors. Corollary 4.4 and Theorem 4.6, pp. 540–541: counting and classification; Corollary 4.7: finite-automaton alternative. Fig. 2, p. 536: matching-family distinction. Table 1 gives asymptotic comparisons, not empirical superiority. §5 leaves optimal time/space unresolved. Compilation preserves classification limitations. T04 rechecks arithmetic assumptions and the Fig. 7 caption caution recorded in the old ledger.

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

## Prioritized reading leads (not yet evidence)

| ID | Work and access lead | Gap / task |
|---|---|---|
| L01 | Wortel et al. (2020), [Is T Cell Negative Selection a Learning Algorithm?](https://pmc.ncbi.nlm.nih.gov/articles/PMC7140671/) | Learning interpretation and assumptions / T05 |
| L04 | Stibor et al. (2005), [Is Negative Selection Appropriate for Anomaly Detection?](https://doi.org/10.1145/1068009.1068061) | Critical comparator and calibration / T05 |
| L03 | Hofmeyr (1999), [An Immunological Model of Distributed Detection and Its Application to Computer Security](https://www.cs.unm.edu/~forrest/dissertations/hofmeyr-dissertation.pdf) | Distributed architecture, targeted chapters / T06 |
| L11 | Hofmeyr & Forrest (2000), [Architecture for an artificial immune system](https://doi.org/10.1162/106365600568257) | Shorter architecture alternative to overlapping dissertation / T06 |
| L16 | Garofalakis & Samoladas (2017), [Distributed Query Monitoring through Convex Analysis: Towards Composable Safe Zones](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ICDT.2017.14) | Local direct constraints / T06 if needed |
| L08 | Mayer et al. (2015), [How a well-adapted immune system is organized](https://pmc.ncbi.nlm.nih.gov/articles/PMC4434741/) | Reserve only; admit during T06 if a specific computational economics question requires biological evidence |

Read only the sources needed for the assigned questions. The initial reading set and planning ceiling are governed by workflow/PLAN.md; the leads above are not a mandatory reading list. Other candidates remain in the archive and may be admitted only for a specific unresolved gap. A dissertation may be read selectively with stated coverage. Recheck publication metadata, links, editions and exact locators during the assigned review.

## Source entry format for each new review

Record citation and verified link; actual version, access and sections read; problem and assumptions; strongest result with locator; what it does and does not support; implication for chapter and model; any necessary correction; one remaining material uncertainty. Keep synthesis in the relevant chapter, not duplicated here. Use no unverified citation as evidence.
