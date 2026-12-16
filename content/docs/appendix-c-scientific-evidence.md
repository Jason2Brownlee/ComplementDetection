---
title: "Appendix C — Scientific evidence and critical literature review"
weight: 106
---

The main chapters develop the mathematical and computational argument.
This appendix examines the scientific literature underlying that argument:
what particular studies establish, which assumptions their results require,
where their conclusions need qualification, and how their findings relate to
complementary recognition and negative education.

The assessments distinguish biological observations, mathematical results,
reported computational experiments, independent derivations and proposed
engineering interpretations.

The bibliographic details and inspected editions are identified in the [bibliography](12-references.md). Page, section, equation, theorem and figure references concern those editions. Manuscript and technical-report pagination should not be assumed to correspond to the final published pagination.

The assessments are based on examination of the source editions identified in the bibliography. The extent of examination varies by publication and is specified where relevant. Examination of a mathematical argument or reported experiment does not constitute independent implementation, reproduction, or empirical validation.

## C.1 Biological foundations {#sec-c-1}

What aspects of immune-system development justify the computational idea
of selecting recognizers through exposure to known objects?

The evidence supports selective elimination as one component of repertoire
formation. It also establishes important limits to a simplified model in
which tolerance is acquired through binary rejection alone.

### C.1.1 Experimental evidence for clonal elimination {#sec-c-1-1}

Kappler et al. (1987) provide the primary experimental evidence considered in [Chapter 1](01-motivation.md).

The assessment covers the eight-page published article, including
the Results, Discussion, Experimental Procedures, Tables 1–2 and relevant
figures. The accompanying study characterizing KJ23a was not separately
inspected.

The representative population comparison can be examined directly in the published article's Fig. 6, p. 277. The four percentages reproduced in [Table 1.1](01-motivation.md#table-1-1) are the weakly and brightly staining KJ23a-positive population fractions for SJL and C57BR thymocytes. The figure uses fluorescence distributions to distinguish these populations. These measurements support a developmental interpretation when considered alongside the study's other controls; they do not constitute direct measurements of individual cell trajectories or deletion probabilities.

The experimental evidence has several complementary components:

- Table 1 and Figs. 1–4, pp. 274–276: association between I-E expression and depletion of Vβ17a-bearing peripheral T cells, including genetic-cross controls.
- Fig. 5 and Table 2, p. 276: receptor staining and developmental markers distinguishing immature and mature thymocyte populations.
- Figs. 6–7, p. 277: selective depletion in mature populations despite detectable immature populations.
- Discussion, pp. 277–279: interpretation as clonal elimination, variation between strains, alternative tolerance mechanisms and limitations of developmental interpretation.

These observations provide experimental evidence for selective clonal elimination in the studied system. They are population measurements rather than longitudinal observations of individual cell death. Vβ17a expression is not a universal marker of self-reactivity.

[§1.2](01-motivation.md#sec-1-2) presents the representative quantitative comparison and explains its developmental interpretation. Selective elimination is a defensible biological starting point for detector education; neither completeness of tolerance nor comparative computational advantage follows.

### C.1.2 Thymic selection and incomplete self exposure {#sec-c-1-2}

Klein et al. (2014) review the mechanisms of thymic selection, antigen presentation and central tolerance that motivate and constrain the abstraction in [§1.2](01-motivation.md#sec-1-2).

The edition examined is the 33-page PMC author manuscript. The relevant
main text on manuscript pp. 1–15, glossary, Boxes 1–2 and Figs. 1 and 3 were
inspected. The final typeset edition and the cited primary studies were
not separately reviewed. Locators refer to the author manuscript.

The author manuscript also provides a useful account of why selection cannot be reduced to receptor affinity alone. The developmental stage at which a receptor encounters a ligand, the properties of the presenting cell and the signals accompanying recognition can alter the outcome. The cortical and medullary environments contribute differently to selection, but negative selection is not confined to the medulla.

These qualifications concern the actual biological mechanism. The strict computational model instead defines an explicit binary tolerance test and does not model thymic anatomy, receptor signaling or regulatory differentiation.

The relevant mechanisms and qualifications are developed in the following parts of the author manuscript:

- Manuscript pp. 1–6, Box 1 and Fig. 1: positive selection, negative selection, alternative developmental outcomes and cortical/medullary organization.
- Manuscript pp. 6–10, Box 2 and Fig. 3: heterogeneous self-antigen expression, processing, and direct and indirect presentation.
- Manuscript pp. 13–14: regulatory differentiation and potential gaps in central tolerance.
- Manuscript pp. 14–15: limitations of an affinity-only account of selection.

This is a biological review, not an engineering comparison. It supports the motivation for selective detector education while identifying mechanisms omitted by the computational abstraction. It does not establish uniform candidate generation, independent exposure, complete tolerance or computational efficiency.

Two distinctions are particularly important: the education observations need not exhaust the true known class, and a recognition event need not determine the final response. [Chapter 1](01-motivation.md) develops the biological interpretation of these distinctions; [Chapter 5](05-coverage-learning.md) examines their computational consequences.

### C.1.3 Receptor diversity and regulation after selection {#sec-c-1-3}

Chi et al. (2024) review the principles of adaptive immunity, including the generation and specificity of antigen receptors, the functional diversity of lymphocytes, protective responses, immune memory and mechanisms regulating inappropriate activity.

The review provides broader context for two aspects of the selective-elimination mechanism considered in [§1.2](01-motivation.md#sec-1-2): how diverse recognition capabilities arise before particular encounters, and why the subsequent consequences of antigen recognition depend on more than receptor specificity.

The relevant evidence is drawn from the following sections of the PMC author manuscript:

- Introduction: the organization of adaptive immunity around B-cell and T-cell populations, protective and memory responses, and the importance of balancing immunity with tolerance.
- Antigen receptor recognition: generation of antigen receptor diversity, receptor specificity and the relationship between recognition and subsequent lymphocyte activity.
- Treg cells limit autoimmunity and inflammation: regulatory functions that help prevent inappropriate immune activity.
- Extrinsic signals drive adaptive immunity: the contributions of additional receptor signals, cytokines and regulatory influences to lymphocyte activation and differentiation.

These mechanisms explain why the existence of a receptor capable of recognizing an antigen does not establish that an immune response will occur or that the response will be beneficial. They also explain why the generation and developmental selection of receptors must be distinguished from the later activation, expansion and regulation of lymphocyte populations.

The computational abstraction retains a distinction between candidate generation, education and operational recognition. It deliberately omits most of the cellular mechanisms described in this review. The biological evidence therefore motivates the separation of these computational functions but supplies no comparative result about their engineering efficiency.

The assessment is limited to relevant full-text sections of the author manuscript. The complete typeset article and the primary studies cited by the review were not independently inspected. No quantitative receptor-generation model, universal activation rule or claim of biological optimality is inferred from this source.

## C.2 Formal recognition theory {#sec-c-2}

Under what conditions do positive and negative recognition describe the
same region, and when do their available representations differ?

These questions concern the mathematical recognition language rather than
the procedure used to construct individual detectors.

### C.2.1 Representation equivalence and its limitations {#sec-c-2-1}

Esponda et al. (2004) provide the principal formal framework considered in [Chapter 3](03-representation.md).

The assessment covers §§I–VIII of the 17-page published article,
excluding biographies and references. Matching definitions, theorem
statements, count equations and reduced-repertoire qualifications in
§§III-A, IV, V, VI-B and VII-E were also checked against the typeset pages.

The principal mathematical results and their interpretation are as follows:

- §III-A2, pp. 362–363: crossover closure and its relationship to projected relations and natural joins.
- §§IV-A–C, pp. 364–365: matching-rule and decision-aggregation distinctions, including expansion of full-length detectors into position-specific chunks.
- §IV-D, p. 365, Theorems 4.2–4.3: observed/absent r-chunk equivalence and characterization of crossover-closed recognition regions. [§3.2](03-representation.md#sec-3-2) independently establishes these results.
- §V-A, pp. 366–367, Eqs. 1–3 and Fig. 2: expected complete-list counts under an independent-draw approximation for distinct uniformly sampled strings. The same expectation is exact for independent uniform draws with replacement.
- §V-A1–2, pp. 366–367, Eqs. 4–5: reduced detector counts exploiting overlapping-window dependencies. The reduced positive count comparison excludes additional information needed to identify implicit matches.
- §V-B and §VI-B, pp. 367–369: structural generalization, closure and limitations of the matching languages.
- §VII-E, p. 371: implementation considerations for generation, storage and lookup.

**Correction concerning full-length detectors.** Theorem 4.1 extends detector-set complement duality to full-length r-contiguous-bit detectors. Under the stated definitions, this extension fails. The exact counterexample in [§3.4](03-representation.md#sec-3-4) demonstrates that complementing a full-length detector set does not necessarily reverse its window-membership tests.

The inferred equality of the positive conjunctive and negative disjunctive full-length language classes also fails. Positive conjunctive full-length recognition can represent every crossover-closed region, whereas negative disjunctive full-length recognition cannot. [§3.4](03-representation.md#sec-3-4) supplies both the general construction and the exact three-bit counterexample. This also contradicts the associated claim that positive conjunctive full-length matching is strictly less expressive than position-specific r-chunks.

**Proof-notation caution.** The statement of Theorem 4.3 for r-chunks is correct, but its proof contains an apparent substitution of PD for PC when invoking Theorem 4.2. The independent proof in [§3.2](03-representation.md#sec-3-2) establishes the characterization without relying on that substitution.

The observed/absent r-chunk identity and the complete-list count crossover remain valid. [§3.3](03-representation.md#sec-3-3) extends the uniform count benchmark through an independent derivation for arbitrary window marginals and a convexity comparison.

Reduced-count optimality, the expected closure-size approximation and the permutation results were not independently reproduced. The implementation comparisons in the paper are not a comprehensive matched economic assessment. No general storage, construction, communication, accuracy or lifecycle advantage follows from the complete-list count relationship.

## C.3 Detector construction {#sec-c-3}

When must valid recognizers be discovered through screening, and when can
available structure be exploited to construct or represent them directly?

The following studies supply important alternatives to independent
rejection sampling. They also illustrate why the output required of a
construction algorithm matters.

### C.3.1 Rejection, constructive sampling and coverage-oriented synthesis {#sec-c-3-1}

D'haeseleer et al. (1996) examine the construction and use of contiguous string detectors. Their algorithms inform [§4.1](04-construction.md#sec-4-1)–[§4.2](04-construction.md#sec-4-2), while their coverage analysis motivates the bounds in [§5.1](05-coverage-learning.md#sec-5-1).

The edition examined is the ten-page author prepublication manuscript.
The assessment covers §§1–5, construction recurrences, complexity
expressions, coverage analysis, Table 1 and Fig. 2. The final proceedings
edition and cited technical reports were not separately inspected.
Locators refer to the manuscript's page sequence.

#### Construction results

The manuscript develops several distinct construction mechanisms:

- §2.1, manuscript pp. 2–3, Eqs. 1–2: rejection generation and approximate repertoire-size and generation-cost analysis. These estimates depend on matching-probability and independence assumptions.
- §2.2, manuscript pp. 3–4: dynamic-programming counting of valid full-length contiguous detectors and constructive sampling through enumeration ranks.
- §2.3, manuscript pp. 4–5: coverage-oriented greedy construction using updated completion counts.
- §5, manuscript p. 10: construction-memory and repertoire-size trade-offs, without establishing general superiority of either positive or negative detection.

[§4.2](04-construction.md#sec-4-2) independently derives the construction recurrence. Its dense table contains $(\ell-r+1)2^r$ entries. The operation-count formulation used in this book explicitly handles the boundary case $r=\ell$, rather than reproducing the manuscript's $\ell-r$ complexity factors. Integer widths, input processing and output costs require separate accounting.

#### Coverage results and experimental scope

- §2.4, manuscript p. 5: structural holes remain when no member of the complete valid repertoire can recognize a particular nonself string. Independent repertoires cannot remove such holes while retaining the same matching and tolerance constraints.
- §3.1, manuscript pp. 6–7, Table 1: the reported greedy repertoire reductions of 8–41 percent are relative to independence-based repertoire-size predictions, not a measured matched random-construction baseline.
- §3.2, manuscript pp. 7–8, Fig. 2: the coverage experiment uses a 3.2 MB Emacs binary, one generated repertoire for each tested matching width, and 1,000 nonself test strings. The nested repertoire prefixes produce dependent curve points.
- §4.5, manuscript p. 9: operational schemes include exhaustive, intermittent, weighted and distributed checking. The authors acknowledge that conventional approaches may be preferable for exhaustive checking.

The reported coverage experiment illustrates saturation and parameter-dependent trade-offs. It does not establish generalization to unseen normal behavior or comparative deployment superiority.

#### Normalization of conditional coverage bounds

A probability convention requires particular care. The manuscript introduces failure probability over nonself strings, while its matching probability and several bounds use the full string universe.

Let $X$ be the complete finite string universe, let $S_n$ denote the distinct education strings, and let $H_n$ be the structurally undetectable objects outside $S_n$. If failure is conditional on uniform encounters from $X\setminus S_n$, the exhaustive miss probability is

$$
P_{f,\min}=\frac{|H_n|}{|X\setminus S_n|},
$$

provided $X\setminus S_n$ is nonempty.

The manuscript's hole-count condition using $2^\ell$ as its universe size is weaker than the corresponding conditional bound.

Suppose each sample-valid detector covers $P_m|X|$ objects, with $P_m>0$. Because those detectors avoid the education set, all their covered objects lie in $X\setminus S_n$. A repertoire of $M$ detectors covers at most $MP_m|X|$ distinct objects. To achieve conditional failure probability at most $P_f$, it must therefore satisfy

$$
MP_m|X|\geq(1-P_f)|X\setminus S_n|,
$$

or equivalently,

$$
M\geq\frac{(1-P_f)|X\setminus S_n|}{P_m|X|}.
$$

This is a necessary count bound derived from the union bound on detector supports. It does not require independence between detectors.

Under this conditional interpretation, Eq. 3 of the manuscript omits the universe-to-nonself normalization factor. Replacing $|X\setminus S_n|$ by $|X|$ is an approximation when the distinct education set occupies a negligible fraction of the universe.

For an exact counterexample, consider full-string matching with every string except one included in the education set. A single detector matching the remaining string achieves perfect conditional coverage. A purported lower bound of $1/P_m=|X|$ detectors is therefore incorrect for this setting.

[§5.1](05-coverage-learning.md#sec-5-1) develops the corresponding true-target bound and gives a concrete four-object realization. The distinction matters because sample-relative nonself coverage need not equal true target coverage.

These normalization observations concern the stated probability convention. They do not establish that every reported numerical result in the manuscript is incorrectly normalized. The original experimental implementation was not reproduced.

#### Implications and remaining limitations

Expensive rejection is not inherent to the full-length contiguous detector language. Constructive conditional sampling and coverage-oriented synthesis are substantive alternatives. The latter changes the optimization objective rather than simply reproducing a rejection-generated repertoire.

The original implementation, reported numerical experiments, technical-report proofs, additional repertoire-size bounds and parameter heuristics were not independently reproduced or established here. The study does not establish an advantage over matched direct recognition or provide a complete lifecycle comparison.

### C.3.2 Compiling exhaustive recognition {#sec-c-3-2}

Elberfeld and Textor (2011) establish construction and classification algorithms that avoid explicit generation of the complete valid detector repertoire. [§4.3](04-construction.md#sec-4-3) explains their relevance to alternative implementation contracts.

The assessment covers the nine-page published journal article,
including §§1–5, definitions, theorem statements, construction proofs,
figures and Table 1. Cited works and the preliminary conference edition
were not separately inspected.

The published results distinguish two recognition languages and several different computational output contracts:

- §2.3, p. 537, Definitions 2.1–2.2: position-specific r-chunk detectors and full-length r-contiguous detectors have different validity and matching constraints.
- Fig. 2, p. 536: the complete detector families can induce different object classifications.
- §3, Theorem 3.1 and Fig. 3, pp. 537–538: prefix-tree and failure-link construction of an exhaustive r-chunk classifier.
- §4, Theorem 4.1, Lemma 4.2, Fact 4.3 and Figs. 4–5, pp. 538–540: pruning and graph construction for the valid full-length detector language.
- §4, Corollary 4.4, p. 540: counting valid full-length detectors using dynamic programming over the compressed graph.
- §4, Definition 4.5, Theorem 4.6 and Fig. 6, pp. 540–541: weighted failure links and threshold-language classification equivalent to exhaustive contiguous recognition.
- §4, Corollary 4.7, p. 541: finite-automaton classification without integer-output accumulation, at an additional training factor $r$.
- §1.2, p. 536, Table 1: asymptotic comparisons with earlier construction and classification algorithms. Explicit repertoire size is a parameter of earlier algorithms, whereas the compiled classifiers simulate the complete valid repertoire.
- §5, pp. 541–542: polynomial-time valid-detector existence and an unresolved question concerning optimal time and space complexity.

For nonempty training sets, the principal construction time is $O(|S_n|\ell r|\Sigma|)$, where the source's training-set cardinality counts distinct strings. Using the observation count instead gives a possibly looser bound.

Classification takes $O(\ell)$ under the relevant transition-access and arithmetic assumptions. The weighted contiguous classifier assumes unit-cost integer addition. Corollary 4.7 avoids this accumulation assumption by incorporating the partial-sum state into the automaton. Exact detector counts also require attention to integer widths. [§4.3](04-construction.md#sec-4-3) presents the corresponding algorithm comparison. See also [Table 4.5](04-construction.md#table-4-5).

**Caption inconsistency.** Fig. 7, p. 541, identifies its threshold language as the valid contiguous-detector language. Theorem 4.6 and Fig. 6 instead specify the exhaustive contiguous-nonself classification language on fixed-length inputs. These are different predicates. The figure caption should not be taken as evidence that the two languages coincide.

The results establish that explicit detector generation is unnecessary for the exhaustive binary classification contracts studied in the paper. Compilation preserves the recognition predicate and its structural limitations. It does not generally reproduce the decisions of a finite sampled repertoire or establish operational equivalence when explicit detector instances or restricted local deployment are required.

The algorithmic constructions were inspected but not independently implemented or benchmarked. Neither optimal compilation complexity nor comparative target accuracy, distributed deployment costs or universal superiority over small explicit repertoires and direct constraint implementations is established.

## C.4 Coverage and generalization {#sec-c-4}

When can incomplete education produce useful discrimination of objects
that were not encountered during education?

The recognition geometry, exposure policy and operational decision score all influence this question. Structural coverage limitations are also examined in [§C.3.1](#sec-c-3-1) and the mathematical treatment in [Chapter 5](05-coverage-learning.md).

### C.4.1 Learning through shared sequence recognition {#sec-c-4-1}

Wortel et al. (2020) investigate whether eliminating self-reactive
recognizers can improve discrimination of unseen sequences.

The assessment covers the 20-page published article, §§1–4 and the article's own Appendix A, with particular attention to the model, recognition metric, education selection and Figs. 3–7. [§5.4](05-coverage-learning.md#sec-5-4) of this book relates these results to computational generalization.

The article's findings and methodological details are located as follows:

- §2.1 and Fig. 2, pp. 3–4: aligned contiguous matching of six-position motifs.
- §§2.2–2.3 and Figs. 3–4, pp. 4–7: discrimination of unseen language strings following incomplete education, depending on recognition overlap and matching threshold.
- §2.4 and Fig. 5, pp. 7–8: relatively weak modeled self-pathogen discrimination under random self-peptide education.
- §2.5 and Figs. 6–7, pp. 8–10: improved discrimination in some settings through greedy education-subset construction and biased peptide sampling.
- §3.2 and the article's Appendix A.3, pp. 11, 15–16: training-set construction, reuse of optimized sets, and access to the larger modeled self-peptide collection.
- The article's Appendix A.5, pp. 17–18: normalized surviving-receptor match counts and balanced-test-set top-decile discrimination.
- §4, pp. 11–13: interpretation as a possible biological learning mechanism and explicit absence of direct experimental validation.

These results establish that incomplete negative education can produce useful discrimination in an appropriate recognition language. Shared detector recognition, conditioned on education, supplies the mechanism of generalization.

The reported ranking metric is not equivalent to the binary any-match classifier used in the core finite model of this book. [§5.4](05-coverage-learning.md#sec-5-4) explains the distinction between normalized surviving-detector match counts and binary recognition.

The optimized education subsets require access to information beyond the selected training subset itself. The randomly partitioned self-peptide control in Fig. 7B also requires attention to the exclusion of education examples and the resulting conditional evaluation populations. It does not establish discrimination between identical conditional feature distributions.

**Methodological discrepancy.** Figs. 4–5 describe graph adjacency using five shared motifs per million. The article's Appendix A.4 instead specifies absolute thresholds of 10,000 string motifs and 100 peptide motifs. These values do not yield the stated common normalized threshold under the complete repertoire sizes in the article's Appendix A.2.

The discrepancy was not resolved by inspection of the implementation. Consequently, no quantitative reproduction of the graph statistics is claimed.

The supplementary files, original implementation and numerical experiments were not independently reproduced. The study establishes model-based learning capability rather than biological confirmation or superiority over matched direct and constructive alternatives.

## C.5 Competing computational approaches {#sec-c-5}

Which benefits attributed to complementary recognition or negative
education can also be obtained through other computational mechanisms?

The relevant alternatives include compact representations, direct one-class fitting, direct geometric recognition and the construction and compilation methods in [§C.3](#sec-c-3).

### C.5.1 Representation languages and knowledge compilation {#sec-c-5-1}

Darwiche and Marquis (2002) distinguish representation succinctness from the costs of constructing representations and performing operations on them. This distinction supports the reasoning in [§3.1](03-representation.md#sec-3-1).

The edition examined is the 36-page published article. The assessment focuses on §§1–3, the query and transformation distinctions in §§4–5, Tables 3, 5 and 7, and the relevant succinctness example in the article's own Appendix A.

The relevant distinctions are developed in the following parts of the article:

- §§1–2, pp. 229–234: offline compilation, representation languages and restricted target compilation languages.
- §3, Definition 3.1, p. 236, and Table 3, p. 237: succinctness concerns the existence of polynomial-size equivalent representations without requiring polynomial-time construction.
- §4, pp. 238–240: tractability of specified queries is a separate property from representation size.
- §5, Definition 5.2, p. 240, and Table 7, p. 242: efficient same-language negation is a transformation property that differs across representation languages.
- The article's Appendix A, p. 247, proof of Proposition 3.1: a family of conjunctive formulas whose equivalent disjunctive representations have exponential size.

The relevant implication is that inverting an existing Boolean membership decision is not the same operation as explicitly constructing a complementary representation within a required language. Compactness, compilation cost and supported operations must be assessed separately.

[§3.1](03-representation.md#sec-3-1) applies this distinction to complementary recognition, while [§3.5](03-representation.md#sec-3-5) examines equivalent implementations with different storage representations.

The selective inspection does not establish the best compilation language for negative selection. The complete compilation map, its proofs and subsequent developments were not independently audited.

### C.5.2 Direct one-class learning {#sec-c-5-2}

Schölkopf et al. (1999) develop a direct one-class recognition method that does not require negative detector education. [§2.5](02-formal-problem.md#sec-2-5) explains its role as a substantive comparator.

The edition examined is the original 27 November 1999 technical report,
MSR-TR-99-87, inspected as a 28-page PDF converted from PostScript.
The assessment covers the abstract, §§1–3 and selected portions
of §5, including Proposition 4 and Theorems 7 and 9. The principal
algorithm equations on printed pp. 6–7 were checked against rendered pages.

The later revised technical report and final 2001 journal edition were not
independently reviewed. Substantive locators refer to the original
technical report's printed pagination.

The relevant results in the original 1999 technical report are:

- Abstract and §§1–2, pp. 1–5: estimation of a region containing most of the probability mass of an underlying distribution.
- §3, pp. 5–7, Eqs. 3–13: a regularized kernel-based decision function constructed through quadratic optimization, without requiring representative target examples or negative detector education.
- §5, Proposition 4, pp. 12–13: conditional bounds relating the parameter $\nu$ to the fractions of training outliers and support vectors. The asymptotic statement requires additional distribution and kernel assumptions.
- §5, Theorems 7 and 9, pp. 14–15: statistical bounds concerning probability under the sampled distribution, subject to the stated function-class and margin conditions.

The statistical statements do not constitute unconditional guarantees about future operational false alarms. Estimating a high-probability region of a distribution need not recover the entire true known class, and neither result establishes target-detection accuracy.

Normal-only information access therefore does not uniquely favor negative education. [§2.5](02-formal-problem.md#sec-2-5) develops the direct one-class comparator and its fitting objective. The information limitation in [§2.2](02-formal-problem.md#sec-2-2) applies to both approaches.

The detailed statistical proofs, optimization implementation and empirical experiments were not independently audited or reproduced. No comparative superiority over negative selection is established here.

### C.5.3 Direct geometric recognition and calibration {#sec-c-5-3}

Stibor et al. (2005) critically examine negative selection for anomaly
detection and compare it with direct recognition methods.

The edition examined is the eight-page conference manuscript. Its first
page lists Stibor, Mohr and Timmis; §10 identifies Eckert as an additional
author. Locators refer to the manuscript's page sequence.

The comparison in [§5.4](05-coverage-learning.md#sec-5-4) distinguishes recognition geometry, information access and calibration from the method used to construct a recognizer.

The relevant evidence and evaluation procedures are located as follows:

- §3.3, manuscript p. 3, Figs. 1–2: holes, generalization and crossover-closure limitations of string matching.
- §§4–5, manuscript pp. 3–5, Figs. 3–4: variable-sized complementary detectors and direct known-class ball recognition.
- §5.2, manuscript p. 5, Eq. 2: radius selection using both target detection and false-alarm rates.
- §§7.1 and 8.1, manuscript pp. 6–7: the one-class SVM comparator, normalization, training fractions and evaluation procedure.
- §8.2 and Tables 1–2, manuscript pp. 6–7: reported detection and false-alarm comparisons.
- §9, manuscript p. 7: the authors' critical interpretation of real-valued negative selection and its calibration requirements.

The direct known-region model provides a substantive alternative to constructing a finite complementary target cover. [§5.4](05-coverage-learning.md#sec-5-4) presents a representative numerical comparison from Table 2 and explains how incomplete coverage of the modeled complement can cause additional misses.

The reported evaluation includes training observations. Some radius settings use target-class information through the ROC-based selection criterion. These settings do not establish matched normal-only learning performance on independent evaluation data.

The claim that appropriate self-radii necessarily require target examples is stronger than the experiments establish. Normal-only calibration can target known-class probability coverage, although structural assumptions or additional information remain necessary to justify target performance.

The one-class SVM is a substantive one-class alternative, but its fitting guarantees must be interpreted according to the statistical assumptions discussed in [§C.5.2](#sec-c-5-2) rather than as unconditional operational false-alarm guarantees.

No original code, independent benchmark rerun or matched lifecycle comparison was inspected. The paper's broader complexity and biological claims are not adopted as established results. [Chapter 1](01-motivation.md), [Chapter 3](03-representation.md) and [Chapter 4](04-construction.md) provide narrower supported formulations.

## C.6 Distributed architectures {#sec-c-6}

Under what information and deployment conditions can local recognition
reduce the need for communication, and how can recognition remain useful
when resources or observations change?

These questions are not specific to negative education. Direct local
constraints and other distributed monitoring mechanisms provide important
comparators.

### C.6.1 Local recognition, robustness and renewal {#sec-c-6-1}

Hofmeyr (1999) develops the distributed immune-inspired architecture considered in [§6.1](06-architecture-economics.md#sec-6-1) and [§6.3](06-architecture-economics.md#sec-6-3) and the application assessment in [Chapter 10](10-applications.md).

The edition examined is the 135-page dissertation PDF. Recorded
inspection covers relevant portions of the abstract, §§3.1.1–3.1.6,
5.1.1–5.1.5 and 7.3. The architectural assumptions, robustness discussion,
detector renewal and Fig. 5.1 were checked against the typeset pages.

The assessment of the application also covers rendered printed
pp. 30–31 and 45–50, establishing the representation, matching access and
experimental deployment scope. Locators refer to printed dissertation
pagination.

#### Distributed recognition assumptions

The dissertation develops its architectural argument under explicit information and resource assumptions:

- §§3.1.1–3.1.3, pp. 23–26: finite recognition universe, fixed local memory, overlapping observations, memory-sharing communication model and complete known-class training.
- §3.1.5, pp. 26–27: scalability under a fixed detection problem, nonincreasing global error counts and bounded communication-cost growth. Computational time complexity is excluded.
- §3.1.6, pp. 27–28: robustness under site removal, with failure defined to include any global false positive or complete loss of correct target detection.
- §§5.1.1–5.1.4, pp. 72–76: confirmation, distributed tolerization, finite detector lifetimes and memory mechanisms.
- §5.1.2, p. 73: conservative education based solely on the existing complementary recognition region cannot extend that region.
- §5.1.5, pp. 76–78 and Fig. 5.1: broadcast-network architecture and retained detector state.
- §7.3, pp. 104–105: limitations involving broadcast visibility, operator dependence, representation, ambiguous events and anomaly-detection assumptions.

The communication analysis concerns a particular memory-sharing architecture rather than arbitrary distributed protocols. Its robustness criterion does not require complete target coverage. Sound local recognition and resilience to site removal are also available to direct predicates under equivalent information and deployment conditions.

**Inequality caution.** The displayed modified classification function on p. 28 apparently reverses the inequality in its communication-sufficiency condition. It gives normal classification when $C\geq k$, whereas the accompanying explanation requires normal classification when too few memories are available. The displayed function is not adopted as written.

The descriptive-complexity argument in §3.1.4 is not used as an exact implementation-storage identity.

#### Concrete application evidence

The relevant intrusion-detection implementation details are:

- §§3.2.1–3.2.2, pp. 30–31: Hamming and aligned contiguous-bit matching, with negative education against training observations.
- §§4.1–4.1.1, pp. 45–47 and Fig. 4.1: the 49-bit TCP connection representation, broadcast visibility, common policy assumptions and traffic exclusions.
- §§4.1.2–4.1.3, pp. 47–49: secondary representations and temporal activation mechanisms.
- §§4.2–4.2.1, pp. 49–50: single-computer simulation using recorded traffic, chronological education and testing periods, and previously unseen normal patterns.

The accessible matching structure makes the symbolic construction alternatives of D'haeseleer et al. (1996) and Elberfeld and Textor (2011) relevant to the corresponding contiguous matching variant. This is an application inference, not a comparison established by the dissertation.

The original application experiments and their numerical performance results were not independently reproduced or fully audited.

#### Interpretation and renewal

The renewal mechanisms provide architectural motivation. Their stochastic analyses, including Eq. 5.3, and their experimental performance were not independently reproduced. [§6.3](06-architecture-economics.md#sec-6-3) instead develops a separately defined exact renewal-cycle accounting example.

The dissertation supports consideration of distributed recognition, local tolerance, redundancy and renewal as conditional engineering mechanisms. [§6.1](06-architecture-economics.md#sec-6-1) and [§6.3](06-architecture-economics.md#sec-6-3) distinguish those mechanisms from negative education itself.

Comparative lifecycle performance under realistic observation access, communication, reliability and maintenance constraints remains undetermined.

### C.6.2 Direct monitoring through local sufficient conditions {#sec-c-6-2}

Garofalakis and Samoladas (2017) supply a non-immune-inspired comparator
for distributed monitoring and communication triggered by violations of
local conditions.

The recorded selective inspection of the published 18-page article covers §1, pp. 14:1–14:4, including the geometric monitoring setup and Fig. 1. Its relevance to the local recognition problem is discussed in [§6.1](06-architecture-economics.md#sec-6-1).

The monitoring model represents the global stream state as a convex combination of local states. Local drift vectors maintain this relationship relative to a synchronized reference state.

If every local drift vector belongs to a common convex safe zone contained within the global admissible region, the global state is also admissible (Garofalakis and Samoladas, 2017, §1, p. 14:2).

This is a sufficient condition for global admissibility. A local departure from the safe zone need not establish global inadmissibility. [§6.1](06-architecture-economics.md#sec-6-1) gives the convexity argument and an exact scalar counterexample distinguishing a local violation from a justified global target decision.

The paper develops additional safe-zone composition and quality results. The relevant geometric criteria are introduced in §1, p. 14:3. The authors explicitly distinguish such criteria from guarantees about communication cost on p. 14:4.

Direct distributed monitoring can therefore exploit local sufficient conditions and conditional communication. Its monitored global condition and synchronized reference state constitute information that must be supplied and accounted for.

The full safe-zone composition theory was not independently audited or implemented. No comparative performance result against negatively educated detectors is established.

## C.7 Repertoire organization and allocation {#sec-c-7}

How should finite recognition resources be allocated when different
objects have different encounter frequencies and different consequences
of delayed recognition?

This question is distinct from determining which candidate detectors are
valid and from finding the complete region a repertoire can recognize.

### C.7.1 Recognition probability, cross-reactivity and resource allocation {#sec-c-7-1}

Mayer et al. (2015) investigate the organization of a finite receptor
population under specified encounter distributions, recognition
probabilities and loss functions.

The assessment covers the six-page published main article,
pp. 5950–5955, including its mathematical development, Eqs. 1–3,
Table 1, Figs. 1–5, numerical findings and discussion.

The supplementary appendices and figures accompanying the article were not independently examined.

[§5.2](05-coverage-learning.md#sec-5-2) develops a finite computational specialization of the allocation problem under an explicitly specified querying policy.

The principal mathematical framework assumes a specified antigen encounter distribution, limited total receptor resources, probabilistic cross-reactivity and an effective cost of delayed recognition.

The relevant results are:

- Pp. 5950–5951, Eq. 1 and Fig. 1: optimization of receptor population fractions for the specified encounter, recognition and loss model.
- Pp. 5951–5952 and Table 1: optimal allocation for several effective-time cost functions. In the non-cross-reactive power-law case, with exponent $\alpha$, the optimal receptor fraction is proportional to the corresponding threat weight raised to the power $1/(1+\alpha)$. Linear effective-time cost gives square-root allocation.
- P. 5952, Table 1: dependence of the optimum on the cost function, including cases in which sufficiently low-priority antigens receive no dedicated receptors.
- Pp. 5952–5953 and Fig. 2: a model-specific analytical relationship between Gaussian cross-reactivity width, receptor concentration and optimized cost.
- Pp. 5952–5953 and Fig. 3: numerical concentration of optimized repertoires into separated receptor groups with relatively smooth functional coverage.
- Pp. 5953–5954 and Fig. 4: different optimized receptor populations can provide similar antigen coverage despite differing experiences of the modeled environment.
- Pp. 5953–5954, Eqs. 2–3 and Fig. 5: competitive population dynamics can approach the specified optimum when their availability function is appropriately related to the cost function.

The normalized cost comparison in Fig. 2 should not be interpreted as a universal disadvantage of broad recognition. The optimization results depend on the specified encounter distribution, cross-reactivity and loss model.

The source reports numerical studies and model predictions rather than direct validation of optimal repertoire composition in biological populations. Its theoretical characterization is not experimental evidence of biological optimality.

The self-exclusion sensitivity analysis on p. 5953 restricts available receptors near modeled self-antigens. Its supplementary details were not independently inspected. It does not establish empirical negative education or recovery of true tolerance from incomplete normal observations.

**Accessibility of an optimum.** The multiplicative population dynamics in Eq. 2 preserve a zero population for any initially absent receptor type unless an additional introduction mechanism is supplied. This is a direct mathematical consequence of the displayed equation. The existence of an optimal repertoire does not establish that a particular population-update mechanism can reach it from every initial state.

[§5.2](05-coverage-learning.md#sec-5-2) specializes the weighted recognition-probability model to binary detector supports under an explicitly specified operational querying policy. Its exact square-root allocation example is an independent finite computational derivation, not a reproduction of the biological simulations. [Table 5.5](05-coverage-learning.md#table-5-5) gives the corresponding exact finite allocation comparison.

[Appendix A, §A.6](appendix-a-mathematical-foundations.md#sec-a-6), develops the corresponding general square-root allocation for a non-cross-reactive computational model with positive target encounter probabilities and continuously divisible querying resources. The derivation is independent of the source's uninspected supplementary proofs and does not extend the result to arbitrary overlapping supports or loss functions.

Recognition-resource allocation, loss-dependent recognition priority and the distinction between receptor composition and functional coverage enrich the computational interpretation. They do not establish that negative education constructs an optimal repertoire or offers comparative computational superiority.

The supplementary proofs, detailed numerical sensitivity analyses and original simulation implementation were not independently audited or reproduced.

## C.8 Application evidence {#sec-c-8}

What does an implemented immune-inspired recognition architecture
establish about the viability and limitations of the computational idea?

Application evidence must distinguish the contribution of negative
education from the effects of representation, temporal activation,
confirmation, memory and adaptation.

### C.8.1 ARTIS and LISYS {#sec-c-8-1}

Hofmeyr and Forrest (2000) provide architectural and application evidence complementing the dissertation examined in [§C.6.1](#sec-c-6-1).

The edition examined is a 31-page typeset manuscript. The assessment covers §§1–7, figures, experimental tables, limitations, discussion, and references. Because the machine-readable character encoding is defective, the substantive assessment is based on the rendered pages.

This manuscript contains a journal footer inconsistent with the published bibliographic record. Page locators therefore refer to the manuscript's PDF page sequence, not the pagination of the final published article. The final publisher edition was not independently examined.

The supplied version contains a journal footer inconsistent with the
publication metadata. Locators refer to the supplied PDF's page sequence,
not the pagination of the final published article. The final publisher
edition was not independently inspected.

[Chapter 10](10-applications.md) examines the application under matched-information, recognition and lifecycle requirements.

#### Architecture and information

The article distinguishes the general ARTIS architecture from the LISYS intrusion-detection implementation. The relevant mechanisms and restrictions are:

- §§2 and 3.1, manuscript PDF pp. 3–4: recognition is distinct from harmful behavior; binary object representation can make different behaviors observationally indistinguishable.
- §§3.2–3.3, manuscript PDF pp. 5–7 and Figs. 2–3: approximate matching, temporal activation and asynchronous detector tolerization through operational exposure.
- §§3.4–3.7, manuscript PDF pp. 7–11 and Fig. 4: memory, local sensitivity, human confirmation, finite detector lifetimes, replacement and bounded memory allocation.
- §3.8, manuscript PDF pp. 11–12 and Figs. 5–6: recognition holes and the use of different representations to vary recognition coverage.
- §§4.1 and 4.4, manuscript PDF pp. 14–16 and 20–21, Fig. 7: the LISYS connection representation and broadcast observation access. Detector mobility, replication and automated response are not established evaluated implementation capabilities.

#### Reported experimental evidence

The article reports an evaluation of the combined architecture, rather than an isolated comparison of detector construction mechanisms:

- §4.2, manuscript PDF pp. 15–19, Tables 2–4 and Fig. 8: recorded normal traffic, seven recorded intrusive incidents, empirical-frequency simulation of normal observations and 30 simulation repetitions.
- Table 3, manuscript PDF p. 18: a configuration containing 50 detection nodes, 100 detector entries per node, a 49-bit representation, match length 12, temporal activation and specified renewal parameters.
- Table 4, manuscript PDF p. 19: mean immature fraction 0.23 and mean false positives per simulated day 1.76, with reported 90 percent confidence intervals of plus or minus 0.01 and 0.20, respectively. All seven recorded incidents were detected under the reported conditions.
- §4.2, manuscript PDF p. 19: at least 44 percent of the nonself strings present in each incident were detected.
- §4.3, manuscript PDF pp. 19–20: reported effects of activation thresholds, sensitivity, tolerization, costimulation, multiple representations, memory and finite detector lifetimes.
- §4.3, manuscript PDF p. 20: a separate synthetic nonself challenge experiment reporting recognition of 25 percent initially and 75 percent on repetition 20 simulated days later, with bounded memory retention and reduced activation thresholds.
- §4.6, manuscript PDF pp. 22–23: limitations involving traffic visibility, represented protocols, unstable normal behavior, temporal thresholds and ambiguous events.

[§10.2](10-applications.md#sec-10-2) presents the numerical findings together with the concrete experimental configuration and memory-allocation conditions. [Table 10.1](10-applications.md#table-10-1) summarizes the principal reported LISYS simulation outcomes.

#### Relationship to the dissertation

Hofmeyr and Forrest (2000) describe the same research program as Hofmeyr (1999). Section 4.3 of the article explicitly identifies its reference 20, the dissertation, as the source of the summarized mechanism-specific results.

The article is therefore complementary primary evidence rather than an independent empirical replication. It does not resolve the apparent inequality inconsistency on p. 28 of the dissertation described in [§C.6.1](#sec-c-6-1).

The reported results concern offline simulations using a limited set of recorded incidents and a normal traffic process generated from empirical pattern frequencies. They do not establish prospective operational performance, complete recognition coverage, actual distributed communication costs or superiority over matched direct alternatives.

The original experimental data, source code and simulation outputs were not independently inspected or reproduced.

The architecture illustrates several separable mechanisms: negative education, operational activation, confirmation, renewal, memory allocation and response. The performance of their combination cannot be attributed uniquely to negative education.

### C.8.2 Empirical molecular recognition and counter-selection {#sec-c-8-2}

Shangguan et al. (2006) report a primary experimental study of cell-based DNA aptamer selection, considered in [§10.4](10-applications.md#sec-10-4). The edition examined is the published six-page PNAS article. The relevant introductory, results and methods text and associated figure captions were inspected; rendered figure panels were not available for independent inspection.

The target and control cell lines were CCRF-CEM and Ramos, respectively. Successive rounds combined target binding, counter-selection and amplification, with counter-selection omitted in the first round (p. 11839, Fig. 1 caption; p. 11842, Experimental Procedures, SELEX Procedures). The authors report enrichment of target binding with little corresponding change in control binding (p. 11839, discussion of Fig. 2).

Of 20 selected abundant sequences, 13 reportedly bound target cells. Three sequences, sgd2, sgc4 and sgc4a, also bound control cells (data not shown). The authors report that sgc3, sgc6 and sgd3 recognized approximately 20–40 percent of CCRF-CEM cells without recognizing Ramos cells (p. 11840, individual aptamer characterization and discussion of Fig. 4; p. 11841, Fig. 4 caption).

These observations illustrate the distinction between empirical construction, sample-relative tolerance and coverage. Both cell lines are tumor-derived; the distinction between them should not be interpreted as a biological self/nonself classification. The measured binding responses also depend on the experimental conditions.

Positive selection and amplification contribute to the outcome, so the findings do not isolate the contribution of negative education or demonstrate known-only recovery of target recognition. The study does not establish a deterministic validity oracle or provide a matched comparison of construction and lifecycle costs. The original experimental data were not independently inspected and the experiments were not reproduced. No clinical diagnostic performance or comparative engineering advantage is inferred here.
