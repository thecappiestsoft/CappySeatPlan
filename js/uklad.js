/* Geometria sali i rozsadzanie według reguł. Bez ekranu, sprawdzane w Node. Jednostka: 50 cm. Tablica jest u góry. */
(function (g) {
  'use strict';
  const S = g.SP = {}, MW = 1.6, MH = 1.2; S.MW = MW; S.MH = MH;
  S.los = z => () => { z = (z + 0x6D2B79F5) | 0; let t = Math.imul(z ^ (z >>> 15), 1 | z); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  /* wielkość rzeczy przed obrotem; ławka: 1–3 miejsca w rzędzie, 4 miejsca = stolik 2 × 2 */
  S.wym = i => i.type === 'desk' ? i.seats === 4 ? [2 * MW, 2 * MH] : [i.seats * MW, MH] : i.type === 'board' ? [6, .5] : i.type === 'teacher' ? [3, 1.2] : i.type === 'door' ? [2, .5] : [3, .4];
  S.miejsca = i => { if (i.type !== 'desk') return []; const n = i.seats, a = (i.rot || 0) * Math.PI / 180, w = []; for (let k = 0; k < n; k++) { const dx = n === 4 ? (k % 2 - .5) * MW : (k - (n - 1) / 2) * MW, dy = n === 4 ? (k > 1 ? .5 : -.5) * MH : 0; w.push({ id: i.id + '#' + k, desk: i.id, x: i.x + dx * Math.cos(a) - dy * Math.sin(a), y: i.y + dx * Math.sin(a) + dy * Math.cos(a), rot: i.rot || 0 }); } return w; };
  S.obrys = i => { const [w, h] = S.wym(i), a = (i.rot || 0) * Math.PI / 180, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)); return [w * c + h * s, w * s + h * c]; };
  const odl = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), OBOK = 2.4;
  S.sala = room => {
    const m = room.items.flatMap(S.miejsca), n = m.length, obok = m.map(() => []); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (m[i].desk === m[j].desk && odl(m[i], m[j]) < 2.1 || odl(m[i], m[j]) <= OBOK) { obok[i].push(j); obok[j].push(i); }
    const rz = t => room.items.filter(i => i.type === t), tab = rz('board'), do_ = (l, p) => Math.min(...l.map(i => { const [w, h] = S.obrys(i); return Math.hypot(Math.max(0, Math.abs(p.x - i.x) - w / 2), Math.max(0, Math.abs(p.y - i.y) - h / 2)); }));
    const d = m.map(p => tab.length ? do_(tab, p) : p.y), mi = Math.min(...d), mx = Math.max(...d), st = {}; const wz = f => m.map((p, i) => i).filter(f);
    st.front = wz(i => d[i] <= mi + Math.max(.6, (mx - mi) / 3)); st.back = wz(i => mx - mi > 1.5 && d[i] >= mx - (mx - mi) / 4); st.notback = wz(i => !st.back.includes(i));
    const blisko = t => { const l = rz(t); if (!l.length || !n) return []; const q = m.map(p => do_(l, p)), a = Math.min(...q); return wz(i => q[i] <= Math.max(3.2, a + 1.8)); }; st.window = blisko('window'); st.door = blisko('door'); st.teacher = blisko('teacher'); st.own = wz(i => (room.own || []).includes(m[i].id));
    return { m, obok, st, d, mi, mx };
  };

  /* --- szablony --- */
  let nr = 0; const lawka = (seats, x, y, rot = 0) => ({ id: 'd' + (++nr), type: 'desk', seats, x, y, rot });
  const rama = (w, h, nauk = w - 3.5) => [{ id: 't1', type: 'board', x: w / 2, y: .5, rot: 0 }, { id: 'b1', type: 'teacher', x: nauk, y: 2.3, rot: 0 }, { id: 'o1', type: 'window', x: .3, y: h * .35, rot: 90 }, { id: 'o2', type: 'window', x: .3, y: h * .7, rot: 90 }, { id: 'dr', type: 'door', x: w - .4, y: h - 2, rot: 90 }];
  S.SZABLONY = { rzedy: 'Rzędy|Rows', podkowa: 'Podkowa|Horseshoe', wyspy: 'Wyspy po 4|Tables of 4', pracownia: 'Pracownia przy ścianach|Computer lab', pojedyncze: 'Pojedyncze ławki|Single desks', pusta: 'Pusta sala|Empty room' };
  S.szablon = (t, ile = 30) => {
    nr = 0; const it = []; let w = 17, h = 18;
    if (t === 'rzedy') { const r = Math.max(2, Math.ceil(ile / 6)); h = 5.200 + r * 2.6; for (let y = 0; y < r; y++) for (let x = 0; x < 3; x++) it.push(lawka(2, 3.8 + x * 4.7, 5 + y * 2.6)); }
    else if (t === 'pojedyncze') { const r = Math.max(2, Math.ceil(ile / 5)); h = 5.200 + r * 2.6; for (let y = 0; y < r; y++) for (let x = 0; x < 5; x++) it.push(lawka(1, 2.7 + x * 2.9, 5 + y * 2.6)); }
    else if (t === 'wyspy') { const r = Math.max(1, Math.ceil(ile / 12)); h = 5 + r * 4.6; for (let y = 0; y < r; y++) for (let x = 0; x < 3; x++) it.push(lawka(4, 3.8 + x * 4.7, 5.800 + y * 4.6)); }
    else if (t === 'podkowa') { const bok = Math.max(2, Math.ceil((ile - 8) / 4)), y0 = 5.500; h = y0 + bok * 3.2 + 2.4; for (let i = 0; i < bok; i++) { it.push(lawka(2, 2, y0 + i * 3.2, 270)); it.push(lawka(2, w - 2, y0 + i * 3.2, 90)); } for (let i = 0; i < 4; i++) it.push(lawka(2, 3.7 + i * 3.2, h - 1.400)); }
    else if (t === 'pracownia') { const bok = Math.max(3, Math.ceil((ile - 6) / 2)); h = 5 + bok * 2.500 + 1; for (let i = 0; i < bok; i++) { it.push(lawka(1, 1.600, 5 + i * 2.500, 270)); it.push(lawka(1, w - 1.600, 5 + i * 2.500, 90)); } for (let i = 0; i < 6; i++) it.push(lawka(1, 2.600 + i * 2.360, h - 1)); }
    else h = 16;
    const f = rama(w, h); if (t === 'podkowa' || t === 'pracownia') { f[2].x = f[3].x = .3; f[4].y = 3; } h = Math.round(h * 2) / 2; it.forEach(i => { i.x = Math.round(i.x * 10) / 10; i.y = Math.round(i.y * 10) / 10; }); return { w, h, items: [...f, ...it], own: [] };
  };

  /* --- sprzeczności: sprawdzane przed losowaniem --- */
  /* wynik: lista {k: rodzaj, r: [reguły], …}; pusta = można rozsadzać */
  S.sprzeczne = (sala, ucz, reguly, blok = {}) => {
    const zle = [], n = sala.m.length, U = new Set(ucz), R = reguly.filter(r => r.weight === 'hard' && U.has(r.a) && (r.type === 'zone' || U.has(r.b))); if (ucz.length > n) zle.push({ k: 'malo', r: [], brak: ucz.length - n, n });
    const gdzie = {}; Object.entries(blok).forEach(([s, u]) => { const i = sala.m.findIndex(x => x.id === s); if (i >= 0 && U.has(u)) gdzie[u] = i; });
    const razem = R.filter(r => r.type === 'together'), osobno = R.filter(r => r.type === 'apart'), par = {}; const kor = x => { while (par[x] && par[x] !== x) x = par[x]; return x; }; razem.forEach(r => { par[kor(r.a)] = kor(r.b); });
    const gr = {}; razem.flatMap(r => [r.a, r.b]).forEach(x => { (gr[kor(x)] = gr[kor(x)] || new Set()).add(x); });
    osobno.forEach(o => { const q = razem.find(r => (r.a === o.a && r.b === o.b) || (r.a === o.b && r.b === o.a)); if (q) zle.push({ k: 'para', r: [q, o] }); });
    const sklad = []; { const byl = new Set(); sala.m.forEach((_, i) => { if (byl.has(i)) return; const q = [i]; byl.add(i); for (let z = 0; z < q.length; z++) sala.obok[q[z]].forEach(j => { if (!byl.has(j)) { byl.add(j); q.push(j); } }); sklad.push(q.length); }); } const naj = Math.max(0, ...sklad);
    Object.values(gr).forEach(s => { if (s.size > naj) zle.push({ k: 'grupa', r: razem.filter(r => s.has(r.a)), ile: s.size, naj }); });
    const stopien = {}; razem.forEach(r => { stopien[r.a] = (stopien[r.a] || 0) + 1; stopien[r.b] = (stopien[r.b] || 0) + 1; }); const ms = Math.max(0, ...sala.obok.map(o => o.length)); Object.keys(stopien).forEach(u => { if (stopien[u] > ms) zle.push({ k: 'sasiedzi', r: razem.filter(r => r.a === u || r.b === u), ile: stopien[u], naj: ms }); });
    const strefy = {}; R.filter(r => r.type === 'zone').forEach(r => { (strefy[r.a] = strefy[r.a] || []).push(r); });
    const doz = {}; Object.keys(strefy).forEach(u => { doz[u] = sala.m.map((_, i) => i).filter(i => strefy[u].every(r => sala.st[r.zone].includes(i))); const pusta = strefy[u].find(r => !sala.st[r.zone].length); if (pusta) zle.push({ k: 'pusta', r: [pusta] }); else if (!doz[u].length) zle.push({ k: 'strefy', r: strefy[u] }); else if (gdzie[u] != null && !doz[u].includes(gdzie[u])) zle.push({ k: 'blokada', r: strefy[u] }); });
    const zaj = new Set(Object.values(gdzie)); ['front', 'back', 'notback', 'window', 'door', 'teacher', 'own'].forEach(z => { const r = R.filter(x => x.type === 'zone' && x.zone === z), os = new Set(r.map(x => x.a)), wolne = sala.st[z].filter(i => !zaj.has(i) || [...os].some(u => gdzie[u] === i)).length; if (wolne && os.size > wolne) zle.push({ k: 'pelna', r, ile: os.size, naj: wolne }); });
    osobno.forEach(o => { if (gdzie[o.a] != null && gdzie[o.b] != null && sala.obok[gdzie[o.a]].includes(gdzie[o.b])) zle.push({ k: 'blokada', r: [o] }); }); razem.forEach(o => { if (gdzie[o.a] != null && gdzie[o.b] != null && !sala.obok[gdzie[o.a]].includes(gdzie[o.b])) zle.push({ k: 'blokada', r: [o] }); });
    return zle;
  };

  S.zlamane = (sala, plan, reguly) => { const g2 = {}; sala.m.forEach((m, i) => { if (plan[m.id]) g2[plan[m.id]] = i; }); return reguly.filter(r => { const a = g2[r.a], b = g2[r.b]; if (a == null || (r.type !== 'zone' && b == null)) return false; return r.type === 'zone' ? !sala.st[r.zone].includes(a) : r.type === 'apart' ? sala.obok[a].includes(b) : !sala.obok[a].includes(b); }); };
  S.pary = (sala, plan) => { const w = []; sala.m.forEach((m, i) => sala.obok[i].forEach(j => { const a = plan[m.id], b = plan[sala.m[j].id]; if (i < j && a && b) w.push(a < b ? a + '|' + b : b + '|' + a); })); return w; };

  /* symulowane wyżarzanie: ruch = zamiana zawartości dwóch miejsc, start = losowo, ale osoby ze strefą najpierw */
  S.rozsadz = (sala, ucz, reguly, o = {}) => {
    const t0 = Date.now(), r = S.los(o.ziarno || 1), n = sala.m.length, N = ucz.length, nrU = {}; ucz.forEach((u, i) => { nrU[u] = i; }); const m = sala.m, sas = new Uint8Array(n * n), odle = new Float32Array(n * n); for (let i = 0; i < n; i++) { sala.obok[i].forEach(j => { sas[i * n + j] = 1; }); for (let j = 0; j < n; j++) odle[i * n + j] = odl(m[i], m[j]); }
    const spr = !!o.sprawdzian, RG = reguly.filter(q => nrU[q.a] != null && (q.type === 'zone' || nrU[q.b] != null)).map(q => ({ a: nrU[q.a], b: q.type === 'zone' ? -1 : nrU[q.b], t: q.type, w: q.weight === 'hard' ? 1000 : 25, s: q.type === 'zone' ? new Set(sala.st[q.zone]) : null }));
    const byly = new Float32Array(N * N); (o.byly || []).forEach((lista, k) => lista.forEach(p => { const [a, b] = p.split('|'), i = nrU[a], j = nrU[b]; if (i != null && j != null) { byly[i * N + j] += 12 / (k * .25 + 1); byly[j * N + i] = byly[i * N + j]; } }));
    const pa = []; for (let i = 0; i < n; i++) sala.obok[i].forEach(j => { if (i < j) pa.push([i, j]); }); const gl = sala.d.map(d => sala.mx > sala.mi ? (d - sala.mi) / (sala.mx - sala.mi) : 0), blok = new Uint8Array(n), stale = {}; Object.entries(o.blok || {}).forEach(([s, u]) => { const i = m.findIndex(x => x.id === s); if (i >= 0 && nrU[u] != null && stale[nrU[u]] == null) { blok[i] = 1; stale[nrU[u]] = i; } });
    const kto = new Int16Array(n), gdzie = new Int16Array(N);
    const koszt = () => { let k = 0; for (const q of RG) { const a = gdzie[q.a]; if (q.t === 'zone') { if (!q.s.has(a)) k += q.w; } else { const x = a * n + gdzie[q.b]; if (q.t === 'apart') { if (sas[x]) k += q.w; k += (spr ? 60 : 4) / (1 + odle[x]); } else if (!sas[x]) k += q.w + odle[x]; } } for (const [i, j] of pa) { const a = kto[i], b = kto[j]; if (a >= 0 && b >= 0) k += byly[a * N + b] + (spr ? 8 : 0); } if (N < n && !spr) for (let i = 0; i < N; i++) k += gl[gdzie[i]] * .4; return k; };
    const wolne = m.map((_, i) => i).filter(i => !blok[i]); let naj = null, najK = Infinity, proby = 0; if (N > n) return null;
    do {
      proby++; kto.fill(-1); for (const u in stale) { kto[stale[u]] = +u; gdzie[u] = stale[u]; } const doz = i => RG.filter(q => q.t === 'zone' && q.a === i && q.w >= 1000), kol = ucz.map((_, i) => i).filter(i => stale[i] == null).map(i => [i, doz(i).length ? wolne.filter(z => doz(i).every(q => q.s.has(z))).length : 999 + r()]).sort((a, b) => a[1] - b[1]);
      kol.forEach(([i]) => { let c = wolne.filter(z => kto[z] < 0), d = c.filter(z => doz(i).every(q => q.s.has(z))); if (d.length) c = d; const z = c[Math.floor(r() * c.length)]; kto[z] = i; gdzie[i] = z; });
      let k = koszt(), T = 30; const IT = 24000, chl = Math.pow(.05 / T, 1 / IT); if (k < najK) { najK = k; naj = kto.slice(); }
      if (wolne.length > 1) for (let it = 0; it < IT; it++, T *= chl) { const a = wolne[Math.floor(r() * wolne.length)], b = wolne[Math.floor(r() * wolne.length)]; if (a === b || (kto[a] < 0 && kto[b] < 0)) continue; const x = kto[a], y = kto[b]; kto[a] = y; kto[b] = x; if (y >= 0) gdzie[y] = a; if (x >= 0) gdzie[x] = b; const q = koszt(); if (q <= k || r() < Math.exp((k - q) / T)) { k = q; if (k < najK) { najK = k; naj = kto.slice(); } } else { kto[a] = x; kto[b] = y; if (x >= 0) gdzie[x] = a; if (y >= 0) gdzie[y] = b; } if (!(it & 1023) && Date.now() - t0 > 800) break; }
    } while (najK >= 1000 && Date.now() - t0 < 800);
    const plan = {}; naj.forEach((u, i) => { if (u >= 0) plan[m[i].id] = ucz[u]; }); return { plan, zlamane: S.zlamane(sala, plan, reguly), proby, ms: Date.now() - t0 };
  };
  /* grupy A/B: sąsiedzi dostają różne litery, o ile układ ławek na to pozwala */
  S.warianty = (sala, plan) => { const w = {}; sala.m.forEach((m, i) => { if (!plan[m.id] || w[m.id]) return; const q = [i]; w[m.id] = 'A'; let ost = sala.m.slice(0, i).reverse().find(x => w[x.id] && Math.abs(x.y - m.y) < .3); if (ost && w[ost.id] === 'A') w[m.id] = 'B'; for (let z = 0; z < q.length; z++) sala.obok[q[z]].forEach(j => { const b = sala.m[j].id; if (plan[b] && !w[b]) { w[b] = w[sala.m[q[z]].id] === 'A' ? 'B' : 'A'; q.push(j); } }); }); return w; };
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
