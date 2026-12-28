const rivers=JSON.parse($('rivers').textContent);
const land=JSON.parse($('land').textContent);
const colors={radnja:'#fc9767',nalaz:'#ffdb81',pojava:'#62dbc8',podrucje:'#e3ecff'};
const roleNames=pins=>uniq(pins.map(x=>role[x.type])).join(' · ');
function placeLink(p,pins){
 return `<a class="row" href="#karta?mjesto=${p.id}">${icon('pin')}<span><strong>${p.name}</strong><small>${roleNames(pins)}</small></span>${icon('go',16)}</a>`;
}
function mapView(){
 return heading('Karta predaja','Interaktivni globus',`<select aria-label="Približi regiju" id="region">${choices([['','Približi regiju'],...cfg.podrucja.slice(1).map((v,i)=>[i+1,v.naziv])],'')}</select><button class="btn" id="reset">${icon('globe')} Cijeli svijet</button>`)+
 `<div class="filters mapfilters">${select('tema','Tema',themeOptions())}${select('ime','Osobe i likovi',nameOptions())}
 ${select('sloj','Lokacija',[['','Sve lokacije'],...Object.entries(role)])}${dateFilters()}${clearFilters()}</div>
 <div id="context"></div><div class="mapbox">
 <div class="world">
 <div id="stage"><canvas id="earth" tabindex="0" aria-label="Globus. Povuci za okretanje ili koristi strelice. Za povećanje i smanjenje pritisni plus ili minus. Mjesta su dostupna i na popisu."></canvas>
 <div class="zoom"><button id="plus" aria-label="Približi">${icon('plus')}</button><button id="minus" aria-label="Udalji">${icon('minus')}</button></div>
 <div class="legend">${Object.keys(role).map(k=>`<span><i style="background:${colors[k]}"></i>${role[k]}</span>`).join('')}</div></div>
 <div class="scrub"><div class="line"><button id="prev" aria-label="Prethodna godina">${icon('left',17)}</button><button id="play" aria-label="Pokreni slijed">▶</button><button id="next" aria-label="Sljedeća godina">${icon('arrow',17)}</button>
 <output id="dateLabel"></output><button id="allTimes">Sve godine</button></div>
 <input id="step" type="range" aria-label="Kretanje po vremenskim oznakama" min="0" value="0"></div>
 </div>
 <div class="side" id="side" aria-live="polite"></div></div>
 <div id="unplaced"></div><p class="muted">Povuci globus za okretanje. Broj u krugu grupira obližnje oznake. Klizač prati odabrane godine zapisa ili radnje i prirodnih pojava, s jednakim korakom između oznaka. Za raspon koristi njegov početak u odabranom razdoblju.</p>
 <p class="muted">Položaji su približni. Širi kontekst označava područje tradicije ili istraživanja. Današnje obale i veće rijeke prema <a href="https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/">Natural Earth</a>. <a href="#o-atlasu">O izvorima</a></p>`;
}
function startMap(){
 const canvas=$('earth'),ctx=canvas.getContext('2d'),side=$('side');
 const projection=d3.geoOrthographic().precision(.45), path=d3.geoPath(projection,ctx);
 const sphere={type:'Sphere'},grid=d3.geoGraticule().step([15,15])();
 let lon=38,lat=28,zoom=1,w,h,r,selection=param('mjesto'),items=[],all=[],years=[],visible=[],targets=[],frame,clock;
 const clamp=(x,min,max)=>Math.min(max,Math.max(min,x));
 const zoomBy=z=>{zoom=clamp(zoom*z,1,72);queue()};
 const center=(p,z)=>{lon=p.lon;lat=p.lat;zoom=z;queue()};
 function queue(){if(!frame)frame=requestAnimationFrame(draw)}
 function shape(geo,fill,stroke,width=1){
  ctx.beginPath();path(geo);
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
 }
 function routes(){
  if(!param('tema'))return;
  ctx.save();
  ctx.setLineDash([5,4]);
  for(const edge of edges.filter(e=>e.i===+param('tema'))){
   const coords=[edge.a,edge.b].map(id=>{
    const p=visible.find(o=>o.pins.some(x=>x.d.id===id));
    return p&&[p.lon,p.lat];
   });
   if(coords.every(Boolean))shape({type:'LineString',coordinates:coords},null,'#803820',2);
  }
  ctx.restore();
 }
 function follow(d){
  const near=edges.filter(e=>e.a===d.id||e.b===d.id);
  if(!near.length)return '';
  return `<details class="follow"><summary>Slijedi veze na karti</summary>
    ${near.map(e=>{
     const other=byId[e.a===d.id?e.b:e.a];
     const place=locations(other.id)[0];
     const target=place?'karta?id='+other.id:'zapis/'+other.id;
     return `<p><small>${topics[e.i].title}</small><a href="#${target}" class="link">${other.label} ${icon('arrow',15)}</a>
        <small>${place?place.name+' · ':''}${other.when}</small>${e.note?.opis||''}</p>`;
    }).join('')}</details>`;
 }
 function draw(){
  frame=null;
  const ratio=Math.min(window.devicePixelRatio||1,2);
  w=canvas.clientWidth;h=canvas.clientHeight;
  if(!w||!h)return;
  if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
  }
  ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);
  const cy=(h-(w<560?48:27))/2;
  r=Math.min(w*.45,cy-14)*zoom;
  projection.translate([w/2,cy]).rotate([-lon,-lat]).scale(r).clipExtent([[0,0],[w,h]]);
  const water=ctx.createRadialGradient(w*.42,h*.3,0,w/2,cy,r);
  water.addColorStop(0,'#215465');water.addColorStop(.87,'#113a48');water.addColorStop(1,'#09232d');
  shape(sphere,water,'#c8ac74',1.1);
  shape(land,'#b7ae8a','#e6cea0',.55);
  shape(rivers,null,zoom>2?'#337181ac':'#29627073',zoom>3?1.4:.7);
  shape(grid,null,'#acc7c951',.65);
  routes();
  const shade=ctx.createRadialGradient(w/2,cy,r*.52,w/2,cy,r);
  shade.addColorStop(0,'#061e2400');shade.addColorStop(1,'#03161d87');
  shape(sphere,shade,'#efd19699',.75);
  targets=[];
  const boxes=[];
  for(const p of [...visible].sort((a,b)=>Number(b.id===selection)-Number(a.id===selection))){
   const pt=[p.lon,p.lat];
   if(d3.geoDistance(pt,[lon,lat])>Math.PI/2)continue;
   const [x,y]=projection(pt);
   if(x<0||y<0||x>w||y>h)continue;
   const near=targets.find(t=>Math.hypot(t.x-x,t.y-y)<(w<550?26:23));
   if(near)near.group.push(p);else targets.push({x,y,p,group:[p]});
  }
  for(const t of targets){
   const {x,y,p,group}=t,active=p.id===selection,n=group.length;
   const color=colors[p.pins[0].type];
   const rad=n>1?12:active?9:6;
   ctx.beginPath();ctx.arc(x,y,rad,0,Math.PI*2);
   ctx.fillStyle=n>1?'#12313b':color;ctx.fill();
   ctx.strokeStyle=n>1?'#ffe2a7':'#0a2731';ctx.lineWidth=2;ctx.stroke();
   if(active){ctx.beginPath();ctx.arc(x,y,rad+4,0,Math.PI*2);ctx.strokeStyle='#fff3bd';ctx.stroke()}
   if(n>1){ctx.fillStyle='white';ctx.font='bold 12px Arial';ctx.textAlign='center';ctx.fillText(n,x,y+4)}
   boxes.push([x-rad-2,y-rad-2,2*rad+4,2*rad+4]);
  }
  ctx.font='bold 12px Arial';ctx.textAlign='left';
  for(const t of targets){
   const {x,y,p,group}=t;
   if(group.length>1&&selection!==p.id)continue;
   const width=ctx.measureText(p.name).width+14;
   for(const [a,b] of [[x+18,y-11],[x-18-width,y-11],[x-width/2,y-39],[x-width/2,y+17]]){
    if(a<2||a+width>w-3||b<4||b>h-(w<560?78:61)||boxes.some(([l,u,bw,bh])=>a<l+bw&&a+width>l&&b<u+bh&&b+22>u))continue;
    ctx.fillStyle='#061e2be3';ctx.fillRect(a,b,width,22);
    ctx.fillStyle='#fff5db';ctx.fillText(p.name,a+7,b+15);
    t.box=[a,b,width,22];boxes.push(t.box);break;
   }
  }
 }
 function showList(group=visible){
  const p=visible.find(o=>o.id===selection);
  const back=`<button class="link" id="backPlaces">${icon('left',16)} Sva mjesta</button>`;
  if(!p){
   side.innerHTML=(group!==visible?back:'')+`<h3>${group===visible?'Mjesta':'U blizini'} (${group.length})</h3>`+
    (group.map(o=>`<button class="row" data-place="${o.id}"><span class="dot" style="background:${colors[o.pins[0].type]};border:1px solid #84724d"></span><span><strong>${o.name}</strong><small>${roleNames(o.pins)}</small></span>${icon('arrow',16)}</button>`).join('')||empty);
  }else{
   side.innerHTML=back+`<h3>${p.name}</h3>`+
    p.pins.map(({type,d})=>{
     const s=stories.get(d.id);
     return `<div class="entry"><small>${role[type]}</small><h4><a href="#zapis/${d.id}">${d.label} ${icon('go',15)}</a></h4>
     <small>${label[d.kind]} · ${d.when}</small>${s?`<small>Radnja · ${s.when}</small>`:''}
     <p>${d.description}</p>${peopleLinks(d)}
     <div class="actions"><a class="link" href="#zapis/${d.id}">Izvor ${icon('go',14)}</a><a class="link" href="#mreza/${d.id}">Veze ${icon('net',15)}</a></div>
     ${locations(d.id).filter(o=>o.id!==p.id).map(o=>`<a class="link" href="#karta?mjesto=${o.id}&id=${d.id}">${icon('pin',14)} ${o.name}</a>`).join('')}${follow(d)}</div>`;
    }).join('')+(p.url?`<a class="link" href="${p.url}" target="_blank" rel="noopener">Vanjski izvor ${icon('go',15)}</a>`:'');
  }
  side.scrollTop=0;
 }
 function selectPlace(p){
  stop();selection=p?.id||'';setParam('mjesto',selection);
  if(p)center(p,Math.max(zoom,4));
  showList();queue();
  if(p&&matchMedia('(max-width:800px)').matches)$('stage').scrollIntoView({block:'start'});
 }
 side.onclick=e=>{
  const el=e.target.closest('[data-place]');
  if(el)selectPlace(visible.find(p=>p.id===el.dataset.place));
  if(e.target.closest('#backPlaces')){selectPlace(null);fit()}
 };
 function fit(){
  if(visible.length===1){center(visible[0],4);return}
  if(visible.length&&visible.length<12){
   const coords=visible.map(p=>[p.lon,p.lat]);
   const [x,y]=d3.geoCentroid({type:'MultiPoint',coordinates:coords});
   const max=Math.max(...coords.map(c=>d3.geoDistance(c,[x,y])));
   center({lon:x,lat:y},clamp(.72/Math.max(.01,max),1,12));
  }else center({lon:38,lat:28},1);
 }
 const stamp=d=>Math.max(extent(d)[0],Number(param('doba','-20000,2100').split(',')[0]));
 function updateStep(auto=false){
  const step=+$('step').value,date=years[step-1];
  $('dateLabel').textContent=step?iso(date):'Broj oznaka · '+years.length;
  $('allTimes').hidden=!step;
  $('step').setAttribute('aria-valuetext',$('dateLabel').textContent);
  $('prev').disabled=!step;
  $('next').disabled=step>=years.length;
  visible=step?all.map(o=>({...o,pins:o.pins.filter(x=>stamp(x.d)===date)})).filter(o=>o.pins.length):all;
  if(auto){
   selection=step&&visible.length===1?visible[0].id:'';
   setParam('mjesto',selection);setParam('godina',date||'');
  }
  const selected=visible.find(o=>o.id===selection);
  if(selected&&(!auto||visible.length===1))center(selected,4);
  else fit();
  showList();queue();
 }
 function stop(){clearInterval(clock);clock=null;$('play').textContent='▶';$('play').setAttribute('aria-label','Pokreni slijed')}
 function update(k){
  stop();
  if(k==='tema'||k==='ime')setParam('id','');
  if(k){selection='';setParam('mjesto','');setParam('godina','')}
  const id=param('id');
  items=filtered().filter(inPeriod);
  all=places.map(p=>({...p,pins:p.pins.filter(x=>items.includes(x.d)&&(!param('sloj')||x.type===param('sloj')))})).filter(p=>p.pins.length);
  if(id)all.sort((a,b)=>Number(b.pins[0].type==='nalaz')-Number(a.pins[0].type==='nalaz'));
  if(!k&&!selection&&id&&all.length)selection=all[0].id;
  const extra=[byId[id]?.label,groups[param('grupa')],param('pojam'),label[param('vrsta')],param('datum')].filter(Boolean);
  $('context').innerHTML=extra.length?`<p>Odabir · ${escapeText(extra.join(' · '))}</p>`:'';
  const unplaced=items.filter(d=>!locations(d.id).length);
  $('unplaced').innerHTML=unplaced.length?`<details><summary>Bez određene lokacije (${unplaced.length})</summary>${unplaced.map(d=>nodeRow(d)).join('')}</details>`:'';
  if(param('tema')&&topics[param('tema')])$('context').innerHTML+=`<p class="muted">Isprekidane crte povezuju primjere u temi <a href="#tema/${+param('tema')}">${topics[param('tema')].title}</a>. Za svaki je primjer odabrana po jedna lokacija. Smjer prijenosa predaje nije utvrđen.</p>`;
  years=uniq(all.flatMap(o=>o.pins.map(x=>stamp(x.d)))).sort((a,b)=>a-b);
  $('step').max=years.length;
  $('step').disabled=$('play').disabled=!years.length;
  $('step').value=years.indexOf(+param('godina'))+1;
  updateStep();
 }
 function stepBy(delta){
  $('step').value=clamp(+$('step').value+delta,0,years.length);
  updateStep(true);
  if(+$('step').value>=years.length)stop();
 }
 $('step').oninput=()=>{stop();updateStep(true)};
 $('allTimes').onclick=()=>{stop();$('step').value=0;updateStep(true)};
 $('prev').onclick=()=>{stop();stepBy(-1)};
 $('next').onclick=()=>{stop();stepBy(1)};
 $('play').onclick=()=>{
  if(clock){stop();return}
  if(+$('step').value>=years.length)$('step').value=0;
  $('play').textContent='Ⅱ';$('play').setAttribute('aria-label','Zaustavi slijed');
  clock=setInterval(()=>stepBy(1),3300);stepBy(1);
 };
 $('region').onchange=()=>{
  const p=cfg.podrucja[+$('region').value];
  selectPlace(null);center(p,p.z);$('region').value='';
 };
 $('reset').onclick=()=>{selectPlace(null);center({lon:38,lat:28},1)};
 $('plus').onclick=()=>zoomBy(1.65);
 $('minus').onclick=()=>zoomBy(1/1.65);
 canvas.onwheel=e=>{e.preventDefault();zoomBy(Math.exp(clamp(-e.deltaY,-120,120)*.003))};
 const pointers=new Map();
 let moved=false,start;
 const distance=()=>{const [a,b]=[...pointers.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
 const hit=e=>{
  const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
  return targets.find(t=>Math.hypot(x-t.x,y-t.y)<15||t.box&&x>t.box[0]&&x<t.box[0]+t.box[2]&&y>t.box[1]&&y<t.box[1]+22);
 };
 canvas.onpointerdown=e=>{
  stop();canvas.setPointerCapture(e.pointerId);start={x:e.clientX,y:e.clientY};
  pointers.set(e.pointerId,start);moved=pointers.size>1;
 };
 canvas.onpointermove=e=>{
  const old=pointers.get(e.pointerId);
  if(!old){canvas.style.cursor=hit(e)?'pointer':'grab';return}
  const dist=pointers.size===2?distance():0;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(dist){zoomBy(distance()/dist);return}
  if(Math.hypot(e.clientX-start.x,e.clientY-start.y)>4)moved=true;
  if(moved){
   lon-=(e.clientX-old.x)*62/r;
   lat=clamp(lat+(e.clientY-old.y)*62/r,-89,89);
   queue();
  }
 };
 canvas.onpointercancel=e=>pointers.delete(e.pointerId);
 canvas.onpointerup=e=>{
  pointers.delete(e.pointerId);
  if(moved)return;
  const t=hit(e);
  if(!t)return;
  if(t.group.length===1)selectPlace(t.p);
  else{selection='';setParam('mjesto','');center(t.p,Math.min(zoom*3.3,72));showList(t.group)}
 };
 canvas.onkeydown=e=>{
  if(e.key==='+'||e.key==='=')zoomBy(1.5);
  else if(e.key==='-')zoomBy(1/1.5);
  else if(e.key.startsWith('Arrow')){
   lon+=(e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0)*12/zoom;
   lat=clamp(lat+(e.key==='ArrowDown'?-1:e.key==='ArrowUp'?1:0)*12/zoom,-89,89);
   queue();
  }else return;
  e.preventDefault();
 };
 const observer=new ResizeObserver(queue);observer.observe(canvas);
 cleanup=()=>{clearInterval(clock);cancelAnimationFrame(frame);observer.disconnect()};
 bindFilters(update);
}
