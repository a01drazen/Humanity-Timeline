// Podaci, izvedeni odnosi, vrijeme i pomoćne funkcije. Bez ID oznaka čvorova u kodu.
const MODEL=JSON.parse(document.getElementById('podaci').textContent);
const A=MODEL.atlas,X=MODEL.claude;
const $=id=>document.getElementById(id);
function dodaj(e,djeca){for(const d of djeca.flat(Infinity))if(d!==null&&d!==undefined&&d!==false)e.append(d);return e}
function svojstva(e,a){
  for(const [k,v] of Object.entries(a||{})){
    if(v===null||v===undefined||v===false)continue;
    if(k.startsWith('on'))e.addEventListener(k.slice(2),v);
    else e.setAttribute(k,v===true?'':v);
  }
  return e;
}
const h=(t,a,...d)=>dodaj(svojstva(document.createElement(t),a),d);
const s=(t,a,...d)=>dodaj(svojstva(document.createElementNS('http://www.w3.org/2000/svg',t),a),d);
const broj=(n,[a,b,c])=>n+' '+(n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c);
const tisuce=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0');
const god=n=>n>9999?tisuce(n):String(n);
const godina=y=>god(Math.abs(y))+'. '+(y<0?'pr. Kr.':'po. Kr.');
const raspon=(a,b)=>a===b?godina(a):a<0&&b<0?god(-a)+'.–'+god(-b)+'. pr. Kr.':a>0?a+'.–'+b+'. po. Kr.':godina(a)+' – '+godina(b);
const tocka=t=>/[.?!]$/.test(t)?t+' ':t+'. ';
const steg=(n,a,b)=>Math.max(a,Math.min(b,n));
const ravno=t=>t.toLocaleLowerCase('hr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
const mirno=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

// Nulta godina ne postoji, pa se godine poslije Krista pomiču za jednu.
const red=y=>y>0?y-1:y;
const RUB=-4000,SKRATI=8;

const cvorovi=A.dogadaji.map(d=>({...d,motivi:new Set(),veze:[],mjesta:[],ljudi:[],
  kratko:X.kratko[d.id]||d.label,puni:{text:'Zapis',geo:'Prirodna pojava',idea:'Hipoteza'}[d.kind],
  simbol:d.kind==='geo'?'pojava':'zapis',primjerak:X.primjerci[d.id]||null,
  raspon:d.range||[d.year,d.year],poveznice:X.poveznice[d.id]||[]}));
const po=new Map(cvorovi.map(d=>[d.id,d]));
const radnje=A.kronologija.timelines.map(r=>({...r,cvorovi:r.events.map(i=>po.get(i))}));
for(const r of radnje)for(const d of r.cvorovi)d.radnja=r;
for(const [i,t] of Object.entries(A.kronologija.undated))po.get(i).slijed=t;
X.stupci.forEach((c,i)=>{for(const d of cvorovi)if(c.skupine.includes(d.section))d.stupac=i});
const motivi=A.teme.map((t,i)=>({...t,i,veze:[],cvorovi:new Set()}));
const veze=[];
X.veze.forEach((t,i)=>{
  const opis=new Map(t.veze.map(v=>[v.par,v]));
  motivi[i].nizovi=motivi[i].routes.map(r=>{
    const ids=r.replace(/^\?/,'').split(' '),niz=[];
    ids.forEach((id,j)=>{
      const d=po.get(id);d.motivi.add(i);motivi[i].cvorovi.add(d);
      if(!j)return;
      const a=po.get(ids[j-1]),v={...opis.get(a.id+' '+id),a,b:d,motiv:i};
      niz.push(v);veze.push(v);motivi[i].veze.push(v);a.veze.push(v);d.veze.push(v);
    });
    return {ids:ids.map(k=>po.get(k)),veze:niz};
  });
});
const mjesta=X.mjesta.map((m,i)=>({...m,i,cvorovi:m.cvorovi.map(k=>po.get(k))}));
for(const m of mjesta)for(const d of m.cvorovi)d.mjesta.push(m);
const ljudi=X.ljudi.map(l=>({...l,cvorovi:l.cvorovi.map(k=>po.get(k))}));
for(const l of ljudi)for(const d of l.cvorovi)d.ljudi.push(l);
const glavno=d=>d.mjesta.find(m=>m.uloga==='radnja')||d.mjesta[0]||null;
const drugi=(v,d)=>v.a===d?v.b:v.a;
const poVremenu=(a,b)=>a.year-b.year||a.label.localeCompare(b.label,'hr');
for(const d of cvorovi)d.trazi=ravno([d.id,d.label,d.description,d.source,d.more,d.section,d.when,d.work,d.radnja?.label,d.radnja?.note,d.radnja?.when,d.slijed,...d.ljudi.map(l=>l.ime),...d.mjesta.map(m=>m.naziv),...[...d.motivi].map(i=>motivi[i].title)].join(' '));
const sveGodine=cvorovi.flatMap(d=>d.raspon).concat(radnje.flatMap(r=>[r.lo,r.hi]));
const PRVA=Math.min(...sveGodine),ZADNJA=Math.max(...sveGodine);

const ULOGE={radnja:'Mjesto radnje',zapis:'Mjesto zapisa ili nalaza',pojava:'Prirodna pojava'};
const znak=(vrsta,prazan)=>h('i',{class:'znak '+vrsta+(prazan?' prazan':''),'aria-hidden':'true'});
const znakCvora=d=>znak(d.simbol,d.kind!=='geo'&&!d.primjerak);

// Putanja u adresi čuva prikaz, odabir i filtre, pa rade Natrag i spremanje poveznice.
const prikazi={};
function putanja(){
  const [p,q]=location.hash.slice(1).split('?'),[v,...r]=p.split('/');
  return {prikaz:prikazi[v]?v:'karta',odabir:decodeURIComponent(r.join('/')),filtri:new URLSearchParams(q||'')};
}
function adresa(prikaz,odabir='',filtri=null){
  const q=filtri?new URLSearchParams(filtri).toString():'';
  return '#'+prikaz+(odabir!==''&&odabir!==null?'/'+encodeURIComponent(odabir):'')+(q?'?'+q:'');
}
function idi(...a){const u=adresa(...a);if(location.hash===u)osvjezi();else location.hash=u}
const veza=(tekst,put,klasa='',...jos)=>h('a',{href:adresa(...[].concat(put)),class:klasa},tekst,...jos);
let sada=null;
function osvjezi(){
  const p=putanja(),novi=!sada||sada.prikaz!==p.prikaz;
  sada=p;
  for(const k in prikazi)$(k).hidden=k!==p.prikaz;
  for(const a of document.querySelectorAll('nav [data-prikaz]')){
    if(a.dataset.prikaz===p.prikaz){a.setAttribute('aria-current','page');if(novi)a.scrollIntoView({block:'nearest',inline:'center'})}
    else a.removeAttribute('aria-current');
  }
  document.body.dataset.prikaz=p.prikaz;
  if(novi)scrollTo(0,0);
  const v=prikazi[p.prikaz];
  if(!v.spremno){v.postavi?.($(p.prikaz));v.spremno=true}
  v.pokazi(p.odabir,p.filtri,novi);
  kartica(v.kartica&&po.get(p.odabir)||null);
}
// Razmiče natpise koji bi se preklopili i pritom ih drži što bliže pravome mjestu.
function razmakni(a,lo,hi,zrak=3){
  const blokovi=[];
  const smjesti=b=>{let o=0,z=0;for(const i of b.s){z+=i.d-(o+i.v/2);o+=i.v+zrak}b.v=o;b.t=steg(z/b.s.length,lo,Math.max(lo,hi-o))};
  for(const i of a.sort((p,q)=>p.d-q.d)){
    let b={s:[i]};smjesti(b);
    while(blokovi.length&&blokovi.at(-1).t+blokovi.at(-1).v>b.t){b={s:blokovi.pop().s.concat(b.s)};smjesti(b)}
    blokovi.push(b);
  }
  for(const b of blokovi){let y=b.t;for(const i of b.s){i.y=y;y+=i.v+zrak}}
}
