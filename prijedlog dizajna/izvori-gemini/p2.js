(() => {
  'use strict';
  const A = window.ATLAS;
  const $ = id => document.getElementById(id);
  const NS = 'http://www.w3.org/2000/svg';
  const el = (p, t, c = '', txt) => { const x = document.createElement(t); if (c) x.className = c; if (txt !== undefined) x.textContent = txt; p.append(x); return x; };
  const sv = (p, t, a = {}, txt) => { const x = document.createElementNS(NS, t); for (const [k, v] of Object.entries(a)) if (v !== undefined) x.setAttribute(k, v); if (txt !== undefined) x.textContent = txt; p.append(x); return x; };
  const cols = ['', '#2c5f8a', '#b55d24', '#3e6b48', '#a63d63', '#644b8f', '#1c6066'];

  let selectedId = 'ziu';
  let kindFilter = '';

  // Tema
  const applyNight = on => {
    document.documentElement.toggleAttribute('data-night', on);
    $('btn-night').textContent = on ? 'Svijetla tema' : 'Tamna tema';
    if (map) {
      map.state.palette = on
        ? { ocean0: '#163d4d', ocean1: '#0a1f28', border: '#dfaa58', land: '#8d876d', landStroke: '#c9b890', river: 'rgba(94,196,184,0.55)', radnja: '#e07b61', zapis: '#7cb3e3', pojava: '#5ec4b8', text: '#ece5d8', textHalo: '#111514', grid: 'rgba(255,255,255,0.08)' }
        : { ocean0: '#dce9ed', ocean1: '#c6dbe3', border: '#9b6b27', land: '#e8e0cf', landStroke: '#b9aa8f', river: 'rgba(28,96,102,0.45)', radnja: '#963c29', zapis: '#2c5f8a', pojava: '#1c6066', text: '#1b2220', textHalo: '#ffffff', grid: 'rgba(0,0,0,0.06)' };
      map.draw();
    }
  };

  // Karta (Natural Earth ravna projekcija)
  const tip = $('tip');
  const map = A.createMapController($('bento-map'), {
    projection: 'naturalEarth',
    onHover: (hit, e) => {
      if (!hit) { tip.hidden = true; return; }
      tip.replaceChildren();
      el(tip, 'strong', '', hit.place.naziv);
      el(tip, 'div', '', `${hit.place.uloga} · ${hit.nodes.map(n => n.short).join(', ')}`);
      tip.hidden = false;
      tip.style.left = A.clamp(e.clientX + 12, 8, innerWidth - tip.offsetWidth - 8) + 'px';
      tip.style.top = A.clamp(e.clientY + 12, 8, innerHeight - tip.offsetHeight - 8) + 'px';
    },
    onPick: hit => { if (hit.nodes[0]) selectNode(hit.nodes[0].id); }
  });
  applyNight(matchMedia('(prefers-color-scheme: dark)').matches);
  $('btn-night').onclick = () => applyNight(!document.documentElement.hasAttribute('data-night'));

  // Popuni filtere
  A.DATA.teme.forEach((t, i) => $('q-theme').add(new Option(`${i + 1}. ${t.title}`, String(i))));
  for (const l of [...A.people].sort((a, b) => a.ime.localeCompare(b.ime, 'hr'))) {
    $('q-person').add(new Option(`${l.ime} (${l.vrsta})`, l.ime));
  }

  function renderRail() {
    const q = A.norm($('q-search').value.trim());
    const th = $('q-theme').value;
    const per = $('q-person').value;
    const list = $('q-list');
    list.replaceChildren();
    let total = 0;

    for (const n of [...A.nodes].sort((a, b) => a.year - b.year)) {
      if (kindFilter === 'dated' && !n.story) continue;
      if (kindFilter && kindFilter !== 'dated' && n.kind !== kindFilter) continue;
      if (th !== '' && !n.themes.has(Number(th))) continue;
      if (per && !n.people.some(p => p.ime === per)) continue;
      if (q && !A.norm(`${n.label} ${n.section} ${n.source} ${n.when} ${n.people.map(x => x.ime).join(' ')}`).includes(q)) continue;
      total++;

      const b = el(list, 'button', 'rail-item' + (n.id === selectedId ? ' sel' : ''));
      el(b, 'strong', '', n.label);
      el(b, 'small', '', `${n.section} · ${n.when}`);
      b.onclick = () => selectNode(n.id);
    }
    $('q-count').textContent = `Prikazano ${total} / ${A.nodes.length}`;
  }

  function renderEgo() {
    const n = A.byId.get(selectedId);
    const svg = $('ego-svg');
    const W = Math.max(300, Math.floor(svg.parentElement.clientWidth) - 28);
    const hops = Number($('ego-hops').value);
    const H = hops === 2 ? 320 : 280;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.replaceChildren();

    const h1 = new Set(), h2 = new Set();
    for (const { other } of n.edges) if (other !== n) h1.add(other);
    if (hops === 2) for (const o of h1) for (const { other } of o.edges) if (other !== n && !h1.has(other)) h2.add(other);

    const sub = [n, ...h1, ...h2];
    const subSet = new Set(sub);
    const edges = A.allEdges.filter(e => subSet.has(e.aNode) && subSet.has(e.bNode));

    const cx = W / 2, cy = H / 2;
    const r1 = Math.min(W, H) * (h2.size ? 0.28 : 0.36);
    const r2 = Math.min(W, H) * 0.44;
    const pos = new Map([[n.id, [cx, cy]]]);
    [...h1].forEach((o, i, arr) => {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(1, arr.length);
      pos.set(o.id, [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a)]);
    });
    [...h2].forEach((o, i, arr) => {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(1, arr.length) + 0.15;
      pos.set(o.id, [cx + r2 * Math.cos(a), cy + r2 * Math.sin(a)]);
    });

    sv(svg, 'circle', { cx, cy, r: r1, fill: 'none', stroke: 'var(--line)', 'stroke-dasharray': '3 4' });
    if (h2.size) sv(svg, 'circle', { cx, cy, r: r2, fill: 'none', stroke: 'var(--line)', 'stroke-dasharray': '2 5' });

    for (const ed of edges) {
      const [x1, y1] = pos.get(ed.a), [x2, y2] = pos.get(ed.b);
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - 14;
      const p = sv(svg, 'path', {
        d: `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`,
        fill: 'none', stroke: cols[ed.color], 'stroke-width': 2,
        'stroke-dasharray': ed.uncertain ? '4 4' : undefined, opacity: 0.78, class: 'hit'
      });
      p.onclick = () => renderDossier(ed);
    }

    for (const nd of sub) {
      const [nx, ny] = pos.get(nd.id);
      const isC = nd === n;
      const rad = isC ? 13 : (h1.has(nd) ? 8.5 : 6.5);
      const g = sv(svg, 'g', { class: 'hit' });
      sv(g, 'circle', { cx: nx, cy: ny, r: rad, fill: isC ? 'var(--accent)' : cols[nd.group], stroke: 'var(--card)', 'stroke-width': 2 });
      const anc = nx < cx - 18 ? 'end' : nx > cx + 18 ? 'start' : 'middle';
      const lx = nx + (anc === 'end' ? -rad - 6 : anc === 'start' ? rad + 6 : 0);
      const ly = ny + (anc === 'middle' ? (ny < cy ? -rad - 7 : rad + 12) : 4);
      sv(g, 'text', { x: lx, y: ly, 'text-anchor': anc, class: 'halo-txt' }, nd.short);
      g.onclick = () => selectNode(nd.id);
    }
    $('ego-sub').textContent = `${n.label}: ${h1.size} izravnih${h2.size ? ` + ${h2.size} u 2. koraku` : ''}`;
  }

  function renderTimeline() {
    const n = A.byId.get(selectedId);
    const svg = $('time-svg');
    const W = Math.max(320, Math.floor(svg.parentElement.clientWidth) - 28);
    const H = 135, L = 24, R = W - 24;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.replaceChildren();

    const rel = [n, ...n.edges.map(e => e.other)];
    const ys = rel.flatMap(o => [o.year, ...(o.story ? [o.story.lo, o.story.hi] : [])]).map(A.tlTime);
    const minU = Math.min(...ys) - 300, maxU = Math.max(...ys) + 300;
    const span = Math.max(400, maxU - minU);
    const xOf = u => L + (u - minU) * (R - L) / span;

    for (const [yy, lbl] of [[34, 'Pojava'], [68, 'Radnja'], [102, 'Zapis']]) {
      sv(svg, 'line', { x1: L, y1: yy, x2: R, y2: yy, stroke: 'var(--line)' });
      sv(svg, 'text', { x: 4, y: yy - 8, fill: 'var(--muted)' }, lbl);
    }

    for (const o of rel) {
      const isSel = o === n;
      const xTxt = xOf(A.tlTime(o.year));
      const yRow = o.kind === 'geo' ? 34 : 102;
      if (o.story) {
        const xAct = xOf(A.tlTime(Math.round((o.story.lo + o.story.hi) / 2)));
        sv(svg, 'line', { x1: xAct, y1: 68, x2: xTxt, y2: 102, stroke: 'var(--accent)', opacity: isSel ? 0.9 : 0.25, 'stroke-width': isSel ? 2 : 1 });
        sv(svg, 'circle', { cx: xAct, cy: 68, r: isSel ? 6 : 4, fill: 'var(--accent)', opacity: isSel ? 1 : 0.55 });
      }
      const g = sv(svg, 'g', { class: 'hit', opacity: isSel ? 1 : 0.6 });
      sv(g, 'rect', { x: xTxt - 5, y: yRow - 5, width: 10, height: 10, rx: 1.5, fill: cols[o.group] });
      if (isSel) sv(g, 'text', { x: xTxt, y: yRow + 18, 'text-anchor': 'middle', class: 'halo-txt' }, `${o.short} (${o.when})`);
      g.onclick = () => selectNode(o.id);
    }

    // Tablica usporedbe katastrofa
    const eps = Number($('t-eps').value), same = $('t-same').checked;
    $('t-eps-lbl').textContent = eps ? `${eps} god.` : 'preklapanje';
    const box = $('time-matches'); box.replaceChildren();
    const tbl = el(box, 'table', 'tbl');
    const hd = el(el(tbl, 'thead'), 'tr');
    for (const c of ['Pojava', 'Predaja (radnja)', 'Razmak', 'Napomena']) el(hd, 'th', '', c);
    const tb = el(tbl, 'tbody');
    for (const r of A.rankHazards(eps, same)) {
      for (const m of r.matches) {
        const tr = el(tb, 'tr');
        const b1 = el(el(tr, 'td'), 'button', '', r.h.label); b1.onclick = () => selectNode(r.h.id);
        const b2 = el(el(tr, 'td'), 'button', '', `${m.label} · ${m.when}`); b2.onclick = () => selectNode(m.events[0]);
        const g = A.gapYears(r.h, m);
        el(tr, 'td', 'mono', g === 0 ? 'preklapanje' : `${A.fmtNum(g)} god.`);
        el(tr, 'td', 'muted', A.pairNotes.get(`${r.h.id}|${m.events[0]}`) || 'Vremenska blizina bez potvrđenog uzroka.');
      }
    }
  }

  function renderSumer() {
    const bar = $('sum-bar'), kings = $('sum-kings');
    bar.replaceChildren(); kings.replaceChildren();
    const cList = ['#2c5f8a', '#2c5f8a', '#b55d24', '#b55d24', '#b55d24', '#3e6b48', '#644b8f', '#963c29'];
    A.DATA.sumer.kings.forEach((k, i) => {
      const seg = el(bar, 'div'); seg.style.flex = String(k.years); seg.style.background = cList[i];
      seg.title = `${k.name} (${k.city}) · ${A.fmtNum(k.years)} god.`;
      seg.onclick = () => selectNode('king');
      const b = el(kings, 'button', '', `${i + 1}. ${k.name} (${k.city} · ${A.fmtNum(k.years)} g.)`);
      b.onclick = () => selectNode('king');
    });
  }

  function renderDossier(edgeObj = null) {
    const box = $('dossier'); box.replaceChildren();
    if (edgeObj) {
      el(box, 'div', 'muted mono', `VEZA · ${edgeObj.theme.title}`);
      el(box, 'h2', 'dos-h', `${edgeObj.aNode.label} ↔ ${edgeObj.bNode.label}`);
      el(box, 'div', 'pill mono', `${edgeObj.vrsta} · ${edgeObj.sigurnost}`);
      el(box, 'p', '', edgeObj.opis);
      const ch = el(box, 'div', 'chips');
      for (const nd of [edgeObj.aNode, edgeObj.bNode]) {
        const b = el(ch, 'button', '', nd.label); b.onclick = () => selectNode(nd.id);
      }
      return;
    }

    const n = A.byId.get(selectedId);
    el(box, 'div', 'muted mono', `${n.section} · #${n.id}`);
    el(box, 'h2', 'dos-h', n.label);

    const tb = el(box, 'div', 'tier-box');
    if (n.kind === 'geo') {
      const t = el(tb, 'div', 'tier t3');
      el(t, 'small', '', 'Prirodna pojava / nalaz');
      el(t, 'strong', '', n.when);
    } else {
      const t1 = el(tb, 'div', 'tier t1');
      el(t1, 'small', '', n.story ? `1 · Radnja (${n.story.kind})` : '1 · Relativni slijed');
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

    el(box, 'p', '', n.description);
    el(box, 'p', 'muted mono', n.source);

    if (n.people.length) {
      const s = el(box, 'div'); el(s, 'div', 'sec-h', 'Ljudi i bića');
      const ch = el(s, 'div', 'chips');
      for (const l of n.people) {
        const b = el(ch, 'button', '', l.ime);
        b.onclick = () => { $('q-person').value = l.ime; map.state.personName = l.ime; renderRail(); map.draw(); };
      }
    }
    if (n.places.length) {
      const s = el(box, 'div'); el(s, 'div', 'sec-h', 'Mjesta');
      const ch = el(s, 'div', 'chips');
      for (const p of n.places) el(ch, 'span', 'pill', `${p.naziv} (${p.uloga}${p.km ? ` ±${p.km} km` : ''})`);
    }

    const { sameEra, nearby } = A.crossRefs(n);
    if (sameEra.length) {
      const s = el(box, 'div'); el(s, 'div', 'sec-h', 'Istodobno drugdje');
      const ch = el(s, 'div', 'chips');
      for (const o of sameEra) { const b = el(ch, 'button', '', o.short); b.onclick = () => selectNode(o.id); }
    }
    if (nearby.length) {
      const s = el(box, 'div'); el(s, 'div', 'sec-h', 'U blizini');
      const ch = el(s, 'div', 'chips');
      for (const o of nearby) { const b = el(ch, 'button', '', o.short); b.onclick = () => selectNode(o.id); }
    }

    if (n.edges.length) {
      const s = el(box, 'div'); el(s, 'div', 'sec-h', `Veze (${n.edges.length})`);
      for (const { other, edge } of n.edges) {
        const b = el(s, 'button', 'edge-card');
        const top = el(b, 'div', 'top');
        el(top, 'span', '', other.label);
        el(top, 'span', 'tag', `${edge.vrsta} · ${edge.sigurnost}`);
        el(b, 'div', 'muted', edge.opis);
        b.onclick = () => selectNode(other.id);
      }
    }

    if (n.urls.length) {
      const s = el(box, 'div'); el(s, 'div', 'sec-h', 'Izvori na mreži');
      const ch = el(s, 'div', 'chips');
      for (const u of n.urls) {
        const a = el(ch, 'a', '', u.naziv + ' ↗');
        a.href = u.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      }
    }
  }

  function selectNode(id) {
    selectedId = id;
    const n = A.byId.get(id);
    $('active-pill').textContent = `${n.label} · ${n.when}`;
    map.state.selectedId = id;
    renderRail();
    renderEgo();
    renderTimeline();
    renderDossier();
    map.draw();
    history.replaceState(null, '', '#g2/' + id);
  }

  for (const b of document.querySelectorAll('#q-kind button')) {
    b.onclick = () => {
      kindFilter = b.dataset.k;
      for (const x of document.querySelectorAll('#q-kind button')) x.classList.toggle('active', x === b);
      renderRail();
    };
  }
  $('q-search').oninput = renderRail;
  $('q-theme').onchange = e => { map.state.themeIdx = e.target.value === '' ? -1 : Number(e.target.value); renderRail(); map.draw(); };
  $('q-person').onchange = e => { map.state.personName = e.target.value; renderRail(); map.draw(); };
  $('ego-hops').onchange = renderEgo;
  $('t-eps').oninput = renderTimeline;
  $('t-same').onchange = renderTimeline;
  $('m-in').onclick = () => map.zoomBy(1.4);
  $('m-out').onclick = () => map.zoomBy(0.7);
  $('m-reset').onclick = () => map.reset();
  $('btn-export').onclick = A.exportJSON;

  for (const b of document.querySelectorAll('[data-expand]')) {
    b.onclick = () => {
      const p = $(b.dataset.expand);
      const exp = p.classList.toggle('expanded');
      b.textContent = exp ? 'Sažmi' : 'Proširi';
      renderEgo(); renderTimeline(); map.draw();
    };
  }

  const hId = location.hash.replace('#g2/', '');
  if (hId && A.byId.has(hId)) selectedId = hId;
  renderSumer();
  selectNode(selectedId);
  new ResizeObserver(() => { renderEgo(); renderTimeline(); map.draw(); }).observe($('bento'));
})();
