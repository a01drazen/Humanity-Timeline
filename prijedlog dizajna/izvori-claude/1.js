// Prijedlog Claude 1 · Put kroz gradivo. Listanje je vrijeme: mijenja podlogu, planet i odjeke.
const $k=$('koraci'),GR=X.gradivo;
const gradivo=d=>GR.vrste[GR.cvorovi[d.id].replace('?','')],sigurnoGradivo=d=>!GR.cvorovi[d.id].endsWith('?');
const usko=()=>innerWidth<900;
const mix=(a,b,p)=>{const f=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),u=f(a),v=f(b);return 'rgb('+u.map((x,i)=>Math.round(x*(1-p)+v[i]*p)).join(',')+')'};
let koraci=[],sadaI=-1,G0=GR.vrste.led,odjek=null;
const G=globus($('planet'),{
  boje:()=>({more:mix(G0.boja,G0.tinta,.13),kopno:mix(G0.boja,G0.tinta,.52),obala:mix(G0.boja,G0.tinta,.52),oznaka:G0.tinta,rub:G0.boja,podloga:G0.tinta,tekst:G0.boja,pismo:'16px Naslov,Georgia,serif'}),
  sredina:()=>usko()?[.47,.6]:[.7,.53],polumjer:(w,h)=>usko()?Math.min(w*.42,h*.37):Math.min(w*.245,h*.42),
  okno:true,naKlik:t=>{const i=koraci.findIndex(k=>k.d.mjesta.includes(t.m));if(i>=0)skoci(i)}});

const cilj={cvor:d=>put({c:d.id}),motiv:m=>put({m:m.i,k:1}),osoba:l=>put({o:l.ime,k:1}),mjesto:m=>put({c:m.cvorovi[0].id})};
$('trazi').onclick=pretraga(cilj);
$('put').append(new Option('Cijela povijest',''),
  h('optgroup',{label:'Motiv'},motivi.map(m=>new Option(m.title,'m'+m.i))),
  h('optgroup',{label:'Osoba ili biće'},[...ljudi].sort((a,b)=>a.ime.localeCompare(b.ime,'hr')).map(l=>new Option(l.ime,'o'+l.ime))),
  h('optgroup',{label:'Kultura'},X.stupci.map((s,i)=>new Option(s.naziv,'s'+i))));
$('put').onchange=e=>{const v=e.target.value,st=stanje();idi({[v[0]]:v.slice(1)||null,r:st.get('r'),k:v?1:null})};
$('red').onchange=e=>{const st=stanje();idi({m:st.get('m'),o:st.get('o'),s:st.get('s'),r:e.target.value||null,k:1})};

function odjeci(d){
  const s=susjedi(d);if(!s.length)return null;
  const mj=h('div',{'aria-live':'polite'});
  const gumbi=s.map(e=>h('button',{type:'button','aria-expanded':'false',onclick:ev=>{
    const b=ev.currentTarget,bio=b.getAttribute('aria-expanded')==='true';
    for(const g of gumbi)g.setAttribute('aria-expanded','false');
    odjek=null;mj.replaceChildren();
    if(!bio){
      b.setAttribute('aria-expanded','true');odjek=e;
      const v=d.veze.filter(v=>drugi(v,d)===e);
      mj.append(h('div',{class:'objasnjenje'},v.map(x=>h('p',{},x.opis,h('small',{},vrstaVeze(x)))),h('a',{href:put({c:e.id})},'Prijeđi na priču '+e.label)));
    }
    oznaci(true);
  }},e.label));
  return h('div',{class:'odjeci'},h('h3',{},'Odjeci u drugim pričama'),h('ul',{},gumbi.map(b=>h('li',{},b))),mj);
}
function korak(k,i){
  const {d,r}=k,g=gradivo(d);
  const pojave=r?blizuRadnje(r):[],predaje=d.kind==='geo'?blizuPojave(d):[];
  return h('li',{class:'korak',id:'k'+i},
    h('p',{class:'kad'},r?r.when:d.when),
    h('h2',{},r?r.label:d.label),
    h('p',{class:'opis'},d.description),
    h('p',{class:'gradivo'},(d.kind==='geo'?'Trag: ':sigurnoGradivo(d)?'Gradivo: ':'Uobičajeno gradivo: ')+g.naziv.toLowerCase()+'. ',d.mjesta.length>0&&'Mjesto: '+d.mjesta.map(m=>m.naziv).slice(0,3).join(', ')+'.'),
    r&&h('p',{class:'gradivo'},'Zapis: '+tocka(d.when)+r.note),
    (pojave.length>0||predaje.length>0)&&h('div',{class:'blizu'},
      pojave.map(p=>h('p',{},natuknica(p)+' je '+razmak(p,r)+' godina daleko. ')),predaje.map(q=>h('p',{},'Predaja „'+q.label+'” smještena je '+razmak(d,q)+' godina daleko.')),h('small',{},'Blizina datuma ne dokazuje da priča opisuje tu pojavu.')),
    imaKraljeve(d)&&kraljevi(),
    odjeci(d),
    h('details',{},h('summary',{},'Vrijeme, ljudi i izvor'),vremena(d),
      d.ljudi.length>0&&h('p',{class:'redak-ljudi'},d.ljudi.map(l=>L(l.ime,{o:l.ime,k:1}))),
      d.motivi.size>0&&h('p',{class:'redak-ljudi'},[...d.motivi].map(m=>L(motivi[m].title,{m,k:1}))),izvorPrice(d)));
}
function slozi(st){
  const m=st.get('m'),o=st.get('o'),s=st.get('s'),r=st.get('r');
  let skup=cvorovi,naslov='Cijela povijest';
  if(m!==null&&motivi[m]){skup=[...motivi[m].cvorovi];naslov=motivi[m].title}
  else if(o){skup=ljudi.find(l=>l.ime===o)?.cvorovi||[];naslov=o}
  else if(s!==null&&X.stupci[s]){skup=cvorovi.filter(d=>d.stupac===+s);naslov=X.stupci[s].naziv}
  const vr=k=>k.r?red(k.r.lo):red(k.d.raspon[0]);
  if(r){
    const uk=new Set(skup);
    koraci=[...radnje.filter(q=>q.cvorovi.some(d=>uk.has(d))).map(q=>({d:q.cvorovi.find(d=>uk.has(d)),r:q})),...cvorovi.filter(d=>d.kind==='geo'&&(uk.has(d)||m===null&&!o&&s===null)).map(d=>({d}))].sort((a,b)=>vr(a)-vr(b));
  }else koraci=[...skup].sort(poVremenu).map(d=>({d}));
  $('put').value=m!==null?'m'+m:o?'o'+o:s!==null?'s'+s:'';$('red').value=r||'';
  $k.replaceChildren(...koraci.map(korak));
  $('jezgra').replaceChildren(...koraci.map((k,i)=>h('a',{href:'#',tabindex:i%6?-1:0,style:'--b:'+gradivo(k.d).boja,'aria-label':(k.r?.label||k.d.label)+', '+(k.r?.when||k.d.when),onclick:e=>{e.preventDefault();skoci(i)}})));
  $('uvod').textContent=naslov==='Cijela povijest'?(r?koraci.length+' radnji i prirodnih pojava s poznatom godinom.':'72 zapisa i pojave, od otapanja leda do 2010. godine.'):naslov+': '+broj(koraci.length,['postaja','postaje','postaja'])+' redom kroz vrijeme.';
  $('kreni').textContent='Kreni: '+(koraci[0]?.r?.label||koraci[0]?.d.label||'');
  const bez=r?[...skup].filter(d=>!d.radnja&&d.kind!=='geo').sort(poVremenu):[];
  $('kraj').replaceChildren(...[h('h2',{},r&&bez.length?'Priče bez godine':'Kraj puta'),
    r&&bez.length?h('p',{},'Ovi tekstovi ne daju godinu radnje, pa ih ne stavljamo na planet kroz vrijeme.'):h('p',{},'Odaberi drugi motiv i prođi isto vrijeme drugim putem.'),
    r&&bez.length?h('ul',{},bez.map(d=>h('li',{},L(d.label,{c:d.id})))):h('p',{},motivi.slice(0,8).map(q=>[L(q.title,{m:q.i,k:1}),h('br')])),
    h('p',{class:'poc'},h('a',{class:'gumb',href:'#'},'Natrag na početak'))].filter(Boolean));
  sadaI=-2;
}
const sredinaKoraka=()=>usko()?innerHeight*.62:innerHeight*.5;
function skoci(i,glatko=true){
  const e=i<0?$('pocetak'):$('k'+i);if(!e)return;
  const y=i<0?0:scrollY+e.getBoundingClientRect().top-(usko()?innerHeight*.46:0);
  scrollTo({top:y,behavior:glatko&&!mirno()&&Math.abs(y-scrollY)<innerHeight*3?'smooth':'instant'});
}
// Tragovi prijeđenog puta ostaju na planetu, a odjeci se crtaju kao lukovi.
function oznaci(let_){
  const k=koraci[sadaI],d=k?.d;
  G.tocke=[];G.lukovi=[];
  const vid=new Set();
  if(d){
    for(let i=sadaI-1;i>=0&&i>sadaI-40;i--)for(const m of koraci[i].d.mjesta)if(!vid.has(m)){vid.add(m);G.tocke.push(tockaMjesta(m,{r:3.5,jakost:.55,rub:0}))}
    const ov=d.mjesta;
    G.tocke=G.tocke.filter(t=>!ov.includes(t.m));
    for(const m of ov)G.tocke.unshift(tockaMjesta(m,{r:9,rub:3,natpis:m.naziv}));
    const od=k.r?d.mjesta.find(m=>m.uloga==='radnja')||mjestoPrice(d):mjestoPrice(d);
    if(od)for(const e of odjek?[odjek]:susjedi(d)){
      const m=mjestoPrice(e);if(!m||m===od)continue;const t=luk(od,m);if(!t)continue;
      G.lukovi.push({t,sirina:odjek?5:2.5,jakost:odjek?1:.7,raste:true,dio:0,crtkano:!d.veze.some(v=>drugi(v,d)===e&&v.sigurnost==='potvrđeno')});
      if(odjek)G.tocke.push(tockaMjesta(m,{r:7,natpis:m.naziv}));
    }
    if(!let_)return;
    const mj=odjek?[od,mjestoPrice(odjek)].filter(Boolean):od?[od]:[];
    if(mj.length>1)G.kadar(mj,3.2);else if(od)G.leti(od.lon,steg(od.lat,-50,60),1.7);else G.leti(20,25,1);
  }else{for(const m of mjesta)G.tocke.push(tockaMjesta(m,{r:4,jakost:.8}));G.leti(38,28,1)}
}
function osvjeziKorak(){
  const c=sredinaKoraka();let i=-1;
  const svi=$k.children;
  let a=0,b=svi.length-1;
  while(a<=b){const s=(a+b)>>1;if(svi[s].getBoundingClientRect().top<=c){i=s;a=s+1}else b=s-1}
  if(i===sadaI)return;
  sadaI=i;odjek=null;
  G0=i<0?gradivo((koraci[0]||{d:cvorovi[0]}).d):gradivo(koraci[i].d);
  document.documentElement.style.setProperty('--g',G0.boja);document.documentElement.style.setProperty('--t',G0.tinta);
  const j=$('jezgra');j.querySelector('[aria-current]')?.removeAttribute('aria-current');j.children[i]?.setAttribute('aria-current','step');
  oznaci(true);
}
addEventListener('scroll',osvjeziKorak,{passive:true});addEventListener('resize',osvjeziKorak);
// Jezgra bušotine: povlačenje kroz slojeve skače kroz vrijeme.
const ns=$('natpis-sloja');let vuce=false;
const slojNa=e=>{const a=document.elementFromPoint($('jezgra').getBoundingClientRect().left+10,steg(e.clientY,1,innerHeight-1))?.closest?.('#jezgra a');return a?[...$('jezgra').children].indexOf(a):-1};
$('jezgra').addEventListener('pointerdown',e=>{vuce=true;$('jezgra').setPointerCapture(e.pointerId)});
$('jezgra').addEventListener('pointermove',e=>{const i=slojNa(e);if(i<0)return;const k=koraci[i];ns.hidden=false;ns.style.top=steg(e.clientY,30,innerHeight-30)+'px';ns.replaceChildren(k.r?.label||k.d.label,h('small',{},(k.r?.when||k.d.when)+' · '+gradivo(k.d).naziv));if(vuce)skoci(i,false)});
$('jezgra').addEventListener('pointerup',e=>{vuce=false;const i=slojNa(e);if(i>=0)skoci(i,false);ns.hidden=true});
$('jezgra').addEventListener('pointerleave',()=>ns.hidden=true);
addEventListener('keydown',e=>{if(e.target.closest?.('input,select,textarea,dialog'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();skoci(steg(sadaI+(e.key==='ArrowRight'?1:-1),-1,koraci.length-1))}});
let kljuc=null;
function pokazi(){
  const st=stanje(),c=st.get('c'),n=['m','o','s','r'].map(x=>st.get(x)).join('|');
  if(n!==kljuc){kljuc=n;slozi(st)}
  if(c&&po.get(c)){let i=koraci.findIndex(k=>k.d.id===c);if(i>=0){skoci(i,false)}}
  else if(st.get('k'))skoci(0,false);else skoci(-1,false);
  osvjeziKorak();
}
addEventListener('hashchange',pokazi);
document.fonts.ready.then(()=>{pokazi();G.nacrtaj()});
