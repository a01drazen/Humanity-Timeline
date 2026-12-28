(() => {
  'use strict';
  const A = window.ATLAS;
  const $ = id => document.getElementById(id);
  const el = (p, t, c = '', txt) => { const x = document.createElement(t); if (c) x.className = c; if (txt !== undefined) x.textContent = txt; p.append(x); return x; };

  let selectedId = null;

  const applyNight = on => {
    document.documentElement.toggleAttribute('data-night', on);
    $('btn-night').textContent = on ? 'Svijetla' : 'Tamna';
    if (map) {
      map.state.palette = on
        ? { ocean0: '#163a47', ocean1: '#0a1c24', border: '#e0b86b', land: '#8d876d', landStroke: '#c9b890', river: 'rgba(94,196,184,0.55)', radnja: '#e0785f', zapis: '#7cb3e3', pojava: '#5ec4b8', text: '#ece5d7', textHalo: '#101413', grid: 'rgba(255,255,255,0.08)' }
        : { ocean0: '#d7e7ec', ocean1: '#bed5de', border: '#9b6b27', land: '#e8e0cf', landStroke: '#b9aa8f', river: 'rgba(29,107,104,0.45)', radnja: '#d96b4e', zapis: '#4682b4', pojava: '#2d9d8f', text: '#19201e', textHalo: '#ffffff', grid: 'rgba(0,0,0,0.06)' };
      map.draw();
    }
  };

  // Hero prečaci (polazišta iz dopune.json)
  for (const p of (A.DATA.polazista || [])) {
    const b = el($('hero-quick'), 'button', '', p.naslov);
    b.onclick = () => {
      if (p.put.includes('motiv=')) {
        const idx = Number(p.put.split('=')[1]);
        $('s-theme').value = String(idx);
        map.state.themeIdx = idx;
        renderMatrix(); map.draw();
        $('sek-kompas').scrollIntoView({ behavior: 'smooth' });
      } else if (p.put.includes('osoba=')) {
        const ime = p.put.split('=')[1];
        $('s-person').value = ime;
        map.state.personName = ime;
        renderMatrix(); map.draw();
        $('sek-kompas').scrollIntoView({ behavior: 'smooth' });
      } else {
        const nid = p.put.split('/').pop();
        openNode(nid, true);
      }
    };
  }

  // Globus
  const tip = $('tip');
  const map = A.createMapController($('comp-globe'), {
    projection: 'orthographic',
    onHover: (hit, e) => {
      if (!hit) { tip.hidden = true; return; }
      tip.replaceChildren();
      el(tip, 'strong', '', hit.place.naziv);
      el(tip, 'div', '', `${hit.place.uloga} · ${hit.nodes.map(n => n.short).join(', ')}`);
      tip.hidden = false;
      tip.style.left = A.clamp(e.clientX + 12, 8, innerWidth - tip.offsetWidth - 8) + 'px';
      tip.style.top = A.clamp(e.clientY + 12, 8, innerHeight - tip.offsetHeight - 8) + 'px';
    },
    onPick: hit => { if (hit.nodes[0]) openNode(hit.nodes[0].id, true); }
  });
  applyNight(matchMedia('(prefers-color-scheme: dark)').matches);
  $('btn-night').onclick = () => applyNight(!document.documentElement.hasAttribute('data-night'));

  for (const r of A.DATA.podrucja.slice(0, 5)) {
    const b = el($('reg-chips'), 'button', '', r.naziv);
    b.onclick = () => map.flyTo(r.lon, r.lat, r.z);
  }
  $('g-in').onclick = () => map.zoomBy(1.4);
  $('g-out').onclick = () => map.zoomBy(0.7);
  $('g-reset').onclick = () => map.reset();

  // Filteri Sinoptičke matrice
  A.DATA.teme.forEach((t, i) => $('s-theme').add(new Option(`${i + 1}. ${t.title}`, String(i))));
  for (const l of [...A.people].sort((a, b) => a.ime.localeCompare(b.ime, 'hr'))) {
    $('s-person').add(new Option(`${l.ime} (${l.vrsta})`, l.ime));
  }

  // 10-Kulturna Sinoptička matrica (stupci iz dopune.json)
  const ERAS = [
    { label: 'Prije 4000. pr. Kr.', lo: -20000, hi: -4001 },
    { label: '4000.–2001. pr. Kr.', lo: -4000, hi: -2001 },
    { label: '2000.–1001. pr. Kr.', lo: -2000, hi: -1001 },
    { label: '1000.–1. pr. Kr.', lo: -1000, hi: -1 },
    { label: '1.–1000. po. Kr.', lo: 1, hi: 1000 },
    { label: 'Nakon 1000. po. Kr.', lo: 1001, hi: 2100 },
  ];

  function renderMatrix() {
    const grid = $('matrix-grid'); grid.replaceChildren();
    const thIdx = $('s-theme').value === '' ? -1 : Number($('s-theme').value);
    const per = $('s-person').value;
    const tMode = $('s-tmode').value;
    const stupci = A.DATA.stupci;

    const tbl = el(grid, 'table', 'mx-table');
    const thead = el(el(tbl, 'thead'), 'tr');
    el(thead, 'th', '', 'Razdoblje');
    for (const s of stupci) el(thead, 'th', '', s.naziv);

    const tbody = el(tbl, 'tbody');
    const hasFilter = thIdx >= 0 || Boolean(per);

    for (const era of ERAS) {
      const tr = el(tbody, 'tr');
      el(tr, 'td', 'mx-era', era.label);
      for (const s of stupci) {
        const td = el(tr, 'td');
        const items = A.nodes.filter(n => {
          const inSec = s.skupine.includes(n.section) || (s.naziv === 'Svjedoci i hipoteze' && n.kind === 'geo');
          if (!inSec) return false;
          const y = (tMode === 'story' && n.story) ? Math.round((n.story.lo + n.story.hi) / 2) : n.year;
          return y >= era.lo && y <= era.hi;
        }).sort((a, b) => a.year - b.year);

        for (const n of items) {
          const matchT = thIdx < 0 || A.DATA.teme[thIdx].nodeSet.has(n);
          const matchP = !per || n.people.some(p => p.ime === per);
          const lit = hasFilter && matchT && matchP;
          const dim = hasFilter && !lit;
          const b = el(td, 'button', 'mx-chip' + (lit || n.id === selectedId ? ' lit' : '') + (dim ? ' dim' : ''));
          el(b, 'span', '', n.short);
          el(b, 'small', '', tMode === 'story' && n.story ? n.story.when : n.when);
          b.onclick = () => openNode(n.id, true);
        }
      }
    }

    if (thIdx >= 0) {
      const t = A.DATA.teme[thIdx];
      $('kompas-sub').textContent = `Tema: ${t.title} — ${t.summary}`;
    } else if (per) {
      const l = A.people.find(x => x.ime === per);
      $('kompas-sub').textContent = `${l.ime} (${l.vrsta}): ${l.opis}`;
    } else {
      $('kompas-sub').textContent = 'Klikni bilo koju karticu u matrici da okreneš planet na to mjesto i otvoriš njezin dosje.';
    }
  }

  $('s-theme').onchange = () => {
    map.state.themeIdx = $('s-theme').value === '' ? -1 : Number($('s-theme').value);
    renderMatrix(); map.draw();
  };
  $('s-person').onchange = () => {
    map.state.personName = $('s-person').value;
    renderMatrix(); map.draw();
  };
  $('s-tmode').onchange = renderMatrix;

  // Sekcija 2: Laboratorij katastrofa
  function renderCompare() {
    const eps = Number($('k-eps').value), same = $('k-same').checked;
    $('k-eps-lbl').textContent = eps ? `${eps} god.` : 'preklapanje';
    const wrap = $('k-table-wrap'); wrap.replaceChildren();
    const tbl = el(wrap, 'table', 'tbl');
    const hd = el(el(tbl, 'thead'), 'tr');
    for (const c of ['Prirodna pojava', 'Predaja (radnja)', 'Razmak', 'Napomena']) el(hd, 'th', '', c);
    const tb = el(tbl, 'tbody');
    for (const r of A.rankHazards(eps, same)) {
      for (const m of r.matches) {
        const tr = el(tb, 'tr');
        const b1 = el(el(tr, 'td'), 'button', '', r.h.label); b1.onclick = () => openNode(r.h.id, true);
        const b2 = el(el(tr, 'td'), 'button', '', `${m.label} (${m.when})`); b2.onclick = () => openNode(m.events[0], true);
        const g = A.gapYears(r.h, m);
        el(tr, 'td', 'mono', g === 0 ? 'preklapanje' : `${A.fmtNum(g)} god.`);
        el(tr, 'td', 'muted', A.pairNotes.get(`${r.h.id}|${m.events[0]}`) || 'Vremenska blizina bez potvrđenog uzroka.');
      }
    }
  }
  $('k-eps').oninput = renderCompare;
  $('k-same').onchange = renderCompare;

  // Sekcija 3: Sumer WB 444
  function renderSumer() {
    const bar = $('sum-bar'), grid = $('sum-grid');
    bar.replaceChildren(); grid.replaceChildren();
    const cols = ['#2f6294', '#2f6294', '#d96b4e', '#d96b4e', '#d96b4e', '#2d9d8f', '#664c8f', '#c9973e'];
    A.DATA.sumer.kings.forEach((k, i) => {
      const seg = el(bar, 'div'); seg.style.flex = String(k.years); seg.style.background = cols[i];
      seg.title = `${k.name} (${k.city}) · ${A.fmtNum(k.years)} god.`;
      seg.onclick = () => openNode('king', true);
      const c = el(grid, 'div', 'mini-card');
      el(c, 'span', 'meta', `${i + 1}. ${k.city} · ${A.fmtNum(k.years)} god.`);
      el(c, 'strong', '', k.name);
      el(c, 'p', 'muted', k.note);
    });
  }

  // Sekcija 4: Živi indeks ljudi i mjesta
  function renderIndex() {
    const q = A.norm($('idx-q').value.trim()), mode = $('idx-mode').value;
    const grid = $('idx-grid'); grid.replaceChildren();
    if (mode === 'people') {
      for (const l of A.people) {
        if (q && !A.norm(`${l.ime} ${l.vrsta} ${l.opis}`).includes(q)) continue;
        const b = el(grid, 'button', 'idx-card');
        el(b, 'small', '', `${l.vrsta} · ${l.nodes.length} čv.`);
        el(b, 'strong', '', l.ime);
        el(b, 'span', 'muted', l.opis);
        b.onclick = () => {
          $('s-person').value = l.ime;
          map.state.personName = l.ime;
          renderMatrix();
          if (l.nodes[0]) openNode(l.nodes[0].id, true);
          $('sek-kompas').scrollIntoView({ behavior: 'smooth' });
        };
      }
    } else {
      for (const p of A.places) {
        if (q && !A.norm(`${p.naziv} ${p.uloga} ${p.opis}`).includes(q)) continue;
        const b = el(grid, 'button', 'idx-card');
        el(b, 'small', '', `${p.uloga}${p.km ? ` · ±${p.km} km` : ''}`);
        el(b, 'strong', '', p.naziv);
        el(b, 'span', 'muted', p.opis);
        b.onclick = () => {
          map.flyTo(p.lon, p.lat, 5.2);
          if (p.nodes[0]) openNode(p.nodes[0].id, false);
          $('sek-kompas').scrollIntoView({ behavior: 'smooth' });
        };
      }
    }
  }
  $('idx-q').oninput = renderIndex;
  $('idx-mode').onchange = renderIndex;

  // Slide-over Dosje
  function openNode(id, fly = true) {
    selectedId = id;
    map.state.selectedId = id;
    const n = A.byId.get(id);
    if (!n) return;
    if (fly && n.places[0]) map.flyTo(n.places[0].lon, n.places[0].lat, 3.0);
    else map.draw();
    renderMatrix();

    $('dr-kicker').textContent = `${n.section} · #${n.id}`;
    $('dr-title').textContent = n.label;
    const body = $('dr-body'); body.replaceChildren();

    const tb = el(body, 'div', 'tier-box');
    if (n.kind === 'geo') {
      const t = el(tb, 'div', 'tier t3');
      el(t, 'small', '', 'Prirodna pojava / nalaz');
      el(t, 'strong', '', n.when);
    } else {
      const t1 = el(tb, 'div', 'tier t1');
      el(t1, 'small', '', n.story ? `1 · Vrijeme radnje (${n.story.kind})` : '1 · Relativni slijed');
      el(t1, 'strong', '', n.story ? n.story.when : (A.DATA.kronologija.undated[n.id] || 'Bez godine'));
      const t2 = el(tb, 'div', 'tier t2');
      el(t2, 'small', '', '2 · Oblikovanje / zapis');
      el(t2, 'strong', '', n.when);
      if (n.specimen || n.laterSpecimen) {
        const t3 = el(tb, 'div', 'tier t3');
        el(t3, 'small', '', '3 · Sačuvani primjerak');
        el(t3, 'strong', '', n.specimen || n.laterSpecimen);
      }
    }
    el(body, 'p', '', n.description);
    el(body, 'p', 'muted mono', n.source);

    if (n.people.length) {
      const ch = el(body, 'div', 'chips');
      for (const l of n.people) {
        const b = el(ch, 'button', '', l.ime);
        b.onclick = () => { $('s-person').value = l.ime; map.state.personName = l.ime; renderMatrix(); map.draw(); };
      }
    }
    if (n.places.length) {
      const ch = el(body, 'div', 'chips');
      for (const p of n.places) {
        const b = el(ch, 'button', '', `${p.naziv} (${p.uloga})`);
        b.onclick = () => map.flyTo(p.lon, p.lat, 5.2);
      }
    }
    const { sameEra, nearby } = A.crossRefs(n);
    if (sameEra.length) {
      el(body, 'div', 'mono muted', 'ISTODOBNO DRUGDJE (±300 GOD.)');
      const ch = el(body, 'div', 'chips');
      for (const o of sameEra) { const b = el(ch, 'button', '', o.short); b.onclick = () => openNode(o.id, true); }
    }
    if (nearby.length) {
      el(body, 'div', 'mono muted', 'U ISTOM KRAJU');
      const ch = el(body, 'div', 'chips');
      for (const o of nearby) { const b = el(ch, 'button', '', o.short); b.onclick = () => openNode(o.id, true); }
    }
    if (n.edges.length) {
      el(body, 'div', 'mono muted', `POVEZNICE (${n.edges.length})`);
      for (const { other, edge } of n.edges) {
        const b = el(body, 'button', 'edge-btn');
        const top = el(b, 'div', 'top');
        el(top, 'span', '', other.label);
        el(top, 'span', 'tag', `${edge.vrsta} · ${edge.sigurnost}`);
        el(b, 'div', 'muted', edge.opis);
        b.onclick = () => openNode(other.id, true);
      }
    }
    if (n.urls.length) {
      const ch = el(body, 'div', 'chips');
      for (const u of n.urls) {
        const a = el(ch, 'a', '', u.naziv + ' ↗');
        a.href = u.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      }
    }

    $('drawer').hidden = false;
    history.replaceState(null, '', '#g3/' + id);
  }
  $('dr-close').onclick = () => { $('drawer').hidden = true; };

  // Spotlight
  function openSpot() { $('modal-spot').hidden = false; $('spot-q').value = ''; renderSpot(); $('spot-q').focus(); }
  function renderSpot() {
    const q = A.norm($('spot-q').value.trim()), list = $('spot-list'); list.replaceChildren();
    for (const n of A.nodes) {
      if (q && !A.norm(`${n.label} ${n.section} ${n.source}`).includes(q)) continue;
      const b = el(list, 'button', 'spot-row');
      el(b, 'strong', '', n.label);
      el(b, 'span', 'mono muted', n.when);
      b.onclick = () => { $('modal-spot').hidden = true; openNode(n.id, true); $('sek-kompas').scrollIntoView({ behavior: 'smooth' }); };
    }
  }
  $('btn-spot').onclick = openSpot;
  $('spot-close').onclick = () => $('modal-spot').hidden = true;
  $('spot-q').oninput = renderSpot;
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); openSpot(); }
    if (e.key === 'Escape') { $('drawer').hidden = true; $('modal-spot').hidden = true; }
  });
  $('btn-export').onclick = A.exportJSON;

  $('foot-info').textContent = `Atlas predaja · ${A.nodes.length} čvorova · ${A.DATA.teme.length} tema · ${A.allEdges.length} veza · ${A.people.length} ljudi · ${A.places.length} mjesta`;

  renderMatrix();
  renderCompare();
  renderSumer();
  renderIndex();
  const hId = location.hash.replace('#g3/', '');
  if (hId && A.byId.has(hId)) openNode(hId, true);
  else map.draw();
  new ResizeObserver(() => map.draw()).observe($('comp-globe').parentElement);
})();
