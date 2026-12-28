const exhibits=[
 ['gil','Mezopotamija','Ep o Gilgamešu','7. st. pr. Kr.','Utnapištim pripovijeda Gilgamešu kako je preživio potop. Tri ptice otkrivaju mu je li se voda povukla.','Niniva'],
 ['ziu','Sumer','Ziusudra','oko 1650. pr. Kr.','Sedam dana i sedam noći veliki brod plovi kroz oluju. Kada zasja Sunce, Ziusudra otvara prozor.','Nipur'],
 ['unas','Egipat','Unas i Oziris','oko 2350. pr. Kr.','U kraljevoj grobnoj odaji svećenik poziva Unasa da sjedne na prijestolje Ozirisa.','Sakara'],
 ['fire','Grčka','Prometej','oko 700. pr. Kr.','Zeus je sakrio vatru. Prometej je krade u šupljoj stabljici i odnosi ljudima.','Grčka'],
 ['war','Indija','Krišna i Arđuna','400. pr. Kr. – 400. po. Kr.','Uoči bitke na Kurukšetri Arđuna se pita treba li se boriti protiv svojih rođaka. Krišna mu govori o dužnosti.','Kurukšetra'],
 ['birds','Nordijske predaje','Odinovi gavrani','oko 1220.','Dva gavrana svakoga jutra odlijeću u svijet. Kad se vrate, Odinu donose vijesti.','Island'],
 ['azt','Srednja Amerika','Četvrto sunce','1558.','Potop završava četvrto doba svijeta. Tata i Nene nalaze zaklon u izdubljenom deblu.','Središnji Meksiko']
];
const chapters=[
 ['king','Sumer prije potopa','Pet gradova. Osam kraljeva. Jedna priča o tome kako je kraljevska vlast sišla s neba i što je ostalo nakon velike vode.','Eridu','Kraljevi Sumera','Sumer prije potopa','eridu'],
 ['gil','Ptice nakon potopa','Golubica i lastavica vraćaju se na brod. Gavran ostaje vani. Četiri zapisa pripovijedaju kako su ptice pronašle kopno.','Niniva','Veliki potop','Ptice nakon potopa','niniva'],
 ['star','Među zvijezdama','Na zidovima Unasove piramide kralj opisuje kako ga Atum prima za ruku i vodi među neprolazne zvijezde.','Sakara','Egipatski bogovi','Piramide i božanski preci','sakara'],
 ['fire','Prometejeva vatra','Prometej donosi ljudima skrivenu vatru. U kineskoj predaji Suiren do istoga dara dolazi bušenjem drveta.','Grčka','Dar vatre','Kako su ljudi dobili vatru','grcka'],
 ['rag','Ragnarök','Nakon posljednje bitke, ognja i potonuća zemlja ponovno izranja iz mora. Tko preživljava kraj svijeta?','Island','Nordijski svijet','Odin, Thor, Loki i sudbina bogova','island']
];
const objectImage=i=>`<span class="object o${i}" role="img" aria-label="Umjetnička interpretacija · ${exhibits[i][1]}"></span>`;
const scene=i=>`<span class="scene s${i}" aria-hidden="true"></span>`;
const mark=()=>`<svg viewBox="0 0 44 44" width="39" height="39" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${[
 '<circle cx="22" cy="22" r="18"/><ellipse cx="22" cy="22" rx="8" ry="18" transform="rotate(32 22 22)"/><path d="M7 12Q16 26 37 32M6 29C15 36 36 23 41 10"/><circle cx="37" cy="12" r="3" fill="currentColor"/>',
 '<path stroke-width="3" d="M4 40V21a18 18 0 0 1 36 0v19M11 40V21a11 11 0 0 1 22 0v19M18 40V21a4 4 0 0 1 8 0v19"/>',
 '<circle cx="22" cy="22" r="16"/><circle cx="22" cy="22" r="13" stroke-dasharray="1 3"/><path d="M22 0l3 18 18 4-18 3-3 18-3-18-18-3 18-4z"/><path d="M7 7l30 30M37 7 7 37"/>'
 ][variant-1]}</svg>`;
let slide=0,autoTimer=null;
function mast(){
 const menus=[
  [['home','Globus','globe'],['time','Vremenska crta','time'],['net','Mreža','net'],['topics','Teme','layers'],['catalog','Zbirka','book']],
  [['home','Izložba'],['map','Karta'],['time','Vrijeme'],['topics','Motivi'],['people','Ljudi'],['catalog','Zbirka']],
  [['home','Priče'],['map','Karta svijeta'],['time','Vremenska crta'],['net','Veze'],['catalog','Zbirka']]
 ][variant-1];
 document.querySelector('header').innerHTML=btn('home','Početna',mark()+'Atlas predaja','brand')+
 `<nav aria-label="Glavni izbornik">${menus.map(([k,name,sym])=>btn(k,name,(sym?ic(sym,17):'')+name,k==='home'?'selected':'')).join('')}</nav>
 <div class="tools">${btn('catalog','Pretraži',ic('search',21)+'<span>Pretraži</span><kbd>/</kbd>','search')}
 ${ib('saved','Spremljeno','save')+ib('about','O atlasu','info')}</div>`;
}
function stopAuto(){
 $('atlas')?.pause?.();clearInterval(autoTimer);autoTimer=null;
 if($('autoplay')){$('autoplay').innerHTML=ic('play');$('autoplay').setAttribute('aria-label','Pokreni obilazak')}
}
function toggleAuto(){
 if(autoTimer){stopAuto();return}
 window.scrollTo(0,0);
 autoTimer=setInterval(()=>switchSlide(slide+1,true),8500);
 $('autoplay').innerHTML=ic('pause');$('autoplay').setAttribute('aria-label','Zaustavi obilazak')
}
function switchSlide(i,playing=false){
 if(!playing){stopAuto();window.scrollTo(0,0)}
 const length=variant===2?exhibits.length:chapters.length;
 slide=(i+length)%length;
 current=(variant===2?exhibits:chapters)[slide][0];
 if(variant===2)museum();else story();
 const rail=$('gallery'),active=rail.querySelector('.active');
 if(active)rail.scrollTo({left:active.offsetLeft+active.offsetWidth/2-rail.clientWidth/2,behavior:'instant'});
}
function museum(){
 const [id,region,name,date,intro,site]=exhibits[slide],d=by[id];
 const motif=edges(d).find(e=>['Sumer prije potopa','Piramide i božanski preci','Kako su ljudi dobili vatru','Ptice nakon potopa','Mahabharata · rat i more','Ptice kao glasnici'].includes(themes[e.k].title))||edges(d)[0];
 main.innerHTML=`<section class="galleryHero">
  <div class="labelText">
   <div class="exNumber"><i></i>Izložba <span>/</span> ${pad(slide+1)} — ${pad(exhibits.length)}</div>
   <h1>${slide===0?'Ep o <br>Gilgamešu':name}</h1>
   <div class="meta">${region}<i></i>${date}</div>
   <p>${intro}</p>
   ${actions(cta('node:'+id,'Otvori zapis','up')+bookmark(d))}
  </div>
  <div class="artifact">
   <div class="halo"></div><div class="halo ring"></div>
   ${btn('image:'+id,'Povećaj ilustraciju',objectImage(slide),'artFocus')}
   ${ib('image:'+id,'Povećaj ilustraciju','focus','zoomObject')}
   <small>Umjetnička interpretacija</small>
  </div>
  <div class="indexCard">
    ${btn('map:'+id,'Prikaži kartu',ic('pin')+`<span><small>Lokacija</small><b>${site}</b></span>`+ic('up',16))}
    ${btn('net:'+id,'Otvori mrežu',ic('net')+`<span><small>Poveznice</small><b>${edges(d).length} ${edges(d).length===1?'veza':edges(d).length>4?'veza':'veze'}</b></span>`+ic('up',16))}
    ${btn('topic:'+motif.k,'Istraži motiv',ic('layers')+`<span><small>Motiv</small><b>${themes[motif.k].title}</b></span>`+ic('up',16))}
  </div>
 </section>
 <section class="curation">
 <div class="shelf"><h2>Istraži zbirku</h2><div class="hair"></div>
 ${ib('slide:'+(slide-1),'Prethodni izložak','left')+ib('slide:'+(slide+1),'Sljedeći izložak','arrow')}</div>
 <div id="gallery">${exhibits.map(([key,place],i)=>btn('slide:'+i,place,objectImage(i)+`<span>${place}</span>`,i===slide?'active':'')).join('')}</div>
 </section>`;
}
function story(){
 const [id,name,intro,place,sub,topicName,loc]=chapters[slide],d=by[id];
 const k=themes.findIndex(t=>t.title===topicName);
 main.innerHTML=`<div class="backdrop">${scene(slide)}</div>
 <section class="chapter">
 <div class="chLabel"><span></span>Poglavlje ${['I','II','III','IV','V'][slide]}</div>
 <h1>${['Sumer prije<br><em>potopa</em>','Ptice nakon<br><em>potopa</em>','Među<br><em>zvijezdama</em>','Prometejeva<br><em>vatra</em>','Ragnarök'][slide]}</h1>
 <p>${intro}</p>
 <div class="actions">${cta('topic:'+k,'Istraži priču')+btn('route:'+k,'Otvori kartu',ic('globe',20)+'Na karti','textMap')}</div>
 </section>
 ${btn('loc:'+loc,place,`<span class="beacon"><i></i></span><span>${place} ${ic('up',15)}</span>`,'beaconLabel b'+slide)}
 <section class="stories">
 <div class="shelf"><span>Odabrane priče</span><div class="hair"></div>
 <b>${pad(slide+1)} <span>/ ${pad(chapters.length)}</span></b>
 ${ib('slide:'+(slide-1),'Prethodno poglavlje','back')}<button class="icon" id="autoplay" data-do="auto" aria-label="${autoTimer?'Zaustavi obilazak':'Pokreni obilazak'}">${ic(autoTimer?'pause':'play',17)}</button>${ib('slide:'+(slide+1),'Sljedeće poglavlje','next')}</div>
 <div id="gallery">${chapters.map(([key,t,_,p,short],i)=>btn('slide:'+i,t,scene(i)+`<span class="chapterName"><small>${pad(i+1)}</small>${short}</span>`,i===slide?'active':'')).join('')}</div></section>
 <section class="notes"><div>${tag('Izvori poglavlja')}<h2>${name}</h2><p>${themes[k].summary}</p>
 ${actions(chip('node:'+id,'Zapis','book')+chip('time:'+id,'Vrijeme','time')+chip('net:'+id,'Poveznice','net')+bookmark(d))}</div>
 <div>${themeNodes[k].map(item).join('')}</div></section>`;
}
function start(){
 mast();
 if(variant===1){
  current='gil';main.innerHTML='<section id="atlas"></section>';closeHero=planet($('atlas'),by.gil,true);
 }else switchSlide(0);
}
window.addEventListener('keydown',e=>{
 if(drawer.open||variant===1||e.altKey||e.ctrlKey)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')switchSlide(slide+(e.key==='ArrowRight'?1:-1))
});
