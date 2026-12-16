ZIP_FILE ?= complement-detection.zip
EXTRA ?=
PYTHON ?= python3

SNAPSHOT_FILES = README.md PROJECT-INSTRUCTIONS.txt EDITION2-PROJECT-INSTRUCTIONS.txt Makefile \
                 content/_index.md content/docs workflow models static/figures \
                 $(EXTRA)

.PHONY: zip server verify run figures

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
