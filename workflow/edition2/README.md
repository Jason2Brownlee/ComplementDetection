# Complement Detection — second-edition editorial package

Prepared December 15, 2026, against the supplied frozen version 1.0 snapshot. Revised to incorporate the researcher-approved appendix plan. This is a complete replacement for the earlier second-edition workflow package, not a replacement manuscript or a research reopening. No book, source, model, result or SVG file has been changed.

## Install and use

1. Keep the existing version 1.0 tag intact. Create a new working branch from the tagged commit (for example, `git switch -c edition-2` while checked out at that tag). Do not retag or modify the old release.
2. Copy the included `workflow/edition2/` directory into the repository, replacing the four earlier edition2 workflow files if already installed (preserve any actual task handoff/evidence records if work has begun; reconcile rather than overwrite them). Leave `workflow/PLAN.md`, `workflow/STATUS.md`, `workflow/STYLE.md` and `workflow/PROMPTS.md` as the historical v1 workflow. The new folder governs the second edition. Copy `EDITION2-PROJECT-INSTRUCTIONS.txt` to the repository root; paste its full contents into the ChatGPT project's instructions, replacing the old project instructions. A new ChatGPT project is optional; the new instructions and latest ZIP, not chat history, are authoritative. The original root `PROJECT-INSTRUCTIONS.txt` is historical for this edition; do not follow its obsolete task queue.
3. Check that your ZIP packaging includes the new directory and new instruction file. If your existing `make zip` does not include the new instruction file, add it to the existing packaging recipe manually, or upload that file alongside each ZIP. Keep the old workflow and retained model/run artifacts in the snapshot.
4. Open `workflow/edition2/PROMPTS.md`. For a new chat, copy the common opening block and the prompt for ED01. Attach the current project ZIP. ED01 preserves the verbatim internal ledger and creates the published thematic Appendix C, establishes the other appendix homes, and creates the single bibliography. No paper PDFs are required for ED01's ledger migration, except if needed to verify a disputed citation. Do not give the agent the whole prompt book as one task.
5. Review and apply the proposed inline manual edits, including the status change. Commit, make a fresh ZIP, and start the next task in a new chat. A request for the next ordinary task implies acceptance of the previous ordinary edits; the final gate requires explicit approval.
6. For ED02 or ED05, attach relevant source PDFs if available, or authorize retrieval of the actual editions. The tasks specify how to identify the smallest reading set. A discovery result is not evidence. You need not collect a large new library before starting.
7. On completing ED05, use EG1 for an independent whole-book reader/scientific review. Resolve hard blockers and approve explicitly before freezing/tagging the new edition. No further investigation is implied.

## Reader-facing architecture

The five tasks and single final gate are unchanged. Retain Chapters 1–10 as the self-contained main narrative. Follow with Appendix A (mathematical foundations and extended analysis, ED03), Appendix B (computational methods and reproducibility, ED04), Appendix C (scientific evidence and critical literature review, ED01 then updated as needed), and Appendix D (extended application considerations, conditional in ED04), then glossary and bibliography. ED01 establishes ordering and the disposition inventory; ED05 integrates and EG1 audits preservation. No scientifically valuable material is removed from publication merely to improve flow. The appendices themselves are created by later manual edits, not included in this workflow-only package. The original ledger remains available as an internal audit copy, in addition to published scientific support.

## Files

- `EDITION2-PROJECT-INSTRUCTIONS.txt`: new project operating instructions.
- `workflow/edition2/PLAN.md`: five editorial tasks, one final gate, chapter-specific targets, finish conditions.
- `workflow/edition2/STATUS.md`: initial durable handoff; update after each task.
- `workflow/edition2/STYLE.md`: reader-facing voice, mathematics, recurring visual model, reference conventions.
- `workflow/edition2/PROMPTS.md`: common snapshot/patch contract, copy-ready prompts for all tasks, optional bounded source and SVG review prompts.

The package deliberately does not contain the manuscript, source PDFs, patch files, executable experiments, replacement figures or a second repository. All future manuscript changes are supplied as precise manual edits. The v1 snapshot has 10 chapters, glossary, evidence ledger, 12 existing figures and the original model/run artifacts. Source PDFs are not bundled; the evidence ledger is the inherited record, not proof of fresh inspection. The original pre-run verification log is empty (documented in Chapter 9); preserve it and the stated provenance limitations. No source links or results were independently reverified in preparing this editorial plan.
