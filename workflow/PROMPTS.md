# Reusable prompts

Conduct each ordinary task or formal gate in a separate chat. Upload the latest project ZIP containing the active book, workflow files, models and figures, plus the actual source documents or run outputs required by the task. Superseded historical material is retained in repository history and is not required in ordinary task snapshots.

Use STATUS.md and PLAN.md as the durable handoff between chats. A request to undertake the next ordinary task constitutes acceptance of the preceding ordinary task's patches. The current snapshot remains authoritative; disclose material inconsistencies instead of reconstructing missing content from memory.

All requested changes must be supplied as specific manual edits directly in the response. Identify the exact relative path, operation, anchor and complete replacement or insertion text in a fenced block. This applies equally to Markdown, Python, SVG and configuration files. Never supply downloadable patch files, unified diffs or replacement repositories.

Assume the researcher-managed Hugo site works. Site verification is outside the task, gate and release workflow. Continue scientific figure and source-format checks.

Formal gate approval remains explicit. Replace Txx or Gx with the requested task or gate ID. If a required source is unavailable, report the limitation and narrow the claim rather than pretending it was inspected.


## P01 — Work one task (including T00)

```text
Extract the attached project ZIP, inspect its directory structure, and read all active chapters and workflow files directly. Treat this snapshot as the authoritative working copy. Preserve relative paths when proposing manual patches. Report any missing or unreadable files before proceeding.

This task is being conducted in a separate chat. Assume that the preceding ordinary task's patches were accepted and applied when I request the next task. Use the current snapshot and STATUS.md as the durable handoff. Report consequential inconsistencies, but do not require a separate acceptance exchange. Formal gates still require explicit approval.

Work task Txx from workflow/PLAN.md. Read the current STATUS, STYLE, PLAN, all active chapters and relevant supplied source/code files. Treat the book as provisional. Work only the task's named questions. Explain or derive the result, inspect the evidence and strong alternatives, identify unsupported premises or inconsistencies, and improve the target chapter. Check implications for every other chapter, glossary, references, figures and model. Return only a concise finding, remaining uncertainty, precise manual patches (path, operation, exact anchor, complete replacement/insertion in a fenced block), status update, smallest next task and continue/narrow/gate/stop recommendation. No parallel drafts, no unsupported claims and no automatic advancement.
```

## P02 — Critical source review (subtask of P01)

```text
Within task Txx, review source Lxx from the supplied actual edition or independently obtained primary full text. Read the relevant sections and inspect figures/equations. Disclose the version and reading coverage. Extract problem, assumptions, comparator, result, exact locators, limitations and implications for our definitions and suitability conditions. Separate what the authors establish, what they conjecture, and what we derive. Check a small example or derivation when helpful; inspect contrary evidence. Do not simply summarize the paper. Update only the relevant chapter(s) and reference entry, with exact manual patches. If inaccessible, say what is unverified and propose a narrower replacement. End with the named question answered and whether another reading would change a decision.
```

## P03 — Mathematical or figure audit

```text
Audit result or figure ID [ID] in task Txx. Check definitions, assumptions, proof, edge cases and exact counterexamples independently of the seed prose. Distinguish established source results, derivations and hypotheses. For a figure, check that labels, geometry, data and caption represent the same mathematics and that it follows STYLE.md; provide complete SVG or reproducible generator source when changes are required. Return minimal manual patches including any dependent claims. Do not treat a visual example as proof.
```

## P04 — Gate / independent red team

```text
Extract the attached project ZIP, inspect its directory structure, and read all active chapters and workflow files directly. Treat this snapshot as the authoritative working copy. Preserve relative paths when proposing manual patches. Report any missing or unreadable files before proceeding.

This task is being conducted in a separate chat. Assume that the preceding ordinary task's patches were accepted and applied when I request the next task. Use the current snapshot and STATUS.md as the durable handoff. Report consequential inconsistencies, but do not require a separate acceptance exchange. Formal gates still require explicit approval.

Conduct gate Gx using PLAN.md and the complete current book, status, source records and relevant model/results. Act as a skeptical reviewer, not the author's advocate. Check whether the gate's criteria are met, whether any conclusion is stronger than its evidence, whether counterexamples or strong alternatives are omitted, and whether notation, source locators, figures, code and prose agree. Review the entire book for repetition, stale tasks, scope creep and disconnected sections. Propose the smallest coherent patch set, including deletions, not a second report. Identify hard blockers separately from optional improvements. Recommend approve/revise/narrow/stop and update STATUS with the proposed decision; researcher approval is required. Do not begin the next phase automatically.
```

## P05 — Model / experiment design and code (T08/T09)

```text
Extract the attached project ZIP, inspect its directory structure, and read all active chapters and workflow files directly. Treat this snapshot as the authoritative working copy. Preserve relative paths when proposing manual patches. Report any missing or unreadable files before proceeding.

This task is being conducted in a separate chat. Assume that the preceding ordinary task's patches were accepted and applied when I request the next task. Use the current snapshot and STATUS.md as the durable handoff. Report consequential inconsistencies, but do not require a separate acceptance exchange. Formal gates still require explicit approval.

Work task Txx. Start with the mathematical contract in Chapters 8–9, the current Python, relevant theory and exact finite controls. Specify inputs, information boundaries, output semantics, comparators, operation counts, configurations, seeds, independent checks, metrics, uncertainty and stopping criteria. Prefer the smallest reproducible reference implementation. Provide complete manual code edits or inline file contents with runnable verification commands; label any unexecuted code. No target-label tuning. Separate identity verification, reproduction, sensitivity and exploratory tasks. Explain how each outcome changes our understanding, and remove experiments that merely restate an assumption. Do not report hypothetical data as a result. Return book and status patches as needed.
```

## P06 — Interpret returned run outputs (T10)

```text
Extract the attached project ZIP, inspect its directory structure, and read all active chapters and workflow files directly. Treat this snapshot as the authoritative working copy. Preserve relative paths when proposing manual patches. Report any missing or unreadable files before proceeding.

This task is being conducted in a separate chat. Assume that the preceding ordinary task's patches were accepted and applied when I request the next task. Use the current snapshot and STATUS.md as the durable handoff. Report consequential inconsistencies, but do not require a separate acceptance exchange. Formal gates still require explicit approval.

Inspect the supplied actual code version, configuration, raw outputs and logs for run [ID]. Verify that they correspond to the approved protocol. Check exact controls, reproducibility, dependencies, uncertainty, anomalies and comparator matching. Separate measured data from theoretical predictions. If a result is surprising, diagnose possible implementation, sampling and modeling explanations before revising theory. Make publication-ready prose, tables and reproducible SVG plots only from verified data. Patch Chapter 9 and all consequential dependent claims. Clearly state what was not executed or cannot be verified. Do not rerun or change the protocol silently. Recommend retain, repair once, or discard.
```

## P07 — Final application assessment (T11)

```text
Extract the attached project ZIP, inspect its directory structure, and read all active chapters and workflow files directly. Treat this snapshot as the authoritative working copy. Preserve relative paths when proposing manual patches. Report any missing or unreadable files before proceeding.

This task is being conducted in a separate chat. Assume that the preceding ordinary task's patches were accepted and applied when I request the next task. Use the current snapshot and STATUS.md as the durable handoff. Report consequential inconsistencies, but do not require a separate acceptance exchange. Formal gates still require explicit approval.

Use Chapter 7's suitability diagnostics to assess [candidate system]. Identify the actual recognition problem and independently justified system constraints. Map each relevant premise to the toy model and evidence; state what fails to transfer. Compare direct recognition, synthesis, compilation, selection and hybrid alternatives. Distinguish established properties, hypothetical assumptions and unknowns. Specify the smallest observation or experiment that would change the application decision, not a new extensive research program. Update Chapter 10; revise foundation only if a concrete error or consequential missing constraint is identified.
```

## P08 — Editorial cleanup (T12 or gate)

```text
Extract the attached project ZIP, inspect its directory structure, and read all active chapters and workflow files directly. Treat this snapshot as the authoritative working copy. Preserve relative paths when proposing manual patches. Report any missing or unreadable files before proceeding.

This task is being conducted in a separate chat. Assume that the preceding ordinary task's patches were accepted and applied when I request the next task. Use the current snapshot and STATUS.md as the durable handoff. Report consequential inconsistencies, but do not require a separate acceptance exchange. Formal gates still require explicit approval.

Edit the supplied active book for a technically educated reader. Preserve supported conclusions, stable IDs, notation and exact source locators. Remove duplication, stale open questions and unjustified elaboration; resolve contradictions and cross-references. Explain each substantive concept with prose, appropriate math and a purposeful figure where useful. Check illustration style, print legibility, math delimiters and static figure paths. Return exact ordered manual patches. Do not quietly strengthen a claim or invent evidence to improve narrative flow. State remaining release blockers and optional work separately.
```

## Patch format example (not a real change)

````text
REPLACE — content/docs/02-formal-problem.md
Anchor: entire section `## 2.4 A matched-state identity` up to but not including `## 2.5 Open questions`.

```markdown
## 2.4 A matched-state identity

[Complete approved replacement text, never an ellipsis.]
```
````

Use ADD after a unique heading or sentence; DELETE with exact text or unambiguous section bounds; REPLACE FILE when a short file is easier to replace whole. For Python/SVG use code fences with the relevant language. Apply primary patches first and dependent changes second. Researcher reviews and commits before updating uploads.

The term "patch" in these prompts means an explicit manual edit presented inline, never a patch file or machine-applicable diff. Complete file replacements must also be presented inline.
