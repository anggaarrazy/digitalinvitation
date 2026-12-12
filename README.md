# Undangan Digital — The Olive Letter & The Pastel Letter

Website undangan pernikahan bergaya stationery: amplop berenda dengan segel lilin yang bisa dibuka, kartu undangan, hitung mundur, foto momen, RSVP lewat WhatsApp, dan amplop digital. Tanpa server dan tanpa biaya hosting: cukup GitHub Pages.

| Tema | Nuansa |
|---|---|
| `olive` | Amplop hijau zaitun, liner bunga blush, segel emas champagne |
| `pastel` | Amplop biru pastel, liner gingham kuning, segel dusty rose |

## Fitur

- Amplop interaktif: sentuh segel, tutup amplop terbuka 3D, kartu naik keluar
- Nama tamu di amplop lewat link: `.../?to=Budi+Santoso`
- Hitung mundur sampai detik
- Slot foto (dan video `.mp4` untuk foto momen kedua)
- RSVP dikirim ke WhatsApp mempelai, lengkap dengan ucapan
- Tombol Petunjuk Lokasi (Google Maps) dan Simpan Tanggal (Google Calendar)
- Amplop digital dengan tombol Salin Nomor
- Musik latar opsional
- `link-tamu.html` untuk membuat link per tamu sekaligus

## Cara mengubah isi

Semua isi ada di **`config.js`**: nama, orang tua, tanggal, acara, lokasi, nomor WhatsApp, rekening, dan tema. File lain tidak perlu disentuh.

Foto: taruh di folder `photos/`, lalu tulis namanya di `config.js`, misalnya:

```js
foto: {
  sampul: "photos/sampul.jpg",
  utama: "photos/utama.jpg",
  momen1: "photos/momen1.jpg",
  momen2: "photos/momen2.mp4",
},
```

Ukuran yang disarankan: lebar 1200 px, JPG kualitas 80 % (sekitar 200–400 KB per foto), supaya cepat dibuka di HP.

## Online-kan dengan GitHub Pages (gratis)

1. Buat akun di github.com, lalu klik **New repository**. Beri nama, misalnya `rara-dimas`, pilih **Public**.
2. Klik **uploading an existing file**, seret semua isi folder ini (termasuk folder `assets`, `css`, `js`, `photos`), lalu **Commit changes**.
3. Buka **Settings › Pages**. Di **Branch**, pilih `main` dan folder `/ (root)`, lalu **Save**.
4. Tunggu 1–2 menit. Undangan online di `https://NAMA-AKUN.github.io/rara-dimas/`.
5. Buka `https://NAMA-AKUN.github.io/rara-dimas/link-tamu.html` untuk membuat link per tamu.

Mau pakai domain sendiri (misalnya `raradimas.com`)? Isi di **Settings › Pages › Custom domain**.

## Coba di komputer

Buka `index.html` langsung di browser, atau jalankan server kecil:

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000/?to=Budi+Santoso&tema=pastel
```

`?tema=olive` atau `?tema=pastel` di link berguna untuk demo ke calon klien.

## Struktur

```
index.html        halaman undangan
config.js         SEMUA isi undangan (ubah di sini)
link-tamu.html    pembuat link per tamu
css/style.css     tampilan + warna tema
js/app.js         logika (amplop, hitung mundur, RSVP, dll.)
assets/olive/     amplop, segel, kartu renda, selotip (tema olive)
assets/pastel/    sama, untuk tema pastel
assets/common/    tekstur linen, daun eucalyptus
photos/           foto & musik milik pasangan
```

## Lisensi aset

Gambar amplop, renda, segel, selotip, dan tekstur di folder `assets/` dibuat khusus untuk template ini. Foto pasangan bukan bagian dari template: gunakan foto milik klien sendiri.
