<div id="atlas-predaja" lang="hr">
  <h2>Gdje se susreću predaje?</h2>
  <div class="at-lead text-small" id="at-lead"></div>
  <div class="viz-controls">
    <label class="form-label">Mreža po temi<select class="form-select" id="at-topic"></select></label>
    <label class="form-label">Lik, priča ili pojava<select class="form-select" id="at-event"></select></label>
  </div>
  <div class="viz-row at-controls" aria-label="Upravljanje vremenskom crtom">
    <button class="btn" id="at-minus" type="button" aria-label="Smanji" data-tooltip="Smanji">−</button>
    <span id="at-zoom" class="text-small tabular-nums"></span>
    <button class="btn" id="at-plus" type="button" aria-label="Povećaj" data-tooltip="Povećaj">+</button>
    <button class="btn" id="at-prev" type="button" aria-label="Ranije" data-tooltip="Ranije">←</button>
    <button class="btn" id="at-next" type="button" aria-label="Kasnije" data-tooltip="Kasnije">→</button>
    <button class="btn" id="at-all" type="button">Cijela crta</button>
    <button class="btn" id="at-peak" type="button">Najviše sjecišta</button>
  </div>
  <div id="at-key" class="text-small"></div>
  <div id="at-range" class="text-small"></div>
  <div id="at-panel">
    <svg id="at-plot" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mreža priča i nalaza na vremenskoj crti"></svg>
    <div id="at-tip" class="tooltip" role="tooltip" hidden></div>
  </div>
  <div class="text-small at-foot" id="at-foot"></div>
  <div id="at-info" class="card" aria-live="polite"></div>
  <details class="at-more">
    <summary class="cursor-interaction">Kako su datumi i sjecišta određeni</summary>
    <div class="text-small at-block">
      <div>Krug označava priču u određenom izvoru, romb prirodnu pojavu, a kvadrat naknadnu hipotezu. Vodoravni položaj označava vrijeme zapisa, prijepisa ili pojave. Visina služi razmještaju čvorova.</div>
      <div>Broj u čvoru označava koliko ga tema povezuje s drugim čvorovima. Mala puna oznaka ima jednu temu. Križanje linija bez čvora nema posebno značenje. Isprekidane veze su pretpostavke.</div>
      <div>Gornji niz prikazuje broj različitih tema u zapisima po razdobljima od 500 godina. Pojedina tema i izvor broje se najviše jednom u istom razdoblju. Jedna tema može povezivati zapise iz različitih razdoblja. Prirodne pojave i novije hipoteze izostavljene su iz tog zbroja.</div>
      <div>Za duža razdoblja nastanka teksta uzeta je približna sredina. Postanak i Mahabharata tako padaju blizu granica razdoblja. Drugim datiranjem ili izborom priča može se promijeniti poredak. Sličnost priča ne dokazuje zajedničku katastrofu ili posuđivanje.</div>
    </div>
    <table class="table table-sm" aria-label="Razdoblja po broju različitih tema"><thead><tr><th>Razdoblje</th><th>Tema</th><th>Izvora</th></tr></thead><tbody id="at-counts"></tbody></table>
  </details>
</div>
<style>
#atlas-predaja{width:100%;--sp:calc(var(--font-size-base)*.5);container-type:inline-size}
#atlas-predaja .at-lead{margin:var(--sp) 0 calc(var(--sp)*1.5)}
#atlas-predaja .at-controls{margin-block:calc(var(--sp)*1.25) var(--sp)}
#atlas-predaja #at-panel{position:relative;width:100%}
#atlas-predaja #at-key{display:flex;flex-wrap:wrap;column-gap:calc(var(--sp)*1.6);row-gap:calc(var(--sp)*.5);margin:var(--sp) 0}
#atlas-predaja #at-key span{display:inline-flex;align-items:center;gap:calc(var(--sp)*.6)}
#atlas-predaja #at-key i{width:9px;height:9px;border-radius:50%;display:inline-block}
#atlas-predaja #at-range{margin-top:calc(var(--sp)*1.3);font-weight:500}
#atlas-predaja #at-plot{display:block;width:100%;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;overflow:hidden}
#atlas-predaja #at-plot text{font-size:12px;fill:var(--foreground);font-family:var(--font-sans);font-weight:400;pointer-events:none}
#atlas-predaja #at-plot .at-heavy{font-weight:500}
#atlas-predaja #at-plot .at-lab{stroke:var(--background);stroke-width:4px;paint-order:stroke;stroke-linejoin:round}
#atlas-predaja #at-plot.at-moving{cursor:grabbing}
#atlas-predaja #at-tip{position:absolute;pointer-events:none;z-index:2;max-width:min(85%,280px);background:var(--popover);color:var(--popover-foreground)}
#atlas-predaja .at-foot{margin-block:var(--sp)}
#atlas-predaja .at-block{display:grid;gap:var(--sp);margin-block:var(--sp)}
#atlas-predaja .at-more{margin-top:calc(var(--sp)*1.5)}
#atlas-predaja .at-more summary{font-weight:500}
#atlas-predaja .at-refs{opacity:.8}
#atlas-predaja .at-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(210px,100%),1fr));gap:var(--sp)}
#atlas-predaja .at-rows{display:grid;gap:calc(var(--sp)*1.2)}
#atlas-predaja .at-act{display:flex;flex-wrap:wrap;gap:var(--sp);align-items:center}
#atlas-predaja strong{font-weight:500}
@container (max-width:480px){#atlas-predaja .at-rows{gap:var(--sp)}}
</style>
<script>
(()=>{
const root=document.getElementById('atlas-predaja'), $=id=>root.querySelector('#at-'+id);
const N='http://www.w3.org/2000/svg', plot=$('plot'), panel=$('panel'), tip=$('tip');
const C=i=>'var(--viz-series-'+i+')',fg='var(--foreground)',bg='var(--background)';
const names=['','Potopi i ptice','Vatra i darovi','Postanak i obnova','Propast','Bogovi i divovi','Krajolici'];
const add=(par,tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;par.append(a);return a};
const button=(par,txt,run)=>{const b=add(par,'button','btn',txt);b.type='button';b.addEventListener('click',run);return b};
const sv=(par,tag,attrs,txt)=>{const a=document.createElementNS(N,tag);for(const k in attrs)a.setAttribute(k,attrs[k]);if(txt!==undefined)a.textContent=txt;par.append(a);return a};
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const bce='pr. Kr.',ce='po. Kr.';
const date=y=>Math.abs(y)+'. '+(y<0?bce:ce);
const interval=(a,b)=>a<0&&b<0?(-a)+'.–'+(-b)+'. '+bce:a>0?a+'.–'+b+'. '+ce:date(a)+' – '+date(b);
const D=[],index=new Map();
function item(id,label,row,year,group,when,source,description,kind='text',range=null,work=null,more=''){
 const d={id,label,row,year,group,when,source,description,kind,range,work:work||source,more,tt:new Set(),adj:new Set()};
 index.set(id,d);D.push(d);
}
item('ice','Otapanje leda',0,-10400,6,'oko 14 550.–6250. pr. Kr.','Lambeck i sur., PNAS 2014.','Glavna faza deglacijacije trajala je tisućljećima. Kako su se ledeni pokrovi smanjivali, more je u više navrata raslo različitim brzinama.','geo',[-14550,-6250]);
item('gulf','Perzijski zaljev',1,-8000,6,'oko 12 000.–4000. pr. Kr.','K. Lambeck, Earth and Planetary Science Letters 142, 1996.','Kroz Hormuški tjesnac more ulazi u bazen. Središnji se dio počinje puniti oko 10 550., a zapadni oko 9550. pr. Kr. Obala se stoljećima pomiče. Veza s određenom pričom o potopu nije utvrđena.','geo',[-12000,-4000]);
item('black','Crno more',2,-7500,6,'rani holocen, okvirno 8. tisućljeće pr. Kr.','Woods Hole Oceanographic Institution, Danube Delta Holds Answers to Noah’s Flood Debate','Nakon ponovnog povezivanja sa Sredozemljem mijenjaju se obale Crnog mora. O brzini, razmjeru i mogućem odjeku u pripovijestima još se raspravlja.','geo');
item('dog','Doggerland',3,-5600,6,'oko 6200.–5000. pr. Kr.','British Geological Survey · Sveučilište Warwick, istraživanje sedimenata Doggerlanda','Cunami Storegga pogađa obale Sjevernog mora. Dio kopna između Britanije i kontinenta ostaje vidljiv još stoljećima unatoč dugotrajnom porastu mora.','geo',[-6200,-5000]);
item('kish','Poplave u Kišu',4,-2900,6,'oko 2900. pr. Kr.','R. L. Raikes, Iraq 28, 1966.','Arheolozi su našli nanose nekoliko različitih poplava. Ni za jednu se ne može utvrditi da je baš ona opisana u mezopotamskim epovima.','geo');
item('anun','Anunaki',8,-2150,5,'oko 2150. pr. Kr.','Gudeini natpisi iz Lagaša · ORACC, Anunna','Među najranijim spomenima imena Anuna za skupinu mezopotamskih bogova. U mnogo kasnijem prijepisu Gilgameša podižu baklje dok nadolazi oluja.');
item('jishi','Žuta rijeka',0,-1920,6,'predloženo oko 1920. pr. Kr.','Wu i sur., Science 2016. · rasprava u časopisu Science 2017.','U klancu Jishi istražuju se tragovi goleme poplave nakon pucanja prirodne brane. Datum i povezivanje s junakom Yuom ostaju sporni.','geo');
item('king','Popis kraljeva',1,-1800,1,'prizma oko 1800. pr. Kr.','Sumerski popis kraljeva · Ashmolean Museum AN1923.444','U tekstu potop dijeli vladare na one prije i poslije velike vode. Nakon potopa kraljevska se vlast spušta u Kiš.');
item('atra','Atrahasis',2,-1635,1,'17. st. pr. Kr.','Babilonski ep o Atrahasisu III','Bog Enki otkriva junaku opasnost i upućuje ga da podigne brod. Preživjeli nakon potopa prinosi žrtvu.');
item('ziu','Ziusudra',3,-1600,1,'pločica oko 1600. pr. Kr.','Sumerska priča o potopu, ETCSL 1.7.4','Kralj preživljava sedam dana i noći oluje, spašava životinje i ljudski rod. An i Enlil daju mu vječni život u Dilmunu.');
item('ra','Ra i Hator',5,-1330,3,'primjerak iz 14. st. pr. Kr.','Egipat · Knjiga nebeske krave, Tutankamonovo svetište','Ra šalje božicu protiv ljudi, zatim zaustavlja pokolj pivom obojenim crveno. Tekućina ovdje spašava ljude.');
item('manu','Manu i riba',2,-800,1,'kasno vedsko razdoblje, približno 1. tisućljeće pr. Kr.','Šatapatha Brahmana 1.8.1','Malena riba koju Manu odgoji upozorava ga na potop. Nakon što veže brod za njezin rog, ona ga vodi do sjeverne planine. Ovdje riba još nije izrijekom nazvana Višnuom.');
item('zeus','Zeus i Titani',11,-700,5,'oko 700. pr. Kr.','Heziod, Teogonija 617–735','Zeus se protiv Titana služi gromovima i munjama. Pobjeda nad prethodnim naraštajem bogova mijenja vlast nad svijetom.');
item('fire','Prometej',10,-700,2,'oko 700. pr. Kr.','Heziod, Poslovi i dani 42–58 · Teogonija 507–616','Zeus uskraćuje ljudima vatru. Prometej je krade u šupljoj stabljici i vraća ljudima. Zeus ga kažnjava okovima i orlom koji mu izjeda jetru. U drugoj priči Prometej savjetuje sina kako preživjeti potop.','text',null,'Poslovi i dani','vatra ljudima · Prometheus');
item('pan','Pandora',9,-700,2,'oko 700. pr. Kr.','Heziod, Poslovi i dani 59–105','Kao odgovor na krađu vatre Zeus šalje Pandoru Epimeteju. Iz velike posude izlaze ljudske nevolje. Nada ostaje unutra. Poznata „Pandorina kutija” u Heziodovu je grčkom tekstu pithos, velika posuda.','text',null,'Poslovi i dani','Pandorina kutija · Epimetej');
item('gil','Gilgameš',4,-650,1,'ninivska pločica iz 7. st. pr. Kr.','Ep o Gilgamešu XI · British Museum K.3375','Utnapištim pripovijeda Gilgamešu kako je preživio potop. Anunaki podižu baklje, brod staje na planini, a junak pušta golubicu, lastavicu i gavrana. Sam ep ima starije obrade.','text',null,null,'Utnapištim');
const genesis='Knjiga Postanka',gedate='važne obrade u 6.–5. st. pr. Kr.';
item('eden','Eden',8,-500,2,gedate,'Postanak 2–3','Adam i Eva jedu plod sa stabla spoznaje i napuštaju vrt. S Pandorom ih povezuje pitanje kako ljudski život postaje težak. Radnja pripada početku svijeta u priči.','text',[-600,-400],genesis,'Adam i Eva');
item('nef','Nefili',6,-500,5,gedate,'Postanak 6,1–4','Prije potopa spominju se sinovi Božji, ljudske kćeri i Nefili. Knjiga Stražara kasnije razvija priču o palim anđelima i divovima.','text',[-600,-400],genesis);
item('noa','Noa',5,-500,1,gedate,'Postanak 6–9','Arka pristaje na gorju Ararat. Noa pušta gavrana, potom u tri navrata golubicu. Ona drugi put donosi list masline. Nakon izlaska iz arke duga postaje znak saveza.','text',[-600,-400],genesis,'potop i arka');
item('lot','Sodoma i Gomora',7,-500,4,gedate,'Postanak 19','Glasnici izvode Lota i dio obitelji prije nego što gradove zahvate oganj i sumpor. U biblijskom slijedu to je više naraštaja nakon Noe. Identifikacija nalazišta ostaje nesigurna.','text',[-600,-400],genesis,'Lot');
item('atl','Atlantida',3,-360,4,'oko 360. pr. Kr.','Platon, Timej 23e–25d i Kritija 108e','U dijalozima je rat smješten oko devet tisuća godina prije Solona. Poslije rata nestaje otok. Na osi je Platonovo vrijeme. Za potonuće Atlantide nema utvrđenog povijesnog datuma.');
item('yu','Veliki Yu',0,-320,1,'4. st. pr. Kr.','Kina · Mencije 3A.4 i 3B.9','Prema kineskoj priči Yu spašava ljude otvarajući riječna korita i vodeći vodu prema moru. Njegova je zadaća obuzdati vodu kako bi se zemlja mogla obrađivati.');
item('beros','Beros',4.9,-280,1,'rano 3. st. pr. Kr.','Babilonska povijest, FGrH 680 F 4b','Xisouthros tri puta pušta ptice. Drugi se put vraćaju blatnih nogu, a treći se put ne vraćaju. Tekst se očuvao u kasnijim navodima.');
item('enok','Enok',6.15,-250,5,'oko 3. st. pr. Kr.','1 Enok, Knjiga Stražara 6–16','Radnja prethodi Noinu potopu. Stražari silaze među ljude, prenose im opasna znanja i postaju očevi divova. Rukopis 4Q201 iz Kumrana mlađi je od nastanka ovoga dijela knjige.');
item('sui','Suiren',10,-240,2,'3. st. pr. Kr.','Kina · Han Feizi 49, Pet štetočina','Mudrac bušenjem drveta dobiva vatru i omogućuje kuhanje. Usporedi to s Prometejem koji vatru odnosi od bogova. Različiti odgovori na pitanje kako je čovjek ovladao vatrom.','text',null,null,'paljenje vatre');
item('nuwa','Nüwa',1,-139,3,'139. pr. Kr.','Kina · Huainanzi 6, Lanming xun','Nakon sloma nebeskih oslonaca i poplava Nüwa topi kamenje pet boja da popravi nebo. Nogama goleme kornjače učvršćuje svijet i zaustavlja vode.','text',null,'Huainanzi','obnova neba');
item('yi','Hou Yi',9,-139,2,'139. pr. Kr.','Kina · Huainanzi 8, Benjing xun','Deset sunaca prži zemlju. Junak Yi gađa sunca da spasi život. U poznatoj verziji obara devet i jedno ostavlja na nebu.','text',null,'Huainanzi','deset sunaca');
const epic='Mahabharata',maha='oko 400. pr. Kr. – 400. po. Kr.',mr=[-400,400];
item('fish','Manu i Brahma',2,1,1,maha,'Mahabharata III, pripovijest o ribi','U umetnutoj priči o davnom potopu Manu u lađu prima sedam mudraca i sjemenje. Riba koja ih spašava otkriva da je Brahma.','text',mr,epic);
item('war','Krišna i Arđuna',11,1,5,maha,'Mahabharata VI, Bhagavadgita','Prije bitke na Kurukšetri Arđuna se dvoumi treba li se boriti protiv rođaka. Krišna, njegov vozar, govori o djelovanju i dužnosti. Tekst se oblikovao stoljećima. Godina bitke nije poznata.','text',mr,epic,'Kurukšetra');
item('arms','Božanska oružja',10.95,1,4,maha,'Mahabharata X, 14–15','Arđuna i Ašvataman posežu za razornim oružjima. Mudraci Vjasa i Narada interveniraju. Arđuna svoje oružje povlači. Opis je pjesnički.','text',mr,epic,'Ašvataman');
item('dva','Dvaraka',3,1,4,maha,'Mahabharata XVI, Mausala parva','Nakon rata i Krišnina odlaska Arđuna izvodi preživjele. More prodire u napušteni grad. Manuov potop pripada drugoj priči u istom epu.','text',mr,epic);
item('lk','Luka',5,85,4,'oko 80.–90. po. Kr.','Luka 17,26–30','Evanđelje u istom govoru izravno uspoređuje Noin potop i Lotov bijeg iz Sodome. Povezuje ih iznenadnost katastrofe.','text',[80,90]);
item('joseph','Josip Flavije',4,94,1,'93./94. po. Kr.','Židovske starine I, 91–93','Flavije pripovijeda kako se golubica vraća blatna i donosi maslinovu grančicu. Zatim spominje Berosa u vezi s ostacima lađe. Ne kaže da je od njega preuzeo priču o blatu.');
item('peter','2 Petrova',6,125,5,'vjerojatno prva polovica 2. st.','2 Petrova 2,4–8','Autor povezuje kažnjene anđele, Nou i potop, pa propast Sodome i Gomore i spašavanje Lota. Datiranje je sporno.','text',[100,150]);
item('deu','Deukalion i Pira',7,125,1,'približno 1.–2. st. po. Kr.','Pseudo-Apolodor, Biblioteka 1.7.1–2','Prometej je Deukalionov otac. Pandora i Epimetej Pirini su roditelji. Po Prometejevu savjetu par se spašava od potopa u drvenoj škrinji i pristaje na Parnasu. Od bačenog kamenja nastaju ljudi.','text',[1,200],null,'grčki potop');
item('pangu','Pangu',8,250,3,'3. st. po. Kr.','Kina · Xu Zheng, Sanwu liji i predaja Wuyun linianji','U početnom kaosu nalik jajetu Pangu razdvaja nebo i zemlju. U drugoj verziji dijelovi njegova tijela postaju krajolik. Sličan motiv ima nordijski Ymir.');
item('nuh','Nuh',4.5,622,1,'610.–632. prema islamskoj predaji','Kur’an, Hud 11,36–48','Nuh je upozoren na potop. Njegov sin vjeruje da će ga spasiti planina. Lađa se na kraju zaustavlja na Džudiju.','text',[610,632],'Kur’an');
item('lut','Lut',6.8,622,4,'610.–632. prema islamskoj predaji','Kur’an, Hud 11,77–83','Glasnici kažu Lutu da noću povede svoju obitelj. Predaja o propasti njegova naroda nalazi se u istoj suri kao Nuhova priča.','text',[610,632],'Kur’an');
item('matsya','Višnu · Matsya',0,850,1,'8.–10. st.','Bhagavata Purana 8.24','Višnu se pojavljuje u liku rogate ribe. Spašava Satjavratu, budućeg Manua, sa sedam mudraca. To je kasnija indijska obrada priče o spasonosnoj ribi.','text',[700,1000]);
const sn='Snorri, Prozna Edda',pc='Pjesnička Edda · Codex Regius',snDate='oko 1220.',pcDate='rukopis oko 1270.';
item('ymir','Ymir i Odin',8,1220,3,snDate,'Prozna Edda · Gylfaginning 7–9','Odin, Vili i Ve ubijaju Ymira. Od njegova tijela grade svijet. U poplavi krvi preživljavaju div Bergelmir i njegova žena. Poslije bogovi stvaraju prvi ljudski par, Aska i Emblu.','text',null,sn,'Bergelmir · Vili i Ve');
item('birds','Odinovi gavrani',4,1220,1,snDate,'Prozna Edda · Gylfaginning 38','Huginn i Muninn svakog jutra obilaze svijet i Odinu donose vijesti. Kao u pričama o potopu ptice izviđaju prostor. Ovdje ih Odin šalje svakodnevno, bez poplave.','text',null,sn,'Huginn i Muninn');
item('loki','Loki i Baldr',7,1220,5,snDate,'Prozna Edda · Gylfaginning 49–50','Frigg traži obećanje da ništa neće nauditi Baldru, no izuzima imelu. Loki vodi ruku slijepog Höda. Hitac imelom ubija Baldra. Bogovi zatim kažnjavaju Lokija.','text',null,sn,'Frigg · Höd');
item('rag','Ragnarök',5.5,1220,4,snDate,'Prozna Edda · Gylfaginning 51–53','U proročanstvu Fenrir proždire Odina. Thor ubija svjetsku zmiju Jörmunganda, a zatim umire od otrova. Nakon Surtova ognja i potonuća zemlja ponovno izranja iz mora.','text',null,sn,'Fenrir · Thor · Surt');
item('odin','Odin i rune',10,1270,5,pcDate,'Pjesnička Edda · Hávamál 138–141 i Völuspá 28','Odin visi devet noći na stablu, ranjen kopljem, i stječe rune. U drugoj pjesmi spominje se njegovo oko ostavljeno u Mimirovu zdencu. Datum pripada sačuvanom rukopisu.','text',null,pc,'Mimir · devet noći');
item('thor','Thor i Freyja',11,1270,5,pcDate,'Pjesnička Edda · Þrymskviða','Div Thrym ukrade čekić Mjölnir i traži Freyju za ženu. Thor prerušen u mladenku s Lokijem odlazi na svadbu i vraća čekić.','text',null,pc,'Loki · Mjölnir');
item('maya','Popol Vuh',2,1556,3,'zapis oko 1554.–1558.','K’iche’ Maje · Popol Vuh','Drveni ljudi ne pamte svoje tvorce. Nakon potopa i propasti toga naraštaja slijedi stvaranje ljudi od kukuruza. Ximénezov je prijepis s početka 18. stoljeća.','text',null,null,'Maje');
item('azt','Četvrto sunce',1,1558,3,'1558.','Nahua · Leyenda de los Soles','Potop završava četvrto doba. Tata i Nene sklanjaju se u izdubljeno deblo, a ljudi koje poplava odnosi pretvaraju se u ribe.','text',null,null,'Azteci · Tata i Nene');
item('donn','Donnelly',3,1882,6,'1882.','Ignatius Donnelly, Atlantis: The Antediluvian World','Autor je pretpostavio da civilizacije imaju zajedničko podrijetlo na Atlantidi. Arheologija tu pretpostavku nije potvrdila.','idea');
item('rose','Oaza u Zaljevu',0,2010,6,'objava 2010.','J. Rose, Current Anthropology 51','Rad iznosi hipotezu o nekadašnjem ljudskom utočištu na sada potopljenom kopnu Perzijskog zaljeva. Opseg naseljenosti ostaje nepoznat.','idea');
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
function extra(title,summary,source){
 topics.push({title,short:title,summary,source,rows:[]});
}
extra('Kako su ljudi dobili vatru','Prometej donosi vatru koju je Zeus sakrio. Suiren otkriva način da se vatra dobije iz drveta. U jednoj priči presudna je krađa, u drugoj vještina.','Heziod, Poslovi i dani 42–58 · Han Feizi 49');
extra('Pandora i početak nevolja','Kod Hezioda Zeus na Prometejevu krađu vatre odgovara slanjem Pandore. U Postanku se život ljudi mijenja nakon jedenja ploda. Ta usporedba ne podrazumijeva da je Pandora isto što i Eva.','Poslovi i dani 42–105 · Post 2–3');
extra('Od Prometeja i Pandore do potopa','Prometej i Epimetej braća su. Deukalion je Prometejev sin, a Pira kći Epimeteja i Pandore. Upravo taj par preživi grčki potop.','Pseudo-Apolodor, Biblioteka 1.7.1–2 · Heziod, Poslovi i dani');
extra('Cijena znanja','Odin se izlaže patnji za rune. U Postanku spoznaja je povezana s gubitkom vrta, a u Enoku anđeli prenose opasne vještine. Prometej trpi kaznu zbog vatre.','Hávamál 138–141 · Post 3 · 1 Enok 8 · Teogonija 521–616');
extra('Ptice kao glasnici','Utnapištim i Noa šalju ptice da provjere stanje nakon potopa. Odinovi gavrani svakodnevno donose vijesti o svijetu. Uspoređuje se uloga ptica, a ne vrsta katastrofe.','Gilgameš XI · Post 8 · Gylfaginning 38');
extra('Svijet iz tijela diva','U kineskoj predaji dijelovi Panguova tijela postaju dijelovi krajolika. U nordijskoj predaji Odin i braća od Ymirova tijela oblikuju svijet.','Predaje pripisane Xu Zhengu · Gylfaginning 7–8');
extra('Kina · spašavanje svijeta','Yu otvara riječne tokove, Nüwa zatvara pukotine na nebu, a Hou Yi obuzdava paklenu žegu. Posebne priče povezuje obnova uvjeta za život.','Mencije 3A.4 i 3B.9 · Huainanzi 6 i 8');
extra('Odin, Thor, Loki i sudbina bogova','Ymirova smrt prethodi uređenju svijeta. Odin traga za znanjem, a Thor i Loki nadmudruju diva. Nakon Baldrove smrti slijedi proročanstvo o Ragnaröku. Godine na crti označavaju zapise tih predaja.','Prozna Edda, Gylfaginning · Pjesnička Edda, Völuspá, Hávamál i Þrymskviða');
const edges=[];
function link(k,col,...routes){
 const t=topics[k];t.col=col;t.items=new Set();
 for(const route of routes){
   const ids=route.replace(/^\?/,'').split(' ');
   ids.forEach((id,i)=>{
     const d=index.get(id);
     if(!d)throw new Error('Nepoznat čvor '+id);
     d.tt.add(k);t.items.add(d);
     if(!i)return;
     const a=index.get(ids[i-1]);
     d.adj.add(a);a.adj.add(d);
     edges.push({a,b:d,k,col,dash:route.startsWith('?')});
   });
 }
}
link(0,1,'gil noa joseph','gil beros joseph');
link(1,6,'ice gulf','ice dog','ice black','?gulf king','?black atra','king atra ziu');
link(2,4,'noa lk lot','noa peter lot','lk nuh lut','lot lut');
link(3,1,'atra gil noa nuh','atra ziu','manu deu nuh','noa deu');
link(4,1,'manu fish matsya');
link(5,4,'fish war arms dva');
link(6,5,'zeus war rag','war arms');
link(7,5,'anun gil nef enok ymir','nef peter');
link(8,4,'atl dva lot','dva rag','lot lk lut');
link(9,3,'ra noa rag maya azt');
link(10,6,'dog gulf','?gulf rose','?atl donn');
link(11,6,'?kish atra','?jishi yu','atra yu');
link(12,4,'lot arms rag');
link(13,2,'fire sui');
link(14,2,'fire pan eden');
link(15,2,'pan deu fire');
link(16,2,'fire eden enok odin fire');
link(17,1,'gil birds','noa birds');
link(18,3,'pangu ymir');
link(19,3,'yu nuwa yi');
link(20,5,'ymir odin birds','odin thor loki rag','thor rag');
const bins=new Map();
for(const d of D.filter(d=>d.kind==='text')){
  const yr=d.year<0?d.year:d.year-1;
  const base=500*Math.floor(yr/500);
  if(!bins.has(base))bins.set(base,{a:base<0?base:base+1,b:base<0?base+499:base+500,t:new Set(),w:new Set(),v:[],isBin:true});
  const b=bins.get(base);b.w.add(d.work);b.v.push(d);
  for(const k of d.tt)b.t.add(k);
}
const ordered=[...bins.values()].sort((a,b)=>b.t.size-a.t.size||b.w.size-a.w.size);
const peak=ordered[0];
const topNodes=[...D].sort((a,b)=>b.tt.size-a.tt.size||b.adj.size-a.adj.size);
const choices=$('event'),themes=$('topic');
themes.add(new Option('Sve teme ('+topics.length+')',''));
for(const [lo,hi,name] of [[0,13,'Prvih 13 mreža'],[13,topics.length,'Nove poveznice']]){
 const opt=add(themes,'optgroup');opt.label=name;
 topics.slice(lo,hi).forEach((t,i)=>opt.append(new Option((lo+i+1)+'. '+t.title,lo+i)));
}
choices.add(new Option('Svi čvorovi ('+D.length+')',''));
const groups=[
 ['Grčka','pan fire deu zeus atl'],
 ['Nordijske predaje','odin birds thor loki ymir rag'],
 ['Kina','yu sui nuwa yi pangu'],
 ['Mezopotamija i Egipat','anun king atra ziu gil beros ra'],
 ['Postanak i židovski spisi','eden nef noa lot enok joseph'],
 ['Indija','manu fish war arms dva matsya'],
 ['Kršćanstvo i islam','lk peter nuh lut'],
 ['Srednja Amerika','maya azt'],
 ['Prirodne pojave','ice gulf black dog kish jishi'],
 ['Naknadne hipoteze','donn rose']
];
for(const [title,keys] of groups){
 const p=add(choices,'optgroup');p.label=title;
 for(const k of keys.split(' ')){
  const d=index.get(k);p.append(new Option(d.id==='pan'?'Pandorina kutija':d.id==='fire'?'Prometej i vatra':d.label,k));
 }
}
for(let i=1;i<names.length;i++){const v=add($('key'),'span');add(v,'i').style.background=C(i);v.append(document.createTextNode(names[i]))}
for(const b of ordered){
 const tr=add($('counts'),'tr');
 button(add(tr,'td'),interval(b.a,b.b),()=>showBin(b));
 add(tr,'td','tabular-nums',b.t.size);add(tr,'td','tabular-nums',b.w.size);
}
const lead=$('lead');
lead.append('Najviše tema povezuju zapisi iz razdoblja ');
add(lead,'strong','',interval(peak.a,peak.b));
lead.append(' ('+peak.t.size+' od '+topics.length+').');
const cut=-2200,ratio=16;
const time=y=>y<cut?cut+(y-cut)/ratio:y>0?y-1:y;
const year=u=>Math.round(u<cut?cut+(u-cut)*ratio:u>=0?u+1:u)||-1;
const domain=D.flatMap(d=>(d.range||[d.year]).map(time)),begin=Math.min(...domain),end=Math.max(...domain);
const full=end-begin;
let W=0,H=0,L=0,R=0,top=0,bottom=0,span=full,start=begin;
let selected=null,chosen=-1,bin=null,hover=null;
const active=()=>selected!==null||chosen>=0||bin!==null;
const x=u=>L+(u-start)*(R-L)/span;
const inv=px=>start+span*(px-L)/(R-L);
function activeNode(d){
 return selected?selected===d||selected.adj.has(d):chosen>=0?d.tt.has(chosen):bin?bin.v.includes(d):true;
}
const radius=d=>d.tt.size===1?6.6:W<490?8+.95*d.tt.size:8.5+1.15*d.tt.size;
const ctx=document.createElement('canvas').getContext('2d');
function measure(s){return Math.ceil(ctx.measureText(s).width)+3}
const line=(g,x1,y1,x2,y2,stroke,sw=1,opacity=1)=>sv(g,'line',{x1,y1,x2,y2,stroke,'stroke-width':sw,opacity});
function text(g,tx,ty,label,anchor='middle',cls=''){
 return sv(g,'text',{x:tx,y:ty,'text-anchor':anchor,'dominant-baseline':'central',class:cls},label);
}
function layout(){
 W=Math.floor(panel.getBoundingClientRect().width);
 if(W<1)return;
 const small=W<485;
 L=small?19:24;R=W-L;top=62;
 ctx.font='500 12px '+getComputedStyle(root).fontFamily;
 const coarse=matchMedia('(pointer:coarse)').matches;
 const minimum=coarse?45:35;
 const step=small?52:48;
 const fixed=[];
 let nrows=12;
 const main=['rag','lot','deu','fire','pan','noa','gil','odin','thor','yu','nuwa','gulf','war','loki','sui','pangu'];
 const prior=d=>main.includes(d.id)?100-main.indexOf(d.id):d.tt.size;
 for(const d of [...D].sort((a,b)=>prior(b)-prior(a))){
   const z=L+(time(d.year)-begin)*(R-L)/full;
   let row=0,score=Infinity;
   for(let j=0;j<=nrows;j++){
     let trial=Math.abs(d.row-j)*2+(j===nrows?2:0);
     for(const o of fixed){
       const dx=Math.abs(z-o.z),dy=Math.abs(j-o.row)*step;
       if(Math.hypot(dx,dy)<minimum){trial=Infinity;break}
       if(!dy&&dx<75)trial+=1.2;
     }
     if(trial<score){score=trial;row=j}
   }
   nrows=Math.max(nrows,row+1);
   fixed.push({z,row});
   d.y=top+32+step*row;
   d.priority=prior(d);
 }
 bottom=top+64+(nrows-1)*step;H=bottom+34;
 plot.setAttribute('viewBox','0 0 '+W+' '+H);
 plot.setAttribute('width',W);plot.setAttribute('height',H);
 draw();
}
const speed=()=>window.matchMedia('(prefers-reduced-motion:reduce)').matches?0:240;
let shown=[],labels=[],regions=[],viewFrame=0;
const inRange=d=>d.x>=L-.2&&d.x<=R+.2;
function axes(g){
 const small=W<480;
 const z=x(cut);
 const bars=bin||peak;
 regions=[];
 for(const v of bins.values()){
   const left=clamp(x(time(v.a)),L,R),right=clamp(x(time(v.b)+1),L,R);
   const w=right-left;
   if(w<2)continue;
   const current=v===bars, intensity=v.t.size/peak.t.size;
   const opacity=(current?.21:.045)+intensity*.21;
   sv(g,'rect',{x:left+.7,y:29,width:w-1.4,height:26,rx:2,fill:C(1),opacity});
   if(w>measure(v.t.size)+3)text(g,left+w/2,42,v.t.size,'middle',current?'at-heavy':'');
   if(w>=15)regions.push({x:left,y:25,w,h:33,d:v});
 }
 const a=clamp(x(time(bars.a)),0,W),b=clamp(x(time(bars.b)),0,W);
 if(b>a&&b-a<W*.93){
   sv(g,'rect',{x:a,y:top,width:b-a,height:bottom-top,fill:C(1),opacity:bin?.11:.066});
   line(g,a,top,a,bottom,C(1),1,.28);
   line(g,b,top,b,bottom,C(1),1,.28);
 }
 if(z>1&&z<W-1){
   line(g,z,top,z,bottom,fg,1,.27);
   sv(g,'path',{d:'M'+(z-5)+' '+(top+4)+'l4 -8m2 8l4 -8M'+(z-5)+' '+(bottom+4)+'l4 -8m2 8l4 -8',stroke:fg,fill:'none','stroke-width':1.4});
 }
 const occupied=[];
 function tick(u,label,special=false,force=false){
   const xx=x(u), tw=measure(label);
   if(xx<L-.2||xx>R+.2)return;
   const xx2=clamp(xx,tw/2+2,W-tw/2-2);
   if(!force&&occupied.some(([cx,cw])=>Math.abs(xx2-cx)<(cw+tw)/2+9))return;
   if(occupied.length>=(small?4:9))return;
   occupied.push([xx2,tw]);
   if(Math.abs(xx-z)>2||z<1||z>W-1)line(g,xx,top,xx,bottom,special?fg:'var(--border)',1,special?.2:.9);
   text(g,xx2,15,label,'middle',special?'at-heavy':'').setAttribute('opacity',special?1:.81);
 }
 const f=y=>y<0?'−'+(-y):'+'+y;
 const first=year(start),last=year(start+span);
 if(span>full*.98){
   tick(time(-14550),f(-14550));tick(time(-2200),f(-2200),true);
   tick(time(1),'+1',true);tick(time(2010),'+2010');
   for(const v of [-1000,1000,-1500,-500,500,-8000])tick(time(v),f(v));
 }else{
   if(first<=cut&&last>=cut)tick(cut,f(cut),true);
   if(first<0&&last>=1)tick(0,'+1',true);
   const seq=[1,2,5,10,20,25,50,100,200,250,500,1000,2000,2500,5000,10000];
   function part(a,b,rate){
     const step=seq.find(n=>n>=span*rate*(small?73:85)/(R-L))||10000;
     for(let i=Math.ceil(a/step)*step;i<=b;i+=step)if(i!==0)tick(time(i),f(i));
   }
   part(Math.max(first,cut),last,1);
   if(first<cut)part(first,Math.min(last,cut),ratio);
 }
 const axisEnd=text(g,W/2,H-14,(z>0&&z<W)?(W<500?'− pr. Kr. / + po. Kr. · Prije −2200 os je 16× kraća':'Godine (− pr. Kr. / + po. Kr.) · Prije 2200. pr. Kr. os je skraćena 16 puta'):'Godine · '+interval(first,last));
 axisEnd.setAttribute('class','axis-title');axisEnd.setAttribute('data-axis','x');
 axisEnd.setAttribute('opacity',.77);
 line(g,1,top,W-1,top,'var(--border)');
 line(g,1,bottom,W-1,bottom,'var(--border)');
}
function chooseEdge(e){
 if(selected)return e.a===selected||e.b===selected?2:selected.tt.has(e.k)?1:0;
 if(chosen>=0)return chosen===e.k?2:0;
 if(bin)return Number(bin.v.includes(e.a))+Number(bin.v.includes(e.b));
 return 1;
}
function routes(g){
 const buckets=new Map();
 for(const e of edges){
   const k=[e.a.id,e.b.id].sort().join('.');
   if(!buckets.has(k))buckets.set(k,[]);
   buckets.get(k).push(e);
 }
 const arcs=[];
 for(const es of buckets.values())es.forEach((e,j)=>{
   const {a,b,k}=e;
   if(Math.max(a.x,b.x)<0&&Math.abs(a.x-b.x)>30||Math.min(a.x,b.x)>W&&Math.abs(a.x-b.x)>30)return;
   const dx=b.x-a.x,dy=b.y-a.y;
   const dir=k%2===0?1:-1;
   let d;
   const spread=(j-(es.length-1)/2)*14;
   if(Math.abs(dx)<32||Math.abs(dy)>Math.abs(dx)*1.8){
     const bend=dir*clamp(Math.abs(dy)*.32,18,74)+spread;
     d='M '+a.x+' '+a.y+' C '+(a.x+bend)+' '+(a.y+dy*.25)+' '+(b.x+bend)+' '+(b.y-dy*.25)+' '+b.x+' '+b.y;
   }else{
     let bend=(Math.abs(dy)<25?dir*clamp(Math.abs(dx)*.13,15,48):0)+spread;
     if(Math.min(a.y,b.y)<top+45)bend=Math.abs(bend);
     if(Math.max(a.y,b.y)>bottom-45)bend=-Math.abs(bend);
     d='M '+a.x+' '+a.y+' C '+(a.x+dx*.42)+' '+(a.y+bend)+' '+(b.x-dx*.42)+' '+(b.y+bend)+' '+b.x+' '+b.y;
   }
   arcs.push({e,d,s:inRange(a)||inRange(b)?chooseEdge(e):0});
 });
 arcs.sort((a,b)=>a.s-b.s);
 for(const {e,d,s} of arcs){
   const opacity=s===0?.055:s===2?.91:active()?.37:.49;
   if(s===2)sv(g,'path',{d,fill:'none',stroke:bg,'stroke-width':4.5,opacity:.85});
   sv(g,'path',{d,fill:'none',stroke:C(e.col),'stroke-width':s===2?2.35:s===0?1:1.5,'stroke-dasharray':e.dash?'5 5':'none',opacity,'data-link':e.k});
 }
}
function overlap(a,b,space=2){return a.x<b.x+b.w+space&&a.x+a.w+space>b.x&&a.y<b.y+b.h+space&&a.y+a.h+space>b.y}
function bubble(g,d){
 const r=radius(d),xx=d.x,yy=d.y;
 const chosenNode=selected===d;
 const lit=activeNode(d);
 const col=C(d.group);
 const grp=sv(g,'g',{'data-key':d.id,'aria-label':d.label+', '+d.when+', tema '+d.tt.size});
 const round=(rr,fill,o=1)=>sv(grp,'circle',{cx:xx,cy:yy,r:rr,fill,opacity:o});
 if(chosenNode||hover===d){round(r+8,col,.17);sv(grp,'circle',{cx:xx,cy:yy,r:r+4,fill:'none',stroke:fg,'stroke-width':1.5,opacity:.82})}
 if(!active()&&d.tt.size>=4)round(r+5,col,.14);
 round(r+1.5,bg);
 const shape=(size,fill,op)=>{
   if(d.kind==='geo'){
    const s=size*1.48;
    return sv(grp,'rect',{x:xx-s/2,y:yy-s/2,width:s,height:s,rx:2,transform:'rotate(45 '+xx+' '+yy+')',fill,opacity:op});
   }
   if(d.kind==='idea')return sv(grp,'rect',{x:xx-size,y:yy-size,width:size*2,height:size*2,rx:1.5,fill,opacity:op});
   return round(size,fill,op);
 };
 shape(r,col,lit?1:.28);
 if(d.tt.size>1){
   shape(r-3,bg,1);shape(r-3,col,lit?.15:.06);
   text(grp,xx,yy,d.tt.size,'middle','at-heavy').setAttribute('opacity',lit?1:.53);
 }
}
function drawNames(g){
 labels=[];
 const guides=sv(g,'g',{'pointer-events':'none'});
 const boxes=shown.map(d=>{const r=radius(d)+(d===selected?5:1);return{x:d.x-r,y:d.y-r,w:2*r,h:2*r}});
 const sorted=[...shown].sort((a,b)=>((b===selected)-(a===selected))||Number(activeNode(b))-Number(activeNode(a))||b.priority-a.priority);
 for(const d of sorted){
  const lit=activeNode(d),r=radius(d)+(d===selected?6:1);
  if(active()&&!lit&&W<500)continue;
  const alt={lot:'Sodoma',king:'Kraljevi',arms:'Oružja',ymir:'Ymir',birds:'Gavrani',war:'Krišna',deu:'Deukalion',jishi:'Jishi',rose:'Oaza',kish:'Kiš',fish:'Brahma',matsya:'Matsya',joseph:'Flavije',anun:'Anunaki',gulf:'Zaljev'};
  const str=W>=550&&d.id==='pan'?'Pandorina kutija':W>=550&&d.id==='fire'?'Prometej i vatra':d.label;
  const wordW=measure(str),xx=d.x,yy=d.y;
  const chunks=[ [str] ];
  const words=str.split(' ');
  if(words.length>1)chunks.push([words.slice(0,Math.ceil(words.length/2)).join(' '),words.slice(Math.ceil(words.length/2)).join(' ')]);
  if(alt[d.id])chunks.push([alt[d.id]]);
  let match=null;
  for(const parts of chunks){
   const w=Math.max(...parts.map(measure)),h=parts.length*17;
   const sides=xx>W*.53?[-1,1]:[1,-1];
   const coords=[];
   for(const a of sides)coords.push([xx+a*(w/2+r+5),yy]);
   coords.push([xx,yy+r+5+h/2],[xx,yy-r-5-h/2]);
   for(const a of sides)for(const dy of [1,-1])coords.push([xx+a*(w/2+r+2),yy+dy*(h/2+7)]);
   for(const a of sides)for(const dy of [1,-1])coords.push([xx+a*w*.35,yy+dy*(h/2+r+5)]);
   for(const [cx,cy] of coords){
     const B={x:clamp(cx-w/2,2,W-w-2),y:cy-h/2,w,h};
     if(B.y<top+1||B.y+h>bottom-1)continue;
     if(boxes.some(b=>overlap(B,b,3)))continue;
     match={...B,parts};break;
   }
   if(match)break;
  }
  if(!match){
    let best=d===selected?Infinity:49;
    for(const parts of chunks){
      const w=Math.max(...parts.map(measure)),h=parts.length*17;
      for(const gap of [r+6,r+14,r+25,r+36,r+48,r+64,r+83]){
        if(gap>best+10)break;
        for(let j=0;j<20;j++){
          const da=j*Math.PI/10,dx=Math.cos(da),dy=Math.sin(da);
          const B={x:clamp(xx+dx*(gap+w/2)-w/2,3,W-w-3),y:clamp(yy+dy*(gap+h/2)-h/2,top+2,bottom-h-2),w,h};
          const tx=clamp(xx,B.x,B.x+w),ty=clamp(yy,B.y,B.y+h);
          const dist=Math.hypot(tx-xx,ty-yy);
          if(dist>best||dist<=r+1||boxes.some(b=>overlap(B,b,2)))continue;
          let blocked=false;
          for(let s=r+3;s<dist-1;s+=3){
            const x=xx+(tx-xx)*s/dist,y=yy+(ty-yy)*s/dist;
            if(boxes.some(b=>x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h)){blocked=true;break}
          }
          if(blocked)continue;
          match={...B,parts,tx,ty,dist};best=dist;
        }
      }
      if(match)break;
    }
    if(!match)continue;
    if(match.dist>r+7)line(guides,xx+(match.tx-xx)*(r+1.5)/match.dist,yy+(match.ty-yy)*(r+1.5)/match.dist,match.tx,match.ty,fg,1,.5);
  }
  boxes.push(match);labels.push({...match,d});
  match.parts.forEach((p,j)=>{
    const l=text(g,match.x+match.w/2,match.y+8.5+j*17,p,'middle','at-lab'+(d===selected||d.tt.size>=4?' at-heavy':''));
    l.setAttribute('opacity',lit?1:.44);
    l.setAttribute('data-label',d.id);
  });
 }
}
function draw(){
 if(!W)return;
 plot.replaceChildren();
 const defs=sv(plot,'defs',{}),clip=sv(defs,'clipPath',{id:'atlas-margine'});
 sv(clip,'rect',{x:0,y:top+1,width:W,height:bottom-top-2});
 for(const d of D)d.x=x(time(d.year));
 shown=D.filter(inRange);
 axes(sv(plot,'g',{}));
 const g=sv(plot,'g',{'clip-path':'url(#atlas-margine)'});
 if(selected?.range){
  const a=x(time(selected.range[0])),b=x(time(selected.range[1]));
  sv(g,'rect',{x:a,y:top,width:Math.max(1,b-a),height:bottom-top,fill:C(selected.group),opacity:.08});
  line(g,a,selected.y,b,selected.y,C(selected.group),6,.54);
 }
 routes(g);
 for(const d of shown)bubble(g,d);
 drawNames(g);
 if(!shown.length)text(g,W/2,(top+bottom)/2,'Nema čvorova u ovom razdoblju','middle','at-lab');
 const hit=sv(plot,'g',{'aria-hidden':'true'});
 for(const v of regions)sv(hit,'rect',{x:v.x,y:v.y,width:v.w,height:v.h,fill:'transparent',class:'cursor-interaction','data-period':v.d.a});
 $('range').textContent=regions.length?'Broj različitih tema u 500 godina':'Godine zapisa i prirodnih pojava';
 for(const d of shown)sv(hit,'circle',{cx:d.x,cy:d.y,r:matchMedia('(pointer:coarse)').matches?22:17,'data-chart-hit':d.id,fill:'transparent',class:'cursor-interaction'});
 for(const b of labels)sv(hit,'rect',{x:b.x,y:b.y,width:b.w,height:b.h,fill:'transparent',class:'cursor-interaction','data-label-hit':b.d.id});
 $('zoom').textContent=(full/span).toLocaleString('hr-HR',{maximumFractionDigits:1})+'×';
 $('minus').disabled=span>=full-.1;
 $('plus').disabled=span<=minSpan+.01;
 $('prev').disabled=start<=begin+.1;
 $('next').disabled=start+span>=end-.1;
 plot.setAttribute('aria-label','Mreža od '+date(year(start))+' do '+date(year(start+span))+' · '+shown.map(d=>d.label).join(', '));
}
const minSpan=full/140;
function bounds(s,r){
 const q=clamp(r,minSpan,full);
 return [clamp(s,begin,end-q),q];
}
function hideTip(){tip.hidden=true;hover=null}
function view(s,r,animate=false){
 hideTip();cancelAnimationFrame(viewFrame);
 const [ns,nr]=bounds(s,r);
 const dt=animate?speed():0;
 if(!dt){start=ns;span=nr;draw();return}
 const old=start,os=span,t0=performance.now();
 function tick(t){
   const p=clamp((t-t0)/dt,0,1),e=1-(1-p)**3;
   start=old+(ns-old)*e;span=os+(nr-os)*e;
   draw();if(p<1)viewFrame=requestAnimationFrame(tick);
 }
 viewFrame=requestAnimationFrame(tick);
}
function zoom(factor,px,animate=true){
 const p=clamp((px-L)/(R-L),0,1),r=clamp(span/factor,minSpan,full);
 view(start+(span-r)*p,r,animate);
}
function forItems(items){
 const tt=items.map(d=>time(d.year)),lo=Math.min(...tt),hi=Math.max(...tt);
 const r=Math.max(520,(hi-lo)*1.28);
 view((lo+hi-r)/2,r,true);
}
function home(){
 selected=null;bin=null;chosen=-1;info();view(begin,full,true);
}
function showBin(v){
 bin=v;selected=null;chosen=-1;info();
 const u=time(v.a),z=time(v.b);
 view(u-80,z-u+160,true);
}
function selectNet(k){
 if(k<0){home();return}
 chosen=k;bin=null;selected=null;info();
 forItems([...topics[k].items]);
}
function pick(d,move=false){
 hideTip();
 if(!d){home();return}
 if(selected===d&&!move){selected=null;info();draw();return}
 selected=d;chosen=-1;bin=null;
 info();
 if(move&&!inRange(d))view(time(d.year)-span/2,span,true);
 else draw();
}
function info(){
 const wrap=$('info');
 wrap.replaceChildren();
 const body=add(wrap,'div','at-rows');
 const foot=$('foot');
 themes.value=chosen<0?'':String(chosen);
 choices.value=selected?selected.id:'';
 const nameButtons=(title,items)=>{
   const a=add(body,'div','at-act');
   add(a,'span','text-small at-refs',title);
   for(const d of items)button(a,d.label,()=>pick(d,true));
 };
 if(selected){
   const d=selected,when=d.kind==='geo'?'Pojava':d.kind==='idea'?'Pretpostavka':'Zapis';
   const row=add(body,'div','at-act');
   add(row,'h3','',d.id==='pan'?'Pandorina kutija':d.label);
   add(row,'span','text-small',when+' · '+d.when);
   add(body,'div','',d.description);
   add(body,'div','text-small at-refs',d.source);
   const a=add(body,'div','at-act');
   add(a,'span','text-small at-refs','Teme');
   for(const k of d.tt)button(a,topics[k].title,()=>selectNet(k));
   nameButtons('Izravne veze',[...d.adj].sort((a,b)=>a.year-b.year));
   const actions=add(body,'div','at-act');
   button(actions,'Približi čvor',()=>{const r=clamp(span*.42,minSpan,full);view(time(d.year)-r/2,r,true)});
   button(actions,'Prikaži sve njegove veze',()=>forItems([d,...d.adj]));
   button(actions,'Ukloni odabir',()=>{selected=null;info();draw()});
   foot.textContent=d.label+' · '+d.when+' · Broj tema '+d.tt.size+' · Izravne veze ('+d.adj.size+')';
 }else if(chosen>=0){
   const t=topics[chosen];
   add(body,'h3','',t.title);
   add(body,'div','',t.summary);
   add(body,'div','text-small at-refs',t.source);
   nameButtons('Čvorovi',[...t.items].sort((a,b)=>a.year-b.year));
   if(t.rows.length){
     const more=add(body,'details');add(more,'summary','cursor-interaction','Pojedinosti iz izvorne mreže');
     const grid=add(more,'div','at-block text-small');
     for(const [title,sub,detail] of t.rows.flat()){
       const r=add(grid,'div');add(r,'strong','',title+' · '+sub);add(r,'div','',detail);
     }
   }
   foot.textContent='Tema '+(chosen+1)+' od '+topics.length+' · Broj čvorova '+t.items.size+' · Blijede linije prikazuju ostale teme.';
 }else if(bin){
   add(body,'h3','',interval(bin.a,bin.b));
   add(body,'div','','Teme ('+bin.t.size+') · Izvori ('+bin.w.size+') · Čvorovi ('+bin.v.length+')');
   nameButtons('U ovom razdoblju',bin.v);
   const details=add(body,'details');
   add(details,'summary','cursor-interaction','Sve teme u razdoblju ('+bin.t.size+')');
   const topicsHere=add(add(details,'div','at-block'),'div','at-act');
   for(const k of [...bin.t].sort((a,b)=>a-b))button(topicsHere,topics[k].title,()=>selectNet(k));
   const near=add(body,'div','at-act');
   add(near,'span','text-small at-refs','Druga razdoblja');
   for(const v of ordered.filter(x=>x!==bin).slice(0,3))button(near,interval(v.a,v.b),()=>showBin(v));
   foot.textContent=interval(bin.a,bin.b)+' · Priče iz istog djela računaju se kao jedan izvor.';
 }else{
   foot.textContent='Broj u krugu = broj tema · Puna točka = jedna tema · Romb = prirodna pojava · Kvadrat = hipoteza · Isprekidana linija = nesigurna veza';
   add(body,'h3','','Najviše zajedničkih tema');
   const lead=add(body,'div','at-act');
   for(const d of topNodes.filter(d=>d.tt.size>=topNodes[2].tt.size).slice(0,6))button(lead,d.label+' · '+d.tt.size,()=>pick(d,true));
   add(body,'div','text-small at-refs','Položaj označava vrijeme zapisa ili nalaza. Linije pokazuju srodne motive, bez pretpostavke da se radi o istom događaju.');
 }
}
function screen(e){
 const r=plot.getBoundingClientRect();
 return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};
}
function hit(p,coarse=false){
 const region=regions.find(b=>p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h);
 if(region)return region.d;
 const label=labels.find(b=>p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h);
 if(label)return label.d;
 let dist=coarse?23:18,match=null;
 for(const d of shown){
   const dis=Math.hypot(p.x-d.x,p.y-d.y);
   if(dis<=dist){match=d;dist=dis}
 }
 return match;
}
function showTip(p){
 const d=hit(p);
 if(d===hover)return;
 if(!d){hideTip();return}
 hover=d;
 tip.replaceChildren();
 if(d.isBin){
   add(tip,'div','',interval(d.a,d.b));
   add(tip,'div','text-small','Teme ('+d.t.size+') · Izvori ('+d.w.size+') · Čvorovi ('+d.v.length+')');
 }else{
   add(tip,'div','',d.label+' · '+d.when);
   add(tip,'div','text-small',d.source);
   add(tip,'div','text-small','Teme ('+d.tt.size+') · Izravne veze ('+d.adj.size+')');
 }
 tip.hidden=false;
 tip.style.left=clamp((d.isBin?p.x:d.x)-tip.offsetWidth/2,4,W-tip.offsetWidth-4)+'px';
 tip.style.top=(d.isBin?60:d.y>tip.offsetHeight+26?d.y-tip.offsetHeight-20:d.y+20)+'px';
}
const touches=new Map();
let drag=null;
const fingers=()=>{
 const [a,b]=touches.values();return {center:(a.x+b.x)/2,length:Math.max(Math.hypot(a.x-b.x,a.y-b.y),6)};
};
plot.addEventListener('pointerdown',e=>{
 if(e.button!==0)return;
 cancelAnimationFrame(viewFrame);hideTip();
 const p=screen(e);touches.set(e.pointerId,p);
 plot.setPointerCapture(e.pointerId);
 if(touches.size===1)drag={from:p,start,span,moved:false};
 if(touches.size===2){const f=fingers();drag={moved:true,length:f.length,anchor:inv(f.center),span}}
});
plot.addEventListener('pointermove',e=>{
 const p=screen(e);
 if(!touches.has(e.pointerId)){if(e.pointerType==='mouse'&&!touches.size)showTip(p);return}
 touches.set(e.pointerId,p);
 if(touches.size===2&&drag.length){
   const f=fingers(),r=clamp(drag.span*drag.length/f.length,minSpan,full);
   view(drag.anchor-(f.center-L)*r/(R-L),r);
 }else if(touches.size===1&&drag.from){
   const dx=p.x-drag.from.x;
   if(Math.hypot(dx,p.y-drag.from.y)>5)drag.moved=true;
   if(drag.moved){plot.classList.add('at-moving');view(drag.start-dx*drag.span/(R-L),drag.span)}
 }
});
function endDrag(e){
 if(!touches.has(e.pointerId))return;
 const p=screen(e);touches.delete(e.pointerId);
 if(!touches.size){
   if(drag&&!drag.moved&&e.type==='pointerup'){
     const d=hit(p,e.pointerType!=='mouse');
     if(d?.isBin)showBin(d);else if(d)pick(d);else if(active()){selected=null;chosen=-1;bin=null;info();draw()}
   }
   drag=null;plot.classList.remove('at-moving');
 }else if(touches.size===1)drag={from:[...touches.values()][0],moved:true,start,span};
}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])plot.addEventListener(ev,endDrag);
plot.addEventListener('pointerleave',hideTip);
plot.addEventListener('wheel',e=>{
 if(touches.size)return;
 const p=screen(e);
 if(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)){
   if(span<full){e.preventDefault();view(start+(e.deltaX||e.deltaY)*span/(R-L),span)}
   return;
 }
 const d=e.deltaY*(e.deltaMode===1?16:1);
 if(!d||d>0&&span>=full-.1&&!e.ctrlKey||d<0&&span<=minSpan+.01&&!e.ctrlKey)return;
 e.preventDefault();zoom(Math.exp(-clamp(d,-140,140)*(e.ctrlKey?.012:.0035)),p.x,false);
},{passive:false});
choices.addEventListener('change',()=>pick(index.get(choices.value),true));
themes.addEventListener('change',()=>selectNet(themes.value===''?-1:Number(themes.value)));
const anchor=()=>selected&&inRange(selected)?selected.x:W/2;
$('plus').onclick=()=>zoom(1.65,anchor());
$('minus').onclick=()=>zoom(1/1.65,anchor());
$('prev').onclick=()=>view(start-span*.35,span,true);
$('next').onclick=()=>view(start+span*.35,span,true);
$('all').onclick=home;
$('peak').onclick=()=>showBin(peak);
const resize=new ResizeObserver(()=>{if(panel.clientWidth&&Math.abs(panel.getBoundingClientRect().width-W)>=1)requestAnimationFrame(layout)});
resize.observe(panel);
info();layout();
document.fonts.ready.then(layout);
})();
</script>
