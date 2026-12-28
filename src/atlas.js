(()=>{
const root=document.getElementById('dvije-crte'), $=id=>root.querySelector('#at-'+id);
const N='http://www.w3.org/2000/svg', plot=$('plot'), panel=$('panel'), tip=$('tip');
const C=i=>'var(--viz-series-'+i+')',fg='var(--foreground)',bg='var(--background)';
const cfg = JSON.parse(document.getElementById('atlas-data').textContent);
const dates=cfg.kronologija;
const names=['',...cfg.postavke.colors];
const add=(par,tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;par.append(a);return a};
const button=(par,txt,run)=>{const b=add(par,'button','btn',txt);b.type='button';b.addEventListener('click',run);return b};
const sv=(par,tag,attrs,txt)=>{const a=document.createElementNS(N,tag);for(const k in attrs)a.setAttribute(k,attrs[k]);if(txt!==undefined)a.textContent=txt;par.append(a);return a};
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const bce='pr. Kr.',ce='po. Kr.';
const date=y=>Math.abs(y)+'. '+(y<0?bce:ce);
const interval=(a,b)=>a<0&&b<0?(-a)+'.–'+(-b)+'. '+bce:a>0?a+'.–'+b+'. '+ce:date(a)+' – '+date(b);
// Izvor su datoteke data/*.json. Skupovi se pune samo u memoriji.
const D=cfg.dogadaji.map(d=>({...d,work:d.work||d.source,tt:new Set(),adj:new Set()}));
const index=new Map(D.map(d=>[d.id,d]));
const topics=cfg.teme;
const edges=[];
function link(k,col,...routes){
 const t=topics[k];t.col=col;t.items=new Set();
 for(const route of routes){
   const ids=route.replace(/^\?/,'').split(' ');
   ids.forEach((id,i)=>{
     const d=index.get(id);
     if(!d)throw new Error('Nepoznat čvor '+id);
     d.tt.add(k);t.items.add(d);
     if(!i)return;
     const a=index.get(ids[i-1]);
     d.adj.add(a);a.adj.add(d);
     edges.push({a,b:d,k,col,dash:route.startsWith('?')});
   });
 }
}
topics.forEach((t,i)=>link(i,t.color,...t.routes));
const bins=new Map();
for(const d of D.filter(d=>d.kind==='text')){
  const yr=d.year<0?d.year:d.year-1;
  const base=500*Math.floor(yr/500);
  if(!bins.has(base))bins.set(base,{a:base<0?base:base+1,b:base<0?base+499:base+500,t:new Set(),w:new Set(),v:[],isBin:true});
  const b=bins.get(base);b.w.add(d.work);b.v.push(d);
  for(const k of d.tt)b.t.add(k);
}
const ordered=[...bins.values()].sort((a,b)=>b.t.size-a.t.size||b.w.size-a.w.size);
const peak=ordered[0];
const topNodes=[...D].sort((a,b)=>b.tt.size-a.tt.size||b.adj.size-a.adj.size);
const choices=$('event'),themes=$('topic');
themes.add(new Option('Sve teme ('+topics.length+')',''));
for(const [lo,hi,name] of [[0,13,'Prvih 13 mreža'],[13,topics.length,'Nove poveznice']]){
 const opt=add(themes,'optgroup');opt.label=name;
 topics.slice(lo,hi).forEach((t,i)=>opt.append(new Option((lo+i+1)+'. '+t.title,lo+i)));
}
choices.add(new Option('Svi čvorovi ('+D.length+')',''));
const groups=cfg.postavke.groups.map(group=>[group,D.filter(d=>d.section===group).map(d=>d.id).join(' ')]);
for(const [title,keys] of groups){
 const p=add(choices,'optgroup');p.label=title;
 for(const k of keys.split(' ')){
  const d=index.get(k);p.append(new Option(d.id==='pan'?'Pandorina kutija':d.id==='fire'?'Prometej i vatra':d.label,k));
 }
}
for(let i=1;i<names.length;i++){const v=add($('key'),'span');add(v,'i').style.background=C(i);v.append(document.createTextNode(names[i]))}
for(const b of ordered){
 const tr=add($('counts'),'tr');
 button(add(tr,'td'),interval(b.a,b.b),()=>showBin(b));
 add(tr,'td','tabular-nums',b.t.size);add(tr,'td','tabular-nums',b.w.size);
}
const lead=$('lead');
lead.append('Najviše tema povezuju zapisi iz razdoblja ');
add(lead,'strong','',interval(peak.a,peak.b));
lead.append(' ('+peak.t.size+' od '+topics.length+').');
const oldLead=lead.textContent;
const get=id=>index.get(id);
const years=n=>Number(n).toLocaleString('fr-FR').replaceAll(' ',' ');
const seq=s=>s.split(' ').map(get);
const timelines=dates.timelines.map(s=>{
 const set=s.events.map(get), entry={...s,set,id:set[0].id,d:set[0]};
 for(const d of set)d.story=entry;
 return entry;
});
const {undated,flagNames}=dates;
const hazards=dates.hazards.map(get),geology=dates.geology.map(get);
const sources=dates.sources.map(s=>({label:s.label,set:s.events.map(get),d:get(s.events[0])}));
const serialYear=y=>y>0?y-1:y;
const gap=(d,s)=>{const [lo,hi]=d.range||[d.year,d.year];return Math.max(0,serialYear(s.lo)-serialYear(hi),serialYear(lo)-serialYear(s.hi))};
const sameArea=(d,s)=>dates.sameArea.some(([a,b])=>a===d.id&&b===s.id);
const fits=(d,s)=>!$('same').checked||sameArea(d,s);
const geoNote=(d,s)=>{
 if(d.id==='thera'&&s.id==='paros')return 'Šire područje Egeja, različita mjesta. Cunami je zabilježen na Kreti, dok grčka priča spominje Parnas.';
 if(d.id==='jishi'&&s.id==='yu')return 'Ista zemlja i poplavni motiv. Datacija i povezivanje klanca Jishi s pričom o Yuu ostaju sporni.';
 if(d.id==='nile'&&s.id==='famine')return 'Ista rijeka i vrsta oskudice, uz razmak od više stoljeća.';
 if(d.id==='nile'&&['noa','yu'].includes(s.id))return 'Priča opisuje veliku poplavu, dok je u Egiptu problem bilo premalo vode.';
 if(d.id==='jishi'&&s.id==='lot')return 'Kina i Levant. Različiti su i kraj i vrsta katastrofe.';
 return 'Vremenska blizina bez utvrđene zajedničke lokacije ili uzroka.';
};
function ranking(){
 return hazards.map(d=>({d,ms:timelines.filter(s=>s.kind==='myth'&&fits(d,s)&&gap(d,s)<=tolerance).sort((a,b)=>gap(d,a)-gap(d,b))})).sort((a,b)=>b.ms.length-a.ms.length||a.d.year-b.d.year);
}
const duration=(d,s)=>gap(d,s)===0?'preklapanje':years(gap(d,s))+' god.';
const timeTag=d=>d.kind==='geo'?d.when:d.story?d.story.when+' → '+d.when:'Bez kalendarske godine · '+d.when;
const special=d=>['king','cities','abu','teach','wall','ziu','post','shur','reed'].includes(d.id);
const royal=cfg.sumer.kings.map(k=>[k.name,k.city,k.years,k.note]);
function kingPick(i){
 const [name,city,n,t]=royal[i],before=royal.slice(0,i).reduce((x,a)=>x+a[2],0);
 const a=$('royal');a.replaceChildren();const g=add(a,'div','at-rows');
 add(g,'strong','',(i+1)+'. '+name+' · '+city);
 add(g,'div','',t);add(g,'div','text-small at-refs','Od početka popisa · '+years(before)+' – '+years(before+n)+' godina');
 Array.from($('track').children).forEach((e,j)=>e.style.opacity=i===j?1:.38);
 $('kinglist').querySelectorAll('button').forEach((e,j)=>e.setAttribute('aria-pressed',i===j));
}
for(const [i,[name,city,n]] of royal.entries()){
 const segment=add($('track'),'div');
 segment.style.flex=String(n);segment.style.background=C([1,1,2,2,2,3,5,6][i]);
 segment.onclick=()=>kingPick(i);segment.className='cursor-interaction';
 const tr=add($('kinglist'),'tr');
 button(add(tr,'td'),name,()=>kingPick(i));add(tr,'td','text-small',city);add(tr,'td','text-end tabular-nums',years(n));
}
const sumData=cfg.sumer.stories.map(s=>[s.event,s.label]);
function sumPick(id){
 const d=get(id),a=$('sumstory');a.replaceChildren();
 const g=add(a,'div','at-rows');
 add(g,'strong','',d.label+' · '+d.when);add(g,'div','',d.description);
 add(g,'div','text-small at-refs',d.source);
 button(add(g,'div','at-act'),'Na vremenskoj crti',()=>setMode('dual',d));
 $('sumstories').querySelectorAll('button').forEach((e,i)=>e.setAttribute('aria-pressed',sumData[i][0]===id));
}
for(const [id,title] of sumData)button($('sumstories'),title,()=>sumPick(id));
kingPick(royal.length-1);sumPick(sumData[0][0]);
let mode='dual', tolerance=150, cut=-4000,ratio=8;
const time=y=>y<cut?cut+(y-cut)/ratio:y>0?y-1:y;
const year=u=>Math.round(u<cut?cut+(u-cut)*ratio:u>=0?u+1:u)||-1;
const yearsForAxis=D.flatMap(d=>[d.year,...(d.range||[])]).concat(timelines.flatMap(s=>[s.lo,s.hi]));
const minYear=Math.min(...yearsForAxis),maxYear=Math.max(...yearsForAxis);
let begin=time(minYear),end=time(maxYear),full=end-begin;
let W=0,H=0,L=0,R=0,top=0,bottom=0,span=full,start=begin;
let selected=null,chosen=-1,bin=null,hover=null;
const active=()=>selected!==null||chosen>=0||bin!==null;
const x=u=>L+(u-start)*(R-L)/span;
const inv=px=>start+span*(px-L)/(R-L);
function activeNode(d){
 return selected?selected===d||selected.adj.has(d):chosen>=0?d.tt.has(chosen):bin?bin.v.includes(d):true;
}
const radius=d=>d.tt.size===1?6.6:W<490?8+.95*d.tt.size:8.5+1.15*d.tt.size;
const ctx=document.createElement('canvas').getContext('2d');
function measure(s){return Math.ceil(ctx.measureText(s).width)+3}
const line=(g,x1,y1,x2,y2,stroke,sw=1,opacity=1)=>sv(g,'line',{x1,y1,x2,y2,stroke,'stroke-width':sw,opacity});
function text(g,tx,ty,label,anchor='middle',cls=''){
 return sv(g,'text',{x:tx,y:ty,'text-anchor':anchor,'dominant-baseline':'central',class:cls},label);
}
function layout(){
 W=Math.floor(panel.getBoundingClientRect().width);
 if(W<1)return;
 const small=W<485;
 L=small?19:24;R=W-L;top=62;
 ctx.font='500 12px '+getComputedStyle(root).fontFamily;
 if(mode==='dual'){draw();return}
 const coarse=matchMedia('(pointer:coarse)').matches;
 const minimum=coarse?45:35;
 const step=small?52:48;
 const fixed=[];
 let nrows=12;
 const main=['rag','lot','deu','fire','pan','noa','gil','odin','thor','yu','nuwa','gulf','war','loki','sui','pangu'];
 const prior=d=>main.includes(d.id)?100-main.indexOf(d.id):d.tt.size;
 for(const d of [...D].sort((a,b)=>prior(b)-prior(a))){
   const z=L+(time(d.year)-begin)*(R-L)/full;
   let row=0,score=Infinity;
   for(let j=0;j<=nrows;j++){
     let trial=Math.abs(d.row-j)*2+(j===nrows?2:0);
     for(const o of fixed){
       const dx=Math.abs(z-o.z),dy=Math.abs(j-o.row)*step;
       if(Math.hypot(dx,dy)<minimum){trial=Infinity;break}
       if(!dy&&dx<75)trial+=1.2;
     }
     if(trial<score){score=trial;row=j}
   }
   nrows=Math.max(nrows,row+1);
   fixed.push({z,row});
   d.y=top+32+step*row;
   d.priority=prior(d);
 }
 bottom=top+64+(nrows-1)*step;H=bottom+34;
 plot.setAttribute('viewBox','0 0 '+W+' '+H);
 plot.setAttribute('width',W);plot.setAttribute('height',H);
 draw();
}
const speed=()=>window.matchMedia('(prefers-reduced-motion:reduce)').matches?0:240;
let shown=[],labels=[],regions=[],viewFrame=0;
const inRange=d=>d.x>=L-.2&&d.x<=R+.2;
function axes(g){
 const small=W<480;
 const z=x(cut);
 const bars=bin||peak;
 regions=[];
 for(const v of bins.values()){
   const left=clamp(x(time(v.a)),L,R),right=clamp(x(time(v.b)+1),L,R);
   const w=right-left;
   if(w<2)continue;
   const current=v===bars, intensity=v.t.size/peak.t.size;
   const opacity=(current?.21:.045)+intensity*.21;
   sv(g,'rect',{x:left+.7,y:29,width:w-1.4,height:26,rx:2,fill:C(1),opacity});
   if(w>measure(v.t.size)+3)text(g,left+w/2,42,v.t.size,'middle',current?'at-heavy':'');
   if(w>=15)regions.push({x:left,y:25,w,h:33,d:v});
 }
 const a=clamp(x(time(bars.a)),0,W),b=clamp(x(time(bars.b)),0,W);
 if(b>a&&b-a<W*.93){
   sv(g,'rect',{x:a,y:top,width:b-a,height:bottom-top,fill:C(1),opacity:bin?.11:.066});
   line(g,a,top,a,bottom,C(1),1,.28);
   line(g,b,top,b,bottom,C(1),1,.28);
 }
 if(z>1&&z<W-1){
   line(g,z,top,z,bottom,fg,1,.27);
   sv(g,'path',{d:'M'+(z-5)+' '+(top+4)+'l4 -8m2 8l4 -8M'+(z-5)+' '+(bottom+4)+'l4 -8m2 8l4 -8',stroke:fg,fill:'none','stroke-width':1.4});
 }
 const occupied=[];
 function tick(u,label,special=false,force=false){
   const xx=x(u), tw=measure(label);
   if(xx<L-.2||xx>R+.2)return;
   const xx2=clamp(xx,tw/2+2,W-tw/2-2);
   if(!force&&occupied.some(([cx,cw])=>Math.abs(xx2-cx)<(cw+tw)/2+9))return;
   if(occupied.length>=(small?4:9))return;
   occupied.push([xx2,tw]);
   if(Math.abs(xx-z)>2||z<1||z>W-1)line(g,xx,top,xx,bottom,special?fg:'var(--border)',1,special?.2:.9);
   text(g,xx2,15,label,'middle',special?'at-heavy':'').setAttribute('opacity',special?1:.81);
 }
 const f=y=>y<0?'−'+(-y):'+'+y;
 const first=year(start),last=year(start+span);
 if(span>full*.98){
   tick(time(minYear),f(minYear));tick(time(-2200),f(-2200),true);
   tick(time(1),'+1',true);tick(time(maxYear),f(maxYear));
   for(const v of [-1000,1000,-1500,-500,500,-8000])tick(time(v),f(v));
 }else{
   if(first<=cut&&last>=cut)tick(cut,f(cut),true);
   if(first<0&&last>=1)tick(0,'+1',true);
   const seq=[1,2,5,10,20,25,50,100,200,250,500,1000,2000,2500,5000,10000];
   function part(a,b,rate){
     const step=seq.find(n=>n>=span*rate*(small?73:85)/(R-L))||10000;
     for(let i=Math.ceil(a/step)*step;i<=b;i+=step)if(i!==0)tick(time(i),f(i));
   }
   part(Math.max(first,cut),last,1);
   if(first<cut)part(first,Math.min(last,cut),ratio);
 }
 const axisEnd=text(g,W/2,H-14,(z>0&&z<W)?(W<500?'− pr. Kr. / + po. Kr. · Prije −2200 os je 16× kraća':'Godine (− pr. Kr. / + po. Kr.) · Prije 2200. pr. Kr. os je skraćena 16 puta'):'Godine · '+interval(first,last));
 axisEnd.setAttribute('class','axis-title');axisEnd.setAttribute('data-axis','x');
 axisEnd.setAttribute('opacity',.77);
 line(g,1,top,W-1,top,'var(--border)');
 line(g,1,bottom,W-1,bottom,'var(--border)');
}
function chooseEdge(e){
 if(selected)return e.a===selected||e.b===selected?2:selected.tt.has(e.k)?1:0;
 if(chosen>=0)return chosen===e.k?2:0;
 if(bin)return Number(bin.v.includes(e.a))+Number(bin.v.includes(e.b));
 return 1;
}
function routes(g){
 const buckets=new Map();
 for(const e of edges){
   const k=[e.a.id,e.b.id].sort().join('.');
   if(!buckets.has(k))buckets.set(k,[]);
   buckets.get(k).push(e);
 }
 const arcs=[];
 for(const es of buckets.values())es.forEach((e,j)=>{
   const {a,b,k}=e;
   if(Math.max(a.x,b.x)<0&&Math.abs(a.x-b.x)>30||Math.min(a.x,b.x)>W&&Math.abs(a.x-b.x)>30)return;
   const dx=b.x-a.x,dy=b.y-a.y;
   const dir=k%2===0?1:-1;
   let d;
   const spread=(j-(es.length-1)/2)*14;
   if(Math.abs(dx)<32||Math.abs(dy)>Math.abs(dx)*1.8){
     const bend=dir*clamp(Math.abs(dy)*.32,18,74)+spread;
     d='M '+a.x+' '+a.y+' C '+(a.x+bend)+' '+(a.y+dy*.25)+' '+(b.x+bend)+' '+(b.y-dy*.25)+' '+b.x+' '+b.y;
   }else{
     let bend=(Math.abs(dy)<25?dir*clamp(Math.abs(dx)*.13,15,48):0)+spread;
     if(Math.min(a.y,b.y)<top+45)bend=Math.abs(bend);
     if(Math.max(a.y,b.y)>bottom-45)bend=-Math.abs(bend);
     d='M '+a.x+' '+a.y+' C '+(a.x+dx*.42)+' '+(a.y+bend)+' '+(b.x-dx*.42)+' '+(b.y+bend)+' '+b.x+' '+b.y;
   }
   arcs.push({e,d,s:inRange(a)||inRange(b)?chooseEdge(e):0});
 });
 arcs.sort((a,b)=>a.s-b.s);
 for(const {e,d,s} of arcs){
   const opacity=s===0?.055:s===2?.91:active()?.37:.49;
   if(s===2)sv(g,'path',{d,fill:'none',stroke:bg,'stroke-width':4.5,opacity:.85});
   sv(g,'path',{d,fill:'none',stroke:C(e.col),'stroke-width':s===2?2.35:s===0?1:1.5,'stroke-dasharray':e.dash?'5 5':'none',opacity,'data-link':e.k});
 }
}
function overlap(a,b,space=2){return a.x<b.x+b.w+space&&a.x+a.w+space>b.x&&a.y<b.y+b.h+space&&a.y+a.h+space>b.y}
function bubble(g,d){
 const r=radius(d),xx=d.x,yy=d.y;
 const chosenNode=selected===d;
 const lit=activeNode(d);
 const col=C(d.group);
 const grp=sv(g,'g',{'data-key':d.id,'aria-label':d.label+', '+d.when+', tema '+d.tt.size});
 const round=(rr,fill,o=1)=>sv(grp,'circle',{cx:xx,cy:yy,r:rr,fill,opacity:o});
 if(chosenNode||hover===d){round(r+8,col,.17);sv(grp,'circle',{cx:xx,cy:yy,r:r+4,fill:'none',stroke:fg,'stroke-width':1.5,opacity:.82})}
 if(!active()&&d.tt.size>=4)round(r+5,col,.14);
 round(r+1.5,bg);
 const shape=(size,fill,op)=>{
   if(d.kind==='geo'){
    const s=size*1.48;
    return sv(grp,'rect',{x:xx-s/2,y:yy-s/2,width:s,height:s,rx:2,transform:'rotate(45 '+xx+' '+yy+')',fill,opacity:op});
   }
   if(d.kind==='idea')return sv(grp,'rect',{x:xx-size,y:yy-size,width:size*2,height:size*2,rx:1.5,fill,opacity:op});
   return round(size,fill,op);
 };
 shape(r,col,lit?1:.28);
 if(d.tt.size>1){
   shape(r-3,bg,1);shape(r-3,col,lit?.15:.06);
   text(grp,xx,yy,d.tt.size,'middle','at-heavy').setAttribute('opacity',lit?1:.53);
 }
}
function drawNames(g){
 labels=[];
 const guides=sv(g,'g',{'pointer-events':'none'});
 const boxes=shown.map(d=>{const r=radius(d)+(d===selected?5:1);return{x:d.x-r,y:d.y-r,w:2*r,h:2*r}});
 const sorted=[...shown].sort((a,b)=>((b===selected)-(a===selected))||Number(activeNode(b))-Number(activeNode(a))||b.priority-a.priority);
 for(const d of sorted){
  const lit=activeNode(d),r=radius(d)+(d===selected?6:1);
  if(active()&&!lit&&W<500)continue;
  const alt={lot:'Sodoma',king:'Kraljevi',arms:'Oružja',ymir:'Ymir',birds:'Gavrani',war:'Krišna',deu:'Deukalion',jishi:'Jishi',rose:'Oaza',kish:'Kiš',fish:'Brahma',matsya:'Matsya',joseph:'Flavije',anun:'Anunaki',gulf:'Zaljev'};
  const str=W>=550&&d.id==='pan'?'Pandorina kutija':W>=550&&d.id==='fire'?'Prometej i vatra':d.label;
  const wordW=measure(str),xx=d.x,yy=d.y;
  const chunks=[ [str] ];
  const words=str.split(' ');
  if(words.length>1)chunks.push([words.slice(0,Math.ceil(words.length/2)).join(' '),words.slice(Math.ceil(words.length/2)).join(' ')]);
  if(alt[d.id])chunks.push([alt[d.id]]);
  let match=null;
  for(const parts of chunks){
   const w=Math.max(...parts.map(measure)),h=parts.length*17;
   const sides=xx>W*.53?[-1,1]:[1,-1];
   const coords=[];
   for(const a of sides)coords.push([xx+a*(w/2+r+5),yy]);
   coords.push([xx,yy+r+5+h/2],[xx,yy-r-5-h/2]);
   for(const a of sides)for(const dy of [1,-1])coords.push([xx+a*(w/2+r+2),yy+dy*(h/2+7)]);
   for(const a of sides)for(const dy of [1,-1])coords.push([xx+a*w*.35,yy+dy*(h/2+r+5)]);
   for(const [cx,cy] of coords){
     const B={x:clamp(cx-w/2,2,W-w-2),y:cy-h/2,w,h};
     if(B.y<top+1||B.y+h>bottom-1)continue;
     if(boxes.some(b=>overlap(B,b,3)))continue;
     match={...B,parts};break;
   }
   if(match)break;
  }
  if(!match){
    let best=d===selected?Infinity:49;
    for(const parts of chunks){
      const w=Math.max(...parts.map(measure)),h=parts.length*17;
      for(const gap of [r+6,r+14,r+25,r+36,r+48,r+64,r+83]){
        if(gap>best+10)break;
        for(let j=0;j<20;j++){
          const da=j*Math.PI/10,dx=Math.cos(da),dy=Math.sin(da);
          const B={x:clamp(xx+dx*(gap+w/2)-w/2,3,W-w-3),y:clamp(yy+dy*(gap+h/2)-h/2,top+2,bottom-h-2),w,h};
          const tx=clamp(xx,B.x,B.x+w),ty=clamp(yy,B.y,B.y+h);
          const dist=Math.hypot(tx-xx,ty-yy);
          if(dist>best||dist<=r+1||boxes.some(b=>overlap(B,b,2)))continue;
          let blocked=false;
          for(let s=r+3;s<dist-1;s+=3){
            const x=xx+(tx-xx)*s/dist,y=yy+(ty-yy)*s/dist;
            if(boxes.some(b=>x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h)){blocked=true;break}
          }
          if(blocked)continue;
          match={...B,parts,tx,ty,dist};best=dist;
        }
      }
      if(match)break;
    }
    if(!match)continue;
    if(match.dist>r+7)line(guides,xx+(match.tx-xx)*(r+1.5)/match.dist,yy+(match.ty-yy)*(r+1.5)/match.dist,match.tx,match.ty,fg,1,.5);
  }
  boxes.push(match);labels.push({...match,d});
  match.parts.forEach((p,j)=>{
    const l=text(g,match.x+match.w/2,match.y+8.5+j*17,p,'middle','at-lab'+(d===selected||d.tt.size>=4?' at-heavy':''));
    l.setAttribute('opacity',lit?1:.44);
    l.setAttribute('data-label',d.id);
  });
 }
}
let dualMarks=[],dualHits=[],pin=null,pinWhere=null;
const regionName=d=>flagNames[d.id]||d.label;
function compareDraw(){
 plot.replaceChildren();dualHits=[];dualMarks=[];regions=[];labels=[];
 const physical=geology.map(d=>({id:d.id,d,set:[d],label:regionName(d),year:d.year,range:d.range,band:0}));
 const acts=timelines.map(s=>({...s,year:Math.round((s.lo+s.hi)/2),range:[s.lo,s.hi],band:1}));
 const books=sources.map(o=>({...o,id:o.d.id,year:o.d.year,band:2}));
 const timeless=selected&&selected.kind!=='geo'&&!selected.story;
 const sumFocus=selected&&special(selected);
 const egyptFocus=selected&&['unas','star','atum','turin','west','famine'].includes(selected.id);
 const contextual=(sumFocus?cfg.postavke.sumFocus:egyptFocus?cfg.postavke.egyptFocus:[]).map(g=>[g.events.join(' '),g.label]);
 for(const [keys,label] of contextual){
   const set=seq(keys),d=set.includes(selected)?selected:set[0];
   books.push({d,set,year:d.year,id:d.id,band:2,label,context:true});
 }
 if(timeless&&!contextual.length)books.push({d:selected,set:[selected],year:selected.year,id:selected.id,band:2,label:selected.label});
 const selectedGeo=selected?.kind==='geo',marks=[...physical,...acts,...books];
 const eps=ranking(),relations=[];
 for(const {d,ms} of eps)for(const a of ms)relations.push([d,a,'date']);
 for(const [event,account] of dates.witnesses)relations.push([get(event),get(account).story,'history']);
 const contemporaries=new Set();
 if(sumFocus)contemporaries.add(get('shur'));
 if(egyptFocus){contemporaries.add(get('west'));contemporaries.add(get('famine'))}
 if(selected)for(const [o,a] of relations){
   if(o===selected)for(const i of a.set)contemporaries.add(i);
   if(a===selected.story)contemporaries.add(o);
 }
 if(selected?.story)for(const g of geology.filter(o=>!hazards.includes(o)&&!gap(o,selected.story)))contemporaries.add(g);
 if(selectedGeo&&!hazards.includes(selected))for(const a of timelines.filter(s=>!gap(selected,s)))for(const d of a.set)contemporaries.add(d);
 const important=m=>!selected||m.context||m.set.some(d=>selected===d||contemporaries.has(d)||(selected.story&&d.story===selected.story));
 const signed=y=>y<0?'−'+(-y):'+'+y;
 const left=year(start),right=year(start+span);
 const ticks=[];
 const tick=y=>{
    const val=signed(y),xx=x(time(y)),w=measure(val),tx=clamp(xx,w/2+3,W-w/2-3);
    if(xx<L-.1||xx>R+.1||ticks.some(k=>Math.abs(tx-k.tx)<(k.w+w)/2+14)||ticks.length>=(W<400?4:W<620?6:10))return;
    ticks.push({val,xx,tx,w});
 };
 if(span>=full*.98)for(const t of [minYear,-4000,1,maxYear,-2000,-1000,-3000,1000,-10000])tick(t);
 else{
   tick(-4000);tick(1);
   for(const [fa,la,rate] of [[Math.max(cut,left),right,1],[left,Math.min(cut,right),ratio]]){
     const n=[1,2,5,10,20,25,50,100,200,250,500,1000,2000,2500,5000,10000].find(y=>y>=span*rate*(W<500?77:82)/(R-L))||10000;
     for(let i=Math.ceil(fa/n)*n;i<=la;i+=n)if(i)tick(i);
   }
 }
 const coarse=matchMedia('(pointer:coarse)').matches;
 const step=coarse||W<490?45:35;
 const compact=span<full*.86;
 let y=32;
 const heads=[];
 for(const [number,items] of [physical,acts,books].entries()){
   const y0=y,rows=[];
   const label=['Prirodne pojave i nalazi','1 · Vrijeme radnje','2 · Vrijeme zapisa'][number];
   heads.push({y:y+9,label,number});
   y+=28;
   if(number===1&&timeless)y+=step;
   for(const m of items){
      m.x=x(time(m.year));
      m.visible=m.x>=L-.1&&m.x<=R+.1;
      if(compact&&!m.visible){m.y=y+step/2;continue}
      const fixed=compact?m.x:L+(time(m.year)-begin)*(R-L)/full;
      const width=measure(m.label)+5;
      let row=0,dir;
      for(;row<=rows.length;row++){
        const others=rows[row]||[];
        const sides=fixed>W*.6?[-1,1]:[1,-1];
        dir=sides.find(side=>{
          const a=side>0?fixed-13:fixed-width-16,b=side>0?fixed+width+16:fixed+13;
          return a>0&&b<W&&!others.some(o=>o[0]-6<b&&o[1]+6>a);
        });
        if(dir)break;
      }
      dir=dir||1;
      if(!rows[row])rows[row]=[];
      rows[row].push(dir>0?[fixed-13,fixed+width+16]:[fixed-width-16,fixed+13]);
      m.row=row;m.dir=dir;m.width=width;
      m.y=y+step*(row+.5);
   }
   heads[number].empty=!items.some(m=>m.visible)&&!(timeless&&number===1);
   y+=step*Math.max(rows.length,compact?2:1)+10;
   heads[number].bottom=y;
   heads[number].top=y0;
 }
 H=y+56;
 plot.setAttribute('viewBox','0 0 '+W+' '+H);
 plot.setAttribute('width',W);plot.setAttribute('height',H);
 for(const k of ticks){
   line(plot,k.xx,26,k.xx,y,'var(--border)',1,.9);
   text(plot,k.tx,12,k.val);text(plot,k.tx,y+13,k.val);
 }
 const cutx=x(cut);
 if(cutx>L&&cutx<R)line(plot,cutx,25,cutx,y,fg,1,.35);
 const legend=cutx>L&&cutx<R?(W<490?'− pr. Kr. / + po. Kr. · Prije −4000 os je 8× kraća':'Godine (− pr. Kr. / + po. Kr.) · Prije 4000. pr. Kr. os je skraćena 8 puta'):'Godine · '+interval(left,right);
 const xTitle=text(plot,W/2,H-13,legend,'middle','axis-title');xTitle.setAttribute('data-axis','x');
 const winner=eps[0].ms.length,firsts=eps.filter(m=>m.ms.length===winner&&winner>0);
 const focus=selectedGeo?[selected]:selected?physical.filter(m=>important(m)).map(m=>m.d):firsts.map(m=>m.d);
 for(const d of focus){
   const r=d.range||[d.year,d.year],delta=hazards.includes(d)&&!['dust','ves'].includes(d.id)?tolerance:0;
   const a=clamp(x(time(r[0]-delta)),L,R),b=clamp(x(time(r[1]+delta)),L,R);
   if(b>a||a>L&&a<R)sv(plot,'rect',{x:a-1.5,y:27,width:Math.max(3,b-a+3),height:heads[1].bottom-27,fill:C(6),opacity:.10});
 }
 const links=[];
 const connect=(a,b,col,strong,style='')=>{
   if(!a.visible&&!b.visible)return;
   if(Math.max(a.x,b.x)<L||Math.min(a.x,b.x)>R)return;
   const mid=(a.y+b.y)/2;
   const path='M '+a.x+' '+a.y+' C '+a.x+' '+mid+' '+b.x+' '+mid+' '+b.x+' '+b.y;
   links.push({path,col,strong,style});
 };
 for(const [d,s,k] of relations){
   const u=physical.find(m=>m.d===d),v=acts.find(m=>m.id===s.id);
   connect(u,v,k==='history'?C(3):C(6),selected===d||selected?.story===s,k==='history'?'':'4 4');
 }
 for(const a of acts)for(const b of books)if(b.set.some(i=>a.set.includes(i))){
   connect(a,b,a.kind==='history'?C(3):C(1),!!selected&&(a.set.includes(selected)||a.set.some(o=>contemporaries.has(o))));
 }
 if(timeless){
    const floating={x:W/2,y:heads[1].top+27+step/2,visible:true,band:1,d:selected,set:[selected],label:selected.label,id:selected.id,float:true};
    const b=books.find(o=>o.set.includes(selected));
    connect(floating,b,C(5),true,'3 4');marks.push(floating);
 }
 for(const k of links.sort((a,b)=>Number(a.strong)-Number(b.strong))){
   const op=k.strong?.97:selected?.085:k.style?.84:.38;
   if(k.strong)sv(plot,'path',{d:k.path,stroke:bg,fill:'none','stroke-width':5});
   sv(plot,'path',{d:k.path,fill:'none',stroke:k.col,opacity:op,'stroke-width':k.strong?2.6:k.style?1.9:1.55,'stroke-dasharray':k.style||'none'});
 }
 for(const h of heads){
   line(plot,1,h.top-4,W-1,h.top-4,'var(--border)');
   text(plot,4,h.y,h.label,'start','at-heavy at-lab');
   if(h.empty)text(plot,W/2,(h.y+h.bottom)/2,'Nema oznaka u ovom rasponu','middle','at-lab').setAttribute('opacity',.7);
 }
 line(plot,1,y,W-1,y,'var(--border)');
 const occupied=marks.filter(m=>m.visible).map(m=>({x:m.x-11,y:m.y-12,w:22,h:24}));
 const layer=sv(plot,'g',{}),marksLayer=sv(plot,'g',{}),labelsLayer=sv(plot,'g',{}),hits=sv(plot,'g',{'aria-hidden':'true'});
 for(const m of marks.filter(z=>z.visible).sort((a,b)=>Number(important(b))-Number(important(a)))){
   const isBook=m.band===2,isGeo=m.band===0;
   const isSel=m.set.includes(selected),lit=important(m);
   const dc=m.float?5:isGeo?6:isBook?1:m.kind==='history'?3:2;
   const c=C(dc),xx=m.x,yy=m.y;
   const key=isSel?selected:m.d;
   m.key=key;dualMarks.push(m);
   const group=sv(marksLayer,'g',{'data-key':key.id,'data-band':m.band,'aria-label':m.label+' · '+timeTag(key)});
   if(!lit)group.setAttribute('opacity',.36);
   if(m.range&&m.range[1]!==m.range[0])line(layer,clamp(x(time(m.range[0])),L,R),yy+12,clamp(x(time(m.range[1])),L,R),yy+12,c,3,lit?.7:.21);
   if(isSel)sv(group,'circle',{cx:xx,cy:yy,r:13,fill:c,opacity:.22});
   sv(group,'circle',{cx:xx,cy:yy,r:9,fill:bg});
   if(isBook||isGeo){
     sv(group,'rect',{x:xx-6.5,y:yy-6.5,width:13,height:13,rx:2,fill:c,transform:'rotate('+(isGeo?45:0)+' '+xx+' '+yy+')'});
   }else{
     sv(group,'circle',{cx:xx,cy:yy,r:6.6,fill:m.kind==='frame'?bg:c,stroke:c,'stroke-width':2.3});
   }
   let label=m.label;
   if(m.float){
     label='Bez godine · '+m.label;
     sv(labelsLayer,'rect',{x:0,y:yy-13,width:W,height:26,fill:bg,opacity:.96});
     text(labelsLayer,xx,yy,label,'middle','at-heavy');
     m.box={x:xx-measure(label)/2-4,y:yy-15,w:measure(label)+8,h:30};
   }else{
     for(const dir of [m.dir,-m.dir]){
       const tx=xx+dir*14,area={x:dir===1?tx:tx-m.width,y:yy-10,w:m.width,h:20};
       if(area.x<0||area.x+area.w>W||occupied.some(o=>overlap(o,area,1)))continue;
       occupied.push(area);m.box=area;
       text(labelsLayer,tx,yy,label,dir===1?'start':'end',isSel?'at-lab at-heavy':'at-lab').setAttribute('opacity',lit?1:.50);
       break;
     }
   }
   const region=m.box?{x:Math.min(xx-17,m.box.x),y:yy-step/2,w:Math.max(xx+17,m.box.x+m.box.w)-Math.min(xx-17,m.box.x),h:step}:{x:xx-16,y:yy-16,w:32,h:32};
   dualHits.push({...region,m});
   sv(hits,'rect',{x:region.x,y:region.y,width:region.w,height:region.h,fill:'transparent','data-chart-hit':key.id,'data-lane':m.band,class:'cursor-interaction'});
 }
 plot.setAttribute('aria-label','Prirodne pojave, vrijeme radnje i zapisa. '+dualMarks.map(m=>m.label).join(', '));
}
function draw(){
 if(!W)return;
 if(mode==='dual')compareDraw();
 else networkDraw();
 $('zoom').textContent=(full/span).toLocaleString('hr-HR',{maximumFractionDigits:1})+'×';
 $('minus').disabled=span>=full-.1;
 $('plus').disabled=span<=minSpan+.01;
 $('prev').disabled=start<=begin+.1;
 $('next').disabled=start+span>=end-.1;
 positionPin();
}
function networkDraw(){
 if(!W)return;
 plot.replaceChildren();
 const defs=sv(plot,'defs',{}),clip=sv(defs,'clipPath',{id:'dvije-margine'});
 sv(clip,'rect',{x:0,y:top+1,width:W,height:bottom-top-2});
 for(const d of D)d.x=x(time(d.year));
 shown=D.filter(inRange);
 axes(sv(plot,'g',{}));
 const g=sv(plot,'g',{'clip-path':'url(#dvije-margine)'});
 if(selected?.range){
  const a=x(time(selected.range[0])),b=x(time(selected.range[1]));
  sv(g,'rect',{x:a,y:top,width:Math.max(1,b-a),height:bottom-top,fill:C(selected.group),opacity:.08});
  line(g,a,selected.y,b,selected.y,C(selected.group),6,.54);
 }
 routes(g);
 for(const d of shown)bubble(g,d);
 drawNames(g);
 if(!shown.length)text(g,W/2,(top+bottom)/2,'Nema čvorova u ovom razdoblju','middle','at-lab');
 const hit=sv(plot,'g',{'aria-hidden':'true'});
 for(const v of regions)sv(hit,'rect',{x:v.x,y:v.y,width:v.w,height:v.h,fill:'transparent',class:'cursor-interaction','data-period':v.d.a});
 $('range').textContent=regions.length?'Broj različitih tema u 500 godina':'Godine zapisa i prirodnih pojava';
 for(const d of shown)sv(hit,'circle',{cx:d.x,cy:d.y,r:matchMedia('(pointer:coarse)').matches?22:17,'data-chart-hit':d.id,fill:'transparent',class:'cursor-interaction'});
 for(const b of labels)sv(hit,'rect',{x:b.x,y:b.y,width:b.w,height:b.h,fill:'transparent',class:'cursor-interaction','data-label-hit':b.d.id});
 $('zoom').textContent=(full/span).toLocaleString('hr-HR',{maximumFractionDigits:1})+'×';
 $('minus').disabled=span>=full-.1;
 $('plus').disabled=span<=minSpan+.01;
 $('prev').disabled=start<=begin+.1;
 $('next').disabled=start+span>=end-.1;
 plot.setAttribute('aria-label','Mreža od '+date(year(start))+' do '+date(year(start+span))+' · '+shown.map(d=>d.label).join(', '));
}
function dialDomain(){
 cut=mode==='dual'?-4000:-2200;ratio=mode==='dual'?8:16;
 begin=time(minYear);full=end-begin;minSpan=full/140;
 start=begin;span=full;
}
let minSpan=full/140;
function bounds(s,r){
 const q=clamp(r,minSpan,full);
 return [clamp(s,begin,end-q),q];
}
function hideTip(){tip.hidden=true;hover=null}
function view(s,r,animate=false){
 hideTip();cancelAnimationFrame(viewFrame);
 const [ns,nr]=bounds(s,r);
 const dt=animate?speed():0;
 if(!dt){start=ns;span=nr;draw();return}
 const old=start,os=span,t0=performance.now();
 function tick(t){
   const p=clamp((t-t0)/dt,0,1),e=1-(1-p)**3;
   start=old+(ns-old)*e;span=os+(nr-os)*e;
   draw();if(p<1)viewFrame=requestAnimationFrame(tick);
 }
 viewFrame=requestAnimationFrame(tick);
}
function zoom(factor,px,animate=true){
 const p=clamp((px-L)/(R-L),0,1),r=clamp(span/factor,minSpan,full);
 view(start+(span-r)*p,r,animate);
}
function forItems(items){
 const tt=items.map(d=>time(d.year)),lo=Math.min(...tt),hi=Math.max(...tt);
 const r=Math.max(520,(hi-lo)*1.28);
 view((lo+hi-r)/2,r,true);
}
function home(){
 unpin();selected=null;bin=null;chosen=-1;info();view(begin,full,true);
}
function showBin(v){
 unpin();bin=v;selected=null;chosen=-1;info();
 const u=time(v.a),z=time(v.b);
 view(u-80,z-u+160,true);
}
function selectNet(k){
 unpin();
 if(k<0){home();return}
 chosen=k;bin=null;selected=null;info();
 forItems([...topics[k].items]);
}
function unpin(){
 pin=null;pinWhere=null;$('pin').hidden=true;
}
function positionPin(){
 const pop=$('pin');
 if(!pin||mode==='sumer'){pop.hidden=true;return}
 const targets=mode==='dual'?dualMarks.filter(m=>m.set.includes(pin)):shown.filter(z=>z===pin);
 const dot=targets.find(m=>m.band===pinWhere)||targets[0];
 if(!dot){pop.hidden=true;return}
 pop.hidden=false;
 const h=pop.offsetHeight,w=pop.offsetWidth,yy=dot.y;
 pop.style.left=clamp(dot.x-w/2,4,Math.max(4,W-w-4))+'px';
 pop.style.top=clamp(yy>h+26?yy-h-19:yy+19,2,Math.max(2,H-h-4))+'px';
}
function showPin(d,band){
 pin=d;pinWhere=band;
 $('pinhead').textContent=d.id==='pan'?'Pandorina kutija':d.label;
 $('pindate').textContent=d.kind==='geo'?d.when:d.story?d.story.when+' → '+d.when:d.when;
 $('pindesc').textContent=d.description;
 $('pinsrc').textContent=d.source;
 positionPin();
}
function chooseCompare(d,band=null,move=false){
 if(!d){home();return}
 unpin();hideTip();selected=d;bin=null;chosen=-1;
 info();
 const place=band===1&&d.story?d.story.lo:d.year;
 if(move&&(x(time(place))<L||x(time(place))>R))view(begin,full,false);
 else draw();
 showPin(d,band);
}
function pick(d,move=false,band=null){
 if(mode==='dual'){chooseCompare(d,band,move);return}
 hideTip();
 if(!d){home();return}
 if(selected===d&&!move&&pin){unpin();selected=null;info();draw();return}
 unpin();
 selected=d;chosen=-1;bin=null;
 info();
 if(move&&!inRange(d))view(time(d.year)-span/2,span,true);
 else draw();
 showPin(d,band);
}
function setMode(next,d=null){
 cancelAnimationFrame(viewFrame);
 unpin();hideTip();mode=next;
 for(const m of ['dual','net','sumer'])$(m).setAttribute('aria-pressed',m===next);
 $('main').hidden=next==='sumer';$('sum').hidden=next!=='sumer';
 if(next==='sumer'){
   if(d&&special(d))sumPick(d.id);
   return;
 }
 const dual=next==='dual';
 $('themer').hidden=dual;$('tolerance').hidden=!dual;$('scope').hidden=!dual;
 $('rule').hidden=!dual;$('old').hidden=dual;$('rank').hidden=!dual;
 $('key').hidden=dual;$('range').hidden=dual;
 $('peak').textContent=dual?'Podudarnosti':'Najviše sjecišta';
 $('all').textContent=dual?'Obje crte':'Cijela crta';
 dialDomain();selected=d;chosen=-1;bin=null;info();layout();
 if(d)showPin(d,null);
}
function focusDates(ds){
 unpin();
 const lo=Math.min(...ds.map(z=>time(z[0]))),hi=Math.max(...ds.map(z=>time(z[1])));
 const delta=Math.max(440,(hi-lo)*1.44);
 view((lo+hi-delta)/2,delta,true);
}
function focusHazard(d,withBooks=false){
 selected=d;hideTip();info();
 const r=ranking().find(o=>o.d===d);
 const dates=[d.range||[d.year,d.year],...(r?.ms||[]).map(s=>[s.lo,s.hi])];
 if(withBooks)for(const s of r?.ms||[])for(const b of s.set)dates.push([b.year,b.year]);
 focusDates(dates);
}
function dualInfo(){
 const result=ranking(),n=result[0].ms.length,winners=result.filter(z=>z.ms.length===n);
 const title=n===0?'Bez podudarnosti u odabranom rasponu.':n===1?(winners.length===1?'Jedna vremenska podudarnost · ':'Po jedna vremenska podudarnost · ')+winners.map(z=>z.d.label).join(', '):'Najviše podudarnosti ('+n+') · '+winners.map(z=>z.d.label).join(', ');
 lead.textContent=selected&&special(selected)?'Šurupak · Starost nanosa i sačuvanih zapisa. Datum potopa iz pjesme ostaje otvoren.':title;
 $('peak').disabled=!n;
 const rank=$('rank');rank.replaceChildren();
 const d=selected,wrap=$('info');wrap.replaceChildren();choices.value=d?d.id:'';
 const body=add(wrap,'div','at-rows');
 $('foot').textContent='Romb = prirodna pojava · Krug = radnja · Kvadrat = zapis · Prazan krug = okvir priče · Zeleno = povijesno svjedočanstvo · Isprekidano = blizina datuma';
 if(d){
   add(body,'h3','',d.id==='pan'?'Pandorina kutija':d.label);
   if(d.kind==='geo'){
     add(body,'div','text-small',d.when);
   }else{
     const rel=d.story?.when||undated[d.id]||'Godina radnje nije poznata.';
     add(body,'div','',rel+' → '+d.when);
     if(d.story)add(body,'div','text-small',d.story.note);
   }
   add(body,'div','',d.description);
   add(body,'div','text-small at-refs',d.source);
   const direct=add(body,'div','at-act');
   if(d.story)button(direct,'Radnja i zapis',()=>focusDates([[d.story.lo,d.story.hi],d.range||[d.year,d.year]]));
   if(d.kind==='geo')button(direct,'Približi pojavu',()=>focusHazard(d));
   if(special(d)){
     button(direct,'Sumer prije potopa',()=>setMode('sumer',d));
     button(direct,'Nanos i zapisi',()=>focusDates([[-2850,-650]]));
   }
   if(['unas','star','atum','turin','west','famine'].includes(d.id)){
     for(const o of seq('unas star atum turin west famine'))if(o!==d)button(direct,o.label,()=>pick(o,true));
   }
   if(d.story)for(const o of d.story.set)if(o!==d)button(direct,o.label,()=>pick(o,true));
   button(direct,'Veze u mreži',()=>setMode('net',d));
   button(direct,'Ukloni odabir',home);
   const candidates=d.kind==='geo'?timelines.filter(s=>fits(d,s)&&gap(d,s)<=tolerance&&s.kind==='myth').map(s=>[d,s]):d.story&&d.story.kind==='myth'?hazards.filter(o=>fits(o,d.story)&&gap(o,d.story)<=tolerance).map(o=>[o,d.story]):[];
   if(candidates.length&&(!selected||selected.kind!=='geo'||hazards.includes(selected))){
     for(const [o,s] of candidates){
       const act=add(body,'div','at-act');
       button(act,d.kind==='geo'?s.label:regionName(o),()=>pick(d.kind==='geo'?s.d:o,true));
       add(act,'span','text-small','Razmak · '+duration(o,s));
       add(body,'div','text-small',geoNote(o,s));
     }
   }else if(d.story?.kind==='myth'){
     const near=hazards.filter(h=>fits(h,d.story)).sort((a,b)=>gap(a,d.story)-gap(b,d.story))[0];
     add(body,'div','text-small',near?'Najbliži datum izvan odabranog raspona · '+regionName(near)+' ('+duration(near,d.story)+')':'Nema nalaza iz iste regije u ovom izboru.');
   }
   if(d.story&&['atl','eden'].includes(d.id)){
     const v=add(body,'div','at-act');
     add(v,'span','text-small','Istodobne dugotrajne promjene');
     for(const o of seq('ice gulf dog'))if(gap(o,d.story)===0)button(v,o.label,()=>pick(o,true));
   }
 }else{
   add(body,'h3','',n?'Vremenska blizina i mjesto':'Bez podudarnosti u zadanom rasponu');
   if(n){
     const a=add(body,'div','at-act');
     for(const v of winners)button(a,regionName(v.d)+' · '+v.ms.length,()=>focusHazard(v.d,true));
     const b=winners[0];
     add(body,'div','',b.d.id==='nile'&&b.ms.length===2&&b.ms.some(o=>o.id==='noa')?'Oko 2200. pr. Kr. Nil se slabije izlijevao. Noin potop i Yuova poplava po odabranim su računima vremenski blizu, ali opisuju višak vode.':b.d.id==='thera'?geoNote(b.d,b.ms[0]):'Bliski datumi mogu pripadati različitim mjestima i različitim vrstama katastrofa.');
   }else add(body,'div','','Povijesni zapisi o Vezuvu i slabom Suncu broje se odvojeno od predaja.');
   const v=add(body,'div','at-act');
   for(const id of ['king','unas','atum','yu','paros','atl'])button(v,get(id).label,()=>pick(get(id),true));
 }
 add(rank,'h3','at-sub','Razmak između predaje i prirodne pojave');
 add(rank,'div','text-small at-lead','Predaje ('+timelines.filter(t=>t.kind==='myth').length+') i prirodne pojave ('+hazards.length+') · '+(tolerance?'do '+tolerance+' godina':'samo preklapanje'));
 const table=add(rank,'table','table table-sm');table.hidden=!n;
 const hdr=add(add(table,'thead'),'tr');
 for(const v of ['Prirodna pojava','Predaja','Razmak'])add(hdr,'th','',v);
 const tbody=add(table,'tbody');
 for(const v of result.filter(z=>z.ms.length)){
   for(const s of v.ms){
      const row=add(tbody,'tr');
      const n1=add(row,'td'),n2=add(row,'td');
      button(n1,regionName(v.d),()=>focusHazard(v.d,true));
      add(n1,'div','text-small',v.d.range?interval(...v.d.range):'oko '+date(v.d.year));
      button(n2,s.label,()=>pick(s.d,true,1));
      add(n2,'div','text-small',s.when);
      add(row,'td','text-small tabular-nums',duration(v.d,s));
   }
 }
 if(!n)add(rank,'div','text-small','Nijedna od šest predaja nije unutar odabranog razmaka.');
 const controls=add(rank,'div','at-act');
 add(controls,'strong','text-small','Povijesna svjedočanstva');
 for(const o of seq('plin proc'))button(controls,o.label+' · '+o.story.lo+'.',()=>pick(o,true));
 const missing=add(rank,'details','at-more');
 const us=D.filter(o=>!o.story&&o.kind==='text');
 add(missing,'summary','cursor-interaction','Predaje bez godine radnje ('+us.length+')');
 const u=add(missing,'div','at-block');
 for(const o of us){
   const a=add(u,'div','at-act');button(a,o.label,()=>pick(o,true));
   add(a,'span','text-small',undated[o.id]||'Bez kalendarske godine');
 }
}
function info(){
 if(mode==='dual'){dualInfo();return}
 if(mode==='sumer')return;
 lead.textContent=oldLead;$('peak').disabled=false;
 const wrap=$('info');
 wrap.replaceChildren();
 const body=add(wrap,'div','at-rows');
 const foot=$('foot');
 themes.value=chosen<0?'':String(chosen);
 choices.value=selected?selected.id:'';
 const nameButtons=(title,items)=>{
   const a=add(body,'div','at-act');
   add(a,'span','text-small at-refs',title);
   for(const d of items)button(a,d.label,()=>pick(d,true));
 };
 if(selected){
   const d=selected,when=d.kind==='geo'?'Pojava':d.kind==='idea'?'Pretpostavka':'Zapis';
   const row=add(body,'div','at-act');
   add(row,'h3','',d.id==='pan'?'Pandorina kutija':d.label);
   add(row,'span','text-small',when+' · '+d.when);
   add(body,'div','',d.description);
   add(body,'div','text-small at-refs',d.source);
   const a=add(body,'div','at-act');
   add(a,'span','text-small at-refs','Teme');
   for(const k of d.tt)button(a,topics[k].title,()=>selectNet(k));
   nameButtons('Izravne veze',[...d.adj].sort((a,b)=>a.year-b.year));
   const actions=add(body,'div','at-act');
   button(actions,'Približi čvor',()=>{const r=clamp(span*.42,minSpan,full);view(time(d.year)-r/2,r,true)});
   button(actions,'Prikaži sve njegove veze',()=>forItems([d,...d.adj]));
   button(actions,'Na dvije crte',()=>setMode('dual',d));
   if(special(d))button(actions,'Sumer prije potopa',()=>setMode('sumer',d));
   button(actions,'Ukloni odabir',()=>{unpin();selected=null;info();draw()});
   foot.textContent=d.label+' · '+d.when+' · Broj tema '+d.tt.size+' · Izravne veze ('+d.adj.size+')';
 }else if(chosen>=0){
   const t=topics[chosen];
   add(body,'h3','',t.title);
   add(body,'div','',t.summary);
   add(body,'div','text-small at-refs',t.source);
   nameButtons('Čvorovi',[...t.items].sort((a,b)=>a.year-b.year));
   if(t.rows.length){
     const more=add(body,'details');add(more,'summary','cursor-interaction','Pojedinosti iz izvorne mreže');
     const grid=add(more,'div','at-block text-small');
     for(const [title,sub,detail] of t.rows.flat()){
       const r=add(grid,'div');add(r,'strong','',title+' · '+sub);add(r,'div','',detail);
     }
   }
   foot.textContent='Tema '+(chosen+1)+' od '+topics.length+' · Broj čvorova '+t.items.size+' · Blijede linije prikazuju ostale teme.';
 }else if(bin){
   add(body,'h3','',interval(bin.a,bin.b));
   add(body,'div','','Teme ('+bin.t.size+') · Izvori ('+bin.w.size+') · Čvorovi ('+bin.v.length+')');
   nameButtons('U ovom razdoblju',bin.v);
   const details=add(body,'details');
   add(details,'summary','cursor-interaction','Sve teme u razdoblju ('+bin.t.size+')');
   const topicsHere=add(add(details,'div','at-block'),'div','at-act');
   for(const k of [...bin.t].sort((a,b)=>a-b))button(topicsHere,topics[k].title,()=>selectNet(k));
   const near=add(body,'div','at-act');
   add(near,'span','text-small at-refs','Druga razdoblja');
   for(const v of ordered.filter(x=>x!==bin).slice(0,3))button(near,interval(v.a,v.b),()=>showBin(v));
   foot.textContent=interval(bin.a,bin.b)+' · Priče iz istog djela računaju se kao jedan izvor.';
 }else{
   foot.textContent='Broj u krugu = broj tema · Puna točka = jedna tema · Romb = prirodna pojava · Kvadrat = hipoteza · Isprekidana linija = nesigurna veza';
   add(body,'h3','','Najviše zajedničkih tema');
   const lead=add(body,'div','at-act');
   for(const d of topNodes.filter(d=>d.tt.size>=topNodes[2].tt.size).slice(0,6))button(lead,d.label+' · '+d.tt.size,()=>pick(d,true));
   add(body,'div','text-small at-refs','Položaj označava vrijeme zapisa ili nalaza. Linije pokazuju srodne motive, bez pretpostavke da se radi o istom događaju.');
 }
}
function screen(e){
 const r=plot.getBoundingClientRect();
 return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};
}
function hit(p,coarse=false){
 if(mode==='dual'){
   const found=dualHits.filter(b=>p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h);
   return found.sort((a,b)=>Math.abs(a.m.x-p.x)-Math.abs(b.m.x-p.x))[0]?.m;
 }
 const region=regions.find(b=>p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h);
 if(region)return region.d;
 const label=labels.find(b=>p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h);
 if(label)return label.d;
 let dist=coarse?23:18,match=null;
 for(const d of shown){
   const dis=Math.hypot(p.x-d.x,p.y-d.y);
   if(dis<=dist){match=d;dist=dis}
 }
 return match;
}
function showTip(p){
 if(pin&&!$('pin').hidden){hideTip();return}
 const d=hit(p);
 if(d===hover)return;
 if(!d){hideTip();return}
 hover=d;
 tip.replaceChildren();
 if(mode==='dual'){
   add(tip,'div','',d.label);
   add(tip,'div','text-small',timeTag(d.key));
   if(d.key.story)add(tip,'div','text-small',d.key.story.note);
   else add(tip,'div','text-small',d.key.description);
 }else if(d.isBin){
   add(tip,'div','',interval(d.a,d.b));
   add(tip,'div','text-small','Teme ('+d.t.size+') · Izvori ('+d.w.size+') · Čvorovi ('+d.v.length+')');
 }else{
   add(tip,'div','',d.label+' · '+d.when);
   add(tip,'div','text-small',d.source);
   add(tip,'div','text-small','Teme ('+d.tt.size+') · Izravne veze ('+d.adj.size+')');
 }
 tip.hidden=false;
 tip.style.left=clamp((d.isBin?p.x:d.x)-tip.offsetWidth/2,4,W-tip.offsetWidth-4)+'px';
 tip.style.top=(d.isBin?60:d.y>tip.offsetHeight+26?d.y-tip.offsetHeight-20:d.y+20)+'px';
}
const touches=new Map();
let drag=null;
const fingers=()=>{
 const [a,b]=touches.values();return {center:(a.x+b.x)/2,length:Math.max(Math.hypot(a.x-b.x,a.y-b.y),6)};
};
plot.addEventListener('pointerdown',e=>{
 if(e.button!==0)return;
 cancelAnimationFrame(viewFrame);hideTip();
 const p=screen(e);touches.set(e.pointerId,p);
 plot.setPointerCapture(e.pointerId);
 if(touches.size===1)drag={from:p,start,span,moved:false};
 if(touches.size===2){const f=fingers();drag={moved:true,length:f.length,anchor:inv(f.center),span}}
});
plot.addEventListener('pointermove',e=>{
 const p=screen(e);
 if(!touches.has(e.pointerId)){if(e.pointerType==='mouse'&&!touches.size)showTip(p);return}
 touches.set(e.pointerId,p);
 if(touches.size===2&&drag.length){
   const f=fingers(),r=clamp(drag.span*drag.length/f.length,minSpan,full);
   view(drag.anchor-(f.center-L)*r/(R-L),r);
 }else if(touches.size===1&&drag.from){
   const dx=p.x-drag.from.x;
   if(Math.hypot(dx,p.y-drag.from.y)>5)drag.moved=true;
   if(drag.moved){plot.classList.add('at-moving');view(drag.start-dx*drag.span/(R-L),drag.span)}
 }
});
function endDrag(e){
 if(!touches.has(e.pointerId))return;
 const p=screen(e);touches.delete(e.pointerId);
 if(!touches.size){
   if(drag&&!drag.moved&&e.type==='pointerup'){
     const d=hit(p,e.pointerType!=='mouse');
     if(d?.isBin)showBin(d);else if(d)pick(mode==='dual'?d.key:d,false,d.band);else if(active()){unpin();selected=null;chosen=-1;bin=null;info();draw()}
   }
   drag=null;plot.classList.remove('at-moving');
 }else if(touches.size===1)drag={from:[...touches.values()][0],moved:true,start,span};
}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])plot.addEventListener(ev,endDrag);
plot.addEventListener('pointerleave',hideTip);
plot.addEventListener('wheel',e=>{
 if(touches.size)return;
 const p=screen(e);
 if(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)){
   if(span<full){e.preventDefault();view(start+(e.deltaX||e.deltaY)*span/(R-L),span)}
   return;
 }
 const d=e.deltaY*(e.deltaMode===1?16:1);
 if(!d||d>0&&span>=full-.1&&!e.ctrlKey||d<0&&span<=minSpan+.01&&!e.ctrlKey)return;
 e.preventDefault();zoom(Math.exp(-clamp(d,-140,140)*(e.ctrlKey?.012:.0035)),p.x,false);
},{passive:false});
choices.addEventListener('change',()=>pick(index.get(choices.value),true));
themes.addEventListener('change',()=>selectNet(themes.value===''?-1:Number(themes.value)));
const anchor=()=>mode==='dual'?(dualMarks.find(m=>m.set.includes(selected)&&(pinWhere==null||pinWhere===m.band))?.x??W/2):selected&&inRange(selected)?selected.x:W/2;
$('plus').onclick=()=>zoom(1.65,anchor());
$('minus').onclick=()=>zoom(1/1.65,anchor());
$('prev').onclick=()=>view(start-span*.35,span,true);
$('next').onclick=()=>view(start+span*.35,span,true);
$('all').onclick=home;
$('peak').onclick=()=>mode==='dual'?focusHazard(ranking()[0].d,true):showBin(peak);
$('close').onclick=unpin;
$('pin').addEventListener('click',e=>e.stopPropagation());
root.addEventListener('keydown',e=>{if(e.key==='Escape')unpin()});
for(const next of ['dual','sumer','net'])$(next).onclick=()=>setMode(next,next==='sumer'?null:mode==='sumer'?get('king'):selected);
$('egypt').onclick=()=>pick(get('star'),true);
$('sumdates').onclick=()=>{setMode('dual',get('king'));focusDates([[-2850,-650]])};
$('same').onchange=$('eps').onchange=()=>{tolerance=Number($('eps').value);unpin();selected=null;info();view(begin,full,true)};
const resize=new ResizeObserver(()=>{if(panel.clientWidth&&Math.abs(panel.getBoundingClientRect().width-W)>=1)requestAnimationFrame(layout)});
resize.observe(panel);
root.addEventListener('open-event',e=>{
  const d=index.get(e.detail);
  if(d)setMode('dual',d);
});
setMode('dual');
document.fonts.ready.then(layout);
})();
