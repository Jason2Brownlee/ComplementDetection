# makefile

ZIP_FILE ?= complement-detection.zip
PYTHON ?= python3

SNAPSHOT_FILES = README.md .gitignore hugo.toml PROJECT-INSTRUCTIONS.txt \
				 EDITION2-PROJECT-INSTRUCTIONS.txt Makefile \
                 content/_index.md content/docs workflow models static/figures \
                 scripts templates static/lab lab


.PHONY: zip server verify run figures lab-test

# Create project snapshot for ChatGPT.
zip:
	@set -eu; \
	for path in $(SNAPSHOT_FILES); do \
		test -e "$$path" || { echo "Missing: $$path" >&2; exit 1; }; \
	done; \
	tmp=$$(mktemp -d); \
	trap 'rm -rf "$$tmp"' EXIT; \
	zip -q -r "$$tmp/snapshot.zip" $(SNAPSHOT_FILES) \
		-x '*/.DS_Store' '*/._*' '*/__pycache__/*' '*.pyc' \
		   '*/.pytest_cache/*' '*/.venv/*' '*/.git/*'; \
	unzip -tq "$$tmp/snapshot.zip"; \
	mv -f "$$tmp/snapshot.zip" "$(ZIP_FILE)"; \
	echo "Created $(ZIP_FILE)"

server:
	@hugo server -D --disableFastRender --gc -p 8888

# Independent JavaScript companion checks.
lab-test:
	node --test lab/verify.cjs

# Repeatable deterministic verification.
# Does not execute stochastic experiments.
verify:
	cd models && $(PYTHON) -m unittest -v test_model.py
	cd models && $(PYTHON) run_experiments.py --plan

# First approved execution of T09-v1.
# Never overwrite prior evidence.
run:
	@set -eu; \
	cd models; \
	log=R-T10-01-verification.txt; \
	out=runs/R-T10-01; \
	if [ -e "$$out" ] || [ -L "$$out" ] || [ -e "$$log" ] || [ -L "$$log" ]; then \
		echo "R-T10-01 already exists (output or verification log). Preserve it; do not rerun." >&2; \
		exit 1; \
	fi; \
	(set -C; $(PYTHON) -m unittest -v test_model.py > "$$log" 2>&1) || { cat "$$log"; exit 1; }; \
	cat "$$log"; \
	$(PYTHON) run_experiments.py --approved-run R-T10-01 --output "$$out"


# Regenerate generator-owned conceptual, analytical and measured figures.
# F13 and F14 are hand-authored SVGs in static/figures and are not generated.
# Does not execute or modify an experiment.
figures:
	$(PYTHON) models/generate_seed_figures.py
	$(PYTHON) models/generate_result_figures.py
# Publication builds. Run from the repository root.
PANDOC ?= pandoc
INKSCAPE ?= inkscape
LATEXMK ?= latexmk
OPEN_PDF ?= open
OPEN_EPUB ?= open -a Books
EPUBCHECK ?= epubcheck

BOOK_SOURCES := $(wildcard content/docs/*.md)
BOOK_SVGS := $(wildcard static/figures/*.svg)
BOOK_FIGURES := $(patsubst static/figures/%.svg,build/figures/%.pdf,$(BOOK_SVGS))
BOOK_PDF := build/paperback.pdf
BOOK_EPUB := build/complement-detection.epub
BOOK_KDP := build/paperback-kdp.pdf

.PHONY: manuscript paperback epub kdp dist dev dev2 epubcheck clean-build

build build/figures:
	@mkdir -p $@


manuscript: build/manuscript.md

build/manuscript.md: scripts/manuscript.py $(BOOK_SOURCES) | build
	@echo "Assembling manuscript..."
	@$(PYTHON) scripts/manuscript.py --output $@ --pandoc "$(PANDOC)"

build/figures/%.pdf: static/figures/%.svg | build/figures
	@echo "Converting $(notdir $<)..."
	@$(INKSCAPE) $< --export-text-to-path --export-filename=$@ > $@.log 2>&1 || { cat $@.log; exit 1; }

build/paperback.tex: build/manuscript.md templates/book.yaml templates/paperback.yaml templates/paperback.tex templates/layout.lua $(BOOK_FIGURES)
	@echo "Generating LaTeX manuscript..."
	@$(PANDOC) --defaults templates/paperback.yaml --fail-if-warnings $< -o $@

$(BOOK_PDF): build/paperback.tex $(BOOK_FIGURES)
	@echo "Building paperback PDF..."
	@$(LATEXMK) -silent -xelatex -interaction=nonstopmode -halt-on-error -file-line-error -outdir=build $< > build/latexmk.log 2>&1 || { \
		echo "ERROR: Paperback compilation failed."; \
		grep -A 5 -E '^!|^.*\.tex:[0-9]+:|^.*\.sty:[0-9]+:|^.*Error:' build/paperback.log 2>/dev/null || true; \
		echo "Full logs: build/paperback.log and build/latexmk.log"; \
		exit 1; \
	}
	@grep -E 'Overfull|Missing character|LaTeX Warning:|Package .* Warning:' build/paperback.log || true
	@echo "Created $@"

BOOK_COVER := static/images/ComplementDetectionKindle.jpg

$(BOOK_EPUB): build/manuscript.md templates/book.yaml templates/ebook.yaml templates/ebook.css templates/layout.lua scripts/check_epub.py $(BOOK_SVGS) $(BOOK_COVER)
	@echo "Building EPUB..."
	@$(PANDOC) --defaults templates/ebook.yaml --fail-if-warnings $< -o $@
	@$(PYTHON) scripts/check_epub.py $@

$(BOOK_KDP): $(BOOK_PDF) scripts/print_pdf.py
	@echo "Building KDP interior..."
	@$(PYTHON) scripts/print_pdf.py $< $@ --log build/paperback.log

paperback: $(BOOK_PDF)
epub: $(BOOK_EPUB)
kdp: $(BOOK_KDP)

# Validate EPUB against the full standard if EPUBCheck is installed.
epubcheck: epub
	$(EPUBCHECK) $(BOOK_EPUB)

dist: paperback epub kdp
	@mkdir -p dist static/downloads
	@cp $(BOOK_PDF) dist/complement-detection.pdf
	@cp $(BOOK_EPUB) dist/complement-detection.epub
	@cp $(BOOK_KDP) dist/complement-detection-kdp.pdf
	@cp dist/complement-detection.pdf static/downloads/
	@cp dist/complement-detection.epub static/downloads/
	@echo "Publication files ready in dist/"
	@echo "Website downloads ready in static/downloads/"

dev: paperback
	@$(OPEN_PDF) $(BOOK_PDF)

dev2: epub
	@$(OPEN_EPUB) $(BOOK_EPUB)

clean-build:
	@rm -rf build
	@echo "Build directory cleaned."

.DELETE_ON_ERROR:
