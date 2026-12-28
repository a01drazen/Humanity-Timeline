"""Provjera dostupnosti ključnih radnji bez mreže u svim trima prijedlozima."""
import os
import sys
sys.dont_write_bytecode=True
from izgradi import compose
from playwright.sync_api import sync_playwright

def check(pg,variant,width):
    loc=pg.locator
    def click(selector):
        loc(selector).first.click()
    def do(action):
        click(f'[data-do="{action}"]')
    def close():
        pg.keyboard.press('Escape')
        loc('dialog').wait_for(state='hidden')
    def fits():
        assert pg.evaluate("document.body.scrollWidth<=innerWidth+1"),pg.url
        assert pg.evaluate("!drawer.open||panel.scrollWidth<=panel.clientWidth+1"),pg.url
    fits()
    if variant==2:
        assert 'Ep o Gilgamešu' in loc('h1').text_content()
        for n in range(7):
            click(f'#gallery [data-do="slide:{n}"]')
            fits()
        click('.zoomObject')
        do('enlarge')
        fits()
        close()
        click('#gallery [data-do="slide:0"]')
    if variant==3:
        for n in range(5):
            click(f'#gallery [data-do="slide:{n}"]')
            fits()
            assert loc('.chapter .primary').get_attribute('data-do')!='topic:-1'
        do('auto')
        do('auto')
        click('.chapter .primary')
        click('dialog [data-do^="route:"]')
        loc('#planet .pin').first.wait_for()
        close()
        click('#gallery [data-do="slide:0"]')
    if variant!=1:
        do('map')
    loc('canvas').first.wait_for()
    pg.wait_for_function('()=>!!relief && !!document.querySelector(".pin.here")')
    fits()
    click('.in')
    click('.out')
    click('.north')
    canvas=loc('canvas').first
    canvas.scroll_into_view_if_needed()
    rect=canvas.bounding_box()
    x=rect['x']+rect['width']*.6
    y=rect['y']+rect['height']*.45
    before=canvas.screenshot()
    pg.mouse.move(x,y)
    pg.mouse.down()
    pg.mouse.move(x-83,y+25,steps=4)
    pg.mouse.up()
    assert before!=canvas.screenshot()
    click('.filters')
    pg.select_option('.name','Ziusudra')
    pg.select_option('.location','nipur')
    assert 'Nipur' in loc('.geoInfo').first.inner_text()
    click('.focus .primary')
    assert 'CBS 10673' in loc('#body').inner_text()
    if variant==1:
        close()
    else:
        do('back')
    assert loc('.name').first.input_value()=='Ziusudra'
    click('.filters')
    click('.clear')
    click('.ok')
    click('.play')
    click('.play')
    pg.select_option('.motif','0')
    assert loc('.rail input').first.get_attribute('max')=='3'
    click('.next')
    if variant!=1:
        close()
    click('.search')
    pg.fill('#query','surupak')
    click('#results [data-do="node:shur"]')
    do('save:shur')
    click('#body [data-do="net:shur"]')
    click('.branches summary')
    assert loc('.branches details[open]').count()==1
    do('back')
    do('back')
    assert loc('#query').input_value()=='surupak'
    with pg.expect_download() as dl:
        do('export')
    assert dl.value.suggested_filename=='atlas-predaja.json'
    close()
    do('saved')
    click('#body [data-do="node:shur"]')
    close()
    do('time')
    pg.select_option('#basis','story')
    assert loc('.ticks button').count()==29
    do('compare')
    assert loc('.pair').count()==5
    pg.select_option('#region','1')
    assert loc('.pair').count()==1
    fits()
    close()
    assert pg.evaluate("""()=>{
      if(links.length!==104||all.length!==72||themes.length!==25)return false;
      return all.every(d=>detail(d).includes(d.source)&&network(d).includes(d.label))
    }""")

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for variant,(file,data) in enumerate(compose(),1):
        assert file.read_bytes()==data,file
        for width in (1366,375):
            pg=browser.new_page(viewport={'width':width,'height':830},offline=True,has_touch=width<500)
            pg.set_default_timeout(4000)
            errors=[]
            pg.on('pageerror',lambda e:errors.append(str(e)))
            pg.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') else None)
            pg.goto(file.resolve().as_uri())
            try:
                check(pg,variant,width)
            finally:
                if errors:print(errors)
            assert not errors,errors
            pg.close()
            print(f'{file.name} · {width}px · OK',flush=True)
    browser.close()
