"""Sastavi samo inačicu Codex. Pokreni python3 codex/izgradi.py."""
from base64 import b64encode
from pathlib import Path
import json
import sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.dont_write_bytecode = True
sys.path.insert(0, str(ROOT))
import build

def read(name):
    return (HERE / name).read_text(encoding='utf-8')

def compose():
    data = {name: json.loads(build.read('data/' + name + '.json')) for name in build.NAMES}
    build.validate(data)
    config = json.loads(read('odabir.json'))
    for slide in config['izbor']:
        assert slide['tema'] in [t['title'] for t in data['teme']]
    keys = {d['id'] for d in data['dogadaji']}
    assert all(i in keys for i in config['pocetni'])
    config['veze'] = json.loads(read('veze-claude.json'))
    config.update(json.loads(read('karta.json')))
    config.update(json.loads(read('dopune-claude.json')))
    for links in config['poveznice'].values():
        assert all(link['url'].startswith('https://') for link in links)
    assert len(set(p[0] for p in config['mjesta'])) == len(config['mjesta'])
    assert set(config['imena']) <= keys
    for _, _, lon, lat, roles, *_ in config['mjesta']:
        assert -180 <= lon <= 180 and -90 <= lat <= 90
        assert all(set(ids.split()) <= keys for ids in roles.values())
    libs = ''.join('/*' + read(n + '.LICENSE') + '*/\n' + read(n + '.min.js') + '\n'
                   for n in ['d3-array', 'd3-geo'])
    page = read('stranica.inc')
    page = page.replace('@@D3@@', libs).replace('@@LAND@@', read('kopno.json'))
    page = page.replace('@@RIVERS@@', read('rijeke.json'))
    page = page.replace('@@MAP@@', read('globus.js'))
    for token, value in [('CSS', read('stil.css')), ('JS', read('atlas.js')),
                         ('DATA', json.dumps([data, config], ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c'))]:
        page = page.replace('@@' + token + '@@', value)
    for name in ['potop', 'kulture']:
        encoded = b64encode((HERE / (name + '.webp')).read_bytes()).decode('ascii')
        page = page.replace('@@' + name + '@@', 'data:image/webp;base64,' + encoded)
    assert '@@' not in page
    return page.encode('utf-8')

if __name__ == '__main__':
    target = ROOT / 'atlas-codex.html'
    target.write_bytes(compose())
    print(f'{target.name} · {target.stat().st_size:,} B')
