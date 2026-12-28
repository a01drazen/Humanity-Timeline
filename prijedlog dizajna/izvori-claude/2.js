// Prijedlog Claude 2 · Tkanje. Kulture su redovi, vrijeme je osnova, motivi su niti, a priče čvorovi.
const redci=[{naziv:'Priroda'},...X.stupci],Rn=redci.length;
const stupci=[...cvorovi].sort(poVremenu);stupci.forEach((d,i)=>{d.i=i;d.r=d.kind==='geo'?0:d.stupac+1});
const vuna6=['','#E5483D','#F4B73A','#55AE7F','#F0803A','#C879B4','#6E9DEB'];
const svg=$('platno'),usko=()=>innerWidth<900;
const bojaPojave={led:'#A8DDF0',voda:'#3F78D8',susa:'#F4B73A',vulkan:'#E5483D'};
let W=0,H=0,x=[],w=[],cilj=null,ciljW=null,skup=null,anim=0,st={};
const VRH=14,DNO=50,y=r=>VRH+(H-VRH-DNO)*(r+.5)/Rn;

// Sve se crta jednom, a pri povlačenju niti mijenjaju se samo položaji.
const gOs=s('g'),gBoje=s('g'),gNiti=s('g'),gRep=s('g'),gJake=s('g'),gCv=s('g');
const platnoVune=s('rect',{class:'vuna',x:0,y:0}),pruge=redci.map((r,i)=>i%2?null:s('rect',{class:'pruga',x:0}));
const uzorak=s('pattern',{id:'utok',width:4,height:6,patternUnits:'userSpaceOnUse'},s('path',{d:'M.5 0V3M2.5 3V6',stroke:'#1d1518','stroke-width':1}));
const preko=s('rect',{class:'preko',x:0,y:0,fill:'url(#utok)'});
svg.append(s('defs',{},uzorak),platnoVune,...pruge.filter(Boolean),gBoje,gOs,gNiti,gJake,preko,gRep,gCv);
const osnova=stupci.map(()=>s('line',{class:'osnova'}));gOs.append(...osnova);
const boje=stupci.filter(d=>d.kind==='geo').map(d=>({d,e:s('rect',{class:'boja',fill:bojaPojave[X.pojave[d.id]]})}));gBoje.append(...boje.map(b=>b.e));
const GODINE=[-6000,-3000,-2000,-1000,1,1000,2000];
const osGodine=GODINE.map(g=>({g,e:s('text',{class:'os','text-anchor':'middle'},g<0?god(-g)+'. pr. Kr.':g===1?'Krist':g+'.')}));gOs.append(...osGodine.map(o=>o.e));
const niti=motivi.map(m=>{
  const b=vuna6[m.color],pod=s('path',{class:'nit zlijeb'}),e=s('path',{class:'nit',stroke:b,'data-m':m.i}),upit=s('path',{class:'nit',stroke:b,'stroke-dasharray':'7 5','data-m':m.i});
  for(const q of [e,upit]){q.addEventListener('click',()=>idi({m:m.i}));q.addEventListener('pointerenter',ev=>natpisi(ev,m.title,'Povuci nit: '+broj(m.cvorovi.size,['priča','priče','priča'])));q.addEventListener('pointerleave',()=>$('oblak').hidden=true)}
  const je=s('path',{class:'nit',stroke:b}),ju=s('path',{class:'nit',stroke:b,'stroke-dasharray':'9 6'}),jp=s('path',{class:'nit zlijeb'});
  gNiti.append(pod,upit,e);gJake.append(jp,ju,je);return {m,pod,e,upit,b,je,ju,jp};
});
const romb=r=>'M0 '+-r+'L'+r+' 0L0 '+r+'L'+-r+' 0Z';
for(const d of stupci){
  const prsteni=[...d.motivi].map(i=>vuna6[motivi[i].color]);
  const g=s('g',{class:'cvor',tabindex:0,role:'link','aria-label':d.label+', '+d.when},s('path',{class:'rub',fill:'#F6F1E7',stroke:'#1d1518','stroke-width':1.5}));
  d.prsteni=prsteni.map(b=>s('path',{fill:b}));d.srce=s('path',{fill:d.kind==='geo'?'#F6F1E7':'#1d1518'});
  d.ime=s('text',{'text-anchor':'middle'},d.kratko);d.god=s('text',{class:'god','text-anchor':'middle'});
  g.append(...d.prsteni,d.srce,d.ime,d.god);d.g=g;gCv.append(g);
  g.addEventListener('click',()=>idi({...osnovno(),c:d.id}));g.addEventListener('keydown',e=>{if(e.key==='Enter')idi({...osnovno(),c:d.id})});
  g.addEventListener('pointerenter',e=>natpisi(e,d.label,d.when+' · '+stupac(d)));g.addEventListener('pointerleave',()=>$('oblak').hidden=true);
}
const kulture=redci.map((r,i)=>h('button',{type:'button',class:'ime-kulture',onclick:()=>idi({s:i})},r.naziv));$('kulture').append(...kulture);
function natpisi(e,a,b){const r=$('polje').getBoundingClientRect(),o=$('oblak');o.replaceChildren(a,h('small',{},b));o.hidden=false;o.style.left=steg(e.clientX-r.left,140,r.width-140)+'px';o.style.top=Math.max(50,e.clientY-r.top)+'px'}
const osnovno=()=>st.m!=null?{m:st.m}:st.o?{o:st.o}:st.s!=null?{s:st.s}:{};

function mjere(){
  const r=$('polje').getBoundingClientRect();W=r.width;H=r.height;svg.setAttribute('viewBox','0 0 '+W+' '+H);
  const n=stupci.length,rub=usko()?14:20,U=W-rub*2,sk=skup&&skup.size<n?skup:null,max=usko()?74:150;
  const siri=sk?Math.min(max,U*.86/sk.size):0,uz=sk?(U-siri*sk.size)/(n-sk.size):U/n;
  ciljW=stupci.map(d=>sk?.has(d)?Math.max(siri,uz):uz);let a=rub;cilj=ciljW.map(v=>{const c=a+v/2;a+=v;return c});
  kulture.forEach((k,i)=>k.style.top=y(i)+'px');
}
const izGodine=g=>{const q=red(g);let i=stupci.findIndex(d=>red(d.year)>=q);if(i<=0)return x[0];if(i<0)i=stupci.length-1;const a=stupci[i-1],b=stupci[i],p=(q-red(a.year))/Math.max(1,red(b.year)-red(a.year));return x[i-1]+(x[i]-x[i-1])*steg(p,0,1)};
const jaka=(m,v)=>skup&&(st.m!=null?m.i===+st.m:st.c?v.a.id===st.c||v.b.id===st.c:skup.has(v.a)&&skup.has(v.b));
function putNiti(a,b,o){
  // Potka ide vodoravno, uz osnovu skreće okomito, s malim kosim prijelazom.
  if(a.i>b.i)[a,b]=[b,a];
  const xa=x[a.i],xb=x[b.i],ya=y(a.r)+o,yb=y(b.r)+o,xs=xb-Math.min(16,(xb-xa)*.5)+o,k=Math.min(5,Math.abs(yb-ya)/2,(xb-xa)/4),z=Math.sign(yb-ya);
  if(!z)return 'M'+xa+' '+ya+'H'+xb;
  return 'M'+xa+' '+ya+'H'+(xs-k)+'L'+xs+' '+(ya+z*k)+'V'+(yb-z*k)+'L'+(xs+k)+' '+yb+'H'+xb;
}
function crtaj(){
  stupci.forEach((d,i)=>{
    const l=osnova[i];l.setAttribute('x1',x[i]);l.setAttribute('x2',x[i]);l.setAttribute('y1',0);l.setAttribute('y2',H-DNO+18);
    d.g.setAttribute('transform','translate('+x[i].toFixed(1)+' '+y(d.r).toFixed(1)+')');
  });
  for(const b of boje){const t=Math.max(3,Math.min(w[b.d.i]*.5,26));b.e.setAttribute('x',x[b.d.i]-t/2);b.e.setAttribute('width',t);b.e.setAttribute('y',0);b.e.setAttribute('height',H-DNO)}
  for(const r of [platnoVune,preko]){r.setAttribute('width',W);r.setAttribute('height',H-DNO)}
  const vis=(H-VRH-DNO)/Rn;pruge.forEach((p,i)=>{if(p){p.setAttribute('y',y(i)-vis/2);p.setAttribute('height',vis);p.setAttribute('width',W)}});
  let zadnji=-99;for(const o of osGodine){const p=izGodine(o.g);o.e.setAttribute('x',steg(p,40,W-24));o.e.setAttribute('y',H-10);const v=p-zadnji>84;o.e.style.display=v?'':'none';if(v)zadnji=p}
  for(const n of niti){
    const o=((n.m.i%7)-3)*(usko()?1.8:3.4);let a='',u='',ja='',jb='';
    for(const v of n.m.veze){const q=putNiti(v.a,v.b,o);if(v.sigurnost==='otvoreno')u+=q;else a+=q;if(jaka(n.m,v)){if(v.sigurnost==='otvoreno')jb+=q;else ja+=q}}
    n.e.setAttribute('d',a);n.upit.setAttribute('d',u);n.pod.setAttribute('d',a);n.je.setAttribute('d',ja);n.ju.setAttribute('d',jb);n.jp.setAttribute('d',ja);
  }
}
function izgled(){
  const sve=!skup;
  for(const n of niti){
    const s0=usko()?2:3.8,sj=st.m!=null?10:5.5;
    for(const e of [n.e,n.upit]){e.style.strokeWidth=sve?s0:2;e.style.opacity=sve?1:.13}
    n.pod.style.strokeWidth=s0+2;n.pod.style.opacity=sve?1:0;
    n.je.style.strokeWidth=n.ju.style.strokeWidth=sj;n.jp.style.strokeWidth=sj+4;
  }
  const siri=skup?Math.max(...stupci.filter(d=>skup.has(d)).map(d=>ciljW[d.i])):0;
  for(const d of stupci){
    const u=sve||skup.has(d),uv=!sve&&u,r0=uv?15:usko()?4.5:Math.min(6+d.motivi.size*1.3,12),n=d.prsteni.length;
    d.g.style.opacity=u?1:.22;d.g.firstChild.setAttribute('d',romb(r0+2));
    d.prsteni.forEach((p,i)=>p.setAttribute('d',romb(r0*(1-i/(n+1)))));d.srce.setAttribute('d',romb(r0/(n+1)*.9));
    if(d.id===st.c){d.g.firstChild.setAttribute('d',romb(r0+7))}
    const pokazi=uv&&(siri>58||d.id===st.c),gore=d.r===0||d.i%2===0;
    d.ime.style.display=pokazi?'':'none';d.god.style.display=pokazi&&siri>84?'':'none';
    d.ime.setAttribute('y',gore&&d.r>0?-24:36);d.god.setAttribute('y',gore&&d.r>0?-41:53);
    const sidro=cilj[d.i]<60?'start':cilj[d.i]>W-60?'end':'middle',dx=sidro==='start'?-14:sidro==='end'?14:0;for(const t of [d.ime,d.god]){t.setAttribute('text-anchor',sidro);t.setAttribute('x',dx)}
    d.god.textContent=d.kind==='geo'||d.raspon[0]===d.raspon[1]?godina(d.year):'oko '+godina(d.year);
    if(uv)gCv.append(d.g);
  }
  for(const b of boje)b.e.style.opacity=sve?.3:skup.has(b.d)?.45:.07;
  kulture.forEach((k,i)=>{k.setAttribute('aria-pressed',st.s!=null&&+st.s===i);k.classList.toggle('tiho',!!skup&&![...skup].some(d=>d.r===i))});
}
function repovi(){
  gRep.replaceChildren();if(!skup)return;
  for(const r of radnje){
    const d=r.cvorovi.find(q=>skup.has(q));if(!d||skup.size>16)continue;
    const a=izGodine(r.lo),b=x[d.i],Y=y(d.r);if(Math.abs(a-b)<30)continue;
    gRep.append(s('line',{class:'rep',x1:a,x2:b,y1:Y,y2:Y}),s('circle',{cx:a,cy:Y,r:5,fill:'#1d1518',stroke:'#F6F1E7','stroke-width':2.5}),s('text',{class:'rep-tekst',x:Math.max(a,8),y:Y+20,'text-anchor':a<70?'start':'middle'},'radnja '+godina(r.lo)));
  }
}
function presloz(odmah){
  mjere();izgled();cancelAnimationFrame(anim);
  if(odmah||mirno()||!x.length){x=cilj.slice();w=ciljW.slice();crtaj();repovi();return}
  gRep.replaceChildren();const x0=x.slice(),w0=w.slice(),t0=performance.now();
  const kr=t=>{const p=steg((t-t0)/750,0,1),e=1-(1-p)**4;x=x0.map((v,i)=>v+(cilj[i]-v)*e);w=w0.map((v,i)=>v+(ciljW[i]-v)*e);crtaj();if(p<1)anim=requestAnimationFrame(kr);else repovi()};
  anim=requestAnimationFrame(kr);
}
const G=globus($('planet'),{boje:()=>({more:'#1F4E9C',kopno:'#ECEEE9',obala:'#1C1720',oznaka:'#B3262E',rub:'#fff',podloga:'#1C1720',tekst:'#fff',pismo:'14px Cantarell,system-ui,sans-serif'}),polumjer:(a,b)=>Math.min(a,b)*.49,okno:true,
  naKlik:t=>idi(t.m.cvorovi.length===1?{...osnovno(),c:t.m.cvorovi[0].id}:{p:t.m.naziv})});
const niz=l=>h('p',{class:'imena'},l);
function prica(d,b,vz){
  return h('article',{class:'prica',style:'--b:'+(b||boja6[motivi[[...d.motivi][0]]?.color]||'#1C1720')},h('h3',{},L(d.label,{...osnovno(),c:d.id})),h('p',{class:'kad'},d.when+' · '+stupac(d)),h('p',{},d.description),
    vz.map(v=>h('div',{class:'cvorak '+v.sigurnost.replace('đ','d')},v.opis,h('small',{},'Prema: '+drugi(v,d).label+'. '+vrstaVeze(v)))));
}
function tekst(){
  const T=$('tekst'),natrag=o=>h('a',{class:'povratak',href:put(o||{})},o?'Natrag na nit':'Vrati u tkanje');let dj;
  if(st.c){
    const d=po.get(st.c),v=[...d.veze];
    const pojave=d.radnja?blizuRadnje(d.radnja).map(p=>[natuknica(p),razmak(p,d.radnja),p]):blizuPojave(d).map(r=>[r.label,razmak(d,r),r.cvorovi[0]]);
    dj=[natrag(Object.keys(osnovno()).length?osnovno():null),h('h2',{},d.label),h('div',{class:'jedna'},
      h('div',{},h('p',{class:'sazetak'},d.description),vremena(d),pojave.length>0&&h('p',{},'U blizini po datumu: ',pojave.map(([n,g,e],i)=>[i>0&&', ',L(n,{c:e.id}),' ('+g+' god.)']),'. Blizina nije dokaz.'),
        d.ljudi.length>0&&h('p',{},h('b',{},'Ljudi i bića '),d.ljudi.map((l,i)=>[i>0&&', ',L(l.ime,{o:l.ime})])),h('p',{},h('b',{},'Niti '),[...d.motivi].map((m,i)=>[i>0&&', ',L(motivi[m].title,{m})])),izvorPrice(d),imaKraljeve(d)&&kraljevi()),
      h('div',{},v.map(q=>h('div',{class:'cvorak '+q.sigurnost.replace('đ','d'),style:'--b:'+boja6[motivi[q.motiv].color]},L(drugi(q,d).label,{c:drugi(q,d).id},'veza-ime'),h('p',{},q.opis),h('small',{},vrstaVeze(q)+' · '+motivi[q.motiv].title)))))];
  }else if(st.m!=null){
    const m=motivi[st.m],b=boja6[m.color],r=[...m.cvorovi].sort(poVremenu),vid=new Set();
    dj=[natrag(),h('h2',{},m.title),h('p',{class:'sazetak'},m.summary),h('div',{class:'price'},r.map(d=>{vid.add(d);return prica(d,b,m.veze.filter(v=>(v.a===d||v.b===d)&&vid.has(drugi(v,d))))})),h('p',{class:'izvor'},'Izvori: '+m.source)];
  }else if(skup){
    const l=st.o&&ljudi.find(q=>q.ime===st.o),mj=st.p&&mjesta.find(q=>q.naziv===st.p),r=[...skup].sort(poVremenu),vid=new Set();
    dj=[natrag(),h('h2',{},l?l.ime:mj?mj.naziv:redci[st.s].naziv),(l||mj)&&h('p',{class:'sazetak'},(l||mj).opis),h('div',{class:'price'},r.map(d=>{vid.add(d);return prica(d,null,d.veze.filter(v=>vid.has(drugi(v,d))).slice(0,2))}))];
  }else dj=[h('h2',{},'Povuci jednu nit'),h('ul',{class:'klupka'},motivi.map(m=>h('li',{},h('a',{href:put({m:m.i}),style:'--b:'+boja6[m.color]},h('i',{}),h('span',{},m.title))))),
    h('h3',{},'Ili pođi od nekoga'),niz([...ljudi].sort((a,b)=>b.cvorovi.length-a.cvorovi.length||a.ime.localeCompare(b.ime,'hr')).map(l=>L(l.ime,{o:l.ime})))];
  T.replaceChildren(...dj.filter(Boolean));
}
function pokazi(){
  const q=stanje();st={m:q.get('m'),c:po.has(q.get('c'))?q.get('c'):null,o:q.get('o'),s:q.get('s'),p:q.get('p')};
  if(st.m!==null&&!motivi[st.m])st.m=null;if(st.s!==null&&!redci[st.s])st.s=null;
  const os=st.o&&ljudi.find(l=>l.ime===st.o),mj=st.p&&mjesta.find(l=>l.naziv===st.p);
  skup=st.m!==null?motivi[st.m].cvorovi:os?new Set(os.cvorovi):mj?new Set(mj.cvorovi):st.s!==null?new Set(stupci.filter(d=>d.r===+st.s)):null;
  if(st.c){const d=po.get(st.c);if(!skup)skup=new Set([d,...susjedi(d),...blizuPojave(d).flatMap(r=>r.cvorovi),...(d.radnja?blizuRadnje(d.radnja):[])]);else if(!skup.has(d))skup=new Set([...skup,d])}
  $('recenica').textContent=skup?'':'Riječ „tekst” dolazi od latinskoga textus, tkanje. Svaki je red jedna kultura, svaka nit jedan motiv, a svaki čvor jedna priča.';
  if(skup)$('recenica').textContent=st.c?po.get(st.c).label+' i '+broj(skup.size-1,['povezana priča ili pojava','povezane priče ili pojave','povezanih priča ili pojava'])+'.':broj(skup.size,['čvor','čvora','čvorova'])+' na ovoj niti, od '+godina([...skup].sort(poVremenu)[0].year)+' do '+godina([...skup].sort(poVremenu).at(-1).year);if(!$('recenica').textContent.endsWith('.'))$('recenica').textContent+='.';
  $('tkanina').classList.toggle('povuceno',!!skup);
  tekst();presloz(false);
  const izb=skup?[...skup]:cvorovi,vid=new Map();
  for(const d of izb)for(const m of skup?d.mjesta:d.mjesta.slice(0,1))vid.set(m,Math.max(vid.get(m)||0,d.id===st.c?2:1));
  const jedno=st.c&&skup?mjestoPrice(po.get(st.c)):null;
  G.tocke=[...vid].sort((a,b)=>b[1]-a[1]).map(([m,j])=>tockaMjesta(m,{r:skup?j===2?9:6:3.5,natpis:skup?m.naziv:null}));
  const parovi=st.m!==null?motivi[st.m].veze:jedno?po.get(st.c).veze:[];
  G.lukovi=parovi.map(v=>{const a=mjestoPrice(v.a),b=mjestoPrice(v.b),t=a&&b&&a!==b&&luk(a,b);return t&&{t,sirina:3,boja:boja6[motivi[v.motiv].color],raste:true,dio:0,crtkano:v.sigurnost==='otvoreno'}}).filter(Boolean);
  if(skup)G.kadar([...vid.keys()],4);else G.leti(38,28,1);
  $('mjesta-natpis').textContent=vid.size?broj(vid.size,['mjesto','mjesta','mjesta'])+' na planetu':'';
  scrollTo({top:0,behavior:'instant'});
}
$('trazi').onclick=pretraga({cvor:d=>put({c:d.id}),motiv:m=>put({m:m.i}),osoba:l=>put({o:l.ime}),mjesto:m=>put({p:m.naziv})});
addEventListener('keydown',e=>{if(e.key==='Escape'&&skup&&!document.querySelector('dialog[open]'))idi(st.c?osnovno():{})});
addEventListener('hashchange',pokazi);
document.fonts.ready.then(()=>{pokazi();new ResizeObserver(()=>presloz(true)).observe($('polje'))});
