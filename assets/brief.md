# PROJECT BRIEF — KOPISARA (Bukit Pasir Halang)

## Identitas & Hierarki Penamaan
- Nama Payung: **KOPISARA** (Kopi, Pemetaan, Informasi Wisata, dan Ruang Alam)
- Kawasan: Hutan Lindung Bukit Pasir Halang, Desa Cigalontang, Kab. Tasikmalaya
- Sub-program & Spot:
  - **pilaribin27**: Nama spot utama / area camping ground di jalur Pasir Halang (jangan tulis "Pilar & Ibin")
  - **SEHATARA**: Edukasi hipertensi dan katalog 12 tanaman herbal Bukit Pasir Halang
  - **KEJORA**: Kegiatan perkemahan & penanaman pohon KKN 27 UNSIL 2026

## Tech Stack & Arsitektur
- Next.js (App Router) + TypeScript + Tailwind CSS, deploy sebagai aplikasi Next.js di Vercel.
- Konten situs disimpan sebagai data lokal di `data/content.ts`; data jalur peta disimpan di `data/map.json` dan diturunkan dari KML sumber.
- Peta interaktif memakai Leaflet / react-leaflet dan tile citra Esri World Imagery. Pengunjung bebas menggeser peta; jangan membatasi peta dengan `maxBounds` atau memusatkan ulang saat memilih titik.
- Foto yang dipakai situs disimpan di `public/images/` dalam subfolder `tanaman/`, `spot/`, atau `kejora/`. Logo dan dokumen publik berada di `public/branding/` dan `public/docs/`.
- Simpan berkas mentah/sumber di `assets/`; optimalkan salinan untuk situs dalam format `.webp`.
- Optimasi jaringan kawasan: gambar `.webp`, pemuatan gambar seperlunya, dan tombol "Peta statis · hemat data". Jalur Curug berwarna kuning dan berada di sisi kiri/barat jalur utama. Tampilkan dua area kopi dan dua area bambu/rotan; geometri yang didigitasi dari gambar diberi label perkiraan. Jangan tampilkan navigasi Google Maps untuk koordinat perkiraan.

## Desain & Palet Warna (Mobile-First)
- Primary (Hijau Hutan Tua): `#233D2C`
- Secondary (Cokelat Tanah): `#4A2E20`
- Background (Krem Hangat): `#F7F3EB`
- Card Surface: `#FFFFFF` (border `#E5DEC9`)
- Accent (Kuning Jalur): `#E6B800`
- Alert / Disclaimer Medis: background `#FFF4E5`, aksen `#B45309`
- Font: `Plus Jakarta Sans` (body min 16px, kontras tinggi untuk layar luar ruangan)

## Struktur Halaman & Alur Pengguna
- QR Code pada papan peta fisik langsung mengarah ke `/peta`.
- Gunakan **Bottom Navigation Bar** (4 tab: Peta, Herbal, Camp, Info).
- `/` : Beranda ringkas pengenalan KOPISARA, pilaribin27, SEHATARA, KEJORA + tombol navigasi cepat.
- `/peta` : Peta interaktif seluas area konten dengan toggle layer (jalur trekking, zonasi, titik wisata), tombol GPS "Posisi Saya", panel/bottom sheet detail spot bergambar, dan tombol arah hanya pada titik yang koordinatnya terverifikasi.
- `/herbal` : Search dan filter 12 tanaman; detail dibuka sebagai popup di halaman yang sama, dengan foto, catatan keamanan medis, ringkasan hipertensi, dan tautan mini book. Terangkan bahwa SEHATARA adalah salah satu program kerja KKN dan mini book salah satu keluarannya.
- `/kemah` : Panduan akses/parkir satu pintu, tata letak tenda U di pilaribin27, fasilitas dan rencana WC sementara, etika kawasan, serta kontak pengelola "Segera hadir". Sediakan placeholder dokumentasi foto, live report, dan after-movie KEJORA; catat penerbitan sertifikat resmi bagi sekolah/peserta terlibat.
- `/tentang` : Profil kawasan, KOPISARA, KKN Tematik 27 UNSIL, dan kredit terpisah untuk kolaborator utama serta pendukung/mitra. DKR masuk kolaborator; KTH dan Perhutani masuk pendukung. Sponsor/media hanya tampil jika tersedia.

## Lokasi Aset
- Sumber asli yang tersedia saat ini berada di `assets/`.
- Foto tanaman: `public/images/tanaman/<slug>.webp`.
- Foto spot: `public/images/spot/<slug>.webp`.
- Dokumentasi KEJORA: `public/images/kejora/<nama-file>.webp`.
- Logo pendukung/kolaborator: `public/branding/`; header menampilkan logo KKN Tematik 27 dan Pilar Ibin 27 bersama wordmark KOPISARA.
- Dokumen unduhan: `public/docs/`.
- Jika foto spot atau tanaman belum tersedia, gunakan placeholder berlabel nama (rasio 16:9).
