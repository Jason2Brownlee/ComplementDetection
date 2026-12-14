# Complement Detection: Foundations and Model Systems

A working monograph for personal scientific understanding. This is a new synthesis project, not a continuation of the closed novelty-seeking investigation. The objective is a durable account of when complementary recognition and negative detector education work, fail, or offer an advantage, followed by simple computational models and carefully bounded application conjectures.

## Start here

1. Create a new ChatGPT project. Paste the full contents of `PROJECT-INSTRUCTIONS.txt` into its project instructions.
2. Keep this folder as your authoritative local working copy, preferably in Git. Run `make zip` to package the active book, workflow files, models and figures. Upload the resulting ZIP for each new task, together with any source editions or run outputs required by that task. Use the supplied snapshot and `workflow/STATUS.md` as the durable handoff.
3. Undertake only the next eligible task or gate identified in `workflow/STATUS.md`, using the corresponding prompt in `workflow/PROMPTS.md`. Apply the returned manual edits, review them, commit, and prepare the next snapshot. Formal gates require explicit researcher approval.
4. See `models/README.md` for exact implementation verification, experiment protocols and execution instructions. Distinguish verification records, analytical predictions and formally executed experiments.

## Layout

| Path | Role |
|---|---|
| `content/docs/` | Active book: ten chapters, glossary and references; numbered reading order |
| `static/figures/` | Seed SVG illustrations, with stable IDs and source data described in captions |
| `workflow/` | Work queue, prompts, style guide and current status (not book content) |
| `models/` | Small Python exact reference model, tests, and protocol notes |
| `PROJECT-INSTRUCTIONS.txt` | Plain text to paste into the new project's instructions |

## Hugo integration

The book uses YAML front matter with title and weight. Merge `content/docs/` and `static/figures/` into your existing Hugo Book site. `content/docs/_index.md` is the section landing page. SVG URLs assume a root-served site (`/figures/...`); adapt via a Hugo image render hook or relative URL handling if hosted under a subpath. The seed uses Markdown and `$...$` / `$$...$$` LaTeX; configure Goldmark passthrough and your theme's KaTeX/MathJax support (see STYLE). No theme, Hugo site configuration, external dependencies, or PDF rendering pipeline is bundled.

## What is already established?

The earlier novelty investigation is closed. The monograph retains its relevant findings within a broader scientific synthesis of biological abstraction, representation, construction, learning and architecture.

The conceptual foundation, its evidence ledger, exact model checks and bounded experiment protocols form the active reference. Current completion status, gate decisions and unresolved checks are recorded in `workflow/STATUS.md`.

No new claim of originality or universal comparative superiority is a project requirement.
