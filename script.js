/* =====================================================================
   JASA VAROKAH - script.js
   Berisi FUNGSI website:
   1. CONFIG      -> data yang sering diganti (WhatsApp, email, sosmed)
   2. Carousel    -> geser layanan & portfolio dengan tombol panah
   3. Form        -> kirim permintaan ke WhatsApp
   4. Lain-lain   -> tahun otomatis di footer
   ===================================================================== */

'use strict';


/* ---------------------------------------------------------------------
   1. CONFIG - GANTI DATA DI SINI SAJA
   --------------------------------------------------------------------- */
const CONFIG = {
  // Nomor WhatsApp: format internasional, tanpa +, spasi, atau 0 di depan.
  // Contoh nomor 0812-3456-7890 -> "6281234567890"
  waNumber: '6289654082548',

  // Email yang tampil pada tombol "Email"
  email: 'fiqihwijaya@protonmail.com',

  // Link sosial media. Ganti USERNAME_ANDA dengan username Anda.
  social: {
    instagram: 'https://www.instagram.com/fiqih.wijaya',
    facebook:  'https://www.facebook.com/share/1Gg8n21Rud/',
    linkedin:  'https://www.linkedin.com/in/fiqih-wijaya-485947264',
    github:    'https://github.com/FiqihWijaya',
    threads:   'https://www.threads.com/@fiqih.wijaya'
  }
};


/* ---------------------------------------------------------------------
   Fungsi bantu: membuat link WhatsApp dengan pesan terisi otomatis
   --------------------------------------------------------------------- */
function buatLinkWA(pesan) {
  const base = 'https://wa.me/' + CONFIG.waNumber;
  return pesan ? base + '?text=' + encodeURIComponent(pesan) : base;
}


/* ---------------------------------------------------------------------
   Pasang data CONFIG ke tombol-tombol di halaman
   --------------------------------------------------------------------- */
function pasangKontak() {
  // Semua link bertanda data-wa memakai nomor WhatsApp dari CONFIG
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = buatLinkWA('Halo Jasa Varokah, saya ingin bertanya tentang layanan.');
  });

  // Tombol sosmed (data-social="instagram", dst.)
  document.querySelectorAll('[data-social]').forEach(function (a) {
    const nama = a.dataset.social;
    if (nama === 'email') {
      a.href = 'mailto:' + CONFIG.email;
    } else if (CONFIG.social[nama]) {
      a.href = CONFIG.social[nama];
    }
  });
}


/* ---------------------------------------------------------------------
   2. CAROUSEL - geser kartu ke kiri/kanan
   Setiap elemen dengan atribut data-carousel akan diaktifkan.
   Pengunjung bisa menggeser dengan jari, mouse, atau tombol panah.
   --------------------------------------------------------------------- */
function aktifkanCarousel(root) {
  const track = root.querySelector('.track');
  const prev = root.querySelector('.prev');
  const next = root.querySelector('.next');
  if (!track || !prev || !next) return;

  // Jarak geser = lebar satu kartu + jarak antar kartu
  function jarakGeser() {
    const kartu = track.querySelector('.slide');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 16;
    return kartu ? kartu.getBoundingClientRect().width + gap : track.clientWidth;
  }

  // Nonaktifkan tombol panah saat sudah di ujung awal/akhir
  function perbaruiTombol() {
    const maks = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= maks;
  }

  prev.addEventListener('click', function () {
    track.scrollBy({ left: -jarakGeser(), behavior: 'smooth' });
  });
  next.addEventListener('click', function () {
    track.scrollBy({ left: jarakGeser(), behavior: 'smooth' });
  });

  // Tombol keyboard: panah kiri/kanan saat carousel difokuskan
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); prev.click(); }
  });

  track.addEventListener('scroll', perbaruiTombol, { passive: true });
  window.addEventListener('resize', perbaruiTombol);
  perbaruiTombol();
}


/* ---------------------------------------------------------------------
   3. FORM PERMINTAAN -> WHATSAPP
   Data form disusun menjadi pesan, lalu WhatsApp dibuka.
   (Tidak butuh server; pesan dikirim lewat aplikasi WhatsApp pengunjung.)
   --------------------------------------------------------------------- */
function aktifkanForm() {
  const form = document.getElementById('formPermintaan');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // cegah halaman dimuat ulang

    // Cek kolom wajib; kolom kosong diberi garis merah
    let valid = true;
    form.querySelectorAll('[required]').forEach(function (el) {
      const kosong = !el.value.trim();
      el.classList.toggle('invalid', kosong);
      if (kosong) valid = false;
    });
    if (!valid) {
      form.querySelector('.invalid').focus();
      return;
    }

    // Ambil isi form
    const d = new FormData(form);
    const baris = [
      'Halo Jasa Varokah, saya ingin mengajukan permintaan layanan:',
      '',
      '*Nama:* ' + d.get('nama').trim(),
      '*Layanan:* ' + d.get('layanan'),
      '*Tanggal/Waktu:* ' + (d.get('waktu').trim() || '-'),
      '*Lokasi/Alamat:* ' + d.get('lokasi').trim(),
      '*Catatan:* ' + (d.get('catatan').trim() || '-')
    ];

    // Buka WhatsApp di tab baru
    window.open(buatLinkWA(baris.join('\n')), '_blank', 'noopener');
  });

  // Hapus garis merah saat pengunjung mulai mengetik
  form.addEventListener('input', function (e) {
    e.target.classList.remove('invalid');
  });
}


/* ---------------------------------------------------------------------
   4. LAIN-LAIN: tahun otomatis di footer
   --------------------------------------------------------------------- */
function isiTahun() {
  const el = document.getElementById('tahun');
  if (el) el.textContent = new Date().getFullYear();
}


/* ---------------------------------------------------------------------
   Jalankan semua fungsi setelah halaman siap
   --------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {
  pasangKontak();
  document.querySelectorAll('[data-carousel]').forEach(aktifkanCarousel);
  aktifkanForm();
  isiTahun();
});
