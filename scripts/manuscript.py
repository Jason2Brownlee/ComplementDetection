#!/usr/bin/env python3
"""Assemble the website's manuscript into a portable, checked Pandoc Markdown file."""
import argparse
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / 'content/docs'
FIGURES = ROOT / 'static/figures'
FRONT = ['00-copyright', '00-preface', '00-summary', '00-introduction']
BACK = ['10-conclusion', 'appendix-a-mathematical-foundations',
        'appendix-b-computational-methods', 'appendix-c-scientific-evidence',
        '11-glossary', '12-references', '13-about-the-author']


def raw(tex):
    return f'```{{=latex}}\n{tex}\n```\n\n'


def read_chapter(path):
    match = re.fullmatch(r'---\n(.*?)\n---\n(.*)', path.read_text(encoding='utf-8'), re.S)
    if not match:
        raise ValueError(f'Missing front matter: {path}')
    header, body = match.groups()
    title = re.search(r'^title: "(.+)"$', header, re.M)
    weight = re.search(r'^weight: (\d+)$', header, re.M)
    if not title or not weight:
        raise ValueError(f'Expected quoted title and numeric weight: {path}')
    return title[1], int(weight[1]), body.strip()


def walk(value):
    if isinstance(value, dict):
        yield value
        for child in value.values():
            yield from walk(child)
    elif isinstance(value, list):
        for child in value:
            yield from walk(child)


def validate(path, pandoc):
    document = json.loads(subprocess.check_output([
        pandoc, '-f', 'markdown-implicit_figures', '-t', 'json', str(path)]))
    ids, links = set(), []
    images = 0
    math = 0
    for node in walk(document):
        kind, content = node.get('t'), node.get('c')
        if kind == 'Header':
            identifier = content[1][0]
            if identifier in ids:
                raise ValueError(f'Duplicate heading ID: {identifier}')
            ids.add(identifier)
        elif kind == 'Link' and content[2][0].startswith('#'):
            links.append(content[2][0][1:])
        elif kind == 'Math':
            math += 1
        elif kind == 'Image':
            images += 1
            target = content[2][0]
            if not (ROOT / target).is_file():
                raise ValueError(f'Missing figure: {target}')
    missing = set(links) - ids
    if missing:
        raise ValueError(f'Unresolved internal links: {sorted(missing)}')
    print(f'Validated {len(ids)} heading IDs, {len(links)} internal links, {images} figures and {math} math expressions')


def build(output, pandoc):
    chapters = {p.stem: read_chapter(p) for p in DOCS.glob('*.md') if p.stem != '_index'}
    main = sorted((k for k in chapters if re.match(r'^\d\d-', k) and k not in FRONT + BACK),
                  key=lambda k: chapters[k][1])
    order = FRONT + main + BACK
    if set(order) != set(chapters) or len(main) != 10:
        raise ValueError('Unexpected chapter inventory; explicitly update FRONT/BACK or chapter count')
    pieces = []
    for stem in order:
        title, _, body = chapters[stem]
        if stem == FRONT[1]:
            pieces.append(raw(r'\cleardoublepage\tableofcontents'))
        elif stem == main[0]:
            pieces.append(raw(r'\mainmatter'))
        elif stem == BACK[1]:
            pieces.append(raw(r'\appendix'))
        elif stem == BACK[4]:
            pieces.append(raw(r'\backmatter'))
        # Retain explicit scientific anchors. Prefix implicit headings to prevent
        # collisions after concatenation. Pandoc handles heading markup itself.
        lines = []
        fenced = False
        used = set()
        for line in body.splitlines():
            if line.startswith('```'):
                fenced = not fenced
            if not fenced and re.match(r'^#{2,6} ', line) and not re.search(r'\{#[^}]+\}\s*$', line):
                slug = re.sub(r'[^a-z0-9]+', '-', line.lstrip('# ').lower()).strip('-')
                base = f'{stem}-{slug}'
                identifier = base
                suffix = 2
                while identifier in used:
                    identifier = f'{base}-{suffix}'
                    suffix += 1
                used.add(identifier)
                line += f' {{#{identifier}}}'
            lines.append(line)
        body = '\n'.join(lines).replace('{#practical-meaning}', f'{{#{stem}-practical-meaning}}').replace('](#practical-meaning)', f'](#{stem}-practical-meaning)')
        def link(match):
            target, anchor = match.groups()
            if target not in chapters:
                raise ValueError(f'Unknown manuscript link in {stem}: {target}')
            return '](#' + (f'{target}-{anchor}' if anchor == 'practical-meaning' else anchor or target) + ')'
        body = re.sub(r'\]\(([\w-]+)\.md(?:#([^)]*))?\)', link, body)
        body = re.sub(r'\]\(/ComplementDetection/figures/([^)]*)\)', r'](static/figures/\1)', body)
        if '{{<' in body or '{{%' in body:
            raise ValueError(f'Unexpected Hugo shortcode in {stem}')
        attrs = '' if stem in main or stem in BACK[1:4] else ' .unnumbered'
        pieces.append(f'# {title} {{#{stem}{attrs}}}\n\n')
        if stem == FRONT[0]:
            pieces.append(raw(r'\thispagestyle{empty}\vspace*{\fill}\begingroup\footnotesize\setlength{\parskip}{3pt}'))
        pieces.append(body + '\n\n')
        if stem == FRONT[0]:
            pieces.append(raw(r'\endgroup'))
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(''.join(pieces), encoding='utf-8')
    validate(output, pandoc)
    print(f'Assembled {len(order)} manuscript files: {output}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, default=ROOT / 'build/manuscript.md')
    parser.add_argument('--pandoc', default='pandoc')
    args = parser.parse_args()
    build(args.output, args.pandoc)
