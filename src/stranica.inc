<!doctype html>
<html lang="hr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <meta name="description" content="Usporedba predaja, njihovih izvora i prirodnih pojava na interaktivnim vremenskim crtama.">
  <title>Atlas predaja</title>
  <style>
@@STYLE@@
  </style>
</head>
<body>
<header class="mast">
 <div class="wrap brandrow">
   <div class="identity">
    <svg width="42" height="42" viewBox="0 0 44 44" fill="none" aria-hidden="true">
     <g stroke="currentColor" stroke-width="1.5"><circle cx="22" cy="22" r="19.5"/><path d="M6 27 14 17 23 27 32 11M13 32 23 27 33 30M14 17 32 11"/></g>
     <g fill="currentColor"><circle cx="14" cy="17" r="3"/><circle cx="32" cy="11" r="3"/><circle cx="13" cy="32" r="2.5"/><circle cx="33" cy="30" r="2.5"/></g>
     <circle cx="23" cy="27" r="4" fill="var(--viz-series-2)"/>
    </svg>
    <h1>Atlas predaja</h1>
   </div>
   <div class="toolbox">
    <button type="button" id="how" aria-expanded="false" aria-controls="manual">Kako istraživati</button>
    <button type="button" id="mode">Tamna tema</button>
   </div>
 </div>
 <nav class="wrap booknav" aria-label="Dijelovi atlasa">
  <button type="button" data-open="atlas" aria-pressed="true">Glavni atlas</button>
  <button type="button" data-open="catalog" aria-pressed="false">Događaji i izvori</button>
  <button type="button" data-open="first" aria-pressed="false">Od prvih ljudi</button>
  <button type="button" data-open="motifs" aria-pressed="false">13 izvornih mreža</button>
  <button type="button" data-open="combined" aria-pressed="false">Prvi zajednički graf</button>
 </nav>
</header>
<main class="wrap paper">
 <noscript>Za rad interaktivnih prikaza potrebno je omogućiti JavaScript u pregledniku.</noscript>
 <section id="manual" class="card" hidden>
  <h2>Kako čitati atlas</h2>
  <div class="guides">
   <div><h3>Radnja i zapis</h3><p>Krug predstavlja vrijeme u koje predaja ili kasniji račun smješta radnju. Kvadrat predstavlja zapis. Romb je prirodna pojava. Ako godina radnje nije poznata, prikazan je samo slijed događaja.</p></div>
   <div><h3>Veze i datumi</h3><p>Odaberi čvor ili njegov naziv za sažetak i izvor. Vremensku crtu pomiči povlačenjem, a povećaj kotačićem, tipkom + ili širenjem dvaju prstiju. Tipkom Esc zatvori opis.</p></div>
   <div><h3>Usporedba predaja</h3><p>Promijeni vremenski razmak ili uključi istu širu regiju. Podudarnosti ovise o izboru i datiranju izvora. Blizina datuma i zajednički motiv nisu dovoljan dokaz istoga događaja.</p></div>
   <div><h3>Rad bez interneta</h3><p>Svi prikazi rade iz ove datoteke. U odjeljku Događaji i izvori pretraži glavnu zbirku ili preuzmi njezine podatke. Posljednja tri odjeljka čuvaju ranije prikaze.</p></div>
  </div>
 </section>
 <section id="atlas" data-page>
@@ATLAS@@
 </section>
 <section id="catalog" data-page hidden>
  <h2>Događaji i izvori</h2>
  <p>Pretraži nazive, opise, teme i izvore iz glavnog atlasa.</p>
  <div class="catalog-filter">
   <label class="form-label">Pretraga<input id="query" type="search" placeholder="Primjerice, Šurupak ili Gilgameš"></label>
   <label class="form-label">Skupina<select class="form-select" id="category"><option value="">Sve skupine</option></select></label>
   <button type="button" class="btn" id="save-json">Preuzmi sve podatke (JSON)</button>
  </div>
  <p id="how-many" role="status" class="text-muted"></p>
  <div id="entries"></div>
 </section>
 <section id="first" data-page hidden>
   <div class="archive-caption">Raniji prikaz 01 · Prapovijest, religije i rodoslovlja</div>
@@FIRST@@
 </section>
 <section id="motifs" data-page hidden>
   <div class="archive-caption">Raniji prikaz 02 · Pojedinačne mreže i usporedbe</div>
@@MOTIFS@@
 </section>
 <section id="combined" data-page hidden>
   <div class="archive-caption">Raniji prikaz 03 · Prva objedinjena mreža s 49 čvorova</div>
@@COMBINED@@
 </section>
</main>
<footer class="wrap foot"><span>Atlas predaja · izdanje 1.0</span><span id="counts"></span></footer>
<div class="tooltip" id="hint" role="tooltip" hidden></div>
<script type="application/json" id="atlas-data">@@DATA@@</script>
<script>
@@LOGIC@@
</script>
</body>
</html>
