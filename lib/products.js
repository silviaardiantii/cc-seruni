// Data awal. Otomatis masuk ke database saat pertama kali dijalankan.
// extra: "jenis:warna" untuk tangkai (dipakai pratinjau rakit buket), "wrap:warna" untuk kemasan.
const P = (id, name, category, occasion, price, description, image, extra = '') => ({ id, name, category, occasion, price, description, image: '/images/' + image + '.svg', extra });
module.exports = [
  P(1, 'Romansa Merah', 'Buket', 'Anniversary', 385000, 'Sebelas mawar merah tua dan merah cerah dalam kertas blush. Klasik untuk merayakan tahun yang terlewati.', 'romansa'),
  P(2, 'Peony Manja', 'Buket', 'Ulang Tahun', 465000, 'Peony merah muda berlapis dengan daisy putih. Lembut, penuh, dan wangi.', 'peony'),
  P(3, 'Matahari Ceria', 'Buket', 'Wisuda', 295000, 'Bunga matahari besar yang menyambut hari kelulusan dengan cerah.', 'matahari'),
  P(4, 'Putih Tulus', 'Buket', 'Duka Cita', 350000, 'Mawar, daisy, dan peony putih untuk menyampaikan belasungkawa dengan tenang.', 'tulus'),
  P(5, 'Tulip Pagi', 'Buket', 'Sekadar Hadiah', 325000, 'Tiga belas tulip merah muda, kuning, dan putih. Cocok untuk membuat hari biasa terasa istimewa.', 'tulip'),
  P(6, 'Taman Lavender', 'Buket', 'Pernikahan', 540000, 'Lavender ungu dengan peony putih dan mawar pucat. Harum dan menenangkan.', 'lavender'),
  P(7, 'Daisy Lembut', 'Buket', 'Sekadar Hadiah', 185000, 'Empat belas daisy putih dan krem. Sederhana, ringan, dan mudah disukai.', 'daisy'),
  P(8, 'Bridal Blush', 'Buket', 'Pernikahan', 890000, 'Peony, mawar putih, dan mawar blush dalam kertas gading. Buket pengantin yang bisa dipesan lebih awal.', 'bridal'),
  P(9, 'Mawar', 'Tangkai', 'Rakit', 25000, 'Satu tangkai mawar merah.', 'tangkai-mawar', 'rose:#c8324a'),
  P(10, 'Peony', 'Tangkai', 'Rakit', 45000, 'Satu tangkai peony merah muda.', 'tangkai-peonyst', 'peony:#f09ab3'),
  P(11, 'Tulip', 'Tangkai', 'Rakit', 30000, 'Satu tangkai tulip merah muda.', 'tangkai-tulipst', 'tulip:#f27d9b'),
  P(12, 'Daisy', 'Tangkai', 'Rakit', 15000, 'Satu tangkai daisy putih.', 'tangkai-daisyst', 'daisy:#ffffff'),
  P(13, 'Bunga Matahari', 'Tangkai', 'Rakit', 28000, 'Satu tangkai bunga matahari.', 'tangkai-mataharist', 'sunflower:#f7b928'),
  P(14, 'Lavender', 'Tangkai', 'Rakit', 18000, 'Satu tangkai lavender.', 'tangkai-lavenderst', 'lavender:#9a82c9'),
  P(15, 'Kertas Kraft', 'Kemasan', 'Rakit', 35000, 'Kertas kraft cokelat muda dengan pita.', 'kemasan-kraft', 'wrap:#d9b98a'),
  P(16, 'Kertas Blush', 'Kemasan', 'Rakit', 45000, 'Kertas merah muda lembut dengan pita.', 'kemasan-blush', 'wrap:#f3c9d2'),
  P(17, 'Kertas Sage', 'Kemasan', 'Rakit', 45000, 'Kertas hijau sage dengan pita.', 'kemasan-sage', 'wrap:#b9cdb0')
];
