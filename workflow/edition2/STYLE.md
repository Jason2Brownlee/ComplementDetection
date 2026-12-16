# Second-edition editorial and visual style

This guide supplements `workflow/STYLE.md` (retain its technical and SVG standards) and supersedes its reader-facing citation and workflow conventions. US English. Preserve Hugo-compatible Markdown and LaTeX. Assume Hugo works.

## Voice: technically literate, not specialist

Write to a curious software engineer who understands algorithms but has not studied immunology or mathematical research. Do not patronize, overpromise, or apologize for math. Use concrete questions and familiar situations (validation suites, pattern matching, compilation, caches, indexing, local monitoring) before abstraction. A test suite that a candidate passes is a useful analogy for education; it does not establish correctness on all inputs. An analogy should name its correspondence and where it breaks. Prefer a small exact example over an elaborate invented story.

For each substantial concept: motivate it, give plain-language meaning, show the mechanism with a meaningful SVG or an already established worked visual, state precise math and assumptions, read the equation in words, work a small example, explain what follows and what does not, then identify a practical implication. These are ingredients, not mandatory headings. Distinguish intuitive explanation from proof. Do not add a separate diagram for every equation: one well-designed multi-panel SVG may serve a family of closely related results. Use a table, existing plot or string diagram when a set picture would mislead. Every important concept should have a visual explanation somewhere accessible by cross-reference. Do not repeat proofs or motivation just to satisfy a checklist.

Keep the main argument in the reading path. Present lengthy derivations as clearly introduced subsections or in Appendix A with a precise reference from the canonical main-text result, not deleted or reduced to assertions. Keep enough reasoning and every material assumption and limitation in the chapter for independent understanding. Define unfamiliar math terms locally (union, intersection, conditional probability, expectation, independence, complement, oracle, closure). Interpret all important denominators and explain the difference between a fixed sample and averaging over samples. For inequalities explain necessity versus sufficiency. For cost formulas identify units, counted resources, excluded costs and assumed scenarios. For each figure tell the reader what to look at, then what it means.

## The recognition map — a recurring explanatory metaphor

Use the same schematic vocabulary across Chapters 2–7 and wherever helpful in 8–10. This is a map of possible objects, not a new continuous model, not molecular geometry and not a promise that similarity is Euclidean. In a general conceptual map, the frame represents X; a region represents the true known class S, and the rest T. Actual education observations are marks within S. Distinguish unseen known objects from observed ones. The class partition is available to the explanatory observer/evaluator, not necessarily to the learner. Explicitly label true boundaries as hidden from a sample-only learner. Detector d is a recognizer whose support A_d is a set of objects, not a point in X. Draw supports as dashed outlines or highlighted memberships; no circles implying a distance threshold unless the actual model assumes one. Overlapping supports mean shared matched objects, not physical interaction. Rejected/retained belongs to the detector, not the object. Only the union of retained supports is raw recognition; label decision rules separately.

Use finite points rather than areas when teaching counts/probabilities. Area does not represent probability unless explicitly defined. Draw point weights or annotate encounter laws when discussing nonuniform probability. For detector-space concepts (valid set V, sample-valid V_n, proposal support, survival p, conditional sampling) use a separately labeled frame D, or candidate cards, and arrows to object-space supports. Never put V_n inside X or equate a detector with an object just because strings share an encoding. Label whether a panel depicts sample tolerance or true tolerance, full repertoire or finite draws, complete access or local observation. Changes between panels must identify which assumption changed.

### Canonical realization established in ED02

F14 in §2.1 is the reference realization of the recognition-map grammar. Its object grid uses rows for the first bit and columns for the remaining two bits, with complete object labels in each cell. This arrangement is an index into the finite universe, not a metric space. Retain the object positions when reusing the running example.

The learner's view uses solid squares for observed known objects and question marks for unknown class membership. Evaluator views may reveal unseen known objects using hollow squares and targets using diamonds. A question mark is therefore an information-status symbol, not a third true class.

Use dashed teal membership tags or brackets to identify supports, including multiple support identifiers for overlapping recognition. A support marker does not change the object's class symbol. Keep detector space separately indexed by candidate representation; rejection removes a detector, not its matched objects. Dark slate rejection crosses are permitted for print contrast, with their meaning conveyed by shape and legend.

The canonical complete-exposure case retains $a=(1,11)$ and $b=(2,10)$, with supports $\{110,111\}$ and $\{010,110\}$. The ED02 incomplete-exposure variant changes only the true known class by adding unseen object $010$, retaining the same sample, candidate language and sample-valid set. Label this variant explicitly and do not substitute it for the original complete-exposure control in §§3.2 and 7.4.

Distinguish raw support union from final decisions. When class-conditional probabilities are shown, identify the encounter distribution and denominator. Counts on the grid are probabilities only under the stated uniform distribution.

F13 is a separate biological schematic. It is not an object-space recognition map and does not establish a literal correspondence between thymocyte outcomes and computational detector validity.

F13 and F14 are hand-authored canonical SVG sources. Do not regenerate or overwrite them through the existing experiment figure generators.

### Exact running realization (already in §3.2)

Use the eight three-bit objects, in a stable 2-by-4 grid: row first bit 0 or 1; columns remaining bits 00, 01, 10, 11. This is an indexing layout, not a metric. Default full-known example: S=S_n={000,011,101}, r=2. The observed patterns are window 1: 00,01,10; window 2: 00,01,11. Absent chunks: (1,11) and (2,10). Their supports are {110,111} and {010,110}. The two supports overlap at 110. Their union is {010,110,111}; 001 and 100 are structural holes, so exhaustive uniform-target coverage is 3/5, with no false positives. Six observed vs two absent explicit entries. Uniform proposals over the eight position-specific chunks survive with probability 1/4. Two independent survivors produce expected uniform-target coverage 1/2 (already derived in §7.4). Reuse that payoff instead of inventing another example or experiment.

For a clearly labeled incomplete-exposure variant only, keep S_n fixed and set S=S_n∪{010}. The second absent chunk then matches an unseen known object; sample validity does not imply true validity. Do not carry over the original target denominator, coverage or false-positive rate unchanged. Verify any new quantities exactly. Retain the correlated two-bit world S={00,11} in §5.1 and the distinct full-length counterexamples in §3.4; the running example cannot replace every control. The two-world indistinguishability example, opaque candidate-pool control and local two-site example also keep their own assumptions.

### SVG grammar

Retain existing 720-unit width, white background, Arial/Helvetica, 24–32-unit margins, 16–18-unit label starting size, 2-unit primary strokes, 1-unit guides, no gradients or 3D. Existing role palette: text #182532; known/direct #52677A; target #B75A1B; selected detector/construction #087F83; neutral/rejected #9CA8B3; guides #E4E9ED. Use shape/fill/line style and labels too: observed known solid square, unseen known hollow square, target diamond, support dashed teal boundary or membership bracket, rejected candidate cross/dotted outline. Hidden class region can have light fill with explicit label. Use dark labels; avoid ambiguous overlaps. Add a compact legend when introducing symbols and keep later panels consistent. Distinguish biology schematic from recognition map with explicit labels and caption; no receptor-pathway claims beyond inspected evidence. Existing diagrams may be adapted without changing their F IDs; new figures receive F13+ only when needed and recorded. Preserve actual analytical/measured plots and provenance. If a generator owns a figure, update it with the figure or document a deliberate transfer of ownership; never allow `make figures` to overwrite an editorial improvement. Captions state conceptual/exact/analytical/measured type, assumptions and provenance. Include title, desc, alt text; verify XML, legibility at 145 mm, grayscale and geometry/labels. Provide complete SVG/manual generator code, not raster screenshots or external fonts.

### Concept coverage checklist (not a compulsory figure count)

| Concept family | Canonical chapters | Preferred visual explanation |
|---|---|---|
| Receptor diversity, selection, exposure, recognition/response | 1 | New bounded biological schematic; distinct F01 computation |
| X, S, T, S_n, support, V/V_n, repertoire, hidden labels | 2 | Recognition-map panels + distinct detector-space frame |
| Same information, different truths; match vs decision; matched state | 2 | Two-world comparison and labeled pipeline, F02 |
| Representation, chunks, closure, complement identity vs rcb | 3 | F03, running grid, windows and overlapping patterns |
| Crossover and nonuniform exposure, list vs storage | 3 | F04 plus small bitmap/list comparison |
| Screening, survival, finite budget, synthesis, compilation, opaque access | 4 | F05 plus candidate-pool or window-completion panel as needed |
| Coverage, overlap, four holes, false alarms, q and saturation | 5 | Recognition map, F06, exact correlated-bit table or compact plot |
| Exposure, allocation, calibration, generalization | 5 | Same support/encounter vocabulary; examples or labeled tables |
| Local witnesses, silence, costs, renewal | 6 | F07/F08, optional renewal timeline |
| Three design choices and integrated payoff | 7 | F09, return to exact running map |
| Implementation access and evidence | 8–9 | F10–F12; do not replace measured plots with illustrations |
| Application transfer | 10 | Small mapping diagram if it adds explanatory value, otherwise table |

## Layered publication and cross-references

Main chapters teach the ideas; appendices let the reader verify and explore them. Keep definitions, core equations, central results, essential assumptions, significant counterexamples, key findings and interpretations in the main text. Appendix A carries extended mathematical support; Appendix B carries detailed computational methods and reproducibility; Appendix C carries thematic critical evidence; Appendix D is conditional on whether detailed application assessments benefit from separation. The glossary and single alphabetical bibliography serve the whole book. Do not move qualifications that change a conclusion out of sight.

Use precise reader-facing cross-references naming the appendix section and explaining what the reader will find there. Avoid vague "see appendix" references. Preserve stable IDs and anchors, or map them explicitly and update links. One full treatment per result, proof, assessment or table; a short summary with essential context is not duplication. Classify retained/enriched, condensed, relocated or removed material in the internal inventory; do not publish that administrative inventory. Never substitute an internal audit file for published substantive support. Appendices are polished scientific prose, not project notes or a holding area for stale plans.

### Computational results and reproducibility

Main chapters explain experimental questions, designs, results, uncertainty, correctness checks and scientific implications. Appendix B specifies the executable methods, complete numerical comparisons, reproducibility procedures and consequential limitations. The public repository supplies the executable code, configurations, seeds, raw records, result summaries and figure generators.

Identify one canonical machine-readable results summary and provide a clear reader-facing route to the accompanying software. Prefer version-specific repository links when an edition is frozen. Do not reproduce source hashes, verification-log inventories, missing-file discussions, execution history or administrative audit procedures in published prose unless they are essential to interpreting a result. Preserve those records in the repository and internal research documentation.

Summarize verification evidence in terms of what was checked, how it was checked and what was established. Preserve scientifically consequential qualifications without narrating the research workflow. Distinguish reader-initiated reproduction in separate output directories from modification or reopening of the canonical experimental evidence.

## Figure numbering, table numbering and internal links

Number published figures and tables independently within each chapter, in order of appearance: Figure 3.1, Figure 3.2, Table 3.1, Table 3.2. Use the corresponding appendix letter for appendix numbering, such as Table B.1, and G for glossary tables.

Retain stable F-identifiers, SVG filenames, generator ownership and scientific provenance independently of published figure numbers. Use chapter-based figure numbers in reader-facing prose. Use F-identifiers in source paths, internal records and discussions of figure provenance.

Place a descriptive level-six Markdown heading immediately before each figure or table. Assign an explicit stable anchor using Goldmark heading attributes, for example `###### Figure 2.1 — The finite recognition map {#f14}` or `###### Table 3.1 — Observed and absent patterns {#table-3-1}`.

Retain meaningful figure alternative text and italic explanatory captions below images. Place substantive table notes, experimental qualifications, uncertainty information and provenance below their tables in italic Markdown. Do not duplicate the numbered title in the explanatory caption.

Every published figure and table must have a meaningful reference in the surrounding prose. Use its complete numbered name rather than an ambiguous reference such as "the table below". Explain what the reader should examine and what the result establishes.

Use explicit section anchors derived from the visible section number, such as `{#sec-3-2}` or `{#sec-b-5-1}`. Preserve existing section numbering and hierarchy.

Use ordinary relative Markdown links for internal cross-references. Within the current file, use `[Figure 2.1](#f14)`, `[Table 2.1](#table-2-1)` or `[§2.1](#sec-2-1)`. Across files, use links such as `[§3.2](03-representation.md#sec-3-2)` and `[Table B.9](appendix-b-computational-methods.md#table-b-9)`.

Link named internal chapters, sections, appendices, figures and tables wherever they are referenced. Prefer the most precise destination that supports the statement. Link summaries of numerical results to their complete canonical tables and provide useful return links from detailed appendices.

Distinguish internal references from the section, figure, table, equation and theorem locators of external scientific publications. Never renumber or redirect external source locators to this book.

When inserting, removing or relocating a figure or table, reconcile its published number and all dependent references. Preserve stable figure identities and record any necessary anchor mappings. Do not change scientific content or provenance merely to achieve consistent presentation.

## References and evidence

Use a consistent author-year system in prose: `Esponda et al. (2004, §IV-D, Theorems 4.2–4.3)` or `(Esponda et al., 2004, §IV-D, Theorem 4.2)`. Two authors use `and` in prose and parentheses; three or more use `et al.`; a single author uses surname. Add a/b only if needed. Every citation in chapters and appendices corresponds to an alphabetical entry in the bibliography (existing `12-references.md`). Keep exact locator and reviewed-edition label in citation or bibliography, unambiguously linked. If the cited work has a published and inspected manuscript edition with different page numbers, state the specific one in the entry and refer to it in the locator (e.g., manuscript pp. 3–4). Where a technical report is the actual support, cite its actual year/version; identify the published counterpart in the entry without pretending the locators coincide. Do not mechanically replace IDs without reading context. Preserve L IDs in the internal crosswalk and evidence ledger. Include full author names/initials as verified, year, title, journal/conference/publisher/institution, volume/issue/pages or article identifier, DOI or stable URL, and edition note as applicable. Verify metadata separately from reading full text; do not claim reinspection without doing it. Use ordinary relative Markdown links for internal book cross-references. Hyperlinking every author-year citation to its bibliography entry is optional. Distinguish quoted evidence, author's result, our derivation, example, measured result and conjecture. Source critiques must remain visible with exact assumptions/locators in the main discussion or Appendix C (cross-reference Appendix A where the detailed derivation lives). Organize Appendix C by scientific questions: question, finding, assumptions, limitations, precise source locator, and relevance to the book. Preserve scientific inspection scope and edition distinctions while removing internal task chronology. Cite new and inherited evidence honestly. No internal workflow history in the bibliography or appendices.

## Editing restraint

A paragraph earns its place if it motivates, explains, connects, interprets, supports or bounds a result. A diagram earns its place if it reduces reader effort or reveals a relationship not readily seen in the prose. Prefer replace or condense over append when text already covers the concept. State what is promising without using speculative language to bypass evidence. Do not add new sources to decorate existing claims. Preserve the canonical result and source map through the final gate.

## Source text formatting

- Write each prose paragraph on a single source line.
- Do not hard-wrap Markdown paragraphs to any fixed column width.
- Write each prose list item on a single source line.
- Separate paragraphs with blank lines.
- Preserve meaningful line breaks and indentation in code, equations, tables, SVG, YAML and other structured content.
- Apply these conventions to all manuscript content, workflow records and proposed manual edits.
- Leave visual line wrapping to the editor or renderer.
- Do not reformat unrelated existing content solely to enforce this convention.

## Public entry points and book front matter

Maintain separate responsibilities for the repository landing page, website homepage, book landing page, and introduction.

- `README.md` is the public GitHub repository landing page. Lead with a prominent link to the online book, briefly describe its subject, and link to the manuscript, computational documentation, results, figures, and editorial records. Do not reproduce detailed computational procedures or internal project history.
- `content/_index.md` is the website homepage and digital title page. Include the full book title, author, publication information, reading link, repository link, and recommended citation in human-readable and BibTeX formats.
- `content/docs/_index.md` is the book landing page. Include the full book title, author, publication information, an engaging standalone synopsis suitable for a book catalog, and a link to begin reading.
- `content/docs/00-summary.md` is the unnumbered whole-book synthesis, *What We Know*. Present the principal findings, opportunities, and limitations in accessible language before the introduction.
- `content/docs/00-introduction.md` is the unnumbered introduction and reading guide. Establish the central motivation, intended audience, alternative reading paths, organization, scientific posture, and routes to technical supporting material.
- `content/docs/10-conclusion.md` is the unnumbered closing synthesis, *A Final Word on Negative Selection*. Bring together the practical implications of the book, identify worthwhile opportunities for investigation, and return to the personal motivation established in the preface.

The website and book landing pages are promotional and navigational front matter, not manuscript chapters. The unnumbered introduction is part of the manuscript and should be retained in future book formats.

Preserve the numbering of the ten main chapters and their existing scientific identifiers. Keep publication metadata and citation information consistent across the public entry points. Record only confirmed publication dates, editions, and identifiers.


## Plain-language synthesis and practical interpretation

The book should support a shorter reading path that conveys its principal conclusions without requiring readers to work through every mathematical derivation. This path supplements, rather than replaces, the complete scientific argument.

Retain each numbered chapter's opening question. Immediately follow it with a short paragraph that previews the answer in ordinary language. State the principal finding and its meaningful qualifications rather than merely describing the chapter's contents.

End each numbered chapter with `## What this means in practice {#practical-meaning}`. Explain what the chapter established, why it matters, and how the reader might use the insight. Prefer natural prose over repetitive summary lists. Where appropriate, identify a promising engineering opportunity alongside the conditions and limitations that govern it.

Use occasional short grounding passages within particularly demanding chapters to consolidate related findings before continuing the technical argument. Add these only where they materially improve comprehension.

The front synthesis, chapter previews, practical interpretations, and closing synthesis should require no mathematical notation or specialist background. Use familiar language without weakening scientific qualifications. Link to canonical chapters and results where helpful.

Maintain a constructive and curious posture. Readers are interested in these mechanisms because they see potential in them. Explain not only why an approach may fail or why an alternative may be preferable, but also what makes the mechanism attractive, which properties would justify exploring it, and how the findings can guide a useful implementation.

Distinguish viable mechanisms from established comparative advantages. Treat engineering opportunities as conditional where application evidence is absent. Do not introduce unsupported positive claims merely to balance limitations.

The whole-book closing synthesis may adopt a more personal voice consistent with the preface. It should leave the reader with both an appreciation of the original idea and practical judgment about when and how to investigate it.

Use ordinary Markdown paragraphs and headings rather than theme-specific callout boxes. Preserve the portability of the shorter reading path to web, print, PDF, and electronic book formats.

