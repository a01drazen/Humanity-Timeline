// Kartica odabranoga čvora. Ista je u svim prikazima.
function opisVeze(v,od){
  const d=drugi(v,od);
  return h('li',{class:'veza '+razred(v)},
    h('div',{class:'veza-glava'},znakCvora(d),veza(d.label,['veze',d.id]),h('span',{class:'tiho'},d.when)),
    h('p',{},v.opis),
    h('p',{class:'tiho sitno'},oznakaVeze(v),' · ',veza(motivi[v.motiv].title,['motivi',v.motiv])));
}
const razred=v=>({'potvrđeno':'potvrdeno',usporedba:'usporedba',otvoreno:'otvoreno'})[v.sigurnost];
const oznakaVeze=v=>h('span',{class:'vrsta '+razred(v)},h('i',{'aria-hidden':'true'}),X.vrsteVeza[v.vrsta]+' · '+X.sigurnosti[v.sigurnost]);
function vremena(d){
  const r=[];
  if(d.kind==='geo')r.push(['pojava',false,'Pojava',d.when]);
  else{
    if(d.radnja)r.push(['radnja',d.radnja.kind==='frame','Radnja',d.radnja.when,d.radnja.note]);
    else if(d.slijed)r.push(['radnja',true,'Radnja',d.slijed,'Izvor daje samo slijed, bez godine.']);
    r.push(['zapis',!d.primjerak,d.kind==='idea'?'Objava':'Zapis',d.when]);
    if(d.kind==='text')r.push(['zapis',false,'Primjerak',d.primjerak||X.kasnijiPrimjerci[d.id]||'Najstariji primjerak još nije upisan.']);
  }
  return h('dl',{class:'vremena'},r.map(([z,p,n,t,b])=>h('div',{},h('dt',{},znak(z,p),n),h('dd',{},t,b&&h('span',{class:'tiho sitno blok'},b)))));
}
const izvori=d=>h('div',{class:'izvor sitno'},h('p',{},h('strong',{},'Izvor'),' ',d.source),
  d.poveznice.length>0&&h('ul',{},d.poveznice.map(p=>h('li',{},h('a',{href:p.url,target:'_blank',rel:'noopener noreferrer'},p.naziv+' ↗'),p.napomena&&h('span',{class:'tiho'},' '+p.napomena)))));
let povratak=null;
function kartica(d){
  const k=$('kartica'),otvoreno=!k.hidden;
  if(!d){k.hidden=true;if(otvoreno&&povratak?.isConnected)povratak.focus({preventScroll:true});povratak=null;return}
  if(!otvoreno)povratak=document.activeElement;
  const pr=sada.prikaz;
  if(pr!=='presjek')k.classList.remove('slijeva');
  k.replaceChildren(
    h('div',{class:'kartica-glava'},
      h('div',{},h('p',{class:'tiho sitno'},d.puni+' · '+d.section),h('h2',{},d.label)),
      h('button',{type:'button',class:'zatvori','aria-label':'Zatvori karticu',onclick:zatvoriKarticu},'×')),
    h('div',{class:'kartica-tijelo'},
      vremena(d),h('p',{},d.description),
      h('div',{class:'skokovi'},
        pr!=='karta'&&d.mjesta.length>0&&veza('Na karti',['karta',d.id],'gumb'),
        pr!=='presjek'&&veza('U presjeku',['presjek',d.id],'gumb'),
        veza('Prati veze ('+new Set(d.veze.map(v=>drugi(v,d))).size+')',['veze',d.id],'gumb')),
      d.ljudi.length>0&&[h('h3',{},'Ljudi i bića'),h('p',{class:'niz'},d.ljudi.map(l=>veza(l.ime,['karta','',{osoba:l.ime}],'plocica')))],
      d.mjesta.length>0&&[h('h3',{},'Mjesta'),h('ul',{class:'mjesta'},d.mjesta.map(m=>h('li',{},znak(m.uloga,m.km>0),h('div',{},veza(m.naziv,['karta',d.id,{mjesto:m.naziv}]),h('span',{class:'tiho sitno blok'},ULOGE[m.uloga]+(m.km?', okvirno područje':'')+'. '+m.opis)))))],
      h('h3',{},'Motivi'),h('p',{class:'niz'},[...d.motivi].map(i=>veza(motivi[i].title,['motivi',i],'plocica'))),
      izvori(d)));
  k.hidden=false;k.scrollTop=0;
  k.querySelector('.kartica-tijelo').scrollTop=0;
}
function zatvoriKarticu(){idi(sada.prikaz,'',sada.filtri)}
