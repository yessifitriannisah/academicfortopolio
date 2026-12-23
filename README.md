# Website Portofolio Akademik — Yessi Fitri Annisah Lubis

Website statis bilingual (Indonesia/English) untuk GitHub Pages.

## Fitur
- Desain modern dark blue–ungu dan responsif.
- Pengalih bahasa ID | EN.
- Bagian profil, penelitian, publikasi, pengabdian, pengajaran, buku, karya/inovasi, dan kontak.
- Pencarian publikasi dan filter tahun.
- Data konten terpisah di `data.js` agar pembaruan tidak perlu mengedit layout.
- Tidak memerlukan server/backend.

## Cara menjalankan lokal
Buka `index.html` di browser. Untuk pengalaman yang lebih konsisten, gunakan ekstensi Live Server di VS Code.

## Cara memperbarui konten
1. Buka `data.js`.
2. Edit objek `research`, `publications`, `communityService`, `books`, atau `innovations`.
3. Simpan lalu refresh browser.
4. Untuk menambahkan publikasi, salin pola objek publikasi yang sudah ada. Isi `year` dan `link` setelah diverifikasi.
5. Sampul buku dapat ditambahkan ke folder `assets/`, lalu sesuaikan properti `cover` dan bagian tampilan jika ingin menampilkan file sampul asli.

## Mengganti foto profil
Di `index.html`, cari elemen `.portrait-placeholder`. Ganti blok tersebut dengan:
`<img class="profile-photo" src="assets/foto-yessi.jpg" alt="Yessi Fitri Annisah Lubis">`
Lalu tambahkan aturan CSS:
`.profile-photo{width:100%;height:100%;object-fit:cover;border-radius:inherit}`
Simpan foto profesional milik sendiri sebagai `assets/foto-yessi.jpg`. Template saat ini memakai placeholder inisial agar tidak menggunakan foto yang tidak tepat.

## Publikasi dan validasi data
Judul publikasi awal dimasukkan dari daftar yang pernah dibahas dan harus diverifikasi dengan Google Scholar atau laman penerbit sebelum metadata lengkap ditambahkan. Jangan mengisi tahun, DOI, nama jurnal, volume, nomor, halaman, atau urutan penulis berdasarkan perkiraan.

Google Scholar:
https://scholar.google.co.id/citations?hl=id&user=8uHIouwAAAAJ

## Deploy ke GitHub Pages
1. Buat repository baru, misalnya `portfolio-akademik`.
2. Upload seluruh isi folder ini (index.html, style.css, script.js, data.js, README.md, assets).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu Save.
6. Tunggu proses publikasi dan buka URL GitHub Pages yang diberikan.
7. Untuk domain pribadi, atur domain di menu Pages dan konfigurasi DNS sesuai instruksi GitHub.

## Catatan penting
- GitHub Pages adalah hosting statis; tidak ada dashboard admin bawaan.
- Untuk pembaruan yang aman dan mudah, edit `data.js` melalui GitHub web editor.
- Form kontak belum memakai backend; alamat email menggunakan tautan `mailto:`.
- Statistik publikasi, sitasi, dan capaian tidak dibuat otomatis agar tidak menampilkan angka yang belum diverifikasi.
- Template ini belum terhubung otomatis ke Google Scholar, SINTA, ORCID, atau sistem kampus.
