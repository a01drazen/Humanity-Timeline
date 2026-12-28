const $ = id => document.getElementById(id);
const [model, cfg] = JSON.parse($('data').textContent);
const {dogadaji:nodes, teme:topics, kronologija:dates, postavke:{groups}, sumer} = model;
const app = $('app'), find = $('find');
const uniq = a => [...new Set(a)];
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
const escapeText = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const pad = i => String(i).padStart(2,'0');
const label = {text:'Zapis',geo:'Prirodna pojava',idea:'Hipoteza'};
const role = {nalaz:'Nalazište zapisa',radnja:'Mjesto u priči ili opisu',pojava:'Područje pojave',podrucje:'Širi kontekst'};
const byId = Object.fromEntries(nodes.map(d=>[d.id,d]));
const sorted = items => [...items].sort((a,b)=>a.year-b.year);
const choices = (pairs,value) => pairs.map(([k,v])=>`<option value="${escapeText(k)}" ${String(k)===String(value)?'selected':''}>${escapeText(v)}</option>`).join('');
const iso = y => Math.abs(y).toLocaleString('hr')+'. '+(y<0?'pr. Kr.':'po. Kr.');
const yearRange = (a,b) => a===b ? iso(a) : iso(a)+' – '+iso(b);
const art = (name) => `<div class="art ${name}" aria-hidden="true"></div>`;
const stories = new Map(dates.timelines.flatMap(s=>s.events.map(id=>[id,s])));
const places = cfg.mjesta.map(([id,name,lon,lat,relations,url])=>{
  const pins=Object.entries(relations).flatMap(([type,ids])=>ids.split(' ').map(key=>({type,d:byId[key]})));
  return {id,name,lon,lat,pins,url};
});
const people = id => cfg.imena[id]?.split('|') || [];
const locations = id => places.filter(p=>p.pins.some(pin=>pin.d.id===id));
const edges = [];
const notes=new Map(cfg.veze.flatMap(t=>t.veze.map(v=>[t.tema+'|'+v.par,v])));
const members = topics.map((t,i)=>{
  const ids=[];
  for(const route of t.routes){
    const chain=route.replace(/^\?/,'').split(' ');
    ids.push(...chain);
    chain.slice(1).forEach((b,j)=>edges.push({i,a:chain[j],b,maybe:route.startsWith('?'),note:notes.get(t.title+'|'+chain[j]+' '+b)}));
  }
  return sorted(uniq(ids).map(id=>byId[id]));
});
const topicsFor = d => topics.map((_,i)=>i).filter(i=>members[i].includes(d));
const titleIndex = str => topics.findIndex(t=>t.title===str);
const searchIndex = new Map(nodes.map(d=>[d,norm([d.label,d.section,d.source,d.when,d.description,d.more,d.work,
  stories.get(d.id)?.when,dates.undated[d.id],...people(d.id),...locations(d.id).map(p=>p.name),...topicsFor(d).map(i=>topics[i].title)].join(' '))]));
const matches = (d,q) => norm(q).trim().split(/\s+/).every(s=>searchIndex.get(d).includes(s));
const paths = {
 search:'M20 20l-4.6-4.6 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
 bookmark:'M5 3h14v18l-7-5-7 5Z', close:'M5 5l14 14M19 5 5 19',
 arrow:'M3 12h18m-7-7 7 7-7 7', left:'M21 12H3m7-7-7 7 7 7', go:'M5 19 19 5M5 5h14v14',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
 book:'M12 6C10 4 6 3 2 4v15c4-1 8 0 10 2 2-2 6-3 10-2V4c-4-1-8 0-10 2v15',
 net:'M12 8a3 3 0 1 0 0-6 3 3 0 1 0 0 6M5 22a3 3 0 1 0 0-6 3 3 0 1 0 0 6M19 22a3 3 0 1 0 0-6 3 3 0 1 0 0 6M10 8l-4 8m8-8 4 8M8 19h8',
 plus:'M4 12h16M12 4v16', minus:'M4 12h16',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 download:'M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6',
 star:'M12 1l2 8 9 3-9 2-2 9-2-9-9-2 9-3Z'
};
const icon = (key,size=19) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
$('search').innerHTML=icon('search',21)+'<span>Pretraži</span><kbd>/</kbd>';
$('saved').innerHTML=icon('bookmark',21);
$('close').innerHTML=icon('close');
let saved=new Set(), slide=0, timer, cleanup=()=>{};
try{ saved=new Set(JSON.parse(localStorage.getItem('codex-atlas-1')||'[]')); }catch{}
const saveButton = key => `<button data-save="${key}" aria-pressed="${saved.has(key)}" class="save" title="${saved.has(key)?'Ukloni iz spremljenog':'Spremi'}" aria-label="${saved.has(key)?'Ukloni iz spremljenog':'Spremi'}">${icon('bookmark',20)}</button>`;
function toggleSave(el){
 const k=el.dataset.save;
 if(saved.has(k)) saved.delete(k); else saved.add(k);
 let note=saved.has(k)?'Spremljeno':'Uklonjeno iz spremljenog';
 try{localStorage.setItem('codex-atlas-1',JSON.stringify([...saved]))}catch{note+=' · samo tijekom ovog posjeta'}
 el.outerHTML=saveButton(k);
 if(page==='spremljeno')render();
 $('notice').textContent=note;
 clearTimeout(timer);timer=setTimeout(()=>$('notice').textContent='',2200);
}
const empty='<p class="empty">Nema rezultata za ovaj odabir.</p>';
function nodeRow(d,subtitle=d.when,href='zapis/'+d.id,name=d.label){
 return `<a class="row" href="#${href}"><span class="dot ${d.kind}"></span><span><strong>${name}</strong><small>${subtitle}</small></span>${icon('go',17)}</a>`;
}
const topicRow=i=>`<a class="row" href="#tema/${i}"><em>${pad(i+1)}</em><span><strong>${topics[i].title}</strong><small>${members[i].length} ${members[i].length<5?'čvora':'čvorova'}</small></span>${icon('arrow')}</a>`;
const sectionHead=(title,href,text)=>`<div class="sectionHead"><h2>${title}</h2><i></i>${href?`<a class="link" href="#${href}">${text} ${icon('arrow')}</a>`:''}</div>`;
const tag=s=>`<div class="tag">${icon('star',15)} ${s}</div>`;
const heading=(title,over,controls='')=>`<div class="heading"><div>${tag(over)}<h1>${title}</h1></div><div class="actions">${controls}</div></div>`;
const openMap=(params='',text='Na karti')=>`<a class="btn" href="#karta${params?'?'+params:''}">${icon('globe')}${text}</a>`;
const peopleLinks=d=>people(d.id).map(name=>`<a class="pill" href="#osoba/${encodeURIComponent(name)}">${name}</a>`).join('');
function feature(){
 const f=cfg.izbor[slide],i=titleIndex(f.tema);
 $('hero').innerHTML=`${art(f.slika)}<div class="wrap lead"><div>
   <div class="eyebrow"><i></i>Istaknuta tema</div>
   <h1 class="${f.tema.length>20?'long':''}">${f.tema}</h1><p>${f.opis}</p>
   <div class="actions"><a class="btn gold" href="#tema/${i}">Istraži temu ${icon('arrow')}</a>${openMap('tema='+i,'Prikaži na karti')}</div>
  </div><div class="pager">
   <button aria-label="Prethodna tema" data-shift="-1">${icon('left')}</button>
   <b>${pad(slide+1)}</b><span><i style="width:${100*(slide+1)/cfg.izbor.length}%"></i></span>${pad(cfg.izbor.length)}
   <button aria-label="Sljedeća tema" data-shift="1">${icon('arrow')}</button></div></div>`;
}
function home(){
 app.innerHTML=`<section id="hero" aria-live="polite"></section>
 <div class="wrap"><section>${sectionHead('Istraži po kulturama','kulture','Sve kulture')}
 <div class="cards">${cfg.kulture.map((name,i)=>`<a class="culture" href="#katalog?grupa=${i}">
  <div class="print">${art('k'+i)}</div><div class="caption"><div><h3>${name}</h3><small>${icon('book',15)} ${nodes.filter(d=>d.section===groups[i]).length} zapisa</small></div>${icon('go',20)}</div></a>`).join('')}</div></section>
 <section>${sectionHead('Odabrane teme','teme','Sve teme ('+topics.length+')')}
 <div class="columns">${cfg.istaknute.map(t=>topicRow(titleIndex(t))).join('')}</div></section></div>`;
 feature();
}
function cultures(){
 return heading('Kulture i predaje','Zbirke')+`<div class="columns">${groups.map((g,i)=>nodes.some(d=>d.kind==='text'&&d.section===g)&&g!=='Povijesni zapisi'?`<a class="row" href="#katalog?grupa=${i}"><em>${pad(i+1)}</em><strong>${g}</strong>${icon('arrow')}</a>`:'').join('')}</div>`;
}
function topic(i){
 const t=topics[i],items=members[i];
 const extra=t.rows.flat().map(([a,b,c])=>`<p><b>${a} · ${b}</b><br>${c}</p>`).join('');
 return heading(t.title,'Tema '+pad(i+1)+' / '+topics.length,saveButton('tema/'+i)+openMap('tema='+i))+
 `<div class="split"><article><p class="intro">${t.summary}</p>
 <div class="actions"><a class="btn" href="#mreza/${items[0].id}?tema=${i}">${icon('net')} Veze u temi</a><a class="btn" href="#vrijeme?tema=${i}">Vremenska crta ${icon('arrow')}</a></div>
 ${items.map(d=>`<div class="passage"><small>${d.when}</small><h3><a href="#zapis/${d.id}">${d.label} ${icon('go')}</a></h3><p>${d.description}</p><small>${d.source}</small></div>`).join('')}
 </article><aside><h3>Izvori teme</h3><p>${t.source}</p>${extra?`<details open><summary>Pojedinosti</summary>${extra}</details>`:''}<a class="link" href="#teme">Sve teme ${icon('arrow')}</a></aside></div>`;
}
function kings(){
 const total=sumer.kings.reduce((n,k)=>n+k.years,0);
 return `<details open><summary>Vladavine na prizmi WB 444</summary>
 <p>Tekst navodi ukupno ${total.toLocaleString('hr')} godina. Početna i završna kalendarska godina nisu poznate.</p>
 ${sumer.kings.map(k=>`<details><summary>${k.name} · ${k.city} · ${k.years.toLocaleString('hr')} god.<div class="scale" style="width:${k.years/total*480}%"></div></summary><p>${k.note}</p></details>`).join('')}</details>`;
}
function references(d){
 const specimen=cfg.primjerci[d.id]||cfg.kasnijiPrimjerci[d.id];
 const links=cfg.poveznice[d.id]||[];
 return (specimen?`<h3>Sačuvani primjerak</h3><p>${specimen}</p>`:'')+
  (links.length?`<div class="actions refs">${links.map(l=>`<a class="link" target="_blank" rel="noopener" href="${escapeText(l.url)}">${l.naziv} ${icon('go',14)}</a>`).join('')}</div>`:'');
}
function record(d){
 const s=stories.get(d.id);
 return heading(d.label,d.section,saveButton('zapis/'+d.id)+`<a class="btn" href="#mreza/${d.id}">${icon('net')} Veze</a>`+
  (locations(d.id).length?openMap('id='+d.id):''))+
 `<div class="split"><article><p class="intro">${d.description}</p>
 <div class="actions">${peopleLinks(d)}</div><div class="passage">
 ${d.kind==='text'?`<h3>${s?'Vrijeme radnje':'Slijed u predaji'}</h3><p>${s?s.when+' · '+s.note:dates.undated[d.id]}</p>`:''}
 <h3>${label[d.kind]}</h3><p>${d.when}</p><small>Izvor · ${d.source}</small>${references(d)}</div>
 ${d.id==='king'?kings():''}
 ${sectionHead('Povezane teme')+topicsFor(d).map(topicRow).join('')}</article>
 <aside><h3>Lokacije</h3>${locations(d.id).map(p=>placeLink(p,p.pins.filter(x=>x.d===d))).join('')||'<p>Lokacija nije određena.</p>'}
 <p>Oznake su približne. Širi kontekst označava područje tradicije ili istraživanja.</p>
 <a class="link" href="#vrijeme?grupa=${groups.indexOf(d.section)}">Usporedi razdoblja ${icon('arrow')}</a></aside></div>`;
}
function person(name){
 const items=sorted(nodes.filter(d=>people(d.id).includes(name)));
 return heading(escapeText(name),'Osobe i likovi',items.some(d=>locations(d.id).length)?openMap('ime='+encodeURIComponent(name)):'')+
  `<p class="intro">${Object.hasOwn(cfg.osobe,name)?cfg.osobe[name]:'Povezani zapisi i pojave prema vremenu zapisa ili nalaza.'}</p>${items.map(d=>nodeRow(d)).join('')||empty}`;
}

const groupOptions=()=>[['','Sve skupine'],...groups.map((g,i)=>[i,g])];
const themeOptions=()=>[['','Sve teme'],...topics.map((t,i)=>[i,t.title])];
const nameOptions=()=>[['','Sve osobe i likovi'],...uniq(nodes.flatMap(d=>people(d.id))).sort((a,b)=>a.localeCompare(b,'hr')).map(n=>[n,n])];
let page,arg,q;
const param=(name,def='')=>q.get(name)||def;
const select=(k,title,opts)=>`<label>${title}<select data-key="${k}" id="f-${k}">${choices(opts,param(k,opts[0][0]))}</select></label>`;
const clearFilters=()=>`<a class="link reset" href="#${page}" data-reset>Očisti filtre</a>`;
const field=()=>`<label>Pretraga<input data-key="pojam" id="f-pojam" type="search" placeholder="Mjesto, osoba, događaj…" value="${escapeText(param('pojam'))}"></label>`;
function setParam(k,v){
 if(v==='')q.delete(k);else q.set(k,v);
 history.replaceState(null,'','#'+page+(arg?'/'+encodeURIComponent(arg):'')+(q.size?'?'+q:''));
}
function bindFilters(update){
 const reset=app.querySelector('[data-reset]');
 if(reset)reset.onclick=e=>{e.preventDefault();history.pushState(null,'','#'+page);render()};
 app.querySelectorAll('[data-key]').forEach(el=>el.addEventListener(el.tagName==='SELECT'?'change':'input',()=>{
  setParam(el.dataset.key,el.value);update(el.dataset.key);
 }));
 update();
}
function filtered(){
 return nodes.filter(d=>matches(d,param('pojam'))&&(!param('id')||d.id===param('id'))&&
 (!param('grupa')||groups[param('grupa')]===d.section)&&(!param('tema')||members[param('tema')]?.includes(d))&&
 (!param('ime')||people(d.id).includes(param('ime')))&&(!param('vrsta')||d.kind===param('vrsta'))&&
 (!param('datum')||(param('datum')==='slijed'?dates.undated[d.id]&&d.kind==='text':stories.has(d.id))));
}
function catalog(){
 return heading('Katalog','Događaji i izvori',`<button class="btn" id="download">${icon('download')} Izvezi JSON</button>`)+
 `<div class="filters">${field()}${select('grupa','Skupina',groupOptions())}${select('tema','Tema',themeOptions())}
 ${select('vrsta','Vrsta',[['','Sve vrste'],...Object.entries(label)])}
 ${select('datum','Radnja',[['','Sve radnje'],['godina','Datirana'],['slijed','Samo slijed']])}${clearFilters()}</div><div id="list"></div>`;
}
function catalogUpdate(){
 const items=sorted(filtered());
 $('list').innerHTML=sectionHead('Rezultati ('+items.length+')','karta?'+q,'Na karti')+`<div class="columns">${items.map(d=>nodeRow(d,d.section+' · '+d.when)).join('')||empty}</div>`;
}
const periods=[['','Sva razdoblja'],['-20000,-3001','Prije 3000. pr. Kr.'],['-3000,-2001','3000.–2001. pr. Kr.'],['-2000,-1001','2000.–1001. pr. Kr.'],['-1000,-1','1000.–1. pr. Kr.'],['1,1000','1.–1000. po. Kr.'],['1001,2100','Nakon 1000. po. Kr.']];
function dateFilters(){
 return select('os','Vrijeme',[['','Zapisi i pojave'],['radnja','Radnje i pojave']])+select('doba','Razdoblje',periods);
}
function extent(d){
 if(param('os')==='radnja'&&d.kind!=='geo'){
  const s=stories.get(d.id);
  return s?[s.lo,s.hi]:null;
 }
 return d.range||[d.year,d.year];
}
function inPeriod(d){
 const range=extent(d),[a,b]=param('doba','-20000,2100').split(',').map(Number);
 return range&&range[0]<=b&&range[1]>=a;
}
function timeline(){
 return heading('Vremenska crta','Kronologija','<a class="btn" href="#usporedba">Usporedi pojave '+icon('arrow')+'</a>')+
 `<div class="filters">${dateFilters()}${select('grupa','Skupina',groupOptions())}${select('tema','Tema',themeOptions())}${clearFilters()}</div><div id="list"></div>`;
}
function timeUpdate(){
 const items=filtered().filter(inPeriod).sort((a,b)=>extent(a)[0]-extent(b)[0]);
 const storyMode=param('os')==='radnja';
 $('list').innerHTML=sectionHead('Slijed kroz vrijeme ('+items.length+')','karta?'+q,'Na karti')+
 `<p class="muted">${storyMode?'Prikazane su samo radnje s datumom ili vremenskim okvirom i prirodne pojave. Datumi predaja ovise o izabranom računu.':'Redoslijed slijedi početak raspona zapisa, primjerka ili pojave. Vrijeme radnje prikazano je odvojeno.'}</p>
 <div class="timeline">${items.map(d=>{
   const s=stories.get(d.id);
   return `<a class="tick" href="#zapis/${d.id}"><small>${storyMode&&s?s.when:d.when}</small><span class="dot ${d.kind}"></span><span><strong>${d.label}</strong><small>${s?(storyMode?'Zapis · '+d.when:'Radnja · '+s.when):dates.undated[d.id]||label[d.kind]}</small></span>${icon('go')}</a>`;
 }).join('')||empty}</div>`;
}
function comparison(){
 return heading('Podudarnosti','Vrijeme radnje i prirodne pojave','<a class="link" href="#vrijeme">Vremenska crta '+icon('arrow')+'</a>')+
 `<div class="filters">${select('prag','Najveći razmak',[150,0,50,100,250,500].map(y=>[y,y?y+' godina':'Samo preklapanje']))}
 ${select('regija','Područje',[['','Sve regije'],['ista','Samo ista šira regija']])}${clearFilters()}</div><div id="list"></div>`;
}
function compareUpdate(){
 const pairs=[],serial=y=>y>0?y-1:y;
 for(const id of dates.hazards){
  const d=byId[id],[a,b]=d.range||[d.year,d.year];
  for(const s of dates.timelines.filter(x=>x.kind==='myth')){
   const gap=Math.max(0,serial(a)-serial(s.hi),serial(s.lo)-serial(b));
   if(gap>+param('prag',150)||param('regija')&&!dates.sameArea.some(([x,y])=>x===id&&y===s.events[0]))continue;
   pairs.push(`<div class="pair">${nodeRow(d)}<b>${gap?gap+' god.':'Preklapanje'}</b>${nodeRow(byId[s.events[0]],s.when,'zapis/'+s.events[0],s.label)}</div>`);
  }
 }
 $('list').innerHTML=sectionHead('Broj parova · '+pairs.length)+`<p>Usporedba mjeri najmanji razmak između dvaju raspona. Vremenska blizina sama po sebi ne potvrđuje zajednički uzrok. Regionalni filtar koristi parove iz kronologije atlasa.</p>`+(pairs.join('')||empty);
}
function network(d){
 const i=param('tema'), within=i===''?nodes:members[i]||nodes;
 if(!within.includes(d))d=within[0];
 const related=edges.filter(e=>(e.a===d.id||e.b===d.id)&&(i===''||+i===e.i));
 const others=uniq(related.map(e=>e.a===d.id?e.b:e.a));
 const route=id=>'#mreza/'+id+(i!==''?'?tema='+Number(i):'');
 const links=others.map(id=>{
   const pair=related.filter(e=>e.a===id||e.b===id);
   const detail=cfg.biljeske[id+' '+d.id]||cfg.biljeske[d.id+' '+id];
   return `<div class="branch ${pair.every(e=>e.maybe)?'maybe':''}"><a class="neighbor" href="${route(id)}">${byId[id].label} ${icon('net',16)}</a>
    <details><summary>Što ih povezuje?</summary>
    ${pair.map(e=>`<p><a class="link" href="#tema/${e.i}">${topics[e.i].title} ${icon('go',14)}</a><br>${e.note?`<small>${cfg.vrsteVeza[e.note.vrsta]} · ${cfg.sigurnosti[e.note.sigurnost]}</small>`:''}${detail||e.note?.opis||topics[e.i].summary}</p><small>Izvori teme · ${topics[e.i].source}</small>`).join('')}
    <a class="link" href="#zapis/${id}">Otvori zapis ${icon('arrow')}</a></details></div>`;
 }).join('');
 return heading('Mreža predaja','Izravne veze',locations(d.id).length?openMap('id='+d.id):'')+
 `<div class="filters">${select('tema','Tema',themeOptions())}<label>U središtu<select id="center">${choices([...within].sort((a,b)=>a.label.localeCompare(b.label,'hr')).map(z=>[z.id,z.label]),d.id)}</select></label></div>
 <p class="muted">Odaberi susjedni čvor za nastavak istraživanja. Isprekidana crta označava nesigurnu poveznicu.</p>
 <div class="tree"><article><small>${d.when}</small><h2>${d.label}</h2><p>${d.description}</p><a class="link" href="#zapis/${d.id}">Detalji i izvor ${icon('arrow')}</a></article><div class="branches">${links}</div></div>`;
}
function search(){
 const s=norm($('query').value.trim());
 const hit=x=>norm(x).includes(s);
 const ps=places.filter(p=>hit(p.name));
 const names=uniq(nodes.flatMap(d=>people(d.id))).filter(hit);
 const ts=topics.map((_,i)=>i).filter(i=>hit(topics[i].title));
 const block=(title,html)=>html?`<h3>${title}</h3>${html}`:'';
 $('hits').innerHTML=s?block('Mjesta',ps.map(p=>placeLink(p,p.pins)).join(''))+
 block('Osobe i likovi',names.map(n=>`<a class="pill" href="#osoba/${encodeURIComponent(n)}">${n}</a>`).join(''))+
 block('Teme',ts.map(topicRow).join(''))+block('Događaji i izvori',nodes.filter(d=>matches(d,s)).map(d=>nodeRow(d)).join(''))||empty:
 block('Izdvojeno',cfg.pocetni.map(id=>nodeRow(byId[id])).join('')+topicRow(0));
}
$('search').onclick=()=>{find.showModal();$('query').value='';search();$('query').focus()};
$('query').oninput=search;
$('close').onclick=()=>find.close();
find.onclick=e=>{if(e.target.closest('a')||e.target===find)find.close()};
document.onkeydown=e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!['SELECT','INPUT'].includes(e.target.tagName)){e.preventDefault();$('search').click()}
};
app.onclick=e=>{
 const save=e.target.closest('[data-save]'),shift=e.target.closest('[data-shift]');
 if(save)toggleSave(save);
 if(shift){
  slide=(slide+Number(shift.dataset.shift)+cfg.izbor.length)%cfg.izbor.length;
  feature();$('hero').querySelector('[data-shift="'+shift.dataset.shift+'"]').focus({preventScroll:true});
 }
};
function render(){
 cleanup();cleanup=()=>{};
 const [route,params]=location.hash.slice(1).split('?');
 [page,arg]=route.split('/');
 try{arg=decodeURIComponent(arg||'')}catch{arg=''}
 q=new URLSearchParams(params);
 const d=Object.hasOwn(byId,arg)?byId[arg]:null;
 const active=({usporedba:'vrijeme',zapis:'katalog',osoba:'katalog',kulture:'pocetna',tema:'pocetna',teme:'pocetna'})[page]||page||'pocetna';
 document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+active?'page':'false'));
 const mount=html=>app.innerHTML=`<div class="wrap inner">${html}</div>`;
 switch(page){
 case 'karta': mount(mapView());startMap();break;
 case 'katalog':
  mount(catalog());bindFilters(catalogUpdate);
  $('download').onclick=()=>{
   const a=document.createElement('a');
   a.download='atlas-podaci.json';
   a.href=URL.createObjectURL(new Blob([JSON.stringify(model,null,2)],{type:'application/json'}));
   a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  };break;
 case 'vrijeme':mount(timeline());bindFilters(timeUpdate);break;
 case 'usporedba':mount(comparison());bindFilters(compareUpdate);break;
 case 'mreza':
  mount(network(d||byId[cfg.pocetni[0]]));
  $('center').onchange=()=>location.hash='mreza/'+$('center').value+'?'+q;
  $('f-tema').onchange=()=>{
    const i=$('f-tema').value;
    location.hash='mreza/'+(i===''||members[i].includes(byId[$('center').value])?$('center').value:members[i][0].id)+(i===''?'':'?tema='+i);
  };break;
 case 'kulture':mount(cultures());break;
 case 'teme':mount(heading('Sve teme','Tematske veze')+'<div class="columns">'+topics.map((_,i)=>topicRow(i)).join('')+'</div>');break;
 case 'tema':mount(topics[+arg]?topic(+arg):empty);break;
 case 'zapis':mount(d?record(d):empty);break;
 case 'osoba':mount(person(arg));break;
 case 'spremljeno':
  mount(heading('Spremljeno','Osobna zbirka')+([...saved].map(k=>{
   const [type,id]=k.split('/');
   if(type==='tema'&&!topics[+id]||type!=='tema'&&!Object.hasOwn(byId,id))return '';
   return `<div class="line">${type==='tema'?topicRow(+id):nodeRow(byId[id])}${saveButton(k)}</div>`;
  }).join('')||'<p>Otvori temu ili zapis i odaberi oznaku knjižne vrpce za spremanje u ovom pregledniku.</p>'));break;
 case 'o-atlasu':
  mount(heading('O atlasu i izvorima','Atlas predaja')+`<article><p class="intro">Isti motiv može povezivati različite kulture. Svaki zapis u atlasu navodi svoj izvor, a svaka tema izdvaja zajedničke pojedinosti.</p>
  <p>Glavna zbirka sadrži ${nodes.length} čvora, ${topics.length} tema i ${edges.length} tematske veze. Vremenski okvir radnje, datacija zapisa ili primjerka i fizički tragovi čitaju se odvojeno.</p>
  <p>Globus prikazuje pojednostavljene današnje obale prema <a href="https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/">Natural Earth 1 : 50 milijuna</a> uz projekciju <a href="https://d3js.org/d3-geo/azimuthal">D3 Geo</a>. Položaji služe orijentaciji. Šira područja imaju simbolično smještenu oznaku. Datumi se odnose na odabrane zapise ili radnje, ne na otkriće predmeta. Poveznice na vanjske izvore traže internet.</p>
  <p>Ilustracije su umjetničke interpretacije nastale uz pomoć ImageGena. Dizajn i interaktivnu inačicu pripremio je Codex. Pretraga i kretanje po razdobljima razvijeni su prema prijedlozima Geminija. Objašnjenja veza, dio podataka o osobama, primjercima i izvorima preuzeti su iz Claudeova prijedloga. Arhivski prikazi ostaju u izvornom atlasu.</p></article>`);break;
 default:home();
 }
 document.title=(app.querySelector('h1')?.textContent||'Početna')+' · Atlas predaja';
 window.scrollTo(0,0);
 app.focus({preventScroll:true});
}
window.addEventListener('hashchange',render);
