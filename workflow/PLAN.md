# Work plan and gates

The book is the working document, not an output to be written after research. Each task edits its designated section, updates dependent sections as needed, and records the next task in STATUS.md. Use the prompts in PROMPTS.md. The researcher applies patches and approves gates. Read top to bottom; later chapters are provisional until their prerequisites are stable. Task IDs survive revisions.

## Phase A — Foundations

## Task handoff between chats

Conduct each task in a separate chat using the latest researcher-supplied project snapshot. The active files and STATUS.md constitute the durable working context; previous chat transcripts are not required inputs.

When the researcher requests the next ordinary task, assume that the preceding ordinary task's patches have been accepted and applied. Do not require a separate acceptance message. Inspect the supplied snapshot and report consequential inconsistencies if its contents do not reflect that handoff.

At the end of an ordinary task, update STATUS.md to record the completed review, proposed patch set outcome, unresolved checks and next eligible task. The researcher applies the patches before preparing the next snapshot.

Formal gates remain distinct from ordinary task handoffs. Gate approval must be explicit; a request to work a later ordinary task does not silently approve an unresolved gate.

Work only the requested task or gate. Identifying the next task does not authorize executing it.

| ID | Target | Work and inputs | Completion check |
|---|---|---|---|
| T00 | Whole book | Read all active files, assess scope and terminology; check archive only for discrepancies. Approve chapter order, mathematical conventions and research limits. | One coherent charter; no unsupported conclusions presented as settled. |
| T01 | Ch. 1 §§1.1–1.5 | Read L06 and L07 (and L01 only where necessary); explain biological evidence, caveats and abstraction. Revise F01 if needed. | Mechanism mapped to model, documented source locators; no biological efficiency claim. |
| T02 | Ch. 2; glossary | Verify object/detector distinction, information, decision semantics and matched-state identity. Inspect L14 as needed for one-class comparison. Work one exact indistinguishability example. | Canonical notation and matched-comparison rules unambiguous. |
| T03 | Ch. 3 §§3.1–3.5 | Reinspect L02, check Theorems 4.1–4.3 and count crossover; derive one exact case and skewed-marginal expectation. Verify figure F04; decide if L15 adds a needed language distinction. | Same-output comparison, precise conditions, count vs cost separated. |
| G1 | All chapters | First coherence gate: correct definitions and scope; remove duplicated introductions, unsupported biology and misleading diagrams. | T01–T03 accepted, notation stable, remaining work justified. |
| T04 | Ch. 4 §§4.1–4.5 | Reinspect L05 and L10; compare matched survivor distributions, compilation and black-box search. Verify query derivation and matching semantics, inspect figure F05. | Construction routes and scope of each complexity statement explicit. |
| T05 | Ch. 5 §§5.1–5.4 | Inspect L01 and L04; revisit L14 only for a specific unresolved statistical question. Verify coverage identities, structural counterexamples, normalization and independence cautions in archived theory. | Learning limits clear; no inference of target performance from self alone. |
| T06 | Ch. 6 §§6.1–6.4 | Inspect L03 selected chapters or L11, not both unless needed; optionally L16. Derive simple local witness and message-accounting example, articulate costs and renewal. | Strong direct comparators, matched clearance and alert semantics, defensible cost vector. |
| T07 | Ch. 7 §§7.1–7.5 | Synthesize evidence-backed diagnostics from Ch. 2–6; characterize feasibility, efficiency, preference and exceptions. | Each diagnostic has conditions, competing explanation, failure case, evidence and decision consequence. |
| G2 | All chapters | Foundation gate: red-team claims, prune overlapping explanations, finish essential source checks, verify every figure/math pair. Decide core models. | Freeze conceptual foundation v1 with explicit gaps; no missing claim that undermines assessment. |

## Phase B — Model and verification

| ID | Target | Work and inputs | Completion check |
|---|---|---|---|
| T08 | Ch. 8; models/ | Audit starter Python and exact checks, freeze the two retained model specifications, derive independent test cases. Implement necessary sampling, counting, indexed comparison and opaque verified-first-success controls. | Code/math agree; access boundary explicit; tests passed and actual output recorded. |
| T09 | Ch. 9 §§9.1–9.5 | Freeze E01 and E02 protocols, including mandatory exact coverage controls. Specify configs, seeds, sample counts, metrics, predictions, tolerance, stopping and output schema. | Run packet sufficient for researcher to execute locally; no tuning on evaluation labels. |
| G3 | Whole book and code | Pre-run gate: independently inspect protocol and code, distinguish verification vs reproduction vs exploratory comparisons. | Approval to run a bounded experiment set. |
| T10 | Ch. 9; dependent chapters | Researcher executes approved packet; attach logs/raw data. Inspect results; reconcile discrepancies, generate reproducible SVG plots and update claims. | Each result traceable to run and assumptions; one repair cycle only if necessary. |
| G4 | Whole book | Results gate: compare predictions and observed outcomes; prune failed or uninformative experiments, check all conclusions. | Retained results are adequate and reproducible, no invented measurements. |

## Phase C — Application and release

| ID | Target | Work and inputs | Completion check |
|---|---|---|---|
| T11 | Ch. 10 §§10.1–10.5 | Assess at most two applications using Ch. 7. Identify assumptions and falsifiers, compare alternatives and relate to model. Optional sources only for concrete disputed premises. | Conjectures separated from established findings; no application advantage asserted without evidence. |
| T12 | All chapters; glossary/references | Edit into a self-contained book; check explanations, math, figures, definitions, citation locators and links. Remove obsolete open questions or explicitly retain as limitations. | Consistent prose, no duplicated authoritative claims, source and run audit complete. |
| T13 | Chs. 4–7, 10; evidence ledger | Review the explicitly authorized L08 and L11 publications against the consolidated book. Admit only consequential corrections, application evidence and useful repertoire-allocation explanations. Preserve frozen model and experiment contracts. | Both sources assessed; retained contributions have exact locators and canonical locations; limitations recorded; no new reading queue or experimental phase. |
| G5 | All active files | Final independent review and freeze. Record scope, limitations, version and reopening criteria. | Researcher approves stable reference; no more foundational work without a specific reason. |

## Dependency and scope controls

- T00 approves the charter, chapter sequence, research boundaries and verification procedures. It does not independently establish the inherited literature findings.
- T01 establishes the biological mapping. Biological economics is excluded unless a specific computational question requires it.
- T02 establishes canonical notation, information access, repertoire multiplicity and decision semantics before subsequent comparisons.
- T03 establishes representation and matching-language distinctions. T04 builds on these definitions and examines construction alternatives. Record any L05 coverage findings needed by T05 during T04 to avoid unnecessary repeated reading.
- T05 establishes the minimum coverage and generalization controls. T06 establishes the architectural constraints and lifecycle accounting. T07 synthesizes these results rather than introducing a new research program.
- G2 determines which computational checks remain informative. T08 audits and freezes their implementation. T09 freezes the experiment protocols before G3 authorizes execution.
- Structural holes, incomplete exposure, the integrated count-survival-coverage example and matched direct/complementary decisions require exact finite controls within the retained string model.
- Full-length contiguous matching, symbolic compilation, local communication and renewal retain their analytical treatment. Separate implementations are outside the approved model scope unless a concrete error or consequential unresolved comparison justifies reopening it.
- Following G2 approval, the active evidence ledger and foundational chapters supersede the historical archive. Consult repository history only for a specific provenance question. Do not reconstruct or reopen the earlier novelty investigation.
- A failed check requires correction, narrowing or an explicit limitation. It does not automatically justify expanding the project.
- T13 is a specifically authorized, bounded evidence-enrichment task following T12. It does not reopen earlier gate approvals, the novelty investigation, the frozen experiments or the optional future application assessments. Review of L08 and L11 completes the reserved source assessment; subsequent literature expansion requires a concrete scientific reason.

## Budget and stopping rules

- Read to resolve named questions, not to satisfy a source quota. The initial reading set comprises L02, L05 and L10 from the earlier reviews; L06 and L07 for biology; L01 and L04 for learning; and one of L03 or L11 for architecture. Use L14 if needed for the one-class comparator. This is an initial set of eight or nine sources, not a minimum requirement.
- Additional sources require a named unresolved gap and a recorded reason. Retain 15 substantive sources as the planning ceiling, exceeding it only with explicit researcher approval. Prefer relevant primary-source sections over redundant broad reading.
- Retain two core model families: the finite string world and the opaque validity-oracle control. Retain E01 and E02 with their mandatory exact controls. E03 is not retained as a separate experiment. Do not add stochastic coverage, locality, continuous-space or matching-language extensions without an explicitly approved reopening decision.
- Permit at most one justified experimental repair cycle after the first approved runs. Corrections necessary to avoid a false scientific claim remain mandatory; narrow or discard unreliable results rather than expanding the experiment program indefinitely.
- Assess at most two applications. No application prototype, network simulator, agent framework, continuous model or benchmark suite is required.
- Use no fixed page count. Prefer the shortest complete explanation; existing chapters are seeds, not lengths to maintain.
- Freeze when the reader can explain each mechanism, derive the core results, identify limitations, reproduce the selected checks, and apply the suitability framework without revisiting foundational literature.
- An absence of demonstrated comparative advantage is an acceptable conclusion. Universal optimality, a successful application and an original research result are not completion requirements. Missing evidence for a central retained claim requires resolution or narrowing.
- Gate approval is human. Record recommendations separately from accepted decisions. Do not begin subsequent tasks automatically. Delete superseded plans and drafts rather than accumulating them.


