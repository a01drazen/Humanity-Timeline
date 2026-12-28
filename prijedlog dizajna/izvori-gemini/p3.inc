<!doctype html>
<html lang="hr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>Atlas predaja · Prijedlog Gemini 3 (Sinoptički kompas)</title>
  <style>@@STYLE@@</style>
</head>
<body>
<header class="cmd-bar">
  <div class="shell cmd-row">
    <div class="brand">
      <svg width="28" height="28" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="15" stroke="#d8b26e" stroke-width="1.4"/>
        <path d="M18 3v30M3 18h30" stroke="#d8b26e" stroke-width="1" opacity=".5"/>
        <circle cx="18" cy="18" r="5" fill="#d96b4e"/>
      </svg>
      <div>
        <strong>Atlas predaja</strong>
        <span class="mono sub">Gemini 3 · Sinoptički kompas</span>
      </div>
    </div>
    <nav class="jump-links" aria-label="Dijelovi stranice">
      <a href="#sek-kompas">10 kultura &amp; Planet</a>
      <a href="#sek-katastrofe">Usporednik katastrofa</a>
      <a href="#sek-sumer">Sumer WB 444</a>
      <a href="#sek-indeks">Ljudi &amp; Mjesta</a>
    </nav>
    <div class="cmd-tools">
      <button type="button" id="btn-spot">Pretraži <kbd>/</kbd></button>
      <button type="button" id="btn-night">Tamna</button>
      <button type="button" id="btn-export">JSON</button>
    </div>
  </div>
</header>

<section class="hero">
  <div class="shell hero-inner">
    <div>
      <div class="kicker mono">Jedna stranica · 72 čvora · 10 kulturnih stupaca · 25 tema · 66 ljudi · 57 mjesta</div>
      <h1>Gdje se susreću predaje, zapisi i zemlja</h1>
      <p>Prati isti motiv kroz deset civilizacijskih stupaca i okreći planet bez mijenjanja stranice. Vrijeme radnje, nastanak teksta i starost predmeta ostaju strogo odvojeni.</p>
    </div>
    <div class="hero-quick" id="hero-quick"></div>
  </div>
</section>

<main class="shell main-flow">
  <!-- SEKCIJA 1: SINOPTIČKI KOMPAS (GLOBUS + 10 KULTURA) -->
  <section id="sek-kompas" class="block">
    <div class="block-head">
      <div>
        <h2>Sinoptički kompas · Kulture kroz vrijeme i prostor</h2>
        <p class="muted" id="kompas-sub">Odaberi temu ili osobu za osvjetljavanje njezina traga preko svih deset stupaca i planeta.</p>
      </div>
      <div class="filters">
        <select id="s-theme" aria-label="Tema"><option value="">Sve teme (25)</option></select>
        <select id="s-person" aria-label="Osoba ili lik"><option value="">Svi ljudi i bića (66)</option></select>
        <select id="s-tmode" aria-label="Poredak matrice">
          <option value="record">Poredak po vremenu zapisa</option>
          <option value="story">Poredak po vremenu radnje (gdje postoji)</option>
        </select>
      </div>
    </div>

    <div class="compass-split">
      <div class="planet-col">
        <div class="planet-card">
          <canvas id="comp-globe" aria-label="Interaktivni globus"></canvas>
          <div class="planet-bar">
            <div class="chips" id="reg-chips"></div>
            <div class="zoom-grp">
              <button type="button" id="g-in">+</button>
              <button type="button" id="g-out">−</button>
              <button type="button" id="g-reset">Reset</button>
            </div>
          </div>
          <div class="planet-legend muted">
            <span><i class="dot" style="background:#d96b4e"></i> Radnja</span>
            <span><i class="sq" style="background:#4682b4"></i> Nalaz zapisa</span>
            <span><i class="dia" style="background:#2d9d8f"></i> Prirodna pojava</span>
          </div>
        </div>
      </div>

      <div class="matrix-col">
        <div class="matrix-scroll" id="matrix-grid"></div>
      </div>
    </div>
  </section>

  <!-- SEKCIJA 2: LABORATORIJ KATASTROFA -->
  <section id="sek-katastrofe" class="block">
    <div class="block-head">
      <div>
        <h2>Laboratorij vremenskih podudarnosti</h2>
        <p class="muted">Uspoređuje 6 predaja s datiranim okvirom i 10 prirodnih pojava. Blizina datuma ne dokazuje uzročnost.</p>
      </div>
      <div class="filters">
        <label class="inline">Dopušteni razmak: <strong id="k-eps-lbl" class="mono">150 god.</strong>
          <input type="range" id="k-eps" min="0" max="500" step="25" value="150">
        </label>
        <label class="inline"><input type="checkbox" id="k-same"> Samo ista šira regija</label>
      </div>
    </div>
    <div id="k-table-wrap"></div>
  </section>

  <!-- SEKCIJA 3: SUMER WB 444 -->
  <section id="sek-sumer" class="block">
    <div class="block-head">
      <div>
        <h2>Sumer prije potopa · Prizma WB 444</h2>
        <p class="muted">Osam pretpotopnih vladara u pet gradova (241 200 god. u književnom popisu) i usporedba sa šurupačkim nanosom.</p>
      </div>
    </div>
    <div class="kbar" id="sum-bar"></div>
    <div class="sumer-grid" id="sum-grid"></div>
  </section>

  <!-- SEKCIJA 4: ŽIVI INDEKS LJUDI I MJESTA -->
  <section id="sek-indeks" class="block">
    <div class="block-head">
      <div>
        <h2>Indeks ljudi, božanstava, autora i mjesta</h2>
        <p class="muted">Klikni na osobu ili mjesto za izravni skok na Sinoptički kompas i globus.</p>
      </div>
      <div class="filters">
        <input type="search" id="idx-q" placeholder="Filtriraj ljude ili mjesta…">
        <select id="idx-mode">
          <option value="people">Ljudi, likovi i autori (66)</option>
          <option value="places">Mjesta i nalazišta (57)</option>
        </select>
      </div>
    </div>
    <div class="idx-grid" id="idx-grid"></div>
  </section>
</main>

<footer class="shell foot">
  <span id="foot-info"></span>
  <span>Prijedlog dizajna · Gemini 3 · Kod: AGPL-3.0 · Podaci: CC BY-SA 4.0 (prijedlog)</span>
</footer>

<!-- SLIDE-OVER DOSJE -->
<aside class="drawer" id="drawer" hidden aria-live="polite">
  <div class="drawer-head">
    <div>
      <div class="mono muted" id="dr-kicker"></div>
      <h2 id="dr-title"></h2>
    </div>
    <button type="button" id="dr-close" aria-label="Zatvori dosje">×</button>
  </div>
  <div class="drawer-body" id="dr-body"></div>
</aside>

<!-- SPOTLIGHT PRETRAGA -->
<div class="modal" id="modal-spot" hidden>
  <div class="modal-card">
    <div class="modal-head">
      <input type="search" id="spot-q" placeholder="Brza pretraga čvorova, ljudi, mjesta i tema…" autocomplete="off">
      <button type="button" id="spot-close">Esc</button>
    </div>
    <div class="spot-list" id="spot-list"></div>
  </div>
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
