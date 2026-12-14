"""Render R-T10-01 summaries only; never execute the experiment."""
import json
from fractions import Fraction
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parent
RUN = ROOT / 'runs' / 'R-T10-01'
OUT = ROOT.parent / 'static' / 'figures'
config = json.loads((RUN / 'config.json').read_text())
summary = json.loads((RUN / 'summary.json').read_text())
metadata = json.loads((RUN / 'metadata.json').read_text())
assert metadata['run_id'] == 'R-T10-01'
assert config['protocol'] == 'T09-v1' and summary['within_all_tolerances']
INK, GRID, NEUTRAL = '#182532', '#E4E9ED', '#9CA8B3'


def line(x1, y1, x2, y2, color=INK, width=2, dash='none'):
    return (f'<line x1="{x1:.3f}" y1="{y1:.3f}" x2="{x2:.3f}" '
            f'y2="{y2:.3f}" stroke="{color}" stroke-width="{width}" '
            f'stroke-dasharray="{dash}"/>')


def text(x, y, label, anchor='start', size=16):
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" '
            f'font-size="{size}" fill="{INK}">{label}</text>')


def mark(x, y, color, shape, filled=True):
    fill = color if filled else '#FFFFFF'
    style = f'fill="{fill}" stroke="{color}" stroke-width="2"'
    if shape == 'circle':
        return f'<circle cx="{x:.3f}" cy="{y:.3f}" r="4.5" {style}/>'
    if shape == 'square':
        return f'<rect x="{x-4:.3f}" y="{y-4:.3f}" width="8" height="8" {style}/>'
    pts = [(x, y-5), (x+5, y), (x, y+5), (x-5, y)]
    return '<polygon points="' + ' '.join(f'{a:.3f},{b:.3f}' for a,b in pts) + f'" {style}/>'


def frame(title, desc, height):
    return [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 {height}" '
            'font-family="Arial, Helvetica, sans-serif" role="img">',
            f'<title>{title}</title>', f'<desc>{desc}</desc>',
            f'<rect width="720" height="{height}" fill="#FFFFFF"/>']


def save(parts, filename):
    svg = '\n'.join(parts + ['</svg>']) + '\n'
    ET.fromstring(svg)
    (OUT / filename).write_text(svg, encoding='utf-8')


def axes(parts, y, label):
    parts.append(text(80, 27, label))
    for v in (0, .25, .5, .75, 1):
        parts.extend([line(80, y(v), 688, y(v), GRID, 1),
                      text(68, y(v)+5, f'{v:.2f}', 'end')])
    parts.extend([line(80, y(0), 688, y(0)), line(80, y(1), 80, y(0))])


def interval(parts, x, lo, hi, y, color):
    parts.extend([line(x, y(lo), x, y(hi), color, 1),
                  line(x-3, y(lo), x+3, y(lo), color, 1),
                  line(x-3, y(hi), x+3, y(hi), color, 1)])


def e01():
    parts = frame('E01: absent-list fractions',
                  'Measured means and simultaneous intervals; dashed predictions. '
                  'Three exposure and width combinations, R-T10-01.', 380)
    x = lambda n: 94 + (n-1)*580/11
    y = lambda v: 270 - 218*v
    axes(parts, y, 'Absent entries / complete language size')
    parts.append(line(80, y(.5), 688, y(.5), NEUTRAL, 1, '3 3'))
    for n in (1, 2, 3, 5, 6, 7, 12):
        parts.extend([line(x(n), 270, x(n), 276, INK, 1),
                      text(x(n), 294, str(n), 'middle')])
    parts.append(text(384, 315, 'Education sample size (observations)', 'middle'))
    groups = [(3, 'uniform', '#52677A', 'circle', '8 3', 'Uniform, r=3'),
              (2, 'uniform', '#087F83', 'square', '4 3', 'Uniform, r=2'),
              (2, 'skew', '#182532', 'diamond', '2 3', 'Skewed, r=2')]
    for j, (r, law, color, shape, dash, label) in enumerate(groups):
        cells = [(c, s['absent']) for c, s in zip(config['E01'], summary['E01'])
                 if c['width'] == r and c['law'] == law]
        slots = (4-r+1)*2**r
        predicted = [(x(c['n']), y(float(Fraction(s['prediction']))/slots))
                     for c,s in cells]
        for a,b in zip(predicted, predicted[1:]):
            parts.append(line(*a, *b, color, 2, dash))
        for c,s in cells:
            xx = x(c['n'])
            interval(parts, xx, s['interval'][0]/slots, s['interval'][1]/slots, y, color)
            parts.append(mark(xx, y(s['mean']/slots), color, shape))
        lx = 82+208*j
        parts.extend([line(lx, 339, lx+25, 339, color, 2, dash),
                      mark(lx+12, 339, color, shape), text(lx+32, 344, label)])
    parts.append(text(384, 368, 'Dashed: prediction; symbols: measured means; bars: intervals', 'middle', 15))
    save(parts, 'F11-e01-counts.svg')


def e02():
    parts = frame('E02: completion within the proposal budget',
                  'Exact completion probabilities and measured fractions with '
                  'simultaneous intervals, R-T10-01.', 350)
    y = lambda v: 245 - 190*v
    axes(parts, y, 'Probability of completing four entries')
    for i, (c,s) in enumerate(zip(config['E02'], summary['E02'])):
        x = 188+200*i
        a = s['rejection']['complete']
        parts.extend([mark(x-10, y(float(Fraction(a['prediction']))), INK, 'diamond', False),
                      text(x, 272, c['survival'], 'middle')])
        interval(parts, x+10, *a['interval'], y, '#087F83')
        parts.append(mark(x+10, y(a['mean']), '#087F83', 'circle'))
    parts.extend([text(384, 297, 'Candidate survival probability', 'middle'),
                  mark(100, 326, INK, 'diamond', False), text(114, 331, 'Exact prediction'),
                  mark(315, 326, '#087F83', 'circle'), text(329, 331, 'Measured fraction and interval')])
    save(parts, 'F12-e02-completion.svg')


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    e01()
    e02()