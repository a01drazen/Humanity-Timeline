"""Sastavi samostalne prijedloge iz zajedničkog modela izvora."""
from pathlib import Path
import sys
import json
from base64 import b64encode

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
CODEX = ROOT / 'codex'
CLAUDE = ROOT / 'prijedlog-claude' / 'podaci'
sys.path.insert(0, str(ROOT))
sys.dont_write_bytecode = True
import build

def read(file):
    return file.read_text(encoding="utf-8")

def uri(file, mime="image/webp"):
    return 'data:' + mime + ';base64,' + b64encode(file.read_bytes()).decode()

def font(name, alias):
    result = '/*' + read(HERE/(name+'.LICENSE')) + '*/\n'
    for part in ['latin','latin-ext']:
        url = uri(HERE/f'{name}-{part}.woff2', 'font/woff2')
        region = 'unicode-range:U+0100-024F,U+1E00-1EFF;' if part=='latin-ext' else ''
        result += f"@font-face{{font-family:{alias};font-weight:200 800;src:url({url});{region}}}\n"
    return result

def compose():
    data = build.load()
    build.validate(data)
    additions = json.loads(read(CLAUDE/'dopune.json'))
    data.update({k:additions[k] for k in ['primjerci','kasnijiPrimjerci','poveznice','podrucja','vrsteVeza','sigurnosti']})
    for key in ['ljudi','veze']:
        data[key]=json.loads(read(CLAUDE/(key+'.json')))
    data.update(json.loads(read(CODEX/'karta.json')))
    keys={d['id'] for d in data['dogadaji']}
    assert set(data['imena']) <= keys
    assert all(set(ids.split())<=keys for p in data['mjesta'] for ids in p[4].values())
    assert [t['tema'] for t in data['veze']]==[t['title'] for t in data['teme']]
    libs=''.join('/*'+read(CODEX/(k+'.LICENSE'))+'*/\n'+read(CODEX/(k+'.min.js'))+'\n' for k in ('d3-array','d3-geo'))
    css=font('manrope','Manrope')+font('bodoni-moda','Bodoni')+read(HERE/'stil.css')
    template=read(HERE/'stranica.inc')
    sections={
       'stil':css,'model':json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c'),
       'lib':libs, 'land':read(CODEX/'kopno.json'),'water':read(CODEX/'rijeke.json'),
       'js':'\n'.join(read(HERE/f) for f in ('atlas.js','globus.js','prikazi.js'))
    }
    for key,value in sections.items():
        template=template.replace('@@'+key+'@@',value)
    for n in (1,2,3):
        assets=['zemlja','eridu','price']
        if n==2:
            assets+=['junak','predmeti']
        src=':root{'+''.join(f'--{k}:url("{uri(HERE/(k+".webp"))}");' for k in assets)+'}'
        page=template.replace('@@slike@@',src).replace('@@n@@',str(n))
        assert '@@' not in page
        yield HERE.parent/f'Prijedlog Codex {n}.html',page.encode()

if __name__=='__main__':
    for path,content in compose():
        path.write_bytes(content)
        print(path.name, len(content))

