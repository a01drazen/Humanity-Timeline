prikazi.zbirka={kartica:true,
postavi(){
  $('z-skupina').append(...A.postavke.groups.map(g=>new Option(g,g)));$('z-motiv').append(...motivi.map(m=>new Option(m.title,m.i)));
  for(const i of ['z-trazi','z-vrsta','z-skupina','z-motiv','z-datacija'])$(i).addEventListener('input',()=>prikazi.zbirka.pokazi());
  $('izvoz').onclick=()=>{
    const {obala,...claude}=X,a=h('a',{download:'atlas-podaci-claude.json',href:URL.createObjectURL(new Blob([JSON.stringify({...A,claude},null,2)],{type:'application/json;charset=utf-8'}))});
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
  };
},
pokazi(){
  const q=ravno($('z-trazi').value.trim()),v=$('z-vrsta').value,g=$('z-skupina').value,m=$('z-motiv').value,t=$('z-datacija').value;
  const l=cvorovi.filter(d=>(!q||d.trazi.includes(q))&&(!v||d.kind===v)&&(!g||d.section===g)&&(m===''||d.motivi.has(+m))&&(!t||(d.kind==='text'&&(t==='godina')===!!d.radnja))).sort(poVremenu);
  $('z-broj').textContent=l.length?'Prikazano '+l.length+' od '+cvorovi.length+'.':'Nema rezultata. Ukloni jedan od filtara ili upiši drugi pojam.';
  $('z-tijelo').replaceChildren(...l.map(d=>h('tr',{},
    h('th',{scope:'row'},h('div',{class:'z-ime'},znakCvora(d),h('div',{},veza(d.label,['zbirka',d.id]),h('small',{},d.section)))),
    h('td',{'data-naziv':d.kind==='geo'?'Pojava':'Zapis'},d.when),h('td',{'data-naziv':'Radnja'},d.radnja?.when||d.slijed||'–'),
    h('td',{'data-naziv':'Mjesto'},[...new Set(d.mjesta.map(m=>m.naziv))].slice(0,3).join(', ')||'–'),
    h('td',{'data-naziv':'Izvor'},d.source))));
}};
prikazi.prijedlog={pokazi(){}};
