(() => {
  'use strict';
  const A = window.ATLAS;
  const $ = id => document.getElementById(id);
  const el = (p, t, c = '', txt) => { const x = document.createElement(t); if (c) x.className = c; if (txt !== undefined) x.textContent = txt; p.append(x); return x; };

  let selectedId = 'gil';
  let animTimer = null;
  let eraMode = 'all';

  // Popuni izbornike
  for (const l of [...A.people].sort((a, b) => a.ime.localeCompare(b.ime, 'hr'))) {
    $('f-person').add(new Option(`${l.ime} (${l.vrsta})`, l.ime));
  }
  A.DATA.teme.forEach((t, i) => $('f-theme').add(new Option(`${i + 1}. ${t.title}`, String(i))));
  for (const reg of A.DATA.podrucja) {
    const b = el($('region-pills'), 'button', '', reg.naziv);
    b.onclick = () => map.flyTo(reg.lon, reg.lat, reg.z);
  }

  // Sparkline na klizaču
  const slToYear = v => {
    const p = v / 100;
    return p < 0.25 ? Math.round(-14550 + (p / 0.25) * 10550) : Math.round(-4000 + ((p - 0.25) / 0.75) * 6010) || 1;
  };
  const yearToPct = y => y < -4000 ? ((y + 14550) / 10550) * 25 : 25 + ((y + 4000) / 6010) * 75;
  for (const n of A.nodes) {
    const dot = el($('sparkline'), 'i');
    dot.style.left = A.clamp(yearToPct(n.year), 0, 99.5) + '%';
    if (n.kind === 'geo') dot.style.background = '#f29668';
  }

  // Globus
  const tip = $('tip');
  const map = A.createMapController($('globe'), {
    projection: 'orthographic',
    onDraw: ({ visibleCount }) => { $('hud-count').textContent = `${visibleCount} mjesta u kadru`; },
    onHover: (hit, e) => {
      if (!hit) { tip.hidden = true; return; }
      tip.replaceChildren();
      el(tip, 'strong', '', hit.place.naziv);
      el(tip, 'div', '', `${hit.place.uloga} · ${hit.nodes.map(n => n.short).join(', ')}`);
      tip.hidden = false;
      tip.style.left = A.clamp(e.clientX + 12, 8, innerWidth - tip.offsetWidth - 8) + 'px';
      tip.style.top = A.clamp(e.clientY + 12, 8, innerHeight - tip.offsetHeight - 8) + 'px';
    },
    onPick: hit => {
      const target = hit.nodes[0];
      if (target) selectNode(target.id);
    }
  });

  function selectNode(id, fly = true) {
    selectedId = id;
    map.state.selectedId = id;
    const n = A.byId.get(id);
    if (fly && n && n.places[0]) map.flyTo(n.places[0].lon, n.places[0].lat, 2.8);
    else map.draw();
    renderInspector();
    history.replaceState(null, '', '#g1/' + id);
  }

  function renderInspector(edgeObj = null) {
    const box = $('inspector');
    box.replaceChildren();
    if (edgeObj) {
      el(box, 'div', 'ins-kicker', `Veza · ${edgeObj.theme.title}`);
      el(box, 'h2', 'ins-title', `${edgeObj.aNode.label} ↔ ${edgeObj.bNode.label}`);
      el(box, 'div', 'mono', `${edgeObj.vrsta.toUpperCase()} · ${edgeObj.sigurnost}`);
      el(box, 'p', '', edgeObj.opis);
      const grp = el(box, 'div', 'chips');
      for (const nd of [edgeObj.aNode, edgeObj.bNode]) {
        const b = el(grp, 'button', '', nd.label);
        b.onclick = () => selectNode(nd.id);
      }
      return;
    }

    const n = A.byId.get(selectedId);
    if (!n) return;
    el(box, 'div', 'ins-kicker', `${n.section} · #${n.id}`);
    el(box, 'h2', 'ins-title', n.label);

    const tiers = el(box, 'div', 'tier-box');
    if (n.kind === 'geo') {
      const t = el(tiers, 'div', 'tier t-wit');
      el(t, 'small', '', 'Prirodna pojava / nalaz');
      el(t, 'strong', '', n.when);
    } else {
      const t1 = el(tiers, 'div', 'tier t-act');
      el(t1, 'small', '', n.story ? `1 · Vrijeme radnje (${n.story.kind})` : '1 · Relativni slijed');
      el(t1, 'strong', '', n.story ? n.story.when : (A.DATA.kronologija.undated[n.id] || 'Bez kalendarske godine'));
      const t2 = el(tiers, 'div', 'tier t-txt');
      el(t2, 'small', '', '2 · Oblikovanje / zapis');
      el(t2, 'strong', '', n.when);
      if (n.specimen || n.laterSpecimen) {
        const t3 = el(tiers, 'div', 'tier t-wit');
        el(t3, 'small', '', '3 · Materijalni primjerak');
        el(t3, 'strong', '', n.specimen || n.laterSpecimen);
      }
    }

    el(box, 'p', '', n.description);
    el(box, 'p', 'mono', n.source).style.fontSize = '11.5px';

    if (n.people.length) {
      const s = el(box, 'div');
      el(s, 'div', 'sec-h', 'Ljudi, likovi i autori');
      const ch = el(s, 'div', 'chips');
      for (const l of n.people) {
        const b = el(ch, 'button', '', l.ime);
        b.onclick = () => { $('f-person').value = l.ime; map.state.personName = l.ime; map.draw(); };
      }
    }

    if (n.places.length) {
      const s = el(box, 'div');
      el(s, 'div', 'sec-h', 'Mjesta na planetu');
      const ch = el(s, 'div', 'chips');
      for (const p of n.places) {
        const b = el(ch, 'button', '', `${p.naziv} (${p.uloga}${p.km ? ` · ±${p.km} km` : ''})`);
        b.onclick = () => map.flyTo(p.lon, p.lat, 5.5);
      }
    }

    const { sameEra, nearby } = A.crossRefs(n);
    if (sameEra.length) {
      const s = el(box, 'div');
      el(s, 'div', 'sec-h', 'Istodobno drugdje (±300 god.)');
      const ch = el(s, 'div', 'chips');
      for (const o of sameEra) {
        const b = el(ch, 'button', '', `${o.short} · ${o.section.split(' ')[0]}`);
        b.onclick = () => selectNode(o.id);
      }
    }
    if (nearby.length) {
      const s = el(box, 'div');
      el(s, 'div', 'sec-h', 'U istom kraju');
      const ch = el(s, 'div', 'chips');
      for (const o of nearby) {
        const b = el(ch, 'button', '', `${o.short} (${o.when})`);
        b.onclick = () => selectNode(o.id);
      }
    }

    if (n.edges.length) {
      const s = el(box, 'div');
      el(s, 'div', 'sec-h', `Objašnjene veze (${n.edges.length})`);
      for (const { other, edge } of n.edges) {
        const b = el(s, 'button', 'edge-btn');
        const top = el(b, 'div', 'top');
        el(top, 'span', '', `${other.label} (${edge.theme.title})`);
        el(top, 'span', 'tag', `${edge.vrsta} · ${edge.sigurnost}`);
        el(b, 'div', 'why', edge.opis);
        b.onclick = () => selectNode(other.id);
      }
    }

    if (n.urls.length) {
      const s = el(box, 'div');
      el(s, 'div', 'sec-h', 'Vanjski izvori');
      const ch = el(s, 'div', 'chips');
      for (const u of n.urls) {
        const a = el(ch, 'a', '', u.naziv + ' ↗');
        a.href = u.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
        if (u.napomena) a.title = u.napomena;
      }
    }
  }

  // Filtri i vrijeme
  $('f-person').onchange = e => { map.state.personName = e.target.value; map.draw(); };
  $('f-theme').onchange = e => { map.state.themeIdx = e.target.value === '' ? -1 : Number(e.target.value); map.draw(); };
  $('f-role').onchange = e => { map.state.roleFilter = e.target.value; map.draw(); };
  $('f-tmode').onchange = e => { map.state.timeMode = e.target.value; applyEra(); };

  function applyEra() {
    const isWin = eraMode === 'window';
    $('scrubber-wrap').hidden = !isWin;
    $('btn-play').hidden = !isWin;
    if (eraMode === 'all') {
      map.state.timeFilter = null;
      $('time-out').textContent = 'Sva razdoblja';
    } else if (isWin) {
      const y = slToYear(Number($('time-slider').value));
      map.state.timeFilter = [y - 450, y + 450];
      $('time-out').textContent = `${A.fmtYear(y)} (±450 god.)`;
    } else {
      const [a, b] = eraMode.split(',').map(Number);
      map.state.timeFilter = [a, b];
      $('time-out').textContent = A.fmtSpan(a, b);
    }
    map.draw();
  }
  for (const b of document.querySelectorAll('#era-pills button')) {
    b.onclick = () => {
      eraMode = b.dataset.era;
      for (const x of document.querySelectorAll('#era-pills button')) x.classList.toggle('active', x === b);
      if (eraMode !== 'window' && animTimer) { clearInterval(animTimer); animTimer = null; $('btn-play').textContent = '▶ Animiraj'; }
      applyEra();
    };
  }
  $('time-slider').oninput = applyEra;
  $('btn-play').onclick = () => {
    if (animTimer) { clearInterval(animTimer); animTimer = null; $('btn-play').textContent = '▶ Animiraj'; return; }
    $('btn-play').textContent = '⏸ Zaustavi';
    animTimer = setInterval(() => {
      $('time-slider').value = String((Number($('time-slider').value) + 1) % 101);
      applyEra();
    }, 180);
  };

  $('g-in').onclick = () => map.zoomBy(1.4);
  $('g-out').onclick = () => map.zoomBy(0.7);
  $('g-reset').onclick = () => map.reset();
  $('btn-export').onclick = A.exportJSON;

  // Modali
  for (const b of document.querySelectorAll('[data-close-modal]')) {
    b.onclick = () => $(b.dataset.closeModal).hidden = true;
  }
  function openSpotlight() {
    $('modal-search').hidden = false;
    $('spot-input').value = '';
    renderSpot();
    $('spot-input').focus();
  }
  function renderSpot() {
    const q = A.norm($('spot-input').value.trim());
    const res = $('spot-results');
    res.replaceChildren();
    const hits = [];
    for (const n of A.nodes) {
      if (!q || A.norm(`${n.label} ${n.section} ${n.source} ${n.when}`).includes(q)) {
        hits.push({ kind: 'Čvor', title: n.label, sub: `${n.section} · ${n.when}`, run: () => selectNode(n.id) });
      }
    }
    for (const l of A.people) {
      if (q && A.norm(`${l.ime} ${l.opis}`).includes(q)) {
        hits.push({ kind: 'Osoba', title: l.ime, sub: l.opis, run: () => { $('f-person').value = l.ime; map.state.personName = l.ime; if (l.nodes[0]) selectNode(l.nodes[0].id); } });
      }
    }
    for (const t of A.DATA.teme) {
      if (q && A.norm(`${t.title} ${t.summary}`).includes(q)) {
        hits.push({ kind: 'Tema', title: t.title, sub: `${t.nodeSet.size} čvorova`, run: () => { $('f-theme').value = String(t.index); map.state.themeIdx = t.index; map.draw(); } });
      }
    }
    for (const h of hits.slice(0, 28)) {
      const b = el(res, 'button', 'spot-row');
      const left = el(b, 'div');
      el(left, 'strong', '', h.title);
      el(left, 'div', '', h.sub).style.fontSize = '12px';
      el(b, 'small', '', h.kind);
      b.onclick = () => { $('modal-search').hidden = true; h.run(); };
    }
  }
  $('btn-search').onclick = openSpotlight;
  $('spot-input').oninput = renderSpot;
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); openSpotlight(); }
    if (e.key === 'Escape') for (const m of document.querySelectorAll('.modal')) m.hidden = true;
  });

  // Usporedba katastrofa modal
  function renderCompare() {
    const eps = Number($('cmp-eps').value), same = $('cmp-same').checked;
    $('cmp-eps-lbl').textContent = eps ? `${eps} god.` : 'preklapanje';
    const box = $('cmp-body'); box.replaceChildren();
    const tbl = el(box, 'table', 'tbl');
    const hd = el(el(tbl, 'thead'), 'tr');
    for (const c of ['Pojava', 'Predaja (radnja)', 'Razmak', 'Napomena']) el(hd, 'th', '', c);
    const tb = el(tbl, 'tbody');
    for (const r of A.rankHazards(eps, same)) {
      for (const m of r.matches) {
        const tr = el(tb, 'tr');
        const b1 = el(el(tr, 'td'), 'button', '', r.h.label);
        b1.onclick = () => { $('modal-compare').hidden = true; selectNode(r.h.id); };
        const b2 = el(el(tr, 'td'), 'button', '', `${m.label} (${m.when})`);
        b2.onclick = () => { $('modal-compare').hidden = true; selectNode(m.events[0]); };
        const g = A.gapYears(r.h, m);
        el(tr, 'td', 'mono', g === 0 ? 'preklapanje' : `${A.fmtNum(g)} god.`);
        el(tr, 'td', '', A.pairNotes.get(`${r.h.id}|${m.events[0]}`) || 'Vremenska blizina bez potvrđene veze.');
      }
    }
  }
  $('btn-compare').onclick = () => { $('modal-compare').hidden = false; renderCompare(); };
  $('cmp-eps').oninput = renderCompare;
  $('cmp-same').onchange = renderCompare;

  // Sumer modal
  function renderSumerModal() {
    const box = $('sumer-body'); box.replaceChildren();
    const bar = el(box, 'div', 'kbar');
    const cols = ['#7bb2f2', '#7bb2f2', '#f29668', '#f29668', '#f29668', '#59d4be', '#b89ae8', '#e2c285'];
    A.DATA.sumer.kings.forEach((k, i) => {
      const seg = el(bar, 'div'); seg.style.flex = String(k.years); seg.style.background = cols[i];
      seg.title = `${k.name} (${k.city}) · ${A.fmtNum(k.years)} god.`;
    });
    const tbl = el(box, 'table', 'tbl');
    const hd = el(el(tbl, 'thead'), 'tr');
    for (const c of ['#', 'Vladar', 'Grad', 'Godina', 'Napomena']) el(hd, 'th', '', c);
    const tb = el(tbl, 'tbody');
    A.DATA.sumer.kings.forEach((k, i) => {
      const tr = el(tb, 'tr');
      el(tr, 'td', 'mono', String(i + 1));
      el(tr, 'td', '', k.name);
      el(tr, 'td', '', k.city);
      el(tr, 'td', 'mono', A.fmtNum(k.years));
      el(tr, 'td', '', k.note);
    });
  }
  $('btn-sumer').onclick = () => { $('modal-sumer').hidden = false; renderSumerModal(); };

  const hId = location.hash.replace('#g1/', '');
  if (hId && A.byId.has(hId)) selectedId = hId;
  selectNode(selectedId, false);
  new ResizeObserver(() => map.draw()).observe($('globe').parentElement);
})();
