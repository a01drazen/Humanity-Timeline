#!/usr/bin/env python3
"""Sastavi prijenosni atlas i CSV tablice. Zahtijeva samo Python 3.9+."""
from pathlib import Path
import base64
import csv
import io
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

def table(rows):
    file=io.StringIO(newline='')
    csv.writer(file,delimiter=';').writerows(rows)
    return file.getvalue().encode('utf-8-sig')

def tables(data):
    periods={i:r for r in data['kronologija']['timelines'] for i in r['events']}
    events=[['ID','Naziv','Skupina','Vrsta','Godina oznake','Datacija zapisa ili pojave','Radnja od','Radnja do','Radnja ili slijed','Temelj datacije','Opis','Izvor']]
    for d in data['dogadaji']:
        s=periods.get(d['id'],{})
        events.append([d['id'],d['label'],d['section'],d['kind'],d['year'],d['when'],s.get('lo'),s.get('hi'),s.get('when',data['kronologija']['undated'].get(d['id'])),s.get('note'),d['description'],d['source']])
    links=[['Tema','Prvi ID','Drugi ID','Nesigurna veza','Izvor teme']]
    for t in data['teme']:
        for path in t['routes']:
            ids=path.removeprefix('?').split(' ')
            for a,b in zip(ids,ids[1:]):
                links.append([t['title'],a,b,'da' if path.startswith('?') else 'ne',t['source']])
    return {'izvoz/dogadaji.csv':table(events),'izvoz/veze.csv':table(links)}

def validate_claude(data,extra):
    """Provjeri dopune iz mape prijedlog-claude prema glavnim podacima."""
    keys={d['id'] for d in data['dogadaji']}
    def known(group,message):
        check(set(group)<=keys,f'{message} / nepoznate oznake {sorted(set(group)-keys)}')
    check([t['tema'] for t in extra['veze']]==[t['title'] for t in data['teme']],'Teme u veze.json moraju pratiti teme.json')
    for topic,links in zip(data['teme'],extra['veze']):
        described={v['par']:v for v in links['veze']}
        expected={}
        for route in topic['routes']:
            ids=route.removeprefix('?').split(' ')
            for pair in zip(ids,ids[1:]):
                expected[' '.join(pair)]=route.startswith('?')
        check(len(described)==len(links['veze']) and set(described)==set(expected),f"Opisi veza ne odgovaraju temi {topic['title']} / {sorted(set(described)^set(expected))}")
        for pair,v in described.items():
            check(v['opis'] and v['vrsta'] in extra['vrsteVeza'] and v['sigurnost'] in extra['sigurnosti'],f'Neispravna veza {pair}')
            check(not expected[pair] or v['sigurnost']=='otvoreno',f'Nesigurna veza {pair} mora biti otvorena')
    for place in extra['mjesta']:
        known(place['cvorovi'],place['naziv'])
        check(place['uloga'] in ('radnja','zapis','pojava') and abs(place['lat'])<=90 and abs(place['lon'])<=180 and place['km']>=0,f"Provjeri mjesto {place['naziv']}")
    for field in ('mjesta','ljudi'):
        names=[x.get('naziv') or x.get('ime') for x in extra[field]]
        check(len(names)==len(set(names)),f'Ponavlja se naziv u {field}.json')
    for person in extra['ljudi']:
        known(person['cvorovi'],person['ime'])
        check(person['vrsta'] in ('lik','božanstvo','vladar','autor'),f"Provjeri vrstu za {person['ime']}")
    for field in ('kratko','primjerci','kasnijiPrimjerci','poveznice','pojave'):
        known(extra[field],field)
    check(set(extra['pojave'])=={d['id'] for d in data['dogadaji'] if d['kind']=='geo'},'Svaka prirodna pojava treba vrstu')
    sections=[g for c in extra['stupci'] for g in c['skupine']]
    check(sorted(sections)==sorted(set(data['postavke']['groups'])-{'Prirodne pojave'}),'Stupci presjeka moraju obuhvatiti sve skupine')
    for a,b,_ in extra['napomene']:
        known([a,b],'Napomena')

def claude(data):
    """Prijedlog dizajna. Koristi iste podatke i dopune iz prijedlog-claude/podaci."""
    folder='prijedlog-claude/'
    extra=json.loads(read(folder+'podaci/dopune.json'))
    for name in ('veze','mjesta','ljudi','obala'):
        extra[name]=json.loads(read(folder+'podaci/'+name+'.json'))
    validate_claude(data,extra)
    fragments={
        'STIL':read(folder+'stil.css').replace('@@FONT@@',base64.b64encode((BASE/folder/'font/URWGothic-Demi.otf').read_bytes()).decode()),
        'LOGIKA':'\n'.join(p.read_text(encoding='utf-8') for p in sorted((BASE/folder/'js').glob('*.js'))),
        'PODACI':json.dumps({'atlas':data,'claude':extra},ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
    }
    page=re.sub(r'@@([A-Z]+)@@',lambda m:fragments[m.group(1)],read(folder+'stranica.inc'))
    check('@@' not in page,'Nepopunjeno polje u prijedlogu')
    check(not re.search(r'<(?:link|script|img)\b[^>]*\b(?:src|href)\s*=',page,re.I),'Vanjsku ovisnost treba ugraditi u prijedlog')
    return page.encode('utf-8')

def load():
    return {name:json.loads(read('data/'+name+'.json')) for name in NAMES}

def compose(data):
    """Vrati sadržaj svih izgrađenih datoteka bez pisanja na disk."""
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
    return {'atlas-predaja.html':page.encode('utf-8'),'atlas-predaja-claude.html':claude(data),**tables(data)}

def build():
    data=load()
    for name,content in compose(data).items():
        target=BASE/name
        target.parent.mkdir(exist_ok=True)
        target.write_bytes(content)
    output=BASE/'atlas-predaja.html'
    print(f"{output.name} · {len(data['dogadaji'])} čvora · {len(data['teme'])} tema")
    return output

if __name__=='__main__':
    build()
