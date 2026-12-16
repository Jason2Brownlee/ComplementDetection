# Second-edition status and handoff

Initialized 2026-12-15; revised to include the researcher-approved appendix preservation approach. ED01 was conducted in two bounded editorial passes. The first established the publication architecture and preservation inventory; the second reconciled the citations, completed the substantive Appendix C migration and audited the retained scientific evidence.

Baseline: researcher reports the completed v1 manuscript is tagged. The supplied ZIP contains explicit G5 approval and version 1.0 dated 2026-12-15; no Git metadata/tag name is supplied. Preserve the actual tag. No manuscript changes were made by the workflow package. The old scientific workflow remains closed.

| Task | State |
|---|---|
| ED01 | Complete — second-pass architecture, evidence migration and citation edits present in supplied snapshot |
| ED02 | Complete — applied manuscript, source mappings, glossary, bibliography, F13/F14 and generator ownership confirmed in the ED03a snapshot |
| ED03 | Complete — both bounded passes and the mathematical-core integration review; applied ED03b material confirmed in the ED04a snapshot |
| ED03a | Complete — application of manuscript, Appendix A.1–A.4, glossary and handoff confirmed in the ED03b snapshot |
| ED03b | Complete — applied §§4.4–4.5, Chapter 5, Appendix A.5–A.6 and completion handoff confirmed in the ED04a snapshot |
| ED04 | Complete — applied ED04b material and publication architecture confirmed in the ED05 snapshot |
| ED04a | Complete — applied Chapters 6–7 edits and STATUS handoff confirmed in the ED04b snapshot |
| ED04b | Complete — applied Chapters 8–10, populated Appendix B, Appendix D decision and relocated numerical tables confirmed in the ED05 snapshot |
| ED05 | Targeted evidence strengthening, integration edits and four closure-review corrections confirmed in the EG1 snapshot; recorded evidence and result-home reconciliation completed; separate uninterrupted whole-book reader and reviewer traversals remain outstanding unless explicitly resolved by the researcher |
| EG1 | Partial independent gate review conducted; retained computational evidence and figure regeneration verified; minor editorial corrections proposed; final preservation and reader-review verification incomplete; recommendation REVISE; explicit researcher approval required |

## Baseline invariants

Ten chapters plus glossary and references; thirteen reviewed publications recorded in the inherited evidence ledger; twelve existing figures; finite string recognition and opaque validity-oracle controls; exact verification R-T08-V01 and E01/E02 run R-T10-01 (69,632 stochastic records; 26 prespecified comparisons and four exact recognition controls). Preserve source, model, figure and run identifiers and all material scientific conclusions and limitations. Actual source PDFs and Git metadata not supplied. Original pre-run verification log is empty and later verification exists; retain this documented provenance limitation and the runtime-dependent storage caveats. No experiment was executed and no source publication was independently reinspected for this plan.

## Adopted editorial decisions

- Retain the ten main chapters and a self-contained reading path; use published Appendix A for extended math, B for computational methods/reproducibility, C for critical scientific evidence, and D only if detailed application assessments benefit from separation. Keep a single bibliography and glossary after the appendices. Four optional part labels are navigation only. ED01 determines exact file/anchor ordering; later tasks populate the assigned appendices.
- Preserve all scientifically valuable material in the published book, not only in Git or internal workflow. Keep the untouched v1 evidence ledger as an internal audit copy as well. Retain, enrich, condense or relocate as appropriate; delete only administrative, obsolete or redundant material without losing unique scientific value.
- Main text retains central mathematics, assumptions, results, counterexamples, implications and material caveats. Appendix C is thematic, reader-facing and traceable to the main text and bibliography; scientific provenance remains, administrative history does not.
- Keep five tasks and EG1. The final gate includes explicit preservation, accessibility and relocation checks. No manuscript or model changes have been made by this revised package.

## Pending decisions and checks

- Preserve the actual v1 tag. The tag name and branch name have not been supplied and are not inferred.
- ED01 second-pass architecture and citation edits are present in the ED02 supplied snapshot. The original evidence ledger prefix remains intact. Whole-book preservation remains subject to ED05 and EG1.
- ED02: applied biological orientation, bounded source strengthening and canonical recognition-map grammar confirmed in the ED03a snapshot. The L17 bibliography entry, Appendix C mappings, glossary additions, F13/F14 sources and figure ownership are present. The expanded snapshot inspection identified no consequential inconsistency requiring scientific reopening. The final whole-book preservation audit remains reserved for ED05 and EG1.
- ED03 is divided into two sequential bounded passes to keep the manual editing responses manageable. ED03a covers Chapter 3 and §§4.1–4.3 and establishes Appendix A where useful. ED03b covers §§4.4–4.5 and Chapter 5, extends or establishes Appendix A as necessary, and completes the ED03 integration and mathematical preservation review. Record each pass's dispositions, canonical appendix homes, figure changes and verification independently. ED04 remains pending until both passes are complete.
- ED04: both bounded passes are complete. Applied Chapter 8–10 edits, Appendix B at weight 104, complete primary comparison tables, Appendix D omission and publication navigation were confirmed in the ED05 snapshot. The detailed application assessments and comparative table remain in Chapter 10. No additional Appendix A material is required.
- ED05: named evidence investigation, integration edits, fine-grained reconciliation of recorded original ledger findings and v1 scientific dispositions, figure checks and retained numerical comparison checks completed. The four closure-review manuscript corrections are present in the EG1 snapshot. The separate uninterrupted reader and skeptical reviewer traversals remain outstanding unless the researcher explicitly accepts the completed segmented inspections as an alternative.
- EG1: a partial independent gate assessment was conducted at the researcher's request. No confirmed consequential scientific omission or need for scientific reopening was identified in the inspected material. The actual tagged v1 manuscript is unavailable, and exhaustive independent preservation and paragraph-level reader verification remain incomplete. Complete or explicitly resolve the remaining verification requirements before approval. Preserve completed computational checks and do not repeat them without a relevant change. No second-edition release or tag before explicit approval.

## Result-home inventory

Baseline: frozen v1.0 working copy. Main-text scientific homes remain
unchanged during ED01. Source-specific scientific assessments migrate
from the original Chapter 12 ledger into Appendix C.

Preserve the following results, exact examples, assumptions, comparators,
locators and evidence identifiers through subsequent editorial tasks.

| Original canonical home | Scientific invariant and exact controls | Conditions, evidence and limitations | Figures / runs | Disposition and planned home |
|---|---|---|---|---|
| 1.2–1.5 | Selective clonal elimination; KJ23a/Vβ17a evidence; SJL versus C57BR weak staining 3.2% versus 2.9%, bright staining 2.5% versus 0.1%; incomplete structured self exposure; positive selection, negative selection and regulatory outcomes; recognition distinct from response | L07 Fig. 6 p. 277, Figs. 4–7, Table 2 and Discussion pp. 275–279; L06 manuscript pp. 1–10 and 13–15, Boxes 1–2, Figs. 1 and 3. Population evidence, not individual deletion probabilities or universal tolerance | F01 | Retain and enrich in Ch. 1; source assessments C.1 |
| 2.1–2.3 | X, S, T, S_n, D, A_d, V, V_n, R; sample versus true validity; separate recognition and decision policy; class-conditional evaluation and abstention | Detector/object spaces distinct; known-only information does not identify target performance; compare equal information | F02 | Retain and enrich in Ch. 2 |
| 2.2 | Two-world ambiguity: X={00,01,10,11}; S_A={00,01}; S_B={00,10}; exposure concentrated on 00; object 01 has different true labels; max(a,1-a)>=1/2 | Identical accessible information; deterministic learner fails in one world; finite full-support sampling can also leave ambiguity | Exact analytical control | Retain in Ch. 2 |
| 2.4–2.5 | Matched-state identity; equal complete state and operational rules imply equal downstream behavior; direct one-class learning comparator | Equal detector sets alone insufficient; construction cost excluded; renewal may invoke differing procedures. L14 original report §§2–3, Proposition 4 pp. 12–13, Theorems 7 and 9 pp. 14–15; statistical scope conditional on source assumptions | — | Retain in Ch. 2; C.5.2 |
| 3.1 | Explicit enumeration 95 known versus five target states; Boolean inversion distinct from complement construction; representation size distinct from query and construction cost | L15 §§3–5, Definition 3.1, Table 3, Definition 5.2, Table 7 and Appendix A p. 247 | F03 | Retain in Ch. 3; C.5.1 |
| 3.2 | Exhaustive observed/absent r-chunk recognition equivalence; crossover closure and closed-language characterization | L02 §IV-D p. 365, Theorems 4.2–4.3; exact proof; modeled region need not equal true S | Exact controls R-T08-V01 and R-T10-01 | Retain in Ch. 3; extended support A if useful; C.2.1 |
| 3.2 and 7.4 | Running example: length 3, width 2, S=S_n={000,011,101}; P1={00,01,10}, P2={00,01,11}; absent chunks (1,11),(2,10); supports {110,111},{010,110}; union {010,110,111}; holes 001 and 100; counts 6 versus 2 | Complete known class and uniform target encounters give TPR 3/5 and FPR 0; two independent surviving draws give expected TPR 1/2; do not substitute finite sampled coverage for exhaustive coverage | R-T08-V01, R-T10-01 integrated control | Retain canonical example in 3.2 and integrated payoff in 7.4; reuse across chapters |
| 3.3 | Count identity N_P+N_N=t*2^r; iid uniform and arbitrary-marginal expectations; Jensen comparison; uniform crossover at n=6 for r=3 and n=3 for r=2; skewed r=2 example crosses at n=7 | L02 §V-A Eqs. 1–3 pp. 366–367; independent full-object draws; no required independence among windows for the expectation; full-universe exposure has empty target class | F04 analytical; E01 and F11 measured | Retain in Ch. 3; supporting math A if useful |
| 3.4 | Full-length rcb complement identity fails: length 3, width 2, B={000}; 001 and 100 witness the contradiction. Expressiveness counterexample S={000,001}, target 100; no valid full-length matching detector | L02 Theorem 4.1 correction; r-chunk theorem retained; distinguish PC/ND and PD/NC, detector-set versus object-set complement | Exact analytical enumeration | Retain in Ch. 3; C.2.1 |
| 3.5 | Explicit-list count advantage does not establish storage advantage; shared bitmap reproduces exhaustive decisions | L02 §V-A1–2 Eqs. 4–5 excludes additional positive-representation information; §VII-E implementation scope; sparse, indexed and compiled alternatives | E01, R-T10-01 | Retain in Ch. 3 |
| 4.1 | Rejection expectation M/p, variance M(1-p)/p^2; finite-budget binomial completion; partial output; p=0 may arise from inaccessible valid candidates | Fixed education and iid proposals with replacement; repeated accepted entries retained; draw counts not total cost; L05 manuscript §2.1 pp. 2–3 | F05; E02 | Retain in Ch. 4; extended derivations A if useful |
| 4.2 | Dynamic completion recurrence, exact unranking, conditional accepted law and matched completed-repertoire distributions; length 3, width 2, S_n={000,001}; V_n={010,011,110,111}; absent 10 at first window has no valid right completion | L05 manuscript §§2.2–2.3 pp. 3–5; O(n*l+t*2^r+M*l) operation model; integer widths, random-rank and output costs; nonuniform proposal weights must be matched; greedy coverage objective distinct | Exact analytical control | Retain in Ch. 4; C.3.1; extended math A if useful |
| 4.3 | Direct indexed recognition and implicit compilation; exhaustive r-chunk and contiguous recognition contracts; compiled predicate need not reproduce arbitrary sampled repertoire | L10 Theorem 3.1, Theorem 4.1, Lemma 4.2, Corollary 4.4, Theorem 4.6, Corollary 4.7, Figs. 2–7, pp. 536–541; arithmetic and transition access assumptions; Fig. 7 caption correction | — | Retain in Ch. 4; C.3.2 |
| 4.4 | Opaque verified-first-success search; randomized enumeration versus independent rejection; N=6, k=2, b=3 gives success 4/5 versus 19/27; expected unbounded first-success costs 7/3 versus 3 | Hidden validity subset; no informative structure; verified success requires successful oracle query; certified exhaustion distinct from failed budget termination; distinct-candidate access and workspace costs | R-T08-V01 exact opaque controls | Retain in Ch. 4 and 8.4 |
| 5.1 | Maximum sound coverage T*; structural, proposal, finite-repertoire and deployment holes; correlated world S={00,11}, width 1 versus 2; conditional miss denominator | L05 manuscript §2.4 and Eq. 3 normalization qualification; uniform target conditional bounds; exact full-string one-target counterexample; unrestricted access required for attainable boundary | F06; R-T08-V01; R-T10-01 exact controls | Retain in Ch. 5; C.3.1; A if useful |
| 5.2 | Conditional per-object recognition q(x), recognition probability 1-(1-q(x))^M; expected class-conditional rates; incomplete exposure S={00,11}, S_n={00}: expected TPR 1-2^(-M), FPR 1/2 for M>=1 | Fixed sample, independent surviving draws, binary any-match policy, uniform within-class encounters for exact example; additional expectation required for random education | R-T08-V01 | Retain in Ch. 5 |
| 5.2 | Candidate survival (1-a_d)^n; expected surviving proposal mass; increasing education can increase conditional recognition probability; example S={00,01}, education 00 then 01 raises q(10) from 1/2 to 1 | iid exposure; education law distinct from encounter law; candidate survival events need not be independent; full-support convergence does not remove structural/proposal holes | Exact analytical controls | Retain in Ch. 5 |
| 5.2 allocation | Exact 20-entry example, target probabilities 0.9 and 0.1; allocations 10:10, 18:2, 15:5 give expected tests 2, 2, 1.6 | L08 pp. 5950–5954, Eqs. 1–3, Table 1, Figs. 1–5; supplied target encounter law, exact tolerance, independent operational queries; not a biological optimality claim or measured result; direct indexing comparator | Analytical only | Retain in Ch. 5; C.7.1 |
| 5.3–5.4 | Replication and calibration limits; fixed-classifier known-only validation; 100 independent known encounters with zero alarms gives approximately 2.95% upper 95% bound; shared recognition generalization identity | Known encounter distribution and independent validation required; target performance unidentified. L01 §§2.2–2.5 Figs. 3–7, Appendix A.3–A.5 and §4; ranking distinct from binary decisions; optimized education needs additional access. L04 Table 2 Biomedical comparison 88.05% versus 40.51% with zero reported false alarms, evaluation leakage and target-based calibration qualifications | Source-reported evidence and independent derivations | Retain in Ch. 5; C.4.1, C.5.3 |
| 6.1 | Maximum sound local OR region and closure condition; union partition distinct from conjunction of constraints; two-site S={00} example: raw/status two messages, alert-only 0,1,1,2, expectation 4*pi/3 | Complete local allowed sets; shared encounter schedule and reliable deadline delivery; silence not automatically clearance; L03 §§3.1.1–3.1.6 pp. 23–28; L16 §1 pp. 14:1–14:4 safe zones as sufficient conditions | F07 | Retain in Ch. 6; C.6 |
| 6.1 robustness | Fixed available OR predicates; adding sites cannot reduce alerts; guaranteed retained witness under f removals iff w(x)>f | Unchanged other observations and predicates, independently removable sites; no malicious-report or general failure guarantee; false alerts may also grow | Exact analytical result | Retain in Ch. 6 |
| 6.2 | Lifecycle resource components, decision losses, matched accounting horizon; stationary scalar crossover N*=(F_c-F_d)/(v_d-v_c); illustrative costs 500+2N and 5000+0.5N cross at N=3000 and cost 6500 | Equal decisions and chosen cost assumptions; not measured costs or universal superiority; strong direct/compiled comparators | F08 analytical illustration | Retain in Ch. 6; supporting detail A if useful |
| 6.3 | Conservative education using existing recognition region cannot extend sound coverage; local repair from S={00} to S'={00,10}; renewal fractions u/(u+tau), tau/(u+tau), cost rate J/(u+tau) | L03 §5.1.2 p. 73, §§5.1.1–5.1.5 pp. 72–78; L11 §§3.3–3.7, PDF pp. 6–11, Fig. 4; correct update information required; no overlap/spare slot in renewal example; unavailable time not automatically miss probability | Analytical controls | Retain in Ch. 6; C.6.1, C.8.1 |
| 7.1–7.5 | Distinct representation, construction and deployment decisions; viable/efficient/preferable criteria; Pareto comparison and undetermined outcomes; integrated six-versus-two example has p=1/4, expected eight draws for two survivors, probability 1/2 of retaining both identities, expected TPR 1/2 | Matched requirements and information; uniform independent proposals with replacement; favorable diagnostics not sufficient or universally necessary | F09; R-T08-V01 exact integrated control | Retain in Ch. 7 |
| 8.1–8.5 | Finite string and opaque-oracle model contracts; binary lengths 1–8; explicit observed and absent indexes, shared byte table, finite repertoire and conditional sampling; exact evaluations and operation counters | Environment/evaluator ground truth separate from educator; no target-label tuning; reachable bytes not exclusive or peak memory; heterogeneous operation counters not summed | F10; R-T08-V01: 10 tests, 804 education-subset/width configurations, all objects evaluated | Retain main contracts in Ch. 8; extended methods B |
| 9.2 | E01: 14 configurations, 4096 repetitions each, 57344 records; length four; width-three uniform n=1,5,6,12; width-two uniform and skewed n=2,3,6,7,12; weights 1 and 9^h; all 14 prediction checks passed | Full-universe exposure has no targets; count crossover analytical; skewed n=7 interval includes equal counts; equivalent shared byte table smallest recorded mean reachable size in all 14 configurations | F11; R-T10-01 | Retain principal findings in Ch. 9; full tables and methods B as appropriate |
| 9.3 | E02: length three, width two, M=4, budget 16; fixed education samples with p=3/4,1/4,1/8; 4096 repetitions each, 12288 rejection trials; 12 primary comparisons; three constructive outputs; exact M=2,b=3,p=1/4 control gives completion 5/32, expected draws 47/16 | Include incomplete outputs; matched completed-repertoire distributions only; proposal budget not shared total-resource budget; different sample lengths affect matching costs; preserve all primary metrics and counters | F12; R-T10-01 | Retain principal findings in Ch. 9; full methods and outcomes B |
| 9.4–9.5 | Four exact recognition controls: correlated width 1, correlated width 2, incomplete exposure, integrated example; probe totals 8,4,6,14; 26 primary comparisons passed; 69632 stochastic records; exact predictions; simultaneous Hoeffding half-width with K=26, alpha=0.05, R=4096, normalized width about 0.02912 | Fixed seeds and stopping rules; largest discrepancy/width about 0.602; CPython 3.15.2 macOS x86-64 original runtime; missing pre-run log; successful later verification; seven reachable-byte differences under Python 3.13.5; random streams not replayed; rejected identities absent | R-T08-V01; R-T10-01; config, metadata, raw archive, summary and verification logs | Retain findings and material caveats in Ch. 9; complete reproducibility B |
| 10.2–10.3 | Documented ARTIS/LISYS architecture; 49-bit TCP representation; symbolic matching alternatives; recorded normal traffic over 50 days/50 computers, approximately 1.5 million observations and 3900 represented strings; 50 simulated nodes, 100 detectors each, r=12; reported 30 repetitions, immature fraction 0.23 +/- 0.01 and 1.76 +/- 0.20 false positives/day, 90% intervals; all seven recorded incidents detected; at least 44% constituent nonself strings recognized | L03 printed pp. 30–31,45–50, §§5.1.1–5.1.5 and §7.3; L11 §4.2 PDF pp. 15–19, Tables 2–4, Fig. 8; offline empirical-frequency simulation, limited incidents, no matched lifecycle comparator, not independent replication or prospective deployment | Source-reported evidence, not reproduced | Retain principal application evidence in Ch. 10; C.6.1, C.8.1; detailed assessment D only if useful |
| 10.2 renewal and memory | Separate 1000-string synthetic challenge; initial recognition 25%, repeated challenge after 20 simulated days 75%; memory allocation up to 10%, thresholds reduced from 10 to 1 | L11 §4.3 PDF p. 20; memory, activation and turnover jointly affect outcomes; does not isolate negative education; direct caching and hybrid comparators | Source-reported evidence | Retain in Ch. 10 and C.8.1 |
| 10.4–10.5 | Five conditional future candidates: aptamer counter-selection, configurable physical computing, software invariant discovery, robotic/embedded fault detection, chemical sensor arrays; comparative assessment and five final conclusions | Conjectures, not validated deployments; strongest alternatives retained; no new empirical preference established | — | Retain in Ch. 10; D conditional |
| 11 | Canonical terminology and notation | Preserve distinctions and context-specific meanings, especially N, detector/object spaces and raw recognition/decision | — | Retain glossary |

### Evidence-ledger disposition inventory

| Original location / ID | Disposition | Published canonical home | Preservation requirement |
|---|---|---|---|
| Ledger introduction | Condense and remove administrative narration | Appendix C introduction; bibliography | Preserve inspection scope, edition distinctions and evidence-type qualifications |
| L01 | Relocate | C.4.1 | All sequence findings, score distinctions, education-access qualifications and graph-threshold discrepancy |
| L02 | Relocate | C.2.1 | All theorem findings, full-length corrections, reduced-count and expected-closure limitations |
| L03 | Relocate | C.6.1 | Architecture, application locators, robustness scope, inequality caution and renewal limits |
| L04 | Relocate | C.5.3 | Direct comparison, evaluation and target-calibration qualifications, manuscript authorship caveat |
| L05 | Relocate | C.3.1 | Construction and coverage findings, complete normalization derivation, exact counterexample and implementation limitations |
| L06 | Relocate | C.1.2 | Selection mechanisms, antigen presentation, central tolerance gaps and manuscript pagination |
| L07 | Relocate | C.1.1 | Experimental observations, controls, population-measurement limitations |
| L08 | Relocate | C.7.1 | Allocation results, cross-reactivity, population dynamics, zero-population consequence and supplementary limitations |
| L10 | Relocate | C.3.2 | Algorithms, theorem locators, complexity and arithmetic assumptions, Fig. 7 correction |
| L11 | Relocate | C.8.1 | Architecture, reported numerical findings, manuscript edition distinction and nonreplication qualification |
| L14 | Relocate | C.5.2 | Original report edition, fitting bounds, statistical scope and direct comparator |
| L15 | Relocate | C.5.1 | Language succinctness, query/transform distinctions and exponential separation |
| L16 | Relocate | C.6.2 | Convex sufficient condition and limits of communication claims |
| Bibliographic metadata | Consolidate | 12-references.md | Single alphabetical bibliography and inspected-edition notes |
| Original complete ledger | Preserve internally | workflow/edition2/EVIDENCE.md | Original 43327-byte prefix unchanged; not a substitute for published Appendix C |
| Ch. 10 unreviewed reading leads | Remove from publication; preserve internally | Second-edition evidence record | Not claim-supporting evidence; five candidate assessments remain published |
| Chs. 8–10 administrative narration | Remove or condense | Main-text replacements | All scientific methods, provenance, results and boundaries remain |
| Landing page completion narrative | Replace | content/docs/_index.md | Reader-facing problem, reading route and scientific scope |

The ED01 second-pass audit identified incomplete substantive migration in the applied first-pass Appendix C. The reconciliation edit set restores the missing source-specific findings, locators, corrections, derivations, critiques and limitations to the thirteen existing thematic sections. Main-text canonical results and exact examples remain in place.

No mathematical, computational or empirical result is intentionally deleted by the second-pass edits. No scientific model or experiment is changed. Confirm the applied edits against the next authoritative snapshot and retain this inventory for the subsequent preservation checks in ED05 and EG1.

## Evidence gaps

| ID | Claim or explanation needing support | Existing source / reading lead | What decision would reading change? | Status |
|---|---|---|---|---|
| EGAP-02 | Documented physical molecular counter-selection without prior identification of binding targets, including the limits of the analogy to negative education | Existing aptamer application reading lead; newly admitted L18 | Determines whether §10.4 can move beyond a wholly hypothetical mechanism while retaining conditional engineering conclusions | Resolved within the inspected article text and caption scope. Published assessment in §C.8.2 and bounded interpretation in §10.4; figure panels, raw data and comparative construction economics not independently verified. |

No new scientific claim or broad literature survey is authorized.

Inherited unresolved source-specific issues remain documented in
Appendix C and EVIDENCE.md. They do not require reopening unless an
editorial explanation depends on resolving them.

## Editorial explanation and visual gaps

| Chapters | Need | Owning task |
|---|---|---|
| 1 | Biological orientation before detailed experimental evidence; distinguish selection from immune response | ED02 |
| 2 | Recognition map, object and detector spaces, hidden class boundary, two-world example and matched state | ED02 |
| 3 | Window membership, running example, closure, full-length counterexamples, list versus bitmap | ED03 |
| 4 | Candidate-space screening, conditional synthesis, overlapping-window completions, compilation and opaque access | ED03 |
| 5 | Four coverage-hole types, conditional recognition, incomplete exposure, allocation and calibration | ED03 |
| 6 | Local witnesses, silence and clearance, failure assumptions, lifecycle accounting and renewal | ED04 |
| 7 | Integrated exact example as a comparative engineering payoff | ED04 |
| 8–9 | Lead with questions and findings; distinguish exact verification, analytical predictions and measured results; move full reproducibility detail to B where useful | ED04 |
| 10 | Transfer by independently justified properties; distinguish reported system results from conditional future applications | ED04 |
| All | Final explanatory coherence, redundancy, citation accuracy, preservation and visual consistency | ED05 |

Use the exact recurring example and visual grammar established in
edition2 STYLE. Do not replace the distinct finite counterexamples
with a single universal illustration.

## Figure inventory (ED02 to populate)

Preserve F01–F12 and their generator ownership.

F01–F10 are owned by `models/generate_seed_figures.py`.
F11–F12 are owned by `models/generate_result_figures.py`.

F04 is an analytical count prediction. F08 is an illustrative analytical
cost comparison. F11 and F12 contain measured R-T10-01 results and
corresponding predictions. The remaining figures are conceptual or exact
illustrations according to their individual captions.

All twelve supplied SVGs parsed successfully as XML during ED01.
No generator was executed. No visual legibility, grayscale or print-scale
verification is claimed for this pass.

No new figure identifier is allocated. ED02 establishes the recurring
visual grammar and determines which existing figures require revisions
or additional explanatory panels.

## Task handoff template

Record date, task ID/state, concise findings, specific applied/proposed edits, scientific invariants checked, source/figure checks actually performed, remaining hard blockers vs optional improvements, and next eligible task. A request for the next ordinary task implies prior ordinary edits applied; formal EG1 approval is explicit. Use Git for detailed change history. Never auto-advance or claim an approval not given.

## ED01 first-pass handoff — 2026-12-16

State: in progress. Manual edits proposed; not independently confirmed
as applied.

Findings: the supplied v1 manuscript has a coherent ten-chapter scientific
foundation. Preserve its main chapter ordering and results. The original
reference ledger contains scientifically valuable critiques, derivations
and source qualifications that require published preservation.

Proposed edits establish the canonical scientific inventory, verbatim
ledger-copy procedure, thematic Appendix C, alphabetical bibliography,
appendix ordering, reader-facing landing page, evidence crosswalk and
targeted administrative cleanup.

Appendix A will use weight 102; Appendix B weight 104; Appendix C weight
106; conditional Appendix D weight 108. Existing glossary and bibliography
weights remain 110 and 120. No empty appendix files are authorized.

Verification performed:
- Supplied ZIP extracted and active manuscript/workflow structure inspected.
- Original reference ledger length and SHA-256 recorded.
- All twelve SVGs parsed as XML.
- R-T10-01 compressed archive contains 69632 records.
- The three recorded execution source hashes match supplied files.
- Source metadata checked against available bibliographic and institutional
  records, with the L04 authorship-record discrepancy retained.

Verification not performed:
- No fresh substantive inspection of original source editions.
- No execution of stochastic experiments, model tests or figure generators.
- No independent reproduction of inherited scientific findings.
- No complete final citation-conversion or post-edit migration audit.

Known limitations remain: source PDFs and Git metadata absent; original
pre-run verification log empty; original runtime memory measurements
not independently reproduced.

Remaining ED01 work: apply the context-sensitive author-year conversion
throughout Chapters 1–10; reconcile all manuscript/report/source-appendix
locators; verify Appendix C against every original ledger section in
the applied working copy; confirm no project-history narration remains
and no source-specific scientific qualification has been lost.

Recommendation: continue ED01 with one bounded reconciliation pass.
ED02 remains pending. Do not reopen the v1 scientific workflow.

Next eligible work: ED01 second pass only.

## ED01 second-pass handoff — 2026-12-16

State: complete upon application of the supplied second-pass manual edits. ED02 is the next eligible task and has not started.

### Findings

The applied first-pass snapshot retained ten main chapters, the glossary, one alphabetical bibliography, all thirteen thematic Appendix C source sections and the planned publication ordering. The original evidence ledger prefix matches its recorded integrity hash.

The consequential deficiency was incomplete substantive migration into Appendix C. The existing source sections contained inspection descriptions but omitted important scientific findings, qualifications, exact locators, corrections and methodological critiques.

The second-pass edit set restores all thirteen source assessments to their published canonical homes. It explicitly preserves the L01 graph-threshold discrepancy, L02 full-length corrections and PD/PC proof-notation caution, L03 inequality inconsistency, L05 conditional-coverage normalization derivation and counterexample, L08 zero-population consequence, and L10 caption inconsistency.

Main-text citation replacements cover the 100 L-ID occurrences across 92 lines found in the supplied snapshot. The replacement references retain exact source locators, correct grammatical attribution and inspected-edition distinctions. References to other publications' appendices explicitly identify their source.

The thirteen-source bibliography and evidence crosswalk remain unchanged in their substantive mappings. The evidence record contains an additional source-by-source preservation reconciliation.

### Publication architecture

Chapters 1–10 remain the main narrative. Appendix A is reserved for extended mathematics at weight 102; Appendix B for computational methods and reproducibility at weight 104; Appendix C contains the published scientific evidence and critical literature review at weight 106; Appendix D remains conditional at weight 108. The glossary and bibliography retain weights 110 and 120. No empty appendix files are introduced.

The landing page contains the reader contract and reading route. Short chapter-opening questions establish the purpose of each chapter without rewriting its scientific treatment. The stale first-edition declaration is removed from the working manuscript; the actual v1 tag is preserved and the new edition declaration awaits explicit EG1 approval.

### Verification performed

- Checked ZIP archive integrity and active manuscript/workflow file readability.
- Calculated the SHA-256 of the original 43,327-byte evidence ledger prefix and confirmed its exact match to the recorded original hash.
- Audited all thirteen original source assessments against their proposed published scientific homes.
- Checked bibliography entries and internal citation mappings against the inherited ledger and recorded metadata checks.
- Inventoried remaining main-text L-ID occurrences and source-appendix references; supplied context-sensitive manual replacements.
- Swept published content for administrative narration and ambiguous source/book cross-references.
- Parsed all twelve existing SVGs as XML.
- Counted 69,632 records in the compressed R-T10-01 trial archive.
- Verified the recorded execution source hashes for model.py, test_model.py and run_experiments.py against the supplied source files.

### Verification boundaries

The second-pass edits are manual instructions, not changes made directly to the researcher's working copy. A zero-L-ID and final migration check on the actual applied text remains part of the next snapshot inspection.

The original source publications and Git metadata were not supplied. The audit therefore relies on recorded source inspections and the preserved ledger hash. No fresh substantive source inspection, independent verification of every external link, stochastic execution, model test execution, original-runtime replay or figure-generator execution was conducted.

The empty original pre-run verification log, runtime-dependent storage measurements and all previously documented scientific and reproducibility limitations remain unchanged.

### Remaining editorial work

The ED02 biological orientation and visual grammar, ED03 mathematical explanation and Appendix A, ED04 engineering explanation and Appendix B, conditional Appendix D, ED05 integration and bounded source strengthening, and EG1 final preservation review remain outstanding.

No new scientific uncertainty requiring reopening of the frozen v1 investigation was identified.

Recommendation: complete ED01 by applying the second-pass edits, then continue to ED02 in a separate task. Do not reopen the v1 scientific workflow or begin ED02 automatically.

## ED02 handoff — 2026-12-16

### Findings

Chapter 1 previously introduced experimental thymic-selection evidence before establishing sufficient biological context for a nonspecialist technical reader. Chapter 2 established the correct formal definitions but lacked the recurring visual realization required by the second-edition reader contract.

The proposed edits establish a biological orientation covering adaptive immunity, receptor generation, positive and negative selection, antigen presentation, incomplete self exposure, regulatory differentiation and context-dependent peripheral responses. The Kappler population measurements and limitations remain in the main narrative. Appendix C retains the substantive biological assessments and gains a bounded background review.

Chapter 2 develops the recognition map using the canonical three-bit, width-two, position-specific chunk example. It distinguishes learner information from evaluator truth, object space from detector space, sample tolerance from true tolerance, individual detector supports from their repertoire union, and raw recognition from final decisions.

The original two-world result, matched-state identity and direct one-class comparator are preserved. No underlying scientific conclusion, model or experimental protocol is changed.

### Published dispositions

| Material | Disposition | Canonical published home |
|---|---|---|
| Biological intuition and engineering motivation | Retained and enriched | §§1.1–1.2 |
| Kappler evidence and measurements | Retained with contextual orientation | §1.2, C.1.1 |
| Klein biological mechanisms and qualifications | Retained and enriched | §1.2, C.1.2 |
| Receptor diversity and later immune regulation | Bounded background expansion | §1.2, C.1.3 |
| Biological-to-computational mapping | Retained and clarified | §1.2 |
| Three design questions and comparative standards | Unchanged | §§1.3–1.4 |
| Biological conclusion and transition | Retained and enriched | §1.5 |
| Recognition notation and formal definitions | Retained and explained | §2.1 |
| Exact three-bit running example | Reused with explicit learner/evaluator distinction | §§2.1, 3.2, 7.4 |
| Two-world ambiguity | Original result retained; explanation added | §2.2 |
| Comparison axes, decision policy and evaluation | Retained and enriched | §2.3 |
| Matched-state identity | Original identity retained; software example added | §2.4 |
| Direct one-class comparator | Retained with reading cues | §2.5, C.5.2 |
| Terminology and symbols | Existing definitions preserved; recognition-map and biological terminology added | Glossary |
| New biological review | Added with inspected-edition note | Bibliography, C.1.3 |

No substantive scientific material is removed or relocated outside the published book in ED02.

### Evidence record

L06 Klein et al. (2014) and L07 Kappler et al. (1987) receive targeted reinspection records. The original source locators, measured population percentages, experimental qualifications and inherited inspection records remain intact.

L17 Chi, Pepper and Thomas (2024) is added for the named background gaps of receptor generation and context-dependent activation, memory and regulation. The admitted evidence is limited to relevant inspected manuscript sections. Full typeset and cited-primary-source inspections were not performed.

The bibliography contains fourteen cited publications after application. The original thirteen-source baseline and evidence ledger remain preserved. The ED02 claim-to-source mappings are recorded in EVIDENCE.md.

### Figure inventory

| ID | Canonical source | Published home | Type | Ownership |
|---|---|---|---|---|
| F01 | static/figures/F01-education.svg | §1.2 | Conceptual computational education | Existing ownership unchanged |
| F02 | static/figures/F02-axes.svg | §2.3 | Conceptual comparison axes | Existing ownership unchanged |
| F13 | static/figures/F13-thymic-selection.svg | §1.2 | Biological schematic based on L06 and L17 | Hand-authored SVG |
| F14 | static/figures/F14-recognition-map.svg | §2.1 | Exact finite recognition map | Hand-authored SVG |

F03–F12 remain unchanged. Fourteen figures exist after application. F13 and F14 are not generated by the existing Python generators; their editable SVG files are canonical. The Makefile documents this distinction.

The new recognition map retains the 720-unit visual grammar, fixed object indexing, observed known solid squares, unseen known hollow squares, target diamonds, dashed support-membership tags, rejection crosses and separately labeled detector space. Question marks denote unknown class membership in the learner's view, not a third true class. Dark slate rejection crosses are used for contrast and remain distinguished by shape.

### Exact example verification

All eight objects and eight position-specific candidates were enumerated deterministically. For S_n={000,011,101}, the only sample-valid detectors are a=(1,11) and b=(2,10), with supports {110,111} and {010,110}. Their raw recognition union is {010,110,111}.

Complete exposure: S=S_n, both candidates truly valid, structural holes 001 and 100, uniform-target coverage 3/5, uniform-known coverage zero.

Incomplete-exposure illustration: S=S_n∪{010}, identical sample and sample-valid set, only a truly valid, unchanged raw recognition union, uniform-target coverage 2/4 and uniform-known coverage 1/4.

The incomplete-exposure variant is not substituted for the original complete-exposure control. The original observed/absent pattern counts, uniform proposal survival probability and finite-repertoire payoff remain in §§3.2 and 7.4.

### Verification performed

- Checked the supplied ZIP integrity and active manuscript/workflow file readability.
- Confirmed the original evidence ledger prefix integrity hash.
- Checked the applied ED01 author-year citation conversion for remaining published L-ID references.
- Reinspected the bounded biological source material and independently confirmed the four Kappler Fig. 6 percentages.
- Verified L17 bibliographic metadata.
- Enumerated the exact F14 object and detector memberships and class-conditional recognition counts.
- Parsed all twelve existing SVGs as XML.
- Created and parsed both proposed new SVGs, rendered them at approximately 145 mm width in color and grayscale, and inspected their geometry, labels and legibility.
- Reviewed generator ownership and retained the existing figure-generation commands.

### Verification boundaries

The supplied changes are manual edit instructions, not modifications applied to the researcher's working copy.

All active Markdown sources were opened and checked for readability, but some combined inspection outputs were truncated. Detailed substantive review concentrated on Chapters 1–2 and their relevant dependencies. The remaining line-by-line snapshot reading must be confirmed before advancing; no whole-book preservation audit is claimed for ED02.

The original source PDFs and Git metadata remain absent. New source inspection is bounded as recorded in EVIDENCE.md. The existing empty original pre-run verification log and runtime-dependent storage caveats remain unchanged.

No model test suite, stochastic experiment, original-runtime replay, figure generator or Hugo check was executed. No scientific result, run artifact, code version or experimental provenance record was changed.

### Remaining work and recommendation

Apply the ED02 manual edits and confirm the remaining snapshot inspection, new bibliography entry, Appendix C mappings and installed SVG sources. No additional biological source investigation or scientific reopening is presently justified.

The next planned task is ED03, covering Chapters 3–5 and Appendix A. It must use the established F14 visual grammar and retain the original exact controls, derivations, strong alternatives and material limitations. Do not start ED03 until the ED02 application and remaining inspection have been confirmed.

Recommendation: continue the editorial workflow after the ED02 completion check. Preserve the actual v1 tag and retain explicit researcher approval as the release requirement for EG1.

## ED03 workflow subdivision — 2026-12-16

ED03 is divided into two sequential bounded editorial passes at the researcher's request because the complete mathematical-core edit set is too large for a reliable single response.

ED03a owns Chapter 3 and §§4.1–4.3: representation, detector languages, screening, constructive generation and compilation.

ED03b owns §§4.4–4.5 and Chapter 5: opaque validity access, construction-route selection, coverage, exposure, allocation, calibration and generalization.

Both passes contribute to the same published Appendix A and use the visual grammar established by ED02. ED03b includes the bounded preservation and integration review of the complete ED03 scope.

No scientific result, task completion criterion, chapter numbering, experimental protocol or release requirement is changed. Neither pass is recorded as complete by this workflow subdivision.

The ED03a handoff below supersedes this initial eligibility marker. ED03b is the next eligible task after application of the ED03a manual edits.

## ED03a handoff — 2026-12-16

### State and scope

ED03a is complete upon application of the supplied manual edits. ED03 remains incomplete.

This pass develops Chapter 3 and §§4.1–4.3 of Chapter 4, establishes a populated Appendix A, extends the glossary and updates the landing-page description of the mathematical appendix. Sections 4.4–4.5 and Chapters 5–10 remain unchanged.

The authoritative supplied snapshot contains the applied ED02 biological and recognition-map changes, F13 and F14, the corresponding figure-ownership documentation, the expanded glossary, the L17 bibliography entry and the Appendix C and EVIDENCE.md mappings. The original evidence ledger prefix remains intact.

The active manuscript and edition2 workflow sources were reopened, with expanded inspection of previously incompletely reviewed material. No consequential inconsistency requiring reopening of the v1 scientific workflow was identified. This inspection is not the final independent whole-book preservation audit.

### Findings

The complete-list representation argument is retained and developed through the distinction between object enumeration, permitted representation languages, independent position-specific chunks and coupled full-length detectors.

The canonical eight-object example now connects observed patterns, sample-valid detectors, crossover closure, structural holes, representation count, shared bitmap lookup, proposal survival and finite construction budgets. Its original complete-exposure assumption and exact recognition outcomes remain unchanged. The incomplete-exposure variant is explicitly distinguished.

Both full-length counterexamples remain in §3.4. The distinction between failure of detector-set complement duality and failure of full-length negative disjunctive expressive power is explained explicitly.

Screening is developed as filtering in detector space. Candidate count, surviving proposal mass, expected draws, finite-budget completion, incomplete output and actual computational resources remain distinct.

The constructive algorithm is explained through compatible window transitions, reusable suffix subproblems, backward completion counts and lexicographic rank decoding.

The distinction between constructing a detector repertoire, optimizing coverage and compiling exhaustive recognition is retained. The full-length counterexample is reused to explain why absent patterns must be distinguished from patterns occurring in valid complete detectors.

No underlying scientific conclusion, experimental protocol, model family or comparative claim is changed.

### Published dispositions

| Material | Disposition | Canonical published home |
|---|---|---|
| Explicit enumeration and logical complementation | Retained and enriched | §3.1, F03 |
| Representation-language succinctness and transformation distinctions | Retained and explained | §3.1, C.5.1 |
| Position-specific detector definitions and observed/absent identity | Retained and enriched | §3.2 |
| Crossover-closure characterization and proof | Retained in main text | §3.2 |
| Canonical three-bit example and structural holes | Retained and enriched | §§2.1, 3.2, F14 |
| Complete-list count crossover | Retained and enriched | §3.3 |
| Uniform independent exposure and exact crossover | Retained and explained | §3.3, F04 |
| Uniform sampling without replacement | Relocated with supporting derivation | A.1; explicit reference from §3.3 |
| Nonuniform exposure and Jensen comparison | Core result retained; supporting convexity detail added | §3.3, A.2 |
| Full-length detector coupling | Retained and explained | §3.4 |
| L02 detector-complement counterexample | Retained in full | §3.4, C.2.1 |
| L02 stronger language-expressiveness counterexample | Retained in full | §3.4, C.2.1 |
| Shared bitmap and stronger indexed comparators | Retained; exact bitmap example added | §3.5 |
| Reduced-count assumptions and exclusions | Retained | §3.5, C.2.1 |
| Independent rejection expectation and variance | Retained and explained | §4.1 |
| Finite construction budgets and incomplete outputs | Retained and enriched using existing E02 exact control | §§4.1, 9.3 |
| Proposal counts versus actual construction costs | Retained and enriched | §4.1 |
| Full-length completion-count recurrence | Retained in main text | §4.2 |
| Exact completion-count example | Retained; compatible-window explanation added | §4.2 |
| Completion-rank sampling | Main algorithm retained and explained; supporting decoding procedure added | §4.2, A.3 |
| Construction complexity and arithmetic assumptions | Retained and enriched | §4.2 |
| Matched conditional survivor sampling | Core identity retained; supporting waiting-time argument added | §4.2, A.4 |
| Coverage-oriented construction | Retained and explained | §4.2, C.3.1 |
| Direct and implicit exhaustive recognition | Retained and enriched | §4.3, F05 |
| Extendable patterns and full-length compilation | Retained; exact pattern comparison added | §4.3 |
| Compilation complexity and distinct output contracts | Retained in full | §4.3, C.3.2 |
| Terminology and notation | Existing definitions preserved; relevant construction terms added | Glossary |

No substantive scientific material is removed from the published book. The exact without-replacement expression moves from §3.3 to A.1. All other existing central equations, proofs, counterexamples, complexity bounds, source locators, empirical qualifications and comparison contracts remain in their original published homes.

Appendix C remains the canonical location for source-specific inspections, corrections, methodological critiques and evidence limitations. Appendix A supplies supporting mathematical analysis without duplicating those source assessments.

### Mathematical appendix

File: content/docs/appendix-a-mathematical-foundations.md, weight 102.

| Stable section | Content |
|---|---|
| A.1 | Exact pattern absence under sampling without replacement |
| A.2 | Why uniform window marginals minimize expected absence |
| A.3 | Decoding a valid detector from its completion rank |
| A.4 | Accepted identities and waiting times in independent rejection |

All four sections are populated and cross-referenced from the main chapters. ED03b may extend Appendix A with supporting material for opaque search, coverage, allocation and calibration. Preserve the existing A.1–A.4 identifiers.

Appendix B remains planned at weight 104. Appendix C retains weight 106. Appendix D remains conditional at weight 108. No empty appendix placeholders are introduced.

### Figure inventory and ownership

| ID | Published home | Canonical ownership | Disposition |
|---|---|---|---|
| F03 | §3.1 | models/generate_seed_figures.py | SVG unchanged; alt text and caption clarified |
| F04 | §3.3 | models/generate_seed_figures.py | SVG unchanged; explanatory reading cues added |
| F05 | §4.3 | models/generate_seed_figures.py | SVG unchanged; output-contract interpretation added |
| F14 | §2.1 and cross-references from Chapters 3–4 | static/figures/F14-recognition-map.svg | Hand-authored SVG unchanged; canonical grammar reused |

Fourteen figures remain. No new SVG or generator ownership transfer is required.

The existing completion-count table and added compatible-window table provide the exact constructive explanation without requiring another figure.

### Verification performed

- Extracted the authoritative ZIP and checked its archive integrity and active file readability.
- Confirmed applied ED02 manuscript changes, source mappings, glossary, bibliography, F13/F14 sources and figure ownership.
- Confirmed that the original 43,327-byte EVIDENCE.md prefix retains SHA-256 34355c40dfb5ec13c73cb2d8e5040acea15681d3e2437c2afafb5a35db73a957.
- Confirmed that the three experimental source hashes match the R-T10-01 execution metadata.
- Checked active published Markdown for remaining internal L-ID citations; none were found.
- Deterministically enumerated the canonical three-bit chunk example and the distinct full-length detector counterexample, including observed and absent patterns, valid detectors, completion counts and recognition unions.
- Confirmed the canonical example has exactly one valid full-length detector, 110, whose support equals the union of the two sample-valid independent chunks.
- Verified the uniform crossover values, skewed-exposure expectations, exact finite-budget completion probability 5/32 and stopped draw expectation 47/16.
- Checked the completion-count recurrence and rank-decoding explanation against direct enumeration for all 804 binary education-subset and matching-width configurations at lengths one through three, comprising 1,340 valid ranks.
- Checked the without-replacement absence formula for 40 finite length, width and sample-size combinations.
- Parsed all fourteen existing SVGs as XML.
- Rendered and inspected F03, F04, F05 and F14 in color and grayscale at approximately 145 mm width.
- Executed generate_seed_figures.py in an isolated temporary directory and confirmed byte-for-byte agreement for F03, F04 and F05.

The deterministic explanatory checks passed. They do not constitute additional stochastic evidence, a new reference model family or a new experimental run.

### Verification boundaries and remaining uncertainty

Original source PDFs and Git metadata remain absent from the supplied snapshot. Existing source-specific claims rely on the recorded inspections in EVIDENCE.md and Appendix C. No fresh primary-source inspection or bibliographic addition was required for this bounded mathematical explanation.

The original source-specific qualifications, including L02 reduced-count limitations, L05 approximation and normalization cautions, and L10 complexity assumptions and caption inconsistency, remain unchanged. No additional named source gap was identified within ED03a.

The original empty R-T10-01 pre-run verification log and runtime-dependent reachable-storage limitations remain unchanged.

The supplied manual edits have not been applied to the researcher's working copy. Temporary deterministic checks verified the explanatory mathematics and existing figure sources, not the final assembled post-edit manuscript.

No reference-model test suite, stochastic experiment, original random-stream replay, measured-figure regeneration or Hugo check was executed. Existing scientific code, experiment artifacts and provenance records are unchanged.

The expanded snapshot inspection is not a substitute for the formal preservation and integration review. Any remaining whole-book consistency questions are to be handled in the assigned editorial integration and gate tasks.

### Remaining work and recommendation

Apply the ED03a manual edits. Supply a fresh authoritative ZIP for ED03b.

ED03b must develop §§4.4–4.5 and Chapter 5, extend Appendix A where useful, and complete the bounded mathematical preservation and integration review of Chapters 3–5. Preserve the original opaque search control, correlated-bit example, coverage and allocation results, calibration boundaries, source critiques and exact comparator contracts.

ED03 is not complete until both passes and their integration requirements are satisfied.

Next eligible task: ED03b, in a separate chat.

Recommendation: continue the second-edition editorial workflow. No scientific reopening, new experiment, ED04 work or EG1 approval is justified at this point.

---

## ED03b handoff and ED03 completion review — 2026-12-16

### Scope and disposition

ED03b develops §§4.4–4.5 and Chapter 5, extends the existing mathematical appendix, and completes the bounded integration and preservation review of Chapters 3–5.

The authoritative ED03b ZIP contains the applied ED03a manuscript material, populated Appendix A.1–A.4, glossary additions, existing figures and STATUS handoff. The canonical ED02 recognition map, three-bit example and distinct mathematical counterexamples remain compatible.

No consequential mathematical inconsistency requiring revision of Chapter 3 or §§4.1–4.3 was identified. Those sections remain unchanged.

ED03b is complete upon application of the supplied manual edits. Subject to that application, both bounded passes and the ED03 integration requirements are satisfied.

### Editorial findings

The opaque validity-oracle model is explained as black-box candidate testing in detector space. Exchangeability, distinct testing, finite-budget success, unbounded first-success expectation, certified exhaustion and query-cost limitations remain explicit.

The exact opaque control retains $N=6$, $k=2$, $b=3$, success probabilities $4/5$ and $19/27$, and expected unbounded query counts $7/3$ and $3$. The candidate-pool table makes the conditional success probabilities visible without implying object-space geometry. The algorithm's lack of access to the valid count is made consistent with §8.4.

Chapter 5 returns to the recognition map to separate structural, proposal, finite-repertoire and deployment holes. Maximum sound coverage, exact coverage bounds, support overlap, conditional denominators and the correlated-bit counterexample remain in the main chapter.

Conditional match probability is explained using the established F14 supports. The complete-exposure example is unchanged. Its separately labeled incomplete-exposure variant adds unseen known object 010 while keeping the sample, detector language and proposal law fixed. With two independent surviving draws and uniform within-class encounters, the variant has expected TPR 7/16 and FPR 3/16.

The exact correlated-bit incomplete-exposure control, exposure-dependent candidate survival, conditional-probability counterexample and structural limits are preserved. Diminishing expected coverage improvements are derived directly from the existing independent-survivor miss identity.

The existing 20-entry allocation example retains the exact derivative calculation and allocations 10:10, 18:2 and 15:5 with expected tests 2, 2 and 1.6. The general square-root result is explained in A.6 under explicit assumptions.

Replication and calibration explanations distinguish per-object probabilities from population averages, false-alarm evidence from target-performance evidence, and statistical confidence from proof of true tolerance.

The sequence-learning, education-design and geometric-recognition evidence remains qualified. The final comparison separates representation, education, proposal and construction, allocation and deployment, and decision-policy effects.

No scientific conclusion, model family, experimental protocol or measured result is changed.

### Published dispositions

| Material | Disposition | Canonical published home |
|---|---|---|
| Opaque validity access and exchangeability | Retained and enriched | §4.4, A.5 |
| Finite-budget and expected first-success results | Retained in main chapter; supporting proof added | §4.4, A.5 |
| Exact opaque candidate-pool control | Retained and explained | §4.4, §8.4 |
| Screening, synthesis, coverage and compilation objectives | Retained and clarified | §§4.3–4.5, F05 |
| Maximum sound detection region and attainability | Retained and explained | §5.1 |
| Structural, proposal, finite-repertoire and deployment holes | Retained and explained using canonical example | §5.1, F14 |
| Correlated-bit counterexample | Retained; caption and interpretation enriched | §5.1, F06 |
| Exact conditional coverage bounds | Retained and explained | §5.1, C.3.1 |
| Conditional per-object and class recognition | Retained and enriched | §5.2, F14 |
| Canonical incomplete-exposure variant | Exact analytical illustration added | §§2.1, 5.2, F14 |
| Original incomplete-exposure correlated-bit control | Retained in full | §5.2 |
| Exposure, survival and changing conditional match probabilities | Retained and explained | §5.2 |
| Recognition-resource allocation | Retained and enriched; supporting derivation added | §5.2, A.6, C.7.1 |
| Replication and calibration limits | Retained and explained | §5.3 |
| Target-performance non-identifiability | Retained and explained | §§2.2, 5.3 |
| Generalization through shared support | Retained and explained | §5.4 |
| Sequence recognition and education design | Retained with original qualifications | §5.4, C.4.1 |
| Direct geometric recognition and calibration | Retained with original benchmarks and qualifications | §5.4, C.5.3 |
| Attribution of recognition improvements | Retained and synthesized | §5.4 |
| Integrated engineering example | Unchanged | §7.4 |

No unique scientifically valuable material is deleted or relocated out of the published manuscript during ED03b. Existing derivations remain in their established homes; the added Appendix A sections provide supporting mathematical explanations.

### Mathematical appendix

File: content/docs/appendix-a-mathematical-foundations.md, weight 102.

| Stable section | Content |
|---|---|
| A.1 | Exact pattern absence under sampling without replacement |
| A.2 | Why uniform window marginals minimize expected absence |
| A.3 | Decoding a valid detector from its completion rank |
| A.4 | Accepted identities and waiting times in independent rejection |
| A.5 | First-success search under opaque validity access |
| A.6 | Square-root allocation under independent random querying |

A.1–A.4 are unchanged from ED03a. A.5 supplies the conditional-exchangeability, average-case, worst-case and expected-query arguments for §4.4. A.6 independently derives the general continuous non-cross-reactive allocation rule supporting §5.2.

Appendix C remains the canonical source-specific scientific assessment. C.7.1 gains a reference to A.6 and explicitly distinguishes the independent derivation from uninspected source supplements.

Appendix B remains planned at weight 104. Appendix C retains weight 106. Appendix D remains conditional at weight 108.

### Figure inventory and ownership

| ID | Published home | Canonical ownership | ED03b disposition |
|---|---|---|---|
| F05 | §4.3; construction comparison in §4.5 | models/generate_seed_figures.py | SVG unchanged; existing explanation reused |
| F06 | §5.1; related discussion in Chapter 6 | models/generate_seed_figures.py | SVG unchanged; caption, alt text and interpretation enriched |
| F14 | §2.1; recognition examples in Chapters 3–5 | static/figures/F14-recognition-map.svg | Hand-authored SVG unchanged; memberships reused |

Fourteen figures remain. No new SVG, generator modification or ownership transfer is required. The candidate-pool and recognition-probability tables provide the additional explanatory material.

The original measured plots and their generator remain unchanged.

### Verification performed

- Extracted the authoritative ZIP, confirmed its archive integrity and checked all active manuscript and edition2 workflow Markdown files for readability.
- Confirmed the applied ED03a material, Appendix A.1–A.4, canonical examples and relevant glossary entries.
- Confirmed the original 43,327-byte EVIDENCE.md prefix retains SHA-256 34355c40dfb5ec13c73cb2d8e5040acea15681d3e2437c2afafb5a35db73a957.
- Confirmed that all three experimental source hashes match the R-T10-01 execution metadata.
- Enumerated all 720 candidate permutations and 216 three-draw sequences for the exact opaque-search control.
- Verified the opaque-search failure probabilities and expected distinct-query count for all 28 positive-valid-count configurations with candidate counts one through seven.
- Independently verified the full-length completion-count recurrence and exhaustive compilation predicate in 804 finite binary education-subset and matching-width configurations at lengths one through three.
- Confirmed both full-length language counterexamples.
- Enumerated the canonical three-bit chunk supports and independently sampled repertoire outcomes for one, two and three entries in both complete- and incomplete-exposure variants.
- Confirmed the correlated-bit incomplete-exposure expected rates for repertoire sizes one through five, the complete-exposure empty valid language and the conditional-probability increase under additional education.
- Enumerated all 19 positive integer allocations in the 20-entry allocation control; confirmed the unique minimum at 15:5 with expected test count 8/5.
- Checked the zero-false-alarm confidence calculation, giving approximately 2.9513% for 100 independent observations at 95% confidence.
- Parsed all fourteen SVG files as XML.
- Rendered and inspected F05, F06 and F14 in color and grayscale at approximately 145 mm width.
- Executed generate_seed_figures.py in an isolated temporary directory and confirmed byte-for-byte agreement for F03, F04, F05 and F06.
- Checked existing numbered Appendix A and Appendix C references against their published section headings; no unmatched heading reference was found.
- Reviewed the mathematical-core preservation inventory against Chapters 3–5, Appendix A and the relevant scientific assessments and cross-references.

These are deterministic explanatory and source-format checks. No new stochastic experiment, executable model family or novelty investigation is introduced.

### Preservation and remaining uncertainty

The original central mathematical results, proofs, exact controls, comparator contracts and source limitations recorded in the inherited ED03 inventory remain accessible in the main chapters or populated published appendices.

The original source-specific qualifications for L01, L02, L04, L05, L08 and L10 remain documented. In particular, the L01 graph-threshold discrepancy, L04 evaluation and calibration qualifications, and L08 uninspected supplementary details have not been resolved or strengthened.

No additional named primary-source gap was identified that is necessary for the ED03 mathematical argument. Any broader bounded source reconciliation remains within ED05.

Original source PDFs and Git metadata remain absent from the supplied snapshot. The preservation assessment uses the current manuscript, inherited scientific inventory, evidence ledger and ED03a handoff rather than an independently checked-out v1.0 tree.

The original empty pre-run verification log and runtime-dependent storage limitations remain unchanged.

All active manuscript files were directly read from disk for readability. Detailed mathematical and scientific review was bounded to the assigned ED03 material and consequential references. This is not the whole-book ED05 integration review or EG1 preservation gate.

The proposed manual edits have not been applied to the researcher's working copy. Their application and final assembled cross-references must be confirmed from the next authoritative ZIP.

No reference-model test suite, stochastic experiment, original random-stream replay, measured-figure regeneration or Hugo check was executed. Existing scientific code, experiment artifacts and provenance records are unchanged.

### Remaining work and recommendation

Apply the ED03b manual edits. Upon application, ED03a and ED03b jointly complete ED03.

Next eligible task: ED04, in a separate chat with a fresh authoritative ZIP.

ED04 develops the engineering consequences and computational evidence in Chapters 6–10, including populated Appendix B and the decision on conditional Appendix D. The established PLAN and PROMPTS permit bounded ED04a and ED04b passes if required.

Recommendation: continue the second-edition editorial workflow. No scientific reopening or new experiment is justified by ED03. The v1.0 freeze remains intact, and EG1 still requires explicit researcher approval.

---

## ED04a handoff — 2026-12-16

### State and scope

ED04 is being conducted in the two bounded passes authorized by PLAN and PROMPTS.

ED04a covers Chapters 6–7: engineering architecture, local recognition, communication, lifecycle accounting, renewal and the integrated suitability framework.

ED04b covers Chapters 8–10: reference implementation, computational evidence, application transfer, populated Appendix B, the conditional Appendix D decision and the bounded integration and preservation review of the complete ED04 scope.

ED04a is complete upon application of the supplied manual edits. ED04 remains incomplete.

The authoritative ED04a ZIP contains the applied ED03b manuscript material, populated Appendix A.1–A.6 and the ED03 completion handoff. No consequential inconsistency requiring ED03 or v1.0 scientific reopening was identified.

### Findings

Chapter 6 already establishes the necessary architectural mathematics, matched direct alternatives, exact message-accounting example, stationary lifecycle crossover and conditional renewal results.

Chapter 7 already establishes the required suitability diagnostics, comparator obligations, feasibility and preference distinctions, and integrated representation/construction/coverage example.

The ED04a edits improve the explanatory path and practical interpretation without changing those results, assumptions or conclusions.

The recurring complete-exposure three-bit recognition example is extended into a local deployment interpretation. The distinct two-site message-accounting example and correlated-bit counterexample retain their own assumptions.

### Published dispositions

| Original home | Material | ED04a disposition and canonical home |
|---|---|---|
| 6.1 | Maximum sound local OR region and closure condition | Retained and enriched in 6.1 |
| 6.1 | Union partition versus conjunction of necessary constraints | Retained in 6.1 |
| 6.1 | Matched direct and complementary local predicates | Retained; F07 interpretation enriched |
| 6.1 | Exact two-site message counts and prevalence-dependent expectation | Retained; reporting arrangements explained |
| 6.1 | Silence, delivery guarantees, incomplete recognition and abstention | Retained and enriched with interpretation table |
| 6.1 | OR aggregation and robustness under witness-site removal | Retained; connected to the canonical three-bit example |
| 6.1 | Direct geometric monitoring comparator and safe-zone counterexample | Retained; source-specific assessment remains C.6.2 |
| 6.2 | Lifecycle accounting and resource measurements | Retained and enriched in 6.2 |
| 6.2 | Binary and abstaining decision-loss equations | Retained; binary loss interpretation enriched |
| 6.2 | Stationary amortization crossover and hypothetical cost functions | Retained; exact cost walkthrough added alongside F08 |
| 6.3 | Distributed tolerization, confirmation, finite lifetimes and memory | Retained with original source locators |
| 6.3 | No-new-coverage result under conservative renewal | Retained and connected to the recognition-map vocabulary |
| 6.3 | Equivalent direct and complementary repair | Retained unchanged |
| 6.3 | Single-slot renewal accounting | Retained; illustrative numerical explanation added |
| 6.4 | Conditional architectural conclusions | Retained and synthesized into practical takeaways |
| 7.1–7.3 | Three decisions, information constraints, diagnostics, feasibility and preference | Retained and organized as a practical assessment sequence |
| 7.4 | Integrated explicit-list, survival and coverage example | Retained and developed into representation, construction, coverage and deployment walkthrough |
| 7.4 | Diagnostic interactions, exceptions and conditional screening rationale | Retained without stronger conclusions |
| 7.5 | Application assessment record | Retained and enriched with decision consequences |

No scientifically valuable material is deleted or relocated out of the published book.

All central engineering derivations remain in Chapter 6. No Appendix A expansion is necessary for this pass.

Appendix C remains the canonical source-specific evidence companion. Relevant homes are C.6.1, C.6.2 and C.8.1. The original source locators, inspection limitations, source critique and comparator boundaries remain intact.

Appendix B and the decision concerning conditional Appendix D are deferred to ED04b. No empty appendix placeholders are created.

### Figure inventory and ownership

| ID | Published home | Canonical ownership | ED04a disposition |
|---|---|---|---|
| F06 | 5.1; reused in 6.1 | models/generate_seed_figures.py | Existing structural-hole explanation reused |
| F07 | 6.1 | models/generate_seed_figures.py | SVG unchanged; interpretation enriched |
| F08 | 6.2 | models/generate_seed_figures.py | SVG unchanged; exact cost walkthrough added |
| F09 | 7.1 | models/generate_seed_figures.py | SVG unchanged; practical interpretation enriched |
| F14 | 2.1; reused in 3–7 | static/figures/F14-recognition-map.svg | Hand-authored SVG unchanged; local witness and integrated engineering examples reuse its memberships |

Fourteen figures remain. No new SVG, generator modification or figure ownership transfer is necessary.

### Evidence and verification

No additional publication is admitted or independently reinspected. The source-supported engineering and architectural discussion relies on the inherited recorded inspections and published Appendix C assessments.

The explanatory changes use the established mathematical results and explicit finite derivations.

Verification performed:

- Extracted the authoritative ZIP and confirmed archive integrity.
- Read all active manuscript and edition2 workflow Markdown files from disk for readability; detailed editorial inspection was bounded to ED04a and consequential references.
- Confirmed the applied ED03b manuscript and Appendix A additions.
- Confirmed the preserved original EVIDENCE.md prefix hash.
- Confirmed that all three experimental source hashes match the R-T10-01 execution metadata.
- Enumerated the canonical three-bit observed and absent chunk sets, detector supports, structural holes and all four ordered two-entry survivor repertoires.
- Confirmed the probability of obtaining both valid detector identities and the expected finite-repertoire coverage, both equal to one-half under the stated proposal assumptions.
- Enumerated the original two-site message counts, correlated-bit witness absence and equivalent local repair case.
- Verified the existing lifecycle crossover and added cost-table entries using exact arithmetic.
- Parsed all fourteen SVG files as XML.
- Rendered and inspected F07, F08 and F09 in color and grayscale at approximately 145 mm width.
- Executed generate_seed_figures.py in an isolated temporary directory and confirmed byte-for-byte agreement for F07, F08 and F09.

No reference-model test suite, stochastic experiment, original random-stream replay, measured-result regeneration or Hugo check was executed.

### Remaining uncertainty and preservation boundaries

Original source PDFs and Git metadata remain absent from the supplied snapshot. Preservation assessment is against the supplied manuscript, inherited scientific inventory, evidence ledger and edition2 handoff rather than an independently checked-out v1.0 tree.

The empty original pre-run verification log and runtime-dependent storage limitations remain unchanged.

No new comparative architectural performance claim is established. The cost and renewal examples are explicitly illustrative, and the local witness and repertoire results are exact finite derivations.

The proposed manual edits have not been applied to the researcher's working copy. Their application must be confirmed from the next authoritative ZIP.

### Remaining work and recommendation

Apply the ED04a manual edits.

Next eligible task: ED04b, in a separate chat with a fresh authoritative ZIP.

ED04b must develop Chapters 8–10 and populate Appendix B with the complete implementation contracts, scientific methods, configurations, exact controls, counters, all 26 primary comparison outcomes, reproducibility instructions and provenance. Principal findings, assumptions, uncertainty and material limitations must remain in Chapters 8–9.

ED04b must retain the documented ARTIS/LISYS application evidence, strong direct and hybrid alternatives, conditional assessment of the five future application candidates and the decision concerning Appendix D.

ED04b must also perform the bounded integration and preservation review of Chapters 6–10 and their consequential appendix homes. ED05 remains ineligible until both ED04 passes are complete.

Recommendation: continue the second-edition editorial workflow. No scientific reopening, additional experiment or new model family is justified. The v1.0 freeze remains intact and EG1 requires explicit researcher approval.

## ED04b handoff and ED04 completion review — 2026-12-16

### State and scope

The authoritative ED04b ZIP contains the applied ED04a Chapter 6–7 edits and corresponding STATUS handoff. The recurring three-bit example, local-witness explanation, lifecycle walkthrough and practical Chapter 7 assessment sequence are present.

ED04b completes the remaining editorial work on Chapters 8–10, establishes published Appendix B, resolves the conditional Appendix D decision and performs a bounded integration and preservation review of the complete ED04 scope.

ED04 is complete upon application of the supplied ED04b manual edits. No scientific reopening or expansion of the experiment program is authorized or required.

### Findings

Chapter 8 already contains scientifically adequate reference-model and opaque-oracle contracts. The editorial changes introduce these mechanisms through the recurring finite recognition example, explain evaluator access and distinguish implementation equivalence from recognition accuracy.

Chapter 9 retains the central predictions, essential methods, material assumptions, exact recognition controls, principal measured findings and uncertainty limitations. The complete E01 and E02 primary comparison tables and detailed conditional-construction counters relocate to Appendix B.

The revised interpretation of F11 explains normalized absence counts, equal explicit list counts, exposure effects and prediction uncertainty. The revised interpretation of F12 explains completion reliability, partial output and the distinction between valid entries and useful detector diversity.

Chapter 10 retains the documented ARTIS/LISYS architecture and reported findings, source locators, offline-simulation limitations, matched alternatives and conditional application assessments. The editorial changes connect these findings explicitly to the representation, construction and deployment decisions of Chapter 7.

### Published dispositions

| Original home | Material | ED04b disposition and canonical home |
|---|---|---|
| 8.1–8.2 | Finite string model, information boundaries and output contracts | Retained and enriched in Chapter 8; extended implementation interfaces in B.1 |
| 8.2 | Logical counters, representation construction and reachable storage | Retained in Chapter 8; detailed counter definitions in B.2 |
| 8.3 | Exact finite recognition and construction controls | Retained and explained in Chapter 8; detailed verification domains in B.3 |
| 8.4 | Opaque validity-oracle search and termination contracts | Retained and enriched in 8.4; executable contract and exact verification in B.1.5 and B.3.5 |
| 8.5 | Analytical controls outside the executable model | Retained in 8.5; scope summarized in B.8 |
| 9.1 | Evidence-type distinctions | Retained and enriched in 9.1 |
| 9.2 | E01 count identity, expected absence, exposure laws, fixed configurations and limitations | Retained in 9.2; complete configuration and recording details in B.5.1 |
| 9.2 | All fourteen E01 primary comparison rows | Relocated to B.5.2 with original values, uncertainty statistics and explicit outcomes |
| 9.2 | E01 principal reachable-storage comparison and limitations | Retained in 9.2; full configuration mean sizes transcribed from the retained summary in B.5.3 |
| 9.3 | E02 stopped-count and matching-test predictions, fixed configurations and comparison contract | Retained in 9.3; complete configuration and recording details in B.6.1 |
| 9.3 | All twelve E02 primary comparison rows | Relocated to B.6.2 with original values, uncertainty statistics and explicit outcomes |
| 9.3 | E02 completion counts, principal measured outcomes and incomplete-output interpretation | Retained and enriched in 9.3 |
| 9.3 | Conditional-construction counter table | Relocated to B.6.3; principal logical counters summarized in 9.3 |
| Retained E02 summary | Three conditional output identities and descriptive output storage | Published in B.6.3–B.6.4 as retained measurements, not new experimental outcomes |
| 9.4 | Four exact recognition-control results and probe totals | Retained and interpreted in 9.4; detailed case configurations and flagged objects in B.7.1 |
| 9.5 | Seed schedules, metric bounds and extended protocol detail | Relocated to B.4; essential assumptions, simultaneous uncertainty equation and stopping rule remain in 9.5 |
| 9.5 | Run provenance, exact predictions, 69,632 records, 26 outcomes, verification limitations | Retained in 9.5; detailed artifacts, commands, hashes and reproducibility in B.7 |
| 10.1–10.3 | Property-based application transfer, documented network architecture, reported evidence and comparative assessment | Retained and enriched in Chapter 10; source-specific evidence remains C.6 and C.8.1 |
| 10.3 | Smallest decision-changing assessment and matched alternatives | Retained as conditional evidence requirements, not an additional experiment task |
| 10.4 | Five conditional application candidates, discriminating properties, exact invariant mapping and comparison table | Retained and enriched in Chapter 10 |
| 10.5 | Five scientific conclusions and conditional engineering boundaries | Retained; practical interpretation and concluding biological motivation enriched |
| Landing page | Computational reference navigation | Updated to identify the populated Appendix B |

No scientifically valuable material is intentionally removed from publication. All original principal scientific conclusions, assumptions, counterexamples, source locators, controls, comparator obligations and uncertainty qualifications are retained.

### Appendix architecture

Appendix A remains at weight 102 with its existing sections A.1–A.6. No additional mathematical relocation is required for ED04.

Appendix B is established as `content/docs/appendix-b-computational-methods.md`, weight 104, with the following canonical sections:

- B.1 Reference implementation and information boundaries.
- B.2 Resource accounting.
- B.3 Exact implementation verification.
- B.4 Experimental protocol and uncertainty.
- B.5 E01 — Complete explicit representation counts.
- B.6 E02 — Finite-budget screening and construction.
- B.7 Reproducibility and execution provenance.
- B.8 Scope of the computational evidence.

Appendix C remains at weight 106 with the existing thematic source assessments. Its substantive scientific material and source locators are unchanged.

Appendix D is deliberately omitted. The documented application assessment, five conditional future candidates and their comparative table remain in Chapter 10 because their separation would fragment the book's concluding argument without sufficient readability benefit.

The glossary and bibliography retain weights 110 and 120.

### Figure inventory and ownership

| ID | Published home | Canonical ownership | ED04b disposition |
|---|---|---|---|
| F10 | 8.2 | models/generate_seed_figures.py | SVG unchanged; concrete information-flow walkthrough added |
| F11 | 9.2 | models/generate_result_figures.py | SVG unchanged; measured count and uncertainty interpretation enriched |
| F12 | 9.3 | models/generate_result_figures.py | SVG unchanged; measured completion interpretation enriched |
| F14 | 2.1; reused throughout the book | static/figures/F14-recognition-map.svg | SVG unchanged; recurring recognition example reused in Chapter 8 |

All fourteen figures remain. No SVG or generator change is required.

The measured-result generator was executed in an isolated temporary directory using copies of the retained R-T10-01 records. Regenerated F11 and F12 matched the supplied SVG files byte for byte. The run artifacts were not altered.

### Evidence and verification

No additional source publication is admitted or independently reinspected. Application findings rely on the inherited recorded inspections and existing published Appendix C assessments.

Verification performed:

- Extracted the supplied ZIP and confirmed archive integrity.
- Read all supplied active manuscript and edition2 workflow Markdown files from disk for readability; detailed editorial inspection was bounded to ED04b, the applied ED04a material and consequential references.
- Confirmed the applied Chapter 6–7 changes and ED04a STATUS handoff.
- Confirmed that the original 43,327-byte EVIDENCE.md prefix retains SHA-256 34355c40dfb5ec13c73cb2d8e5040acea15681d3e2437c2afafb5a35db73a957.
- Confirmed that all three experimental source hashes match the R-T10-01 execution metadata.
- Read the reference implementation, verification contracts, experiment runner, retained configuration and summary, metadata and relevant verification records.
- Parsed all 69,632 compressed stochastic trial records: 57,344 E01 records and 12,288 E02 records.
- Checked uniqueness of the recorded trial identifiers, repetition ranges and assigned seed schedules.
- Reconstructed all 26 primary measured means and sample standard deviations from the retained records and confirmed agreement with their saved summaries.
- Checked all 26 primary absolute prediction discrepancies against their recorded half-widths; all passed.
- Confirmed the largest discrepancy-to-half-width ratio of approximately 0.60218 for intermediate-survival completion.
- Inspected the three retained constructive outputs and exact recognition-control records.
- Confirmed that the complete primary comparison tables and principal computational findings have published homes in Chapters 8–9 and Appendix B.
- Parsed all fourteen SVG files as XML.
- Regenerated F11 and F12 in isolation and confirmed byte-for-byte agreement.

No new stochastic experiment, reference-model test-suite execution, original random-stream replay, original-runtime reproduction or Hugo check was performed in this pass.

The previously recorded independent verification remains distinguished from the checks performed in ED04b.

### Integration and preservation boundaries

The combined ED04a and ED04b changes preserve the progression from local evidence and lifecycle costs through engineering suitability, executable models, computational evidence and conditional application transfer.

The recurring three-bit recognition example connects Chapters 3–8 and the exact recognition and construction controls in Chapter 9.

The four exact recognition controls remain in the main narrative. All 26 primary numerical outcomes have a canonical published home in Appendix B. Important assumptions, equations, findings, uncertainty and limitations remain visible in Chapters 8–9.

The documented network evidence, reported numerical findings, source locators, stronger comparators and all five conditional future application candidates remain published.

Original source-publication PDFs and Git metadata remain absent from the supplied snapshot. Consequently, the preservation assessment is against the supplied manuscript, inherited scientific inventory, evidence record and edition2 handoff, not an independently checked-out v1.0 tree.

The original pre-run verification log remains empty. Original random streams, individual rejected candidate identities and original runtime storage behavior remain subject to their documented limitations.

The proposed manual edits have not been applied to the researcher's working copy. Confirm application and canonical cross-references from the next authoritative ZIP.

### Remaining work and recommendation

Apply the ED04b manual edits.

Next eligible task: ED05 — Targeted reading and integration, in a separate chat with a fresh authoritative ZIP.

ED05 should confirm the applied Chapter 8–10 edits, populated Appendix B, complete relocated tables, navigation and cross-references. It should use the named evidence gaps and existing scientific record to determine whether bounded source strengthening is justified.

ED05 should also reconcile the full reader experience, terminology, notation, repeated explanations and publication architecture before EG1.

Recommendation: continue the second-edition editorial workflow. ED04 requires no further ordinary pass if the supplied edits are applied correctly. No new experiment, new model family, application investigation or scientific reopening is justified by this review.

The v1.0 freeze remains intact. EG1 and any second-edition freeze require explicit researcher approval.


## ED05 — Targeted evidence strengthening and bounded whole-book integration

### Snapshot and preceding-task confirmation

The supplied ZIP was extracted successfully and its archive integrity was checked. All ten main chapters, the landing page, glossary, bibliography, Appendices A–C and the required edition2 workflow files were present and readable. Applied ED04b material was confirmed. Appendix D remains deliberately omitted.

The actual v1 Git tree and tag metadata and the original inspected source-publication PDFs were not supplied. The v1 freeze and inherited scientific inspection boundaries remain unchanged.

### Evidence investigation and admission

EGAP-01 was already resolved within ED02's admitted scope. No further general immunology reading was justified.

One additional question, EGAP-02, was admitted concerning the existing aptamer counter-selection application candidate. Shangguan et al. (2006) was inspected within a bounded published-text and figure-caption scope and assigned L18. Publisher figure-page retrieval was unsuccessful, so no graphical measurements or independently inspected figure-panel observations are claimed.

Proposed published additions strengthen the molecular recognition discussion in §10.4, establish its canonical scientific assessment in §C.8.2 and add the alphabetical bibliography entry. The L18 claim mapping, exact locators and inspection limitations are recorded in EVIDENCE.md.

The mechanism combines target selection, counter-selection and amplification. It does not establish known-only learning, true tolerance, clinical performance or comparative engineering preference. All five conditional application candidates remain in Chapter 10.

No other publication is admitted. No further literature investigation is justified by the named gaps.

### Editorial dispositions

| Published home | Disposition |
|---|---|
| §2.1 and glossary | Clarify repertoire terminology so construction and deployment remain distinct |
| §3.1 | Add cross-reference to the existing representation-language assessment in §C.5.1 |
| §7.5 | Correct the transition to opaque validity-oracle search; verified validity is not useful recognition |
| §9.3 | Condense adjacent low-survival interpretations without deleting results or assumptions |
| §10.1 | Condense opening transition while preserving the three separate engineering decisions |
| §10.4 | Strengthen molecular recognition using L18; distinguish demonstrated component mechanisms from conditional applications; consolidate repeated concluding qualifications |
| §10.5 | Include the molecular example in the application conclusion without establishing comparative preference |
| §C.8.2 | Add canonical source-specific molecular recognition assessment and limitations |
| Bibliography | Add L18 in alphabetical order with inspected-edition qualification |
| Other main chapters and Appendices A–B | Retain |
| Other Appendix C assessments | Retain |
| F01–F14 and all figure sources | Retain without modification |

No unique mathematical result, empirical finding, exact counterexample, comparator or scientific provenance record is intentionally removed.

### Verification performed

- Checked archive integrity and presence of active published and workflow files.
- Confirmed that the original 43,327-byte evidence ledger prefix remains unchanged, with SHA-256 34355c40dfb5ec13c73cb2d8e5040acea15681d3e2437c2afafb5a35db73a957.
- Confirmed the three retained experiment-source hashes against execution metadata.
- Read the retained compressed trial archive and confirmed 69,632 records.
- Checked the 26 published primary numerical comparison rows against retained summaries at the displayed precision.
- Parsed and rendered all fourteen scientific SVGs; inspected grayscale print-width renderings.
- Regenerated the twelve generator-owned SVGs in an isolated directory and confirmed byte-for-byte agreement.
- Inspected active manuscript structure, terminology, concept-family coverage, source mappings, bibliography, cross-references and result-home dispositions.
- Confirmed the continued presence of the principal scientific result families and thematic source-assessment homes recorded in the preservation inventory.

No new stochastic experiment, reference-model test-suite execution, original random-stream replay, original-runtime reproduction or Hugo check was performed.

The numerical checks compared retained results and published values; they were not a fresh statistical recomputation or independent experimental reproduction.

### Preservation and completion boundary

The broad result-home and ledger-home reconciliation identified no confirmed consequential scientific omission or flaw requiring reopening. The existing mathematical, computational and evidence appendices remain useful and should not be further expanded merely for completeness.

This review did not complete two uninterrupted paragraph-by-paragraph readings of the full book in the reader and skeptical reviewer roles. Fine-grained reconciliation of every original substantive ledger finding against the published source assessments also remains outstanding.

The preservation basis is the supplied manuscript, recorded v1 result-home inventory, original evidence ledger, retained artifacts and edition2 handoff. It is not an independent comparison against a checked-out v1 Git tree.

The original pre-run verification log remains empty and the inherited execution and source-inspection limitations remain in force. L18 figure-panel inspection was unavailable; the admitted findings are limited to inspected text and captions.

The proposed manual edits have not been applied to the researcher's working copy.

### Remaining work and recommendation

Apply the ED05 manual edits.

Next eligible task: one bounded ED05 closure review in a separate chat with a fresh authoritative ZIP.

The closure review should confirm application of these edits, complete the remaining sequential reader/reviewer inspection and reconcile the substantive original ledger and result-home dispositions at the level needed for published preservation. Concentrate on actual omissions, reader comprehension failures, contradictory terminology and consequential inconsistencies. Do not repeat the completed evidence-discovery, SVG regeneration or retained-summary checks unless the new snapshot introduces a relevant change.

No additional source admission, application expansion, model family, experiment or scientific reopening is presently justified.

Recommendation: narrow ED05 to the remaining editorial closure check, then proceed to EG1 if no consequential defect remains. EG1 and any second-edition freeze require explicit researcher approval. Preserve the v1 tag.


## ED05 — Closure review

### Snapshot and preceding-edit confirmation

The supplied ZIP was extracted and its archive integrity checked. The active ten chapters, landing page, glossary, bibliography, populated Appendices A–C, edition2 workflow, original evidence records, fourteen SVG figures and retained computational evidence were present. Appendix D remains deliberately omitted. The preceding ED05 manuscript, bibliography, L18 evidence and STATUS edits were confirmed in the supplied snapshot.

The original publication PDFs and actual tagged v1 Git tree remain unavailable. Preservation was assessed against the supplied manuscript, inherited evidence ledger, recorded v1 scientific inventory, computational records and edition2 handoff.

### Fine-grained scientific preservation

The original thirteen substantive source assessments were reconciled against their published canonical homes. The reconciliation covered individual findings, mathematical derivations, source-specific corrections, experimental controls, methodological assumptions, edition-specific locators and inspection limitations. The L17 and L18 additions were also checked against their published homes and evidence records.

| Evidence | Published canonical home | Preserved scientific content |
|---|---|---|
| L01 | §5.4 and §C.4.1 | Motif findings, score interpretation, education access, evaluation qualifications and graph-threshold discrepancy |
| L02 | Chapter 3 and §C.2.1 | Crossover closure, r-chunk equivalence, full-length counterexamples, count assumptions, reduced-representation limitations and unreproduced predictions |
| L03 | Chapters 6 and 10 and §C.6.1 | Distributed architecture, robustness assumptions, inequality caution, communication scope, confirmation, memory and renewal |
| L04 | §5.4 and §C.5.3 | Geometric recognition comparisons, numerical findings, evaluation overlap, target-informed calibration and comparator qualifications |
| L05 | Chapters 4–5 and §C.3.1 | Rejection and constructive generation, completion counting, greedy coverage scope, normalization derivation, exact counterexample and implementation qualifications |
| L06 | Chapter 1 and §C.1.2 | Thymic selection mechanisms, structured incomplete exposure, regulatory outcomes and biological qualifications |
| L07 | Chapter 1 and §C.1.1 | Population observations, genetic-cross and developmental controls, exact staining comparisons and inference limitations |
| L08 | §5.2, §A.6 and §C.7.1 | Allocation objective, cross-reactivity, loss-dependent optimum, square-root special case, population dynamics and accessibility limitation |
| L10 | §4.3 and §C.3.2 | Compiled recognition, counting and generation, complexity results, arithmetic qualifications, figure-caption correction and open optimality |
| L11 | §§6.3 and 10.2–10.3 and §C.8.1 | ARTIS/LISYS architecture, reported simulation evidence, memory experiment, edition distinctions and nonreplication qualification |
| L14 | §2.5 and §C.5.2 | Direct one-class learning, fitting bounds, conditional statistical guarantees and inspected-report edition |
| L15 | §§3.1 and 3.5 and §C.5.1 | Representation languages, succinctness, query and transformation distinctions and exponential separation |
| L16 | §6.1 and §C.6.2 | Convex safe-zone sufficient condition, synchronized-reference assumptions and communication qualifications |
| L17 | §1.2 and §C.1.3 | Bounded biological orientation and recognition versus response |
| L18 | §10.4 and §C.8.2 | Empirical molecular recognition combining target selection, counter-selection and amplification; cross-binding, heterogeneous target recognition and inspection limits |

The recorded v1 result-home inventory was reconciled against the corresponding current chapters and appendices, including exact recognition worlds, representation identities and counterexamples, construction predictions, coverage boundaries, allocation examples, distributed controls, lifecycle and renewal derivations, computational model contracts, experimental findings, uncertainty, execution provenance and application assessments.

No confirmed consequential scientific omission or substantive scientific finding retained only in internal workflow records was identified in these reconciliations. This finding is bounded to the supplied preservation records and is not an independent comparison against the actual tagged v1 tree.

The complete historical ledger, administrative mappings, uninspected reading leads and raw executable evidence remain internal or accompanying research artifacts. Their substantive scientific conclusions, reproducibility information and material limitations remain published.

### Editorial corrections

| Published home | Disposition |
|---|---|
| §2.3 | Clarify predicted decision notation and introduce false-positive and false-negative rate abbreviations before their equations |
| §3.2 | Explain inverse-image notation immediately after the crossover-closure equation |
| §7.4 | Correct the expected proposal-count symbol to agree with Chapter 4 and the glossary; retain the original numerical result |
| §B.1.3 | Distinguish proposal-budget exhaustion from elapsed-time timeout |
| Other published content | Retain |
| F01–F14, generators, model sources and run records | Retain unchanged |

These are editorial corrections. No assumption, scientific result, source admission, experiment or application conclusion changes.

### Verification and completion boundary

The review inspected the active manuscript through chapter and section segments and performed separate detailed evidence and result-home cross-checks. It did not complete two uninterrupted paragraph-by-paragraph traversals of the full book in the reader and skeptical reviewer roles. The completed segmented review must not be described as satisfying that specific requirement without explicit researcher acceptance.

The previous targeted literature investigation, source-hash verification, numerical comparisons, SVG rendering and regeneration were not repeated. No experiment, model verification suite, random-stream replay, new model family, Hugo check or scientific reopening was performed.

The empty original pre-run verification log, later verification record, runtime-dependent storage qualifications, unavailable original source PDFs and L18 figure-panel inspection limitation remain documented.

The four proposed editorial corrections have not been applied to the researcher's working copy.

### Remaining work and recommendation

Apply the four closure-review corrections. No further literature investigation, scientific expansion, appendix expansion or repeated preservation reconciliation is presently justified.

The only outstanding ED05 requirement is the separate uninterrupted whole-book reader and skeptical reviewer inspection, unless the researcher explicitly accepts the completed segmented inspection as an alternative. No confirmed scientific release blocker has been identified.

Recommendation: narrow the remaining work to that sequential-reading requirement. Do not mark ED05 complete or begin EG1 until the requirement is satisfied or explicitly resolved by the researcher.

Preserve the v1 tag. EG1 and any second-edition freeze require explicit researcher approval.

## EG1 — Partial independent reader and scientific release review

### Snapshot and preceding-task confirmation

The authoritative ZIP was extracted and passed its archive integrity check. The active ten chapters, landing page, glossary, bibliography, populated Appendices A–C, edition2 workflow, inherited and new evidence records, fourteen SVG figures, reference implementation and retained computational evidence are present. Appendix D remains deliberately omitted because the detailed application assessments remain published in Chapter 10.

The four preceding ED05 closure-review manuscript corrections are present. The separate uninterrupted whole-book reader and skeptical reviewer traversals remain outstanding; the EG1 request is not treated as an implicit waiver of that requirement.

The actual tagged v1 manuscript, Git metadata and original source publications are unavailable in the supplied snapshot. Preservation assessment uses the recorded v1 scientific inventory, inherited evidence ledger, current manuscript, model sources and retained experiment artifacts.

### Reader and scientific findings

The inspected manuscript establishes a coherent progression from biological motivation and formal recognition foundations through representation, construction, coverage, architecture, suitability conditions, computational evidence and conditional applications.

The canonical recognition map and finite examples provide a consistent explanatory vocabulary. Biological selection and operational immune response remain distinct. Information access, representation, construction, deployment and decision policy remain separate analytical dimensions.

The inspected scientific material retains the central recognition identities, mathematical derivations, exact counterexamples, construction alternatives, structural and information limitations, lifecycle accounting, source-specific qualifications and conditional conclusions. No confirmed consequential scientific omission or substantive claim requiring scientific reopening was identified in the inspected material.

Appendix C contains substantive published source assessments, including the original full-length language corrections, coverage normalization derivation, methodological cautions, allocation limitations, compilation qualifications and distributed-application evidence. Appendix B contains the detailed executable contracts, verification domains, complete primary comparisons, uncertainty and provenance records. The five conditional application assessments remain published in Chapter 10.

These findings are bounded to the inspected material and recorded preservation baseline. They do not establish an exhaustive independent comparison with the actual v1 manuscript or a complete paragraph-by-paragraph reconciliation of every original source assessment.

### Verification performed

- Archive integrity and presence of the active manuscript, workflows and retained scientific artifacts checked.
- All three source SHA-256 values in the R-T10-01 execution metadata match the supplied model, test suite and experiment runner.
- All 69,632 raw stochastic trial records parsed, comprising 57,344 E01 and 12,288 E02 records.
- Every raw trial identifier and assigned seed checked against the retained configuration schedule.
- All fourteen E01 rational predictions independently reconstructed from weighted window marginals.
- All twelve E02 rational predictions independently reconstructed using finite-state probability propagation.
- All 26 primary measured means, sample standard deviations and standard errors reconstructed and matched to the retained summaries.
- All 45 descriptive storage summary groups reconstructed and matched to the retained summaries.
- All 26 primary comparisons satisfy their prespecified uncertainty tolerances; the largest normalized discrepancy is approximately 0.60218 for intermediate-survival completion probability.
- The four exact recognition controls independently reconstructed, with matching object decisions, error counts and total indexed probes.
- Retained E02 detector entries checked for sample validity; recorded completion states, retained lengths, proposal counts and attainable matching-test costs checked.
- All fourteen SVG sources parsed successfully, with title, description and manuscript references present.
- Both figure generators executed in a temporary project copy; generated figure files agree byte-for-byte with the supplied files.
- All fourteen figures visually inspected at nominal width. F13 and F14 additionally inspected using grayscale previews at approximately 145 mm equivalent display width.
- Author-year citation scan found corresponding bibliography entries. Explicitly numbered appendix references checked against existing section headings.

No stochastic experiment, full model-verification suite, original random-stream replay, new model family, original-source reinspection, Hugo check or scientific reopening was performed.

### Proposed editorial corrections

| Published home | Disposition |
|---|---|
| §6.1 | Clarify that the local-witness limitation concerns individual sound local predicates combined through OR, not arbitrary joint use of the underlying observations |
| §B.7.3 | Distinguish the documented repository execution procedure from the runner arguments independently established by retained metadata |
| §6.1 | Optional deletion of one redundant explanation of redundancy and structural recognition limitations |
| Other published material | Retain pending completion of the remaining gate inspection |
| Models, tests, experiment artifacts, F01–F14 and figure generators | Retain unchanged |

The proposed edits do not change any scientific result, mathematical assumption, experiment contract or application conclusion.

### Gate blockers and residual limitations

The actual tagged v1 manuscript is unavailable. An exhaustive independent preservation comparison against that manuscript cannot be certified from the recorded result-home inventory alone. Supply the tagged snapshot or explicitly accept the documented inventory and inherited evidence ledger as the preservation baseline.

The outstanding ED05 sequential reader and skeptical reviewer requirement remains unresolved. This EG1 pass used segmented manuscript and source-record inspection and does not claim two uninterrupted whole-book readings.

The independent EG1 paragraph-level preservation and reader inspection remains incomplete. The remaining twelve figures have not received a complete grayscale print-scale visual inspection during this pass.

The original pre-run verification log remains empty. The original execution runtime, random-number streams and individual rejected candidate identities remain unavailable for complete reconstruction. The inherited publication-inspection limitations remain in force, including the unavailable L18 rendered figure panels.

These are verification and provenance limitations, not evidence that the retained mathematical or computational results are incorrect.

### Proposed decision and next eligible action

Recommendation: REVISE, withhold final second-edition release approval.

Apply the two substantive wording corrections and, optionally, the redundant-paragraph deletion.

The next eligible action is a bounded EG1 completion review using a fresh authoritative second-edition ZIP and, preferably, the actual tagged v1 manuscript. Resolve the outstanding sequential-reading requirement explicitly. Concentrate on the remaining preservation comparison, reader inspection and incomplete print-scale figure checks rather than repeating the verified computational evidence reconstruction.

No new literature investigation, experimental program, application expansion or scientific reopening is justified by the present findings.

Do not record gate approval, change the edition version or freeze or tag a second edition until the researcher explicitly approves the completed gate. Preserve the v1 tag and original evidence.

## Publication formatting and internal navigation

Implemented a bounded publication-formatting pass on the supplied second-edition snapshot. Established independent chapter-local figure and table numbering, appendix-letter table numbering and G numbering for glossary tables. All 14 figures and 65 tables have descriptive numbered headings, stable anchors and linked callouts. The 115 existing numbered sections retain their heading text and have explicit section anchors; the diagnostic and glossary navigation also have explicit anchors.

Converted internal references to ordinary relative Markdown links, linked the reading routes, and added direct cross-references between main-text results and canonical supporting tables and sections. Existing F01–F14 identifiers, SVG filenames, image alternative text, substantive captions, external publication locators, scientific qualifications and experimental provenance are retained. Section ranges retain links to both endpoints; chapter ranges link to each chapter. Updated the conventions in workflow/edition2/STYLE.md and synchronized EDITION2-PROJECT-INSTRUCTIONS.txt with the separately supplied revised instructions permitting explicit ZIP implementation.

Deterministic source checks: 494 internal Markdown links resolve to existing manuscript files and, when present, explicit anchors; 205 explicit anchors are unique within their respective files. All 65 original Markdown tables compare exactly after removing link markup from their cells; all mathematical expressions, fenced code blocks, image references and alternative text, original heading text, front matter and external URL targets compare unchanged. Author-year parenthetical locators were checked against the original, and remaining unlinked explicit section references were reviewed for external-source scope. All fourteen SVGs are byte-identical and XML-valid. Model source, runs, generators, evidence ledger and unrelated records are unchanged. No stochastic runs, source reinspection, model verification suite or Hugo build were performed.

The original archive contains no Hugo configuration/render hooks or separate primary-source PDFs; rendered link behavior and caption visibility in the table of contents remain unverified, and no original-source claims were reopened. Earlier proposed textual replacements were reconciled to the actual snapshot; substantive explanatory sentences and precise section ranges were retained rather than shortened solely for formatting. Existing auto-generated heading fragments may differ from the new explicit IDs.

Recommendation: continue with the bounded EG1 completion review already identified above, after accepting this formatting pass. This record does not resolve the previously recorded EG1 blockers, authorize a second-edition freeze or release, or reopen v1 science.

## Public entry points and unnumbered introduction

A bounded publication refinement separates the GitHub repository landing page, website homepage, book landing page, and manuscript introduction.

The repository README is simplified to emphasize the online book and provide direct routes to the manuscript, computational documentation, retained experimental results, scientific figures, and editorial records. Detailed verification and reproduction instructions remain in models/README.md.

A new content/_index.md provides the website title page, author and publication information, reading link, repository link, and recommended citation in human-readable and BibTeX formats.

The existing introduction is relocated from content/docs/_index.md to content/docs/00-introduction.md. Its substantive explanatory material, chapter reading guide, appendix descriptions, and scientific posture are retained. A duplicated heading is removed and an explicit link to Chapter 1 is added.

The replacement content/docs/_index.md provides a standalone book synopsis, publication information, and a link to the unnumbered introduction.

The second-edition style guide records the distinct responsibilities of these public entry points and the manuscript introduction.

No numbered chapter, section, table, figure, mathematical result, scientific evidence record, reference model, experimental artifact, or scientific conclusion is changed.

The proposed publication metadata requires researcher confirmation. These editorial refinements do not establish EG1 approval, authorize a second-edition freeze, or reopen the v1 scientific investigation.

Recommendation: accept this bounded publication refinement and retain the previously identified EG1 completion review as the next eligible scientific editorial gate.

An unnumbered copyright page, content/docs/00-copyright.md, precedes the introduction and establishes authorship, copyright, publication information, accompanying material availability, and the educational and exploratory scope of the work. Separate licensing terms for the manuscript and computational materials remain subject to researcher confirmation. No scientific content or chapter numbering is changed.

An unnumbered About the Author page, content/docs/13-about-the-author.md, is added after the bibliography. It describes the author's academic qualifications, doctoral research in artificial immune systems, software engineering experience, technical publications, and educational work. Biographical information is supported by the author's personal website and doctoral research archive. No scientific content or chapter numbering is changed.

## Plain-language synthesis and practical interpretation

A bounded reader-experience refinement adds a plain-language synthesis layer to the existing scientific narrative.

The unnumbered page *What We Know* presents the principal findings, conditional engineering opportunities, and important limitations before the introduction. The introduction establishes a shorter reading path, and the book landing page provides direct access to the preface, summary, and introduction.

All ten numbered chapters retain their original opening questions and gain short previews of their answers and closing sections entitled *What this means in practice*. Three additional grounding passages in Chapters 4 and 5 consolidate related findings at particularly demanding points in the mathematical argument.

The unnumbered closing page *A Final Word on Negative Selection* provides an accessible practical and personal synthesis after Chapter 10 and before Appendix A. It returns to the motivation established in the preface, identifies worthwhile opportunities for investigating negative selection, and encourages informed exploration rather than uncritical adoption or dismissal of the mechanism.

The additions distinguish complementary representation, negative education, and distributed deployment. They emphasize the positive possibilities of empirical construction, representation economy, recognition beyond observed examples, and preparation of local recognition capabilities while preserving information limits, construction and coverage constraints, strong alternatives, and the absence of established application-level comparative superiority.

The publication structure and writing conventions are recorded in the second-edition plan and style guide. No additional editorial task sequence is introduced.

All existing scientific material remains in its original published location. No mathematical result, model assumption, counterexample, experiment contract, source assessment, figure, table, computational artifact, or scientific conclusion is removed or replaced by this refinement.

No new experiment, model family, source investigation, or scientific reopening is required. Acceptance of this refinement does not resolve the outstanding EG1 verification requirements or authorize a second-edition freeze.

Recommendation: accept the reader-experience refinement after checking its integration into the manuscript, then proceed to the previously identified bounded EG1 completion review.

## Standalone publication readiness

A publication-oriented review examined the manuscript's standalone narrative, residual project terminology, companion repository references, external URLs, and portability to printed and electronic book formats.

The manuscript provides a coherent standalone exposition with front matter, ten numbered chapters, a closing synthesis, three substantive appendices, glossary, bibliography, and author biography. No substantial dependence on the original research workflow was identified in the main narrative.

Minor editorial refinements are proposed for application assessment headings, experiment terminology, and source-inspection language. Scientific identifiers, mathematical results, evidence limitations, and computational provenance are to be preserved.

Publication preparation should establish visible bibliographic DOI and source links, edition-specific companion repository references, portable figure paths, unique compiled-document anchors, appropriate figure and table captions, and format-specific typesetting and readability checks.

The historical research and editorial workflows should be archived after explicit release approval. The complete evidence ledger, original status records, scientific artifacts, and verification history must remain available.

The supplied manuscript's 508 internal Markdown links resolve at the source level. No publication-format conversion, new computational experiment, source reinspection, or scientific reopening was performed.

The existing EG1 verification and approval requirements remain unresolved by this review.
