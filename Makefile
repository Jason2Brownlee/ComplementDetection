ZIP_FILE ?= complement-detection.zip
ARCHIVE ?= archive/literature.md archive/theory.md
EXTRA ?=

SNAPSHOT_FILES = README.md PROJECT-INSTRUCTIONS.txt Makefile \
                 content/docs workflow models static/figures \
                 $(ARCHIVE) $(EXTRA)

.PHONY: zip server

# file to upload to chatgpt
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