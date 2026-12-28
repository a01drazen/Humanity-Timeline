// Okomiti presjek kroz vrijeme. Vrh je najmlađi, a svaka kultura ima svoju sondu.
const P={stupci:null,mjera:.42};
const VRH=26;
const yGod=y=>{const u=red(y),g=red(ZADNJA);return VRH+(u>=RUB?(g-u)*P.mjera:(g-RUB)*P.mjera+(RUB-u)*P.mjera/SKRATI)};
const godY=v=>{const g=red(ZADNJA),d=(v-VRH)/P.mjera;let u=d<=g-RUB?g-d:RUB-(d-(g-RUB))*SKRATI;u=Math.round(steg(u,red(PRVA),g));return u>=0?u+1:u};
const REDOSLIJED=[0,2,3,1,5,6,7,4,8,9];
prikazi.presjek={kartica:true,
postavi(){
  $('kulture').append(...X.stupci.map((c,i)=>h('button',{type:'button',class:'plocica','data-stupac':i,onclick:()=>{
    const n=P.stupci.filter(k=>k!==i);
    if(n.length===P.stupci.length)n.push(i);
    if(!n.length)return;
    P.stupci=n.slice(-P.najvise);crtajPresjek(sada.odabir);
  }},c.naziv)));
  $('mjera').oninput=e=>{const g=godY(scrollY-$('sonda').offsetTop+innerHeight/2);P.mjera=+e.target.value;crtajPresjek(sada.odabir);scrollTo(0,$('sonda').offsetTop+yGod(g)-innerHeight/2)};
  let sir=0;
  new ResizeObserver(()=>{const w=$('sonda').clientWidth;if(w&&Math.abs(w-sir)>1){sir=w;if(P.broj&&P.sam)P.stupci=null;requestAnimationFrame(()=>crtajPresjek(sada.odabir))}}).observe($('sonda'));
  addEventListener('scroll',dubina,{passive:true});
},
pokazi(odabir){
  crtajPresjek(odabir);
  const d=po.get(odabir),m=d&&P.tocke.get(d);
  if(m){const y=$('sonda').getBoundingClientRect().top+m.y;if(y<170||y>innerHeight*(innerWidth<760?.42:.85))scrollTo({top:scrollY+y-innerHeight*(innerWidth<760?.28:.4),behavior:mirno()?'auto':'smooth'})}
}};
function dubina(){
  if(sada?.prikaz!=='presjek')return;
  const v=$('zaglavlje-sondi').getBoundingClientRect().bottom-$('sonda').getBoundingClientRect().top;
  $('dubina').textContent=v<0?'Danas':(y=>(y<0?'−':'')+god(Math.abs(y)))(godY(v+10));
}
function crtajPresjek(odabir){
  const k=$('sonda'),W=k.clientWidth;if(!W)return;
  const uzak=W<640,os=uzak?42:54,pr=uzak?76:112,G=os+pr,d0=po.get(odabir)||null;
  P.najvise=Math.max(1,Math.floor((W-G)/(uzak?112:100)));
  if(!P.stupci){P.stupci=REDOSLIJED.slice(0,P.najvise);P.sam=true}else P.sam=P.stupci.length===P.najvise;
  P.stupci=P.stupci.slice(-P.najvise);P.broj=P.stupci.length;
  if(d0&&d0.kind!=='geo'&&!P.stupci.includes(d0.stupac)){if(P.stupci.length>=P.najvise)P.stupci.pop();P.stupci.push(d0.stupac)}
  const st=[...P.stupci].sort((a,b)=>a-b),sw=(W-G)/st.length;
  for(const b of document.querySelectorAll('[data-stupac]'))b.setAttribute('aria-pressed',st.includes(+b.dataset.stupac));
  $('stane').textContent=P.najvise<X.stupci.length?'Na ovu širinu '+(P.najvise<5&&P.najvise>1?'stanu ':'stane ')+broj(P.najvise,['kultura','kulture','kultura'])+'. Nova zamjenjuje onu koju si najranije uključio.':'';
  const z=$('zaglavlje-sondi');
  z.style.gridTemplateColumns=os+'px '+pr+'px repeat('+st.length+',minmax(0,1fr))';
  z.replaceChildren(h('b',{id:'dubina'}),h('span',{},'Priroda'),...st.map(i=>h('span',{},X.stupci[i].naziv)));
  const H=yGod(PRVA)+40;k.style.height=H+'px';
  const svg=s('svg',{width:W,height:H,'aria-hidden':'true'});
  const uz=(id,...o)=>s('pattern',{id:'u-'+id,width:12,height:8,patternUnits:'userSpaceOnUse'},s('rect',{width:12,height:8,class:'uz-pod'}),...o);
  svg.append(s('defs',{},
    uz('voda',s('path',{d:'M0 5q3-4 6 0t6 0',class:'uz'})),uz('led',s('path',{d:'M2 7l3-5 3 5z',class:'uz'})),
    uz('susa',s('path',{d:'M0 8L8 0M6 8l6-6',class:'uz'})),uz('vulkan',s('circle',{cx:3,cy:2,r:1.2,class:'uzt'}),s('circle',{cx:9,cy:5.5,r:1.2,class:'uzt'}))));
  st.forEach((_,i)=>svg.append(s('rect',{x:G+i*sw,y:0,width:sw,height:H,class:'sonda'+(i%2?' neparna':'')})));
  // Os s oznakama na okruglim godinama.
  for(let y=2000;y>=-14000;y-=y>-4000?500:2000){
    const g=y||1,yy=yGod(g);
    svg.append(s('line',{x1:os,x2:W,y1:yy,y2:yy,class:'crta'+(y===0?' jaka':'')}),s('text',{x:os-6,y:yy+4,'text-anchor':'end',class:'os'},(g<0?'−':'')+god(Math.abs(g))));
  }
  const yr=yGod(RUB);
  svg.append(s('path',{d:'M'+(os-14)+' '+(yr+9)+'l8 -5m-8 10l8 -5',class:'prekid'}));
  const tocke=P.tocke=new Map(),natpisi=[];
  const gumb=(d,klasa,...sadrzaj)=>{const b=h('a',{href:adresa('presjek',d.id),class:'natpis '+klasa},...sadrzaj);natpisi.push(b);return b};
  const vezani=d0&&new Set([d0,...d0.veze.map(v=>drugi(v,d0))]);
  const blijed=d=>vezani&&!vezani.has(d)?' blijed':d===d0?' odabran':'';
  // Priroda: kratke pojave idu kroz sve sonde, dugi procesi ostaju u svojem stupcu.
  const priroda=[],dugi=cvorovi.filter(d=>d.kind==='geo'&&d.raspon[1]-d.raspon[0]>900).sort(poVremenu);
  for(const d of cvorovi.filter(d=>d.kind==='geo')){
    const a=yGod(d.raspon[1]),b=yGod(d.raspon[0]),v=Math.max(7,b-a),y=(a+b)/2-v/2,i=dugi.indexOf(d);
    const oz=i>=0?{x:os+i*11,width:9}:{x:os,width:W-os};
    svg.append(s('rect',{...oz,y,height:v,fill:'url(#u-'+X.pojave[d.id]+')',class:'sloj'+(i>=0?' dug':'')+blijed(d)}));
    if(i<0)svg.append(s('rect',{x:os,width:5,y,height:v,class:'sloj-znak'+blijed(d)}));
    const yy=i>=0?a+14:y+v/2;
    tocke.set(d,{x:os+(i>=0?i*11+4:3),y:yy});
    priroda.push({d:yy,e:gumb(d,'priroda'+blijed(d),A.kronologija.flagNames[d.id]||d.label),x:os+(i>=0?dugi.length*11+2:9),w:pr-(i>=0?dugi.length*11+2:9)-2});
  }
  const skupovi=[priroda];
  st.forEach((c,ci)=>{
    const x0=G+ci*sw,clanovi=cvorovi.filter(d=>d.kind!=='geo'&&d.stupac===c).sort((a,b)=>b.year-a.year),staze=[],lab=[],nacrtane=new Set();
    for(const d of clanovi){
      const y1=yGod(d.year),r=d.radnja&&!nacrtane.has(d.radnja)?d.radnja:null;
      const y2=r?(yGod(r.lo)+yGod(r.hi))/2:y1;if(r)nacrtane.add(r);
      const a=Math.min(y1,y2)-7,b=Math.max(y1,y2)+7;
      let t=staze.findIndex(q=>q.every(([m,n])=>b<m||a>n));if(t<0){t=staze.length;staze.push([])}
      staze[t].push([a,b]);d.staza=t;d.crta=r?y2:null;
    }
    const korak=Math.min(10,sw*.4/Math.max(1,staze.length)),staza0=x0+9;
    // Natpis počinje odmah iza zadnje crte koja prolazi njegovom visinom.
    const desno=y=>staza0+Math.max(1,...staze.map((q,i)=>q.some(([m,n])=>y+24>m&&y-24<n)?i+1:0))*korak;
    for(const d of clanovi){
      const x=x0+9+d.staza*korak,y=yGod(d.year),bl=blijed(d);
      if(d.crta!==null){
        svg.append(s('line',{x1:x,x2:x,y1:y,y2:d.crta,class:'pad'+bl}),s('circle',{cx:x,cy:d.crta,r:4.4,class:'t-radnja'+(d.radnja.kind==='frame'?' prazan':'')+bl}));
        if(d.radnja.hi-d.radnja.lo>40)svg.append(s('line',{x1:x,x2:x,y1:yGod(d.radnja.hi),y2:yGod(d.radnja.lo),class:'pad-raspon'+bl}));
        lab.push({d:d.crta,e:gumb(d,'n-radnja'+bl,d.radnja.label,h('small',{},(d.radnja.lo===d.radnja.hi?'':'oko ')+godina(d.radnja.lo))),x:desno(d.crta),w:x0+sw-desno(d.crta)-3,tx:x+5,ty:d.crta});
      }
      svg.append(s('rect',{x:x-4,y:y-4,width:8,height:8,class:'t-zapis'+(d.primjerak?'':' prazan')+bl}));
      tocke.set(d,{x,y});
      lab.push({d:y,e:gumb(d,'n-zapis'+bl,sw<125?d.kratko:d.label),x:desno(y),w:x0+sw-desno(y)-3,tx:x+4,ty:y});
    }
    skupovi.push(lab);
  });
  k.replaceChildren(svg,...natpisi);
  for(const n of skupovi.flat())n.e.style.cssText='left:'+n.x+'px;width:'+n.w+'px';
  for(const n of skupovi.flat())n.v=n.e.offsetHeight;
  for(const lab of skupovi){
    razmakni(lab,2,H-4,1);
    for(const n of lab){
      n.e.style.top=n.y+'px';
      if(n.tx!==undefined)svg.append(s('path',{d:'M'+n.tx+' '+n.ty+'L'+(n.x-1)+' '+(n.y+Math.min(9,n.v/2)),class:'vodilica'}));
    }
  }
  if(d0){
    const a=tocke.get(d0),vec=new Set();
    for(const v of d0.veze){
      const o=drugi(v,d0),b=tocke.get(o);if(!a||!b||vec.has(o))continue;vec.add(o);
      const mx=(a.x+b.x)/2+(Math.abs(a.x-b.x)<30?46:0);
      svg.append(s('path',{d:'M'+a.x+' '+a.y+'C'+mx+' '+a.y+' '+mx+' '+b.y+' '+b.x+' '+b.y,class:'spoj '+razred(v)}));
    }
    if(a)svg.append(s('circle',{cx:a.x,cy:a.y,r:10,class:'prsten'}));
  }
  dubina();
  $('kartica').classList.toggle('slijeva',!!d0&&innerWidth>=960&&(tocke.get(d0)?.x||0)>W*.5);
}
