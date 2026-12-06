// Membuat gambar buket, tangkai, dan kemasan di public/images. Jalankan: npm run images
const fs = require('fs'), path = require('path'), F = require('../public/flowers.js');
const out = path.join(__dirname, '..', 'public', 'images');
const buket = {
  romansa:  [[['rose', '#c8324a', 8], ['rose', '#8f1f3a', 3]], '#e9d3d8', '#f6d9dc'],
  peony:    [[['peony', '#f09ab3', 6], ['peony', '#f8cdd8', 4], ['daisy', '#ffffff', 3]], '#f2e6d0', '#fbe6ea'],
  matahari: [[['sunflower', '#f7b928', 6], ['daisy', '#ffffff', 3]], '#d9b98a', '#fff0c4'],
  tulus:    [[['rose', '#ffffff', 6], ['daisy', '#ffffff', 5], ['peony', '#f6e8ee', 2]], '#dfe8da', '#e6eee4'],
  tulip:    [[['tulip', '#f27d9b', 6], ['tulip', '#f7c35a', 4], ['tulip', '#ffffff', 3]], '#d9b98a', '#e7f0dc'],
  lavender: [[['lavender', '#9a82c9', 7], ['peony', '#ffffff', 4], ['rose', '#f4d4dc', 3]], '#e5dcc8', '#ece6f4'],
  daisy:    [[['daisy', '#ffffff', 10], ['daisy', '#fff3c8', 4]], '#f0d9b5', '#e1eff6'],
  bridal:   [[['peony', '#fbe3e8', 6], ['rose', '#ffffff', 5], ['rose', '#f6c1cd', 3], ['daisy', '#ffffff', 3]], '#fffaf0', '#f9ebee']
};
for (const [n, [list, wrap, bg]] of Object.entries(buket)) fs.writeFileSync(path.join(out, n + '.svg'), F.bouquet(F.layout(list), { wrap, bg }));
const stems = { mawar: ['rose', '#c8324a'], peonyst: ['peony', '#f09ab3'], tulipst: ['tulip', '#f27d9b'], daisyst: ['daisy', '#ffffff'], mataharist: ['sunflower', '#f7b928'], lavenderst: ['lavender', '#9a82c9'] };
for (const [n, [t, c]] of Object.entries(stems)) fs.writeFileSync(path.join(out, 'tangkai-' + n + '.svg'), F.single(t, c, '#f3ece4'));
const wraps = { kraft: '#d9b98a', blush: '#f3c9d2', sage: '#b9cdb0' };
for (const [n, c] of Object.entries(wraps)) fs.writeFileSync(path.join(out, 'kemasan-' + n + '.svg'), F.bouquet(F.layout([['daisy', '#ffffff', 5]]), { wrap: c, bg: '#f3ece4' }));
console.log('Selesai membuat gambar');
