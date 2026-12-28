#!/usr/bin/env python3
"""Sastavi prijenosni atlas i CSV tablice. Zahtijeva samo Python 3.9+."""
from pathlib import Path
import csv
import json
import re

BASE = Path(__file__).resolve().parent
NAMES = ['dogadaji', 'teme', 'kronologija', 'sumer', 'postavke']

def read(path):
    return (BASE / path).read_text(encoding='utf-8')

def check(ok, message):
    if not ok:
        raise ValueError(message)

def validate(data):
    nodes = data['dogadaji']
    opts = data['postavke']
    dates = data['kronologija']
    keys = {d['id'] for d in nodes}
    check(len(keys) == len(nodes), 'Ponavlja se ID događaja')
    check(len(set(opts['groups'])) == len(opts['groups']), 'Duplikat skupine u postavkama')
    check(len(opts['colors']) == 6, 'Očekujem šest kategorija boja')
    def known(group, message):
        missing=set(group)-keys
        check(not missing, f'{message} / nepoznate oznake {sorted(missing)}')
    def year(n):
        return type(n) is int and n!=0
    for d in nodes:
        i=d['id']
        check(re.fullmatch('[a-z][a-z0-9_-]*',i), f'Neispravan ID {i}')
        check(all(d.get(k) for k in ('description','source','label','when')), f'{i} nema naziv, opis, dataciju ili izvor')
        check(d['section'] in opts['groups'], f'{i} nema odgovarajuću skupinu u postavkama')
        check(d['kind'] in ('text','idea','geo') and 1<=d['group']<=6, f'Provjeri vrstu i boju za {i}')
        check(isinstance(d['row'],(int,float)) and d['row']>=0, f'Provjeri redak za {i}')
        check(year(d['year']),f'Provjeri godinu za {i}')
        if 'range' in d:
            a,b=d['range']
            check(year(a) and year(b) and a<=d['year']<=b,f'Provjeri raspon za {i}')
    used=set()
    for t in data['teme']:
        check(t['title'] and t['source'] and t['summary'] and 1<=t['color']<=6, 'Neispravna tema')
        for r in t['routes']:
            ids=r.removeprefix('?').split(' ')
            check(len(ids)>=2,f'Veza treba dva čvora / {r}')
            known(ids,t['title'])
            used.update(ids)
    check(keys==used, f'Izolirani čvorovi bez teme {keys-used}')
    stories=set()
    first=set()
    for line in dates['timelines']:
        ids=line['events']
        known(ids,line['label'])
        check(ids and not (set(ids)&stories), f'Dvostruka ili prazna radnja / {ids}')
        check(year(line['lo']) and year(line['hi']) and line['lo']<=line['hi'],f'Provjeri datume / {ids}')
        check(line['kind'] in ['myth','frame','history'], f'Provjeri vrstu radnje / {ids}')
        stories.update(ids)
        first.add(ids[0])
    known(dates['undated'],'Slijed bez godine')
    check(not (stories & set(dates['undated'])), 'Priča ima i nema godinu')
    covered=set()
    for row in dates['sources']:
        known(row['events'],row['label'])
        covered.update(row['events'])
    check(stories==covered, f'Provjeri zapise za datirane radnje {stories^covered}')
    for d in nodes:
        if d['kind']=='text':
            check(d['id'] in stories or d['id'] in dates['undated'],f"Nedostaje datacija ili relativni opis za {d['id']}")
    geo={d['id'] for d in nodes if d['kind']=='geo'}
    check(set(dates['geology'])==geo, 'Provjeri popis svih prirodnih pojava')
    check(set(dates['hazards'])<=geo,'Neispravna pojava u usporedbi')
    for k in ('sameArea','witnesses'):
        for a,b in dates[k]:
            check(a in geo and b in first,f'Provjeri par {a}, {b}')
    for k in ('sumFocus','egyptFocus'):
        for row in opts[k]:
            known(row['events'],k)
    known([s['event'] for s in data['sumer']['stories']], 'Sumerski prizori')
    kings=data['sumer']['kings']
    check(len(kings)==8 and len({k['city'] for k in kings})==5 and sum(k['years'] for k in kings)==241200,'Provjeri verziju popisa WB 444 i prateće opise')
    return True

def archive(name):
    # Raniji graf koristi ista imena elemenata kao glavni atlas.
    part=read('arhiva/'+name+'.inc')
    if name=='atlas-predaja':
        part=re.sub(r'(?<![a-zA-Z0-9_-])at-', 'v3-', part)
    return part

def tables(data):
    output=BASE/'izvoz'
    output.mkdir(exist_ok=True)
    periods={i:r for r in data['kronologija']['timelines'] for i in r['events']}
    with (output/'dogadaji.csv').open('w',encoding='utf-8-sig',newline='') as file:
        w=csv.writer(file,delimiter=';')
        w.writerow(['ID','Naziv','Skupina','Vrsta','Godina oznake','Datacija zapisa ili pojave','Radnja od','Radnja do','Radnja ili slijed','Temelj datacije','Opis','Izvor'])
        for d in data['dogadaji']:
            s=periods.get(d['id'],{})
            w.writerow([d['id'],d['label'],d['section'],d['kind'],d['year'],d['when'],s.get('lo'),s.get('hi'),s.get('when',data['kronologija']['undated'].get(d['id'])),s.get('note'),d['description'],d['source']])
    with (output/'veze.csv').open('w',encoding='utf-8-sig',newline='') as file:
        w=csv.writer(file,delimiter=';')
        w.writerow(['Tema','Prvi ID','Drugi ID','Nesigurna veza','Izvor teme'])
        for t in data['teme']:
            for path in t['routes']:
                ids=path.removeprefix('?').split(' ')
                for a,b in zip(ids,ids[1:]):
                    w.writerow([t['title'],a,b,'da' if path.startswith('?') else 'ne',t['source']])

def build():
    data={name:json.loads(read('data/'+name+'.json')) for name in NAMES}
    validate(data)
    fragments={
        'STYLE': read('src/stranica.css')+'\n'+read('src/atlas.css'),
        'ATLAS': read('src/atlas.inc'),
        'FIRST': archive('presjeci-vremena'),
        'MOTIFS': archive('mreza-predaja'),
        'COMBINED': archive('atlas-predaja'),
        'LOGIC': read('src/atlas.js')+'\n'+read('src/stranica.js'),
        'DATA': json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
    }
    page=re.sub(r'@@([A-Z]+)@@',lambda m:fragments[m.group(1)],read('src/stranica.inc'))
    check('@@' not in page, 'Nepopunjeno polje u predlošku')
    check(not re.search(r'<(?:link|script|img)\b[^>]*\b(?:src|href)\s*=', page,re.I),'Vanjsku ovisnost treba ugraditi u datoteku')
    output=BASE/'atlas-predaja.html'
    output.write_bytes(page.encode('utf-8'))
    tables(data)
    print(f"{output.name} · {len(data['dogadaji'])} čvora · {len(data['teme'])} tema")
    return output

if __name__=='__main__':
    build()
