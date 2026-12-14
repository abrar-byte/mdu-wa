---
name: tri-wa-sheet-images
description: Buat gambar pesan Tri dari transaksi Google Sheets yang kolom G-nya mengandung sukses, simpan PNG, lalu sisipkan di kolom I dengan tinggi baris 218 piksel. Gunakan untuk melanjutkan pekerjaan Validasi MDU atau alur spreadsheet serupa.
---

# Gambar pesan Tri dari spreadsheet

Selesaikan rentang yang diminta pengguna: periksa transaksi, buat satu PNG per baris yang memenuhi syarat, simpan berkas, dan pasang gambar di dalam sel kolom I. Jangan berhenti setelah unduhan jika pengguna juga meminta pemasangan gambar.

## Konteks proyek

- Spreadsheet: `https://docs.google.com/spreadsheets/d/12QgBO6oIzm0nAaRwiWMZgJgETkBfgYmv0yqNFmZ0iuc/edit?gid=0#gid=0`.
- Sheet awal: **tgl 6**. Pertahankan sheet yang diminta pengguna; jangan berpindah ke tgl 7 tanpa instruksi.
- Generator: `https://mdu3.vercel.app/`.
- Folder PNG pilihan pengguna: `/Users/mymac/Desktop/TTD_FOLDER/mdu-fix`.
- Username pesan: **Kak Leo**, kecuali pengguna menentukan yang lain. Kolom B bukan sumber username secara otomatis.
- Tinggi baris: **218 piksel**, diterapkan sebelum gambar disisipkan.
- Titik lanjut historis: nomor **6289518635382**, baris **431**. Baris 429 dan 430 sudah pernah diisi. Verifikasi kondisi aktual; angka ini bukan penanda progres yang selalu berlaku.

## Pemetaan dan syarat wajib

| Sumber | Penggunaan |
| --- | --- |
| G pada baris yang sama | Penentu kelayakan dan sumber nomor dari respons transaksi |
| H pada baris yang sama | Kuota dan masa aktif |
| I pada baris yang sama | Gambar PNG di dalam sel |

Periksa teks kolom G tanpa membedakan huruf besar dan kecil. Hanya proses jika terdapat kata `sukses`, misalnya `Transaksi sukses.`. Gunakan pencocokan kata seperti `/\bsukses\b/i`. Kolom E bertuliskan SUKSES tidak cukup jika G tidak mengandung kata tersebut. G kosong atau berisi `Transaksi gagal` harus dilewati tanpa membuat PNG atau mengisi I.

Ambil nomor setelah frasa `ke nomor` dari G; pertahankan digit persis seperti sumber, termasuk awalan 62. Jangan mengubah nomor menjadi tipe angka. Jika nomor tidak jelas atau ada beberapa nomor yang ambigu, catat baris sebagai tertahan dan jangan membuat pesan untuk nomor tebakan. Kolom D hanya pembanding bila diperlukan, bukan pengganti diam-diam.

Ambil kuota dari H dan tambahkan awalan `kuota ` sekali saja. Contoh: H `1,5GB 14 HARI` menghasilkan isian `kuota 1,5GB 14 HARI`. Jangan memakai kuota baris sebelumnya tanpa memeriksa H.

## Pelaksanaan

1. Tentukan sheet, baris awal, dan akhir data dari tampilan aktual atau konektor yang tersedia. Jika diminta melanjutkan dari nomor tertentu, cari nomor tersebut dan cocokkan G sebelum mulai. Jangan menganggap seluruh kapasitas baris sheet adalah data.
2. Periksa sekali bahwa folder tujuan dapat ditulisi sebelum menghasilkan banyak PNG. Jika sistem menolak, jelaskan hambatan dan perubahan akses yang diperlukan. Izin pengguna dalam chat tidak mengubah sandbox. Jangan mengulang pemeriksaan akses yang sama tanpa perubahan, mengalihkan hasil ke folder lain tanpa persetujuan, atau menyiasati penolakan ekspor/unduhan.
3. Untuk tiap baris, periksa G dan H serta apakah I sudah berisi gambar. Lewati baris yang tidak memenuhi syarat. Jangan menimpa gambar yang sudah benar; jika belum bisa dipastikan, periksa dahulu sebelum mengganti.
4. Untuk baris yang akan diisi, ubah tinggi baris menjadi 218 piksel melalui pengaturan ukuran baris. Jangan mengubah lebar kolom atau data transaksi tanpa kebutuhan yang disetujui.
5. Isi generator dengan username, nomor, dan kuota baris tersebut. Pastikan pratinjau menunjukkan nomor yang benar sebelum menekan **Unduh PNG**. Gunakan ekspor PNG generator agar tata letak, avatar, dan resolusinya sama dengan contoh; jangan menggantinya dengan gambar buatan generatif atau tangkapan layar seluruh halaman.
6. Simpan PNG di folder tujuan dengan nama unik, misalnya `tri-r0431-6289518635382.png`. Cocokkan berkas hasil unduhan dengan barisnya; nama unduhan generik `pesan-tri-1-nomor (N).png` saja tidak cukup untuk mengidentifikasi transaksi.
7. Pilih tepat `I{baris}`, lalu **Sisipkan → Gambar → Sisipkan gambar dalam sel → Upload**. Pilih PNG baris tersebut. Jangan memilih gambar di atas sel, menempelkan path sebagai teks, atau sekadar menambahkan tautan.
8. Verifikasi gambar muncul di I pada baris yang benar, tinggi baris tetap 218, dan perubahan tersimpan. Setelah itu baru tandai baris selesai dan lanjutkan.

## Kecepatan dan kelanjutan

- Gunakan kembali tab generator dan spreadsheet yang dapat dikendalikan. Jika sebuah tab sedang dikuasai sesi lain, jangan berulang kali mencoba mengklaimnya; gunakan tab kerja yang tersedia dan sah.
- Untuk pekerjaan berulang, gunakan locator atau rangkaian UI yang didukung alat. Gabungkan tindakan yang sudah pasti, tetapi baca kondisi terbaru sebelum mengambil keputusan dan ketika dialog berubah. Jangan menebak indeks elemen yang sudah usang.
- Gunakan API pemilih file yang didukung bila tersedia, agar unggahan tidak memerlukan banyak klik dialog native. Tetap patuhi izin unduhan dan unggahan yang berlaku.
- Jangan mengekspor seluruh spreadsheet kecuali dibutuhkan dan diizinkan. Penolakan ekspor tidak boleh diatasi dengan jalur ekspor lain. Pembacaan UI yang lebih terbatas hanya boleh digunakan bila tetap diizinkan.
- Catat progres per kelompok kecil di lokasi yang dapat ditulis: baris, nomor, nama PNG, status (`selesai`, `dilewati`, `tertahan`), dan alasan. Catatan ini membantu melanjutkan tanpa membuat duplikat; bukan pengganti verifikasi di sheet.
- Beri kabar singkat paling lambat sekitar satu menit selama bekerja: jumlah gambar terpasang, baris yang dilewati, dan posisi saat ini. Jangan menyatakan selesai untuk proses yang hanya sampai tahap unduhan.
- Jika ada kegagalan sementara, periksa keadaan UI lalu coba satu kali lagi bila aman. Jika masih gagal, catat hambatan dan lanjutkan baris independen yang aman; jangan mengulangi unggahan yang mungkin sudah berhasil.
- Untuk permintaan hingga selesai, teruskan sampai akhir rentang yang terverifikasi. Jika akses menghalangi semua baris berikutnya, laporkan hasil yang benar-benar selesai dan titik lanjut persisnya.

## Laporan akhir

Laporkan jumlah PNG tersimpan dan gambar terpasang, rentang yang ditangani, jumlah baris dilewati karena G tidak mengandung sukses, serta baris tertahan bila ada. Sebutkan folder tujuan. Jangan mengklaim semua nomor selesai jika masih ada baris layak yang belum diproses.
