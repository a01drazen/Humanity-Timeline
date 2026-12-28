// Zajednički model podataka, kronologija, kros-reference i D3 karta za sva 3 Gemini prijedloga.
(() => {
  'use strict';

  const DATA = JSON.parse(document.getElementById('atlas-data').textContent);
  const LAND = JSON.parse(document.getElementById('atlas-land').textContent);
  const RIVERS = JSON.parse(document.getElementById('atlas-rivers').textContent);

  const norm = s => String(s || '').toLocaleLowerCase('hr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll('đ', 'd');
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const fmtYear = y => Math.abs(y) + '. ' + (y < 0 ? 'pr. Kr.' : 'po. Kr.');
  const fmtSpan = (a, b) => a === b ? fmtYear(a) : (a < 0 && b < 0 ? (-a) + '.–' + (-b) + '. pr. Kr.' : a > 0 ? a + '.–' + b + '. po. Kr.' : fmtYear(a) + ' – ' + fmtYear(b));
  const fmtNum = n => Number(n).toLocaleString('fr-FR').replaceAll('\u202f', ' ');

  // Indeks čvorova
  const nodes = DATA.dogadaji.map(d => ({
    ...d,
    short: (DATA.kratko && DATA.kratko[d.id]) || d.label,
    specimen: (DATA.primjerci && DATA.primjerci[d.id]) || null,
    laterSpecimen: (DATA.kasnijiPrimjerci && DATA.kasnijiPrimjerci[d.id]) || null,
    witness: (DATA.svjedoci && DATA.svjedoci[d.id]) || null,
    urls: (DATA.poveznice && DATA.poveznice[d.id]) || [],
    themes: new Set(),
    edges: [],
    places: [],
    people: [],
    story: null
  }));
  const byId = new Map(nodes.map(n => [n.id, n]));

  // Kronologija radnji
  const timelines = DATA.kronologija.timelines;
  for (const tl of timelines) {
    for (const id of tl.events) {
      const n = byId.get(id);
      if (n) n.story = tl;
    }
  }

  // Teme i objašnjene veze iz prijedlog-claude/podaci/veze.json
  const vezeByPair = new Map();
  for (const grp of DATA.veze) {
    for (const v of grp.veze) {
      const [a, b] = v.par.split(' ');
      vezeByPair.set(`${grp.tema}|${a}|${b}`, v);
      vezeByPair.set(`${grp.tema}|${b}|${a}`, v);
    }
  }

  const allEdges = [];
  DATA.teme.forEach((t, ti) => {
    t.index = ti;
    t.nodeSet = new Set();
    const seen = new Set();
    for (const route of t.routes) {
      const dash = route.startsWith('?');
      const ids = route.replace(/^\?/, '').split(' ');
      for (let i = 1; i < ids.length; i++) {
        const a = ids[i - 1], b = ids[i];
        const k = [a, b].sort().join('|');
        if (seen.has(k)) continue;
        seen.add(k);
        const aNode = byId.get(a), bNode = byId.get(b);
        const meta = vezeByPair.get(`${t.title}|${a}|${b}`) || {};
        const edge = {
          id: `${ti}:${a}:${b}`,
          a, b, aNode, bNode,
          theme: t,
          themeIndex: ti,
          color: t.color,
          uncertain: dash || meta.sigurnost === 'otvoreno',
          vrsta: meta.vrsta || (dash ? 'usporedba' : 'motiv'),
          sigurnost: meta.sigurnost || (dash ? 'otvoreno' : 'usporedba'),
          opis: meta.opis || `Poveznica u temi „${t.title}”.`
        };
        allEdges.push(edge);
        aNode.themes.add(ti); bNode.themes.add(ti);
        t.nodeSet.add(aNode); t.nodeSet.add(bNode);
        aNode.edges.push({ other: bNode, edge });
        bNode.edges.push({ other: aNode, edge });
      }
    }
  });

  // Mjesta (57) i Ljudi (66)
  const places = DATA.mjesta.map((m, i) => ({
    ...m,
    index: i,
    nodes: m.cvorovi.map(id => byId.get(id)).filter(Boolean)
  }));
  for (const p of places) for (const n of p.nodes) n.places.push(p);

  const people = DATA.ljudi.map((l, i) => ({
    ...l,
    index: i,
    nodes: l.cvorovi.map(id => byId.get(id)).filter(Boolean)
  }));
  for (const l of people) for (const n of l.nodes) n.people.push(l);

  // Napomene parova pojava-predaja
  const pairNotes = new Map();
  for (const [a, b, note] of (DATA.napomene || [])) {
    pairNotes.set(`${a}|${b}`, note);
    pairNotes.set(`${b}|${a}`, note);
  }

  // Usporedba katastrofa
  const hazards = DATA.kronologija.hazards.map(id => byId.get(id)).filter(Boolean);
  const geology = DATA.kronologija.geology.map(id => byId.get(id)).filter(Boolean);
  const myths = timelines.filter(t => t.kind === 'myth');
  const serialYear = y => y > 0 ? y - 1 : y;
  const gapYears = (geoNode, tl) => {
    const [lo, hi] = geoNode.range || [geoNode.year, geoNode.year];
    return Math.max(0, serialYear(tl.lo) - serialYear(hi), serialYear(lo) - serialYear(tl.hi));
  };
  const sameArea = (geoId, tlId) => DATA.kronologija.sameArea.some(([a, b]) => a === geoId && b === tlId);
  const rankHazards = (eps = 150, onlySame = false) => hazards.map(h => ({
    h,
    matches: myths
      .filter(m => (!onlySame || sameArea(h.id, m.events[0])) && gapYears(h, m) <= eps)
      .sort((a, b) => gapYears(h, a) - gapYears(h, b))
  })).sort((a, b) => b.matches.length - a.matches.length || a.h.year - b.h.year);

  // Vremenska transformacija (kompresija prije 4000. pr. Kr.)
  const TL_CUT = -4000, TL_RATIO = 8;
  const tlTime = y => y < TL_CUT ? TL_CUT + (y - TL_CUT) / TL_RATIO : y > 0 ? y - 1 : y;
  const tlYear = u => Math.round(u < TL_CUT ? TL_CUT + (u - TL_CUT) * TL_RATIO : u >= 0 ? u + 1 : u) || -1;

  // Kros-reference za bilo koji čvor
  function crossRefs(n) {
    const refY = n.story ? Math.round((n.story.lo + n.story.hi) / 2) : n.year;
    const sameEra = nodes.filter(o => o !== n && Math.abs((o.story ? Math.round((o.story.lo + o.story.hi) / 2) : o.year) - refY) <= 300)
      .sort((a, b) => Math.abs(a.year - n.year) - Math.abs(b.year - n.year))
      .slice(0, 6);
    const p0 = n.places[0];
    const nearby = p0 ? nodes.filter(o => o !== n && o.places.some(op => Math.hypot(op.lon - p0.lon, op.lat - p0.lat) < 6.0)).slice(0, 6) : [];
    return { sameEra, nearby };
  }

  // Izvoz JSON-a (izvornih 5 datoteka iz data/)
  function exportJSON() {
    const payload = {
      dogadaji: DATA.dogadaji,
      teme: DATA.teme,
      kronologija: DATA.kronologija,
      sumer: DATA.sumer,
      postavke: DATA.postavke
    };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' }));
    a.download = 'atlas-predaja-podaci.json';
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2500);
  }

  // D3 Karta / Globus (radi i kao 3D ortografski globus i kao ravni Natural Earth atlas)
  function createMapController(canvas, opts = {}) {
    const ctx = canvas.getContext('2d');
    const mode = opts.projection || 'orthographic'; // 'orthographic' | 'naturalEarth'
    const proj = mode === 'naturalEarth'
      ? d3.geoNaturalEarth1()
      : d3.geoOrthographic().precision(0.45);
    const path = d3.geoPath(proj, ctx);
    const sphere = { type: 'Sphere' };
    const graticule = d3.geoGraticule().step([20, 20])();

    let lon = 35, lat = 29, zoom = 1;
    let panX = 0, panY = 0;
    let w = 0, h = 0, raf = 0;
    let hitTargets = [];

    const state = {
      selectedId: null,
      themeIdx: -1,
      personName: '',
      roleFilter: '', // '', 'radnja', 'zapis', 'pojava'
      timeMode: 'record', // 'record' | 'story'
      timeFilter: null, // null | [lo, hi]
      palette: opts.palette || {
        ocean0: '#163d4d', ocean1: '#0a1f28', border: '#c7aa70',
        land: '#b8af8c', landStroke: '#e5cfa4', river: 'rgba(54, 130, 150, 0.55)',
        radnja: '#f29668', zapis: '#7bb2f2', pojava: '#59d4be',
        text: '#f5efe6', textHalo: '#081117', grid: 'rgba(255,255,255,0.08)'
      }
    };

    const roleColor = r => r === 'radnja' ? state.palette.radnja : r === 'zapis' ? state.palette.zapis : state.palette.pojava;

    function nodeInFilter(n) {
      if (state.themeIdx >= 0 && !DATA.teme[state.themeIdx].nodeSet.has(n)) return false;
      if (state.personName && !n.people.some(p => p.ime === state.personName)) return false;
      if (state.timeFilter) {
        if (state.timeMode === 'story' && n.kind === 'text' && !n.story) return false;
        const [a, b] = state.timeMode === 'story' && n.story ? [n.story.lo, n.story.hi] : (n.range || [n.year, n.year]);
        if (b < state.timeFilter[0] || a > state.timeFilter[1]) return false;
      }
      return true;
    }

    function queue() {
      if (!raf) raf = requestAnimationFrame(draw);
    }

    function flyTo(targetLon, targetLat, targetZoom = 2.6) {
      const l0 = lon, a0 = lat, z0 = zoom;
      const t0 = performance.now(), dur = 420;
      function step(t) {
        const p = clamp((t - t0) / dur, 0, 1);
        const e = 1 - Math.pow(1 - p, 3);
        lon = l0 + (targetLon - l0) * e;
        lat = a0 + (targetLat - a0) * e;
        zoom = z0 + (targetZoom - z0) * e;
        draw();
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    function drawShape(geo, fill, stroke, lw = 1) {
      ctx.beginPath();
      path(geo);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
    }

    function draw() {
      raf = 0;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      if (!w || !h) return;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      if (mode === 'naturalEarth') {
        const baseScale = Math.min(w / 5.4, h / 2.85) * zoom;
        proj.scale(baseScale).translate([w / 2 + panX, h / 2 + panY]).clipExtent([[0, 0], [w, h]]);
        drawShape(sphere, state.palette.ocean0, state.palette.border, 1);
      } else {
        const r = Math.min(w, h) * 0.44 * zoom;
        proj.translate([w / 2, h / 2]).rotate([-lon, -lat]).scale(r).clipExtent([[0, 0], [w, h]]);
        const grad = ctx.createRadialGradient(w * 0.42, h * 0.34, r * 0.05, w / 2, h / 2, r);
        grad.addColorStop(0, state.palette.ocean0);
        grad.addColorStop(1, state.palette.ocean1);
        drawShape(sphere, grad, state.palette.border, 1.2);
      }

      drawShape(graticule, null, state.palette.grid, 0.7);
      drawShape(LAND, state.palette.land, state.palette.landStroke, 0.65);
      drawShape(RIVERS, null, state.palette.river, zoom > 2 ? 1.35 : 0.75);

      // Odredi vidljive čvorove i mjesta
      const activeIds = new Set(nodes.filter(nodeInFilter).map(n => n.id));
      const selNode = state.selectedId ? byId.get(state.selectedId) : null;

      // Tematske rute ili veze odabranog čvora na karti
      const arcs = [];
      if (state.themeIdx >= 0) {
        for (const ed of allEdges) if (ed.themeIndex === state.themeIdx) arcs.push(ed);
      } else if (selNode) {
        for (const { edge } of selNode.edges) arcs.push(edge);
      }
      for (const ed of arcs) {
        const pa = ed.aNode.places[0], pb = ed.bNode.places[0];
        if (!pa || !pb || (pa.lon === pb.lon && pa.lat === pb.lat)) continue;
        ctx.save();
        if (ed.uncertain) ctx.setLineDash([4, 4]);
        drawShape({ type: 'LineString', coordinates: [[pa.lon, pa.lat], [pb.lon, pb.lat]] }, null,
          selNode ? state.palette.border : roleColor('radnja'), selNode ? 1.7 : 2.1);
        ctx.restore();
      }

      // Oznake mjesta (grupirane po lokaciji)
      hitTargets = [];
      const visiblePlaces = [];
      for (const p of places) {
        if (state.roleFilter && p.uloga !== state.roleFilter) continue;
        const matchedNodes = p.nodes.filter(n => activeIds.has(n.id));
        if (!matchedNodes.length) continue;

        // Ortografska vidljivost (prednja polutka)
        if (mode === 'orthographic') {
          const dist = d3.geoDistance([p.lon, p.lat], [lon, lat]);
          if (dist > Math.PI / 2 - 0.04) continue;
        }
        const xy = proj([p.lon, p.lat]);
        if (!xy) continue;
        const [x, y] = xy;
        if (x < -12 || x > w + 12 || y < -12 || y > h + 12) continue;

        const isSel = selNode && matchedNodes.includes(selNode);
        visiblePlaces.push({ p, matchedNodes, x, y, isSel });
      }

      // Crtaj prvo ne-odabrane, zatim odabrane na vrh
      visiblePlaces.sort((a, b) => Number(a.isSel) - Number(b.isSel));
      for (const item of visiblePlaces) {
        const { p, matchedNodes, x, y, isSel } = item;
        const c = roleColor(p.uloga);
        const rad = isSel ? 7.5 : (matchedNodes.length > 1 ? 6.0 : 4.6);

        if (p.km > 0) {
          ctx.save();
          ctx.beginPath();
          const haloR = clamp((p.km / 140) * zoom * 3.2, rad + 4, 30);
          ctx.arc(x, y, haloR, 0, Math.PI * 2);
          ctx.strokeStyle = c;
          ctx.globalAlpha = isSel ? 0.65 : 0.25;
          ctx.setLineDash([3, 3]);
          ctx.lineWidth = 1.1;
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        ctx.beginPath();
        if (p.uloga === 'pojava') {
          ctx.translate(x, y); ctx.rotate(Math.PI / 4);
          ctx.rect(-rad, -rad, rad * 2, rad * 2);
        } else if (p.uloga === 'zapis') {
          ctx.rect(x - rad, y - rad, rad * 2, rad * 2);
        } else {
          ctx.arc(x, y, rad, 0, Math.PI * 2);
        }
        ctx.fillStyle = c;
        ctx.fill();
        ctx.lineWidth = isSel ? 2.2 : 1.3;
        ctx.strokeStyle = isSel ? state.palette.text : state.palette.textHalo;
        ctx.stroke();
        ctx.restore();

        if (matchedNodes.length > 1 && zoom < 2.2 && !isSel) {
          ctx.save();
          ctx.font = '600 9.5px sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillStyle = state.palette.textHalo;
          ctx.fillText(String(matchedNodes.length), x, y + 0.5);
          ctx.restore();
        }

        if (isSel || zoom > 2.3 || (state.themeIdx >= 0 && matchedNodes.length > 0)) {
          ctx.save();
          ctx.font = (isSel ? '600 12px ' : '500 10.5px ') + 'sans-serif';
          ctx.textAlign = 'center';
          ctx.lineWidth = 3.5;
          ctx.strokeStyle = state.palette.textHalo;
          ctx.strokeText(p.naziv, x, y - rad - 6);
          ctx.fillStyle = state.palette.text;
          ctx.fillText(p.naziv, x, y - rad - 6);
          ctx.restore();
        }

        hitTargets.push({ x, y, r: rad + 6, place: p, nodes: matchedNodes });
      }
      if (opts.onDraw) opts.onDraw({ visibleCount: visiblePlaces.length, zoom, lon, lat });
    }

    // Interakcije mišem/dodirom
    let drag = null;
    canvas.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      drag = { cx: e.clientX, cy: e.clientY, lon, lat, panX, panY, moved: false };
    });
    window.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.cx, dy = e.clientY - drag.cy;
      if (!drag.moved && Math.hypot(dx, dy) > 4) drag.moved = true;
      if (!drag.moved) return;
      if (mode === 'naturalEarth') {
        panX = drag.panX + dx;
        panY = drag.panY + dy;
      } else {
        const sens = 0.28 / zoom;
        lon = drag.lon - dx * sens;
        lat = clamp(drag.lat + dy * sens, -75, 75);
      }
      queue();
    });
    window.addEventListener('pointerup', e => {
      if (!drag) return;
      const wasMoved = drag.moved;
      drag = null;
      if (!wasMoved && e.target === canvas) {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left, my = e.clientY - rect.top;
        const found = findHit(mx, my);
        if (found && opts.onPick) opts.onPick(found);
      }
    });
    canvas.addEventListener('pointermove', e => {
      if (drag) return;
      const rect = canvas.getBoundingClientRect();
      const found = findHit(e.clientX - rect.left, e.clientY - rect.top);
      canvas.style.cursor = found ? 'pointer' : 'grab';
      if (opts.onHover) opts.onHover(found, e);
    });
    canvas.addEventListener('pointerleave', () => { if (opts.onHover) opts.onHover(null); });
    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      zoom = clamp(zoom * (e.deltaY > 0 ? 0.85 : 1.18), 1, 16);
      queue();
    }, { passive: false });

    function findHit(mx, my) {
      let best = null, bestD = Infinity;
      for (const t of hitTargets) {
        const d = Math.hypot(mx - t.x, my - t.y);
        if (d <= t.r && d < bestD) { best = t; bestD = d; }
      }
      return best;
    }

    return {
      state,
      draw: queue,
      flyTo,
      zoomBy: f => { zoom = clamp(zoom * f, 1, 16); queue(); },
      reset: () => { lon = 35; lat = 29; zoom = 1; panX = 0; panY = 0; queue(); }
    };
  }

  window.ATLAS = {
    DATA, nodes, byId, timelines, allEdges, places, people,
    hazards, geology, myths, pairNotes,
    norm, clamp, fmtYear, fmtSpan, fmtNum,
    gapYears, sameArea, rankHazards, tlTime, tlYear, crossRefs,
    exportJSON, createMapController
  };
})();
