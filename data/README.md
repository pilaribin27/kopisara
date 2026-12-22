# Data situs

- `content.ts` berisi katalog tanaman, titik kawasan, panduan kemah, dan daftar galeri lokal.
- `assets/map.geojson` menjadi sumber geometri peta dan `assets/layer.kml` berkas KML sumber. Langkah otomatis sebelum `npm run dev` dan `npm run build` menyalin GeoJSON ke `data/map.json` untuk dipakai Next.js.
- Ubah data lokal lalu deploy ulang situs agar perubahan diterbitkan.
