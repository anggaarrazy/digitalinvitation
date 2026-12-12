/*
 * ============================================================
 *  PENGATURAN UNDANGAN — cukup ubah file ini saja.
 * ============================================================
 *  - Teks di antara tanda kutip boleh diganti bebas.
 *  - Jangan hapus tanda kutip, koma, atau kurung kurawal.
 *  - Foto: taruh file di folder /photos lalu tulis namanya di bawah.
 *    Kosongkan ("") kalau belum ada foto; bingkainya tetap tampil rapi.
 */
window.UNDANGAN = {
  // Tema: "olive" atau "pastel"
  tema: "olive",

  // Mempelai
  mempelaiWanita: {
    panggilan: "Rara",
    namaLengkap: "Rara Ayudia",
    orangTua: "Putri dari Bpk. [Nama Ayah] & Ibu [Nama Ibu]",
  },
  mempelaiPria: {
    panggilan: "Dimas",
    namaLengkap: "Dimas Pratama",
    orangTua: "Putra dari Bpk. [Nama Ayah] & Ibu [Nama Ibu]",
  },
  // Huruf di segel lilin
  monogram: "R&D",

  // Tanggal & waktu (format: TAHUN-BULAN-TANGGALTJAM:MENIT, zona WIB = +07:00)
  tanggalAcara: "2027-04-10T08:00:00+07:00",

  acara: [
    {
      nama: "Akad Nikah",
      waktu: "08.00 WIB",
      tempat: "[Tempat Akad]",
      alamat: "[Alamat lengkap], Jakarta",
    },
    {
      nama: "Resepsi",
      waktu: "11.00 – 14.00 WIB",
      tempat: "[Nama Gedung]",
      alamat: "[Alamat lengkap], Jakarta",
    },
  ],
  // Link Google Maps lokasi (buka Maps > Bagikan > Salin link)
  linkMaps: "https://maps.google.com/?q=Jakarta",

  // Teks
  kalimatPembuka: "Dengan memohon restu dan doa,",
  keteranganFoto: "sepenggal cerita kami",
  dressCode: "Dress code: hijau zaitun, sage, blush & krem",
  kalimatPenutup:
    "Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",

  // Foto (taruh di folder /photos)
  foto: {
    sampul: "",        // foto di kartu dalam amplop, contoh: "photos/sampul.jpg"
    utama: "",         // foto berbingkai lengkung di kartu undangan
    momen1: "",        // foto cetak pertama (kiri)
    momen2: "",        // foto cetak kedua (kanan) — boleh juga video .mp4
  },

  // RSVP lewat WhatsApp (format internasional tanpa + dan tanpa spasi)
  nomorWhatsApp: "6281234567890",
  batasRSVP: "1 Maret 2027",

  // Amplop digital (hapus isi array kalau tidak dipakai: rekening: [])
  rekening: [
    { bank: "[NAMA BANK]", nomor: "[No. Rekening]", atasNama: "[Nama Pemilik]" },
  ],

  // Musik latar (opsional): taruh file .mp3 di folder /photos, contoh "photos/lagu.mp3"
  musik: "",
};
