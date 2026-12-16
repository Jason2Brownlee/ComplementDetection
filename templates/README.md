# Publication pipeline

Run all commands from the repository root. The Hugo Markdown and original scientific SVGs remain the authoritative content. No model execution or experiment regeneration is part of these targets.

## Dependencies

- Python 3.10+ and PyMuPDF (for the print-only PDF derivative).
- Pandoc 3.1.11 or later (tested with 3.1.11.1); Inkscape 1.x; a complete TeX Live or MacTeX installation including XeLaTeX, latexmk, Latin Modern fonts, and the packages named in `paperback.tex`.
- Poppler (`pdffonts` for font embedding checks, `pdfinfo` and `pdftoppm` for manual review).
- Optional EPUBCheck, Apple Books and Kindle Previewer for reader validation.

On macOS, one installation route is:

```sh
brew install pandoc poppler
brew install --cask mactex inkscape
python3 -m venv .venv
.venv/bin/python -m pip install pymupdf
```

Make sure `xelatex`, `latexmk`, `pandoc`, and `inkscape` are on PATH. MacTeX commonly uses `/Library/TeX/texbin`. If Inkscape is not on PATH, use `make INKSCAPE=/Applications/Inkscape.app/Contents/MacOS/inkscape ...`. Homebrew packaging may change. EPUBCheck can be installed separately from its official releases or available package manager.

```sh
make manuscript
make paperback
make epub
make kdp PYTHON=.venv/bin/python
make dist PYTHON=.venv/bin/python
make dev
make dev2
make epubcheck
make clean-build
```

`make dev` opens the reading PDF with the default macOS PDF application; `make dev2` opens Apple Books. On Linux, override with `make dev OPEN_PDF=xdg-open` and `make dev2 OPEN_EPUB=xdg-open`. For an updated EPUB that Books has previously imported, remove the previous local copy or open the new file explicitly if Books retains the earlier edition.

`make dist` produces `dist/complement-detection.pdf` (linked website PDF), `dist/complement-detection.epub` (reflowable ebook), and `dist/complement-detection-kdp.pdf` (noninteractive print interior). The KDP interior has the same pages as the reading PDF. Do not publish the KDP derivative on the download page unless you want a separate print-only download. Cover artwork and KDP's separate wraparound cover PDF are not generated. The EPUB has a text title page, not cover artwork. Build products are omitted from the normal source snapshot. Add `/build/`, `/dist/`, and `/.venv/` to your local `.gitignore` if appropriate; publish the two reader-facing dist files explicitly.

## Configuration

| File | Responsibility |
|---|---|
| `book.yaml` | Shared author, title/subtitle, date, language, copyright |
| `paperback.yaml` | Pandoc print options, trim, margins, body font size, TOC depth, link color |
| `paperback.tex` | Title page, typesetting, headers, page numbering, margins, standard fonts, longtable and figure styling |
| `ebook.yaml` | EPUB metadata (full title, stable web identifier), navigation depth and MathML |
| `ebook.css` | Reflowable typography, headings, tables, title page and images |
| `layout.lua` | Format-specific chapter labels, figure/table presentation, print image routing, column widths |
| `scripts/manuscript.py` | Ordered manuscript assembly, front matter stripping, LaTeX matter transitions, cross-reference and image validation |
| `scripts/check_epub.py` | EPUB spine semantics and internal XHTML destination checks |
| `scripts/print_pdf.py` | 6 × 9 preflight, embedded font checks, print derivative and page appearance comparison |

The assembler overrides the Hugo weight order for copyright and preface so the book starts with title page, copyright, then TOC. The rest uses the explicit front/back inventory and sorted main chapter weights. `_index.md` files are not chapters. Explicit scientific IDs survive; repeated `practical-meaning` anchors are namespaced by chapter, and implicit subsection headings receive unique generated IDs. Relative Markdown links become fragment links; Pandoc converts them to PDF destinations or EPUB chapter-relative XHTML links. PDF-only matter commands are stripped from the EPUB AST before writing. All links to external sources and their visible URL text are retained. The copyright page is set in compact type at the bottom of the verso, with no running head. The print TOC and cross-references are resolved by latexmk. Figure headings are converted to non-floating figure blocks with title, image and note kept together. Table titles are retained as link targets, with multipage `longtable` and column width estimates. Tables with six or more columns use smaller (8 pt) type. The LaTeX source, converted vector figures, and logs remain in `build/` for inspection.

For a different trim, adjust the geometry in `paperback.yaml` and the physical size, page-limit and gutter checks in `scripts/print_pdf.py`. At the tested 276 pages the 0.8-inch gutter exceeds the KDP minimum. A 6 × 9 no-bleed paperback is the intended initial edition. The figures have been converted to outlined vector paths for PDF (no additional SVG fonts need embedding). Their source SVGs are preserved and used directly in EPUB. Review diagram labels and line weights at final print scale before release, particularly in grayscale.

## Validation and release

The build rejects unresolved manuscript anchors, missing images, Pandoc warnings, final LaTeX overfull boxes, missing characters, unresolved references, nonembedded fonts, and invalid print derivative geometry. `check_epub.py` checks the actual EPUB ZIP, manifest resources, XHTML link targets, chapter count and MathML presence; it is not a substitute for EPUBCheck. The print derivative removes link annotations, bookmarks and document metadata, then compares every page's text, dimensions and rendered pixels with the reader PDF. It retains the vector artwork and embedded font subsets. It is not PDF/X certified and KDP recommends fully embedded rather than subset fonts; inspect using KDP Print Previewer and order a physical proof. See [KDP file specifications](https://kdp.amazon.com/en_US/help/topic/G202145060) and [trim and margins](https://kdp.amazon.com/en_US/help/topic/GVBQ3CMEQW3W2VL6).

EPUB3 MathML preserves equations as scalable semantic markup. MathML support and large table behavior vary across reader software, so inspect math, figures, wide Appendix B tables, navigation, and dark mode in Apple Books and Kindle Previewer before release. A Kindle-specific math fallback may be required if conversion does not render the equations adequately. No EPUBCheck or native reader testing was performed in the initial build environment. The EPUB contains no separate cover image; optionally add `epub-cover-image` to `ebook.yaml` after supplying cover art. Check KDP print and ebook previews independently. The scientific/editorial EG1 remains separate from these publishing checks.
