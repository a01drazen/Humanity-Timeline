<!doctype html>
<html lang="hr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="dark">
  <title>Atlas predaja · Prijedlog Gemini 1 (Planetarni radar)</title>
  <style>@@STYLE@@</style>
</head>
<body>
<div class="cockpit">
  <header class="topbar">
    <div class="brand">
      <svg width="30" height="30" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="16" stroke="#e2c285" stroke-width="1.3"/>
        <ellipse cx="18" cy="18" rx="7" ry="16" stroke="#59d4be" stroke-width="1" opacity=".7"/>
        <path d="M4 18h28" stroke="#7bb2f2" stroke-width="1" stroke-dasharray="2 3"/>
        <circle cx="24" cy="13" r="3" fill="#f29668"/>
      </svg>
      <div>
        <h1>Atlas predaja</h1>
        <span class="sub">Gemini 1 · Planetarni radar</span>
      </div>
    </div>

    <div class="controls">
      <button type="button" id="btn-search" class="search-trigger">Pretraži sve… <kbd>/</kbd></button>
      <select id="f-person" aria-label="Osobe i likovi"><option value="">Svi ljudi i bića (66)</option></select>
      <select id="f-theme" aria-label="Teme i motivi"><option value="">Sve teme (25)</option></select>
      <select id="f-role" aria-label="Uloga lokacije">
        <option value="">Sve lokacije</option>
        <option value="radnja">Mjesto radnje</option>
        <option value="zapis">Nalaz zapisa</option>
        <option value="pojava">Prirodna pojava</option>
      </select>
      <button type="button" id="btn-compare">Usporedba katastrofa</button>
      <button type="button" id="btn-sumer">Sumer WB 444</button>
      <button type="button" id="btn-export">JSON</button>
    </div>
  </header>

  <main class="stage">
    <section class="globe-pane">
      <canvas id="globe" tabindex="0" aria-label="Interaktivni 3D globus predaja i nalaza"></canvas>
      <div class="globe-hud-top" id="region-pills"></div>
      <div class="globe-hud-zoom">
        <button type="button" id="g-in" aria-label="Približi">+</button>
        <button type="button" id="g-out" aria-label="Udalji">−</button>
        <button type="button" id="g-reset" aria-label="Cijeli svijet">Reset</button>
      </div>
      <div class="globe-hud-legend">
        <span><i class="dot" style="background:#f29668"></i> Radnja</span>
        <span><i class="sq" style="background:#7bb2f2"></i> Nalaz zapisa</span>
        <span><i class="dia" style="background:#59d4be"></i> Prirodna pojava</span>
        <span id="hud-count" class="mono"></span>
      </div>
    </section>

    <aside class="inspector" id="inspector" aria-live="polite"></aside>
  </main>

  <footer class="time-dock">
    <div class="time-head">
      <div class="era-pills" id="era-pills">
        <button type="button" data-era="all" class="active">Sve epohe</button>
        <button type="button" data-era="window">Klizni prozor (±450 god.)</button>
        <button type="button" data-era="-14550,-5000">Holocen</button>
        <button type="button" data-era="-3200,-2000">3. tis. pr. Kr.</button>
        <button type="button" data-era="-2000,-1000">2. tis. pr. Kr.</button>
        <button type="button" data-era="-1000,-1">1. tis. pr. Kr.</button>
        <button type="button" data-era="1,1600">1.–16. st.</button>
      </div>
      <div class="time-basis">
        <button type="button" id="btn-play" hidden>▶ Animiraj</button>
        <output id="time-out" class="mono">Sva razdoblja</output>
        <select id="f-tmode" aria-label="Vremenska os">
          <option value="record">Po vremenu zapisa / pojave</option>
          <option value="story">Po vremenu radnje</option>
        </select>
      </div>
    </div>
    <div class="scrubber-wrap" id="scrubber-wrap" hidden>
      <div class="sparkline" id="sparkline" aria-hidden="true"></div>
      <input type="range" id="time-slider" min="0" max="100" value="38" aria-label="Vremenski klizač">
    </div>
  </footer>
</div>

<!-- Spotlight Search Overlay -->
<div class="modal" id="modal-search" hidden>
  <div class="modal-card">
    <div class="modal-head">
      <input type="search" id="spot-input" placeholder="Pretraži čvorove, ljude, mjesta ili teme (bez kvačica)…" autocomplete="off">
      <button type="button" data-close-modal="modal-search">Esc</button>
    </div>
    <div class="spot-results" id="spot-results"></div>
  </div>
</div>

<!-- Usporedba katastrofa Overlay -->
<div class="modal" id="modal-compare" hidden>
  <div class="modal-card wide">
    <div class="modal-head">
      <h2>Usporedba prirodnih pojava i datiranih predaja</h2>
      <button type="button" data-close-modal="modal-compare">×</button>
    </div>
    <div class="modal-controls">
      <label>Dopušteni razmak: <strong id="cmp-eps-lbl" class="mono">150 god.</strong>
        <input type="range" id="cmp-eps" min="0" max="500" step="25" value="150">
      </label>
      <label class="chk"><input type="checkbox" id="cmp-same"> Samo ista šira regija</label>
    </div>
    <div id="cmp-body" class="modal-scroll"></div>
  </div>
</div>

<!-- Sumer WB 444 Overlay -->
<div class="modal" id="modal-sumer" hidden>
  <div class="modal-card wide">
    <div class="modal-head">
      <h2>Sumer prije potopa · Prizma WB 444 (8 vladara · 241 200 god.)</h2>
      <button type="button" data-close-modal="modal-sumer">×</button>
    </div>
    <div id="sumer-body" class="modal-scroll"></div>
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
