"""Provjeri izvedenu datoteku i istraživanje karte bez mreže."""
from pathlib import Path
import os
import sys

sys.dont_write_bytecode = True
from izgradi import compose, ROOT

target = ROOT / 'atlas-codex.html'
assert target.read_bytes() == compose(), 'Pokreni python3 codex/izgradi.py'
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for width in (1280, 375, 320):
        pg = browser.new_page(viewport={'width':width, 'height':860}, offline=True, has_touch=width < 500)
        errors = []
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.on('request', lambda r: errors.append(r.url) if r.url.startswith('http') else None)
        pg.set_default_timeout(3500)
        pg.goto(target.as_uri())
        el = pg.locator
        def goto(route):
            pg.goto(target.as_uri() + '#' + route)
            pg.wait_for_function("route=> page===(route.split('/')[0].split('?')[0])", arg=route)
        def fits():
            assert pg.evaluate('document.body.scrollWidth <= innerWidth + 1'), (width,pg.url)
        fits()
        pg.click('[data-shift="1"]')
        assert 'Sumer' in el('#hero').inner_text()
        pg.click('[data-shift="-1"]')
        pg.click('#hero a[href^="#karta"]')
        el('#stage').wait_for()
        assert el('[data-place]').count()==4
        pg.click('#next')
        assert el('#step').input_value() == '1'
        pg.click('#allTimes')
        pg.click('[data-place="niniva"]')
        assert 'Gilgameš' in el('#side').inner_text()
        pg.click('.follow summary')
        pg.click('.follow a[href*="id=noa"]')
        pg.wait_for_function("()=>document.getElementById('side').innerText.includes('Ararat')")
        pg.click('nav a[href="#karta"]')
        pg.wait_for_function("()=>document.querySelectorAll('[data-place]').length===35")
        pg.select_option('#region','6')
        pg.wait_for_timeout(120)
        canvas=el('#earth')
        canvas.scroll_into_view_if_needed()
        # Položaj izračunaj istom projekcijom za Gvatemalu u Srednjoj Americi.
        point=pg.evaluate('''()=>{
            const c=document.querySelector('canvas'), w=c.clientWidth,h=c.clientHeight;
            const cy=(h-(w<560?48:27))/2;
            const proj=d3.geoOrthographic().translate([w/2,cy]).rotate([95,-17]).scale(Math.min(w*.45,cy-14)*6);
            return proj([-91.2,15]);
        }''')
        canvas.click(position=dict(zip(['x','y'],point)))
        assert 'Popol Vuh' in el('#side').inner_text()
        pg.click('#reset')
        pg.click('#play')
        assert int(el('#step').input_value()) > 0
        pg.click('#play')
        pg.click('#allTimes')
        pg.click('#plus')
        pg.click('#minus')
        pg.click('#reset')
        canvas = el('canvas')
        canvas.scroll_into_view_if_needed()
        rect = canvas.bounding_box()
        x,y = rect['x']+rect['width']/2,rect['y']+rect['height']/2
        before=canvas.screenshot()
        pg.mouse.move(x,y)
        pg.mouse.down()
        pg.mouse.move(x-100,y+25,steps=5)
        pg.mouse.up()
        assert canvas.screenshot()!=before
        pg.select_option('#f-ime','Ziusudra')
        pg.click('[data-place="nipur"]')
        fits()
        pg.reload()
        assert el('#f-ime').input_value()=='Ziusudra'
        assert 'Nipur' in el('#side h3').inner_text()
        pg.select_option('#f-os','radnja')
        assert el('[data-place]').count()==0
        pg.click('#search')
        pg.fill('#query','surupak')
        pg.click('#hits a[href*="mjesto=surupak"]')
        pg.wait_for_function("()=>document.querySelector('#side h3').innerText==='Šurupak'")
        pg.click('#side a[href="#zapis/shur"]')
        pg.click('.save')
        pg.click('#saved')
        pg.click('#app a[href="#zapis/shur"]')
        el('[aria-pressed="true"]').wait_for()
        goto('katalog')
        assert el('#list .row').count()==72
        pg.fill('#f-pojam','gilgames')
        assert el('#list .row').count()>0
        with pg.expect_download() as dl:
            pg.click('#download')
        assert dl.value.suggested_filename=='atlas-podaci.json'
        goto('usporedba')
        for area,counts in [('',[0,3,4,5,8,17]), ('ista',[0,1,1,1,1,3])]:
            pg.select_option('#f-regija',area)
            for years,n in zip((0,50,100,150,250,500),counts):
                pg.select_option('#f-prag',str(years))
                assert el('.pair').count()==n
        for route in ['vrijeme','teme','kulture','osoba/Odin','o-atlasu','mreza/gil','zapis/king','tema/0']:
            goto(route)
            fits()
        checks=pg.evaluate("""()=>{
            const bad=[];
            for(const d of nodes){
              for(const html of [record(d),network(d)]){
                app.innerHTML='<div class="wrap inner">'+html+'</div>';
                if(!app.querySelector("h1")||document.body.scrollWidth>innerWidth+1)bad.push(d.id);
              }
            }
            topics.forEach((t,i)=>{
              app.innerHTML='<div class="wrap inner">'+topic(i)+'</div>';
              if(document.body.scrollWidth>innerWidth+1)bad.push(t.title);
            });
            return [bad,edges.filter(e=>e.note).length];
        }""")
        assert checks==[[],104], checks
        assert not errors, errors
        print(f'{width} px · globus, vrijeme, veze, pretraga, spremanje i izvoz rade bez mreže')
        pg.close()
    browser.close()
