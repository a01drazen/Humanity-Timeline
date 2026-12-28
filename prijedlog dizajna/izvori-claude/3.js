// Prijedlog Claude 3 · Pečatni valjak. Slaganjem znakova nastaje upit, a valjak otiskuje priče koje ga ispunjavaju.
const Z3=X.znakovi,znakoviOd=d=>Z3.cvorovi[d.id].split(' ');
for(const d of cvorovi)d.zn=znakoviOd(d);
const imeZnaka=z=>Z3.vrste[z][0];
const ikona=z=>s('svg',{viewBox:'-4 -4 108 108','aria-hidden':'true'},Z3.vrste[z][1].map(([o,p,w])=>s('path',{class:'gl',d:p,style:o==='f'?'stroke:none':o==='s'?'fill:none;stroke-width:'+w:o==='x'?'fill:none;stroke:var(--glina);stroke-width:'+w:'stroke:none;fill:var(--glina)'})));
const putevi=new Map(Object.entries(Z3.vrste).map(([k,v])=>[k,v[1].map(([o,p,w])=>[o,new Path2D(p),w])]));
function utisni(c,z,cx,cy,v,boja='#fff'){
  c.save();c.translate(cx-v/2,cy-v/2);c.scale(v/100,v/100);c.lineCap='round';c.lineJoin='round';
  for(const [o,p,w] of putevi.get(z)){
    c.globalCompositeOperation=o==='x'||o==='X'?'destination-out':'source-over';c.fillStyle=c.strokeStyle=boja;
    if(o==='f'||o==='X')c.fill(p);else{c.lineWidth=w;c.stroke(p)}
  }
  c.restore();
}
// Svaki znak crta se na vlastitom listu da urezi ne brišu susjedne.
const list=document.createElement('canvas');
function dodajZnak(c,z,cx,cy,v,boja){list.width=c.canvas.width;list.height=c.canvas.height;const l=list.getContext('2d',{willReadFrequently:true});l.setTransform(c.getTransform());utisni(l,z,cx,cy,v,boja);c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(list,0,0);c.restore()}
const RASPORED={1:[[118,128,158]],2:[[92,104,138],[172,196,92]],3:[[118,88,134],[62,206,84],[172,206,84]],4:[[82,84,122],[182,72,78],[62,206,82],[166,190,94]],5:[[86,86,122],[190,62,72],[52,212,72],[122,206,74],[192,162,78]]};
function zamuti(a,W,H,r){ // dvostruko kutijasto zamućenje daje zaobljen reljef
  const b=new Float32Array(a.length),n=2*r+1;
  for(let k=0;k<2;k++){
    for(let y=0;y<H;y++){let z=0,o=y*W;for(let i=-r;i<=r;i++)z+=a[o+steg(i,0,W-1)];for(let x=0;x<W;x++){b[o+x]=z/n;z+=a[o+Math.min(x+r+1,W-1)]-a[o+Math.max(x-r,0)]}}
    for(let x=0;x<W;x++){let z=0;for(let i=-r;i<=r;i++)z+=b[steg(i,0,H-1)*W+x];for(let y=0;y<H;y++){a[y*W+x]=z/n;z+=b[Math.min(y+r+1,H-1)*W+x]-b[Math.max(y-r,0)*W+x]}}
  }
  return a;
}
// Reljef: iz maske znaka nastaje visina, iz visine svjetlo i sjena. Izlaz je proziran i leži na glini.
function reljef(maska,W,H,m,smjer=1){
  const s1=zamuti(Float32Array.from(maska),W,H,Math.max(1,Math.round(1.2*m))),s2=zamuti(Float32Array.from(maska),W,H,Math.round(4*m)),v=new Float32Array(W*H),o=new ImageData(W,H);
  for(let i=0;i<v.length;i++)v[i]=(s1[i]*2.4+s1[i]*s2[i]*7)*m*smjer;
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
    const i=y*W+x,dx=v[i+1]-v[i-1],dy=v[i+W]-v[i-W],n=1/Math.sqrt(dx*dx+dy*dy+3.2),sj=(-dx*-.62+-dy*-.7)*n*1.0+(1.79*n-1)*.35+(s1[i]-s2[i]>0?0:(s1[i]-s2[i])*.32),q=i*4;
    if(sj>0){o.data[q]=255;o.data[q+1]=253;o.data[q+2]=246;o.data[q+3]=Math.min(235,sj*300)}else{o.data[q]=28;o.data[q+1]=24;o.data[q+2]=22;o.data[q+3]=Math.min(225,-sj*260)}
  }
  return o;
}
function izradiPrizor(platno,d,odabrani){
  const m=Math.min(2,Math.max(1,devicePixelRatio||1)),W=Math.round(236*m),H=Math.round(262*m);platno.width=W;platno.height=H;
  const zn=d.zn.slice(0,5),r=RASPORED[zn.length],t=document.createElement('canvas');t.width=W;t.height=H;
  const c=t.getContext('2d',{willReadFrequently:true});c.scale(m,m);zn.forEach((z,i)=>dodajZnak(c,z,...r[i],'#fff'));
  const px=c.getImageData(0,0,W,H).data,maska=new Float32Array(W*H);for(let i=0;i<maska.length;i++)maska[i]=px[i*4+3]/255;
  const o=platno.getContext('2d'),r2=document.createElement('canvas');r2.width=W;r2.height=H;r2.getContext('2d').putImageData(reljef(maska,W,H,m),0,0);
  o.save();o.scale(m,m);zn.forEach((z,i)=>{if(odabrani.includes(z)){o.globalAlpha=.92;dodajZnak(o,z,...r[i],'#1B3BA3')}});o.restore();
  o.drawImage(r2,0,0);
}
// Zrnatost gline i plašt valjka od lapisa.
(()=>{
  const g=document.createElement('canvas');g.width=g.height=220;const c=g.getContext('2d'),o=c.createImageData(220,220);let z=7;const sl=()=>(z=z*16807%2147483647)/2147483647;
  const a=zamuti(Float32Array.from({length:48400},()=>sl()),220,220,1);for(let i=0;i<48400;i++){const v=(a[i]-.5)*2;o.data[i*4]=o.data[i*4+1]=o.data[i*4+2]=v>0?255:0;o.data[i*4+3]=Math.min(60,Math.abs(v)*95)}
  c.putImageData(o,0,0);$('otisak').style.backgroundImage='url('+g.toDataURL()+')';
  const W=720,H=404,p=document.createElement('canvas');p.width=W;p.height=H;const q=p.getContext('2d',{willReadFrequently:true});
  ['ptica','brod','voda','div','stablo','sunce','riba','kralj','planina','vatra'].forEach((zn,i)=>dodajZnak(q,zn,72+(i%5)*144,i<5?122:284,i<5?118:112,'#fff'));
  const px=q.getImageData(0,0,W,H).data,ma=new Float32Array(W*H);for(let i=0;i<ma.length;i++)ma[i]=px[i*4+3]/255;
  q.putImageData(reljef(ma,W,H,1.2,-1),0,0);q.globalCompositeOperation='destination-over';q.fillStyle='#1B3BA3';q.fillRect(0,0,W,H);
  for(let i=0;i<90;i++){q.globalCompositeOperation='source-over';q.fillStyle=i%3?'#ffffff20':'#d9b04a70';q.beginPath();q.arc(sl()*W,sl()*H,sl()*(i%3?3:1.6),0,7);q.fill()}
  $('plast').style.backgroundImage='url('+p.toDataURL()+')';
})();

let st={},rez=[],nizZ=[];
const friz=$('friz'),usko=()=>innerWidth<900;
const upit=(o={})=>{const u={z:nizZ.join(','),m:st.m,o:st.o,s:st.s,p:st.p,...o};if(!u.z)delete u.z;return u};
const gumbi=Object.keys(Z3.vrste).map(z=>{const g=h('button',{type:'button',class:'znak-gumb','aria-pressed':'false',onclick:()=>{const n=nizZ.includes(z)?nizZ.filter(q=>q!==z):[...nizZ,z];idi(upit({z:n.join(',')}))}},ikona(z),imeZnaka(z));g.z=z;return g});$('znakovi').append(...gumbi);
const crta_=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){crta_.unobserve(e.target);izradiPrizor(e.target,e.target.d,nizZ)}},{root:friz,rootMargin:'0px 500px'});
function otisni(){
  crta_.disconnect();
  $('prizori').replaceChildren(...rez.map(d=>{const p=h('canvas',{width:236,height:262,'aria-hidden':'true'});p.d=d;d.li=h('li',{class:'prizor'},h('a',{href:put(upit({c:d.id})),draggable:'false'},p,h('h3',{},d.label),h('p',{},d.when)));crta_.observe(p);return d.li}));
  const v=friz.clientWidth;$('prizori').style.paddingLeft=v+'px';$('prizori').style.paddingRight=Math.max(usko()?44:82,v-rez.length*236-20)+'px';
}
let valja=0;
function valjaj(cilj,ms){
  cancelAnimationFrame(valja);const a=friz.scrollLeft,t0=performance.now();
  if(mirno()||!ms){friz.scrollLeft=cilj;return}
  const k=t=>{const p=steg((t-t0)/ms,0,1),e=1-(1-p)**3;friz.scrollLeft=a+(cilj-a)*e;if(p<1)valja=requestAnimationFrame(k)};valja=requestAnimationFrame(k);
}
const pocetak=()=>friz.clientWidth-(usko()?6:16);
friz.addEventListener('scroll',()=>{$('plast').style.backgroundPositionX=-friz.scrollLeft+'px';prozorVremena()},{passive:true});
let hv=null;
for(const e of [friz,$('valjak')])e.addEventListener('pointerdown',ev=>{if(ev.pointerType==='touch'&&e===friz)return;cancelAnimationFrame(valja);hv={x:ev.clientX,s:friz.scrollLeft,p:0,v:0,t:performance.now()}});
addEventListener('pointermove',ev=>{if(!hv)return;const dx=ev.clientX-hv.x;hv.p=Math.max(hv.p,Math.abs(dx));if(hv.p>4){friz.classList.add('vuce');const n=hv.s-dx;hv.v=n-friz.scrollLeft;friz.scrollLeft=n}});
addEventListener('pointerup',()=>{if(!hv)return;const q=hv;hv=null;setTimeout(()=>friz.classList.remove('vuce'));if(q.p>4)valjaj(friz.scrollLeft+q.v*14,700)});
friz.addEventListener('click',e=>{if(friz.classList.contains('vuce'))e.preventDefault()},true);friz.addEventListener('dragstart',e=>e.preventDefault());
$('valjak').addEventListener('wheel',e=>{e.preventDefault();friz.scrollLeft+=e.deltaY+e.deltaX},{passive:false});

// Ravnalo: pravi razmaci u vremenu, za razliku od jednako širokih prizora.
const lo=RUB+(red(PRVA)-RUB)/SKRATI,hi=red(ZADNJA),uX=(g,W)=>{const q=red(g);return ((q<RUB?RUB+(q-RUB)/SKRATI:q)-lo)/(hi-lo)*W};
let prozorEl=null;
function ravnalo(){
  const W=$('godine').clientWidth,sv=$('godine');
  prozorEl=s('rect',{y:0,height:26,fill:'#1B3BA3','fill-opacity':.2});
  let kraj_=-99;
  sv.replaceChildren(prozorEl,s('line',{x1:0,x2:W,y1:26,y2:26,stroke:'#16181D','stroke-width':1.5}),...rez.map(d=>s('line',{x1:uX(d.year,W),x2:uX(d.year,W),y1:d.id===st.c?0:7,y2:26,stroke:d.id===st.c?'#1B3BA3':'#16181D','stroke-width':d.id===st.c?5:2.5})),
    ...[-14550,-4000,-3000,-2000,-1000,1,1000,2010].filter(g=>{const x=uX(g,W);const ok=x-kraj_>70&&(g===2010||W-x>70);if(ok)kraj_=x+(g===-14550?46:0);return ok}).map(g=>s('text',{x:uX(g,W),y:44,'text-anchor':g===-14550?'start':g===2010?'end':'middle'},g===1?'Krist':g<0?god(-g)+'. pr. Kr.':g+'.')));
  prozorVremena();
}
function prozorVremena(){
  if(!prozorEl||!rez.length)return;const W=$('godine').clientWidth,a=friz.scrollLeft-friz.clientWidth,i=Math.max(0,Math.ceil(a/236-.5)),j=Math.min(rez.length-1,Math.floor((friz.scrollLeft-(usko()?37:62))/236-.5));
  const vid=j>=i&&friz.scrollLeft>200;const x1=vid?uX(rez[i].year,W)-5:0,x2=vid?uX(rez[j].year,W)+5:0;prozorEl.setAttribute('x',x1);prozorEl.setAttribute('width',Math.max(0,x2-x1));
}
$('godine').addEventListener('click',e=>{const r=$('godine').getBoundingClientRect(),x=e.clientX-r.left;let n=0,m=1e9;rez.forEach((d,i)=>{const q=Math.abs(uX(d.year,r.width)-x);if(q<m){m=q;n=i}});if(rez.length)valjaj(pocetak()+n*236-40,800)});

const G=globus($('planet'),{boje:()=>({more:'#A9A8A1',kopno:'#DEDCD4',obala:'#6f6e69',oznaka:'#1B3BA3',rub:'#fff',podloga:'#16181D',tekst:'#fff',pismo:'14px "Nimbus Sans",Helvetica,Arial,sans-serif'}),okno:true,polumjer:(a,b)=>Math.min(a,b)*.49,naKlik:t=>{const d=t.m.cvorovi.find(q=>rez.includes(q));if(d)idi(upit({c:d.id}))}});
const sitni=(l,kl='sitni')=>h('span',{class:kl,title:l.map(imeZnaka).join(', ')},l.map(ikona));
function tekst(){
  const T=$('tekst');let dj;
  if(st.c){
    const d=po.get(st.c),slicne=cvorovi.filter(q=>q!==d).map(q=>[q,q.zn.filter(z=>d.zn.includes(z))]).filter(q=>q[1].length>1&&!susjedi(d).includes(q[0])).sort((a,b)=>b[1].length-a[1].length||poVremenu(a[0],b[0])).slice(0,5);
    const pojave=d.radnja?blizuRadnje(d.radnja).map(p=>[natuknica(p),razmak(p,d.radnja),p]):blizuPojave(d).map(r=>[r.label,razmak(d,r),r.cvorovi[0]]);
    dj=[h('h2',{},d.label),h('div',{class:'dva'},
      h('div',{},h('p',{class:'sazetak'},d.description),vremena(d),pojave.length>0&&h('p',{},'U blizini po datumu: ',pojave.map(([n,g,e],i)=>[i>0&&', ',L(n,{c:e.id}),' ('+g+' god.)']),'. Blizina nije dokaz.'),
        d.ljudi.length>0&&h('p',{class:'niz'},h('b',{},'Ljudi i bića '),d.ljudi.map(l=>L(l.ime,{o:l.ime}))),h('p',{class:'niz'},h('b',{},'Motivi '),[...d.motivi].map(m=>L(motivi[m].title,{m}))),izvorPrice(d),imaKraljeve(d)&&kraljevi()),
      h('div',{},h('h3',{},'Povezane priče'),h('ul',{class:'slicne'},susjedi(d).map(e=>{const v=d.veze.filter(q=>drugi(q,d)===e);return h('li',{},L(e.label,{c:e.id}),sitni(e.zn.filter(z=>d.zn.includes(z))),v.map(q=>h('p',{},q.opis,h('small',{},vrstaVeze(q)))))})),
        slicne.length>0&&[h('h3',{},'Isti znakovi, a veza još nije opisana'),h('ul',{class:'slicne'},slicne.map(([e,z])=>h('li',{},L(e.label,{c:e.id}),sitni(z))))]))];
  }else{
    const m=st.m!=null&&motivi[st.m],l=st.o&&ljudi.find(q=>q.ime===st.o),mj=st.p&&mjesta.find(q=>q.naziv===st.p),f=nizZ.length||m||l||mj||st.s!=null;
    const naslov=nizZ.length?nizZ.map(imeZnaka).join(' + '):m?m.title:l?l.ime:mj?mj.naziv:st.s!=null?X.stupci[st.s].naziv:'Složi priču od znakova';
    const kult=[...new Set(rez.map(stupac))];
    dj=[h('h2',{},naslov),h('p',{class:'sazetak'},m?m.summary:l?l.opis:mj?mj.opis:f?(rez.length?'Ovaj spoj znakova nalazi se u '+broj(kult.length,['cjelini','cjeline','cjelina'])+': '+kult.join(', ')+'.':'Nijedna priča nema sve ove znakove. Isključi jedan.'):'Odaberi brod i pticu, i valjak će otisnuti samo priče u kojima su oboje. Povuci valjak ili otisak za put kroz vrijeme.'),
      f&&h('p',{},h('a',{href:'#'},'Otisni sve priče')),
      h('h3',{},'Za početak'),h('ul',{class:'recepti'},[['brod','ptica'],['riba','brod'],['vatra','stablo'],['div','voda'],['kralj','nebo'],['opomena','grad'],['covjek','voda'],['vulkan','led']].map(z=>h('li',{},h('a',{href:put({z:z.join(',')})},sitni(z,'zn'),h('span',{},z.map(imeZnaka).join(' i ').replace(/ i (.)/,(q,a)=>' i '+a.toLowerCase())))))),
      h('h3',{},'Gotovi motivi'),h('p',{class:'niz'},motivi.map(q=>L(q.title,{m:q.i}))),h('h3',{},'Kulture'),h('p',{class:'niz'},X.stupci.map((q,i)=>L(q.naziv,{s:i})))];
  }
  T.replaceChildren(...dj.filter(Boolean));
}
let kljuc=null;
function pokazi(){
  const q=stanje();st={m:motivi[q.get('m')]?q.get('m'):null,c:po.has(q.get('c'))?q.get('c'):null,o:q.get('o'),s:X.stupci[q.get('s')]?q.get('s'):null,p:q.get('p')};
  nizZ=(q.get('z')||'').split(',').filter(z=>Z3.vrste[z]);
  const osn=cvorovi.filter(d=>(st.m===null||d.motivi.has(+st.m))&&(!st.o||d.ljudi.some(l=>l.ime===st.o))&&(!st.p||d.mjesta.some(m=>m.naziv===st.p))&&(st.s===null||d.stupac===+st.s));
  const novo=osn.filter(d=>nizZ.every(z=>d.zn.includes(z))).sort(poVremenu),k=novo.map(d=>d.id).join()+'|'+nizZ;
  const prvi=kljuc===null;rez=novo;if(st.c&&!rez.includes(po.get(st.c)))rez=[...rez,po.get(st.c)].sort(poVremenu);
  if(k!==kljuc){kljuc=k;otisni();friz.scrollLeft=0;if(!st.c)valjaj(pocetak(),prvi?2200:1500)}
  for(const d of rez)d.li?.firstChild.toggleAttribute('aria-current',d.id===st.c);
  if(st.c){const i=rez.findIndex(d=>d.id===st.c),x=friz.clientWidth+i*236,l=friz.scrollLeft;if(x<l+10||x+236>l+friz.clientWidth-(usko()?37:70))valjaj(x-(usko()?20:Math.min(i*236+16,240)),1300)}
  for(const g of gumbi){const uk=nizZ.includes(g.z);g.setAttribute('aria-pressed',uk);g.disabled=!uk&&!osn.some(d=>[...nizZ,g.z].every(z=>d.zn.includes(z)))}
  const bez=rez.length;$('recenica').textContent=broj(bez,['priča ili pojava','priče ili pojave','priča i pojava'])+' u otisku'+(nizZ.length?', sve imaju: '+nizZ.map(z=>imeZnaka(z).toLowerCase()).join(', '):'')+'.';
  tekst();ravnalo();
  const c=st.c&&po.get(st.c),izb=c?[c,...susjedi(c)]:rez,vid=new Map();for(const d of izb)for(const m of d===c||!c?d.mjesta:[mjestoPrice(d)].filter(Boolean))vid.set(m,Math.max(vid.get(m)||0,d===c?2:1));
  const sve=rez.length===cvorovi.length&&!c;
  G.tocke=[...vid].sort((a,b)=>b[1]-a[1]).map(([m,j])=>tockaMjesta(m,{r:sve?3.5:j===2?9:6,natpis:sve?null:m.naziv,boja:j===2?'#1B3BA3':'#16181D'}));
  const od=c&&mjestoPrice(c);G.lukovi=od?susjedi(c).map(e=>{const m=mjestoPrice(e),t=m&&m!==od&&luk(od,m);return t&&{t,sirina:3,boja:'#1B3BA3',raste:true,dio:0,crtkano:!c.veze.some(v=>drugi(v,c)===e&&v.sigurnost==='potvrđeno')}}).filter(Boolean):[];
  if(sve)G.leti(38,28,1);else G.kadar([...vid.keys()],4);
  $('mjesta-natpis').textContent=broj(vid.size,['mjesto','mjesta','mjesta'])+' na planetu';
}
$('trazi').onclick=pretraga({cvor:d=>put({c:d.id}),motiv:m=>put({m:m.i}),osoba:l=>put({o:l.ime}),mjesto:m=>put({p:m.naziv})});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]')&&(st.c||nizZ.length))idi(st.c?upit():{})});
addEventListener('hashchange',pokazi);let sirina=innerWidth;addEventListener('resize',()=>{if(innerWidth===sirina)return;sirina=innerWidth;kljuc=null;pokazi()});
document.fonts.ready.then(pokazi);
