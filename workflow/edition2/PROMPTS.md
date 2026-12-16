# Second-edition task prompts

For each new chat, attach the latest ZIP and paste the common opening followed by exactly one task prompt. Supply actual source PDFs when needed. All edits remain manual. The old T/G queue is closed; these ED tasks are editorial.

## Common opening (paste before each prompt)

```text
Extract the attached project ZIP, inspect its directory structure, and read all active chapters, any published appendices, glossary and bibliography, and the new workflow/edition2/PLAN.md, STATUS.md, STYLE.md and PROMPTS.md directly. Read the original style guide, the relevant evidence ledger and supplied sources, figures, model/code and run records as necessary. Treat the current ZIP as the authoritative working copy. Report missing/unreadable files and consequential inconsistencies. The tagged version 1.0 is scientifically complete; do not reopen its task queue, experiment program or novelty investigation. This is the second-edition editorial workflow.

Assume previous ordinary editorial patches were accepted and applied when I request the next ordinary task. Use the current snapshot and edition2 STATUS as the durable handoff, not prior chats. EG1 requires explicit approval. Work only the requested task. Preserve all material scientific results, assumptions, exact controls, counterexamples, comparators, source locators, uncertainty, run provenance and conclusions. Distinguish biology, metaphor, formal abstraction, derivation, measured evidence and conjecture. Keep the reader in mind: technically literate, not necessarily academic or strong in math. Preserve all scientifically valuable material in the published book, not only internal records: use the planned Appendices A (math), B (methods), C (critical scientific evidence), D (conditional application detail). Keep main chapters self-contained, including core math, assumptions, findings and limits. Track dispositions and canonical homes; update cross-references and avoid duplication. No new scientific claim without inspected evidence or explicit derivation/conjecture. No new stochastic runs, model family or broad literature survey. No Hugo checks. Do not silently change the science.

Return specific manual edits inline, each with exact relative path, stable section/ID, ADD/DELETE/REPLACE/REPLACE FILE operation, unique exact anchor/range and complete new content in a fenced block. Include complete SVG and generator edits where required. No patch files or replacement repo. Preserve unrelated content. If a task needs two bounded passes, state precisely what is complete and what remains; do not pretend to finish work not done. End with findings, remaining uncertainty/blockers, status edits in workflow/edition2/STATUS.md, next eligible task and recommendation. Do not advance automatically.

Follow the source text formatting rules in edition2 STYLE: one continuous source line per prose paragraph or list item, with no artificial hard wrapping in replacement or insertion content.

For reliable rendering and copying of manual edits, present all exact source anchors, deletion ranges, replacement text, insertion text, mathematical expressions and source code inside appropriately fenced code blocks. Never render manuscript LaTeX outside fenced code blocks, including in quoted anchors. Use plain Markdown headings, prose and tables for the surrounding instructions. Do not use interactive widgets, embedded diagrams or rich UI components. Preserve literal source characters, including backslashes, braces and dollar signs. End each response with an explicit END OF [TASK ID] INSTRUCTIONS marker so that truncation is detectable.

Complete the outstanding ED05 closure review recorded in workflow/edition2/STATUS.md. Confirm application of the preceding ED05 manual edits. Complete the remaining continuous whole-book reader and skeptical technical reviewer inspections, concentrating on comprehension, transitions, first-use terminology, equation interpretations, unnecessary repetition and consequential inconsistencies. Reconcile the original evidence ledger and v1 result-home inventory against the published chapters and appendices at the level of individual substantive findings, derivations, controls, assumptions, source locators and qualifications. Identify any material that survives only in internal records rather than the published book. Preserve canonical homes and propose only the smallest necessary corrections. Do not repeat the completed targeted literature investigation, numerical summary comparison, source-hash verification or SVG regeneration unless a relevant change in the supplied snapshot requires it. Do not admit further publications without an identified consequential defect that cannot be resolved from the existing record. No scientific reopening, stochastic execution, new model family, application expansion or Hugo check. Report the exact inspection and preservation boundaries. Mark ED05 complete only if its remaining requirements are satisfied. Recommend EG1 or identify a specific release blocker; do not conduct EG1 automatically.
```

## ED01 — Reader architecture, bibliography and cleanup

```text
Work ED01 in workflow/edition2/PLAN.md. First inventory the canonical scientific results, exact examples, limiting conditions, figure/run IDs and source locators by chapter for later regression review. Preserve a verbatim audit copy of the complete existing evidence ledger before changing Chapter 12; tell me exactly how to copy it to workflow/edition2/EVIDENCE.md. Transform its substantive scientific content into published Appendix C, Scientific Evidence and Critical Literature Review, organized by the scientific questions in PLAN rather than project chronology. Preserve each source finding, precise locator, edition, assumptions, critique, derivation, caveat and scientific inspection limitation in Appendix C or a clearly cross-referenced published canonical home. Check every original ledger section for preservation. Establish appendix filenames, ordering, cross-reference conventions and a disposition inventory for later tasks; no empty placeholders. A and B are planned, D conditional. Build a real alphabetical bibliography with complete metadata, stable links and clear inspected-edition notes, and a consistent author-year citation convention across the book. Preserve exact page/section/theorem/figure locators and the L-ID mapping internally. Check metadata and distinguish inherited inspection from fresh verification; never invent a citation or assume a published edition has the same pagination as a manuscript. Preserve source corrections and substantive caveats in their scientific context; the internal ledger cannot replace the published critical companion. Cite the single bibliography from chapters and appendices. Audit every chapter for references to prior projects, research plans, task/gate narration, reading history and reopening rules. Remove administrative history from the manuscript while retaining scientific methods, prespecified protocols, actual run IDs, results and limitations. Replace the landing page with a concise reader-facing introduction and reading route explaining the appendices. Establish the intended reading experience and record the specific explanatory/visual gaps to address in later tasks. Do not begin rewriting the scientific chapters wholesale or expand the literature now.
```


## ED01 - Part 2

```text
Complete the second pass of ED01.

Inspect the applied manuscript, Appendix C, bibliography, verbatim
v1 ledger prefix in workflow/edition2/EVIDENCE.md, and the updated
result-home and disposition inventory.

Convert every remaining main-text L-ID citation to the edition2
author-year convention in its grammatical context. Preserve exact
locators, source-edition distinctions and claim attribution. Reconcile
references to other publications' appendices with the book's new
appendix numbering.

Audit every original ledger section against its published scientific
home. Verify that all findings, corrections, equations, critiques,
assumptions and inspection limitations remain accessible to readers.
Check the complete bibliography and evidence crosswalk.

Perform the final administrative-narration and cross-reference sweep
without rewriting the scientific chapters or introducing new claims.

Return exact manual edits and update STATUS. Mark ED01 complete only
if its preservation, architecture, bibliography and cleanup requirements
are met. Do not begin ED02.
```

## ED02 — Biological motivation and shared visual language

```text
Work ED02. Rework Chapters 1–2 so a technically literate reader can see why immune recognition inspires computing before encountering dense details. Develop a grounded orientation to the adaptive immune system and the specific mechanism of T-cell repertoire education, including diversity, positive/negative selection, partial exposure, context and later regulation/response. Do not equate nonself with harmful or treat the immune system as optimal. Anchor new claims in actually inspected relevant sources, starting with Klein et al. and Kappler et al.; identify any named missing background fact and find the smallest authoritative supporting review/primary source if needed. If inaccessible, narrow rather than invent. Preserve the existing study findings, measurements, source locators and limitations; use Appendix C for extended biological evidence while retaining key findings and caveats in Chapter 1. Design a simple biologically accurate schematic distinct from the computational F01.

Introduce the recurring object-space recognition map in Chapter 2, with separate detector-space view where needed, using edition2 STYLE and the existing exact three-bit example. Show observed vs unseen known objects, target region, support, rejection, sample vs true tolerance, repertoire union, observation access and decisions; label what the learner does not know. Keep two-world and matched-state results intact, explain them in familiar language and connect them to later chapters. Provide complete editable SVGs and necessary generator edits; use existing palette, visual semantics and stable figure IDs. No implied metric, probability-by-area or biology-by-analogy. Define notation before use and give clear reading cues around math. Record inspected sources, new claim support, figure inventory and outstanding gaps. Stop when the visual grammar and reader foundation are coherent; do not work Chapters 3–5 yet.
```


## ED03a — Representation and constructive recognition

```text
Work ED03a, the first of two bounded passes of ED03 in workflow/edition2/PLAN.md. Confirm that ED02's manual edits have been applied and resolve its outstanding snapshot inspection requirement. Report consequential inconsistencies before proceeding.

Limit manuscript development to Chapter 3 and §§4.1–4.3 of Chapter 4, together with their directly relevant figures, Appendix A material, glossary entries and consequential cross-references. Do not edit §§4.4–4.5, Chapter 5 or later chapters except for strictly necessary dependent references.

Use the shared recognition-map vocabulary, established visual grammar and exact three-bit example from ED02. For each central result, explain the motivating problem, intuitive idea, mechanism, precise assumptions and mathematics, worked example or useful visual, engineering interpretation and limits. Preserve the original scientific argument rather than replacing it with a simplified account.

Chapter 3: explain representation-dependent description size, explicit enumeration, position-specific windows and r-chunks, observed and absent patterns, sample validity, closure and structural holes. Use F03 and the canonical eight-object example. Retain the exact detector counts, uniform and nonuniform exposure results, Jensen argument, complete-list crossover, shared bitmap comparator and all assumptions. Explain how coupling overlapping windows changes the recognition language. Preserve the distinction between r-chunks and full-length rcb matching, detector-complement duality and both L02 full-length expressiveness counterexamples. Make clear why representation count alone does not establish storage or computational advantage.

Chapter 4, §§4.1–4.3 only: explain screening as filtering in detector space, proposal mass versus valid candidate count, rejection sampling, expected draws, finite construction budgets and incomplete output. Retain all cost distinctions and assumptions. Develop the intuition behind dynamic programming, counting valid full-length detectors, completion-rank sampling and the existing exact example. Explain the differences between matching the rejection output distribution, constructing for coverage and avoiding explicit repertoire generation through direct recognition or compilation. Preserve the complexity-result scopes, exact comparators and output contracts. Use F05 where appropriate.

Establish Appendix A, Mathematical foundations and extended analysis, if useful supporting material is ready to relocate. Use content/docs/appendix-a-mathematical-foundations.md and the established publication ordering. Keep essential definitions, equations, reasoning, assumptions, important counterexamples, interpretations and material qualifications in the main chapters. Move only extended proofs, enumeration detail, supporting derivations or technical boundary cases that genuinely impede the narrative. Assign stable appendix anchors and record all relocations. Do not create empty sections for material belonging to ED03b. Coordinate with Appendix C so that full derivations have one canonical published home.

Reuse F03, F04, F05 and F14 where they serve the explanation. Add or revise SVGs only when they materially reduce reader effort. Verify exact memberships, values, labels, notation, captions, alt text, source ownership and generator synchronization. Do not introduce new stochastic experiments, model families or scientific investigations. Use bounded inspection of existing sources only for a named explanatory gap; record unresolved gaps for ED05.

Keep the manual edit set proportionate to the task. Preserve satisfactory existing passages rather than rewriting every section. Prefer targeted replacements and insertions over complete chapter replacements. Do not repeat unchanged derivations or tables in the response. Return complete, independently applicable edits with no omitted replacement content or placeholders. All prose paragraphs and prose list items must occupy single continuous source lines.

Record the published disposition of substantive material, any new appendix anchors, figure ownership and verification performed in workflow/edition2/STATUS.md. Identify any unexecuted checks and unresolved limitations. Mark ED03a complete only when its bounded scope is complete, subject to application of the manual edits. ED03 remains incomplete. The next eligible task is ED03b, in a separate chat with a fresh ZIP. Do not begin ED03b automatically.
```

## ED03b — Opaque construction, coverage and generalization

```text
Work ED03b, the second and final bounded pass of ED03 in workflow/edition2/PLAN.md. Inspect the current ZIP and confirm that ED03a's manual edits, Appendix A contributions, figure changes and STATUS handoff have been applied. Check their compatibility with the canonical ED02 notation and examples. Report consequential inconsistencies and propose only necessary repairs; do not repeat ED03a.

Limit manuscript development to §§4.4–4.5 of Chapter 4 and Chapter 5, together with their directly relevant figures, Appendix A material, glossary entries and consequential cross-references. Preserve Chapters 3 and §§4.1–4.3 as developed in ED03a unless a specific mathematical, scientific or cross-reference correction is necessary.

Use the shared recognition-map vocabulary, established visual grammar and exact examples from ED02 and ED03a. For each central result, explain the motivating problem, intuitive idea, mechanism, precise assumptions and mathematics, worked example or useful visual, engineering interpretation and limits. Maintain the progression from representation through construction to actual recognition and coverage.

Chapter 4, §§4.4–4.5: explain the opaque validity-oracle access model and why screening can be appropriate when useful candidate structure is unavailable. Preserve the exchangeability assumptions, first-success probability, expected query costs, finite query budgets, distinct versus repeated testing and exact N=6, k=2, b=3 comparison. Use a separate candidate-pool explanation or schematic rather than implying object-space geometry. Distinguish first-success query optimality from coverage, repertoire quality, computational cost and system-level superiority. Preserve the structured-search alternatives, theorem limitations and construction-route comparison. Complete the transition from construction to coverage without duplicating ED03a.

Chapter 5: return to object-space recognition maps and explain why survival does not establish useful recognition. Distinguish structural, proposal, finite-repertoire and deployment holes. Preserve the correlated-bit example, F06, maximum achievable sound coverage, support overlaps and all exact coverage bounds and assumptions. Explain q(x), independently sampled survivors, conditional recognition probability, saturation, union bounds and class-conditional denominators. Retain the exact incomplete-exposure example, false matches to unseen known objects and the counterexample showing that additional education need not reduce conditional match probabilities. Explain resource allocation, diminishing returns, independent repertoires, replication and calibration without implying that known-only validation identifies target performance. Preserve all allocation derivations, generalization conditions, L01/L04/L08 qualifications, direct geometric recognition and other strong alternatives. Distinguish effects attributable to negative education from effects attributable to shared representation, proposal design, support geometry or decision policy.

Extend the Appendix A established by ED03a where extended mathematical support improves readability. If ED03a did not need to create the appendix, establish it now using content/docs/appendix-a-mathematical-foundations.md and the established publication ordering. Preserve existing appendix content and stable anchors. Keep central equations, essential reasoning, assumptions, significant counterexamples, interpretations and material qualifications in the main chapters. Give relocated material one canonical published home and reconcile relevant Appendix C cross-references. Do not duplicate full proofs or create empty appendix sections.

Reuse F05, F06 and F14 where useful. Add or revise SVGs only when they materially reduce reader effort. Verify illustrative memberships, numerical values and probabilities deterministically by enumeration or algebra where appropriate. Check captions, alt text, notation, source ownership and generator synchronization. Preserve existing measured evidence and original computational artifacts. Do not introduce new stochastic experiments, model families or scientific investigations. Use bounded inspection of existing sources only for named gaps and record unresolved gaps for ED05.

Perform a bounded integration and preservation review of the complete ED03 scope, including Chapters 3–5 and Appendix A. Confirm that the original substantive mathematical results, proofs, assumptions, counterexamples, comparators, evidence locators and limitations remain accessible in the published book. Check transitions, notation, canonical examples, relocated material and cross-references. Preserve §7.4 as the later integrated engineering payoff; do not rewrite it. This is an ED03 completion check, not the whole-book ED05 integration or EG1 release review.

Keep the manual edit set proportionate to the task. Preserve satisfactory existing passages rather than rewriting every section. Prefer targeted replacements and insertions over complete chapter replacements. Do not repeat unchanged derivations or tables in the response. Return complete, independently applicable edits with no omitted replacement content or placeholders. All prose paragraphs and prose list items must occupy single continuous source lines.

Record published dispositions, appendix anchors, figure ownership, verification performed and remaining uncertainties in workflow/edition2/STATUS.md. Mark ED03b and the parent ED03 task complete only if both bounded passes and their integration requirements have been satisfied, subject to application of the manual edits. Otherwise identify the smallest remaining repair. The next eligible task is ED04, in a separate chat with a fresh ZIP. Do not begin ED04 automatically.
```

## ED04 — Engineering implications and evidence in context

```text
Work ED04b, Chapters 8–10, completing the second and final bounded pass of ED04. Confirm that the ED04a Chapter 6–7 edits and STATUS handoff have been applied. Complete the computational evidence, Appendix B, application assessment, conditional Appendix D decision and bounded ED04 integration and preservation review. Do not repeat ED04a except to repair a consequential inconsistency.

Work ED04, Chapters 6–10. If the edit volume requires, do ED04a (Chapters 6–7) first and record it as partial; ED04b (Chapters 8–10) will be requested separately before ED05. Otherwise complete both in this task. Build on the recurring model to explain local witnesses, silence versus clearance, lifecycle costs, amortization and renewal; keep matched direct alternatives and cost assumptions. Make Chapter 7 a practical decision guide without a new score or stronger conclusion, and walk through its integrated example. Present the reference implementation and experiments as answers to understandable questions: what was tested, why, what was predicted, what happened, and what follows. Preserve all exact controls, E01/E02 methods, measured data, uncertainty, run provenance, missing-log and storage caveats. Develop Appendix B with complete implementation contracts, methods, controls, configurations, counters, all 26 comparison outcomes, reproducibility instructions and provenance; preserve principal findings, meaningful assumptions, uncertainty and limitations in Chapters 8–9. Use Appendix A for supporting engineering derivations if needed. Do not rerun or alter the experiment packet. In Chapter 10 use the documented network example to explain transfer by properties rather than analogy alone; retain original reported findings, caveats, stronger comparators and conditional status of the five future application candidates. Keep detailed assessments and candidate comparison material in Chapter 10 or conditional Appendix D; decide based on reader benefit and record the decision. Record all relocations and update canonical references. End with accessible practical takeaways, not project history or a new research agenda. Add purposeful explanatory figures only if needed, and keep the existing scientific plots intact. Record consequential edits, sources, figures and status.
```

## ED05 — Bounded literature strengthening and integrated edit

```text
Work ED05. Read the revised entire book as a technically literate non-specialist, then as a skeptical technical reviewer. Start with the recorded evidence gaps. Identify only the specific questions whose answers would materially strengthen an explanation, biological background, comparison or conditional application. Use the existing reviewed publications first; perform a focused literature discovery pass for remaining named gaps, then inspect relevant actual primary-source/authoritative-review sections and figures. Record exact editions, locators, evidence, limitations and whether another read would change the text. Do not cite unread leads, expand the scientific scope or conduct a broad survey. Narrow unsupported claims if a source is unavailable. Apply only the evidence-backed prose/reference changes that earn their place.

Perform a whole-book integration edit across main chapters and all appendices: chapter openings, transitions, first-use vocabulary, equation explanations, worked examples, visual grammar, implications and limits. Check STYLE's concept-family coverage and remove duplicate derivations, unnecessary figures, repetitive caveats and bloat while preserving all assumptions and material results. Verify citation/bibliography completeness, author-year consistency, exact locators and edition labels, source/claim mappings, notation, figure IDs and geometry/labels/alt/captions. Audit the v1 result-home/disposition inventory and original ledger to ensure all valuable material remains published, cross-referenced, and at one canonical home. Check the main text is self-contained and Appendix C is coherent thematic scientific support, not an administrative log. Integrate substantive new source assessments into C. Confirm no old project or plan narration remains in published prose. Keep scientific provenance. Separate release blockers from optional improvements. Recommend EG1 or one narrowly justified repair; do not begin the gate automatically.
```

## EG1 — Final reader/scientific gate

```text
Conduct EG1, using the complete current second-edition manuscript including appendices, glossary and bibliography, workflow, result-home inventory, inherited and new evidence records, and relevant models/results. Independently review the book against version 1.0's preserved scientific backbone (I can supply the tagged snapshot if needed; report if unavailable). Act as a skeptical technical reader and a curious software engineer, not the author's advocate. Check whether the reader can explain the biological inspiration, representation/construction/deployment distinctions, main mathematics, assumptions, counterexamples, alternatives and implications. Check for lost or strengthened scientific claims, missing qualifications, inappropriate analogies, incorrect examples or visual semantics, inconsistent notation/locators/metadata, missing citations, altered experiment meaning/provenance, and any stale task/plan narration. Check SVG source/legibility and figure ownership, not the Hugo site. Check for bloat, duplication or disconnected material. Explicitly audit preservation of valuable v1 science, including ledger critiques and derivations, full reproducibility detail and application assessments, against the disposition inventory. Check that relocated material is published, accessible by precise cross-reference, and not duplicated, and that the main chapters remain self-contained with all material limitations. Treat lost science or a workflow-only substitute for substantive evidence as a hard blocker. Give the smallest coherent ordered manual edit set, including deletions, and identify hard blockers separately from optional polish. Recommend approve/revise/narrow/stop and update STATUS with the proposed decision. Do not freeze or tag a new version until I explicitly approve. No further research task is automatic.
```

## Optional bounded subtask — source review (within ED02 or ED05)

```text
Within [ED02/ED05], resolve this named explanatory/evidence gap: [question, section and claim]. Inspect the supplied or retrieved exact source edition, relevant pages, figures and equations. Disclose coverage and whether the source is a primary result, review or comparator. Extract precise metadata and locators, assumptions, result and limitations; distinguish established facts from author conjectures and our analogy. Seek a strong contrary explanation if needed. Say exactly what changes in the manuscript and what does not. Return minimal inline edits and the corresponding published Appendix C (if substantive), internal evidence, bibliography and status updates. If access is unavailable, narrow the claim or leave the gap open with the smallest needed source. Do not turn a reading lead into evidence or start a new research task.
```

## Optional bounded subtask — SVG and explanation audit (within any ED task)

```text
Within [EDxx], audit [figure ID/concept/section] against the actual math, assumptions and reader-facing prose. Determine whether the figure reduces reader effort and follows the recurring recognition-map grammar. Check exact memberships, boundaries, observation access, support versus detector space, probabilities/units, label semantics, contrast, XML, margins, print/grayscale legibility, caption and alt text. Preserve the conceptual/exact/analytical/measured distinction. If generated, synchronize the source or document ownership. Return complete inline SVG and generator edits only if required, plus the concise interpretation and dependent corrections. No decorative visual or unverified plotted values.
```

## After explicit EG1 approval

```text
I have applied the EG1 corrections, reviewed the manuscript, and explicitly approve the second edition. Record approval in workflow/edition2/STATUS.md, propose the version/date update in the reader-facing landing page, list residual scientific limitations and suggest a Git tag name. Preserve the v1 tag and original run artifacts. Close this editorial workflow; do not begin any additional task.
```
