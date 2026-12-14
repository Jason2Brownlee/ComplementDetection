# Exact reference model and verification

Python 3.10+; standard library only. From the repository root:

```sh
cd models
python -m unittest -v test_model.py
```

Run R-T08-V01 used Python 3.13.5; the actual test log and source SHA-256 hashes are in `verification/R-T08-V01.txt`. Ten tests passed. This is implementation verification, not an E01 or E02 experiment. The exact tests have no sampling uncertainty; their acceptance tolerance is zero disagreement in integer counts, decisions and rational probabilities. Fixed-seed smoke tests use seeds 9 and 3; their exact sequences are not experimental findings. Stop after the finite test suite; diagnose any failure before proceeding.

## Interfaces and information boundary

The string model accepts lengths 1–8, widths 1–length, ordered binary samples (including repeats), uniform independent candidate draws and binary any-match decisions. Code window positions are zero-based. `education_draws` and `expected_absent` are environment/evaluator functions: distinct population values and nonnegative integer weights specify the iid exposure law. `evaluate_predicate`, `evaluate` and `structural_holes` alone require the true class for evaluation; pass `education=sample` to the evaluator to report held-out known-class errors. `structural_holes` is a full-information control. Full-class and held-out rates use uniform finite populations; an empty denominator returns `None`. Count and coverage evaluation are separate. No target-label fitting or tuning is provided.

`build_index(sample, length, width, kind)` returns `(representation, counters)` for `observed`, `absent` or `bitmap`. `indexed_decision`, `bitmap_decision` and `scan_decision` return `(target_decision, probes_or_match_tests)`. The first two visit windows in ascending order; the scan uses supplied repertoire order, including repeats. The complete observed and absent indexes and shared bitmap implement the same exhaustive predicate. A finite repertoire can also be indexed with `frozenset(rep)` and `absent_index=True`; this preserves its decisions but changes storage and search order. Charge such conversion separately if used. All decision functions assume validated objects and compatible representation dimensions.

`rejection` and `conditional_sample` both return `(ordered_repertoire, counters)`; this changes the starter conditional-sampler API. Both keep duplicates. Rejection stops at requested count or draw budget, returning partial output and `status='budget'` on incompletion. Conditional sampling constructs the valid list from the same sample in deterministic candidate-ID order, then draws uniform ranks with replacement. Empty validity is reported as `status='no_valid'` for a positive request; a zero request completes without construction. A rejection timeout does not certify emptiness. Conditional-on-completion distribution matching is not matching completion probabilities or all Python object identities.

`opaque_search(n, budget, oracle, rng, replacement=...)` sees only IDs, a deterministic Boolean callback and random ranks, with `1 <= n` and `0 <= budget <= n`. The evaluator supplies the hidden subset and checks the result. Python function boundaries model access; they are not a security sandbox. Search stops at the first verified valid ID or budget exhaustion. The diagnostic set is used for counters and exhaustion certification only, not candidate selection. `found=None` means no verified success; `status='exhausted'` certifies all IDs tested unsuccessfully, otherwise `status='budget'`. No caching, informative features or hidden count access. `opaque_success_probability` returns an exact `Fraction` for the distinct-query prediction.

## Resource accounting

- `window_updates`: one observed-window insertion attempt or bitmap write per education observation and window, including duplicates.
- `language_tests`: one candidate-ID membership test when explicitly constructing the complete absent set or valid list. `observed_workspace_entries`, `index_entries` and `valid_list_entries` describe logical container occupancies, not peak bytes. Bitmap initialization, temporary payload and immutable copy each have separate counters; the reference uses one byte per slot, not a packed bit vector.
- `draws`, `match_tests`, `rank_draws`, `retained_entries`: actual rejection proposals and sample matches up to stop, conditional survivor-rank draws, and output entries. Early rejection is counted in the original sample order. No valid-set preprocessing is done by rejection. Report incomplete outputs separately.
- `indexed_decision` and `bitmap_decision` count actual visited windows; `scan_decision` counts actual detector tests. Equal indexed probe counts do not imply equal hashing, slicing or storage costs. If an ordered explicit list is built from a set, record its construction separately; do not attribute an uncharged sort to a method.
- `reachable_bytes` reports the sum of Python `getsizeof` values reachable from one representation root, counting shared identities once within that root. Includes container overhead and reachable shared objects; not exclusive allocation, portable serialized size, peak memory, or allocator overhead. Report logical entries and payload separately. Separate representation sizes are not necessarily additive. Record auxiliary container sizes separately; do not infer total peak memory from them.
- Opaque counters: actual oracle calls, draws, distinct and repeated IDs, initial pool slots, swap-pop updates and diagnostic set entries. The replacement method needs no candidate pool. Both methods charge every oracle call, including repeats. Diagnostic storage is reported separately from search workspace.

Common input validation, random-number internals, object allocation, hash operations, bit/string conversion, interpreter overhead and measurement instrumentation are not counted as equivalent primitive operations. Do not sum heterogeneous counters or infer runtime or lifecycle superiority. Match the output contract; if comparing actual operational costs, specify common representation conversion, ordering and storage accounting.

## Exact controls

`test_model.py` uses independent integer-mask matching for all 804 subset/width cases at lengths 1–3; tests every object, complete explicit counts, indexed and scan decisions and actual probes. The correlated-bit controls include every ordered repertoire for sizes 1–6. The integrated example checks four ordered two-entry repertoires and all 512 length-three proposal paths, including failure, partial output and conditional-on-completion equality with all four conditional rank paths. Exposure checks use exact weighted enumeration for lengths 2, widths 1–2, n=0–3, with uniform, skewed and zero-mass weights; the crossover checks use the declared laws. Opaque verification enumerates every valid subset and budget for N=1–4, plus N=6, valid IDs (0,1) or empty, budgets 3 and 6. It checks first-success probability, stopped attempt count, winner distribution, query trace and empty/budget distinctions. The full-length counterexample and two-world control are exact checks, not additional model families.

## Future experiments

T09 freezes the bounded E01/E02 configurations, per-repetition seeds, sample counts, prediction tolerances, uncertainty and output schema; G3 must approve them before execution. Keep raw per-trial rows with configuration and seeds. Preserve `config.json`, exact commands, Python version, code commit or file hashes, raw CSV/JSON, and figure provenance for each approved run. No stochastic experiments have been executed in T08. Do not implement L05 dynamic programming, L10 automata, distributed or continuous models, or a separate E03.

`generate_seed_figures.py` regenerates the initial editable SVG diagrams and analytical plots; it uses only the standard library and overwrites seed figures. Update it only when retained figure changes require synchronization.
