"""Provjera podataka, izvoza i ugrađenog sadržaja bez ovisnosti."""
import csv
import json
from html.parser import HTMLParser
from pathlib import Path
from collections import Counter
import re
import sys

base=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(base))
sys.dont_write_bytecode=True
import build

class Inventory(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids=[]
        self.controls=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if 'id' in a:
            self.ids.append(a['id'])
        if 'aria-controls' in a:
            self.controls.append(a['aria-controls'])
        assert not a.get('src'), ('Ovisnost o drugoj datoteci', tag, attrs)

page=build.read('atlas-predaja.html')
parser=Inventory()
parser.feed(page)
assert not [s for s,n in Counter(parser.ids).items() if n>1], 'Duplikati ID oznaka'
assert set(parser.controls)<=set(parser.ids)
assert {'dvije-crte','mreza-predaja','presjeci-vremena','atlas-predaja','catalog'}<=set(parser.ids)
data=json.loads(re.search(r'<script type="application/json" id="atlas-data">(.*?)</script>',page,re.S)[1])
build.validate(data)
for n in build.NAMES:
    assert data[n]==json.loads(build.read('data/'+n+'.json')), f"Ponovo pokreni build.py za {n}"
for file in ['dogadaji','veze']:
    with (base/'izvoz'/(file+'.csv')).open(newline='',encoding='utf-8-sig') as f:
        rows=list(csv.DictReader(f,delimiter=';'))
    if file=='dogadaji':
        assert {r['ID'] for r in rows}=={e['id'] for e in data['dogadaji']}
    else:
        assert len(rows)==sum(r.count(' ') for t in data['teme'] for r in t['routes'])
# Izgrađene datoteke moraju odgovarati trenutačnim izvorima, uključujući src i arhivu.
stale=[name for name,content in build.compose(build.load()).items() if (base/name).read_bytes()!=content]
assert not stale, f"Zastarjele datoteke {stale}. Pokreni python3 build.py"
print('Ugrađeni sadržaj, obje tablice i podaci su usklađeni.')
