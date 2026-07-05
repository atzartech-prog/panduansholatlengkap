# Panduan Sholat Lengkap & Dzikir (Panduan Ibadah Digital)

Aplikasi web satu halaman (Single Page Application - SPA) yang menyajikan tuntunan ibadah lengkap mulai dari bersuci, wudu, sholat fardhu, sholat sunnah, dzikir, doa, ketentuan jamak/qoshor, hingga jadwal sholat otomatis secara *offline* serta tasbih digital interaktif. 

Aplikasi ini didesain dengan estetika modern bertema **hijau spiritual (emerald green)** dengan aksen emas premium, mendukung **Mode Gelap & Terang**, dan dioptimalkan agar sepenuhnya responsif baik di desktop maupun perangkat seluler.

---

## 🌟 Fitur Utama

### 1. Jadwal Sholat Astronomis Offline & GPS
*   **Perhitungan Offline**: Menggunakan rumus matematika astronomis untuk menghitung waktu sholat (Subuh, Terbit/Syuruk, Dzuhur, Ashar, Maghrib, Isya') berdasarkan koordinat garis lintang (*latitude*), garis bujur (*longitude*), dan zona waktu.
*   **Pilihan Kota Besar**: Tersedia menu pilihan cepat untuk berbagai kota besar di Indonesia (Jakarta, Bandung, Surabaya, Medan, Makassar, Yogyakarta, dll.) yang langsung memuat koordinatnya.
*   **Deteksi GPS**: Integrasi dengan Browser Geolocation API untuk mendeteksi lokasi koordinat pengguna secara langsung secara akurat.
*   **Ikhtiyati (+2 Menit)**: Mengikuti standar pengaman waktu sholat Kementerian Agama Republik Indonesia (Kemenag RI) dengan menambahkan pengaman +2 menit di setiap waktu sholat wajib.
*   **Penghitung Mundur (Countdown)**: Panel dinamis yang menghitung waktu mundur jam, menit, dan detik menuju waktu sholat berikutnya, serta menyoroti waktu sholat yang sedang aktif di grid.

### 2. Tuntunan Bersuci & Wudu Lengkap
*   **Syarat Sah & Rukun**: Penjelasan detail mengenai syarat sah wudu, rukun wudu (Fardhu), sunnah-sunnah wudu, serta hal-hal yang dapat membatalkan wudu.
*   **Panduan Visual Langkah demi Langkah**: Petunjuk berurutan dari membasuh tangan hingga doa setelah wudu yang dilengkapi tulisan Arab, Latin, dan terjemahan bahasa Indonesia.

### 3. Tuntunan Sholat Fardhu & 13 Rukun
*   **Ketentuan Pokok**: Memuat syarat wajib sholat, syarat sah sholat, dan hal-hal yang membatalkan sholat.
*   **13 Rukun Sholat**: Penjelasan berurutan mengenai rukun sholat dari Niat (Qolbi), Takbiratul Ihram (Qauli), hingga Tertib (Fi'li) berlandaskan madzhab Syafi'i (Aswaja/NU).
*   **Pemilih Niat Sholat Dinamis**: Pengguna dapat memilih jenis sholat fardhu dan mengubah perannya menjadi **Sendiri**, **Makmum**, atau **Imam** untuk melihat pelafalan niat yang disesuaikan secara otomatis.
*   **Teks Doa Qunut**: Menampilkan doa Qunut lengkap beserta Latin dan terjemahannya secara otomatis ketika sholat Subuh dipilih.
*   **Urutan Bacaan & Gerakan**: Panduan langkah demi langkah seluruh bacaan wajib dan sunnah di dalam gerakan sholat.

### 4. Kumpulan Sholat Sunnah & Doanya
Menyajikan niat, tata cara khusus, dan doa pilihan setelah sholat sunnah berikut:
*   Sholat Tahajjud (Sepertiga malam)
*   Sholat Dhuha (Pagi hari)
*   Sholat Witir (Penutup sholat malam)
*   Sholat Rawatib (Qobliyah & Ba'diyah)
*   Sholat Istikhara (Petunjuk pilihan)
*   Sholat Hajat (Memohon kebutuhan)
*   Sholat Taubat (Memohon ampunan dosa)
*   Sholat Gerhana / Kusuf-Khusuf (Matahari & Bulan)

### 5. Panduan Kemudahan Musafir (Jamak & Qoshor)
*   **Persyaratan Safar**: Ketentuan batas jarak perjalanan minimal (sekitar 80.64 km / 82 km) dan status safar yang memperbolehkan keringanan (*rukhsah*).
*   **Aturan Jamak**: Penjelasan perbedaan Jamak Taqdim dan Jamak Ta'khir beserta syarat keabsahannya.
*   **Kumpulan Niat Lengkap**: Teks niat untuk sholat Jamak saja, Qoshor saja, maupun penggabungan Jamak-Qoshor secara praktis.

### 6. Wirid & Doa Setelah Sholat
*   **Wirid Rutin**: Urutan dzikir lengkap (Istighfar, Tauhid, Istiadzah dari neraka, Doa keselamatan, Ayat Kursi, Tasbih, Tahmid, Takbir) sesuai tuntunan amaliyah Nahdlatul Ulama (NU).
*   **Penghitung Dzikir Mandiri**: Setiap kartu wirid memiliki tombol penghitung ketukan tersendiri agar pengguna dapat menandai bacaannya yang telah selesai.
*   **Doa Fardhu**: Teks doa utama setelah sholat fardhu lengkap dengan transliterasi Latin dan maknanya.

### 7. Tasbih Digital Interaktif
*   **Pengaturan Target**: Memilih target dzikir (33 kali, 100 kali, atau tanpa batas).
*   **Umpan Balik Audio (Web Audio API)**: Menghasilkan suara ketukan (*click sound*) yang disintesis secara langsung menggunakan frekuensi audio komputer/HP tanpa perlu mendownload file suara eksternal.
*   **Umpan Balik Getar (Haptic Feedback)**: Layar HP akan bergetar lembut saat tombol "TAP" ditekan (menggunakan `navigator.vibrate` jika didukung).
*   **Notifikasi Target**: Mengeluarkan suara tiga kali beeps berfrekuensi naik dan pola getaran panjang saat target dzikir berhasil terpenuhi.
*   **Pemilih Dzikir Cepat**: Tombol pintas untuk memilih jenis dzikir aktif (Subhanallah, Alhamdulillah, Allahu Akbar, Astaghfirullah, dll).

### 8. Mesin Pencarian Global
*   Bilah pencarian pintar yang memindai seluruh basis data aplikasi secara real-time. Menampilkan hasil pencarian yang relevan, dan saat diklik, aplikasi akan otomatis berpindah tab serta mengarahkan ke bagian panduan yang dimaksud.

---

## 🛠️ Teknologi & Arsitektur Kode

Aplikasi ini murni dibangun menggunakan teknologi **Client-Side** (tanpa server database luar), menjadikannya sangat cepat, aman, dan ramah akses offline:
1.  **Core**: HTML5 Semantik untuk struktur halaman dan aksesibilitas ramah SEO.
2.  **Logic**: Vanilla Javascript (ES6) untuk manipulasi DOM, perhitungan matematika waktu sholat, dan efek audio/haptik.
3.  **Styling**: CSS3 Modern menggunakan CSS Custom Properties (Variabel), Flexbox, CSS Grid, *back-drop filter* untuk efek glassmorphic, serta transisi animasi halus.
4.  **Fonts & Icons**:
    *   *Outfit* (Google Fonts) untuk teks Latin modern.
    *   *Amiri* (Google Fonts) untuk tipografi teks Arab yang elegan.
    *   *Lucide Icons* (via CDN) untuk aset ikon vektor yang minimalis.

---

## 📁 Struktur Berkas

```text
sholat-guide/
├── index.html     # Halaman utama & layout aplikasi (HTML5)
├── style.css      # Desain tema, tata letak responsif, & transisi visual (CSS3)
├── data.js        # Basis data teks Arab, Latin, terjemahan, & penjelasan (JS)
├── app.js         # Pengatur logika SPA, kalkulator astronomis, tasbih, & search (JS)
└── README.md      # Dokumentasi panduan teknis aplikasi
```

---

## 📐 Algoritma Perhitungan Waktu Sholat

Waktu sholat dihitung berdasarkan posisi matahari terhadap bumi. Variabel masukan yang digunakan meliputi:
*   $d$: Hari ke-berapa dalam tahun berjalan (1 - 365/366)
*   $\phi$ (Lat): Garis lintang tempat pengguna
*   $\lambda$ (Lng): Garis bujur tempat pengguna
*   $TZ$: Selisih Waktu Regional (GMT/UTC offset)

### Langkah Utama Perhitungan:
1.  **Menghitung Deklinasi Matahari ($\delta$) & Persamaan Waktu ($EqT$)**:
    *   Menghitung sudut anomali rata-rata ($g$) dan bujur rata-rata matahari ($q$).
    *   Menghitung panjang ekliptika ($L$) dan kemiringan sumbu bumi ($e$).
    *   Menentukan sudut deklinasi matahari ($\delta$) dan menghitung nilai persamaan waktu ($EqT$) dalam jam untuk koreksi perbedaan waktu matahari sejati.
2.  **Menghitung Waktu Dzuhur (Noon)**:
    $$\text{Dzuhur} = 12 + TZ - \frac{\lambda}{15} - EqT$$
3.  **Menghitung Sudut Jam Matahari ($H$)**:
    Menggunakan rumus sudut jam matahari berdasarkan batas ketinggian matahari ($Alt$):
    $$\cos(H) = \frac{\sin(Alt) - \sin(\phi) \cdot \sin(\delta)}{\cos(\phi) \cdot \cos(\delta)}$$
    Nilai $Alt$ (ketinggian) matahari yang digunakan:
    *   **Subuh**: $Alt = -20^\circ$ (Standar Kemenag RI / MABIMS)
    *   **Terbit (Syuruk)**: $Alt = -0.833^\circ$ (Pembiasan Atmosfer)
    *   **Maghrib (Sunset)**: $Alt = -0.833^\circ$
    *   **Isya'**: $Alt = -18^\circ$ (Standar Kemenag RI)
    *   **Ashar**: Sudut ketinggian dihitung dari perbandingan bayangan benda ($Alt_{Ashar}$):
        $$Alt_{Ashar} = \arctan\left(\frac{1}{1 + \tan(|\phi - \delta|)}\right)$$
4.  **Konversi & Koreksi Keamanan (Ihtiyati)**:
    *   Waktu sholat dikonversi ke format jam dan menit.
    *   Seluruh waktu sholat fardhu (kecuali Syuruk) ditambahkan pengaman sebesar **2 menit** untuk memastikan waktu sholat benar-benar telah masuk saat azan berkumandang.

---

## 🚀 Cara Menjalankan Aplikasi Secara Lokal

### Menggunakan Python (Termux / CLI bawaan):
Buka terminal Termux Anda dan jalankan perintah server bawaan Python:
```bash
python3 -m http.server 8080 --directory /data/data/com.termux/files/home/sholat-guide
```
Lalu buka browser Anda di alamat:
```text
http://localhost:8080
```

### Menggunakan Node.js (http-server):
Jika Anda memiliki Node.js terinstal, pasang package server ringan:
```bash
npm install -g http-server
http-server /data/data/com.termux/files/home/sholat-guide -p 8080
```

### Membuka Langsung via File Browser:
Karena aplikasi ini murni dibangun tanpa backend server, Anda juga dapat membuka berkas `index.html` secara langsung menggunakan browser web apa pun (klik ganda file `index.html`). Namun, disarankan menggunakan HTTP server (Python/Node) di atas agar fitur Geolocation GPS dapat berjalan optimal karena alasan kebijakan keamanan peramban (*Secure Context / HTTPS/Localhost*).

---

## 📚 Referensi Keilmuan
*   Ketentuan Fiqih Aswaja: Lajnah Ta'lif wan Nasyr Nahdlatul Ulama (LTN-NU) / NU Online.
*   Standar Waktu Sholat: Kementerian Agama Republik Indonesia (Kemenag RI) / Bimas Islam.
*   Parameter Astronomi: *Standard Islamic Prayer Times Formulas* oleh *Astronomy Department of World Muslim League (MWL)*.
