#!/usr/bin/env python3
"""Sastavi sva tri Gemini prijedloga dizajna u mapi 'prijedlog dizajna/'."""
from pathlib import Path
import json
import re
import sys

HERE = Path(__file__).resolve().parent
DESIGN_DIR = HERE.parent
ROOT = DESIGN_DIR.parent
CODEX = ROOT / 'codex'
CLAUDE = ROOT / 'prijedlog-claude' / 'podaci'

sys.path.insert(0, str(ROOT))
sys.dont_write_bytecode = True
import build

def read(p):
    return p.read_text(encoding='utf-8')

def load_unified():
    data = build.load()
    build.validate(data)
    additions = json.loads(read(CLAUDE / 'dopune.json'))
    for k in ['stupci', 'pojave', 'vrsteVeza', 'sigurnosti', 'kratko', 'primjerci',
              'kasnijiPrimjerci', 'napomene', 'polazista', 'podrucja', 'poveznice']:
        data[k] = additions[k]
    for k in ['ljudi', 'veze', 'mjesta']:
        data[k] = json.loads(read(CLAUDE / f'{k}.json'))
    return data

def compose_all():
    data = load_unified()
    data_json = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    land_json = read(CODEX / 'kopno.json')
    rivers_json = read(CODEX / 'rijeke.json')
    libs = ''.join('/* ' + read(CODEX / f'{k}.LICENSE') + ' */\n' + read(CODEX / f'{k}.min.js') + '\n'
                   for k in ('d3-array', 'd3-geo'))
    core_js = read(HERE / 'jezgra.js')

    outputs = {}
    for n in (1, 2, 3):
        tpl = read(HERE / f'p{n}.inc')
        repl = {
            'STYLE': read(HERE / f'p{n}.css'),
            'DATA': data_json,
            'LAND': land_json,
            'RIVERS': rivers_json,
            'LIB': libs,
            'CORE': core_js,
            'APP': read(HERE / f'p{n}.js'),
        }
        html = re.sub(r'@@([A-Z]+)@@', lambda m: repl[m.group(1)], tpl)
        assert '@@' not in html, f'Nepopunjeno polje u p{n}'
        assert not re.search(r'<(?:link|script|img)\b[^>]*\b(?:src|href)\s*=', html, re.I), f'Vanjska ovisnost u p{n}'
        outputs[DESIGN_DIR / f'Prijedlog Gemini {n}.html'] = html.encode('utf-8')
    return outputs

if __name__ == '__main__':
    outputs = compose_all()
    if '--provjeri' in sys.argv:
        stale = [p.name for p, content in outputs.items() if not p.exists() or p.read_bytes() != content]
        assert not stale, f'Zastarjele datoteke: {stale}'
        print('Sva 3 Gemini prijedloga su svježa i usklađena.')
    else:
        for p, content in outputs.items():
            p.write_bytes(content)
            print(f'{p.name} · {len(content) // 1024} KB')
