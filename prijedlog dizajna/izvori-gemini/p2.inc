<!doctype html>
<html lang="hr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>Atlas predaja · Prijedlog Gemini 2 (Istraživački stol)</title>
  <style>@@STYLE@@</style>
</head>
<body>
<header class="mast">
  <div class="brand">
    <svg width="28" height="28" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="13" height="13" rx="2" stroke="var(--accent)" stroke-width="1.6"/>
      <rect x="20" y="3" width="13" height="13" rx="2" stroke="var(--teal)" stroke-width="1.6"/>
      <rect x="3" y="20" width="30" height="13" rx="2" stroke="var(--ochre)" stroke-width="1.6"/>
      <circle cx="9.5" cy="9.5" r="2.5" fill="var(--accent)"/>
    </svg>
    <div>
      <h1>Atlas predaja</h1>
      <span class="sub">Gemini 2 · Istraživački stol (Bento Canvas)</span>
    </div>
  </div>
  <div class="mast-tools">
    <span id="active-pill" class="pill mono"></span>
    <button type="button" id="btn-night">Tamna tema</button>
    <button type="button" id="btn-export">Preuzmi JSON</button>
  </div>
</header>

<div class="desk">
  <!-- LIJEVI STUPAC: ŽIVO KAZALO -->
  <aside class="rail">
    <div class="rail-head">
      <input type="search" id="q-search" placeholder="Pretraži čvor, izvor, osobu…" aria-label="Pretraga">
      <div class="chip-bar" id="q-kind">
        <button type="button" data-k="" class="active">Svi</button>
        <button type="button" data-k="text">Zapisi</button>
        <button type="button" data-k="geo">Pojave</button>
        <button type="button" data-k="idea">Hipoteze</button>
        <button type="button" data-k="dated">Datirana radnja</button>
      </div>
      <select id="q-theme" aria-label="Tema"><option value="">Sve teme (25)</option></select>
      <select id="q-person" aria-label="Osoba ili lik"><option value="">Svi ljudi i bića (66)</option></select>
      <div id="q-count" class="muted mono"></div>
    </div>
    <div class="rail-list" id="q-list"></div>
  </aside>

  <!-- SREDIŠNJE BENTO PLATNO -->
  <main class="bento" id="bento">
    <article class="card panel" id="pan-ego">
      <header class="phead">
        <div>
          <h2>Ego-mreža odnosa</h2>
          <p id="ego-sub" class="muted"></p>
        </div>
        <div class="pactions">
          <select id="ego-hops" aria-label="Dubina veza">
            <option value="1" selected>1 korak</option>
            <option value="2">2 koraka</option>
          </select>
          <button type="button" data-expand="pan-ego">Proširi</button>
        </div>
      </header>
      <svg id="ego-svg" role="img" aria-label="Fokusirana mreža veza"></svg>
    </article>

    <article class="card panel" id="pan-map">
      <header class="phead">
        <div>
          <h2>Planetarna karta (Natural Earth)</h2>
          <p id="map-sub" class="muted">Radnja (narančasto), nalaz (plavo), pojava (zeleno)</p>
        </div>
        <div class="pactions">
          <button type="button" id="m-in">+</button>
          <button type="button" id="m-out">−</button>
          <button type="button" id="m-reset">Reset</button>
          <button type="button" data-expand="pan-map">Proširi</button>
        </div>
      </header>
      <canvas id="bento-map" aria-label="Karta svijeta"></canvas>
    </article>

    <article class="card panel span-2" id="pan-time">
      <header class="phead">
        <div>
          <h2>Troslojna kronologija &amp; Usporednik katastrofa</h2>
          <p class="muted">Usporedba prirodne pojave, radnje u priči, nastanka teksta i sačuvanog primjerka</p>
        </div>
        <div class="pactions">
          <label class="inline-ctrl">Prag: <strong id="t-eps-lbl" class="mono">150 god.</strong>
            <input type="range" id="t-eps" min="0" max="500" step="25" value="150">
          </label>
          <label class="inline-ctrl"><input type="checkbox" id="t-same"> Ista regija</label>
          <button type="button" data-expand="pan-time">Proširi</button>
        </div>
      </header>
      <svg id="time-svg" role="img" aria-label="Troslojna vremenska crta"></svg>
      <div id="time-matches"></div>
    </article>

    <article class="card panel span-2" id="pan-sumer">
      <header class="phead">
        <div>
          <h2>Sumer prije potopa (WB 444 · 8 kraljeva · 241 200 god.)</h2>
          <p class="muted">Šurupak nanos (~2850. pr. Kr.) → Prizma (~1800. pr. Kr.) → Pločica CBS 10673 (~1650. pr. Kr.)</p>
        </div>
      </header>
      <div class="kbar" id="sum-bar"></div>
      <div class="chips" id="sum-kings"></div>
    </article>
  </main>

  <!-- DESNI STUPAC: ARHIVSKI DOSJE -->
  <aside class="dossier" id="dossier" aria-live="polite"></aside>
</div>

<div class="tip" id="tip" hidden></div>
<script type="application/json" id="atlas-data">@@DATA@@</script>
<script type="application/json" id="atlas-land">@@LAND@@</script>
<script type="application/json" id="atlas-rivers">@@RIVERS@@</script>
<script>@@LIB@@</script>
<script>@@CORE@@</script>
<script>@@APP@@</script>
</body>
</html>
