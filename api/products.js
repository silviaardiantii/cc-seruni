const { getProducts } = require('../lib/db');

module.exports = async (req, res) => {
  try {
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');
    res.status(200).json(await getProducts());
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Produk gagal dimuat. Coba muat ulang halaman.' });
  }
};
