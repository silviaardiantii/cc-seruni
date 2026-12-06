const { createOrder, trackOrder } = require('../lib/db');
const today = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); // tanggal WIB

module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      const o = await trackOrder(req.query.id, req.query.phone);
      return o ? res.status(200).json(o) : res.status(404).json({ error: 'Pesanan tidak ditemukan. Periksa nomor pesanan dan nomor WhatsApp.' });
    }
    if (req.method !== 'POST') return res.status(405).json({ error: 'Metode tidak diizinkan' });
    const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const o = {
      name: String(b.name || '').trim().slice(0, 100), phone: String(b.phone || '').trim().slice(0, 20),
      address: String(b.address || '').trim().slice(0, 400), deliver_on: String(b.deliver_on || ''),
      message: String(b.message || '').trim().slice(0, 200), items: Array.isArray(b.items) ? b.items.slice(0, 40) : []
    };
    if (!o.name || !/^[0-9+\s-]{8,20}$/.test(o.phone) || o.address.length < 10 || !o.items.length)
      return res.status(400).json({ error: 'Lengkapi nama, nomor WhatsApp, dan alamat dengan benar.' });
    if (!/^\d{4}-\d{2}-\d{2}$/.test(o.deliver_on) || o.deliver_on < today())
      return res.status(400).json({ error: 'Pilih tanggal pengiriman hari ini atau setelahnya.' });
    res.status(201).json(await createOrder(o));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Terjadi kendala di server. Coba lagi sebentar.' });
  }
};
