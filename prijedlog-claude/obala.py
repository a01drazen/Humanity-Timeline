#!/usr/bin/env python3
"""Claude: pojednostavljuje obale i rijeke iz zbirke Natural Earth za kartu u ovom prijedlogu.

Ulaz su datoteke koje je Codex pripremio u mapi codex/. Pokreće se samo kad se te datoteke promijene.
"""
import json
import math
from pathlib import Path

OVDJE = Path(__file__).resolve().parent
IZVOR = OVDJE.parent / 'codex'


def u_zaristu(t):
    """Sredozemlje, Bliski istok i Mezopotamija crtaju se finije jer ondje karta najviše približava."""
    return 8 <= t[0] <= 60 and 20 <= t[1] <= 48


def pojednostavi(crta, prag):
    """Douglas i Peucker bez rekurzije. Prva i zadnja točka uvijek ostaju."""
    zadrzi = {0, len(crta) - 1}
    red = [(0, len(crta) - 1)]
    while red:
        a, b = red.pop()
        (x1, y1), (x2, y2) = crta[a], crta[b]
        dx, dy = x2 - x1, y2 - y1
        duljina = math.hypot(dx, dy)
        najdalje, gdje = 0, None
        for i in range(a + 1, b):
            x, y = crta[i]
            d = abs(dy * (x - x1) - dx * (y - y1)) / duljina if duljina else math.hypot(x - x1, y - y1)
            if d > najdalje:
                najdalje, gdje = d, i
        if gdje is not None and najdalje > prag:
            zadrzi.add(gdje)
            red += [(a, gdje), (gdje, b)]
    return [crta[i] for i in sorted(zadrzi)]


def povrsina(prsten):
    return abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(prsten, prsten[1:] + prsten[:1]))) / 2


def prag(crta):
    return .03 if any(map(u_zaristu, crta)) and len(crta) < 3000 else .09


def mjesoviti(prsten):
    """Velike kopnene mase dobivaju fini prag samo u žarištu."""
    dijelovi, tekuci = [], [prsten[0]]
    for t in prsten[1:]:
        tekuci.append(t)
        if u_zaristu(t) != u_zaristu(tekuci[0]) and len(tekuci) > 2:
            dijelovi.append(tekuci)
            tekuci = [t]
    dijelovi.append(tekuci)
    izlaz = []
    for d in dijelovi:
        izlaz += pojednostavi(d, .03 if u_zaristu(d[len(d) // 2]) else .09)[:-1]
    return izlaz + [prsten[-1]]


def zaokruzi(crta):
    return [[round(x, 2), round(y, 2)] for x, y in crta]


def main():
    kopno, jezera, rijeke = [], [], []
    for poligon in json.loads((IZVOR / 'kopno.json').read_text(encoding='utf-8'))['coordinates']:
        for i, prsten in enumerate(poligon):
            if povrsina(prsten) < (.004 if u_zaristu(prsten[0]) else .15):
                continue
            t = zaokruzi(mjesoviti(prsten))
            if len(t) > 3:
                (jezera if i else kopno).append(t)
    for crta in json.loads((IZVOR / 'rijeke.json').read_text(encoding='utf-8'))['coordinates']:
        duljina = sum(math.dist(a, b) for a, b in zip(crta, crta[1:]))
        if duljina > (.4 if u_zaristu(crta[0]) else 4):
            rijeke.append(zaokruzi(pojednostavi(crta, prag(crta))))
    podaci = {'napomena': 'Današnje obale i rijeke. Natural Earth 1:50 milijuna, javna domena. '
                          'Datoteke je za ovaj projekt preuzeo Codex, a pojednostavio Claude.',
              'kopno': kopno, 'jezera': jezera, 'rijeke': rijeke}
    cilj = OVDJE / 'podaci' / 'obala.json'
    cilj.write_text(json.dumps(podaci, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print(len(kopno), 'obala ·', len(jezera), 'jezera ·', len(rijeke), 'rijeka ·',
          sum(map(len, kopno)), 'točaka ·', cilj.stat().st_size // 1024, 'KB')


if __name__ == '__main__':
    main()
