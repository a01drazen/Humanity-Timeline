<div id="dvije-crte" lang="hr">
  <h2>Predaje, zapisi i prirodne katastrofe</h2>
  <div class="viz-row at-controls">
    <button id="at-dual" class="btn" type="button" aria-pressed="true">Dvije crte</button>
    <button id="at-sumer" class="btn" type="button" aria-pressed="false">Sumer prije potopa</button>
    <button id="at-net" class="btn" type="button" aria-pressed="false">Mreža predaja</button>
  </div>
  <div id="at-sum" hidden>
    <h3>Pet gradova i osam vladara</h3>
    <div class="text-small at-lead">Prema prizmi WB 444 iz oko 1800. pr. Kr. · godine vladavine iz teksta</div>
    <div id="at-track" role="img" aria-label="Osam vladavina u razmjeru prema broju godina na prizmi"></div>
    <div class="at-edge text-small"><span>Silazak kraljevske vlasti</span><span>241 200 godina do potopa</span></div>
    <table class="table table-sm" aria-label="Kraljevi, gradovi i godine vladavine iz Sumerskog popisa kraljeva">
    <thead><tr><th>Kralj</th><th>Grad</th><th class="text-end">Godina</th></tr></thead><tbody id="at-kinglist"></tbody></table>
    <div id="at-royal" class="card" aria-live="polite"></div>
    <h3 class="at-sub">Što se zbiva prije i nakon potopa?</h3>
    <div id="at-sumstories" class="at-act"></div>
    <div id="at-sumstory" class="card" aria-live="polite"></div>
    <h3 class="at-sub">Šurupak u zemlji i u zapisima</h3>
    <div class="at-block text-small">
      <div>Oko 2850. pr. Kr. · procjena vremena poplavnog nanosa u Šurupaku</div>
      <div>Oko 1800. pr. Kr. · prizma s popisom kraljeva, približno 1050 godina poslije nanosa</div>
      <div>Oko 1650. pr. Kr. · pločica o Ziusudri iz Nipura, približno 1200 godina poslije nanosa</div>
      <div>Razmak se odnosi na starost predmeta. Godina potopa u pjesmi ostaje nepoznata.</div>
    </div>
    <button class="btn" type="button" id="at-sumdates">Usporedi nanos i zapise</button>
    <div class="text-small at-block">
      <div>Prizma daje trajanje vladavina bez kalendarske godine potopa. Zbroj je dio književne predaje. Različiti rukopisi donose različite popise.</div>
      <div>Ashmolean Museum AN1923.444 · Oxford, ETCSL 2.1.1, 1.7.4 i 5.6.1 · Penn Museum CBS 10673 · R. L. Raikes, Iraq 28, 1966.</div>
    </div>
  </div>
  <div id="at-main">
  <div class="at-lead text-small" id="at-lead"></div>
  <div class="viz-controls">
    <label id="at-themer" class="form-label" hidden>Mreža po temi<select class="form-select" id="at-topic"></select></label>
    <label id="at-tolerance" class="form-label">Dopušteni razmak<select class="form-select" id="at-eps">
      <option value="0">Samo preklapanje</option><option value="50">Do 50 godina</option><option value="100">Do 100 godina</option><option value="150" selected>Do 150 godina</option><option value="250">Do 250 godina</option><option value="500">Do 500 godina</option>
    </select></label>
    <label class="form-label">Lik, priča ili pojava<select class="form-select" id="at-event"></select></label>
  </div>
  <div class="viz-row at-controls" id="at-scope"><label class="form-check"><input type="checkbox" id="at-same" class="form-check-input"><span class="form-check-label">Samo ista šira regija</span></label></div>
  <div class="viz-row at-controls" aria-label="Upravljanje vremenskom crtom">
    <button class="btn" id="at-minus" type="button" aria-label="Smanji" data-tooltip="Smanji">−</button>
    <span id="at-zoom" class="text-small tabular-nums"></span>
    <button class="btn" id="at-plus" type="button" aria-label="Povećaj" data-tooltip="Povećaj">+</button>
    <button class="btn" id="at-prev" type="button" aria-label="Ranije" data-tooltip="Ranije">←</button>
    <button class="btn" id="at-next" type="button" aria-label="Kasnije" data-tooltip="Kasnije">→</button>
    <button class="btn" id="at-all" type="button">Cijela crta</button>
    <button class="btn" id="at-peak" type="button">Najviše sjecišta</button>
    <button class="btn" id="at-egypt" type="button">Piramide</button>
  </div>
  <div id="at-key" class="text-small"></div>
  <div id="at-range" class="text-small"></div>
  <div id="at-panel">
    <svg id="at-plot" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mreža priča i nalaza na vremenskoj crti"></svg>
    <div id="at-tip" class="tooltip" role="tooltip" hidden></div>
    <div class="card" id="at-pin" role="status" aria-live="polite" hidden>
      <div class="at-pinhead"><strong id="at-pinhead"></strong><button class="btn btn-ghost" type="button" aria-label="Zatvori opis" id="at-close">×</button></div>
      <div id="at-pindate" class="text-small at-refs"></div>
      <div id="at-pindesc"></div>
      <div id="at-pinsrc" class="text-small at-refs"></div>
    </div>
  </div>
  <div class="text-small at-foot" id="at-foot"></div>
  <div id="at-info" class="card" aria-live="polite"></div>
  <div id="at-rank"></div>
  <details class="at-more" id="at-rule">
    <summary class="cursor-interaction">Kako se uspoređuju vrijeme radnje i nalazi</summary>
    <div class="text-small at-block">
      <div>Prva crta prikazuje vrijeme radnje prema izabranoj predaji, kasnijem izračunu ili povijesnom svjedočanstvu. Na drugoj je vrijeme odabranog zapisa ili sačuvanog prijepisa. Za višestoljetne datacije položaj je približan.</div>
      <div>Usporedba uključuje šest predaja o katastrofama s vremenskom odrednicom. To su Dvaraka, Džoserova glad, Noa, Yu, Sodoma i Deukalion. Za svaki nalaz broje se različite priče unutar odabranog razmaka. Za dva raspona računa se najmanja udaljenost njihovih granica, a za preklapanje nula.</div>
      <div>Približne godine mogu znatno odstupati. Prikazani razmak služi usporedbi, bez procjene vjerojatnosti. Slična godina sama po sebi ne potvrđuje isti događaj. Regija i vrsta pojave provjeravaju se odvojeno.</div>
      <div>Pri ograničenju na širu regiju mogu se usporediti tri para. To su Deukalion i Tera u Egeju, Yu i Žuta rijeka u Kini te Džoser i Nil u Egiptu. Noin opći potop nema određeno lokalno područje. Za Sodomu i Dvaraku ovdje nema odgovarajućeg lokalnog nalaza.</div>
      <div>Dugotrajno pomicanje obala, opći okvir mita, povijesna svjedočanstva i nepotvrđene kalendarske identifikacije bez neovisne predaje ostaju izvan zbroja. Jedan događaj u više knjiga broji se jednom.</div>
      <div>Ussherove godine slijede njegov izračun iz 1650. Indijske godine slijede jedan kasniji račun, a grčka godina potopa dolazi s Paroskoga mramora. Zapis priče i izvor izračuna mogu nastati u različitim stoljećima.</div>
    </div>
  </details>
  <details class="at-more" id="at-old">
    <summary class="cursor-interaction">Kako su datumi i sjecišta određeni</summary>
    <div class="text-small at-block">
      <div>Krug označava priču u određenom izvoru, romb prirodnu pojavu, a kvadrat naknadnu hipotezu. Vodoravni položaj označava vrijeme zapisa, prijepisa ili pojave. Visina služi razmještaju čvorova.</div>
      <div>Broj u čvoru označava koliko ga tema povezuje s drugim čvorovima. Mala puna oznaka ima jednu temu. Križanje linija bez čvora nema posebno značenje. Isprekidane veze su pretpostavke.</div>
      <div>Gornji niz prikazuje broj različitih tema u zapisima po razdobljima od 500 godina. Pojedina tema i izvor broje se najviše jednom u istom razdoblju. Jedna tema može povezivati zapise iz različitih razdoblja. Prirodne pojave i novije hipoteze izostavljene su iz tog zbroja.</div>
      <div>Za duža razdoblja nastanka teksta uzeta je približna sredina. Postanak i Mahabharata tako padaju blizu granica razdoblja. Drugim datiranjem ili izborom priča može se promijeniti poredak. Sličnost priča ne dokazuje zajedničku katastrofu ili posuđivanje.</div>
    </div>
    <table class="table table-sm" aria-label="Razdoblja po broju različitih tema"><thead><tr><th>Razdoblje</th><th>Tema</th><th>Izvora</th></tr></thead><tbody id="at-counts"></tbody></table>
  </details>
  </div>
</div>
