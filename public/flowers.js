// Penggambar bunga (SVG). Dipakai browser (pratinjau rakit buket) dan scripts/make-images.js.
(function (g) {
  const mix = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const ell = (rx, ry, cy, rot, fill, st) => `<ellipse rx="${rx}" ry="${ry}" cy="${cy}" transform="rotate(${rot})" fill="${fill}" stroke="${st}" stroke-width="1.2"/>`;
  const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i, i * 360 / n)).join('');
  const H = {
    rose: (r, c) => [1, .8, .6, .42, .26].map((k, i) => `<circle r="${r * k}" fill="${mix(c, i % 2 ? '#000' : '#fff', .12)}" stroke="${mix(c, '#000', .3)}" stroke-width="1.5"/>`).join('') + `<path d="M${-r * .14} 0a${r * .14} ${r * .14} 0 1 1 ${r * .14} ${r * .14}" fill="none" stroke="${mix(c, '#000', .4)}" stroke-width="2"/>`,
    peony: (r, c) => [0, 1].map(l => ring(11, (i, a) => ell(r * (.46 - l * .1), r * (.6 - l * .14), -r * (.46 - l * .2), a + l * 16, mix(c, '#fff', l * .22), mix(c, '#000', .2)))).join('') + `<circle r="${r * .13}" fill="#f2c94c"/>`,
    daisy: (r, c) => ring(14, (i, a) => ell(r * .15, r * .42, -r * .6, a, c, mix(c, '#000', .18))) + `<circle r="${r * .26}" fill="#f2b705"/>`,
    sunflower: (r, c) => [0, 1].map(l => ring(18, (i, a) => ell(r * .12, r * .4, -r * .68, a + l * 10, mix(c, '#000', l * .08), mix(c, '#000', .3)))).join('') + `<circle r="${r * .44}" fill="#5a3a1e"/><circle r="${r * .28}" fill="#3e2714"/>`,
    tulip: (r, c) => [-22, 22, 0].map(a => `<path transform="rotate(${a})" d="M0 ${r * .7}C${-r * .8} ${r * .3} ${-r * .65} ${-r * .9} 0 ${-r * 1.1}C${r * .65} ${-r * .9} ${r * .8} ${r * .3} 0 ${r * .7}Z" fill="${mix(c, '#fff', a ? 0 : .18)}" stroke="${mix(c, '#000', .22)}" stroke-width="1.3"/>`).join(''),
    lavender: (r, c) => Array.from({ length: 8 }, (_, i) => ell(r * .2, r * .17, r * .9 - i * r * .26, i % 2 ? 14 : -14, mix(c, '#fff', i * .03), mix(c, '#000', .2))).join('')
  };
  const leaf = (x, y, rot, s, c) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0C${-18 * s} ${-30 * s} ${-14 * s} ${-80 * s} 0 ${-110 * s}C${14 * s} ${-80 * s} ${18 * s} ${-30 * s} 0 0Z" fill="${c}"/><path d="M0 0V${-100 * s}" stroke="#fff" stroke-opacity=".3"/></g>`;

  // Menyusun daftar [jenis, warna, jumlah] menjadi posisi kepala bunga.
  function layout(list) {
    const t = []; list.forEach(([type, c, n]) => { for (let i = 0; i < n; i++) t.push({ type, c }); });
    const n = t.length, r = n <= 4 ? 70 : n <= 8 ? 58 : n <= 14 ? 48 : 40;
    return t.map((h, i) => { const a = i * 2.4 + 1, k = n === 1 ? 0 : Math.sqrt((i + .4) / n); return { ...h, r, x: 300 + k * 135 * Math.cos(a), y: 285 + k * 100 * Math.sin(a), rot: ((i * 53) % 40) - 20 }; }).sort((a, b) => a.y - b.y);
  }
  const bgDef = (id, bg) => `<linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="${mix(bg, '#000', .1)}"/></linearGradient>`;

  function bouquet(heads, o = {}) {
    const wrap = o.wrap || '#d9b98a', rib = o.ribbon || mix(wrap, '#000', .35), bg = o.bg || '#f7e3e6', id = o.id || 'w';
    const stems = heads.map(h => `<path d="M${h.x} ${h.y}Q${(h.x + 300) / 2} 480 ${300 + (h.x - 300) * .12} 640" stroke="#4d7a4d" stroke-width="5" fill="none"/>`).join('');
    const leaves = [-3, -2, -1, 0, 1, 2, 3].map(i => leaf(300 + i * 52, 452 - Math.abs(i) * 6, i * 16, 1, i % 2 ? '#5d8c55' : '#3f6b44')).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800"><defs>${bgDef(id, bg)}<linearGradient id="${id}w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${mix(wrap, '#000', .1)}"/><stop offset=".5" stop-color="${mix(wrap, '#fff', .2)}"/><stop offset="1" stop-color="${mix(wrap, '#000', .12)}"/></linearGradient></defs>
<rect width="600" height="800" fill="url(#${id}b)"/><circle cx="300" cy="300" r="215" fill="#fff" opacity=".35"/><ellipse cx="300" cy="778" rx="90" ry="12" fill="#000" opacity=".12"/>
${stems}${leaves}
<path d="M140 450Q300 400 460 450L332 772Q300 784 268 772Z" fill="url(#${id}w)"/><path d="M140 450Q300 500 460 450" fill="none" stroke="${mix(wrap, '#000', .2)}" stroke-width="2"/><path d="M250 470L290 770M350 470L310 770" stroke="#000" stroke-opacity=".08" stroke-width="3"/>
${heads.map(h => `<g transform="translate(${h.x.toFixed(1)} ${h.y.toFixed(1)}) rotate(${h.rot})">${H[h.type](h.r, h.c)}</g>`).join('')}
<g transform="translate(300 585)"><path d="M0 0C-70-46-80 36 0 0C70-46 80 36 0 0Z" fill="${rib}"/><circle r="9" fill="${mix(rib, '#fff', .2)}"/><path d="M-6 8L-30 70M6 8L30 70" stroke="${rib}" stroke-width="7" stroke-linecap="round"/></g></svg>`;
  }
  function single(type, c, bg) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800"><defs>${bgDef('s', bg)}</defs><rect width="600" height="800" fill="url(#sb)"/><circle cx="300" cy="280" r="190" fill="#fff" opacity=".35"/>
<path d="M300 340C300 520 310 640 300 760" stroke="#4d7a4d" stroke-width="8" fill="none"/>${leaf(300, 650, -50, 1.2, '#4f7f4b')}${leaf(300, 560, 55, 1.1, '#3f6b44')}<g transform="translate(300 270)">${H[type](120, c)}</g></svg>`;
  }
  const api = { bouquet, layout, single, mix };
  g.Flowers = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
