# KOPISARA

Website informasi wisata, peta kawasan, edukasi SEHATARA, dan kegiatan KEJORA di Bukit Pasir Halang, Desa Cigalontang.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Perintah pemeriksaan yang tersedia:

```bash
npm run lint
npm run build
```

## Struktur konten

- `app/` menyimpan halaman beranda, peta, herbal, panduan kemah, dan tentang.
- `components/` menyimpan navigasi, katalog herbal, ikon, dan peta Leaflet.
- `data/content.ts` menyimpan konten situs yang dipakai komponen.
- `assets/map.geojson` adalah sumber geometri; langkah otomatis sebelum `dev` dan `build` menyalinnya ke `data/map.json` untuk halaman peta. `assets/layer.kml` adalah berkas KML sumber.
- `public/images/`, `public/branding/`, dan `public/docs/` menyimpan aset publik yang dipakai website.
- `assets/redesignfigma/code/` menyimpan ekspor desain Figma sebagai referensi.

Situs ini memakai data dan aset lokal, tanpa koneksi database. Perubahan konten atau geometri diterbitkan bersama deployment berikutnya.

## Deploy

Hubungkan repositori ini ke Vercel dan deploy sebagai aplikasi Next.js. Tile citra satelit pada peta memerlukan koneksi internet; tombol mode hemat data menyembunyikan tile dan tetap menampilkan jalur, titik, serta zonasi.
