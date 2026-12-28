// Udaljenost između datirane predaje i prirodne pojave, u godinama.
const razmak=(d,r)=>Math.max(0,red(r.lo)-red(d.raspon[1]),red(d.raspon[0])-red(r.hi));
const istaRegija=(d,r)=>A.kronologija.sameArea.some(([a,b])=>a===d.id&&b===r.cvorovi[0].id);
const U={d:null,r:null};
prikazi.usporedba={
postavi(){$('prag').oninput=$('regija').onchange=()=>prikazi.usporedba.pokazi()},
pokazi(){
  const prag=+$('prag').value,regija=$('regija').checked;
  const pojave=A.kronologija.hazards.map(i=>po.get(i)).sort(poVremenu),predaje=radnje.filter(r=>r.kind==='myth').sort((a,b)=>a.lo-b.lo);
  const pogodak=(d,r)=>razmak(d,r)<=prag&&(!regija||istaRegija(d,r));
  const parovi=pojave.flatMap(d=>predaje.filter(r=>pogodak(d,r)).map(r=>[d,r]));
  $('prag-tekst').textContent=prag?'do '+prag+' godina':'samo preklapanje';
  $('u-sazetak').replaceChildren(h('strong',{},broj(parovi.length,['par','para','parova'])),' unutar praga, od '+pojave.length*predaje.length+' mogućih. Iz iste šire regije: '+parovi.filter(([d,r])=>istaRegija(d,r)).length+'.');
  if(!U.d){[U.d,U.r]=parovi.find(([d,r])=>istaRegija(d,r))||[pojave[0],predaje[0]]}
  $('matrica').replaceChildren(
    h('thead',{},h('tr',{},h('td'),predaje.map(r=>h('th',{scope:'col'},h('span',{},veza(r.label,['presjek',r.cvorovi[0].id])),h('small',{},(r.lo<0?'−':'')+Math.abs(r.lo)))))),
    h('tbody',{},pojave.map(d=>h('tr',{},h('th',{scope:'row'},veza(A.kronologija.flagNames[d.id]||d.label,['presjek',d.id]),h('small',{},(d.year<0?'−':'')+god(Math.abs(d.year)))),
      predaje.map(r=>{const g=razmak(d,r),p=pogodak(d,r);return h('td',{},h('button',{type:'button',class:(p?'blizu':'')+(istaRegija(d,r)?' regija':''),'aria-pressed':U.d===d&&U.r===r,'aria-label':d.label+' i '+r.label+', razmak '+g+' godina'+(istaRegija(d,r)?', ista šira regija':''),onclick:()=>{U.d=d;U.r=r;prikazi.usporedba.pokazi()}},tisuce(g)))})))));
  const n=X.napomene.find(([a,b])=>a===U.d.id&&U.r.cvorovi.some(d=>d.id===b)),g=razmak(U.d,U.r);
  $('u-opis').replaceChildren(h('h3',{},U.d.label+' i '+U.r.label),
    h('p',{},g?'Razmak je '+tisuce(g)+' godina.':'Razdoblja se preklapaju.',' ',n?n[2]:'Zajednička lokacija ili uzrok nisu utvrđeni.'),
    h('p',{class:'sitno tiho'},'Pojava: '+tocka(U.d.when)+'Radnja: '+tocka(U.r.when)+U.r.note),
    h('div',{class:'skokovi'},veza(U.d.label,['karta',U.d.id],'gumb'),veza(U.r.label,['karta',U.r.cvorovi[0].id],'gumb')));
}};

prikazi.sumer={
postavi(){
  const kralj=A.sumer.kings,zbroj=kralj.reduce((n,k)=>n+k.years,0),najdulji=Math.max(...kralj.map(k=>k.years)),opseg=red(ZADNJA)-red(PRVA);
  $('s-broj').textContent=tisuce(zbroj);
  $('s-uvod').textContent='godina vladavine pripisuje prizma WB 444 osmorici kraljeva prije potopa. Cijeli ovaj atlas, od otapanja leda do danas, pokriva oko '+tisuce(Math.round(opseg/100)*100)+' godina.';
  const opis=h('p',{class:'s-opis','aria-live':'polite'});
  const pokazi=k=>{opis.replaceChildren(h('strong',{},k.name+', '+k.city+'. '),k.note);for(const b of $('kraljevi').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.ime===k.name)};
  $('kraljevi').append(...kralj.map((k,i)=>h('li',{},h('button',{type:'button','data-ime':k.name,onclick:()=>pokazi(k)},
    h('span',{class:'s-ime'},k.name,h('small',{},k.city)),h('span',{class:'s-stup'},h('i',{style:'width:'+k.years/najdulji*100+'%'}),h('b',{},tisuce(k.years))),
    i>0&&kralj[i-1].city!==k.city&&h('span',{class:'skriveno'},'Vlast prelazi u drugi grad.')))));
  $('kraljevi').after(opis);pokazi(kralj.at(-1));
  $('prizori').append(...A.sumer.stories.map(p=>{const d=po.get(p.event);return h('li',{},h('h3',{},p.label),h('p',{class:'tiho sitno'},znakCvora(d),' '+d.label+' · '+d.when),h('p',{},d.description),veza('Prati veze',['veze',d.id]))}));
}};
prikazi.sumer.pokazi=()=>{};
