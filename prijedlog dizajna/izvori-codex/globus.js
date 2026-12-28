// Reljef u ortografskoj projekciji. Obale i tokovi rijeka prate isti zakret.
const globeArt=new Image();
globeArt.src=getComputedStyle(document.documentElement).getPropertyValue('--zemlja').trim().slice(5,-2);
let relief;
function makeRelief(){
 if(relief||!globeArt.naturalWidth)return;
 const c=document.createElement('canvas');c.width=globeArt.naturalWidth;c.height=globeArt.naturalHeight;
 const ctx=c.getContext('2d');ctx.drawImage(globeArt,0,0);
 relief=new Uint32Array(ctx.getImageData(0,0,c.width,c.height).data.buffer);
}
function raster(ctx,w,h,cx,cy,r,lon,lat,fast){
 if(!relief)return;
 const k=fast?.42:Math.min(1.6,window.devicePixelRatio||1);
 const tmp=document.createElement('canvas');
 tmp.width=Math.ceil(w*k);tmp.height=Math.ceil(h*k);
 const c=tmp.getContext('2d'),pixels=c.createImageData(tmp.width,tmp.height),out=new Uint32Array(pixels.data.buffer);
 const rad=Math.PI/180,s=Math.sin(rad*lat),co=Math.cos(rad*lat),tw=globeArt.naturalWidth,th=globeArt.naturalHeight;
 for(let j=0;j<tmp.height;j++){
  const y=(cy-j/k)/r,u=1-y*y;
  if(u<0)continue;
  const half=Math.sqrt(u)*r;
  let end=Math.min(tmp.width,(cx+half)*k);
  for(let i=Math.max(0,Math.ceil((cx-half)*k));i<end;i++){
   const x=(i/k-cx)/r,z=Math.sqrt(Math.max(0,u-x*x));
   const b=(.5-Math.asin(Math.min(1,Math.max(-1,y*co+z*s)))/Math.PI)*th;
   const a=(lon/360+1.5+Math.atan2(x,z*co-y*s)/(Math.PI*2))%1*tw;
   const p=relief[Math.min(th-1,b|0)*tw+(a|0)];
   const l=(p&255)*.37+((p>>8)&255)*.55+((p>>16)&255)*.08;
   const desert=(p&255)-((p>>16)&255),v=Math.max(0,l-80);
   const red=Math.max(12,Math.min(205,v*.74+desert*.55));
   const green=Math.max(40,Math.min(186,31+v*.63+desert*.13));
   const blue=Math.max(42,Math.min(164,57+v*.4-desert*.25));
   out[j*tmp.width+i]=(255<<24)|(blue<<16)|(green<<8)|red;
  }
 }
 c.putImageData(pixels,0,0);ctx.drawImage(tmp,0,0,w,h);
}
const picture=d=>{
 const ix=db.postavke.groups.indexOf(d.section);
 return ix===1?2:ix===2?3:ix===3?4:ix===0?0:['gil','reed','atra','noa','nuh','beros','joseph','jishi','store','thera','dog','gulf','black'].includes(d.id)?1:-1;
};
function planet(root,init,home=false,theme='',place=null,restore=null){
 root.innerHTML=`<div class="sky"><canvas tabindex="0" aria-label="Globus. Okreći povlačenjem ili strelicama. Približi i udalji tipkama plus i minus."></canvas><div class="pins"></div></div>
 <div class="planetHead"><label>${ic('layers')}<select aria-label="Odaberi temu" class="motif">${opts([['','Sve teme'],...themes.map((t,i)=>[i,t.title])],theme)}</select>${ic('down',16)}</label>
 <button class="filters">${ic('filter')} Filtri</button></div>
 <div class="settings" hidden>
 <label>Mjesto ili područje<select class="location"></select></label>
 <label>Vrsta lokacije<select class="layer">${opts([['','Sve lokacije'],...Object.entries(roles)])}</select></label>
 <label>Osoba ili lik<select class="name">${opts([['','Svi'],...uniq(all.flatMap(names)).sort((a,b)=>a.localeCompare(b,'hr')).map(n=>[n,n])])}</select></label>
 <label>Vrijeme<select class="basis"><option value="">Zapisi i pojave</option><option value="act">Radnje i pojave</option></select></label>
 <button class="clear">Očisti filtre</button><button class="ok">Gotovo</button></div>
 <aside class="focus"></aside>
 <div class="mapTools"><button class="north" title="Početni položaj" aria-label="Početni položaj">N${ic('compass',27)}</button>
 <div><button class="in" aria-label="Približi">${ic('plus')}</button><button class="out" aria-label="Udalji">${ic('minus')}</button></div>
 <button class="expand" aria-label="Prikaži ili sakrij zapis" title="Prikaži ili sakrij zapis">${ic('focus')}</button></div>
 <div class="legend"><span>Radnja</span><span>Nalaz zapisa</span><span>Pojava</span><span>Područje</span></div>
 <div class="rail"><div class="transport"><button class="prev" aria-label="Prethodni zapis">${ic('back')}</button>
 <button class="play" aria-label="Pokreni vrijeme">${ic('play')}</button><button class="next" aria-label="Sljedeći zapis">${ic('next')}</button></div>
 <div class="pass"><output></output><small></small></div><div class="years"><div class="ruler"></div>
 <input type="range" title="Zapisi su poredani po vremenu. Svaki korak prikazuje jedan zapis ili pojavu." aria-label="Slijed prema vremenskim oznakama" min="0" value="0"><div class="ticksBar"></div></div>
 <button class="allTime" title="Vremenska crta" aria-label="Vremenska crta">${ic('time',22)}</button></div>`;
 const get=s=>root.querySelector(s),canvas=get('canvas'),ctx=canvas.getContext('2d'),pins=get('.pins');
 const proj=d3.geoOrthographic().precision(.4),path=d3.geoPath(proj,ctx),grid=d3.geoGraticule().step([15,15])();
 const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
 let d=restore?.node||init,lon=39,lat=28,zoom=1,w,h,r,frame=0,auto,drag=false,selected=place,seq=[],sites=[],closed=false;
 const slider=get('input'),act=()=>get('.basis').value==='act',yr=x=>act()&&x.kind!=='geo'?datesOf.get(x.id)?.lo:x.year;
 function center(p,scale){if(p){lon=p.lon;lat=p.lat}zoom=scale;queue()}
 function queue(){if(!closed&&!frame)frame=requestAnimationFrame(draw)}
 function shape(g,fill,line,l=1){
  ctx.beginPath();path(g);
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(line){ctx.strokeStyle=line;ctx.lineWidth=l;ctx.stroke()}
 }
 function draw(){
  frame=0;makeRelief();
  w=canvas.clientWidth;h=canvas.clientHeight;if(!w||!h)return;
  const compact=w<830,dp=Math.min(2,devicePixelRatio||1);
  canvas.width=Math.round(w*dp);canvas.height=Math.round(h*dp);
  ctx.scale(dp,dp);
  const cx=w*(compact?.5:home?.627:.645),cy=h*.51;
  r=Math.min(w*(compact?.433:.321),h*.456)*zoom;
  lon=(lon%360+540)%360-180;
  proj.rotate([-lon,-lat]).translate([cx,cy]).scale(r).clipExtent([[0,0],[w,h]]);
  const sphere={type:'Sphere'};
  ctx.save();
  ctx.shadowColor='#37bacd95';ctx.shadowBlur=28;shape(sphere,'#12425a','#9ce2f4',1.2);ctx.restore();
  const wave=ctx.createRadialGradient(cx-r*.32,cy-r*.24,0,cx,cy,r);
  wave.addColorStop(0,'#185574');wave.addColorStop(.74,'#0a324e');wave.addColorStop(1,'#052039');
  shape(sphere,wave);
  shape(land,'#7b917d');
  ctx.save();ctx.clip();raster(ctx,w,h,cx,cy,r,lon,lat,drag);ctx.restore();
  shape(land,null,'#bcdbce85',.6);
  shape(water,null,'#113f5f88',zoom>3?1.2:.65);
  shape(grid,null,'#c8f1ff36',.62);
  const shade=ctx.createRadialGradient(cx-r*.25,cy-r*.32,r*.13,cx,cy,r);
  shade.addColorStop(0,'#02223a00');shade.addColorStop(.62,'#02122c40');shade.addColorStop(.94,'#00162acc');shade.addColorStop(1,'#37617c80');
  shape(sphere,shade,'#81cad2ad',1.3);
  if(zoom===1)for(const [dr,c] of [[7,'#87c7de33'],[18,'#87c7de1d']]){
   ctx.beginPath();ctx.arc(cx,cy,r+dr,0,Math.PI*2);ctx.strokeStyle=c;ctx.stroke()
  }
  const arcs=theme!==''?links.filter(e=>e.k===+theme):edges(d);
  ctx.save();ctx.setLineDash([4,5]);
  for(const e of arcs){
   const pts=e.ids.map(id=>sites.find(p=>p.pins.some(a=>a.d.id===id)));
   if(!pts.every(Boolean)||pts[0]===pts[1])continue;
   const coords=pts.map(p=>[p.lon,p.lat]);
   if(coords.some(pt=>d3.geoDistance(pt,[lon,lat])>1.55))continue;
   const [[x,y],[u,v]]=coords.map(proj);
   ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((x+u)/2,(y+v)/2-Math.hypot(x-u,y-v)*.45,u,v);
   ctx.strokeStyle='#ffdf98da';ctx.lineWidth=1.3;ctx.stroke();
  }
  ctx.restore();
  if(drag){pins.replaceChildren();return}
  const visible=[],boxes=[];
  const priority=p=>p.id===selected?.id?100:p.pins.some(t=>t.d===d)?50:p.pins.length;
  for(const p of [...sites].sort((a,b)=>priority(b)-priority(a))){
   if(d3.geoDistance([lon,lat],[p.lon,p.lat])>1.54)continue;
   const [x,y]=proj([p.lon,p.lat]);
   if(x<12||x>w-12||y<15||y>h-18)continue;
   const near=visible.find(o=>Math.hypot(x-o.x,y-o.y)<(compact?19:16));
   if(near)near.group.push(p);else visible.push({x,y,p,group:[p]});
  }
  for(const {x,y} of visible)boxes.push([x-9,y-9,18,18]);
  pins.replaceChildren();
  for(const {x,y,p,group} of visible){
   const active=p.id===selected?.id,role=(p.pins.find(v=>v.d===d)||p.pins[0]).role;
   const b=document.createElement('button');b.className='pin '+role+(active?' here':'');
   b.style.left=x+'px';b.style.top=y+'px';b.setAttribute('aria-label',p.name);
   b.title=group.map(o=>o.name).join(' · ');
   b.onclick=()=>{
    stop();if(group.length>1&&zoom<30){center(p,Math.min(zoom*3.4,36))}
    if(!active)pick(p.pins[0].d,p,false);else show('place:'+p.id);
   };
   pins.append(b);
   ctx.font='600 13px Manrope';
   const size=ctx.measureText(p.name).width+20;
   for(const [a,z] of [[x+13,y-13],[x-13-size,y-13],[x-size/2,y-42],[x-size/2,y+14]]){
    if(a<3||z<5||a+size>w-4||z>h-30||(!compact&&a<w*.30)||boxes.some(([l,t,bw,bh])=>a<l+bw&&a+size>l&&z<t+bh&&z+26>t))continue;
    const text=document.createElement('span');text.textContent=p.name;text.style.left=a-x+12+'px';text.style.top=z-y+12+'px';b.append(text);boxes.push([a,z,size,26]);break;
   }
  }
 }
 function stop(){
  clearInterval(auto);auto=null;get('.play').innerHTML=ic('play');get('.play').setAttribute('aria-label','Pokreni vrijeme')
 }
 function pick(node,p=null,move=true){
  d=node;
  if(home)current=d.id;
  selected=sites.find(o=>o.id===p?.id)||sites.find(o=>o.pins.some(t=>t.d===d));
  if(move&&selected)center(selected,zoom);
  else queue();
  const siteName=selected?.name||'Bez određene lokacije';
  const note=selected?.pins.find(t=>t.d===d);
  get('.focus').innerHTML=`<div class="photo scene s${picture(d)}"><span>${kind[d.kind]}</span>${bookmark(d)}</div>
   <div class="focusContent">${tag(note?roles[note.role]:'Odabrani zapis')}
   <h2>${d.label}</h2><div class="geoInfo">${selected?btn('place:'+selected.id,siteName,ic('pin',15)+siteName,'plain'):siteName}<span title="${html(d.when)}">${ic('clock',15)} ${years(yr(d))}</span></div>
   <p>${d.description}</p>
   <div class="line">${cta('node:'+d.id,'Istraži zapis','up')+btn('net:'+d.id,'Povezani zapisi',ic('net')+edges(d).length,'outline')}</div></div>`;
  get('.location').value=selected?.id||'';
  slider.value=seq.indexOf(d);get('output').textContent=years(yr(d));
  get('.pass small').textContent=act()?'Radnja / pojava':'Zapis / pojava';
  get('.pass small').dataset.name=d.label;
  slider.setAttribute('aria-valuetext',d.label+', '+years(yr(d)));
  slider.style.setProperty('--progress',100*seq.indexOf(d)/Math.max(1,seq.length-1)+'%');
  queue();
 }
 function filter(initial=false){
  stop();theme=get('.motif').value;
  const person=get('.name').value,layer=get('.layer').value;
  const list=(theme===''?all:themeNodes[theme]).filter(x=>yr(x)&&(!person||names(x).includes(person)));
  sites=places.map(p=>({...p,pins:p.pins.filter(x=>list.includes(x.d)&&(!layer||x.role===layer))})).filter(p=>p.pins.length);
  seq=list.filter(x=>!layer||sites.some(p=>p.pins.some(v=>v.d===x))).sort((a,b)=>yr(a)-yr(b));
  get('.location').innerHTML=opts([['','Odaberi mjesto'],...sites.map(p=>[p.id,p.name])]);
  slider.max=Math.max(0,seq.length-1);
  for(const el of root.querySelectorAll('.transport button,.rail input,.allTime'))el.disabled=!seq.length;
  const count=Math.min(seq.length,w<600?4:7);
  get('.ticksBar').innerHTML=Array.from({length:count},(_,i)=>{
   const index=Math.round(i*(seq.length-1)/Math.max(1,count-1)),y=yr(seq[index]);return `<span>${y<0?'−'+(-y):'+'+y}</span>`;
  }).join('');
  if(!seq.length){
   selected=null;get('.focus').innerHTML=noResults;get('output').textContent='—';get('.pass small').textContent='';queue();return;
  }
  pick(seq.includes(d)?d:seq[0],initial?(restore?.selected||place):null,!initial||!home);
 }
 function step(n){pick(seq[(seq.indexOf(d)+n+seq.length)%seq.length])}
 get('.prev').onclick=()=>{stop();step(-1)};get('.next').onclick=()=>{stop();step(1)};
 get('.play').onclick=()=>{if(auto){stop();return}step(1);auto=setInterval(()=>step(1),4000);get('.play').innerHTML=ic('pause');get('.play').setAttribute('aria-label','Zaustavi vrijeme')};
 slider.oninput=()=>{stop();pick(seq[+slider.value])};
 get('.allTime').onclick=()=>show('time:'+d.id);
 const settings=get('.settings');
 get('.filters').onclick=()=>{stop();settings.hidden=!settings.hidden};
 get('.ok').onclick=()=>settings.hidden=true;
 get('.clear').onclick=()=>{for(const e of root.querySelectorAll('select'))e.value='';filter()};
 for(const s of ['.motif','.layer','.basis','.name'])get(s).onchange=()=>filter();
 get('.location').onchange=e=>{const p=sites.find(o=>o.id===e.target.value);if(p){stop();pick(p.pins[0].d,p);center(p,3);settings.hidden=true}};
 const adjust=f=>{zoom=clamp(f*zoom,1,55);queue()};
 get('.in').onclick=()=>adjust(1.55);get('.out').onclick=()=>adjust(.645);
 get('.north').onclick=()=>center({lon:39,lat:28},1);
 get('.expand').onclick=()=>root.classList.toggle('hideCard');
 canvas.onwheel=e=>{e.preventDefault();adjust(Math.exp(clamp(-e.deltaY,-120,120)*.003))};
 const pointers=new Map();
 const dist=()=>{const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)};
 canvas.onpointerdown=e=>{stop();canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e)};
 canvas.onpointermove=e=>{
  const prev=pointers.get(e.pointerId);if(!prev)return;
  const old=pointers.size===2?dist():0;pointers.set(e.pointerId,e);drag=true;
  if(old){adjust(dist()/old);return}
  lon-=(e.x-prev.x)*62/r;lat=clamp(lat+(e.y-prev.y)*62/r,-89,89);queue()
 };
 canvas.onpointerup=canvas.onpointercancel=e=>{pointers.delete(e.pointerId);drag=false;queue()};
 canvas.onkeydown=e=>{
  if(e.key==='+'||e.key==='=')adjust(1.4);else if(e.key==='-')adjust(.71);
  else if(e.key.startsWith('Arrow')){
   lon+=(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0)*12/zoom;
   lat=clamp(lat+(e.key==='ArrowUp'?1:e.key==='ArrowDown'?-1:0)*12/zoom,-89,89);queue()
  }else return;
  e.preventDefault()
 };
 const observer=new ResizeObserver(queue);observer.observe(canvas);
 globeArt.addEventListener('load',queue);document.fonts.ready.then(queue);
 w=root.clientWidth;
 const fields=['.motif','.layer','.basis','.name'];
 if(restore)fields.forEach((sel,i)=>get(sel).value=restore.fields[i]);
 filter(true);
 if(restore){lon=restore.lon;lat=restore.lat;zoom=restore.zoom;root.classList.toggle('hideCard',restore.hidden)}
 root.snapshot=()=>({node:d,selected,lon,lat,zoom,hidden:root.classList.contains('hideCard'),fields:fields.map(sel=>get(sel).value)});
 root.pause=stop;
 return ()=>{closed=true;stop();observer.disconnect();globeArt.removeEventListener('load',queue);cancelAnimationFrame(frame)};
}
