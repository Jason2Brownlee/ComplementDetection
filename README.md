# Complement Detection: Foundations and Model Systems

A working monograph for personal scientific understanding. This is a new synthesis project, not a continuation of the closed novelty-seeking investigation. The objective is a durable account of when complementary recognition and negative detector education work, fail, or offer an advantage, followed by simple computational models and carefully bounded application conjectures.

## Using this reference

The monograph is a bounded scientific synthesis. Its release version, approval state, residual limitations and reopening criteria are recorded in `workflow/STATUS.md`.

Read the chapters in their numbered order under `content/docs/`. Chapter 7 provides the comparative suitability framework, Chapters 8–9 establish the retained computational controls, and Chapter 10 applies the framework to a documented recognition system.

Use `make verify` to repeat deterministic implementation checks. Use `make figures` to regenerate the scientific figures from the retained analytical definitions and experimental summaries. See `models/README.md` for verification procedures, information boundaries and provenance.

Preserve the original experiment artifacts. Do not repeat the stochastic experiments without an explicitly approved reopening decision.

For maintenance or an optional future application assessment, retain the authoritative working copy in Git and use `make zip` to prepare a project snapshot. Follow the manual edit contract in `PROJECT-INSTRUCTIONS.txt` and the task and gate procedures in `workflow/`.

No continuing research program is required after release approval.

## Layout

| Path | Role |
|---|---|
| `content/docs/` | Active book: ten chapters, glossary and references; numbered reading order |
| `static/figures/` | Scientific SVG figures, with stable IDs, documented generators and provenance |
| `workflow/` | Work queue, prompts, style guide and current status (not book content) |
| `models/` | Small Python exact reference model, tests, and protocol notes |
| `PROJECT-INSTRUCTIONS.txt` | Plain text to paste into the new project's instructions |

## Hugo integration

The book uses YAML front matter with title and weight. Merge `content/docs/` and `static/figures/` into your existing Hugo Book site. `content/docs/_index.md` is the section landing page. SVG URLs assume a root-served site (`/figures/...`); adapt via a Hugo image render hook or relative URL handling if hosted under a subpath. The seed uses Markdown and `$...$` / `$$...$$` LaTeX; configure Goldmark passthrough and your theme's KaTeX/MathJax support (see STYLE). No theme, Hugo site configuration, external dependencies, or PDF rendering pipeline is bundled.

## What is already established?

The earlier novelty investigation is closed. The monograph retains its relevant findings within a broader scientific synthesis of biological abstraction, representation, construction, learning and architecture.

The conceptual foundation, its evidence ledger, exact model checks and bounded experiment protocols form the active reference. Current completion status, gate decisions and unresolved checks are recorded in `workflow/STATUS.md`.

No new claim of originality or universal comparative superiority is a project requirement.
