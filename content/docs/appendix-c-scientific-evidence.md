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

The bibliographic details and inspected editions are identified in the
bibliography. Page, section, equation, theorem and figure references concern
those editions. Manuscript and technical-report pagination should not be
assumed to correspond to the final published pagination.

The assessments rely on documented inspections of the identified source
editions, not a fresh independent inspection of every publication.
Inspection of an algorithm or reported experiment is not equivalent to
implementation, reproduction or independent empirical validation.
Source-specific inspection and reproduction limitations are stated below.

## C.1 Biological foundations

What aspects of immune-system development justify the computational idea
of selecting recognizers through exposure to known objects?

The evidence supports selective elimination as one component of repertoire
formation. It also establishes important limits to a simplified model in
which tolerance is acquired through binary rejection alone.

### C.1.1 Experimental evidence for clonal elimination

Kappler et al. (1987) provide the primary experimental evidence considered
in Chapter 1.

The recorded inspection covers the eight-page published article, including
the Results, Discussion, Experimental Procedures, Tables 1–2 and relevant
figures. The accompanying study characterizing KJ23a was not separately
inspected.

### C.1.2 Thymic selection and incomplete self exposure

Klein et al. (2014) review the mechanisms of thymic selection, antigen
presentation and central tolerance that motivate and constrain the
abstraction in §1.2.

The inspected edition is the 33-page PMC author manuscript. The relevant
main text on manuscript pp. 1–15, glossary, Boxes 1–2 and Figs. 1 and 3 were
inspected. The final typeset edition and the cited primary studies were
not separately reviewed. Locators refer to the author manuscript.

## C.2 Formal recognition theory

Under what conditions do positive and negative recognition describe the
same region, and when do their available representations differ?

These questions concern the mathematical recognition language rather than
the procedure used to construct individual detectors.

### C.2.1 Representation equivalence and its limitations

Esponda et al. (2004) provide the principal formal framework considered in
Chapter 3.

Recorded inspection covers §§I–VIII of the 17-page published article,
excluding biographies and references. Matching definitions, theorem
statements, count equations and reduced-repertoire qualifications in
§§III-A, IV, V, VI-B and VII-E were also checked against the typeset pages.

## C.3 Detector construction

When must valid recognizers be discovered through screening, and when can
available structure be exploited to construct or represent them directly?

The following studies supply important alternatives to independent
rejection sampling. They also illustrate why the output required of a
construction algorithm matters.

### C.3.1 Rejection, constructive sampling and coverage-oriented synthesis

D'haeseleer et al. (1996) examine the construction and use of contiguous
string detectors. Their algorithms inform §§4.1–4.2, while their coverage
analysis motivates the bounds in §5.1.

The inspected edition is the ten-page author prepublication manuscript.
The recorded inspection covers §§1–5, construction recurrences, complexity
expressions, coverage analysis, Table 1 and Fig. 2. The final proceedings
edition and cited technical reports were not separately inspected.
Locators refer to the manuscript's page sequence.

### C.3.2 Compiling exhaustive recognition

Elberfeld and Textor (2011) establish construction and classification
algorithms that avoid explicit generation of the complete valid detector
repertoire. Section 4.3 explains their relevance to alternative
implementation contracts.

The recorded inspection covers the nine-page published journal article,
including §§1–5, definitions, theorem statements, construction proofs,
figures and Table 1. Cited works and the preliminary conference edition
were not separately inspected.

## C.4 Coverage and generalization

When can incomplete education produce useful discrimination of objects
that were not encountered during education?

The recognition geometry, exposure policy and operational decision score
all influence this question. Structural coverage limitations are also
examined in §C.3.1 and the mathematical treatment in Chapter 5.

### C.4.1 Learning through shared sequence recognition

Wortel et al. (2020) investigate whether eliminating self-reactive
recognizers can improve discrimination of unseen sequences.

The recorded inspection covers the 20-page published article, §§1–4 and
Appendix A, with particular attention to the model, recognition metric,
education selection and Figs. 3–7. Section 5.4 relates these results to
computational generalization.

## C.5 Competing computational approaches

Which benefits attributed to complementary recognition or negative
education can also be obtained through other computational mechanisms?

The relevant alternatives include compact representations, direct
one-class fitting, direct geometric recognition and the construction
and compilation methods in §C.3.

### C.5.1 Representation languages and knowledge compilation

Darwiche and Marquis (2002) distinguish representation succinctness from
the costs of constructing representations and performing operations on
them. This distinction supports the reasoning in §3.1.

The inspected edition is the 36-page published article. Recorded selective
inspection covers §§1–3, the query and transformation distinctions in
§§4–5, Tables 3, 5 and 7, and the relevant succinctness example in
Appendix A.

### C.5.2 Direct one-class learning

Schölkopf et al. (1999) develop a direct one-class recognition method that
does not require negative detector education. Section 2.5 explains its
role as a substantive comparator.

The inspected edition is the original 27 November 1999 technical report,
MSR-TR-99-87, inspected as a 28-page PDF converted from PostScript.
The recorded inspection covers the abstract, §§1–3 and selected portions
of §5, including Proposition 4 and Theorems 7 and 9. The principal
algorithm equations on printed pp. 6–7 were checked against rendered pages.

The later revised technical report and final 2001 journal edition were not
independently reviewed. Substantive locators refer to the original
technical report's printed pagination.

### C.5.3 Direct geometric recognition and calibration

Stibor et al. (2005) critically examine negative selection for anomaly
detection and compare it with direct recognition methods.

The inspected edition is the eight-page conference manuscript. Its first
page lists Stibor, Mohr and Timmis; §10 identifies Eckert as an additional
author. Locators refer to the manuscript's page sequence.

The comparison in §5.4 distinguishes recognition geometry, information
access and calibration from the method used to construct a recognizer.

## C.6 Distributed architectures

Under what information and deployment conditions can local recognition
reduce the need for communication, and how can recognition remain useful
when resources or observations change?

These questions are not specific to negative education. Direct local
constraints and other distributed monitoring mechanisms provide important
comparators.

### C.6.1 Local recognition, robustness and renewal

Hofmeyr (1999) develops the distributed immune-inspired architecture
considered in §§6.1 and 6.3 and the application assessment in Chapter 10.

The inspected edition is the 135-page dissertation PDF. Recorded
inspection covers relevant portions of the abstract, §§3.1.1–3.1.6,
5.1.1–5.1.5 and 7.3. The architectural assumptions, robustness discussion,
detector renewal and Fig. 5.1 were checked against the typeset pages.

The recorded application-specific inspection also covers rendered printed
pp. 30–31 and 45–50, establishing the representation, matching access and
experimental deployment scope. Locators refer to printed dissertation
pagination.

### C.6.2 Direct monitoring through local sufficient conditions

Garofalakis and Samoladas (2017) supply a non-immune-inspired comparator
for distributed monitoring and communication triggered by violations of
local conditions.

The recorded selective inspection of the published 18-page article
covers §1, pp. 14:1–14:4, including the geometric monitoring setup and
Fig. 1. Its relevance to the local recognition problem is discussed
in §6.1.

## C.7 Repertoire organization and allocation

How should finite recognition resources be allocated when different
objects have different encounter frequencies and different consequences
of delayed recognition?

This question is distinct from determining which candidate detectors are
valid and from finding the complete region a repertoire can recognize.

### C.7.1 Recognition probability, cross-reactivity and resource allocation

Mayer et al. (2015) investigate the organization of a finite receptor
population under specified encounter distributions, recognition
probabilities and loss functions.

The recorded inspection covers the six-page published main article,
pp. 5950–5955, including its mathematical development, Eqs. 1–3,
Table 1, Figs. 1–5, numerical findings and discussion.

The separately referenced supplementary appendices and supplementary
figures were not supplied and were not independently inspected.

Section 5.2 develops a finite computational specialization of the
allocation problem under an explicitly specified querying policy.

## C.8 Application evidence

What does an implemented immune-inspired recognition architecture
establish about the viability and limitations of the computational idea?

Application evidence must distinguish the contribution of negative
education from the effects of representation, temporal activation,
confirmation, memory and adaptation.

### C.8.1 ARTIS and LISYS

Hofmeyr and Forrest (2000) provide architectural and application evidence
complementing the dissertation examined in §C.6.1.

The recorded inspection covers the supplied 31-page typeset manuscript,
including §§1–7, figures, experimental tables, limitations, discussion
and references. Its machine-readable character encoding is defective;
substantive inspection used the rendered typeset pages.

The supplied version contains a journal footer inconsistent with the
publication metadata. Locators refer to the supplied PDF's page sequence,
not the pagination of the final published article. The final publisher
edition was not independently inspected.

Chapter 10 examines the application under matched-information,
recognition and lifecycle requirements.