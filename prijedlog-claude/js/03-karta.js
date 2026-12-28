// Globus. Ortografska projekcija crta se na canvasu, a mjesta su obični gumbi iznad njega.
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
const K={lon:38,lat:28,z:1,od:0,do:1000,kartica:'dogadaji',upit:'',let:0,igra:0};
// Klizač ima isto skraćenje kao presjek.
const u0=v=>v<RUB?RUB+(v-RUB)/SKRATI:v,uMin=u0(red(PRVA)),uMax=u0(red(ZADNJA));
const uTraku=y=>(u0(red(y))-uMin)/(uMax-uMin)*1000;
const izTrake=t=>{let u=uMin+t/1000*(uMax-uMin);if(u<RUB)u=RUB+(u-RUB)*SKRATI;u=Math.round(u);return u>=0?u+1:u};
const sijece=(a,b)=>{const lo=K.od<=0?-1e9:izTrake(K.od),hi=K.do>=1000?1e9:izTrake(K.do);return b>=lo&&a<=hi};
const sveVrijeme=()=>K.od<=0&&K.do>=1000;
const vrijemeCvora=d=>sveVrijeme()||sijece(...d.raspon)||(d.radnja&&sijece(d.radnja.lo,d.radnja.hi));
const vrijemeMjesta=(m,d)=>sveVrijeme()||(m.uloga==='radnja'&&d.radnja?sijece(d.radnja.lo,d.radnja.hi):sijece(...d.raspon));

prikazi.karta={kartica:true,
postavi(){
  const okvir=$('globus'),platno=$('platno'),c=platno.getContext('2d');
  const kopno=Object.values(X.obala.kopno).map(t=>gusto(t,true)),jezera=Object.values(X.obala.jezera).map(t=>gusto(t,true)),rijeke=Object.values(X.obala.rijeke).map(t=>gusto(t,false));
  const mreza=[];
  for(let l=-180;l<180;l+=30)mreza.push(gusto([[l,-80],[l,0],[l,80]],false));
  for(let l=-60;l<=60;l+=30)mreza.push(gusto(Array.from({length:25},(_,i)=>[-180+i*15,l]),false));
  let W=0,H=0,R=0,osi=null;
  const kutija=$('oznake');
  for(const m of mjesta){
    m.v=vektor(m.lon,m.lat);m.krug=m.km?krug(m.lon,m.lat,m.km):null;
    const isti=mjesta.filter(o=>o.lat===m.lat&&o.lon===m.lon);
    m.pomak=(isti.indexOf(m)-(isti.length-1)/2)*18;
    m.natpis=h('span',{},m.naziv);
    m.brojka=h('b',{hidden:true});
    m.gumb=h('button',{type:'button',class:'oznaka',onclick:()=>klik(m)},znak(m.uloga,m.km>0),m.brojka,m.natpis);
    kutija.append(m.gumb);
  }
  const osvjeziOsi=()=>{
    const a=K.lon*Z,b=K.lat*Z;
    osi=[[-Math.sin(a),Math.cos(a),0],[-Math.sin(b)*Math.cos(a),-Math.sin(b)*Math.sin(a),Math.cos(b)],[Math.cos(b)*Math.cos(a),Math.cos(b)*Math.sin(a),Math.sin(b)]];
  };
  const T=v=>[v[0]*osi[0][0]+v[1]*osi[0][1],v[0]*osi[1][0]+v[1]*osi[1][1]+v[2]*osi[1][2],v[0]*osi[2][0]+v[1]*osi[2][1]+v[2]*osi[2][2]];
  function plocha(t){
    let vidi=false;
    c.beginPath();
    t.forEach((v,i)=>{
      let [x,y,d]=T(v);
      if(d>=0)vidi=true;else{const n=Math.hypot(x,y)||1;x/=n;y/=n}
      c[i?'lineTo':'moveTo'](W/2+R*x,H/2-R*y);
    });
    c.closePath();return vidi;
  }
  function crta(t,izdignuta){
    let olovka=false;c.beginPath();
    for(const v of t){
      const [x,y,d]=T(v);
      if(d<0&&(!izdignuta||Math.hypot(x,y)<1)){olovka=false;continue}
      c[olovka?'lineTo':'moveTo'](W/2+R*x,H/2-R*y);olovka=true;
    }
  }
  const boje=()=>{const g=getComputedStyle(okvir),b=n=>g.getPropertyValue(n).trim();return {more:b('--more'),kopno:b('--kopno'),obala:b('--obala'),mreza:b('--mreza'),rijeka:b('--rijeka'),radnja:b('--g-radnja'),zapis:b('--g-zapis'),pojava:b('--g-pojava'),luk:b('--luk')}};
  let B=boje(),zakazano=0;
  const nacrtaj=()=>{if(!zakazano)zakazano=requestAnimationFrame(()=>{zakazano=0;crtaj()})};
  function crtaj(){
    if(!W)return;
    osvjeziOsi();R=Math.min(W,H)/2*.93*K.z;
    const dpr=Math.min(devicePixelRatio||1,2);
    c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
    c.beginPath();c.arc(W/2,H/2,R,0,7);c.fillStyle=B.more;c.fill();
    c.save();c.clip();
    c.strokeStyle=B.mreza;c.lineWidth=1;for(const t of mreza){crta(t);c.stroke()}
    c.lineJoin='round';
    for(const t of kopno)if(plocha(t)){c.fillStyle=B.kopno;c.fill();c.strokeStyle=B.obala;c.lineWidth=1.2;c.stroke()}
    c.fillStyle=B.more;for(const t of jezera)if(plocha(t))c.fill();
    if(K.z>1.8){c.strokeStyle=B.rijeka;c.lineWidth=steg(K.z/5,1,2.6);for(const t of rijeke){crta(t);c.stroke()}}
    for(const m of mjesta){
      if(!m.krug||!m.vidljivo||T(m.v)[2]<0)continue;
      const jak=m.odabrano;
      if(R*m.km/6371<9||(!jak&&K.istaknuto&&!m.istaknuto))continue;
      plocha(m.krug);c.globalAlpha=jak?.3:.1;c.fillStyle=B[m.uloga];c.fill();
      c.globalAlpha=jak?1:.65;c.setLineDash([5,4]);c.strokeStyle=B[m.uloga];c.lineWidth=jak?2:1.2;c.stroke();c.setLineDash([]);c.globalAlpha=1;
    }
    c.restore();
    for(const l of K.lukovi||[]){
      crta(l.t,true);c.lineCap='round';c.setLineDash(l.v.sigurnost==='otvoreno'?[1,9]:l.v.sigurnost==='usporedba'?[11,9]:[]);
      c.strokeStyle='#0C1740';c.lineWidth=5.5;c.stroke();c.strokeStyle=B.luk;c.lineWidth=2.5;c.stroke();c.setLineDash([]);c.lineCap='butt';
    }
    smjesti();
  }
  function smjesti(){
    const vidljiva=[];
    for(const m of mjesta){
      const [x,y,d]=T(m.v);m.x=W/2+R*x+m.pomak;m.y=H/2-R*y;m.skup=null;
      if(m.vidljivo&&d>.02&&m.x>-20&&m.x<W+20&&m.y>-20&&m.y<H+20)vidljiva.push(m);else m.gumb.hidden=true;
    }
    vidljiva.sort((a,b)=>(b.odabrano-a.odabrano)||(b.istaknuto-a.istaknuto)||a.km-b.km||b.cvorovi.length-a.cvorovi.length||a.i-b.i);
    const nosi=[],okviri=[];
    for(const m of vidljiva){
      const n=nosi.find(o=>Math.hypot(o.x-m.x,o.y-m.y)<17);
      if(n){n.skup.push(m);m.gumb.hidden=true}else{m.skup=[];nosi.push(m);okviri.push([m.x-10,m.y-10,m.x+10,m.y+10])}
    }
    for(const m of nosi){
      const n=m.skup.length,g=m.gumb;
      g.hidden=false;m.brojka.hidden=!n;m.brojka.textContent='+'+n;
      g.setAttribute('aria-label',m.naziv+', '+ULOGE[m.uloga].toLowerCase()+(n?', i još '+broj(n,['mjesto','mjesta','mjesta']):''));
      g.classList.toggle('odabrana',m.odabrano);g.classList.toggle('blijeda',!!K.istaknuto&&!m.istaknuto&&!m.odabrano);
      g.style.transform='translate('+m.x.toFixed(1)+'px,'+m.y.toFixed(1)+'px)';
      // Skriveni natpis nema širinu pa se mjeri prije skrivanja.
      if(!m.sir){g.classList.remove('bez','blijeda');m.sir=m.natpis.offsetWidth}
      const sir=m.sir+(n?24:0);
      let strana=null;
      for(const p of [1,-1]){
        const o=p>0?[m.x+10,m.y-11,m.x+16+sir,m.y+11]:[m.x-16-sir,m.y-11,m.x-10,m.y+11];
        if(o[0]<2||o[2]>W-2||okviri.some(q=>o[0]<q[2]&&o[2]>q[0]&&o[1]<q[3]&&o[3]>q[1]))continue;
        okviri.push(o);strana=p;break;
      }
      g.classList.toggle('lijevo',strana===-1);g.classList.toggle('bez',strana===null&&!m.odabrano);
    }
  }
  const izTocke=(px,py)=>{
    const x=(px-W/2)/R,y=(H/2-py)/R,d=1-x*x-y*y;if(d<0)return null;const e=Math.sqrt(d);
    const v=[0,1,2].map(i=>x*osi[0][i]+y*osi[1][i]+e*osi[2][i]);
    return [Math.atan2(v[1],v[0])/Z,Math.asin(steg(v[2],-1,1))/Z];
  };
  const najveci=70;
  function povecaj(f,px=W/2,py=H/2){
    prekini();
    const p=izTocke(px,py);K.z=steg(K.z*f,.75,najveci);osvjeziOsi();R=Math.min(W,H)/2*.93*K.z;
    const q=p&&izTocke(px,py);
    if(q){K.lon+=((p[0]-q[0]+540)%360)-180;K.lat=steg(K.lat+p[1]-q[1],-85,85)}
    nacrtaj();
  }
  const prekini=()=>{cancelAnimationFrame(K.let);K.let=0};
  function leti(lon,lat,z){
    prekini();
    const a={lon:K.lon,lat:K.lat,z:Math.log(K.z)},dl=((lon-a.lon+540)%360+360)%360-180,put=Math.hypot(dl,lat-a.lat);
    if(mirno()){K.lon=lon;K.lat=lat;K.z=z;nacrtaj();return}
    const b=Math.log(z),trajanje=600+Math.min(900,put*14),skok=Math.min(1.5,put/35)*Math.min(1,Math.max(a.z,b)/1.2),t0=performance.now();
    const korak=t=>{
      const p=steg((t-t0)/trajanje,0,1),e=p<.5?4*p**3:1-(-2*p+2)**3/2;
      K.lon=a.lon+dl*e;K.lat=a.lat+(lat-a.lat)*e;K.z=Math.exp(a.z+(b-a.z)*e-skok*Math.sin(Math.PI*e));
      crtaj();K.let=p<1?requestAnimationFrame(korak):0;
    };
    K.let=requestAnimationFrame(korak);
  }
  // Prostor koji zauzima kartica ne računa se u kadar.
  function letiNa(skup,najvise=16){
    if(!skup.length)return;
    const v=[0,1,2].map(i=>skup.reduce((n,m)=>n+m.v[i],0)),n=Math.hypot(...v)||1,sr=v.map(x=>x/n);
    const lat=Math.asin(sr[2])/Z,lon=Math.atan2(sr[1],sr[0])/Z;
    const kut=Math.max(...skup.map(m=>Math.acos(steg(m.v.reduce((q,x,i)=>q+x*sr[i],0),-1,1))+m.km/6371));
    leti(lon,steg(lat,-70,75),steg(.62/Math.max(Math.sin(Math.min(kut,1.5)),.001),.95,najvise));
  }
  K.letiNa=letiNa;K.leti=leti;K.nacrtaj=nacrtaj;K.boje=()=>{B=boje();nacrtaj()};
  function klik(m){
    if(m.skup?.length&&K.z<najveci*.9){
      const s=[m,...m.skup],r=Math.max(...s.map(o=>Math.hypot(o.x-m.x-(o.pomak-m.pomak),o.y-m.y)));
      if(r>2){leti(s.reduce((n,o)=>n+o.lon,0)/s.length,s.reduce((n,o)=>n+o.lat,0)/s.length,steg(K.z*steg(90/r,1.8,6),1,najveci));return}
    }
    const f=new URLSearchParams(sada.filtri);
    if(f.get('mjesto')===m.naziv&&m.cvorovi.length>1)f.delete('mjesto');else f.set('mjesto',m.naziv);
    const d=m.cvorovi.filter(propusta(f));
    idi('karta',d.length===1?d[0].id:'',f);
  }
  // Povlačenje, kotačić, dva prsta i tipkovnica.
  const prsti=new Map();let hvat=null;
  okvir.addEventListener('pointerdown',e=>{
    if(e.button||e.target.closest('.nadzor,.obilazak'))return;
    prsti.set(e.pointerId,[e.clientX,e.clientY]);prekini();hvat={pomak:0};
  });
  addEventListener('pointermove',e=>{
    const p=prsti.get(e.pointerId);if(!p)return;
    const n=[e.clientX,e.clientY];
    if(prsti.size===2){
      const o=[...prsti].find(([k])=>k!==e.pointerId)[1],r=okvir.getBoundingClientRect(),prije=Math.hypot(p[0]-o[0],p[1]-o[1]);
      prsti.set(e.pointerId,n);hvat.pomak=99;
      povecaj(Math.hypot(n[0]-o[0],n[1]-o[1])/Math.max(prije,5),(n[0]+o[0])/2-r.left,(n[1]+o[1])/2-r.top);return;
    }
    const dx=n[0]-p[0],dy=n[1]-p[1];hvat.pomak+=Math.abs(dx)+Math.abs(dy);
    if(hvat.pomak<5)return;
    if(!okvir.hasPointerCapture(e.pointerId))okvir.setPointerCapture(e.pointerId);
    okvir.classList.add('hvata');prsti.set(e.pointerId,n);
    K.lon-=dx/R/Z/Math.max(.25,Math.cos(K.lat*Z));K.lat=steg(K.lat+dy/R/Z,-85,85);nacrtaj();
  });
  for(const t of ['pointerup','pointercancel'])addEventListener(t,e=>{if(prsti.delete(e.pointerId)&&!prsti.size)okvir.classList.remove('hvata')});
  okvir.addEventListener('wheel',e=>{
    e.preventDefault();const r=okvir.getBoundingClientRect();
    povecaj(Math.exp(-steg(e.deltaY*(e.deltaMode?16:1),-160,160)*.0022),e.clientX-r.left,e.clientY-r.top);
  },{passive:false});
  platno.addEventListener('keydown',e=>{
    const p=12/K.z,t={ArrowLeft:[-p,0],ArrowRight:[p,0],ArrowUp:[0,p],ArrowDown:[0,-p]}[e.key];
    if(t){prekini();K.lon+=t[0];K.lat=steg(K.lat+t[1],-85,85);nacrtaj()}
    else if(e.key==='+'||e.key==='=')povecaj(1.5);else if(e.key==='-')povecaj(1/1.5);else return;
    e.preventDefault();
  });
  $('blize').onclick=()=>povecaj(1.6);$('dalje').onclick=()=>povecaj(1/1.6);
  for(const p of X.podrucja)$('podrucja').append(new Option(p.naziv,p.naziv));
  $('podrucja').onchange=e=>{const p=X.podrucja.find(o=>o.naziv===e.target.value);if(p)leti(p.lon,p.lat,p.z);e.target.value=''};
  new ResizeObserver(()=>{
    W=okvir.clientWidth;H=okvir.clientHeight;const d=Math.min(devicePixelRatio||1,2);
    platno.width=W*d;platno.height=H*d;nacrtaj();
  }).observe(okvir);
  document.fonts.ready.then(()=>{for(const m of mjesta)m.sir=0;nacrtaj()});

  // Vremenska traka: tri reda oznaka i klizač s dvije ručice.
  const t=$('traka');
  const crtica=(y,r,v)=>s('rect',{x:uTraku(y)-1,y:r*11+2,width:2,height:8,class:v});
  t.append(...cvorovi.filter(d=>d.kind==='geo').map(d=>crtica(d.year,0,'pojava')),...radnje.map(r=>crtica(r.lo,1,'radnja')),...cvorovi.filter(d=>d.kind!=='geo').map(d=>crtica(d.year,2,'zapis')));
  $('traka-godine').append(...[PRVA,RUB,-2000,1,ZADNJA].map(y=>h('span',{style:'left:'+uTraku(y)/10+'%'},y<0?'−'+god(-y):String(y))));
  const klizi=()=>{K.od=Math.min(+$('od').value,+$('do').value);K.do=Math.max(+$('od').value,+$('do').value);primijeni()};
  $('od').oninput=$('do').oninput=()=>{stani();klizi()};
  const stani=()=>{cancelAnimationFrame(K.igra);K.igra=0;$('pusti').textContent='Pusti vrijeme'};
  $('pusti').onclick=()=>{
    if(K.igra){stani();return}
    // Uže razdoblje klizi kao prozor. Cijelo razdoblje puni se od najstarijega prema danas.
    const sirina=sveVrijeme()||K.do-K.od>900?null:Math.max(20,K.do-K.od);
    $('pusti').textContent='Zaustavi';if(sirina===null)$('od').value=0;
    const t0=performance.now(),traje=mirno()?1:14000;let zadnje=-99;
    const k=x=>{
      const p=Math.min(1,(x-t0)/traje);
      if(x-zadnje>70||p===1){zadnje=x;if(sirina===null)$('do').value=p*1000;else{$('od').value=p*(1000-sirina);$('do').value=p*(1000-sirina)+sirina}klizi()}
      if(p<1)K.igra=requestAnimationFrame(k);else stani();
    };
    K.igra=requestAnimationFrame(k);
  };
  $('cijelo').onclick=()=>{stani();$('od').value=0;$('do').value=1000;klizi()};
  K.stani=stani;

  $('k-trazi').oninput=e=>{K.upit=ravno(e.target.value.trim());primijeni()};
  $('k-motiv').append(...motivi.map(m=>new Option(m.title,m.i)));
  $('k-kultura').append(...X.stupci.map((c,i)=>new Option(c.naziv,i)));
  const filtar=(k,v)=>{const f=new URLSearchParams(sada.filtri);if(v==='')f.delete(k);else f.set(k,v);idi('karta','',f)};
  $('k-motiv').onchange=e=>filtar('motiv',e.target.value);$('k-kultura').onchange=e=>filtar('kultura',e.target.value);
  for(const b of document.querySelectorAll('[data-popis]'))b.onclick=()=>{K.kartica=b.dataset.popis;popis()};
  $('polazista').append(...X.polazista.map(p=>h('a',{href:'#'+p.put,class:'plocica'},p.naslov)));
},
pokazi(odabir,f,novi){
  if(novi)$('okvir-karte').hidden=false;
  const d=po.get(odabir)||null;K.d=d;K.f=f;
  $('k-motiv').value=f.get('motiv')??'';$('k-kultura').value=f.get('kultura')??'';
  primijeni();
  // Kamera se pomiče samo kad se promijeni ono što gledamo.
  const kljuc=location.hash;
  if(kljuc!==K.kljuc){
    K.kljuc=kljuc;
    const m=f.get('mjesto')&&mjesta.filter(x=>x.naziv===f.get('mjesto'));
    if(m?.length)K.letiNa(m,14);
    else if(d&&d.mjesta.length)K.letiNa(f.get('motiv')||f.get('osoba')?[glavno(d)]:d.mjesta,f.get('motiv')||f.get('osoba')?5:12);
    else if([...f.keys()].length)K.letiNa(mjesta.filter(x=>x.istaknuto),9);
  }
}};
// Motiv, osoba, kultura i mjesto dolaze iz adrese. Tekst i vrijeme mijenjaju se bez nove adrese.
const propusta=(f,bez)=>d=>(bez==='motiv'||!f.get('motiv')||d.motivi.has(+f.get('motiv')))
  &&(bez==='osoba'||!f.get('osoba')||d.ljudi.some(l=>l.ime===f.get('osoba')))
  &&(!f.get('kultura')||d.stupac===+f.get('kultura'))
  &&(bez==='mjesto'||!f.get('mjesto')||d.mjesta.some(m=>m.naziv===f.get('mjesto')))
  &&(!K.upit||d.trazi.includes(K.upit))&&vrijemeCvora(d);
function primijeni(){
  const f=K.f,sve=cvorovi.filter(propusta(f)),skup=new Set(sve),imaFiltar=[...f.keys()].length>0;
  K.skup=sve;K.istaknuto=imaFiltar||!!K.d;
  const susjedi=new Set(K.d?K.d.veze.filter(v=>!f.get('motiv')||v.motiv===+f.get('motiv')).map(v=>drugi(v,K.d)):[]);
  for(const m of mjesta){
    const moja=m.cvorovi.filter(d=>vrijemeMjesta(m,d)&&(!K.upit||d.trazi.includes(K.upit)));
    m.vidljivo=moja.length>0;
    m.odabrano=m.naziv===f.get('mjesto')||(!!K.d&&m.cvorovi.includes(K.d));
    m.istaknuto=moja.some(d=>(imaFiltar&&skup.has(d))||(!imaFiltar&&susjedi.has(d)));
    if(m.odabrano)m.vidljivo=true;
  }
  const motiv=f.get('motiv')?motivi[+f.get('motiv')]:null;
  const crte=motiv?motiv.veze:K.d?K.d.veze:f.get('osoba')?veze.filter(v=>skup.has(v.a)&&skup.has(v.b)):[];
  const vec=new Set();
  K.lukovi=crte.map(v=>{
    const a=glavno(v.a),b=glavno(v.b),k=a&&b&&[a.i,b.i].sort().join('-');
    if(!k||vec.has(k)||!vrijemeCvora(v.a)||!vrijemeCvora(v.b))return null;
    vec.add(k);const t=luk(a,b);return t&&{t,v};
  }).filter(Boolean);
  $('razdoblje').textContent=sveVrijeme()?'Cijelo razdoblje':(K.od<=0?'Do ':'')+(K.od<=0?godina(izTrake(K.do)):K.do>=1000?'Od '+godina(izTrake(K.od)):raspon(izTrake(K.od),izTrake(K.do)));
  $('cijelo').hidden=sveVrijeme();
  $('raspon-boja').style.cssText='left:'+K.od/10+'%;right:'+(100-K.do/10)+'%';
  obilazak(motiv,f);popis();K.nacrtaj();
}
// Obilazak vodi kroz motiv ili osobu, od najstarijega zapisa prema mlađima.
function obilazak(motiv,f){
  const o=$('obilazak'),osoba=ljudi.find(l=>l.ime===f.get('osoba'));
  if(!motiv&&!osoba){o.hidden=true;return}
  const niz=[...(motiv?motiv.cvorovi:osoba.cvorovi)].filter(d=>d.mjesta.length).sort(poVremenu),i=niz.indexOf(K.d);
  const korak=n=>{const d=niz[(i+n+niz.length)%niz.length];idi('karta',i<0?niz[n>0?0:niz.length-1].id:d.id,f)};
  o.hidden=false;
  o.replaceChildren(
    h('div',{},h('strong',{},motiv?motiv.title:osoba.ime),h('span',{class:'blok'},i<0?broj(niz.length,['postaja','postaje','postaja'])+', od najstarije prema najmlađoj':(i+1)+' od '+niz.length+' · '+niz[i].label+' · '+niz[i].when)),
    niz.length>1&&h('button',{type:'button','aria-label':'Prethodna postaja',onclick:()=>korak(-1)},'‹'),
    h('button',{type:'button','aria-label':'Sljedeća postaja',onclick:()=>korak(1)},i<0?'Kreni':'›'),
    h('button',{type:'button','aria-label':'Ukloni filtar',onclick:()=>{const g=new URLSearchParams(f);g.delete('motiv');g.delete('osoba');idi('karta','',g)}},'×'));
}
function popis(){
  const f=K.f,p=$('popis'),skup=new Set(K.skup);
  for(const b of document.querySelectorAll('[data-popis]'))b.setAttribute('aria-pressed',b.dataset.popis===K.kartica);
  const bezOsobe=new Set(cvorovi.filter(propusta(f,'osoba'))),bezMjesta=new Set(cvorovi.filter(propusta(f,'mjesto')));
  const osobe=ljudi.filter(l=>l.cvorovi.some(d=>bezOsobe.has(d))),lokacije=mjesta.filter(m=>m.cvorovi.some(d=>bezMjesta.has(d)&&vrijemeMjesta(m,d)));
  $('n-dogadaji').textContent=K.skup.length;$('n-ljudi').textContent=osobe.length;$('n-mjesta').textContent=lokacije.length;
  const cisti=(k,v)=>{const g=new URLSearchParams(f);if(g.get(k)===v)g.delete(k);else g.set(k,v);return g};
  const redovi={
    dogadaji:()=>[...skup].sort(poVremenu).map(d=>h('li',{},h('a',{href:adresa('karta',d.id,f),'aria-current':d===K.d?'true':null},znakCvora(d),h('span',{},d.label,h('small',{},d.when+(d.mjesta.length?' · '+(d.mjesta.find(m=>m.uloga==='zapis')||glavno(d)).naziv:' · bez mjesta')))))),
    ljudi:()=>['lik','božanstvo','vladar','autor'].flatMap(v=>{
      const o=osobe.filter(l=>l.vrsta===v);
      return o.length?[h('li',{class:'medu'},{lik:'Likovi',božanstvo:'Božanstva i bića',vladar:'Vladari',autor:'Autori i svjedoci'}[v]),...o.map(l=>h('li',{},h('a',{href:adresa('karta','',cisti('osoba',l.ime)),'aria-current':f.get('osoba')===l.ime?'true':null},h('span',{},l.ime,h('small',{},l.opis)))))]:[];
    }),
    mjesta:()=>lokacije.sort((a,b)=>a.naziv.localeCompare(b.naziv,'hr')).map(m=>h('li',{},h('a',{href:adresa('karta','',cisti('mjesto',m.naziv)),'aria-current':f.get('mjesto')===m.naziv?'true':null},znak(m.uloga,m.km>0),h('span',{},m.naziv,h('small',{},m.cvorovi.map(d=>d.label).join(', '))))))
  }[K.kartica]();
  p.replaceChildren(...(redovi.length?redovi:[h('li',{class:'prazno'},'Ništa ne odgovara filtrima. Proširi razdoblje ili ukloni filtar.')]));
  $('ocisti').hidden=![...f.keys()].length&&!K.upit&&sveVrijeme();
}
