#!/usr/bin/env python3
"""Sastavi tri Claudeova prijedloga objedinjene stranice. S opcijom --provjeri samo usporedi gotove datoteke."""
import base64
import json
import re
import sys
from pathlib import Path

OVDJE = Path(__file__).resolve().parent
KORIJEN = OVDJE.parent.parent
PODACI = KORIJEN / 'prijedlog-claude' / 'podaci'
PRIJEDLOZI = {
    1: ('Put kroz gradivo', {'Naslov': 'C059-Bold.otf', 'Tekst': 'C059-Roman.otf'}),
    2: ('Tkanje', {'Naslov': 'URWBookman-Demi.otf'}),
    3: ('Pečatni valjak', {'Naslov': 'NimbusSansNarrow-Bold.otf'}),
}


def citaj(p):
    return p.read_text(encoding='utf-8')


def podaci(broj):
    imena = ('dogadaji', 'teme', 'kronologija', 'sumer', 'postavke')
    atlas = {n: json.loads(citaj(KORIJEN / 'data' / (n + '.json'))) for n in imena}
    atlas['kronologija']['kraljevi'] = 'king'
    dopune = json.loads(citaj(PODACI / 'dopune.json'))
    for n in ('veze', 'mjesta', 'ljudi', 'obala'):
        dopune[n] = json.loads(citaj(PODACI / (n + '.json')))
    kljucevi = {d['id'] for d in atlas['dogadaji']}
    for ime in ('gradivo', 'znakovi'):
        if (OVDJE / (ime + '.json')).exists():
            dopune[ime] = json.loads(citaj(OVDJE / (ime + '.json')))
            assert set(dopune[ime]['cvorovi']) == kljucevi, f'{ime}: {set(dopune[ime]["cvorovi"]) ^ kljucevi}'
            for v in dopune[ime]['cvorovi'].values():
                assert set(v.rstrip('?').split()) <= set(dopune[ime]['vrste']), v
    return {'atlas': atlas, 'claude': dopune}


def sastavi(broj):
    naziv, pisma = PRIJEDLOZI[broj]
    lica = ''.join('@font-face{font-family:"%s";src:url(data:font/otf;base64,%s) format("opentype");font-display:block}\n'
                   % (ime, base64.b64encode((OVDJE / 'pisma' / dat).read_bytes()).decode()) for ime, dat in pisma.items())
    model = json.dumps(podaci(broj), ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    stranica = f'''<!DOCTYPE html>
<html lang="hr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Atlas predaja · Prijedlog Claude {broj} · {naziv}</title>
<style>
{lica}{citaj(OVDJE / 'zajednicko.css')}{citaj(OVDJE / f'{broj}.css')}</style>
</head>
<body>
{citaj(OVDJE / f'{broj}.inc')}
<script type="application/json" id="podaci">{model}</script>
<script>
{citaj(OVDJE / 'jezgra.js')}
{citaj(OVDJE / f'{broj}.js')}
</script>
</body>
</html>
'''
    assert not re.search(r'<(?:link|script|img)\b[^>]*\b(?:src|href)\s*=', stranica, re.I), 'Vanjsku ovisnost treba ugraditi'
    return stranica.encode('utf-8')


def main():
    lose = False
    for broj in PRIJEDLOZI:
        if not (OVDJE / f'{broj}.js').exists():
            continue
        cilj, sadrzaj = OVDJE.parent / f'Prijedlog Claude {broj}.html', sastavi(broj)
        if '--provjeri' in sys.argv:
            svjeze = cilj.exists() and cilj.read_bytes() == sadrzaj
            lose |= not svjeze
            print(cilj.name, 'odgovara izvorima' if svjeze else 'je zastarjela. Pokreni izgradi.py')
        else:
            cilj.write_bytes(sadrzaj)
            print(cilj.name, len(sadrzaj) // 1024, 'KB')
    sys.exit(lose)


if __name__ == '__main__':
    main()
