# Complement Detection

**When is there a principled reason to model a target through its complement?**

A finite, LLM-assisted research project on the economics of immune-inspired detection under architectural constraints. The intended output is a self-contained 100–200-page research report (a short monograph in the form of an extended scientific article), with reproducible computational experiments and a later Hugo companion site. A useful negative result is welcome; superiority is not an assumption.

## Start here

1. Read [research.md](research.md), then [theory.md](theory.md). They are version-zero proposals, not findings.
2. Read [literature.md](literature.md). Obtain the full texts for the first reading batch; use the exact sources, not an LLM's recollection.
3. Use prompts P0–P3 in [prompts.md](prompts.md) and record decisions in [review.md](review.md). **Do not implement an experimental suite until Gate 2 passes.**

The [catalog snapshot](context/negative-selection-catalog.md) is the unmodified starting context from the parent Negative Selection project. It is not a new bibliography to exhaust. The focused project does not modify it.

## Repository map

| File | Canonical responsibility |
|---|---|
| `research.md` | Question, definitions, razor, conjectures, counterthesis, success and stop criteria |
| `literature.md` | Ranked reading queue and compact evidence ledger; no paper-by-paper sprawl |
| `theory.md` | Single model, propositions, assumptions, architecture and unresolved claims |
| `experiments/plan.md` | Protocols, baselines, metrics, acceptance tests and result summaries |
| `review.md` | Gate decisions, change history, risks and current work packet |
| `prompts.md` | Reusable task prompts for separate LLM sessions |
| `report/outline.md` | Report plan and evidence-to-chapter mapping; later replaced by chapter drafts |
| `context/negative-selection-catalog.md` | Frozen parent-catalog snapshot (read selectively) |

Add code, configurations, machine-generated results, plots and tests under `experiments/` only when approved. Store source PDFs locally under `sources/` (ignored by Git); link them in the ledger. Do not redistribute copyrighted texts. Use Git history rather than proliferating draft files or keeping transcripts. No separate project-management system is needed.

## Finite research procedure

Every phase has a concrete answer to produce, a bounded work packet, and an explicit human gate. Use the prompts as standalone conversations, feeding only the indicated current files and relevant evidence. An LLM may propose changes; the researcher approves them. Every gate can stop, narrow, continue, or redirect the project.

| Stage | Work and context | Required deliverable | Gate / decision |
|---|---|---|---|
| 0. Initialize | P0; README, research, theory, literature, catalog | Freeze v0; clarify target, unit, comparator and cost metric; inspect bibliography | G0: approve or edit the initial charter |
| 1a. Closest prior art | P1 for each A-source; P2 after each 4–5 papers | Evidence ledger, exact prior-art overlap, strongest objections | G1a: prune redundant reading and remove already answered claims |
| 1b. Comparator and biology | P1, P2; B-sources; at most selected C-sources | Minimal biologically faithful abstraction, baseline matrix, remaining gap | G1: continue only if an unanswered, consequential question survives |
| 2. Theory | P3 then P4 independently; research, ledger, theory | Explicit assumptions, finite model, proof sketches, counterexamples, testable predictions | G2: approve a narrowly scoped model and max 3 core experiments; no circular predictions |
| 3. Exact and pilot tests | P5/P6; theory, protocols; E0, E1 and a tiny E3 pilot | Verified code, oracle tests, initial operation counts and uncertainty | G3: eliminate uninformative experiments; revise theory before confirmation |
| 4. Confirmatory experiments | P5/P6; frozen protocol, held-out seeds/environments | E1/E3 as justified; E2/E4 only if diagnostic; results, cost/accuracy frontiers | G4: evaluate prespecified predictions; reject, limit or revise; at most one further confirmatory cycle |
| 5. Synthesis | P7 then P4 with results and closest literature | Claim-by-claim verdict, contribution statement, limitations, transfer boundary | G5: independent red team; decide standalone report versus parent-catalog note |
| 6. Report | P8/P9; approved outline, all primary evidence, results | 100–200-page report, appendices and reproducibility package | G6: claim audit, proof/code review, human edit; freeze release |
| 7. Dissemination | P10; frozen report and figure data | Later Hugo site with accessible static figures and optional verified interactive demos | G7: verify every public claim and demo against release |

### Budget and anti-bloat rules (initial defaults, change only at gates)

- Review the ranked first batch in literature.md, with an early stopping decision after each source. Further readings require a named unresolved discriminator. Cap at 24 full-text reviews by G1 and 30 overall; these are ceilings, not targets. New readings replace lower-value ones unless the human approves a scope change. Keep synthesis compact and do not archive transcripts.
- At most 3 core experiment families plus exact unit tests; one pilot and one confirmatory run per family, plus at most one approved repair/confirmation cycle across the project. E2, E4, transfer applications are optional swaps, not automatic expansions. Prefer exact calculations over another simulation. Start with finite spaces and 2D; no benchmark suite or deep learning without a documented necessity.
- Working prose (excluding source snapshot, final report and machine output) target ≤ 15,000 words; ledger ≤ 250 words per source and ≤ 2,000 words synthesis; theory ≤ 4,000 words before the report. Merge or replace stale sections. No new conceptual document unless it replaces an existing one. Keep current files readable in one sitting each.
- Do not force a 100-page report if the evidence supports a shorter report. Page counts are layout-dependent; prioritize substance. At G5 decide whether a full monograph is warranted. No new experiments merely to fill pages.
- A stopping decision is success if it establishes that the question is already answered, ill-posed, or the apparent advantage is due to other mechanisms. Publish scope-limited negative findings only when informative relative to prior claims.

### Work packet and feedback loop

For every task: record question → relevant inputs → method → expected discriminator → finding → uncertainty → proposed changes → next task. If a task cannot change a conjecture, assumption, baseline, decision, or report claim, delete it. At each gate update **only** the relevant canonical sections and the compact log. Re-rank literature and experiments; record deletions, not just additions. Do not silently change thresholds or call an exploratory result confirmatory. Use a fresh LLM conversation for red-team review; feed raw evidence, not just the advocate's summary.

### Next action

Complete G0 and approve the narrowed charter. Review the highest-ranked source in literature.md first. Continue through the first batch only while a consequential unresolved question survives. Do not implement experiments before G2.
