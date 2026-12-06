const fs = require('fs'), path = require('path');
const seed = require('./products');
const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const sql = url ? require('@neondatabase/serverless').neon(url) : null;
const FEE = 20000, FREE_OVER = 500000;
let ready = null;

// Tanpa DATABASE_URL, pesanan disimpan di data/orders.json (hanya untuk uji coba lokal).
const file = path.join(__dirname, '..', 'data', 'orders.json');
let local = null;
const load = () => local || (local = (() => { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return { seq: 0, orders: [] }; } })());
const flush = () => { try { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify(local, null, 1)); } catch {} };

function init() {
  if (!sql) return Promise.resolve();
  if (!ready) ready = (async () => {
    await sql`CREATE TABLE IF NOT EXISTS products (id INT PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL,
      occasion TEXT, price INT NOT NULL, description TEXT, image TEXT, extra TEXT)`;
    await sql`CREATE TABLE IF NOT EXISTS orders (id SERIAL PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL,
      address TEXT NOT NULL, deliver_on TEXT NOT NULL, message TEXT, items JSONB NOT NULL, total INT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Diproses', created_at TIMESTAMPTZ DEFAULT now())`;
    const [{ n }] = await sql`SELECT COUNT(*)::int AS n FROM products`;
    if (!n) for (const p of seed) await sql`INSERT INTO products (id,name,category,occasion,price,description,image,extra)
      VALUES (${p.id},${p.name},${p.category},${p.occasion},${p.price},${p.description},${p.image},${p.extra})`;
  })().catch(e => { ready = null; throw e; });
  return ready;
}

async function getProducts() {
  if (!sql) return seed;
  await init();
  return sql`SELECT * FROM products ORDER BY id`;
}

async function createOrder({ name, phone, address, deliver_on, message, items }) {
  const products = await getProducts();
  const lines = items.map(i => {
    const p = products.find(x => x.id === Number(i.id));
    if (!p) throw new Error('Produk tidak ditemukan');
    return { id: p.id, name: p.name, qty: Math.min(Math.max(parseInt(i.qty, 10) || 1, 1), 50), price: p.price };
  });
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const shipping = subtotal >= FREE_OVER ? 0 : FEE, total = subtotal + shipping;
  if (!sql) {
    const d = load(), id = ++d.seq;
    d.orders.push({ id, name, phone, address, deliver_on, message, items: lines, total, status: 'Diproses', created_at: new Date().toISOString() });
    flush();
    return { id, total, shipping };
  }
  await init();
  const [row] = await sql`INSERT INTO orders (name,phone,address,deliver_on,message,items,total)
    VALUES (${name},${phone},${address},${deliver_on},${message},${JSON.stringify(lines)}::jsonb,${total}) RETURNING id`;
  return { id: row.id, total, shipping };
}

const norm = s => String(s || '').replace(/\D/g, '').replace(/^62/, '0');
async function trackOrder(id, phone) {
  id = parseInt(id, 10);
  if (!id) return null;
  let o;
  if (!sql) o = load().orders.find(x => x.id === id);
  else { await init(); [o] = await sql`SELECT * FROM orders WHERE id = ${id}`; }
  if (!o || norm(o.phone) !== norm(phone)) return null;
  return { id: o.id, status: o.status, total: o.total, deliver_on: o.deliver_on, items: o.items, created_at: o.created_at };
}

module.exports = { getProducts, createOrder, trackOrder };
