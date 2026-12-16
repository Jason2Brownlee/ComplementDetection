#!/usr/bin/env python3
"""Check the paperback and make a noninteractive KDP interior derivative."""
import argparse
import re
import subprocess
from pathlib import Path
import pymupdf as fitz


def check_fonts(path):
    output = subprocess.check_output(['pdffonts', str(path)], text=True)
    rows = output.splitlines()[2:]
    assert rows, 'No fonts detected'
    for row in rows:
        # Last five fields: embedded, subset, Unicode, object number, generation.
        assert row.split()[-5] == 'yes', f'Unembedded font: {row}'
    return len(rows)


def make_print(source, target, log):
    warnings = re.findall(r'^.*(?:Overfull \\hbox|Overfull \\vbox|Missing character:|undefined references|undefined on input|multiply defined).*$', log.read_text(errors='replace'), re.M)
    if warnings:
        raise RuntimeError('Resolve typesetting warnings before distributing:\n' + '\n'.join(warnings))
    with fitz.open(source) as pdf:
        assert len(pdf) >= 24 and len(pdf) <= 828
        assert len(pdf) % 2 == 0, 'Expected even page count (including final blank if needed)'
        assert all(abs(p.rect.width - 432) < .1 and abs(p.rect.height - 648) < .1 for p in pdf), 'Expected 6 x 9 in pages; change the preflight if changing trim size'
        assert not pdf.is_encrypted
        links = sum(len(p.get_links()) for p in pdf)
        assert links > 0 and pdf.get_toc(), 'Reading PDF should have working links and bookmarks'
        for p in pdf:
            for link in p.get_links():
                if link['kind'] == fitz.LINK_GOTO:
                    assert 0 <= link['page'] < len(pdf), f'Broken PDF destination on page {p.number+1}'
                p.delete_link(link)
            for annot in list(p.annots() or []):
                p.delete_annot(annot)
        pdf.set_toc([])
        pdf.set_metadata({})
        pdf.del_xml_metadata()
        pdf.save(target, garbage=4, deflate=True)
    with fitz.open(source) as a, fitz.open(target) as b:
        assert len(a) == len(b) and not b.get_toc()
        for x, y in zip(a, b):
            assert not y.get_links() and not list(y.annots() or [])
            assert x.rect == y.rect and x.get_text() == y.get_text()
            # Compare page appearance with annotations suppressed; does not rasterize the output PDF.
            assert x.get_pixmap(annots=False).samples == y.get_pixmap(annots=False).samples, f'Printed page changed: {x.number+1}'
        print(f'PDF: {len(a)} pages, {links} annotations removed, all rendered pages unchanged')
    print(f'Embedded fonts: reading PDF {check_fonts(source)}, KDP interior {check_fonts(target)}')
    print('KDP derivative is not PDF/X certified; review with KDP Print Previewer and a physical proof.')


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('source', type=Path)
    p.add_argument('target', type=Path)
    p.add_argument('--log', type=Path, required=True)
    a = p.parse_args()
    make_print(a.source, a.target, a.log)
