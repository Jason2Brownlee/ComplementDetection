# Exact reference model and future runs

Python 3.10+; standard library only for the model and tests. From this directory:

```sh
python -m unittest -v test_model.py
```

`model.py` provides exact observed/absent r-chunk sets, direct and complementary decisions, budgeted rejection, conditional sampling, evaluation and structural-hole checks. It also contains the analytical opaque-query success probability. No L05 dynamic program, L10 automaton, opaque simulation or distributed simulator is implemented. Use small lengths: enumeration grows exponentially. Code positions are zero-based; math positions are one-based. Evaluation alone receives ground truth. The starter is intentionally unoptimized; do not infer runtime superiority from this reference implementation.

The test suite exhaustively checks all binary training subsets for lengths 1–3, all matching widths, and all test objects. It also checks structural holes, an unseen-normal false alert, sampling contract, finite budget, and the opaque-query formula against exact subsets. These are implementation checks, not stochastic empirical confirmations of the literature.

`generate_seed_figures.py` regenerates the initial editable SVG diagrams and analytical plots. It uses only the standard library; rerunning it overwrites the seed figures, so do not run it over manually revised SVGs unless you intend to replace them. Update the generator for retained plot changes.

For T08/T09 create only necessary code/configuration files. Retain a run directory per approved experiment with `config.json`, exact commands, environment and code commit, raw output (CSV/JSON), plot generator, and a compact result manifest. Record seeds and independent repeats, not just a global random seed. Do not create empty folders or placeholder results. No experiment results are bundled.

## Seed assembly verification

The six unit tests were executed successfully during seed assembly on Python 3.13.5. All passed, including exhaustive subset checks. This is a preliminary implementation check only; E01–E03 have not been run. Repeat at T08 and inspect before freezing the model.
