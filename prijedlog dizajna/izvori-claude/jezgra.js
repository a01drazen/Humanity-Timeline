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


const boja6=['','#B3262E','#E8A317','#2E6E4E','#D9622B','#6B2D5C','#1F4E9C'];
const stupac=d=>d.kind==='geo'?'Priroda':X.stupci[d.stupac].naziv;
const susjedi=d=>[...new Set(d.veze.map(v=>drugi(v,d)))].sort(poVremenu);
const opasnosti=A.kronologija.hazards.map(i=>po.get(i));
const natuknica=d=>A.kronologija.flagNames[d.id]||d.label;
const razmak=(d,r)=>Math.abs(red(d.year)-red(r.lo));
const blizuPojave=(d,prag=150)=>radnje.filter(r=>r.kind==='myth'&&opasnosti.includes(d)&&razmak(d,r)<=prag);
const blizuRadnje=(r,prag=150)=>r.kind==='myth'?opasnosti.filter(d=>razmak(d,r)<=prag):[];

// Stanje je u adresi. Zato rade gumb Natrag i spremljena poveznica.
const stanje=()=>new URLSearchParams(location.hash.slice(1));
const put=o=>'#'+new URLSearchParams(Object.entries(o).filter(([,v])=>v!==null&&v!==undefined&&v!=='')).toString();
const idi=o=>{const p=put(o);if(location.hash===p||(p==='#'&&!location.hash))dispatchEvent(new Event('hashchange'));else location.hash=p};
const L=(tekst,o,klasa)=>h('a',{href:put(o),class:klasa},tekst);

const Z=Math.PI/180;
const vektor=(lon,lat)=>[Math.cos(lat*Z)*Math.cos(lon*Z),Math.cos(lat*Z)*Math.sin(lon*Z),Math.sin(lat*Z)];
const gusto=(t,zatvoren)=>{
  const r=[];
  for(let i=0;i<t.length-(zatvoren?0:1);i++){
    const [a,b]=t[i],[c,d]=t[(i+1)%t.length],n=Math.max(1,Math.ceil(Math.hypot(c-a,d-b)/4));
    for(let j=0;j<n;j++)r.push(vektor(a+(c-a)*j/n,b+(d-b)*j/n));
  }
  if(!zatvoren)r.push(vektor(...t.at(-1)));
  return r;
};
const krug=(lon,lat,km)=>{
  const r=km/6371,o=[];
  for(let i=0;i<48;i++){
    const a=i*Math.PI/24,la=Math.asin(Math.sin(lat*Z)*Math.cos(r)+Math.cos(lat*Z)*Math.sin(r)*Math.cos(a));
    o.push(vektor(lon+Math.atan2(Math.sin(a)*Math.sin(r)*Math.cos(lat*Z),Math.cos(r)-Math.sin(lat*Z)*Math.sin(la))/Z,la/Z));
  }
  return o;
};
const luk=(a,b)=>{
  const u=vektor(a.lon,a.lat),v=vektor(b.lon,b.lat),w=Math.acos(steg(u[0]*v[0]+u[1]*v[1]+u[2]*v[2],-1,1)),r=[];
  if(w<1e-4)return null;
  for(let i=0;i<=40;i++){
    const t=i/40,p=Math.sin((1-t)*w)/Math.sin(w),q=Math.sin(t*w)/Math.sin(w),d=1+Math.sin(Math.PI*t)*Math.min(.16,w*.16);
    r.push(u.map((x,k)=>(x*p+v[k]*q)*d));
  }
  return r;
};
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

// Globus. Oznake se crtaju na platnu, a isti sadržaj uvijek postoji i kao tekst uz njega.
function globus(platno,{boje,naKlik=null,sredina=()=>[.5,.5],polumjer=(w,h)=>Math.min(w,h)*.46,vuci=true,okno=false}){
  const c=platno.getContext('2d'),G={lon:38,lat:28,z:1,tocke:[],lukovi:[]};
  const kopno=X.obala.kopno.map(t=>gusto(t,true)),jezera=X.obala.jezera.map(t=>gusto(t,true));
  let W=0,H=0,R=0,osi,let_=0,zakazano=0,pogodci=[];
  const T=v=>[v[0]*osi[0][0]+v[1]*osi[0][1],v[0]*osi[1][0]+v[1]*osi[1][1]+v[2]*osi[1][2],v[0]*osi[2][0]+v[1]*osi[2][1]+v[2]*osi[2][2]];
  const sr=()=>{const [a,b]=sredina();return [W*a,H*b]};
  function ploha(t,x0,y0){
    let vidi=false;c.beginPath();
    for(let i=0;i<t.length;i++){let [x,y,d]=T(t[i]);if(d>=0)vidi=true;else{const n=Math.hypot(x,y)||1;x/=n;y/=n}c[i?'lineTo':'moveTo'](x0+R*x,y0-R*y)}
    c.closePath();return vidi;
  }
  function crtaj(){
    zakazano=0;if(!W)return;
    const a=G.lon*Z,b=G.lat*Z,B=boje(),[x0,y0]=sr(),dpr=Math.min(devicePixelRatio||1,2);
    osi=[[-Math.sin(a),Math.cos(a),0],[-Math.sin(b)*Math.cos(a),-Math.sin(b)*Math.sin(a),Math.cos(b)],[Math.cos(b)*Math.cos(a),Math.cos(b)*Math.sin(a),Math.sin(b)]];
    R=polumjer(W,H)*G.z;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
    // Okno zadržava veličinu kruga dok se karta u njemu približava.
    const R0=polumjer(W,H);if(okno){c.save();c.beginPath();c.arc(x0,y0,R0*Math.min(1,G.z),0,7);c.clip()}
    c.beginPath();c.arc(x0,y0,R,0,7);c.fillStyle=B.more;c.fill();
    c.save();c.clip();c.lineJoin='round';
    c.fillStyle=B.kopno;c.strokeStyle=B.obala;c.lineWidth=1;
    for(const t of kopno)if(ploha(t,x0,y0)){c.fill();c.stroke()}
    c.fillStyle=B.more;for(const t of jezera)if(ploha(t,x0,y0))c.fill();
    c.restore();
    for(const l of G.lukovi){
      let o=false;c.beginPath();
      const n=Math.ceil(l.t.length*(l.dio??1));
      for(const v of l.t.slice(0,n)){const [x,y,d]=T(v);if(d<0&&Math.hypot(x,y)<1){o=false;continue}c[o?'lineTo':'moveTo'](x0+R*x,y0-R*y);o=true}
      c.lineCap='round';c.setLineDash(l.crtkano?[2,8]:[]);c.strokeStyle=l.boja||B.oznaka;c.lineWidth=l.sirina||2.5;c.globalAlpha=l.jakost??1;c.stroke();c.globalAlpha=1;c.setLineDash([]);
    }
    if(okno)c.restore();
    pogodci=[];const okviri=[],natpisi=[];
    for(const t of G.tocke){
      const [x,y,d]=T(t.v);if(d<.02)continue;
      const px=x0+R*x,py=y0-R*y;if(px<-20||px>W+20||py<-20||py>H+20||okno&&Math.hypot(px-x0,py-y0)>R0)continue;
      const r=t.r||5;c.beginPath();
      if(t.oblik==='romb'){c.moveTo(px,py-r*1.3);c.lineTo(px+r*1.3,py);c.lineTo(px,py+r*1.3);c.lineTo(px-r*1.3,py);c.closePath()}
      else if(t.oblik==='kvadrat')c.rect(px-r,py-r,2*r,2*r);else c.arc(px,py,r,0,7);
      c.globalAlpha=t.jakost??1;c.fillStyle=t.boja||B.oznaka;c.fill();c.lineWidth=t.rub||1.5;c.strokeStyle=B.rub;c.stroke();c.globalAlpha=1;
      pogodci.push({x:px,y:py,t});okviri.push([px-r,py-r,px+r,py+r]);if(t.natpis)natpisi.push([t,px,py,r]);
    }
    c.font=B.pismo;c.textBaseline='middle';
    for(const [t,px,py,r] of natpisi){
      const w=c.measureText(t.natpis).width+12;
      for(const x of [px+r+6,px-r-6-w]){
        const o=[x,py-12,x+w,py+12];
        if(o[0]<2||o[2]>W-2||okviri.some(q=>o[0]<q[2]&&o[2]>q[0]&&o[1]<q[3]&&o[3]>q[1]))continue;
        c.fillStyle=B.podloga;c.fillRect(o[0],o[1],w,24);c.fillStyle=B.tekst;c.fillText(t.natpis,x+6,py+1);okviri.push(o);break;
      }
    }
  }
  const nacrtaj=()=>{if(!zakazano)zakazano=requestAnimationFrame(crtaj)};
  function leti(lon,lat,z=G.z,ms=1100,poslije=null){
    cancelAnimationFrame(let_);
    const a={...G},dl=((lon-a.lon+540)%360+360)%360-180,t0=performance.now();
    if(mirno()||!ms){Object.assign(G,{lon,lat,z});for(const l of G.lukovi)l.dio=1;nacrtaj();poslije?.();return}
    const korak=t=>{const p=steg((t-t0)/ms,0,1),e=p<.5?4*p**3:1-(-2*p+2)**3/2;
      G.lon=a.lon+dl*e;G.lat=a.lat+(lat-a.lat)*e;G.z=a.z+(z-a.z)*e;for(const l of G.lukovi)if(l.raste)l.dio=e;crtaj();
      if(p<1)let_=requestAnimationFrame(korak);else poslije?.()};
    let_=requestAnimationFrame(korak);
  }
  function kadar(skup,najvise=5){
    if(!skup.length)return leti(38,28,1);
    const v=[0,1,2].map(i=>skup.reduce((n,m)=>n+vektor(m.lon,m.lat)[i],0)),n=Math.hypot(...v)||1,s0=v.map(x=>x/n);
    const kut=Math.max(...skup.map(m=>Math.acos(steg(vektor(m.lon,m.lat).reduce((q,x,i)=>q+x*s0[i],0),-1,1))));
    leti(Math.atan2(s0[1],s0[0])/Z,steg(Math.asin(s0[2])/Z,-60,65),steg(.72/Math.max(Math.sin(Math.min(kut,1.5)),.01),1,najvise));
  }
  const pogodi=e=>{const r=platno.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let n=null,m=18;for(const p of pogodci){const d=Math.hypot(p.x-x,p.y-y);if(d<m){m=d;n=p}}return n};
  let hvat=null;
  platno.addEventListener('pointerdown',e=>{hvat={x:e.clientX,y:e.clientY,p:0}});
  addEventListener('pointermove',e=>{
    if(!hvat){if(e.target===platno)platno.style.cursor=naKlik&&pogodi(e)?'pointer':vuci?'grab':'';return}
    if(!vuci)return;
    const dx=e.clientX-hvat.x,dy=e.clientY-hvat.y;hvat.p+=Math.hypot(dx,dy);hvat.x=e.clientX;hvat.y=e.clientY;
    if(hvat.p>4){cancelAnimationFrame(let_);G.lon-=dx/R/Z;G.lat=steg(G.lat+dy/R/Z,-80,80);nacrtaj()}
  });
  addEventListener('pointerup',e=>{const p=hvat;hvat=null;if(p&&p.p<5&&e.target===platno&&naKlik){const t=pogodi(e);if(t)naKlik(t.t)}});
  addEventListener('pointercancel',()=>hvat=null);
  const mjera=()=>{const r=platno.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;platno.width=W*dpr;platno.height=H*dpr;crtaj()};
  new ResizeObserver(mjera).observe(platno);
  return Object.assign(G,{nacrtaj,leti,kadar,blize:f=>leti(G.lon,G.lat,steg(G.z*f,.8,14),350)});
}
const tockaMjesta=(m,o={})=>({v:vektor(m.lon,m.lat),m,oblik:{radnja:'krug',zapis:'kvadrat',pojava:'romb'}[m.uloga],...o});
const mjestoPrice=d=>d.mjesta.find(m=>m.uloga!=='radnja')||d.mjesta[0]||null;

// Dijelovi priče koji su isti u sva tri prijedloga.
function vremena(d){
  const r=[];
  if(d.kind!=='geo'){
    if(d.radnja)r.push(['Radnja',d.radnja.when,d.radnja.note]);else if(d.slijed)r.push(['Radnja',d.slijed,'Izvor daje samo slijed, bez godine.']);
  }
  r.push([d.kind==='geo'?'Pojava':d.kind==='idea'?'Objava':'Zapis',d.when]);
  if(d.primjerak||X.kasnijiPrimjerci[d.id])r.push(['Primjerak',d.primjerak||X.kasnijiPrimjerci[d.id]]);
  return h('dl',{class:'vremena'},r.map(([n,t,b])=>h('div',{},h('dt',{},n),h('dd',{},t,b&&h('small',{},b)))));
}
const izvorPrice=d=>h('div',{class:'izvor'},h('p',{},h('b',{},'Izvor'),' ',d.source),d.poveznice.length>0&&h('ul',{},d.poveznice.map(p=>h('li',{},h('a',{href:p.url,target:'_blank',rel:'noopener noreferrer'},p.naziv+' ↗'),p.napomena&&h('small',{},p.napomena)))));
const kraljevi=()=>{const n=Math.max(...A.sumer.kings.map(k=>k.years));return h('table',{class:'kraljevi'},h('caption',{},'Osam kraljeva prije potopa. Godine vladavine prema prizmi WB 444, ukupno 241 200.'),
  h('tbody',{},A.sumer.kings.map(k=>h('tr',{title:k.note},h('th',{scope:'row'},k.name,h('small',{},k.city)),h('td',{},h('i',{style:'width:'+k.years/n*100+'%'}),h('span',{},tisuce(k.years)))))))};
const imaKraljeve=d=>d.id===A.kronologija.kraljevi;
const vrstaVeze=v=>X.vrsteVeza[v.vrsta]+' · '+X.sigurnosti[v.sigurnost];

// Pretraga svega: priče, ljudi, mjesta i motivi. Otvara se tipkom /.
function pretraga(cilj){
  const polje=h('input',{type:'search','aria-label':'Traži',placeholder:'Potop, Odin, Nipur, vatra…',autocomplete:'off'}),popis=h('div',{class:'nalazi'});
  const p=h('dialog',{class:'pretraga','aria-label':'Pretraga'},h('form',{method:'dialog'},polje,h('button',{},'Zatvori')),popis);
  document.body.append(p);
  const skupine=[['Priče i pojave',[...cvorovi].sort(poVremenu).map(d=>[d.label,d.when,d.trazi,cilj.cvor(d)])],['Motivi',motivi.map(m=>[m.title,broj(m.cvorovi.size,['priča','priče','priča']),ravno(m.title+' '+m.summary),cilj.motiv(m)])],
    ['Ljudi i bića',ljudi.map(l=>[l.ime,l.vrsta,ravno(l.ime+' '+l.opis),cilj.osoba(l)])],['Mjesta',mjesta.map(m=>[m.naziv,ULOGE[m.uloga],ravno(m.naziv+' '+m.opis),cilj.mjesto(m)])]];
  const trazi=()=>{const q=ravno(polje.value.trim()).split(/\s+/).filter(Boolean);
    const r=skupine.map(([n,s])=>[n,s.filter(x=>x[3]&&q.every(w=>x[2].includes(w)||ravno(x[0]).includes(w)))]).filter(x=>x[1].length);
    popis.replaceChildren(...(r.length?r.map(([n,s])=>h('section',{},h('h3',{},n+' ('+s.length+')'),h('ul',{},s.slice(0,q.length?40:8).map(x=>h('li',{},h('a',{href:x[3],onclick:()=>p.close()},x[0],h('small',{},x[1]))))))):[h('p',{},'Nema rezultata. Pokušaj s kraćom riječi.')]))};
  polje.addEventListener('input',trazi);
  p.querySelector('form').addEventListener('submit',e=>{if(document.activeElement===polje){e.preventDefault();popis.querySelector('a')?.click()}});
  const otvori=()=>{polje.value='';trazi();p.showModal();polje.focus()};
  addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.target.closest?.('input,select,textarea')){e.preventDefault();otvori()}});
  p.addEventListener('click',e=>{if(e.target===p)p.close()});
  return otvori;
}
