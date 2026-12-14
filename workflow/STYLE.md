# Editorial, mathematical, and visual style

## Voice and chapter structure

US English; technically educated reader, not necessarily a specialist. Start with a question or intuition, give a precise definition and a concrete example, develop the mathematics, interpret the result, state limits and compare alternatives. Write coherent paragraphs. Prefer one substantive point per paragraph. Avoid repeated motivation, broad claims about evolution, and textbook digressions. A concept has one canonical home. Use chapter/section numbers for cross-references (e.g., §4.2), L-identifiers for sources, F-identifiers for figures, E-identifiers for protocols, and R-identifiers for executed runs. Do not renumber stable IDs unless a gate reconciles all references. End draft chapters with only actionable open questions; remove resolved tasks from book prose and put remaining scientific limitations in the narrative.

## Evidence language

Use ordinary prose with an explicit cue: “L02 establishes … under …”; “It follows that …” with a derivation; “In this illustrative example …”; “We conjecture …”; “Run R… measured …”. Cite exact primary-source sections, pages, theorem, equation or figure. The reference ledger records the edition and coverage. Do not write “research shows” without an identifiable source. Distinguish authors' reported experiments from our reproductions. A candidate source is not a citation supporting a claim. If evidence is absent, narrow or mark the claim open. No artificial math or pictures for every sentence; every important technical concept should have a worked explanation and a purposeful diagram, formula or example as appropriate.

## Mathematics

- Markdown inline `$...$`, display `$$` on separate lines; use standard LaTeX. Use `\Pr`, `\mathbb E`, `\operatorname{Var}`, `\mathbf{1}`, `\subseteq`, and `\setminus`. Avoid custom macros unless defined centrally and supported in Hugo/PDF. Define symbols before use; glossary is canonical. Use 1-based mathematical window indices and document 0-based Python indices. Use `\ell` for string length (not letter l).
- Give assumptions and units with every model. Prefer exact expressions before approximations. Specify whether samples contain duplicates, randomness is conditional, or costs are expectations. Number only equations that need cross-references; use a stable textual ID if the renderer lacks equation tagging. Keep long display formulas narrow for print.
- Distinguish identity, theorem with source locator, derivation, conjecture, and empirical result. Illustrative numeric examples must state chosen assumptions. Exact finite controls belong beside the result; stochastic results belong in Ch. 9.

## SVG visual system

All figures use editable SVG, white background for predictable screen/print contrast, a 720-unit canonical width, and variable height (typically 240–380). Use `viewBox`, responsive dimensions and generous 24–32-unit margins. For print, check legibility at about 145 mm page width; a 16–18 unit label is a useful starting point. Use Arial, Helvetica, sans-serif; no remote fonts or font files. Titles and captions are Markdown, not embedded long prose in images. Use clear labels, arrows, simple geometric shapes, no gradients, shadows, 3D effects, unnecessary decoration or tiny type.

| Role | Color | Non-color encoding |
|---|---|---|
| Text / axes | `#182532` | Dark labels |
| Known class / direct recognition | `#52677A` | Filled square or solid line |
| Target / target alert | `#B75A1B` | Diamond, hatch or explicit label |
| Selected detector / construction | `#087F83` | Rounded rectangle or dashed line |
| Rejected / unavailable / neutral | `#9CA8B3` | Cross, dotted outline or label |
| Background / grid | `#FFFFFF`, `#E4E9ED` | Light guides |

Use 2-unit primary strokes, 1-unit guides, rounded corners only for processes, consistent arrowheads. Direct and complementary comparison lines differ in both color and dash; label them. Do not rely solely on red/green or hue. Maintain readable contrast; use dark text on light fills. A figure depicting the same concept should use the same symbols everywhere. Include `<title>` and `<desc>` in each SVG, and meaningful Markdown alt text. Caption specifies whether conceptual, exact example, analytical prediction or measured result; for plots give parameters, units, uncertainty and data/run provenance. Figures must not imply a probability, efficiency, or biological fact absent from the model. Prefer simple vector diagrams, state diagrams, geometry and analytical plots.

Store stable names `static/figures/Fxx-short-name.svg`; use `![meaningful alt](/figures/Fxx-short-name.svg)` and an italic Markdown caption immediately below. For measured plots retain data and generator under models/ or the run folder. Verify SVG XML, visible labels, margins, grayscale and print scaling; render in the actual theme. Do not use images of equations; use LaTeX. The seed diagrams are editable and illustrative; update the whole SVG when a conceptual change requires it.

## Hugo and eventual PDF

Use YAML front matter `title` and `weight`, standard Markdown headings, no raw theme-specific shortcodes in the core prose. The root-relative static image paths assume root deployment; a theme render hook can transform them to the deployed base path. Enable math passthrough in Hugo and load the theme's KaTeX/MathJax support. Example configuration fragment (merge into your existing config; not a complete theme setup):

```toml
[markup.goldmark.extensions.passthrough]
  enable = true
  [markup.goldmark.extensions.passthrough.delimiters]
    inline = [['$', '$']]
    block = [['$$', '$$']]
```

Hugo's passthrough alone does not render mathematics. Test inline and display math, tables, references and SVG printing in the actual site. Keep workflow and archive outside content. A later PDF pipeline can use the same chapter Markdown with a deliberate math/figure conversion and typography check; no PDF layout assumptions are baked into the text.

### Rendering acceptance test

Use existing chapter content as the test fixture; do not add a permanent demonstration chapter.

Inspect the rendered site for:

- Inline mathematics and set notation in §2.1.
- Display equations, fractions, subscripts and logical operators in §§2.1 and 3.2–3.3.
- Tables in §6.2 and the glossary.
- SVG loading, label legibility, alt text and captions for F01, F04 and F06.
- Figure paths under the actual deployment base URL.
- Equation wrapping, figure legibility and table layout in print preview at the intended reading width.

Record the Hugo version, theme, math renderer, deployment configuration and observed failures in STATUS.md.

Attempt this test before G1. If the actual environment is unavailable, record a researcher-approved deferral. Successful rendering verification is required before final release. Validate every retained figure during its assigned scientific review; this initial smoke test does not replace those checks.


