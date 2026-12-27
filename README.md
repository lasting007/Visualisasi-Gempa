# Atlas Seismik Indonesia — 2025

Dashboard visualisasi katalog kejadian gempa Indonesia dan wilayah sekitarnya sepanjang 2025. Proyek ini dibuat menggunakan **HTML, CSS, JavaScript, dan Chart.js** serta disiapkan sebagai static site agar dapat di-host di GitHub dan Vercel.

## Tujuan Dashboard

Menyajikan ringkasan aktivitas seismik tahun 2025 dalam bentuk visualisasi yang mudah dibaca. Dashboard membantu pengguna melihat perubahan jumlah kejadian dari bulan ke bulan, provinsi yang memiliki catatan episentrum terbanyak di dalam batas administrasinya, serta komposisi lokasi episentrum terhadap batas administrasi provinsi.

> Catatan interpretasi: hasil ini merupakan ringkasan kejadian yang tercatat pada katalog USGS dalam cakupan penelitian. Dashboard bukan alat prediksi gempa maupun penilaian risiko/bahaya suatu wilayah.

## Sumber dan Deskripsi Dataset

### Data kejadian gempa

- **Sumber:** [USGS Earthquake Catalog — FDSN Event Web Service](https://earthquake.usgs.gov/fdsnws/event/1/)
- **Endpoint pengambilan:** `https://earthquake.usgs.gov/fdsnws/event/1/query`
- **Format sumber:** GeoJSON
- **Periode:** 1 Januari–31 Desember 2025
- **Filter magnitudo pada permintaan:** minimum 2,5
- **Cakupan geografis:** lintang −11° sampai 6° dan bujur 95° sampai 141° (Indonesia dan sebagian wilayah sekitarnya)
- **Jumlah data setelah proses cleaning:** 1.836 kejadian
- **Variabel yang digunakan:** waktu kejadian, magnitudo, kedalaman, longitude, latitude, ID USGS, dan lokasi (`place`).

Pengambilan pada notebook dilakukan per bulan. Data kemudian dikonversi dari GeoJSON menjadi tabel, waktu dikonversi ke UTC, kolom numerik dibersihkan, periode dan batas koordinat divalidasi, lalu duplikasi berdasarkan ID USGS dihapus. Seluruh 1.836 data memiliki waktu, koordinat, dan magnitudo yang terisi.

### Data batas administrasi

- **Sumber:** [Indonesia-Geojson-2026](https://github.com/mashadinoor/Indonesia-Geojson-2026)
- **Penggunaan:** polygon batas 38 provinsi untuk proses spatial join terhadap titik episentrum.
- **Sistem koordinat untuk analisis spasial:** EPSG:6933.

## Penjelasan Visualisasi

1. **Line Chart — Aktivitas sepanjang tahun.** Menunjukkan jumlah kejadian gempa pada Januari–Desember 2025. Kontrol pilihan metrik juga memungkinkan pengguna melihat magnitudo rata-rata atau kedalaman rata-rata per bulan. Februari merupakan bulan dengan jumlah kejadian terbanyak (184).
2. **Bar Chart — 10 provinsi dengan catatan terbanyak.** Membandingkan jumlah episentrum yang berada di dalam polygon batas administrasi provinsi. Papua berada di urutan pertama dengan 73 kejadian, disusul Maluku (27) dan Nusa Tenggara Timur (24).
3. **Pie Chart — Komposisi lokasi episentrum.** Membandingkan titik yang berada di dalam batas administrasi provinsi (336 kejadian) dan titik di luar polygon provinsi (1.500 kejadian). Kategori di luar polygon dapat mencakup area laut atau area lain di luar batas administrasi, bukan berarti data hilang.

## Ringkasan Angka

| Indikator | Nilai |
|---|---:|
| Total kejadian | 1.836 |
| Magnitudo rata-rata | 4,48 |
| Kedalaman rata-rata | 98,58 km |
| Median kedalaman | 58,66 km |
| Magnitudo tertinggi | 6,70 |
| Jumlah kejadian dengan magnitudo ≥ 5 | 166 |
| Episentrum di dalam polygon provinsi | 336 |
| Episentrum di luar polygon provinsi | 1.500 |

## File Data Ringkasan

Folder `data/` berisi tiga CSV agregat yang menjadi dasar chart: rekap bulanan, 10 provinsi teratas, dan komposisi lokasi. Raw 1.836 baris GeoJSON tidak disalin ke repository ini; dashboard menggunakan nilai agregat dari hasil notebook agar halaman tetap ringan. Nilai dalam CSV dan `app.js` mengikuti hasil pengolahan notebook tersebut.

## Teknologi

- HTML5 untuk struktur halaman.
- CSS3 untuk tata letak responsif dan tampilan.
- JavaScript untuk mengelola data agregat dan interaksi.
- [Chart.js](https://www.chartjs.org/) melalui CDN untuk line chart, bar chart, dan pie chart.

Tidak diperlukan backend, npm install, atau build command. File `index.html` berada di root repository agar dapat langsung dikenali oleh Vercel sebagai static site.

## Menjalankan Secara Lokal

1. Unduh atau clone repository.
2. Buka folder proyek di VS Code.
3. Jalankan `index.html` dengan ekstensi Live Server, atau buka langsung file `index.html` di browser.
4. Pastikan perangkat terhubung ke internet karena Chart.js dan font dimuat melalui CDN.

### Link Pengumpulan

- **URL deployment Vercel:** `https://visualisasi-gempa.vercel.app/`

## Catatan Data

Angka agregat dalam `app.js` diturunkan dari output notebook tugas geospasial sebelumnya. Dataset pada notebook mengandung 1.836 titik gempa dan satu kejadian bertipe `volcanic eruption` dalam kolom tipe USGS; istilah “kejadian” pada dashboard mengikuti total baris katalog tersebut, tidak mengasumsikan semuanya adalah gempa tektonik.
