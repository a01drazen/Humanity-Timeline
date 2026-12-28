<!doctype html>
<html lang="hr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Prijedlog novoga dizajna Atlasa predaja. Karta svijeta, presjek kroz vrijeme, ljudi, mjesta i obrazložene veze.">
<title>Atlas predaja · prijedlog Claude</title>
<!-- Prijedlog dizajna: Claude, prosinac 2026. Izgrađeno iz mape prijedlog-claude. -->
<style>
@@STIL@@
</style>
</head>
<body>
<a class="preskoci" href="#karta">Preskoči na kartu</a>
<header>
  <div class="ime"><h1>Atlas predaja</h1><span>Prijedlog dizajna · Claude</span></div>
  <nav aria-label="Prikazi">
    <a href="#karta" data-prikaz="karta">Karta</a><a href="#presjek" data-prikaz="presjek">Presjek</a><a href="#motivi" data-prikaz="motivi">Motivi</a><a href="#veze" data-prikaz="veze">Veze</a><a href="#usporedba" data-prikaz="usporedba">Usporedba</a><a href="#sumer" data-prikaz="sumer">Sumer</a><a href="#zbirka" data-prikaz="zbirka">Zbirka</a><a href="#prijedlog" data-prikaz="prijedlog">O prijedlogu</a>
  </nav>
  <button type="button" id="tema">Noćna tema</button>
</header>
<main>
<noscript><p class="stranica">Atlas za prikaz treba JavaScript.</p></noscript>

<section id="karta" hidden aria-label="Karta">
  <div id="okvir-karte">
    <aside class="bocno" aria-label="Događaji, ljudi i mjesta">
      <div class="trazilica">
        <label class="skriveno" for="k-trazi">Pretraži događaje, ljude i mjesta</label>
        <input id="k-trazi" type="search" placeholder="Potop, Odin, Nipur… (tipka /)" autocomplete="off">
        <div class="dvoje"><label><span>Motiv</span><select id="k-motiv"><option value="">Svi motivi</option></select></label><label><span>Kultura</span><select id="k-kultura"><option value="">Sve kulture</option></select></label></div>
        <button type="button" id="ocisti" class="tekstualni" hidden>Ukloni sve filtre</button>
      </div>
      <div class="kartice-popisa" role="group" aria-label="Što popisujemo">
        <button type="button" data-popis="dogadaji">Događaji <b id="n-dogadaji"></b></button><button type="button" data-popis="ljudi">Ljudi <b id="n-ljudi"></b></button><button type="button" data-popis="mjesta">Mjesta <b id="n-mjesta"></b></button>
      </div>
      <ul id="popis"></ul>
    </aside>
    <div class="svijet">
      <div id="globus">
        <canvas id="platno" tabindex="0" role="img" aria-label="Globus s mjestima radnje, zapisa i prirodnih pojava. Strelice okreću globus, a plus i minus mijenjaju povećanje. Ista mjesta nalaze se u popisu."></canvas>
        <div id="oznake"></div>
        <div class="nadzor">
          <button type="button" id="blize" aria-label="Približi">+</button><button type="button" id="dalje" aria-label="Udalji">−</button>
          <label class="skriveno" for="podrucja">Skoči na područje</label><select id="podrucja"><option value="">Skoči na…</option></select>
        </div>
        <div class="tumac"><span><i class="znak radnja"></i>Radnja</span><span><i class="znak zapis"></i>Zapis</span><span><i class="znak pojava"></i>Priroda</span><span><i class="znak zapis prazan"></i>Okvirno</span></div>
        <div id="obilazak" class="obilazak" hidden></div>
      </div>
      <div class="vrijeme">
        <div class="vrijeme-glava"><button type="button" id="pusti" class="gumb glavni">Pusti vrijeme</button><output id="razdoblje"></output><button type="button" id="cijelo" class="tekstualni">Cijelo razdoblje</button></div>
        <div class="traka-okvir">
          <svg id="traka" viewBox="0 0 1000 34" preserveAspectRatio="none" aria-hidden="true"></svg>
          <div id="raspon-boja"></div>
          <input id="od" type="range" min="0" max="1000" value="0" aria-label="Početak razdoblja"><input id="do" type="range" min="0" max="1000" value="1000" aria-label="Kraj razdoblja">
        </div>
        <div id="traka-godine" aria-hidden="true"></div>
      </div>
    </div>
  </div>
  <div class="podnozje-karte"><p>Kreni od: <span id="polazista"></span></p><p class="sitno tiho">Mjesto radnje bez poznate godine javlja se u vrijeme zapisa. Obale su današnje, a položaji okvirni.</p></div>
</section>

<section id="presjek" hidden aria-label="Presjek">
  <div class="stranica siroka">
    <div class="uvod-red"><div><h2>Što dublje, to starije</h2><p class="uvod">Svaki stupac je sonda kroz jednu kulturu. Kvadrat stoji u godini zapisa. Crta od njega vodi do kruga, godine u koju predaja ili kasniji račun smješta radnju.</p></div>
      <div class="tumac-presjeka sitno"><span><i class="znak zapis"></i>Datum sačuvanog primjerka</span><span><i class="znak zapis prazan"></i>Procjena nastanka teksta</span><span><i class="znak radnja"></i>Godina radnje</span><span><i class="znak radnja prazan"></i>Širi vremenski okvir</span>
        <span><svg width="26" height="12" aria-hidden="true"><rect width="26" height="12" fill="url(#u-voda)"/></svg>Voda</span><span><svg width="26" height="12" aria-hidden="true"><rect width="26" height="12" fill="url(#u-vulkan)"/></svg>Vulkan</span><span><svg width="26" height="12" aria-hidden="true"><rect width="26" height="12" fill="url(#u-susa)"/></svg>Suša</span><span><svg width="26" height="12" aria-hidden="true"><rect width="26" height="12" fill="url(#u-led)"/></svg>Led</span></div></div>
    <div class="alati"><div id="kulture" class="niz" role="group" aria-label="Kulture u presjeku"></div><label class="mjera">Mjerilo <input id="mjera" type="range" min=".24" max="1.2" step=".06" value=".42"></label></div>
    <p id="stane" class="sitno tiho"></p>
    <div id="zaglavlje-sondi"></div>
    <div id="sonda"></div>
    <p class="sitno tiho">Prije 4000. pr. Kr. mjerilo je osam puta zbijenije. Mjesto promjene označeno je dvjema kosim crtama.</p>
  </div>
</section>

<section id="motivi" hidden aria-label="Motivi"><div class="stranica"><div id="motivi-naslov"><h2>Motivi kroz vrijeme</h2></div><div id="motivi-tijelo"></div></div></section>

<section id="veze" hidden aria-label="Veze">
  <div class="stranica siroka">
    <div class="alati"><label class="v-izbor"><span>Prati veze od</span><select id="v-odabir"></select></label><p id="trag" class="sitno" aria-label="Prijeđeni put"></p></div>
    <div id="v-vrste" class="sitno" role="group" aria-label="Vrste veza"></div>
    <p class="sitno tiho kljuc"><span class="vrsta potvrdeno"><i></i>Stoji u izvoru</span><span class="vrsta usporedba"><i></i>Urednička usporedba</span><span class="vrsta otvoreno"><i></i>Otvoreno pitanje</span></p>
    <div id="v-mreza"></div>
  </div>
</section>

<section id="usporedba" hidden aria-label="Usporedba">
  <div class="stranica">
    <h2>Koliko su blizu predaja i katastrofa?</h2>
    <p class="uvod">Broj u polju je razmak u godinama. Blizina datuma nije dokaz da priča opisuje tu pojavu.</p>
    <div class="alati"><label class="prag">Najveći razmak <input id="prag" type="range" min="0" max="500" step="10" value="150"><output id="prag-tekst"></output></label><label class="kvacica"><input type="checkbox" id="regija">Samo ista šira regija</label></div>
    <p id="u-sazetak" aria-live="polite"></p>
    <div class="uz-matricu"><div class="matrica-okvir"><table id="matrica"></table><p class="sitno tiho">Ispunjeno polje je unutar praga. Podcrtani broj označava istu širu regiju.</p></div><div id="u-opis" aria-live="polite"></div></div>
  </div>
</section>

<section id="sumer" hidden aria-label="Sumer">
  <div class="stranica">
    <h2>Osam kraljeva prije potopa</h2>
    <p class="s-uvod"><b id="s-broj"></b> <span id="s-uvod"></span></p>
    <ol id="kraljevi"></ol>
    <h2>Od prvih gradova do obnove</h2>
    <ol id="prizori"></ol>
  </div>
</section>

<section id="zbirka" hidden aria-label="Zbirka">
  <div class="stranica siroka">
    <div class="alati z-filtri">
      <label>Pretraga<input type="search" id="z-trazi" placeholder="Primjerice, Šurupak"></label>
      <label>Vrsta<select id="z-vrsta"><option value="">Sve vrste</option><option value="text">Zapis</option><option value="geo">Prirodna pojava</option><option value="idea">Hipoteza</option></select></label>
      <label>Skupina<select id="z-skupina"><option value="">Sve skupine</option></select></label>
      <label>Motiv<select id="z-motiv"><option value="">Svi motivi</option></select></label>
      <label>Radnja<select id="z-datacija"><option value="">Sve</option><option value="godina">Ima godinu</option><option value="slijed">Ima samo slijed</option></select></label>
      <button type="button" id="izvoz" class="gumb">Preuzmi podatke (JSON)</button>
    </div>
    <p id="z-broj" class="tiho" role="status"></p>
    <table class="tablica"><thead><tr><th scope="col">Naziv</th><th scope="col">Zapis ili pojava</th><th scope="col">Radnja</th><th scope="col">Mjesto</th><th scope="col">Izvor</th></tr></thead><tbody id="z-tijelo"></tbody></table>
  </div>
</section>

<section id="prijedlog" hidden aria-label="O prijedlogu">
  <div class="stranica usko">
    <h2>Što je u ovom prijedlogu</h2>
    <p class="uvod">Ovu je inačicu osmislio i izradio Claude. Koristi iste podatke kao postojeći atlas, a dopune stoje u zasebnoj mapi. Postojeći atlas nije promijenjen.</p>
    <h3>Čije su ideje</h3>
    <table class="tablica ideje"><thead><tr><th scope="col">Ideja</th><th scope="col">Predložio</th><th scope="col">Gdje je</th></tr></thead><tbody>
      <tr><td>Kretanje po planetu kroz vrijeme, mjesta, događaje i ljude</td><td>Autor projekta</td><td><a href="#karta">Karta</a></td></tr>
      <tr><td>Karta s mjestima radnje, zapisa i pojava</td><td>Codex, Gemini</td><td><a href="#karta">Karta</a></td></tr>
      <tr><td>Vrsta, obrazloženje i sigurnost svake veze</td><td>Codex, Gemini, Claude</td><td><a href="#motivi/0">Motivi</a>, <a href="#veze">Veze</a></td></tr>
      <tr><td>Prikaz jednoga čvora i njegovih veza</td><td>Codex, Gemini, Claude</td><td><a href="#veze">Veze</a></td></tr>
      <tr><td>Razlika između radnje, teksta i sačuvanog primjerka</td><td>Gemini, Codex</td><td><a href="#presjek">Presjek</a>, kartice</td></tr>
      <tr><td>Usporedba cijelih skupina predaja</td><td>Gemini</td><td><a href="#presjek">Presjek</a></td></tr>
      <tr><td>Adresa koja čuva prikaz, gumb Natrag i širi filtri</td><td>Gemini</td><td>Svi prikazi, <a href="#zbirka">Zbirka</a></td></tr>
      <tr><td>Obale i rijeke iz zbirke Natural Earth</td><td>Codex</td><td><a href="#karta">Karta</a></td></tr>
      <tr><td>Uže razdoblje klizi po karti kao vremenski prozor</td><td>Gemini</td><td><a href="#karta">Karta</a></td></tr>
      <tr><td>Tipka / otvara pretragu</td><td>Codex</td><td>Svi prikazi</td></tr>
      <tr><td>Urednička pravila u podacima umjesto u kodu</td><td>Gemini, Claude</td><td>Mapa prijedlog-claude/podaci</td></tr>
      <tr><td>Presjek kroz vrijeme kao arheološka sonda</td><td>Claude</td><td><a href="#presjek">Presjek</a></td></tr>
      <tr><td>Matrica razmaka umjesto popisa podudarnosti</td><td>Claude</td><td><a href="#usporedba">Usporedba</a></td></tr>
    </tbody></table>
    <h3>Što još treba provjeriti</h3>
    <ul class="provjera">
      <li>Obrazloženja 104 veza Claude je napisao prema opisima u atlasu. Nisu zasebno provjerena u izvorima.</li>
      <li>Koordinate i popis ljudi dodao je Claude. Okvirna područja označena su praznim znakom.</li>
      <li>Karta prikazuje današnje obale i rijeke. U vrijeme mnogih predaja obala Perzijskog zaljeva i korita Eufrata i Tigrisa bili su drukčiji.</li>
      <li>Najstariji sačuvani primjerak upisan je samo gdje ga postojeći opisi navode.</li>
    </ul>
    <p class="sitno tiho">Naslovi koriste font URW Gothic, objavljen pod licencom AGPL.</p>
  </div>
</section>
</main>
<aside id="kartica" hidden aria-label="Odabrani čvor"></aside>
<script type="application/json" id="podaci">@@PODACI@@</script>
<script>
(()=>{'use strict';
@@LOGIKA@@
})();
</script>
</body>
</html>
