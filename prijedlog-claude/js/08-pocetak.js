const tema=noc=>{document.documentElement.dataset.tema=noc?'noc':'dan';$('tema').textContent=noc?'Dnevna tema':'Noćna tema'};
tema(matchMedia('(prefers-color-scheme:dark)').matches);
$('tema').onclick=()=>tema(document.documentElement.dataset.tema!=='noc');
$('ocisti').onclick=()=>{K.upit='';$('k-trazi').value='';K.stani();$('od').value=K.od=0;$('do').value=K.do=1000;idi('karta')};
addEventListener('keydown',e=>{
  if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.('input,select,textarea'))return;
  e.preventDefault();if(sada.prikaz==='zbirka'){$('z-trazi').focus();return}
  if(sada.prikaz!=='karta'){location.hash='karta';addEventListener('hashchange',()=>$('k-trazi').focus(),{once:true})}else $('k-trazi').focus();
});
addEventListener('hashchange',osvjezi);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('kartica').hidden)zatvoriKarticu()});
osvjezi();
