# Seruni Florist (Node.js + Postgres)

## Jalankan lokal
```
npm install
node server.js
```
Buka http://localhost:3000. Tanpa database, pesanan tersimpan di `data/orders.json`.
Untuk memakai database Neon: buat file `.env` berisi `DATABASE_URL=...`, lalu jalankan ulang.

## Deploy ke Vercel
Push ke GitHub, Import di vercel.com, lalu Storage > Create Database > Neon dan hubungkan ke project. Tabel dan 17 produk dibuat otomatis.

## Mengubah isi
- Produk: `lib/products.js` (atau tabel `products`). Gambar: `npm run images`.
- Status pesanan: ubah kolom `status` di tabel `orders` (Diproses, Dirangkai, Dikirim, Selesai).
