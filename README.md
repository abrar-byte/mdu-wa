# Pesan Studio

Generator gambar pesan dengan React, Tailwind CSS, dan Vite.

## Menjalankan

Gunakan Node.js 20.19+ atau 22.12+.

```sh
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite.

## Generator Telkomsel

Buka `/telkomsel` atau klik **Telkomsel** pada halaman Tri. Halaman ini memiliki nama default **Kak Amanda**, tanggal hari ini sesuai perangkat (ditampilkan sebagai `DD/MM/YYYY`), kuota default **paket 50GB 28 Hari**, dan nomor yang awalnya kosong.

Masukkan satu nomor menggunakan angka saja. Jika nomor tidak diawali `0` atau `62`, awalan `0` ditambahkan otomatis. Pratinjau mengikuti isian dan menggunakan foto profil Telkomsel dari lampiran. Klik **Unduh PNG** untuk menyimpan area chat dengan resolusi 3×. Isian wajib yang kosong atau nomor yang tidak valid menonaktifkan unduhan. Seluruh pemrosesan tetap di browser.

Konfigurasi `vercel.json` mengatur build Vite ke folder `dist` dan rewrite ke `index.html` agar `/telkomsel` dapat dibuka langsung atau di-refresh tanpa 404. Pastikan Root Directory proyek Vercel menunjuk ke folder yang berisi `package.json` dan `vercel.json`, lalu deploy ulang setelah konfigurasi ini masuk ke repository. Untuk hosting lain, atur fallback serupa (Vite dev dan preview sudah mendukungnya).

## Penggunaan

1. Masukkan hingga 10 nomor. Pisahkan dengan baris baru, koma, atau campuran keduanya.
2. Pratinjau berubah otomatis. Isi pesan selain nomor tetap mengikuti referensi.
3. Klik **Unduh gambar PNG** untuk menyimpan gambar dengan resolusi 3×.

Nomor kosong, nomor yang mengandung karakter selain angka (kecuali + di awal), dan lebih dari 10 nomor akan menonaktifkan unduhan. Saat melebihi batas, pratinjau hanya menampilkan 10 nomor pertama.

Semua pemrosesan gambar berjalan di browser. Nomor tidak dikirim ke server. Gambar memiliki lebar dasar 251 px dan tinggi menyesuaikan panjang pesan agar nomor tambahan tidak terpotong. Avatar dibuat ulang dengan CSS; bentuk logo dan rendering font dapat sedikit berbeda dari gambar referensi.

## Pemeriksaan

```sh
npm test
npm run build
```

Pengujian input menggunakan test runner bawaan Node.js. Ekspor PNG menggunakan `html-to-image` dan hanya menyertakan area gambar chat, tanpa panel editor.
