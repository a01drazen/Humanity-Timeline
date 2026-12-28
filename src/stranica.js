(() => {
 'use strict';
 const id = key => document.getElementById(key);
 const model = JSON.parse(id('atlas-data').textContent);
 const bookButtons = [...document.querySelectorAll('[data-open]')];
 const pages = [...document.querySelectorAll('[data-page]')];
 function openPage(name) {
   for (const btn of bookButtons) btn.setAttribute('aria-pressed', btn.dataset.open === name);
   for (const section of pages) section.hidden = section.id !== name;
   if (name === 'catalog') renderCatalog();
   id('hint').hidden = true;
 }
 for (const b of bookButtons) b.addEventListener('click', () => openPage(b.dataset.open));
 id('how').onclick = () => {
   id('manual').hidden = !id('manual').hidden;
   id('how').setAttribute('aria-expanded', !id('manual').hidden);
 };
 const applyTheme = night => {
   document.documentElement.toggleAttribute('data-night',night);
   id('mode').textContent=night?'Svijetla tema':'Tamna tema';
 };
 applyTheme(matchMedia('(prefers-color-scheme: dark)').matches);
 id('mode').onclick = () => applyTheme(!document.documentElement.hasAttribute('data-night'));
 // Lokalne kartice ranijih prikaza. Svaka radi unutar svoje grupe.
 for(const tablist of document.querySelectorAll('[role="tablist"]')) {
   const tabs = [...tablist.querySelectorAll('[role="tab"]')];
   function activate(tab) {
     for(const b of tabs) {
       b.classList.toggle('active',b===tab);
       b.setAttribute('aria-selected',b===tab);
       id(b.getAttribute('aria-controls')).hidden=b!==tab;
     }
     id('hint').hidden=true;
   }
   tabs.forEach((tab,i) => {
     tab.onclick = () => activate(tab);
     tab.onkeydown = e => {
       const next={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
       if(next===undefined)return;
       e.preventDefault();activate(tabs[next]);tabs[next].focus();
     };
   });
 }
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!id('at-pin').hidden)id('at-close').click()});
 const hint = id('hint');
 document.addEventListener('pointermove',e=>{
   const t=e.target.closest('[data-tooltip]');
   if(!t || e.pointerType!=='mouse' || e.buttons){hint.hidden=true;return}
   hint.textContent=t.getAttribute('data-tooltip');
   hint.hidden=false;
   hint.style.left=Math.max(6,Math.min(e.clientX+13,innerWidth-hint.offsetWidth-9))+'px';
   hint.style.top=(e.clientY+hint.offsetHeight+22>innerHeight?Math.max(5,e.clientY-hint.offsetHeight-13):e.clientY+15)+'px';
 });
 for(const event of ['scroll','pointerdown','pointerleave','keydown'])document.addEventListener(event,()=>hint.hidden=true);
 const byTopic = new Map(model.dogadaji.map(d=>[d.id,new Set()]));
 for (const t of model.teme) {
   for (const route of t.routes) for (const k of route.replace(/^\?/,'').split(' ')) byTopic.get(k).add(t.title);
 }
 const dated = new Map();
 for (const s of model.kronologija.timelines) for(const key of s.events) dated.set(key,s);
 const norm = s=>s.toLocaleLowerCase('hr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
 const types={text:'Zapis',geo:'Prirodna pojava',idea:'Hipoteza'};
 const rows=model.dogadaji.map(d=>{
   const topics=[...byTopic.get(d.id)];
   const s=dated.get(d.id);
   const placement=s?.when||model.kronologija.undated[d.id];
   const match=norm([d.id,d.label,d.description,d.source,d.more,d.section,d.when,d.work,s?.note,placement,...topics].join(' '));
   return {d,s,placement,topics,match};
 }).sort((a,b)=>a.d.year-b.d.year);
 function add(el,tag,str,cls=''){
   const x=document.createElement(tag);x.textContent=str;x.className=cls;el.append(x);return x;
 }
 const category=id('category');
 for (const group of model.postavke.groups) category.add(new Option(group,group));
 function renderCatalog() {
   const term=norm(id('query').value.trim()),entries=id('entries');
   let total=0;entries.replaceChildren();
   for(const {d,s,placement,topics,match} of rows) {
     if ((category.value&&category.value!==d.section)||!match.includes(term)) continue;
     total++;
     const el=add(entries,'article',''), meta=add(el,'div',''), info=add(el,'div','');
     const button=add(meta,'button',d.id==='pan'?'Pandorina kutija':d.label);
     button.type='button';
     button.onclick=()=>{
       openPage('atlas');
       id('dvije-crte').dispatchEvent(new CustomEvent('open-event',{detail:d.id}));
       const target=id('at-pin');
       (target.hidden?id('at-info'):target).scrollIntoView({block:'center'});
     };
     add(meta,'p',d.section,'source');
     add(meta,'p',types[d.kind]+' · '+d.when,'source');
     if(placement && d.kind==='text')add(info,'p',(s?'Vrijeme radnje':'Slijed u priči')+' · '+placement,'dates');
     add(info,'p',d.description);
     if(s)add(info,'p',s.note,'source');
     add(info,'p','Izvor · '+d.source,'source');
     add(info,'p','Teme · '+topics.join(' / '),'source');
   }
   id('how-many').textContent=total?'Prikazano '+total+' od '+rows.length+' · Odaberi naziv za prikaz na crti.':'Nema rezultata. Pokušaj s drugim nazivom ili skupinom.';
 }
 id('query').oninput=renderCatalog;category.onchange=renderCatalog;
 id('save-json').onclick=()=>{
   const link=document.createElement('a');
   link.href=URL.createObjectURL(new Blob([JSON.stringify(model,null,2)],{type:'application/json;charset=utf-8'}));
   link.download='atlas-podaci.json';document.body.append(link);link.click();link.remove();
   setTimeout(()=>URL.revokeObjectURL(link.href),3000);
 };
 id('counts').textContent='Glavni atlas · Broj čvorova '+model.dogadaji.length+' · Broj tema '+model.teme.length;
})();
