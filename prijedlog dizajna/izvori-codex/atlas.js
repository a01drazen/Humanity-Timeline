const $=id=>document.getElementById(id), main=document.querySelector('main'), drawer=$('drawer'), panel=$('body');
const db=JSON.parse($('data').textContent), {dogadaji:all,teme:themes,kronologija:dates}=db;
const uniq=list=>[...new Set(list)], keys=Object.keys;
const by=Object.fromEntries(all.map(d=>[d.id,d]));
const years=y=>Math.abs(y).toLocaleString('hr')+'. '+(y<0?'pr. Kr.':'po. Kr.');
const pad=i=>String(i).padStart(2,'0');
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
const html=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const datesOf=new Map(dates.timelines.flatMap(s=>s.events.map(i=>[i,s])));
const names=d=>db.imena[d.id]?.split('|')||[];
const places=db.mjesta.map(([id,name,lon,lat,types,url])=>({id,name,lon,lat,url,pins:Object.entries(types).flatMap(([role,ids])=>ids.split(' ').map(i=>({role,d:by[i]})))}));
const locations=d=>places.filter(p=>p.pins.some(v=>v.d===d));
const roles={radnja:'Mjesto radnje',nalaz:'Nalazište zapisa',pojava:'Prirodna pojava',podrucje:'Šire područje'};
const kind={text:'Zapis',geo:'Prirodna pojava',idea:'Hipoteza'};
const links=db.veze.flatMap((t,k)=>t.veze.map(e=>({...e,k,ids:e.par.split(' ')})));
const edges=d=>links.filter(e=>e.ids.includes(d.id));
const themeNodes=themes.map(t=>uniq(t.routes.flatMap(s=>s.replace('?','').split(' '))).map(i=>by[i]).sort((a,b)=>a.year-b.year));
const normIndex=new Map(all.map(d=>[d,clean([d.label,d.section,d.source,d.when,d.more,d.description,...names(d),...locations(d).map(p=>p.name),...edges(d).map(e=>themes[e.k].title)].join(' '))]));
const icons={
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2C6 7 6 17 12 22 18 17 18 7 12 2Z',
 arrow:'M3 12h18m-7-7 7 7-7 7',left:'M21 12H3m7-7-7 7 7 7',up:'M5 19 19 5M5 5h14v14',
 back:'M15 5 8 12l7 7',next:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 net:'M12 8a3 3 0 1 0 0-6 3 3 0 1 0 0 6M5 22a3 3 0 1 0 0-6 3 3 0 1 0 0 6M19 22a3 3 0 1 0 0-6 3 3 0 1 0 0 6M10 8l-4 8m8-8 4 8M8 19h8',
 book:'M12 6C10 4 6 3 2 4v15c4-1 8 0 10 2 2-2 6-3 10-2V4c-4-1-8 0-10 2v15',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 time:'M2 12h4m4 0h5m4 0h3M8 14a2 2 0 1 0 0-4 2 2 0 1 0 0 4M17 14a2 2 0 1 0 0-4 2 2 0 1 0 0 4M8 9V4m9 11v5',
 save:'M5 3h14v18l-7-5-7 5Z',search:'M21 21l-5-5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.6',
 close:'M5 5l14 14M19 5 5 19',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 play:'M7 4l12 8-12 8Z',pause:'M6 5h3v14H6zM15 5h3v14h-3z',
 focus:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 filter:'M2 7h4m4 0h12M8 9a2 2 0 1 0 0-4 2 2 0 1 0 0 4M2 17h12m4 0h4M16 19a2 2 0 1 0 0-4 2 2 0 1 0 0 4',
 people:'M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21c0-9 16-9 16 0M17 4q6 3 0 8M19 15q4 1 4 6',
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 7l-3 7-7 3 3-7Z',
 path:'M3 4h11a4 4 0 0 1 0 8h-4a4 4 0 0 0 0 8h11m-3-3 3 3-3 3',
 export:'M12 2v13l-5-5m5 5 5-5M3 16v5h18v-5'
};
const ic=(k,n=19)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="${['play','pause'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
const btn=(action,title,content,cls='')=>`<button type="button" data-do="${html(action)}" class="${cls}" title="${html(title)}" aria-label="${html(title)}">${content}</button>`;
const ib=(action,title,key,cls='icon')=>btn(action,title,ic(key,20),cls);
const cta=(action,title,key='arrow',cls='primary')=>btn(action,title,title+ic(key),cls);
const chip=(action,name,key='',active=false)=>btn(action,name,(key?ic(key,16):'')+name,'chip'+(active?' active':''));
const opts=(arr,val)=>arr.map(([id,text])=>`<option value="${html(id)}" ${String(val)===String(id)?'selected':''}>${text}</option>`).join('');
const row=(action,name,sub='',key='next')=>btn(action,name,`<span><b>${name}</b>${sub?`<small>${sub}</small>`:''}</span>${ic(key)}`,'result');
const item=d=>row('node:'+d.id,d.label,d.when);
const topic=i=>row('topic:'+i,themes[i].title,themeNodes[i].map(d=>d.label).join(' · '));
const mapButton=d=>locations(d).length?chip('map:'+d.id,'Na karti','globe'):'';
const noResults='<p class="note">Nema rezultata za odabrane uvjete.</p>';
const select=(id,label,options,value)=>`<label>${label}<select id="${id}">${opts(options,value)}</select></label>`;
const tag=text=>`<div class="eyebrow">${text}</div>`;
const title=(meta,name)=>tag(meta)+`<h2>${name}</h2>`;
const section=t=>`<h3>${t}</h3>`;
const actions=s=>`<div class="actions">${s}</div>`;
let saved=new Set(),timer,closeMap,closeHero,trail=[],view='',current='gil';
const storageKey='atlas-prijedlog-'+variant;
try{saved=new Set(JSON.parse(localStorage.getItem(storageKey)||'[]'))}catch{}
function toast(t){
 (drawer.open?drawer:document.body).append($('status'));$('status').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('status').textContent='',2400)
}
function bookmark(d){
 const on=saved.has(d.id);
 return ib('save:'+d.id,on?'Ukloni iz spremljenog':'Spremi zapis','save','icon bookmark'+(on?' marked':''));
}
function catalogue(){
 panel.innerHTML=title('Zbirka','Pretraži atlas')+`<div class="field">${ic('search')}<input id="query" type="search" placeholder="Ime, mjesto, motiv ili izvor" aria-label="Pretraži"></div>
 <div class="fields">${select('what','Vrsta',[['','Sve vrste'],...Object.entries(kind)])}
 ${select('where','Skupina',[['','Sve skupine'],...db.postavke.groups.map(g=>[g,g])])}</div>
 <div id="results"></div>${cta('export','Preuzmi podatke','export','outline')}`;
 function list(){
  const q=clean($('query').value.trim());
  const hits=all.filter(d=>(!$('what').value||d.kind===$('what').value)&&(!$('where').value||d.section===$('where').value)&&q.split(/\s+/).every(s=>normIndex.get(d).includes(s)));
  const people=uniq(hits.flatMap(names)).filter(n=>q&&clean(n).includes(q));
  const sites=places.filter(p=>q&&clean(p.name).includes(q)&&p.pins.some(x=>hits.includes(x.d)));
  const motifs=themes.map((t,i)=>i).filter(i=>q&&clean(themes[i].title).includes(q)&&themeNodes[i].some(d=>hits.includes(d)));
  $('results').innerHTML=actions(people.map(n=>chip('person:'+n,n,'people')).join('')+sites.map(p=>chip('place:'+p.id,p.name,'pin')).join(''))+
  motifs.map(topic).join('')+section('Rezultati · '+hits.length)+(hits.sort((a,b)=>a.year-b.year).map(item).join('')||noResults);
 }
 $('query').oninput=$('what').onchange=$('where').onchange=list;list();$('query').focus();
}
function detail(d){
 const s=datesOf.get(d.id), specimen=db.primjerci[d.id]||db.kasnijiPrimjerci[d.id];
 const refs=(db.poveznice[d.id]||[]).map(l=>`<a target="_blank" rel="noopener" href="${html(l.url)}">${l.naziv} ${ic('up',14)}</a>`).join('');
 const nearby=all.filter(x=>x!==d&&x.section!==d.section&&Math.abs(x.year-d.year)<=100).sort((a,b)=>Math.abs(d.year-a.year)-Math.abs(d.year-b.year)).slice(0,3);
 return title(d.section,d.label)+`<p class="leadText">${d.description}</p>`+
 actions(bookmark(d)+mapButton(d)+chip('net:'+d.id,'Veze ('+edges(d).length+')','net')+chip('time:'+d.id,'Na crti','time'))+
 `<dl>${d.kind==='text'?`<dt>${s?'Vrijeme radnje':'Slijed u predaji'}</dt><dd>${s?s.when:dates.undated[d.id]}${s?`<small>${s.note}</small>`:''}</dd>`:''}
 <dt>${kind[d.kind]}</dt><dd>${d.when}</dd>${specimen?`<dt>Sačuvani primjerak</dt><dd>${specimen}</dd>`:''}
 <dt>Izvor</dt><dd>${d.source}${refs}</dd></dl>`+
 (d.id==='king'?cta('kings','Osam kraljeva','arrow','outline'):'')+
 (names(d).length?section('Ljudi i likovi')+actions(names(d).map(n=>chip('person:'+n,n)).join('')):'')+
 locations(d).map(p=>row('place:'+p.id,p.name,p.pins.filter(x=>x.d===d).map(x=>roles[x.role]).join(' · '),'pin')).join('')+
 section('Teme')+uniq(edges(d).map(e=>e.k)).map(topic).join('')+
 (nearby.length?section('U drugim skupinama unutar 100 godina')+'<small>Prema oznaci zapisa ili pojave, bez pretpostavke o uzroku.</small>'+nearby.map(item).join(''):'');
}
function network(d){
 const neighbors=uniq(edges(d).flatMap(e=>e.ids)).filter(id=>id!==d.id);
 return title('Mreža predaja',d.label)+actions(chip('node:'+d.id,'Otvori zapis','book')+mapButton(d)+chip('topics','Sve teme','net'))+
 `<p>Odaberi susjedni čvor za nastavak ili otvori objašnjenje veze.</p><div class="branches">`+
 neighbors.map(id=>`<div>${row('net:'+id,by[id].label,by[id].when,'net')}
 ${edges(d).filter(e=>e.ids.includes(id)).map(e=>`<details><summary>${themes[e.k].title} · ${db.vrsteVeza[e.vrsta]}</summary>
 <small>${db.sigurnosti[e.sigurnost]}</small><p>${e.opis}</p><small>${themes[e.k].source}</small>${actions(chip('topic:'+e.k,'Istraži temu')+chip('node:'+id,'Pogledaj izvor'))}</details>`).join('')}</div>`).join('')+'</div>';
}
function timeline(id){
 panel.innerHTML=title('Kronologija','Vremenska crta')+actions(chip('compare','Usporedi pojave','time')+chip('kings','Sumer prije potopa'))+
 `<div class="fields">${select('basis','Poredak',[['text','Zapisi i pojave'],['story','Radnje i pojave']])}
 ${select('culture','Skupina',[['','Sve skupine'],...db.postavke.groups.map(g=>[g,g])])}</div>
 <div id="times"></div>`;
 function draw(){
  const story=$('basis').value==='story';
  const stamp=d=>story&&d.kind!=='geo'?datesOf.get(d.id)?.lo:d.year;
  const items=all.filter(d=>(!$('culture').value||d.section===$('culture').value)&&stamp(d)).sort((a,b)=>stamp(a)-stamp(b));
  $('times').innerHTML=`<small>${story?'Samo radnje s vremenskim okvirom i prirodne pojave.':'Prema oznaci zapisa, primjerka ili pojave. Za raspon je položaj približan.'}</small><div class="ticks">`+
    (items.map(d=>btn('node:'+d.id,d.label,`<span>${years(stamp(d))}</span><div><b>${d.label}</b><small>${d.when}</small>${datesOf.has(d.id)?`<small>Radnja · ${datesOf.get(d.id).when}</small>`:''}</div>`,d.id===id?'chosen':'')).join('')||noResults)+'</div>';
 }
 $('basis').onchange=$('culture').onchange=draw;draw();
 if(id)panel.querySelector('.chosen')?.scrollIntoView({block:'center'});
}
function compare(){
 panel.innerHTML=title('Usporedba','Predaje i prirodne pojave')+`<p>Najmanji vremenski razmak između raspona. Blizina datuma ne potvrđuje zajednički uzrok.</p>
 <div class="fields">${select('gap','Najveći razmak',[0,50,100,150,250,500].map(n=>[n,n?n+' godina':'Preklapanje']),150)}
 ${select('region','Područje',[[0,'Sve regije'],[1,'Ista šira regija']])}</div><div id="pairs"></div>`;
 function list(){
  const out=[],yr=y=>y>0?y-1:y;
  for(const h of dates.hazards){
   const d=by[h],[a,b]=d.range||[d.year,d.year];
   for(const s of dates.timelines.filter(s=>s.kind==='myth')){
    const delta=Math.max(0,yr(s.lo)-yr(b),yr(a)-yr(s.hi)),key=s.events[0];
    if(delta>+$('gap').value||+$('region').value&&!dates.sameArea.some(([x,y])=>x===h&&y===key))continue;
    out.push(`<article class="pair">${tag(delta?delta+' god.':'Preklapanje')}${row('node:'+h,d.label,d.when)}${row('node:'+key,s.label,s.when)}</article>`)
   }
  }
  $('pairs').innerHTML=section('Broj parova · '+out.length)+(out.join('')||noResults);
 }
 $('gap').onchange=$('region').onchange=list;list();
}
function show(screen,back=false,restore=null){
 const camera=$('planet')?.snapshot?.();
 stopAuto();if(closeMap)closeMap();closeMap=null;
 if(!drawer.open){trail=[];drawer.showModal()}
 else if(!back&&view!==screen)trail.push({screen:view,camera,scroll:panel.scrollTop,fields:[...panel.querySelectorAll('input,select')].map(el=>[el.id,el.value])});
 view=screen;
 const [key,arg]=screen.split(':'), d=by[arg],t=themes[+arg];
 drawer.classList.toggle('wide',key==='map');drawer.classList.toggle('enlarged',key==='image');
 $('bar').innerHTML=(trail.length?btn('back','Natrag',ic('left')+'Natrag','plain'):tag('Atlas predaja'))+ib('close','Zatvori','close');
 panel.scrollTop=0;
 if(key==='catalog')catalogue();
 else if(key==='time')timeline(arg);
 else if(key==='compare')compare();
 else if(key==='map'){
  panel.innerHTML=`<div id="planet"></div>`;closeMap=planet($('planet'),d||by[current],false,'',null,restore);
 }else if(key==='node')panel.innerHTML=detail(d);
 else if(key==='net')panel.innerHTML=network(d||by[current]);
 else if(key==='topics')panel.innerHTML=title('Tematske veze','Motivi i teme')+themes.map((_,i)=>topic(i)).join('');
 else if(key==='topic')panel.innerHTML=title('Tema '+pad(+arg+1),t.title)+`<p class="leadText">${t.summary}</p><small>${t.source}</small>`+
 actions(chip('route:'+arg,'Prikaži na karti','globe')+chip('topics','Sve teme'))+
 themeNodes[arg].map(item).join('')+
 (t.rows.length?section('Pojedinosti iz izvora')+t.rows.flat().map(([a,b,c])=>`<details><summary>${a} · ${b}</summary><p>${c}</p></details>`).join(''):'');
 else if(key==='route'){
  drawer.classList.add('wide');panel.innerHTML='<div id="planet"></div>';closeMap=planet($('planet'),themeNodes[arg][0],false,arg,null,restore)
 }else if(key==='place'){
  const p=places.find(p=>p.id===arg);
  panel.innerHTML=title('Mjesto ili šire područje',p.name)+`<p>Položaj je približan. Područje tradicije može se razlikovati od mjesta radnje ili nalazišta.</p>`+
  p.pins.map(x=>row('node:'+x.d.id,x.d.label,roles[x.role]+' · '+x.d.when)).join('')+actions(chip('loc:'+arg,'Položaj na globusu','globe'))+
  (p.url?`<a href="${p.url}" target="_blank" rel="noopener">Vanjski izvor ${ic('up')}</a>`:'');
 }else if(key==='loc'){
  const p=places.find(p=>p.id===arg);
  drawer.classList.add('wide');panel.innerHTML='<div id="planet"></div>';closeMap=planet($('planet'),p.pins[0].d,false,'',p,restore)
 }else if(key==='person'){
  panel.innerHTML=title('Ljudi i likovi',arg)+`<p>${db.ljudi.find(p=>p.ime===arg)?.opis||''}</p>`+all.filter(d=>names(d).includes(arg)).map(item).join('');
 }else if(key==='people')panel.innerHTML=title('Kazalo','Ljudi i likovi')+actions(uniq(all.flatMap(names)).sort((a,b)=>a.localeCompare(b,'hr')).map(n=>chip('person:'+n,n)).join(''));
 else if(key==='kings')panel.innerHTML=title('Sumer prije potopa','Osam kraljeva')+`<p>Prizma WB 444 navodi ukupno 241 200 godina. Kalendarski početak i završetak niza nisu poznati.</p>`+
  db.sumer.kings.map(k=>`<details><summary>${k.name} · ${k.city} · ${k.years.toLocaleString('hr')} god.<i style="width:${k.years/432}%" class="king"></i></summary><p>${k.note}</p></details>`).join('')+item(by.king);
 else if(key==='saved')panel.innerHTML=title('Osobna zbirka','Spremljeno')+([...saved].filter(id=>by[id]).map(id=>`<div class="line">${item(by[id])}${bookmark(by[id])}</div>`).join('')||'<p>Otvori zapis i odaberi oznaku knjižne vrpce za spremanje.</p>');
 else if(key==='about')panel.innerHTML=title('Codex · '+pad(variant),'O atlasu')+`<p>Usporedi motive u ${all.length} zapisa, pojava i hipoteza. Zbirka obuhvaća ${themes.length} tema i ${links.length} tematske veze.</p><p>Klizač na globusu prolazi zapis po zapis. Razmak između susjednih oznaka ne mjeri trajanje. Isprekidane crte prate tematske veze.</p><p>Godine radnje ovise o izvoru i odabranom računu. Datacija zapisa ili primjerka čita se zasebno. Približni položaji i današnje obale služe orijentaciji. Crte među mjestima prikazuju tematske veze. Ne utvrđuju put širenja predaje.</p><p>Prizori i prikazi predmeta umjetničke su interpretacije izrađene ImageGenom. Za identifikaciju predmeta koristi inventarni broj u zapisu.</p>
 <p>Ovaj prijedlog povezuje izvorni Atlas predaja s kartom Codexa, dopunama Claudea i idejama za vremenski pregled Geminija.</p><p>Reljef, kopno i rijeke · <a href="https://www.naturalearthdata.com/downloads/50m-raster-data/50m-natural-earth-1/" target="_blank" rel="noopener">Natural Earth</a>. Projekcija · D3 Geo. Pisma · Manrope i Bodoni Moda.</p>`+actions(chip('kings','Sumer')+chip('compare','Usporedba')+chip('people','Ljudi')+chip('export','Izvezi JSON','export'));
 else if(key==='image')panel.innerHTML=title('Umjetnička interpretacija',d.label)+'<div class="enlargeArea">'+btn('enlarge','Promijeni povećanje',objectImage(exhibits.findIndex(e=>e[0]===arg)))+'</div>'+'<p>Ilustracija motiva za ovu zbirku. Inventarni podaci odnose se na zapis naveden u izvoru.</p>'+item(d);
}
drawer.addEventListener('close',()=>{closeMap?.();closeMap=null;view=''});
drawer.onclick=e=>{if(e.target===drawer)drawer.close()};
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!['INPUT','SELECT'].includes(e.target.tagName)&&!e.ctrlKey&&!e.metaKey){e.preventDefault();show('catalog')}
});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]');if(!el)return;
 const action=el.dataset.do,[key,arg]=action.split(':');
 if(key==='close')drawer.close();
 else if(key==='enlarge')el.classList.toggle('larger');
 else if(key==='back'){
  const old=trail.pop();if(!old)return;
  show(old.screen,true,old.camera);
  for(const [id,v] of old.fields)if(id&&$(id)&&$(id).value!==v){$(id).value=v;$(id).dispatchEvent(new Event('change'));$(id).dispatchEvent(new Event('input'))}
  panel.scrollTop=old.scroll;
 }else if(key==='save'){
  if(saved.has(arg))saved.delete(arg);else saved.add(arg);
  let msg=saved.has(arg)?'Zapis spremljen':'Zapis uklonjen';
  try{localStorage.setItem(storageKey,JSON.stringify([...saved]))}catch{msg+=' · samo tijekom ovog posjeta'}
  document.querySelectorAll('[data-do="save:'+arg+'"]').forEach(b=>b.outerHTML=bookmark(by[arg]));
  if(view==='saved')show('saved',true);toast(msg)
 }else if(key==='export'){
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}));a.download='atlas-predaja.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }else if(key==='home'){stopAuto();closeHero?.();start()}
 else if(key==='slide')switchSlide(+arg);
 else if(key==='auto')toggleAuto();
 else show(action);
});
