SPTN 3 MATAWAI LAPAU - Website Skeleton
---------------------------------------
Ini adalah paket website statis sederhana yang bisa di-deploy ke Vercel atau GitHub Pages.

Cara cepat menjalankan secara lokal:
1. Buka terminal di folder proyek.
2. Jalankan: python -m http.server 8000
3. Buka browser: http://localhost:8000

Cara deploy ke Vercel:
1. Buat akun di https://vercel.com dan login.
2. Klik "New Project" -> Import Repository.
3. Upload folder ini ke repository (GitHub) atau drag & drop via Vercel.
4. Pilih framework "Other" (static) jika diminta.
5. Deploy. Vercel akan memberikan domain otomatis seperti https://<project>.vercel.app

Ganti gambar spesies:
- Letakkan file gambar di /assets/images/species/
- Ubah path "photo" pada /data/species.json

Untuk peta polygon yang akurat:
- Ganti properti "geo" tiap spesies dengan GeoJSON valid (Point atau Polygon)
- Gunakan geojson.io atau QGIS untuk digitalisasi polygon, lalu paste ke species.json.

Kontak pengembang (opsional): sptn3-matawai-lapau
