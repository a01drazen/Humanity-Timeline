<div id="mreza-predaja" lang="hr">
  <h2>Gdje se susreću drevne priče?</h2>
  <div class="nav nav-pills viz-row" role="tablist" aria-label="Usporedne vremenske crte i predaje">
    <button type="button" class="nav-link active" role="tab" aria-selected="true" id="mp-tn" aria-controls="mp-pn">Mreža</button>
    <button type="button" class="nav-link" role="tab" aria-selected="false" id="mp-td" aria-controls="mp-pd">Radnja i zapis</button>
    <button type="button" class="nav-link" role="tab" aria-selected="false" id="mp-t0" aria-controls="mp-p0">Led i more</button>
    <button type="button" class="nav-link" role="tab" aria-selected="false" id="mp-t1" aria-controls="mp-p1">Povijest</button>
    <button type="button" class="nav-link" role="tab" aria-selected="false" id="mp-t2" aria-controls="mp-p2">Od Adama do Noe</button>
    <button type="button" class="nav-link" role="tab" aria-selected="false" id="mp-t3" aria-controls="mp-p3">Potopi</button>
    <button type="button" class="nav-link" role="tab" aria-selected="false" id="mp-t4" aria-controls="mp-p4">Veze</button>
  </div>
  <section id="mp-pn" role="tabpanel" aria-labelledby="mp-tn">
    <div class="viz-controls">
      <label class="form-label">Tema<select class="form-select" id="mp-theme"></select></label>
      <label class="form-label">Istakni izvor ili motiv<select class="form-select" id="mp-node"></select></label>
    </div>
    <div class="mp-gap text-small" id="mp-range"></div>
    <div id="mp-graph"></div>
    <div class="mp-key text-small" id="mp-legend"></div>
    <div class="mp-gap" aria-live="polite"><div id="mp-note"></div><div id="mp-source" class="text-small text-muted"></div></div>
    <div id="mp-near" class="viz-row mp-space"></div>
  </section>
  <section id="mp-pd" role="tabpanel" aria-labelledby="mp-td" hidden>
    <h3>Koliko se daleko u prošlost vraćaju priče?</h3>
    <div class="text-small">Otvoreni krug označava vrijeme prema predaji ili kasnijem računu. Ljubičasta oznaka prikazuje kada je nastao tekst ili njegov dio.</div>
    <div id="mp-dual" class="mp-gap"></div>
    <div class="text-small text-muted mp-gap">Datumi radnje nisu arheološki potvrđeni. Za Enoka i Nou prikazan je Ussherov račun iz 1650. Početak Kali juge je kalendarska epoha, a godina rata ostaje nepoznata.</div>
    <h3 class="mp-space">U kojim se razdobljima motivi pojavljuju u tekstovima?</h3>
    <div class="text-small text-muted">Točke označavaju odabrane primjere, a trake razmak između njih. Za tekstove oblikovane stoljećima označena je približna sredina razdoblja.</div>
    <div id="mp-spans" class="mp-gap"></div>
    <h3 class="mp-space">Kad se priča odvija, a kad je zapisana?</h3>
    <div class="text-small text-muted">Vrijeme radnje slijedi pripovijest. Datumi se odnose na nastanak, obradu ili prijepis navedenog teksta.</div>
    <table class="table table-sm mp-comparison" aria-label="Drevni događaji i kasniji izvori">
      <thead><tr><th>Vrijeme radnje</th><th>Tekst ili primjerak</th><th>Što pripovijeda</th></tr></thead>
      <tbody id="mp-texts"></tbody>
    </table>
  </section>
  <section id="mp-p0" role="tabpanel" aria-labelledby="mp-t0" hidden>
    <h3>Afrika · <i>Homo sapiens</i> prije oko 300 000 godina</h3>
    <div class="text-small text-muted">Smithsonian, Human Origins · Od otapanja ledenih pokrova do prvih zapisa o potopu</div>
    <div class="mp-space" id="mp-pre"></div>
    <div class="text-small mp-gap">Perzijski zaljev · Rekonstrukcija pomicanja obale prema K. Lambecku (1996.). Datumi su približni. Ne postoji potvrđena veza s određenom pričom o potopu.</div>
  </section>
  <section id="mp-p1" role="tabpanel" aria-labelledby="mp-t1" hidden>
    <div id="mp-his"></div>
    <div class="text-muted text-small mp-gap">Datumi su približni. Za tekstove je označeno vrijeme oblikovanja ili navedenog primjerka. Strelica označava nastavak nakon 1882.</div>
  </section>
  <section id="mp-p2" role="tabpanel" aria-labelledby="mp-t2" hidden>
    <h3>Eden, Enok i potop u Knjizi Postanka</h3>
    <div class="text-small">Eden (Post 2–3) → Šetovo rodoslovlje (5) → potop (6–9) → Babilonska kula (11)</div>
    <div class="mp-gap">
      <label class="form-check form-switch"><input id="mp-ussher" type="checkbox" class="form-check-input"><span class="form-check-label">Usporedi s piramidama prema Ussherovu računu iz 1650.</span></label>
    </div>
    <div class="text-small mp-gap" id="mp-assumption"></div>
    <div class="mp-gap" id="mp-gen"></div>
    <div class="text-small text-muted mp-gap" id="mp-gen-source"></div>
  </section>
  <section id="mp-p3" role="tabpanel" aria-labelledby="mp-t3" hidden>
    <h3>Priče o velikim vodama</h3>
    <div class="text-small text-muted">Usporedba motiva · Redoslijed unutar priče, bez zajedničkog datuma</div>
    <table class="table table-sm mp-comparison" aria-label="Junaci, način spašavanja i završetak u sedam predaja o potopu">
      <thead><tr><th>Izvor i lik</th><th>Upozorenje i spas</th><th>Nakon poplave</th></tr></thead>
      <tbody>
        <tr><td><strong>Ziusudra</strong><div class="text-small text-muted">Sumer · Priča o potopu, C–E</div></td><td>Kralj se spašava u velikom brodu. Oluja traje sedam dana i noći.</td><td>Životinje izlaze. An i Enlil daju mu vječni život u Dilmunu.</td></tr>
        <tr><td><strong>Atrahasis</strong><div class="text-small text-muted">Babilon · Ep o Atrahasisu, III</div></td><td>Enki upozorava junaka. On priprema brod od drveta i trske.</td><td>Atrahasis prinosi žrtvu. Bogovi ograničavaju rast čovječanstva.</td></tr>
        <tr><td><strong>Utnapištim</strong><div class="text-small text-muted">Ep o Gilgamešu, XI</div></td><td>Ea upozorava junaka. Dok oluja počinje, Anunaki podižu baklje.</td><td>Brod staje na planini. Junak pušta golubicu, lastavicu pa gavrana.</td></tr>
        <tr><td><strong>Noa</strong><div class="text-small text-muted">Hebrejska Biblija · Post 6–9</div></td><td>Bog nalaže gradnju arke. Noa spašava obitelj i životinje.</td><td>Gorje Ararat. Noa pušta gavrana pa golubicu. Duga je znak saveza.</td></tr>
        <tr><td><strong>Deukalion i Pira</strong><div class="text-small text-muted">Grčka · Pseudo-Apolodor, Biblioteka 1.7.2</div></td><td>Prometej savjetuje sinu da napravi drvenu škrinju. Par pluta devet dana i noći.</td><td>Pristaju na Parnasu. Od kamenja koje bacaju iza sebe nastaju ljudi.</td></tr>
        <tr><td><strong>Manu</strong><div class="text-small text-muted">Indija · Šatapatha Brahmana 1.8.1</div></td><td>Riba koju je Manu othranio upozorava ga. Za njezin rog veže brod.</td><td>Riba ga vodi na sjevernu planinu. Ondje brod veže za stablo.</td></tr>
        <tr><td><strong>Nuh</strong><div class="text-small text-muted">Islam · Kur’an, Hud 11,36–48</div></td><td>Allah nalaže gradnju lađe. Nuhov sin uzda se u planinu, no val ga odnosi.</td><td>Voda se povlači. Lađa se zaustavlja na Džudiju.</td></tr>
        <tr><td><strong>Xisouthros</strong><div class="text-small text-muted">Beros · Babilonska povijest, fr. 4b</div></td><td>Nakon poplave tri puta pušta ptice s broda.</td><td>Drugi se put vraćaju blatnih nogu. Treći se put ne vraćaju.</td></tr>
        <tr><td><strong>Manu i mudraci</strong><div class="text-small text-muted">Mahabharata III</div></td><td>Riba upozorava Manua. S njim na brod ulazi sedam mudraca. Nose sjemenje.</td><td>Brod stiže do planine. Riba objavljuje da je Brahma.</td></tr>
        <tr><td><strong>Yu</strong><div class="text-small text-muted">Kina · Mencije, 3A.4 i 3B.9</div></td><td>Voda prekriva zemlju. Yu prokopava putove za rijeke.</td><td>Vode otječu u more, a ljudi ponovno mogu obrađivati zemlju.</td></tr>
        <tr><td><strong>Bergelmir i žena</strong><div class="text-small text-muted">Island · Prozna Edda, Gylfaginning 7</div></td><td>Iz rana ubijenog Ymira poteče krv koja preplavi svijet mraznih divova.</td><td>Par preživljava. Od njih, prema priči, potječu novi naraštaji divova.</td></tr>
        <tr><td><strong>Drveni ljudi</strong><div class="text-small text-muted">Maje K’iche’ · Popol Vuh</div></td><td>Drveni ljudi zaboravljaju svoje tvorce. Potop i pobuna životinja uništavaju njihov svijet.</td><td>U kasnijem stvaranju ljudi su oblikovani od kukuruza.</td></tr>
        <tr><td><strong>Tata i Nene</strong><div class="text-small text-muted">Nahua · Legenda o suncima</div></td><td>Na kraju četvrtog Sunca par se po božanskoj uputi sklanja u izdubljeno deblo.</td><td>Deblo se nasuče. Tekst kaže da se ljudi pogođeni potopom pretvaraju u ribe.</td></tr>
      </tbody>
    </table>
    <div class="text-small text-muted mp-gap">Kršćanstvo preuzima Postanak u Stari zavjet. Isus se u Mt 24,37–39 poziva na Noine dane.</div>
  </section>
  <section id="mp-p4" role="tabpanel" aria-labelledby="mp-t4" hidden>
    <h3>Citati, sličnosti i hipoteze</h3>
    <table class="table table-sm mp-comparison" aria-label="Usporedba izravnih citata, istih likova i sličnih motiva">
      <thead><tr><th>Vrsta veze</th><th>Tekstovi</th><th>Dodirna točka</th></tr></thead>
      <tbody>
        <tr><td>Izričita usporedba</td><td><strong>Noa i Lot</strong><div class="text-small text-muted">Post 6–9 i 19 · Lk 17,26–30 · 2 Pt 2,4–8</div></td><td>Luka uspoređuje iznenadnu propast u dane Noe i Lota. Druga Petrova poslanica uz ta dva prizora navodi i kažnjene anđele.</td></tr>
        <tr><td>Izravan citat</td><td><strong>Enok i Novi zavjet</strong><div class="text-small text-muted">1 Enok 1,9 · Jud 14–15</div></td><td>Judina poslanica citira proročanstvo iz Prve knjige o Enoku.</td></tr>
        <tr><td>Imenovan izvor</td><td><strong>Josip Flavije i Beros</strong><div class="text-small text-muted">Židovske starine I, 91–93</div></td><td>Flavije spominje Berosa kad govori o ostacima lađe. Ne kaže da je od njega preuzeo pojedinost o blatu.</td></tr>
        <tr><td>Sličnost u književnosti</td><td><strong>Atlantida i Dvaraka</strong><div class="text-small text-muted">Timej 25d · Mahabharata XVI</div></td><td>U jednoj priči nestaje otok, u drugoj more prekriva grad. Sličan završetak ne dokazuje da opisuju isto mjesto.</td></tr>
        <tr><td>Nepotvrđena identifikacija</td><td><strong>Sodoma i Gomora</strong><div class="text-small text-muted">Post 19 · B. MacDonald, East of the Jordan · Scientific Reports, 24. 4. 2025.</div></td><td>Nalazišta nisu pouzdano identificirana. Časopis je povukao članak koji je razaranje Tall el-Hammama pripisao eksploziji kozmičkog tijela u atmosferi.</td></tr>
        <tr><td>Arheološka hipoteza</td><td><strong>Potopljena oaza</strong><div class="text-small text-muted">J. Rose, Current Anthropology, 2010.</div></td><td>Nekadašnje kopno u Perzijskom zaljevu možda je bilo pogodno za naseljavanje. Opseg naselja i veza s predajama ostaju otvoreni.</td></tr>
        <tr><td>Sporno povezivanje</td><td><strong>Yu i Žuta rijeka</strong><div class="text-small text-muted">Wu i sur., Science, 2016. · rasprava 2017.</div></td><td>Za poplavu u klancu Jishi predložena je godina oko 1920. pr. Kr. Povezivanje s Yuom i početkom dinastije Xia ostaje sporno.</td></tr>
        <tr><td>Moderna spekulacija</td><td><strong>Atlantida kao ishodište</strong><div class="text-small text-muted">I. Donnelly, Atlantis, 1882. · Harvard CSWR</div></td><td>Donnelly je tvrdio da civilizacije imaju zajedničko atlantsko podrijetlo. Arheologija to nije potvrdila.</td></tr>
        <tr><td>Isto ime</td><td><strong>Anunaki i potop</strong><div class="text-small text-muted">Gudeini natpisi · Gilgameš XI</div></td><td>Ime skupine mezopotamskih bogova pojavljuje se u natpisima, a poslije i u prizoru oluje u epu.</td></tr>
        <tr><td>Razrada priče</td><td><strong>Božji sinovi i Stražari</strong><div class="text-small text-muted">Post 6,1–4 · 1 Enok 6–16</div></td><td>Enokova knjiga razvija kratki biblijski prizor u priču o silasku anđela, divovima i nasilju prije potopa.</td></tr>
        <tr><td>Srodan motiv</td><td><strong>Eden i vrt u Kur’anu</strong><div class="text-small text-muted">Post 2–3 · Kur’an 2,35–38</div></td><td>Adam, njegova žena, zabranjeno stablo i izlazak iz vrta. U tom kur’anskom odlomku vrt se ne naziva Edenom.</td></tr>
        <tr><td>Kasnije tumačenje</td><td><strong>Enok i Idris</strong><div class="text-small text-muted">Post 5,21–24 · Kur’an 19,56–57</div></td><td>Bog uzima Enoka, a Idrisa uzdiže. Dio islamske predaje poistovjećuje ih. Kur’an ga zove Idris.</td></tr>
        <tr><td>Sličan motiv</td><td><strong>Dilmun i Eden</strong><div class="text-small text-muted">Enki i Ninhursag · Post 2–3</div></td><td>Oba su mjesta idealizirana. U sumerskoj priči o potopu Ziusudra stiže u Dilmun nakon potopa, dok je Eden na početku Postanka.</td></tr>
        <tr><td>Slična podjela vremena</td><td><strong>Kraljevi i patrijarsi</strong><div class="text-small text-muted">Sumerski popis kraljeva · Post 5–11</div></td><td>Potop dijeli priču na dva doba. U Sumeru su iznimno duge vladavine, a u Postanku ljudski životi.</td></tr>
        <tr><td>Različiti počeci</td><td><strong>Grčka i Postanak</strong><div class="text-small text-muted">Heziod, Teogonija · Post 1</div></td><td>Heziod opisuje nastanak svijeta i naraštaje bogova. U Postanku jedan Bog stvara svijet.</td></tr>
      </tbody>
    </table>
  </section>
</div>
<style>
#mreza-predaja{--pv:var(--font-size-base);width:100%;container-type:inline-size}
#mreza-predaja .nav{margin-block:calc(var(--pv)*.5) var(--pv)}
#mreza-predaja .mp-gap{margin-top:calc(var(--pv)*.5)}
#mreza-predaja .mp-space{margin-top:var(--pv)}
#mreza-predaja .mp-tip{display:grid;gap:calc(var(--pv)*.75);grid-template-columns:minmax(0,2fr) minmax(0,3fr);align-items:center}
#mreza-predaja .mp-key{display:flex;align-items:center;flex-wrap:wrap;column-gap:var(--pv);row-gap:calc(var(--pv)*.25);margin-block:calc(var(--pv)*.625) calc(var(--pv)*.25)}
#mreza-predaja .mp-key>span{display:inline-flex;align-items:center;gap:calc(var(--pv)*.4)}
#mreza-predaja .mp-key i{display:inline-block;width:10px;height:10px;background:var(--viz-series-2);border-radius:50%}
#mreza-predaja i.mp-book{background:var(--viz-series-5);border-radius:1px;transform:rotate(45deg)}
#mreza-predaja i.mp-era{background:var(--viz-series-1);width:20px;height:9px;border-radius:2px}
#mreza-predaja i.mp-nature{background:var(--viz-series-6);clip-path:polygon(50% 0,100% 100%,0 100%);border-radius:0;width:13px;height:12px}
#mreza-predaja i.mp-story{background:var(--viz-series-5);width:20px;height:9px;border-radius:2px}
#mreza-predaja i.mp-water{background:var(--viz-series-6);width:3px;height:14px;border-radius:0}
#mreza-predaja .mp-svg{display:block;width:100%;font-variant-numeric:tabular-nums}
#mreza-predaja .mp-svg text{font-size:12px;fill:var(--foreground);font-weight:400}
#mreza-predaja .mp-svg .mp-ink{font-weight:500}
#mreza-predaja .mp-net{display:block;width:100%}
#mreza-predaja .mp-net text{font-size:12px;fill:var(--foreground);font-weight:400}
#mreza-predaja .mp-net .mp-em{font-weight:500}
#mreza-predaja #mp-legend i{border-radius:0;height:2px;width:22px;background:var(--foreground)}
#mreza-predaja #mp-legend .mp-dash{background:repeating-linear-gradient(90deg,var(--foreground) 0 4px,transparent 4px 8px)}
#mreza-predaja #mp-graph{margin-block:calc(var(--pv)*.5)}
#mreza-predaja .mp-comparison{table-layout:fixed;width:100%;margin-block-start:calc(var(--pv)*.5)}
#mreza-predaja .mp-comparison :is(td,th){vertical-align:top;overflow-wrap:anywhere}
#mreza-predaja .mp-comparison th:first-child{width:25%}
#mreza-predaja .mp-comparison th:nth-child(2){width:34%}
#mreza-predaja .mp-comparison strong{font-weight:500}
@container (max-width:550px){
  #mreza-predaja .mp-tip{grid-template-columns:minmax(0,1fr);gap:calc(var(--pv)*.375)}
  #mreza-predaja .mp-comparison thead{display:none}
  #mreza-predaja .mp-comparison,#mreza-predaja .mp-comparison tbody,#mreza-predaja .mp-comparison tr,#mreza-predaja .mp-comparison td{display:block}
  #mreza-predaja .mp-comparison tr{padding-block:calc(var(--pv)*.5)}
  #mreza-predaja .mp-comparison tr td{border:0;padding:0}
  #mreza-predaja .mp-comparison tr+tr{border-top:1px solid var(--border)}
  #mreza-predaja .mp-comparison tr td+td{margin-top:calc(var(--pv)*.25)}
}
</style>
<script>
(()=>{
const root=document.getElementById('mreza-predaja');
const el=id=>root.querySelector('#mp-'+id);
const R=(name,k,a,b,date,note,ref,focus)=>({name,k,a,b:b??a,date,note,ref,focus:focus??Math.round((a+(b??a))/2)});
const pre=[
 R('Porast razine mora','nature',-14550,-6250,'14 550–6250','Glavna faza otapanja ledenih pokrova trajala je tisućljećima. Brzina porasta mora mijenjala se.','Lambeck i sur., PNAS, 2014.'),
 R('Mlađi drijas','nature',-10900,-9700,'10 900–9700','Na području sjevernog Atlantika privremeno se vratila hladnija klima.','Grenlandske ledene jezgre · Nature Communications'),
 R('Eynan · Levant','era',-10000,-8200,'10 000–8200','Natufijski lovci i sakupljači grade kuće u blizini izvora vode.','Met · Eynan / Ain Mallaha'),
 R('Göbekli Tepe','era',-9600,-8200,'9600–8200','U vrijeme gradnje monumentalnih kamenih krugova u Anatoliji ljudi već žive u Eynanu. Razina mora i dalje raste.','UNESCO · Göbekli Tepe',-8600),
 R('Jerihon · zid i kula','site',-9000,-7000,'9.–8. tisućljeće','U ovom razdoblju Jerihon je već veliko stalno naselje. Zid i kula svjedoče o organiziranoj gradnji.','UNESCO · Tell es-Sultan'),
 R('Çatalhöyük · istok','era',-7400,-6200,'7400–6200','Na istočnom brežuljku ostalo je osamnaest slojeva naseljavanja, s reljefima i zidnim slikama.','UNESCO · Çatalhöyük'),
 R('Cunami Storegga','nature',-6200,null,'oko 6200.','Odron pod morem uz Norvešku izaziva cunami koji dopire do Škotske. Riječ je o regionalnoj katastrofi.','British Geological Survey · Storegga'),
 R('Butmir · figurina','site',-4800,null,'oko 4800.','Keramička glava iz Butmira kod Sarajeva starija je od Keopsove piramide za oko 2200 godina.','Zemaljski muzej BiH · Butmirska figurina ljudske glave'),
 R('Uruk · rano pismo','book',-3200,null,'oko 3200.','U velikom gradu na jugu Mezopotamije nastaju rani slikovni zapisi, preteče klinastog pisma.','Met · Uruk, The First City')
];
const his=[
 pre[8],
 R('Sumerski gradovi','era',-2900,-2350,'2900–2350','U ranodinastičkom razdoblju na jugu Mezopotamije vladaju gradovi-države. U to se doba grade i piramide u Gizi.','Met · The Akkadian Period'),
 R('Kiš · tragovi poplava','nature',-2900,null,'oko 2900.','U Kišu su pronađeni nanosi iz više poplava. Sami nanosi ne otkrivaju koju bi poplavu neki ep mogao opisivati.','R. L. Raikes, Iraq 28, 1966.'),
 R('Egipat · Staro kraljevstvo','era',-2650,-2130,'2650–2130','U ovom se razdoblju grade piramide u Gizi i pojavljuju najstariji poznati Tekstovi piramida u Sakari.','Met · Egypt in the Old Kingdom',-2500),
 R('Gradovi doline Inda','era',-2600,-1900,'2600–1900','Urbana faza civilizacije Harappe i Mohendžo Dara preklapa se s gradnjom u Gizi i razvojem sumerskih gradova.','J. M. Kenoyer · Measuring the Harappan World',-2500),
 R('Keopsova piramida','site',-2589,-2566,'oko 2570.','Dok se u Gizi gradi Velika piramida, u Sumeru i dolini Inda već postoje razvijeni gradovi.','Egipatsko ministarstvo starina · Giza',-2570),
 R('Stonehenge · kameni krug','site',-2500,null,'oko 2500.','Središnji kameni sklop nastaje približno stoljeće nakon Keopsove piramide. Prvi zemljani radovi na lokalitetu stariji su.','English Heritage · Building Stonehenge'),
 R('Tekstovi piramida','book',-2375,-2345,'oko 2360.','Najstariji poznati Tekstovi piramida nalaze se u Unasovoj piramidi u Sakari, oko dva stoljeća poslije Keopsa.','Egipatsko ministarstvo starina · Unas'),
 R('Anunaki · natpisi','book',-2150,-2125,'oko 2150.','Gudeini natpisi u Lagašu među prvim su poznatim spomenima imena Anuna za skupinu mezopotamskih bogova.','ORACC · Anunna / Met · Gudea',-2140),
 R('Sumerski popis kraljeva','book',-1800,null,'oko 1800.','Glinena prizma dijeli kraljeve na one prije i poslije potopa. Na njoj se miješaju mit i povijest.','Oxford, Ashmolean Museum · AN1923.444'),
 R('Atrahasis · potop','book',-1646,-1626,'17. st.','Na starobabilonskim pločicama Enki upozorava Atrahasisa da se pripremi za potop. To je datum primjerka priče.','Rosetta 27 · Mosleth King / TheTorah · Atrahasis'),
 R('Ziusudra · potop','book',-1600,null,'oko 1600.','Na sačuvanoj sumerskoj pločici iz Nipura Ziusudra spašava životinje i ljude. Starost usmene predaje ostaje nepoznata.','Oxford, ETCSL 1.7.4 · Rosetta 27'),
 R('Tera · erupcija vulkana','nature',-1609,-1560,'oko 1600.','Jedna procjena smješta erupciju Santorinija između 1609. i 1560. pr. Kr. Blizina datumu pločice ne utvrđuje uzrok priče.','S. Manning · Cornell, 2022.'),
 R('Indija · usmena Rigveda','verse',-1500,-1000,'1500–1000','Naraštaji pjesnika usmeno oblikuju zbirku vedskih himni. Raspon se odnosi na sastavljanje stihova.','J. Whitaker · Oxford Bibliographies'),
 R('Slom brončanog doba','site',-1200,null,'oko 1200.','U istočnom Sredozemlju propada više središta moći, među njima mikenske palače i Hetitsko Carstvo.','A. Killebrew · Met, Assyria to Iberia'),
 R('Heziod · Teogonija','book',-700,null,'oko 700.','Grčki ep o postanku svijeta i naraštajima bogova nastaje otprilike u doba poznate ninivske pločice o potopu.','Hrvatska enciklopedija · Teogonija'),
 R('Gilgameš · pločica XI','book',-699,-600,'7. st.','Na ninivskom primjerku Utnapištim pripovijeda o potopu, Anunakima i pticama. Sam je ep stariji od primjerka.','British Museum · K.3375'),
 R('Babilonsko sužanjstvo','era',-587,-539,'587–539','Nakon pada Jeruzalema dio stanovništva Jude živi u Babiloniji. To je važan kontekst za oblikovanje Postanka.','Hrvatska enciklopedija · Babilonsko sužanjstvo'),
 R('Postanak · Eden i Noa','verse',-600,-400,'6.–5. st.','Važne faze sastavljanja i spajanja starijih tekstova. Točan tijek je sporan. Eden, Enok i Noa pripadaju vremenu radnje.','New Oxford Annotated Bible · Uvod u Postanak',-490),
 R('Židovstvo · Drugi hram','era',-515,70,'515 pr. Kr. – 70.','U doba Drugog hrama nastaju židovski spisi o Enoku i prve kršćanske zajednice. Hram je razoren 70. godine.','Boston University · Second Temple Period',-200),
 R('Deukalion i Pira · Pindar','book',-470,null,'5. st.','Pindar pjeva o paru koji silazi s Parnasa i od kamenja stvara ljude. Potpuniji opis potopa čuva kasnija Biblioteka.','Pindar · Olimpijska oda 9'),
 R('1 Enok · Knjiga Stražara','book',-250,null,'3. st.','Prvi dio zbirke o Enoku, poglavlja 1–36, govori o Stražarima i divovima prije potopa. Ostali su dijelovi nastajali zasebno.','With Letters of Light · Knjiga Stražara'),
 R('Budizam · Ašokin stup','site',-249,null,'249.','Ašokin stup u Lumbiniju svjedoči o hodočašću u Budino rodno mjesto. U isto vrijeme nastaje Knjiga Stražara.','UNESCO · Lumbini'),
 R('Enok · svitak iz Kumrana','book',-200,-150,'200–150','Aramejski prijepis 4Q201 sačuvan je u fragmentima. Njegov datum i vrijeme sastavljanja knjige različiti su podaci.','Library of Congress · The Enoch Scroll, 4Q201'),
 R('Kršćanstvo','open',30,700,'od oko 30.','Prve zajednice Isusovih sljedbenika nastaju u židovskom okruženju. Jeruzalemski Drugi hram još postoji.','Boston College · Introduction to the Gospels',30),
 R('Novi zavjet · Pavao','book',50,59,'50-e godine','Pavlove poslanice ubrajaju se u najranije novozavjetne spise. Drugi novozavjetni spis, Judina poslanica, citira Enoka.','Boston College · Jud 14–15'),
 R('Bizant','open',330,700,'od 330.','Konstantinopol postaje prijestolnicom. Istočno Rimsko Carstvo postoji i u vrijeme pojave islama.','Met · Art of the Islamic World, Chronology',330),
 R('Islam · kur’anske objave','book',610,632,'610–632','Prema islamskoj predaji Muhammed prima objave od 610. do 632. godine. Kur’an govori o Ademu, Idrisu i Nuhu.','Met · The Birth of Islam / Kur’an 2, 19 i 11',622),
 R('Islam nakon Hidžre','open',622,700,'od 622.','Muhammed i njegovi sljedbenici sele iz Meke u Medinu. Ta je godina početak islamskog računanja vremena. U isto vrijeme postoje Bizant i brojne kršćanske zajednice.','Met · The Birth of Islam',622)
];
const gulf=R('Perzijski zaljev','nature',-12000,-4000,'12 000–4000','More postupno ulazi preko Hormuškog tjesnaca. Tijekom približno osam tisuća godina obala se pomiče do blizine današnjeg položaja.','K. Lambeck · Earth and Planetary Science Letters 142, 1996.',-9550);
pre.push(gulf,
 R('Hormuški tjesnac','nature',-12000,null,'oko 12 000.','Prema rekonstrukciji, vodeni prolaz nastaje prije oko 14 000 godina.','Lambeck, 1996.'),
 R('Zaljev · središnji dio','nature',-10550,null,'oko 10 550.','More počinje prodirati u središnju udubinu zaljeva. Istodobno na sjevernom Atlantiku traje mlađi drijas.','Lambeck, 1996.'),
 R('Zaljev · zapadni dio','nature',-9550,null,'oko 9550.','Voda prodire na zapad približno tisuću godina kasnije. U Anatoliji tada započinje gradnja na Göbekli Tepeu.','Lambeck, 1996. · UNESCO'),
 R('Doggerland · otoci','nature',-5000,null,'oko 5000.','Dijelovi nekadašnjeg kopna između Britanije i kontinenta mogli su još tada biti iznad mora, dugo nakon cunamija Storegga.','Sveučilište Warwick · sedimentna DNK'),
 R('Zaljev · obala','nature',-4050,null,'oko 4050.','More se približava današnjoj obali. Prije poznatog prijepisa Atrahasisa proći će još oko 2400 godina.','Lambeck, 1996. · Rosetta 27'),his[2],his[9],his[10],his[11]);
pre.sort((a,b)=>a.a-b.a);
for(const r of his){
 if(r.k==='open')r.b=1882;
 if(r.name==='Bizant'){r.k='era';r.b=1453;r.date='330–1453';}
}
his.push(
 R('Egipat · Nebeska krava','book',-1330,null,'14. st.','U Tutankamonovoj grobnici sačuvan je jedan od zapisa. Ra šalje božicu da kazni ljude, a zatim spašava preživjele.','Knjiga nebeske krave · Tutankamonovo svetište'),
 R('Homer · Ilijada','book',-750,null,'8. st.','Ep o Trojanskom ratu smješta radnju u davniju herojsku prošlost. Pojedine se pojedinosti ne mogu izjednačiti s arheološkim nalazima u Troji.','Homer · Ilijada / Santa Fe Institute'),
 R('Mahabharata','verse',-400,400,'400 pr. Kr. – 400.','Okvirno razdoblje oblikovanja sanskrtskog epa. Rat na Kurukšetri, Manuov potop i nestanak Dvarake tri su različite epizode.','Oxford Bibliographies · Mahābhārata / Getty',-250),
 R('Platon · Atlantida','book',-360,null,'oko 360.','U dijalozima Timej i Kritija rat s Atlantidom zbiva se devet tisuća godina prije Solona. To je kronologija priče.','Platon · Timej 23e–25d, Kritija 108e'),
 R('Mencije · Yu i vode','book',-320,null,'4. st.','Mencije prenosi stariju kinesku predaju o Yuu koji otvara korita rijeka i usmjerava vode prema moru.','Mencije · 3A.4 i 3B.9'),
 R('Beros · ptice i blato','book',-280,null,'3. st.','U grčki pisanom djelu babilonskog svećenika ptice se vraćaju blatnih nogu. Od djela su sačuvani kasniji navodi.','Babilonska povijest · FGrH 680 F 4b'),
 R('Luka · Noa i Lot','book',80,90,'80–90','Luka u istom govoru povezuje Noin potop i propast Sodome u Lotovo doba.','Lk 17,26–30 · USCCB'),
 R('Josip Flavije · Noa','book',93,94,'93./94.','Nakon gavrana Noa pušta golubicu. Ona se vraća blatna i donosi maslinovu grančicu.','Židovske starine I, 91–93 · Cambridge HTR'),
 R('2 Petrova poslanica','book',100,150,'početak 2. st.','U nizu primjera pojavljuju se kažnjeni anđeli, potop, Noa, Sodoma, Gomora i Lot. Datiranje poslanice je sporno.','2 Pt 2,4–8 · USCCB'),
 R('Bhagavata Purana','verse',700,1000,'8.–10. st.','U osmom pjevanju bog Višnu poprima lik ribe Matsye te spašava kralja i sedam mudraca.','Smithsonian NMAA · Bhagavata Purana 8.24'),
 R('Island · Prozna Edda','book',1220,null,'oko 1220.','Snorri zapisuje predaje o postanku svijeta i o Ragnaröku. Ymirova krv preplavljuje svijet u iskonsko doba, a Ragnarök tek slijedi.','Gylfaginning 7 i 51–53'),
 R('Maje · Popol Vuh','book',1554,1558,'1554–1558','Priče o stvaranju i nestanku drvenih ljudi zapisane su u 16. stoljeću na jeziku K’iche’ latinicom.','M. Bazzett · Popol Vuh / Newberry Library'),
 R('Nahua · Četvrto sunce','book',1558,null,'1558.','U aztečkoj predaji poplava dokrajčuje prethodno doba. Spis na jeziku nahuatl nastaje nakon španjolskog osvajanja.','Leyenda de los Soles · Nahui Atl'),
 R('Popol Vuh · prijepis','book',1700,1715,'1700–1715','Francisco Ximénez prepisuje tekst na jeziku K’iche’ i prevodi ga na španjolski. Tako je sačuvana starija predaja.','Newberry Library · Ayer MS 1515'),
 R('Donnelly · Atlantida','book',1882,null,'1882.','Moderna tvrdnja da sve civilizacije potječu s Atlantide. Knjiga govori o predodžbama 19. stoljeća. Teza nema arheološku potvrdu.','Harvard CSWR · Imagining Atlantis in the Americas')
);
his.sort((a,b)=>a.a-b.a);
const people=[['Adam',130,930],['Šet',105,912],['Enoš',90,905],['Kenan',70,910],['Mahalalel',65,895],['Jared',162,962],['Enok',65,365],['Metušalah',187,969],['Lamek',182,777],['Noa',0,950]];
let birth=0;
const gen=people.map(([name,age,life])=>{
 const r=R(name,'story',birth,birth+life,'','', 'Post 5');
 birth+=age;
 return r;
});
const flood=gen[9].a+600;
const pretty=(x)=>Math.abs(x).toString();
const mode=()=>el('ussher').checked;
const showGen=n=>mode()?pretty(n-4004):n;
const overlap=(r,s)=>Math.max(0,Math.min(r.b,s.b)-Math.max(r.a,s.a));
function family(){
 const a=gen.map((r,i)=>{
   const d=showGen(r.a)+'–'+showGen(r.b);
   const note=[
    'Od Lamekova rođenja do kraja Adamova života preklapa se devet naraštaja. Prema ovom rodoslovlju zajedno žive 56 godina.',
    'Šet se rađa kada je Adamu 130 godina. Njegov život završava 14 godina prije Noina rođenja.',
    'Enoš je u ovom rodoslovlju Šetov sin. S Noom dijeli '+overlap(r,gen[9])+' godine života.',
    'Kenan i njegov potomak Noa žive istodobno '+overlap(r,gen[9])+' godina.',
    'Mahalalel je Jaredov otac. Prema ovim brojkama dijeli '+overlap(r,gen[6])+' godina s Enokom.',
    'Jaredu su 162 godine kad dobiva sina Enoka. Nadživljuje Enokov odlazak za 435 godina.',
    'Enok i Adam dijele '+overlap(r,gen[0])+' godina života. Bog uzima Enoka 69 godina prije rođenja njegova praunuka Noe.',
    'Metušalahovih 969 godina završava u godini potopa. Tekst ne kaže da je poginuo u poplavi.',
    'Lamek je otac Noe. Prema ovom zbroju umire pet godina prije potopa.',
    'Noi je 600 godina na početku potopa. Prema Postanku živi još 350 godina.'
   ][i];
   return {...r,date:d,note,ref:(i===9?'Post 7,6 i 9,28–29':'Post 5')+' · Životni vijek prema tekstu iznosi '+(r.b-r.a)+' god.',focus:i===0||i===6?900:i===9?flood:gen[i+1].a};
 });
 a.push(R('Potop','water',flood,null,String(showGen(flood)),mode()?'Po tom bi računu Keopsova piramida u vrijeme potopa već bila stara oko 220 godina.':'Prema ovom rodoslovlju potop počinje 1656 godina nakon stvaranja Adama, kad je Noi 600 godina.',mode()?'J. Ussher · Annales / datiranje Keopsove piramide':'Post 5 i 7,6'));
 if(mode()){
   [his[1],his[3],his[4],his[5],his[6],his[7]].forEach(r=>{
     const b=Math.min(-1998,r.b);
     a.push({...r,a:r.a+4004,b:b+4004,focus:r.focus+4004,cut:r.b>b});
   });
 }
 return a;
}
const kind={era:'Razdoblje',site:'Nalaz ili događaj',nature:'Prirodna pojava',book:'Tekst ili zapis',story:'Prema Postanku',water:'Potop'};
const ink={era:'var(--viz-series-1)',site:'var(--viz-series-2)',book:'var(--viz-series-5)',story:'var(--viz-series-5)',nature:'var(--viz-series-6)',water:'var(--viz-series-6)'};
const cat=r=>r.k==='verse'?'book':r.k==='open'?'era':r.k;
const svgNS='http://www.w3.org/2000/svg';
function S(parent,tag,attrs,content){
 const e=document.createElementNS(svgNS,tag);
 for(const k of Object.keys(attrs))e.setAttribute(k,attrs[k]);
 if(content!==undefined)e.textContent=content;
 parent.append(e);
 return e;
}
function H(parent,tag,cls,content){
 const e=document.createElement(tag);
 if(cls)e.className=cls;
 if(content!==undefined)e.textContent=content;
 parent.append(e);
 return e;
}
const conf=[
 {id:'pre',rows:pre,at:pre.indexOf(gulf),y:'Pojava ili izvor',x:'Približne godine pr. Kr.',ticks:[-14000,-12000,-10000,-8000,-6000,-4000,-2000],few:[-14000,-8000,-2000]},
 {id:'his',rows:his,at:his.findIndex(x=>x.name==='Mahabharata'),y:'Događaji i izvori',x:'Godine pr. Kr. i po. Kr.',ticks:[-3000,-2000,-1000,1,500,1000,1500,1850],few:[-3000,-1500,1,1800]},
 {id:'gen',rows:family(),at:6,y:'Rodoslovlje',x:'Godine od stvaranja Adama',ticks:[0,250,500,750,1000,1250,1500,1656,2000],few:[0,1000,1656,2000]}
];
function dateStr(p,r){
 if(p.id==='gen')return r.date+(mode()?' pr. Kr.':'');
 if(r.a<0&&r.b>0)return r.date+' po. Kr.';
 return r.date+(r.a<0?' pr. Kr.':' po. Kr.');
}
function updateLegend(p){
 p.key.replaceChildren();
 const list=p.id==='gen'?(mode()?['story','water','era','site','book']:['story','water']):['era','site','nature','book'];
 list.forEach(k=>{
    const item=H(p.key,'span');
    const icon=H(item,'i','mp-'+k);
    icon.setAttribute('aria-hidden','true');
    item.append(document.createTextNode(kind[k]));
 });
}
function selectRow(p,i){
 p.at=i;
 p.select.selectedIndex=i;
 const row=p.rows[i];
 p.when.textContent='Presjek oko '+pretty(row.focus)+'. '+(row.focus<0?'pr. Kr.':'po. Kr.');
 if(p.id==='gen')p.when.textContent=mode()?(row.k==='story'||row.k==='water'?'Po Ussheru':'Povijest')+' · '+showGen(row.focus)+'. pr. Kr.':'Presjek · '+row.focus+'. godina od Adama';
 p.message.textContent=row.note;
 p.ref.textContent=row.ref;
 if(p.highlight)p.highlight();
}
function setup(p){
 p.box=el(p.id);
 const top=H(p.box,'div','mp-tip');
 const label=H(top,'label','form-label');
 p.when=H(label,'span','text-small');
 p.select=H(label,'select','form-select');
 p.select.setAttribute('aria-label',p.id==='gen'?'Odabrana osoba ili događaj':'Odabrani događaj ili razdoblje');
 const detail=H(top,'div','text-small');
 detail.setAttribute('aria-live','polite');
 p.message=H(detail,'div');
 p.ref=H(detail,'div','text-small text-muted');
 p.key=H(p.box,'div','mp-key text-small');
 p.host=H(p.box,'div');
 p.select.addEventListener('change',()=>selectRow(p,p.select.selectedIndex));
 populate(p);
 p.watch=new ResizeObserver(entries=>{
   const width=entries[0].contentRect.width;
   if(width>0&&Math.floor(width)!==p.lastWidth)requestAnimationFrame(()=>draw(p));
 });
 p.watch.observe(p.host);
}
function populate(p){
 p.select.replaceChildren();
 p.rows.forEach(r=>p.select.add(new Option(r.name)));
 updateLegend(p);
 p.highlight=null;
 selectRow(p,p.at);
 draw(p);
}
function draw(p){
 const w=Math.floor(p.host.getBoundingClientRect().width);
 if(!w)return;
 p.lastWidth=w;
 const g=p.id==='gen', h=p.id==='his', early=p.id==='pre', comparison=g&&mode();
 const all=p.rows;
 const coarse=matchMedia('(pointer: coarse)').matches;
 const svg=document.createElementNS(svgNS,'svg');
 svg.setAttribute('class','mp-svg');
 svg.setAttribute('role','img');
 svg.setAttribute('aria-label',p.y+' · '+p.x+'. '+all.map(r=>r.name+', '+dateStr(p,r)).join('. '));
 p.host.replaceChildren(svg);
 const measure=S(svg,'text',{x:0,y:0,visibility:'hidden',class:'mp-ink'});
 const size=txt=>{measure.textContent=txt;return measure.getComputedTextLength()+1};
 const margin=Math.ceil(Math.min(g?Math.max(95,w*.333):w*.45,Math.max(...all.map(r=>size(r.name)),size(p.y))+19));
 const xStart=margin+10, xEnd=w-11;
 const domain=all.flatMap(r=>[r.a,r.b]);
 const min=Math.min(...domain), max=Math.max(...domain);
 const pos=x=>xStart+(x-min)/(max-min)*(xEnd-xStart);
 const frame=margin,top=46;
 const rowBase=coarse?44:(g?36:early?38:32);
 let yy=top;
 function pieces(txt,limit){
   const ret=[];
   let piece='';
   for(const word of txt.split(' ')){
     if(piece&&size(piece+' '+word)>limit){ret.push(piece);piece=word}
     else piece+=piece?' '+word:word;
   }
   ret.push(piece);
   return ret;
 }
 const rows=all.map((r,i)=>{
   const xa=pos(r.a),xb=pos(r.b);
   const textDate=(h&&r.b>0)?r.date+' po. Kr.':r.date;
   const lines=pieces(r.name,margin-10);
   let spaceR=w-5-xb-11,spaceL=xa-11-margin-5;
   const underneath=size(textDate)>Math.max(spaceL,spaceR);
   const leftDate=underneath?pieces(textDate,margin-10):[];
   const span=lines.length+leftDate.length;
   const step=Math.max(rowBase,span*21+5);
   const lineY=yy+step/2;
   const first=yy;
   yy+=step;
   return {r,i,xa,xb,textDate,lines,leftDate,side:spaceR>=size(textDate)&&((xa+xb)/2<(frame+w)*.5||spaceL<size(textDate))?'right':'left',span,step,lineY,first};
 });
 const height=yy+1;
 svg.setAttribute('viewBox','0 0 '+w+' '+height);
 svg.setAttribute('width',w);
 svg.setAttribute('height',height);
 const T=(x,y,txt,anchor='start',cls='')=>S(svg,'text',{x:x===0?3:x,y,'text-anchor':anchor,'dominant-baseline':'central',class:cls},txt);
 const L=(x1,y1,x2,y2,stroke='var(--border)',sw=1,opacity=1)=>S(svg,'line',{x1,y1,x2,y2,stroke,'stroke-width':sw,opacity});
 const titleX=T((margin+w)/2,10,p.x,'middle','axis-title mp-ink');
 titleX.setAttribute('data-axis','x');
 if(size(p.x)>w-margin-4)titleX.textContent=h?'Pr. Kr. / po. Kr.':g?(comparison?'Godine pr. Kr.':'Godine od Adama'):'Godine pr. Kr.';
 const titleY=T(0,10,size(p.y)>margin-6?(g?'Osobe':early?'Tragovi':'Događaji'):p.y,'start','axis-title mp-ink');
 titleY.setAttribute('data-axis','y');
 S(svg,'rect',{x:frame+.5,y:top,width:w-frame-1,height:yy-top,'data-chart-frame':'',stroke:'var(--border)',fill:'none'});
 const tickList=w<520?p.few:p.ticks;
 const tickText=t=>g?(comparison?showGen(t):t):h&&t>0?(t===1?'1.':'+'+t):Math.abs(t);
 let ticks=[];
 const tickLabel=t=>{
   const txt=String(tickText(t));
   const tw=size(txt);
   const x=pos(t);
   const tx=Math.min(w-tw/2-1,Math.max(margin+tw/2+1,x));
   return {t,txt,tx,x,tw};
 };
 for(const t of tickList.slice().sort((a,b)=>{
   const order=t=>g&&t===flood?0:t===tickList[0]||t===tickList[tickList.length-1]?1:t===1?2:3;
   return order(a)-order(b);
 })){
   const b=tickLabel(t);
   if(!ticks.some(a=>Math.abs(a.tx-b.tx)<(a.tw+b.tw)/2+7))ticks.push(b);
 }
 for(const t of ticks){
   T(t.tx,33,t.txt,'middle',g&&t.t===flood?'mp-ink':'');
   if(g&&t.t===flood)continue;
   L(t.x,top,t.x,yy,h&&t.t===1?'var(--muted-foreground)':'var(--border)',1,h&&t.t===1?.56:.9);
 }
 if(g){
   const tail=T(0,33,comparison?'Račun iz 1650.':'Postanak 5','start');
   if(size(tail.textContent)>margin-3)tail.textContent='Post 5';
 }else T(0,33,early?'Led i more':'Od Uruka do 1882.');
 const textEls=[];
 const marks=[];
 const under=S(svg,'g',{});
 const activeLines=S(under,'g',{});
 const trackLayer=S(svg,'g',{});
 const highlights=S(svg,'g',{'pointer-events':'none'});
 for(const o of rows){
   const {r,i,xa,xb,textDate,lines,leftDate,side,span,step,lineY:y,first}=o;
   const key=cat(r), col=ink[key];
   const interval=['era','open','verse','story'].includes(r.k)||(r.k==='nature'&&r.b-r.a>500);
   const cx=pos(r.focus);
   const barEnd=xb;
   if(i>0)L(0,first,w-1,first,'var(--border)',1,comparison&&i===11?1:.5);
   const tint=S(under,'rect',{x:0,y:first+1,width:w,height:step-2,fill:'var(--foreground)',opacity:0});
   const yy0=y-(span-1)*10.5;
   const labels=lines.map((s,j)=>T(0,yy0+j*21,s));
   if(leftDate.length)leftDate.forEach((s,j)=>T(0,yy0+(j+lines.length)*21,s).setAttribute('opacity','.75'));
   else{
     const dx=side==='left'?xa-11:xb+11;
     const dt=T(dx,y,textDate,side==='left'?'end':'start');
     dt.setAttribute('opacity','.88');
     textEls.push(dt);
   }
   const shape=S(trackLayer,'g',{fill:col});
   if(interval){
     const ht=r.k==='story'?15:12;
     const wd=barEnd-xa;
     if(r.k==='open'||r.cut){
       const arrow=Math.min(6,wd*.4);
       S(shape,'path',{d:'M '+xa+' '+(y-ht/2)+' H '+(barEnd-arrow)+' L '+barEnd+' '+y+' L '+(barEnd-arrow)+' '+(y+ht/2)+' H '+xa+' Z'});
     }else S(shape,'rect',{x:xa,y:y-ht/2,width:Math.max(2,wd),height:ht,rx:Math.min(wd/3,2.5)});
     if(r.k==='verse'&&wd>15)S(shape,'rect',{x:(xa+xb)/2-4.5,y:y-4.5,width:9,height:9,transform:'rotate(45 '+(xa+xb)/2+' '+y+')',fill:'var(--background)',opacity:'.7'});
   }else{
     if(xb-xa>10)S(shape,'rect',{x:xa,y:y-3,width:xb-xa,height:6,rx:2,opacity:.36});
     if(key==='site')S(shape,'circle',{cx,cy:y,r:5.6});
     else if(key==='book')S(shape,'rect',{x:cx-4.8,y:y-4.8,width:9.6,height:9.6,rx:1,transform:'rotate(45 '+cx+' '+y+')'});
     else if(key==='nature')S(shape,'polygon',{points:cx+','+(y-7)+' '+(cx-6.6)+','+(y+5.5)+' '+(cx+6.6)+','+(y+5.5)});
     else S(shape,'circle',{cx,cy:y,r:5.5});
   }
   const hit=S(svg,'rect',{x:0,y:first+.5,width:w,height:step-1,fill:'transparent',class:'cursor-interaction','data-chart-hit':'','data-tooltip':r.name+' · '+dateStr(p,r)+' — '+r.note,'aria-hidden':'true'});
   hit.addEventListener('click',()=>selectRow(p,i));
   marks.push({r,y,labels,shape,tint,interval,cx});
 }
 measure.remove();
 const labelBoxes=textEls.map(e=>e.getBBox());
 function guide(x,c,width,opacity){
   const avoid=labelBoxes.filter(b=>b.x-3<x&&b.x+b.width+3>x).sort((a,b)=>a.y-b.y);
   let t=top;
   for(const b of avoid){
     if(b.y-2>t)S(activeLines,'line',{x1:x,y1:t,x2:x,y2:b.y-2,stroke:c,'stroke-width':width,opacity});
     t=b.y+b.height+2;
   }
   if(t<yy)S(activeLines,'line',{x1:x,x2:x,y1:t,y2:yy,stroke:c,'stroke-width':width,opacity});
 }
 p.highlight=()=>{
   const choice=all[p.at];
   const chosenX=pos(choice.focus);
   activeLines.replaceChildren();
   highlights.replaceChildren();
   if(g)guide(pos(flood),ink.water,2,.94);
   if(choice.k!=='water')guide(chosenX,'var(--foreground)',1,.55);
   marks.forEach(({r,y,labels,shape,tint,interval,cx},i)=>{
     const here=i===p.at;
     const intersect=choice.focus>=r.a&&choice.focus<=r.b;
     const shared=g&&r.k==='story'&&choice.k==='story'&&overlap(r,choice)>0;
     tint.setAttribute('opacity',here?'.073':intersect?'.033':0);
     shape.setAttribute('opacity',here||intersect?1:g&&choice.k==='story'&&r.k==='story'&&!shared?.37:.85);
     labels.forEach(t=>t.setAttribute('class',here||intersect?'mp-ink':''));
     if(intersect&&interval)S(highlights,'circle',{cx:chosenX,cy:y,r:3,fill:'var(--foreground)'});
     if(here&&!interval)S(highlights,'circle',{cx,cy:y,r:9,fill:ink[cat(r)],opacity:'.19'});
   });
 };
 p.highlight();
}
function revise(){
 const p=conf[2], on=mode();
 p.x=on?'Ussherov račun · pr. Kr.':'Godine od stvaranja Adama';
 el('assumption').textContent=on?'James Ussher polazi od 4004. pr. Kr. i smješta potop u 2348. pr. Kr. To je teološki izračun, bez arheološke potvrde.':'Od stvaranja Adama do potopa prolazi 1656 godina prema zbroju dobi iz hebrejskog masoretskog teksta. To je vrijeme unutar priče.';
 el('gen-source').textContent=on?'Ljubičaste trake slijede biblijski račun. Datumi povijesnih nalaza određeni su neovisno. Usporedba završava 1998. pr. Kr.':'Brojke slijede jednu tekstualnu tradiciju. Grčki i samarijanski tekstovi na pojedinim mjestima daju drukčije dobi.';
 p.rows=family();
 p.at=on?10:6;
 populate(p);
}
conf.forEach(setup);
el('ussher').addEventListener('change',revise);
revise();
document.fonts.ready.then(()=>conf.forEach(draw));
const records=[
 ['Prije i poslije potopa','Sumerski popis kraljeva','Prizma oko 1800. pr. Kr.','Potop razdvaja legendarno doba kraljeva od novog početka kraljevske vlasti u Kišu.'],
 ['Prije obnavljanja čovječanstva','Atrahasis i Ziusudra','Pločice iz 17. st. i oko 1600. pr. Kr.','Dvije mezopotamske obrade velikog potopa. Nijedna pouzdano ne datira poplavu koju opisuje.'],
 ['Ra vlada među ljudima','Knjiga nebeske krave','Primjerak iz 14. st. pr. Kr.','Ra šalje božicu Hator protiv ljudi, a potom ih spašava uz pomoć piva obojenog crveno.'],
 ['Herojsko doba Troje','Homer, Ilijada','Oko 8. st. pr. Kr.','U priči o ratu smrtnika sudjeluju i bogovi. Moguća veza s kasnim brončanim dobom ostavlja stoljeća do oblikovanja epa.'],
 ['Prije Gilgameševa putovanja','Ep o Gilgamešu XI','Ninivski primjerak iz 7. st. pr. Kr.','Utnapištim naknadno prepričava svoj potop Gilgamešu. Datum pločice odnosi se na prijepis.'],
 ['Eden → Enok → Noa → Abraham i Lot','Postanak 2–9 i 19','Važne obrade u 6.–5. st. pr. Kr.','U samoj pripovijesti Sodoma i Gomora propadaju više naraštaja nakon Noina potopa.'],
 ['Devet tisuća godina prije Solona','Platon, Timej i Kritija','Oko 360. pr. Kr.','Okvir rata s Atlantidom u priči odgovara približno 9600. pr. Kr. Platon poslije rata opisuje potonuće otoka. Za taj događaj nema potvrđenog datuma.'],
 ['Doba drevnih vladara i Yua','Mencije 3A.4 i 3B.9','4. st. pr. Kr.','Uz pomoć kanala i riječnih korita Yu usmjerava vodu prema moru.'],
 ['Kraj jednog svjetskog doba','Mahabharata III','Ep se oblikuje oko 400. pr. Kr. – 400. po. Kr.','Tijekom progonstva braća slušaju mnogo stariju priču o Manuu, ribi i potopu.'],
 ['Na prijelazu dvaju doba','Mahabharata VI i X','Dijelovi istoga višeslojnog epa','Krišna razgovara s Arđunom prije bitke. Poslije glavne bitke Arđuna i Ašvataman posežu za razornim oružjima. Tradicije se razlikuju u povezivanju rata s početkom Kali juge.'],
 ['Nakon Krišnina odlaska','Mahabharata XVI','Isti ep, druga epizoda','More prekriva Dvaraku nakon velikog rata. To je drugi događaj od Manuova potopa.'],
 ['Drevni babilonski kralj','Beros, Babilonska povijest','Rano 3. st. pr. Kr.','Kasniji autori očuvali su dijelove izvještaja o potopu i tri slanja ptica.'],
 ['Prije Noina potopa','1 Enok 1–36','Oblikovanje oko 3. st. pr. Kr.','Priču o Stražarima prenose i mlađi rukopisi. Primjerak 4Q201 iz Kumrana datira se oko 200.–150. pr. Kr.'],
 ['Isus podsjeća na dane Noe i Lota','Luka 17,26–30','Često se datira oko 80.–90.','Usporedba vode i vatre u istom govoru izrijekom povezuje dvije starije priče.'],
 ['Noa nakon potopa','Josip Flavije, Židovske starine','93./94. po. Kr.','Golubica istodobno donosi maslinovu grančicu i tragove blata. U nastavku se spominje Beros.'],
 ['Adem, Nuh i Lut','Kur’an 2, 11 i 19','Objave prema tradiciji 610.–632.','U suri Hud Nuhova lađa pristaje na Džudiju. Zasebno se govori o propasti Lutova naroda.'],
 ['Potop na kraju kozmičkog doba','Bhagavata Purana 8.24','8.–10. st.','Višnu u liku ribe spašava Satjavratu, budućeg Manua, i sedam mudraca.'],
 ['Postanak svijeta i budući kraj','Snorri, Prozna Edda','Oko 1220.','Ymirova krv preplavljuje svijet divova u početku. U proročanstvu o Ragnaröku Zemlja ponovno izranja iz mora.'],
 ['Prije stvaranja ljudi od kukuruza','Popol Vuh, Maje K’iche’','Zapis oko 1554.–1558.','Potop pogađa drvene ljude. Sačuvani Ximénezov prijepis nastao je oko 1700.–1715.'],
 ['Kraj četvrtog Sunca','Legenda o suncima, Nahua','1558.','Tata i Nene preživljavaju u deblu. U ovoj verziji svjetsko doba završava vodom.'],
 ['Navodna drevna civilizacija','I. Donnelly, Atlantis','1882.','Moderna spekulacija o zajedničkom ishodištu civilizacija, zasnovana na drukčijem čitanju Platonova mita.']
];
for(const [a,b,c,d] of records){
 const tr=H(el('texts'),'tr');
 H(tr,'td','',a);
 const td=H(tr,'td');
 H(td,'strong','',b);
 H(td,'div','text-small text-muted',c);
 H(tr,'td','',d);
}
const topics=[];
function net(title,short,period,dates,rows,links,summary,source,near,legend='Motiv je prisutan u tekstu',uncertain='Predložena veza'){
 topics.push({title,short,period,dates,rows,links,summary,source,near,legend,uncertain});
}
net('Ptice nakon potopa','Ptice','Primjeri od 7. st. pr. Kr. do 93./94. po. Kr.',[-650,-500,-280,94],[
 [
 ['Gilgameš XI','7. st. pr. Kr.','Utnapištim najprije pušta golubicu, potom lastavicu pa gavrana. Prve dvije ptice vraćaju se, gavran ostaje vani.'],
 ['Postanak 8','6.–5. st. pr. Kr.','Noa pušta gavrana, zatim u tri navrata golubicu. Drugi put golubica donosi svjež maslinov list, a treći se put ne vraća.'],
 ['Beros','3. st. pr. Kr.','Xisouthros šalje ptice triput. Drugi put imaju blatne noge. Treći se put više ne vraćaju. Vrsta ptice nije navedena.']
 ],[
 ['Ptice','Traže kopno','Ptice daju odgovor na isto pitanje u sva četiri teksta. Može li se već izaći iz broda?'],
 ['Maslina','List ili grančica','U Postanku je riječ o svježem listu, a kod Josipa Flavija o maslinovoj grančici.'],
 ['Blato','Trag kopna','Beros opisuje blato na nogama ptica, a Josip Flavije blatnu golubicu.']
 ],[
 ['Josip Flavije','Židovske starine · 93./94.','Flavijeva golubica vraća se blatna i donosi maslinovu grančicu. Odmah potom autor imenuje Berosa kao izvor o ostacima lađe.']
 ]],[[0,3],[1,3],[1,4],[2,3],[2,5],[3,6],[4,6],[5,6]],
 'Kod Josipa Flavija susreću se dva detalja iz starijih priča. Golubica nosi maslinovu grančicu i na sebi ima blato.',
 'Gilgameš XI · Post 8,6–12 · Beros, fr. 4b · Židovske starine I, 91–93',[3,2,1]);
net('Otapanje i Perzijski zaljev','Led i more','Prirodne promjene i mnogo kasniji zapisi · godine pr. Kr.',null,[
 [['Otapanje leda','14 550–6250','Glavna faza otapanja nakon posljednjeg ledenog maksimuma traje tisućljećima. Razina svjetskog mora raste promjenjivom brzinom.']],
 [['Perzijski zaljev','12 000–4000','More prolazi Hormuškim tjesnacem, ulazi u središnju pa u zapadnu udubinu. Obale se pomiču kroz mnogo naraštaja.'],
  ['Doggerland','Sjeverno more','Nekadašnje kopno između Britanije i današnjeg kontinenta postupno nestaje. Neki otoci vjerojatno su preživjeli cunami Storegga.'],
  ['Crno more','Rani holocen','Voda iz Sredozemlja ponovno ulazi kroz Bospor. Brzina, razmjeri i moguća uloga u predajama o potopu ostaju predmet rasprave.']],
 [['Priče o potopu','Mezopotamija · oko 1800.–1600.','Sumerski popis kraljeva, Atrahasis i Ziusudra pripadaju znatno kasnijim zapisima. Između povlačenja obale i teksta nedostaje potvrđen slijed prijenosa.'],
  ['Potopljeno kopno','Arheološki tragovi','Nekadašnja kopna ostavila su tragove u morskim sedimentima. Moguće naseljavanje u Perzijskom zaljevu istražuje se zasebno.']]
 ],[[0,1],[0,2],[0,3],[1,4,1],[3,4,1],[1,5],[2,5]],
 'U Perzijskom zaljevu obala se pomicala tisućljećima. Do zapisa o Atrahasisu prošla su još približno 2400 godina od dolaska mora blizu današnje obale.',
 'Lambeck 1996. i sur. 2014. · Rose 2010. · WHOI · Sveučilište Warwick',[8,10,3],'Geološka veza','Mogući odjek u predaji');
net('Sodoma, Gomora i potop','Noa i Lot','Od Postanka do kur’anskih objava · 6.–5. st. pr. Kr. do 7. st. po. Kr.',[-500,85,125,622],[
 [['Noa','Post 6–9','Noa dobiva uputu kako izbjeći potop i spašava ljude i životinje u arci.'],
 ['Lot','Post 19','Lot i dio njegove obitelji izlaze iz Sodome prije nego što vatra i sumpor padaju na gradove.']],
 [['Voda','Potop','U Novom zavjetu govori se o danima prije ulaska u arku. U suri Hud lađa se zaustavlja na Džudiju.'],
 ['Upozorenje','Spašena obitelj','Oba junaka dobivaju upozorenje. Sudbine članova obitelji razlikuju se među verzijama.'],
 ['Razorenje','Sodoma i Gomora','Postanak govori o ognju i sumporu, Kur’an o kamenju na Lutov narod. Mjesta nisu pouzdano identificirana.']],
 [['Luka 17','oko 80.–90.','Usporedba dviju katastrofa nalazi se u samom tekstu. Luka ističe svakodnevni život ljudi prije iznenadne propasti.'],
 ['2 Petrova 2','oko 100.–150.','Autor u istom odlomku navodi grijeh anđela, Noin potop te propast Sodome i Gomore, iz koje se spašava Lot.'],
 ['Kur’an · Hud','7. st.','Sura Hud donosi i Nuhovu priču i priču o Lutu. Njihovi se događaji pripovijedaju odvojeno.']]
 ],[[0,2],[0,3],[1,3],[1,4],[2,5],[4,5],[3,6],[2,6],[4,6],[2,7],[4,7]],
 'Luka izravno uspoređuje Nou i Lota. Druga Petrova poslanica uz njih spominje i kažnjene anđele. U Postanku te događaje razdvajaju naraštaji.',
 'Post 6–9 i 19 · Lk 17,26–30 · 2 Pt 2,4–8 · Hud 11,36–48 i 77–83',[12,7,8]);
net('Brod i planina','Brod i planina','Zapisi od 17. st. pr. Kr. do 7. st. po. Kr.',[-1635,-800,-650,-500,150,622],[
 [['Atrahasis','17. st. pr. Kr.','Enki upozorava junaka i navodi ga da sagradi brod. Dio babilonskog teksta sačuvan je samo u ulomcima.'],
 ['Utnapištim','Gilgameš XI','Utnapištimov se brod zadržava na planini Nimuš. Tu počinje kušnja s pticama.'],
 ['Noa','Post 6–8','Arka pristaje na gorju Ararat. Noa tek kasnije šalje ptice.']],
 [['Plovilo','Zaklon od vode','Usporedba obuhvaća različite oblike plovila, od velike lađe do drvene škrinje.'],
 ['Visoko tlo','Gorje ili vrh','Priče dijele motiv uzvisine. Imena i područja planina razlikuju se.']],
 [['Manu','Sjeverna gora','U Šatapatha Brahmani Manu veže lađu za rog ribe, a kad stigne na planinu, veže je za stablo.'],
 ['Deukalion','Parnas','U grčkoj verziji Deukalion i Pira pristaju na Parnasu. Nakon njihova bacanja kamenja nastaju ljudi.'],
 ['Nuh','Džudi','U Kur’anu se Nuhova lađa zaustavlja na Džudiju. Sin koji se htio skloniti na planinu ne preživljava.']]
 ],[[0,3],[1,3],[1,4],[2,3],[2,4],[3,5],[3,6],[3,7],[4,5],[4,6],[4,7]],
 'Plovilo rješava prvi problem, kako preživjeti. Uzvisina zatim postaje mjesto povratka na kopno. Imena planina mijenjaju se od priče do priče.',
 'Atrahasis III · Gilgameš XI · Post 8,4 · Šatapatha Brahmana 1.8.1 · Biblioteka 1.7.2 · Hud 11,44',[0,4,9]);
net('Indija · riba i Manu','Manu i riba','Od kasnog vedskog razdoblja do 8.–10. st. po. Kr.',[-800,1,850],[
 [['Šatapatha Brahmana','Kasni vedski tekst','Manu uzgaja malu ribu. Zauzvrat ga ona upozorava na potop i odvodi do planine. U tom odlomku ne naziva se Višnuom.']],
 [['Riba','Upozorenje','Riba predviđa dolazak vode i upućuje junaka kako da preživi.'],
 ['Rog i uže','Vođenje lađe','Kad se voda podigne, spas ovisi o tome da se lađa priveže za rog ribe.']],
 [['Mahabharata III','Brahma','Riba se predstavlja kao Brahma. Manu ukrcava sedam mudraca i sjemenje za novi početak.'],
 ['Bhagavata Purana','Višnu kao Matsya','U 8. pjevanju riba je Višnu. Kralj Satjavrata, budući Manu, spašava se s mudracima.']]
 ],[[0,1],[0,2],[1,3],[1,4],[2,3],[2,4]],
 'Motiv rogate ribe ostaje, a njezin se identitet mijenja. U Mahabharati to je Brahma. U Bhagavata Purani Višnu poprima lik Matsye.',
 'Šatapatha Brahmana 1.8.1 · Mahabharata III, priča o ribi · Bhagavata Purana 8.24',[5,3,8]);
net('Mahabharata · rat i more','Rat i more','Sanskrtski ep · okvirno 400. pr. Kr. – 400. po. Kr.',null,[
 [['Manu i riba','Knjiga III','U pripovijesti unutar epa mudrac Markandeja govori o davnom potopu. Braća Pandave tu priču slušaju prije svojeg rata.'],
 ['Krišna i Arđuna','Knjiga VI','Prije sukoba na Kurukšetri Krišna kao Arđunin vozar s njim raspravlja o dužnosti i posljedicama borbe. Taj razgovor čini Bhagavadgitu.'],
 ['Ašvataman','Knjiga X','Nakon glavne bitke Ašvataman i Arđuna koriste moćna oružja. Mudraci Vjasa i Narada interveniraju.']],
 [['Drevni potop','Priča u priči','Manu spašava sjeme života. Potop u ovoj epizodi nije posljedica rata između Pandava i Kaurava.'],
 ['Kurukšetra','Rat dviju grana obitelji','Prema epu bitka traje osamnaest dana. U sukob ljudi uključuju se božanski likovi. Povijesna godina rata nije potvrđena.']],
 [['Dvaraka','Knjiga XVI · morska poplava','Poslije rata i Krišnina odlaska more guta grad. To je odvojena priča od Manuova potopa.']]
 ],[[0,3],[1,4],[2,4],[3,5,1],[4,5]],
 'Ep sadrži tri različite radnje. Manuov potop već je davna predaja kada počinje rat. Nestanak Dvarake dolazi poslije rata i Krišnina odlaska.',
 'Mahabharata III, VI, X i XVI · S. Brodbeck, Oxford Bibliographies · Oxford Centre for Hindu Studies',[12,8,4],'Radnja istog epa','Zajednički motiv vode');
net('Ratovi bogova i ljudi','Ratovi bogova','Usporedba od Hezioda do Snorrija · oko 700. pr. Kr. – 1220.',[-700,1,1220],[
 [['Teogonija','Grčka · oko 700. pr. Kr.','Zeus i njegovi saveznici ratuju s Titanima. Zeus se služi munjama.'],
 ['Mahabharata','Indija · 400. pr. Kr. – 400.','U ratu Pandava i Kaurava Krišna savjetuje Arđunu. U desetoj knjizi opisana je prijetnja razornim oružjem.'],
 ['Prozna Edda','Island · oko 1220.','U proročanstvu o Ragnaröku božanstva i njihovi protivnici ulaze u završni sukob. Surtov oganj zahvaća svijet.']],
 [['Nadljudska sila','Moć u borbi','Munje, božanska oružja i oganj imaju sličnu ulogu u prizorima sukoba. Poetski opis ne potvrđuje postojanje određene tehnologije.'],
 ['Promjena poretka','Što dolazi poslije?','Usporedba ishoda pokazuje razliku između pobjede bogova, dinastičkog raspleta i obnove cijelog svijeta.']],
 [['Zeus','Vladavina bogova','Nakon pobjede nad Titanima Zeus učvršćuje vlast.'],
 ['Pandave','Kraljevstvo','Pobjeda ostavlja preživjele pred pitanjem kako pravedno vladati nakon katastrofalnih gubitaka.'],
 ['Ragnarök','Zemlja iz mora','Nakon požara i potonuća Zemlja izranja zelena, a život se obnavlja.']]
 ],[[0,3],[1,3],[2,3],[0,4],[1,4],[2,4],[4,5],[4,6],[4,7]],
 'Heziod opisuje borbu božanskih naraštaja, indijski ep obiteljski rat uz Krišninu pomoć, a Edda buduću propast i obnovu svijeta.',
 'Heziod, Teogonija 617–735 · Mahabharata VI i X · Gylfaginning 51–53',[5,7,9]);
net('Anunaki, Stražari i divovi','Divovi i bogovi','Mezopotamija, Judeja i Island · usporedba likova iz različitih predaja',[-650,-500,-250,1220],[
 [['Anunaki','Gilgameš XI','Skupina mezopotamskih bogova pojavljuje se u prizoru oluje s bakljama. Ime Anuna mnogo je starije od sačuvanog primjerka epa.'],
 ['Nefili','Post 6,1–4','Postanak neposredno prije izvještaja o potopu spominje sinove Božje, ljudske kćeri i Nefile. Značenje te kratke epizode predmet je rasprave.'],
 ['Ymir','Prozna Edda','U nordijskoj kozmogoniji iz ubijenoga prabića poteče krv. U toj poplavi stradavaju mrazni divovi.']],
 [['Nebeska bića','Uloge u priči','Mezopotamski bogovi i sinovi Božji pripadaju različitim religijskim sustavima. Sličnost uloga ne potvrđuje zajednički identitet.'],
 ['Divovi i poplava','Blizina motiva','U jednim pričama divovi se javljaju uoči potopa. U drugoj poplava pogađa upravo njih.']],
 [['Stražari','1 Enok 6–16','Židovska predaja razvija priču o silasku anđela i njihovu divovskom potomstvu. To je zaseban tekst u odnosu na Postanak.'],
 ['Bergelmir','Gylfaginning 7','Bergelmir i njegova žena preživljavaju poplavu krvi. Zajednički su motivi divovi i preživjeli par.']]
 ],[[0,3],[1,3],[1,4],[2,4],[3,5],[4,5],[4,6]],
 'Tri predaje povezuju nadljudska bića s velikom vodom. Anunaki su u epu bogovi, Stražari u Enoku anđeli, a Bergelmir u Eddi div.',
 'ORACC, Anunna · Gilgameš XI · Post 6,1–4 · 1 Enok 6–16 · Gylfaginning 7',[2,6,0]);
net('Atlantida, Dvaraka i Sodoma','Nestanak gradova','Tri književne priče · različito vrijeme radnje',[-500,-360,1,85,622,1220],[
 [['Atlantida','Platon · oko 360. pr. Kr.','Nakon rata dolazi do potresa i poplava. U Platonovoj pripovijesti otok nestaje tijekom jednoga strašnog dana i noći.'],
 ['Dvaraka','Mahabharata XVI','Arđuna odvodi stanovnike. More prekriva grad koji su upravo napustili.'],
 ['Sodoma i Gomora','Postanak 19','Lot bježi prije uništenja gradova ognjem i sumporom. Ne postoji potvrđena identifikacija tih gradova s pojedinim nalazištem.']],
 [['More guta kopno','Grad ili otok','Platon pripovijeda o čitavu otoku, a indijski ep o obalnom gradu. Veza je u slici nestanka pod morem.'],
 ['Bijeg iz grada','Odlazak prije propasti','Lot napušta grad nakon upozorenja, a Arđuna izvodi preživjele iz Dvarake. Sudbine zajednica razlikuju se.']],
 [['Ragnarök','Gylfaginning 51–53','U nordijskoj predaji u more tone čitava zemlja, a zatim izranja i obnavlja se.'],
 ['Lot i Lut','Luka 17 · Kur’an 11','Luka spominje izlazak iz Sodome. U suri Hud glasnici upućuju Luta da noću povede svoju obitelj.']]
 ],[[0,3],[1,3],[1,4],[2,4],[3,5],[4,6]],
 'Dvaraka povezuje dva motiva. Kao u priči o Atlantidi, more prekriva kopno. Kao u priči o Lotu, ljudi izlaze prije uništenja.',
 'Timej 25d · Mahabharata XVI · Post 19 · Lk 17 · Hud 11 · Prozna Edda',[5,10,2]);
net('Propast i novi početak','Obnova svijeta','Usporedba zapisa od Novoga kraljevstva u Egiptu do 16. stoljeća',[-1330,-500,1220,1556,1558],[
 [['Egipat','Ra i Hator','Nakon pobune ljudi Ra šalje Hator. Pivo crveno poput krvi zaustavlja pokolj. Razlivena tekućina u ovoj priči spašava ljude.'],
 ['Maje K’iche’','Popol Vuh','Tvorci uništavaju nezadovoljavajuće stvorenje, drvene ljude. Poslije ih zamjenjuju ljudi stvoreni od kukuruza.'],
 ['Nahua','Četvrto sunce','Prema Legendi o suncima potop završava jedno doba. Ljudi se pretvaraju u ribe, a Tata i Nene nalaze zaklon u deblu.']],
 [['Pošteđeni ljudi','Dio svijeta opstaje','U Egiptu božanstvo zaustavlja razaranje. U priči o Noi i u predaji Nahua pojedinci se sklanjaju od vode.'],
 ['Novi svijet','Novo doba ili ljudi','U Popol Vuhu mijenja se način stvaranja ljudi. U predaji o suncima svijet prelazi u novo doba.']],
 [['Noa','Postanak 9','Poslije potopa slijedi savez sa živim bićima. Duga je njegov znak.'],
 ['Nordijska predaja','Ragnarök','U proročanstvu život se ponovno rađa na zelenoj zemlji koja izranja iz mora.']]
 ],[[0,3],[1,4],[2,3],[2,4],[3,5],[4,6]],
 'Usporedba prikazuje različite odgovore na isto pitanje. Tko ostaje živ i kako poslije nastaje novi svijet?',
 'Knjiga nebeske krave · Popol Vuh · Leyenda de los Soles · Post 9 · Gylfaginning 53',[3,6,11]);
net('Izgubljene civilizacije','Atlantida','Geologija, filozofska pripovijest i moderna tumačenja',null,[
 [['Doggerland','Sjeverno more','Sedimenti i drugi nalazi potvrđuju nekadašnji kopneni krajolik. Velik dio površine danas je pod morem.'],
 ['Perzijski zaljev','Potopljena nizina','Ovdje je postojalo kopno. Arheolog Jeffrey Rose predlaže da su ljudi ondje nalazili utočište u sušnim razdobljima.'],
 ['Platon','Timej i Kritija','Priča o ratu Atene i Atlantide smještena je devet tisuća godina prije Solona, približno 9600. pr. Kr. To nije geološki datum.']],
 [['Nekadašnje kopno','Geološki tragovi','Postojanje danas potopljenih krajolika može se istraživati putem sedimenata, reljefa i arheoloških nalaza.'],
 ['Atlantida','Književna predaja','Nijedan od ovih potopljenih krajolika nije identificiran kao Platonov otok.']],
 [['Zaljevska oaza','Rose · 2010.','Hipoteza o nastanjivoj nizini istražuje moguću ljudsku prisutnost. Ne dokazuje postojanje jedinstvene napredne civilizacije.'],
 ['Zajedničko podrijetlo','Donnelly · 1882.','Donnelly pretpostavlja da sve civilizacije potječu s Atlantide. Za tu tvrdnju nema arheološke potvrde.']]
 ],[[0,3],[1,3],[2,4],[3,5,1],[4,6,1]],
 'Potopljeno kopno i nekadašnja naselja mogu se zasebno istraživati. Za poistovjećivanje tih mjesta s Atlantidom nedostaje dokaz.',
 'Lambeck 1996. · J. Rose 2010. · Platon · Harvard CSWR, Imagining Atlantis in the Americas',[1,8,11],'Nalaz ili sadržaj izvora','Kasnija pretpostavka');
net('Velike riječne poplave','Riječne poplave','Mezopotamija i Kina · nalazi i predaje',null,[
 [['Kiš','oko 2900. pr. Kr.','Na nalazištu postoje nanosi različitih poplava. Materijalni tragovi sami ne govore koja je poplava postala predmetom priče.'],
 ['Klanac Jishi','oko 1920. pr. Kr.?','Istraživači su predložili poplavu nastalu probojem prirodne brane u gornjem toku Žute rijeke. O datumu i tumačenju raspravlja se.']],
 [['Mezopotamija','Predaje o potopu','Veza određene poplave u Kišu s pričama o Ziusudri ili Atrahasisu ostaje hipoteza.'],
 ['Kina','Predaje o Yuu','Nije dokazano da Mencije opisuje baš poplavu u klancu Jishi. Priča prikazuje uređivanje vodotokova na širokom području.']],
 [['Atrahasis','Spašavanje brodom','Enki junaku otkriva opasnost. Rješenje je skloniti se od vode.'],
 ['Yu','Kanali i korita','U predaji Yu je junak zato što otvara riječne tokove kako bi voda otjecala u more.']]
 ],[[0,2,1],[1,3,1],[2,4],[3,5]],
 'U Mezopotamiji se junak ukrcava na brod. U Kini Yu mijenja tok vode. Povezivanje s pojedinim poplavnim nanosima ostaje nesigurno.',
 'Raikes 1966. · Science 2016. i 2017. · Journal of Chinese Humanities 2017. · Mencije 3A.4 i 3B.9',[1,3,9],'Uloga u predaji','Sporna identifikacija');
net('Sodoma i božanska oružja','Vatra i oružje','Usporedba prizora · različiti uzroci i ishodi u pričama',[-500,1,1220],[
 [['Sodoma','Postanak 19','Oganj i sumpor padaju na gradove nakon Lotova bijega. Spis prikazuje božanski sud nad gradovima.'],
 ['Mahabharata X','Arđuna i Ašvataman','Dva ratnika posežu za moćnim oružjima. Između njih staju mudraci Vjasa i Narada. Arđuna svoje oružje uspijeva povući.'],
 ['Ragnarök','Prozna Edda','Surt podiže oganj, svijet strada i zemlja tone u more. U priči je riječ o kozmičkom kraju jednog poretka.']],
 [['Vatra','Slika razaranja','U sva tri teksta pojavljuje se oganj ili plamen. Uloge su različite, od kazne do ratnog oružja i kraja svijeta.'],
 ['Intervencija','Netko pokušava spasiti','U Postanku anđeli izvode Lota. U epu mudraci staju između pogubnih oružja.']],
 [['Književna usporedba','Bez potvrde istog događaja','Slike iz ovih djela nisu mjerenja. Ne utvrđuju jedan zajednički povijesni uzrok, vrstu oružja ili datum.']]
 ],[[0,3],[1,3],[2,3],[0,4],[1,4],[3,5],[4,5]],
 'U Postanku glasnici spašavaju obitelj prije uništenja. U Mahabharati mudraci pokušavaju zaustaviti oružja dok još plamte.',
 'Post 19,15–25 · Lk 17,29 · Mahabharata X, 14–15 · Gylfaginning 51',[5,2,6],'Motiv u prizoru');
const rowsOfTexts=topics.filter(t=>t.dates);
let current=0, picked=-1;
const netBox=el('graph'),topic=el('theme'),node=el('node');
const C=n=>'var(--viz-series-'+n+')';
const hist=el('spans');
function pointText(svg,x,y,txt,weight=false,opacity=1){
 return S(svg,'text',{x,y,'text-anchor':'middle','dominant-baseline':'central',opacity,class:weight?'mp-em':''},txt);
}
function switchNet(n){
 current=n;
 const t=topics[n];
 picked=-1;
 topic.selectedIndex=n;
 node.replaceChildren(new Option('Sve veze'));
 t.rows.flat().forEach(d=>node.add(new Option(d[0])));
 el('range').textContent=t.period;
 const leg=el('legend');
 leg.replaceChildren();
 const key=(label,dash)=>{const l=H(leg,'span');H(l,'i',dash?'mp-dash':'');l.append(document.createTextNode(label))};
 key(t.legend,false);
 if(t.links.some(a=>a[2]))key(t.uncertain,true);
 const near=el('near');
 near.replaceChildren();
 H(near,'span','text-small text-muted','Povezane teme');
 for(const v of t.near){
  const b=H(near,'button','btn',topics[v].short);
  b.type='button';
  b.addEventListener('click',()=>{switchNet(v);topic.focus({preventScroll:true})});
 }
 renderNet();
}
let netWidth=0;
function renderNet(){
 const w=netBox.clientWidth;
 if(w<1)return;
 netWidth=w;
 const t=topics[current];
 const data=t.rows.flat();
 const gap=w<460?6:16;
 const vgap=w<460?45:62;
 const pad=w<460?4:12;
 netBox.replaceChildren();
 const svg=S(netBox,'svg',{role:'img',class:'mp-net','aria-label':t.title+'. '+t.summary+' '+t.links.map(([i,j,d])=>data[i][0]+(d?' · moguća veza sa ':' i ')+data[j][0]).join('. ')});
 const tmp=S(svg,'text',{class:'mp-em',visibility:'hidden'});
 const len=s=>{tmp.textContent=s;return tmp.getComputedTextLength()+1};
 const wrap=(s,limit)=>{
    const words=s.split(' '),out=[];
    let line='';
    for(let word of words){
      if(line&&len(line+' '+word)>limit){out.push(line);line=''}
      while(len(word)>limit){
        let m=word.length-1;
        while(m>1&&len(word.substring(0,m)+'-')>limit)m--;
        out.push(word.substring(0,m)+'-');word=word.substring(m);
      }
      line+=line?' '+word:word;
    }
    if(line)out.push(line);
    return out;
 };
 const spots=[];
 let y=8;
 for(const [layer,items] of t.rows.entries()){
    const n=items.length;
    const width=Math.min((w-gap*(n-1)-4)/n,n===1?Math.max(236,w*.51):w*.43);
    const start=(w-n*width-(n-1)*gap)/2;
    const arr=items.map(([a,b],i)=>{
      const title=wrap(a,width-pad*2);
      const desc=wrap(b,width-pad*2);
      return {layer,width,x:start+i*(width+gap)+width/2,title,desc,full:(title.length+desc.length)*20,color:layer===1?[6,2,5][i]:layer===0?1:5};
    });
    const height=Math.max(...arr.map(s=>s.full))+(w<460?18:26);
    for(const s of arr)spots.push({...s,top:y,bottom:y+height,h:height});
    y+=height+vgap;
 }
 const height=y-vgap+7;
 tmp.remove();
 svg.setAttribute('viewBox','0 0 '+w+' '+height);
 svg.setAttribute('height',height);
 svg.setAttribute('width',w);
 const active=new Set();
 if(picked!==-1){
   active.add(picked);
   for(const [i,j] of t.links){if(i===picked)active.add(j);if(j===picked)active.add(i)}
 }
 const allEdges=t.links.map(([i,j,d])=>({i,j,d,on:picked===-1||i===picked||j===picked})).sort((a,b)=>Number(a.on)-Number(b.on));
 for(const {i,j,d,on} of allEdges){
    const a=spots[i],b=spots[j];
    const out=t.links.filter(pair=>pair[0]===i).map(pair=>pair[1]).sort((x,z)=>x-z);
    const enter=t.links.filter(pair=>pair[1]===j).map(pair=>pair[0]).sort((x,z)=>x-z);
    const sx=a.x+(out.indexOf(j)-(out.length-1)/2)*Math.min(a.width*.2,26);
    const ex=b.x+(enter.indexOf(i)-(enter.length-1)/2)*Math.min(b.width*.2,26);
    const c=C(a.layer===1?a.color:b.color);
    const path='M'+sx+' '+a.bottom+' C'+sx+' '+(a.bottom+vgap*.45)+' '+ex+' '+(b.top-vgap*.45)+' '+ex+' '+b.top;
    const group=S(svg,'g',{opacity:on?1:.11});
    S(group,'path',{d:path,fill:'none',stroke:'var(--background)','stroke-width':5});
    S(group,'path',{d:path,fill:'none',stroke:c,'stroke-width':picked===-1?2:2.5,'stroke-dasharray':d?'5 5':'none'});
    S(group,'circle',{cx:sx,cy:a.bottom,r:3,fill:c});
    S(group,'circle',{cx:ex,cy:b.top,r:3,fill:c});
 }
 spots.forEach((s,i)=>{
   const [name,date,detail]=data[i];
   const hit=S(svg,'g',{class:'cursor-interaction','data-node':i,'data-tooltip':name+' · '+date+' — '+detail});
   const isOn=picked<0||active.has(i);
   S(hit,'rect',{x:s.x-s.width/2,y:s.top,width:s.width,height:s.h,rx:s.layer===1?Math.min(s.h*.46,s.width*.17):9,fill:C(s.color),opacity:picked===i?.31:isOn?(s.layer===1?.19:.115):.035});
   let offset=s.top+s.h/2-s.full/2+9;
   for(const line of s.title){
     pointText(hit,s.x,offset,line,true,isOn?1:.67);
     offset+=20;
   }
   for(const line of s.desc){
     pointText(hit,s.x,offset,line,false,isOn?.84:.65);
     offset+=20;
   }
   if(picked===i)S(hit,'circle',{cx:s.x,cy:s.top+6,r:2.8,fill:'var(--foreground)'});
   hit.addEventListener('click',()=>{picked=picked===i?-1:i;node.selectedIndex=picked+1;renderNet()});
 });
 el('note').textContent=picked<0?t.summary:data[picked][2];
 el('source').textContent=t.source;
}
const dual=el('dual');
function renderDual(){
 const w=dual.clientWidth;
 if(!w)return;
 const data=[
   ['Atlantida','Platon',-9600,-360,-360,'oko 360. pr. Kr.','Rat u Platonovoj priči odvija se devet tisuća godina prije Solona. Timej 23e–25d i Kritija 108e.'],
   ['Enok','Knjiga Stražara',-3382,-250,-250,'3. st. pr. Kr.','Rođenje Enoka prema Ussherovu računu i približno datiranje Knjige Stražara, prvoga dijela Prve knjige o Enoku.'],
   ['Kali juga','Mahabharata',-3102,-400,400,'400. pr. Kr. – 400. po. Kr.','Kalendarska epoha iz jedne indijske tradicije i razdoblje oblikovanja epa. K. Plofker, Mathematics in India.'],
   ['Noin potop','Postanak',-2348,-600,-400,'6.–5. st. pr. Kr.','Ussherova kronologija u usporedbi s važnim fazama sastavljanja teksta Postanka.'],
   ['Noin potop','Josip Flavije',-2348,93,94,'93./94. po. Kr.','Flavije prepričava Noin potop u djelu Židovske starine. Ussher datira događaj tek mnogo kasnije.']
 ];
 const left=w<440?106:148, step=53, h=51+step*data.length;
 const a=Math.min(...data.map(d=>d[2])),b=Math.max(...data.map(d=>d[4]));
 const pos=x=>left+10+(x-a)/(b-a)*(w-left-22);
 dual.replaceChildren();
 const svg=S(dual,'svg',{role:'img','aria-label':'Datumi prema predaji i datumi tekstova. '+data.map(([x,y,t,j,k,l])=>x+' '+(-t)+'. pr. Kr., '+y+' '+l).join('. '),class:'mp-net',width:w,height:h,viewBox:'0 0 '+w+' '+h});
 const a1=pointText(svg,left/2,11,'Radnja i izvor',true);
 const a2=pointText(svg,(w+left)/2,11,w>480?'Godine pr. Kr. i po. Kr.':'Pr. Kr. / po. Kr.',true);
 for(const [q,k] of [[a1,'y'],[a2,'x']]){q.setAttribute('class','axis-title mp-em');q.setAttribute('data-axis',k)}
 S(svg,'rect',{x:left,y:45,width:w-left-1,height:h-46,fill:'none',stroke:'var(--border)','data-chart-frame':''});
 const ticks=w<480?[-9000,-5000,1]:[-9000,-7000,-5000,-3000,-1000,1];
 for(const n of ticks){
   const x=pos(n);
   S(svg,'line',{x1:x,x2:x,y1:45,y2:h-1,stroke:'var(--border)'});
   pointText(svg,Math.max(left+19,x),33,n===1?'1.':String(-n));
 }
 data.forEach(([txt,doc,era,lo,hi,lab,detail],i)=>{
   const y=46+i*step+step/2;
   const x=pos(era),x1=pos(lo),x2=pos(hi);
   const row=S(svg,'g',{'data-tooltip':detail});
   for(const [s,dy] of [[txt,-10],[doc,10]])pointText(row,3,y+dy,s,dy<0).setAttribute('text-anchor','start');
   const interval=S(row,'line',{x1:x+5,x2:x1-4,y1:y,y2:y,stroke:'var(--muted-foreground)','stroke-dasharray':'3 3',opacity:'.75'});
   S(row,'circle',{cx:x,cy:y,r:4.3,fill:'var(--background)',stroke:C(2),'stroke-width':2});
   if(x2-x1>3)S(row,'rect',{x:x1,y:y-5,width:x2-x1,height:10,rx:2,fill:C(5)});
   else S(row,'circle',{cx:x1,cy:y,r:4.6,fill:C(5)});
   const ya=pointText(row,Math.max(left+24,x),y-15,(era===-9600?'≈ ':'')+(-era));
   const yb=pointText(row,x2+5,y+15,lab);
   yb.setAttribute('text-anchor','end');
   S(row,'rect',{x:0,y:y-step*.5,width:w,height:step,fill:'transparent'});
 });
}
function renderSpans(){
 const w=hist.clientWidth;
 if(!w)return;
 const ls=rowsOfTexts.slice().sort((a,b)=>Math.min(...a.dates)-Math.min(...b.dates));
 const gap=matchMedia('(pointer:coarse)').matches?45:33;
 const h=51+ls.length*gap;
 hist.replaceChildren();
 const svg=S(hist,'svg',{role:'img','aria-label':'Odabrani primjeri po motivima. '+ls.map(t=>t.title+' '+t.period).join('. '),class:'mp-net',width:w,height:h,viewBox:'0 0 '+w+' '+h});
 const marks=ls.flatMap(t=>t.dates);
 const a=Math.min(...marks),b=Math.max(...marks);
 const m=w<440?119:146;
 const pos=x=>m+9+(x-a)/(b-a)*(w-m-20);
 const ta=pointText(svg,m/2,12,'Motiv',true);
 const tx=pointText(svg,(m+w)/2,12,w<430?'Pr. Kr. / po. Kr.':'Godine pr. Kr. i po. Kr.',true);
 for(const [q,k] of [[ta,'y'],[tx,'x']]){q.setAttribute('class','axis-title mp-em');q.setAttribute('data-axis',k)}
 S(svg,'rect',{'data-chart-frame':'',x:m,y:45,width:w-m-1,height:h-46,stroke:'var(--border)',fill:'none'});
 const ticks=w<470?[-1500,1,1500]:w<630?[-1500,-750,1,750,1500]:[-1500,-1000,-500,1,500,1000,1500];
 ticks.forEach(v=>{
   const x=pos(v);
   S(svg,'line',{x1:x,x2:x,y1:45,y2:h-1,stroke:'var(--border)'});
   pointText(svg,Math.max(m+18,Math.min(x,w-20)),33,v>1?'+'+v:String(Math.abs(v)));
 });
 ls.forEach((t,i)=>{
    const y=46+(i+.5)*gap;
    const x1=pos(Math.min(...t.dates)),x2=pos(Math.max(...t.dates));
    const row=S(svg,'g',{'data-tooltip':t.title+' · '+t.period,class:'cursor-interaction','data-span':i});
    const name=pointText(row,3,y,t.short,true);
    name.setAttribute('text-anchor','start');
    S(row,'rect',{x:x1,y:y-6,width:x2-x1,height:12,fill:C(1),opacity:.2,rx:3});
    for(const num of t.dates)S(row,'circle',{cx:pos(num),cy:y,r:3.8,fill:C(1)});
    S(row,'rect',{x:0,y:y-gap*.5,width:w,height:gap,fill:'transparent'});
    row.addEventListener('click',()=>{
     el('tn').click();switchNet(topics.indexOf(t));el('tn').focus({preventScroll:true});
    });
 });
}
topics.forEach(t=>topic.add(new Option(t.title)));
topic.addEventListener('change',()=>switchNet(topic.selectedIndex));
node.addEventListener('change',()=>{picked=node.selectedIndex-1;renderNet()});
const watcher=new ResizeObserver(entries=>{
 for(const entry of entries){
   if(entry.contentRect.width<1)continue;
   if(entry.target===netBox&&netWidth!==netBox.clientWidth)requestAnimationFrame(renderNet);
   if(entry.target===hist&&hist.clientWidth!==Number(hist.firstElementChild?.getAttribute('width')))requestAnimationFrame(renderSpans);
   if(entry.target===dual&&dual.clientWidth!==Number(dual.firstElementChild?.getAttribute('width')))requestAnimationFrame(renderDual);
 }
});
watcher.observe(netBox);
watcher.observe(hist);
watcher.observe(dual);
switchNet(0);
document.fonts.ready.then(()=>{renderNet();renderSpans();renderDual()});
})();
</script>
