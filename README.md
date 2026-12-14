# Complement Detection: Foundations and Model Systems

A working monograph for personal scientific understanding. This is a new synthesis project, not a continuation of the closed novelty-seeking investigation. The objective is a durable account of when complementary recognition and negative detector education work, fail, or offer an advantage, followed by simple computational models and carefully bounded application conjectures.

## Start here

1. Create a new ChatGPT project. Paste the full contents of `PROJECT-INSTRUCTIONS.txt` into its project instructions.
2. Keep this folder as your authoritative local working copy, preferably in Git. Run `make zip` to package the active book, workflow files, models, figures and selected historical records. Upload the resulting ZIP for each new task, together with any source editions or run outputs required by that task. Use the supplied snapshot and `workflow/STATUS.md` as the durable handoff.
3. Start with task T00 in `workflow/PLAN.md`, using the task prompt in `workflow/PROMPTS.md`. The status file identifies the next task. Apply the returned patches manually, review them, commit, and repeat. At each gate use the gate prompt and review the whole book.
4. When ready to use the code, see `models/README.md`. Starter exact checks do not constitute an empirical research program. Do not claim the planned experiments have been run.

## Layout

| Path | Role |
|---|---|
| `content/docs/` | Active book: ten chapters, glossary and references; numbered reading order |
| `static/figures/` | Seed SVG illustrations, with stable IDs and source data described in captions |
| `workflow/` | Work queue, prompts, style guide and current status (not book content) |
| `models/` | Small Python exact reference model, tests, and protocol notes |
| `archive/` | Unmodified copies of the five earlier research documents; historical, not active |
| `PROJECT-INSTRUCTIONS.txt` | Plain text to paste into the new project's instructions |

## Hugo integration

The book uses YAML front matter with title and weight. Merge `content/docs/` and `static/figures/` into your existing Hugo Book site. `content/docs/_index.md` is the section landing page. SVG URLs assume a root-served site (`/figures/...`); adapt via a Hugo image render hook or relative URL handling if hosted under a subpath. The seed uses Markdown and `$...$` / `$$...$$` LaTeX; configure Goldmark passthrough and your theme's KaTeX/MathJax support (see STYLE). No theme, Hugo site configuration, external dependencies, or PDF rendering pipeline is bundled. Test math and images in the chosen theme before editing the whole book.

## What is already established?

The previous investigation reviewed L02, L05 and L10 and conducted a residual analytical feasibility audit. It found substantial prior art for complementary representation, constructive generation and implicit classification, with no justified original construction-specific question surviving. No experiments were executed in that investigation. The new monograph retains those results and distinguishes them from proposed synthesis, new derivations, unreviewed reading leads and experiments yet to be run. No new primary literature has been independently inspected while assembling this seed. The archived ledger is the provenance for the three reviewed sources; verify their precise claims at the corresponding tasks.
