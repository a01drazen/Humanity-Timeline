"""Neobvezna provjera pomoću paketa Playwright i preglednika Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json
import os
import sys

base=Path(__file__).resolve().parents[1]
target=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else base/'atlas-predaja.html'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None)
    for width in (1280, 375):
        errors=[]
        remote=[]
        page=browser.new_page(viewport={'width':width,'height':960},offline=True,
            color_scheme='dark' if width<500 else 'light',has_touch=width<500,reduced_motion='reduce')
        page.set_default_timeout(4500)
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('request',lambda r:remote.append(r.url) if r.url.startswith(('http:','https:')) else None)
        page.goto(target.as_uri())
        loc=page.locator
        click=lambda selector:loc(selector).first.click()
        data=json.loads(loc('#atlas-data').text_content())
        def fits():
            assert page.evaluate('document.body.scrollWidth<=innerWidth+1'), 'Stranica je preširoka'
        fits()
        click('#mode')
        click('#how')
        assert loc('#manual').is_visible()
        click('#how')
        click('[data-lane="1"][data-chart-hit="noa"]')
        assert 'Noa' in loc('#at-pin').inner_text()
        click('#at-close')
        click('#at-plus')
        assert loc('#at-zoom').inner_text()!='1×'
        click('#at-all')
        loc('#at-same').check()
        assert loc('#at-rank tbody tr').count()>=1
        loc('#at-same').uncheck()
        click('#at-egypt')
        assert 'Unas' in loc('#at-pin').inner_text()
        click('#at-sumer')
        assert loc('#at-kinglist button').count()==8
        click('#at-kinglist button')
        assert 'Alulim' in loc('#at-royal').inner_text()
        click('#at-sumdates')
        click('#at-all')
        # Provjeri sve izbore bez pojedinačnog čekanja na animacije.
        count=page.evaluate("""() => {
          const root=document.getElementById('dvije-crte'),el=id=>root.querySelector('#at-'+id);
          let n=0;
          for(const key of ['dual','net']){
            el(key).click();el('all').click();
            for(const o of el('event').options)if(o.value){
              el('event').value=o.value;el('event').dispatchEvent(new Event('change'));
              if(el('pin').hidden||!el('pindesc').textContent)throw new Error('Opis '+o.value);
              n++;
            }
          }
          el('all').click();
          for(const o of el('topic').options)if(o.value){
            el('topic').value=o.value;el('topic').dispatchEvent(new Event('change'));
            if(!el('info').textContent)throw new Error('Tema '+o.value);
            n++;
          }
          el('all').click();return n;
        }""")
        assert count==2*len(data['dogadaji'])+len(data['teme'])
        click('#at-plot [data-chart-hit="pan"]')
        assert 'Pandorina' in loc('#at-pin').inner_text()
        fits()
        for section,prefix in [('first','pv'),('motifs','mp')]:
            click('[data-open="'+section+'"]')
            for tab in loc('#'+section+' [role=tab]').all():
                tab.click()
                assert loc('#'+tab.get_attribute('aria-controls')).is_visible()
                fits()
            click('#'+prefix+'-t2')
            loc('#'+prefix+'-ussher').check()
        click('#mp-tn')
        assert loc('#mp-theme option').count()==13
        loc('#mp-theme').select_option(index=12)
        loc('#mp-graph [data-node]').first.wait_for()
        click('[data-open="combined"]')
        loc('#v3-plot [data-chart-hit="pan"]').first.wait_for()
        click('#v3-plot [data-chart-hit="pan"]')
        assert 'Pandorina' in loc('#v3-info').inner_text()
        click('[data-open="catalog"]')
        assert loc('#entries article').count()==len(data['dogadaji'])
        loc('#query').fill('surupak')
        assert loc('#entries article').count()>0
        with page.expect_download() as dl:
            click('#save-json')
        assert json.loads(dl.value.path().read_text(encoding='utf-8'))==data
        click('#entries article button')
        assert loc('#at-pin').is_visible()
        fits()
        assert not errors and not remote,(errors,remote)
        print(f'{width}px · {count} odabira, kartice, zoom, pretraga i JSON rade bez mreže.')
        page.close()
    browser.close()
