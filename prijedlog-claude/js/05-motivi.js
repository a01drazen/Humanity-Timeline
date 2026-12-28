// Motivi su popis malih vremenskih crta. Odabrani motiv čita se kao lanac čvorova i obrazloženih veza.
const x100=y=>uTraku(y)/10;
prikazi.motivi={
pokazi(odabir){
  const m=odabir===''?null:motivi[+odabir],k=$('motivi-tijelo');
  $('motivi-naslov').hidden=!!m;
  if(!m){
    k.replaceChildren(
      h('p',{class:'uvod'},'Svaka crta pokazuje kada su nastali zapisi i pojave koje motiv povezuje. Starije je lijevo.'),
      h('div',{class:'motivi-os','aria-hidden':'true'},h('span'),h('div',{},[PRVA,RUB,-2000,1,ZADNJA].map(y=>h('span',{style:'left:'+x100(y)+'%'},y<0?'−'+god(-y):String(y)))),h('span')),
      h('ul',{class:'motivi-popis'},motivi.map(t=>h('li',{},h('a',{href:adresa('motivi',t.i)},
        h('strong',{},t.title),
        h('span',{class:'crtica','aria-hidden':'true'},(()=>{const c=[...t.cvorovi].map(d=>x100(d.year));return h('i',{class:'raspon',style:'left:'+Math.min(...c)+'%;right:'+(100-Math.max(...c))+'%'})})(),[...t.cvorovi].map(d=>h('i',{class:'znak '+d.simbol,style:'left:'+x100(d.year)+'%'}))),
        h('span',{class:'tiho sitno'},broj(t.cvorovi.size,['čvor','čvora','čvorova'])+', '+broj(t.veze.length,['veza','veze','veza'])))))));
    return;
  }
  const naredni=motivi[(m.i+1)%motivi.length];
  k.replaceChildren(
    h('p',{},veza('‹ Svi motivi',['motivi'])),h('h2',{},m.title),h('p',{class:'uvod'},m.summary),
    h('div',{class:'skokovi'},veza('Prati motiv po karti',['karta','',{motiv:m.i}],'gumb glavni'),veza('Sljedeći motiv: '+naredni.title,['motivi',naredni.i],'gumb')),
    h('div',{class:'lanci'},m.nizovi.map(n=>h('ol',{class:'lanac'},n.ids.flatMap((d,i)=>[
      i>0&&h('li',{class:'spona '+razred(n.veze[i-1])},h('p',{},n.veze[i-1].opis),h('p',{class:'sitno tiho'},oznakaVeze(n.veze[i-1]))),
      h('li',{class:'karika'},znakCvora(d),h('div',{},veza(d.label,['veze',d.id]),h('span',{class:'tiho sitno blok'},d.when)))])))),
    m.rows.length>0&&h('details',{},h('summary',{},'Pojedinosti iz izvora'),h('div',{class:'pojedinosti'},m.rows.flat().map(([a,b,c])=>h('div',{},h('strong',{},a),h('span',{class:'tiho sitno blok'},b),h('p',{},c))))),
    h('p',{class:'sitno tiho'},'Izvori motiva: '+m.source));
}};

// Lokalna mreža: stariji zapisi lijevo, mlađi desno. Drugi korak je ispisan uz svaku vezu.
const trag=[];
prikazi.veze={
postavi(){
  const o=$('v-odabir');
  for(const g of A.postavke.groups){const p=h('optgroup',{label:g});p.append(...cvorovi.filter(d=>d.section===g).map(d=>new Option(d.label,d.id)));o.append(p)}
  o.onchange=()=>idi('veze',o.value);
  $('v-vrste').append(...Object.entries(X.vrsteVeza).map(([k,t])=>h('label',{},h('input',{type:'checkbox',checked:true,value:k,onchange:()=>prikazi.veze.pokazi(sada.odabir)}),t)));
  new ResizeObserver(()=>requestAnimationFrame(spojnice)).observe($('v-mreza'));
},
pokazi(odabir){
  const d=po.get(odabir)||[...cvorovi].sort((a,b)=>b.motivi.size-a.motivi.size)[0];
  $('v-odabir').value=d.id;
  const i=trag.indexOf(d);
  if(i>=0)trag.splice(i+1);else{if(trag.length&&!trag.at(-1).veze.some(v=>drugi(v,trag.at(-1))===d))trag.length=0;trag.push(d)}
  $('trag').hidden=trag.length<2;$('trag').replaceChildren(...trag.flatMap((t,j)=>[j>0&&' → ',t===d?h('strong',{},t.label):veza(t.label,['veze',t.id])].filter(Boolean)));
  const vrste=new Set([...document.querySelectorAll('#v-vrste input:checked')].map(e=>e.value)),grupe=new Map();
  for(const v of d.veze)if(vrste.has(v.vrsta)){const o=drugi(v,d);if(!grupe.has(o))grupe.set(o,[]);grupe.get(o).push(v)}
  const karta=([o,vs])=>{
    const dalje=[...new Set(o.veze.map(v=>drugi(v,o)))].filter(q=>q!==d&&!grupe.has(q));
    return h('li',{class:'susjed '+razred(vs[0]),'data-spoj':razred(vs[0])},
      h('div',{class:'veza-glava'},znakCvora(o),veza(o.label,['veze',o.id]),h('span',{class:'tiho sitno'},o.when)),
      vs.map(v=>h('div',{},h('p',{},v.opis),h('p',{class:'sitno tiho'},oznakaVeze(v),' · ',veza(motivi[v.motiv].title,['motivi',v.motiv])))),
      dalje.length>0&&h('p',{class:'sitno dalje'},'Dalje vodi do: ',dalje.map((q,j)=>[j>0&&', ',veza(q.label,['veze',q.id])])));
  };
  const sve=[...grupe].sort((a,b)=>poVremenu(a[0],b[0])),st=sve.filter(([o])=>poVremenu(o,d)<0),ml=sve.filter(([o])=>poVremenu(o,d)>=0);
  const prazno=t=>h('li',{class:'prazno'},t);
  $('v-mreza').replaceChildren(
    h('div',{class:'strana'},h('h3',{},'Stariji ili istodobni'),h('ul',{},st.length?st.map(karta):prazno('Nema starijih zapisa u ovom izboru.'))),
    h('div',{class:'sredina'},h('article',{id:'v-sredina'},h('p',{class:'tiho sitno'},d.puni+' · '+d.section),h('h2',{},d.label),vremena(d),h('p',{},d.description),
      h('div',{class:'skokovi'},d.mjesta.length>0&&veza('Na karti',['karta',d.id],'gumb'),veza('U presjeku',['presjek',d.id],'gumb')),izvori(d))),
    h('div',{class:'strana'},h('h3',{},'Mlađi ili istodobni'),h('ul',{},ml.length?ml.map(karta):prazno('Nema mlađih zapisa u ovom izboru.'))));
  requestAnimationFrame(spojnice);
}};
function spojnice(){
  const m=$('v-mreza'),c=$('v-sredina');if(!c||!m.clientWidth)return;
  m.querySelector(':scope>svg')?.remove();
  if(innerWidth<960)return;
  const r=m.getBoundingClientRect(),q=c.getBoundingClientRect(),g=s('svg',{width:r.width,height:r.height,'aria-hidden':'true'});
  for(const e of m.querySelectorAll('.susjed')){
    const b=e.getBoundingClientRect(),lijevo=b.left<q.left,x1=(lijevo?q.left:q.right)-r.left,x2=(lijevo?b.right:b.left)-r.left,y1=q.top-r.top+34,y2=b.top-r.top+20,mx=(x1+x2)/2;
    g.append(s('path',{d:'M'+x1+' '+y1+'C'+mx+' '+y1+' '+mx+' '+y2+' '+x2+' '+y2,class:'spoj '+e.dataset.spoj}));
  }
  m.prepend(g);
}
