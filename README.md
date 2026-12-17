# Complement Detection: Foundations and Model Systems

A book by Jason Brownlee.

**[Read the book online](https://jasonbrownlee.me/ComplementDetection/)**

Complement Detection explores how computational recognition systems can be constructed by learning what is known and selecting recognizers that respond outside that knowledge. Inspired by biological negative selection, the book develops the mathematical foundations, computational mechanisms, limitations, and potential engineering applications of this approach.

> This book develops a unified mathematical and conceptual foundation for complement detection and negative detector education. It synthesizes, extends and critically examines established results concerning recognition, representation, construction, learning and distributed deployment. The resulting framework provides a principled basis for assessing candidate applications, identifying promising engineering opportunities and formulating questions for further research, supported by reproducible computational model systems.

This repository contains the book manuscript, scientific figures, accompanying Python reference implementations, and experimental results.

## Repository contents

- [Book manuscript](content/docs/) — introduction, chapters, appendices, glossary, and bibliography.
- [Interactive laboratory](lab/README.md) — seven guided scenarios, Free play, and deterministic checks. [Open the lab online](https://jasonbrownlee.me/ComplementDetection/lab/).
- [Computational models](models/README.md) — Python implementations, exact tests, experimental methods, and reproducibility instructions.
- [Experimental results](models/runs/R-T10-01/) — original recorded results, configuration, raw trial data, and execution metadata.
- [Figures](static/figures/) — scientific illustrations and computational result plots used in the book.
- [Editorial records](workflow/) — scientific development and editorial documentation.

## Computational experiments

The accompanying models require Python 3.10 or later and use only the standard library.

See the [computational model documentation](models/README.md) for instructions on verification, experiment reproduction, and figure generation.
## Publication formats

The book can also be assembled into a reflowable EPUB and a two-sided 6 × 9 inch paperback PDF using Pandoc and XeLaTeX. Run `make dist` to generate the downloadable EPUB, linked reading PDF, and separate noninteractive KDP interior in `dist/`.

See the [publication pipeline guide](templates/README.md) for installation, configuration, preview targets, and release checks.
