# Second-edition status and handoff

Initialized 2026-12-15; revised to include the researcher-approved
appendix preservation approach. ED01 first-pass manual edits and the
preservation inventory were proposed on 2026-12-16. ED01 remains in
progress pending citation reconciliation and final migration review.

Baseline: researcher reports the completed v1 manuscript is tagged. The supplied ZIP contains explicit G5 approval and version 1.0 dated 2026-12-15; no Git metadata/tag name is supplied. Preserve the actual tag. No manuscript changes were made by the workflow package. The old scientific workflow remains closed.

| Task | State |
|---|---|
| ED01 | In progress — first-pass preservation, architecture and migration edits proposed; second pass required |
| ED02 | Pending ED01 |
| ED03 | Pending ED02 |
| ED04 | Pending ED03 |
| ED05 | Pending ED04 |
| EG1 | Pending ED05; explicit approval required |

## Baseline invariants

Ten chapters plus glossary and references; thirteen reviewed publications recorded in the inherited evidence ledger; twelve existing figures; finite string recognition and opaque validity-oracle controls; exact verification R-T08-V01 and E01/E02 run R-T10-01 (69,632 stochastic records; 26 prespecified comparisons and four exact recognition controls). Preserve source, model, figure and run identifiers and all material scientific conclusions and limitations. Actual source PDFs and Git metadata not supplied. Original pre-run verification log is empty and later verification exists; retain this documented provenance limitation and the runtime-dependent storage caveats. No experiment was executed and no source publication was independently reinspected for this plan.

## Adopted editorial decisions

- Retain the ten main chapters and a self-contained reading path; use published Appendix A for extended math, B for computational methods/reproducibility, C for critical scientific evidence, and D only if detailed application assessments benefit from separation. Keep a single bibliography and glossary after the appendices. Four optional part labels are navigation only. ED01 determines exact file/anchor ordering; later tasks populate the assigned appendices.
- Preserve all scientifically valuable material in the published book, not only in Git or internal workflow. Keep the untouched v1 evidence ledger as an internal audit copy as well. Retain, enrich, condense or relocate as appropriate; delete only administrative, obsolete or redundant material without losing unique scientific value.
- Main text retains central mathematics, assumptions, results, counterexamples, implications and material caveats. Appendix C is thematic, reader-facing and traceable to the main text and bibliography; scientific provenance remains, administrative history does not.
- Keep five tasks and EG1. The final gate includes explicit preservation, accessibility and relocation checks. No manuscript or model changes have been made by this revised package.

## Pending decisions and checks

- Researcher adoption of the workflow, branch name, and actual v1 tag name (if desired; do not guess).
- ED01: copy the current full reference ledger to `workflow/edition2/EVIDENCE.md` before editing published references; build stable L-to-author-year mapping and compact canonical result-home inventory. Create published Appendix C from the ledger and map every substantive item to its published canonical home. Establish appendix ordering, stable anchors and disposition inventory. Verify metadata/edition issues selectively. Remove project-history narration, not methods/provenance.
- ED02: settle recurring visual grammar and exact running example; identify and resolve any biological evidence gaps. Allocate additional figure IDs only as needed.
- ED03: develop Appendix A selectively; preserve core mathematics and material limitations in the chapters.
- ED04: develop Appendix B, decide whether Appendix D improves the application narrative, and record any additional Appendix A material. If split into ED04a and ED04b, record each pass before marking task complete.
- ED05: resolve or narrow named evidence gaps and integrate the full reader experience, including all appendices and preservation audit. EG1 final independent review and explicit approval.

## Result-home inventory (ED01 to populate)

For each chapter, record the canonical result/example, assumptions/limitation, exact source locator or derivation/run, and figure ID if applicable. Preserve these through editorial revisions; do not restate the full manuscript here. Track material dispositions with the following minimal schema, including substantive ledger entries.

| Original location / ID | Disposition (retain/enrich, condense, relocate, remove) | Published canonical home / anchor | Assumptions, evidence and limitations preserved | Dependent references / reason for removal |
|---|---|---|---|---|
| — | Not yet inventoried | — | — | — |

## Evidence gaps (add only actionable items)

| ID | Claim or explanation needing support | Existing source / reading lead | What decision would reading change? | Status |
|---|---|---|---|---|
| — | No gaps assessed yet | — | — | — |

## Figure inventory (ED02 to populate)

Preserve F01–F12 and generator ownership. For each proposed new or revised figure record ID, concept, canonical location, conceptual/exact/analytical/measured type, source/generator or derivation, and verification outcome. No new ID is allocated in this initial status.

## Task handoff template

Record date, task ID/state, concise findings, specific applied/proposed edits, scientific invariants checked, source/figure checks actually performed, remaining hard blockers vs optional improvements, and next eligible task. A request for the next ordinary task implies prior ordinary edits applied; formal EG1 approval is explicit. Use Git for detailed change history. Never auto-advance or claim an approval not given.

Next: ED01 — reader architecture, administrative cleanup, bibliography migration, published Appendix C and result-home/disposition inventory. No new experiments.
