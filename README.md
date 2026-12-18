# Personal Portfolio — Muhammad Faishal Akrom

Website portofolio pribadi menggunakan HTML, CSS, dan JavaScript murni. Tidak membutuhkan framework atau proses build.

## Menjalankan di laptop

1. Ekstrak folder `pais-personal-portfolio`.
2. Buka folder tersebut di Visual Studio Code.
3. Buka `index.html` menggunakan Live Server, atau buka langsung di browser.

## Struktur folder

```text
pais-personal-portfolio/
├── assets/
│   ├── faishal-profile.webp
│   ├── faishal-candid.webp
│   ├── memory-manager.webp
│   └── smarthome.webp
├── index.html
├── styles.css
├── script.js
├── favicon.svg
└── README.md
```

## Fitur antarmuka

- Layout responsif untuk desktop dan mobile.
- Foto profil pada hero dengan efek fade dan blur bertahap di bagian bawah.
- Animasi masuk pada hero dan reveal saat bagian halaman digulir.
- Transisi hover pada tombol, kartu proyek, pengalaman, dan navigasi.
- Indikator progres halaman dan tombol kembali ke atas.
- Mode terang/gelap dengan preferensi yang disimpan di browser.
- Navigasi mobile dan penanda menu berdasarkan bagian yang sedang dibaca.
- Dukungan `prefers-reduced-motion` untuk pengguna yang membatasi animasi.

## Mengubah konten

- Teks profil, pengalaman, pencapaian, dan deskripsi proyek ada di `index.html`.
- Warna, ukuran, jarak, dan layout ada di `styles.css`.
- Navigasi, tema, animasi scroll, dan progres halaman ada di `script.js`.
- Foto dan screenshot proyek ada di folder `assets/`.

## Catatan konten

- Proyek Website Pembelajaran Kalkulus tidak dicantumkan.
- Screenshot Memory Manager dan SmartHome berasal dari gambar yang diberikan.
- SmartHome dijelaskan sebagai dashboard rumah virtual dengan data simulasi, bukan koneksi ke perangkat rumah sungguhan.
- Warung SRC Bu Elin dicantumkan sebagai studi kasus UI/UX berbasis teks; belum ada screenshot antarmuka.
- Pengalaman Dies Natalis Universitas Siliwangi 2026 ditulis sebagai Penanggung Jawab Lomba Esports dan Divisi Keamanan.
- Periksa kembali bulan/tahun pengalaman Galaxy PS dan rincian kepanitiaan sebelum website dipublikasikan.

## Publikasi dengan GitHub Pages

1. Buat repository baru di GitHub.
2. Upload seluruh isi folder ini ke root repository.
3. Buka **Settings → Pages**.
4. Pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu simpan.
5. Buka URL GitHub Pages yang muncul setelah deployment selesai.
