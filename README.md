# Ma'warabic

Website belajar bahasa Arab untuk anak MI. Next.js + TypeScript + Tailwind CSS.

## Jalankan
```bash
npm install
npm run dev      # http://localhost:3000
```

## GitHub dan Vercel
```bash
git init && git add . && git commit -m "Ma'warabic"
git branch -M main
git remote add origin https://github.com/USERNAME/ma-warabic.git
git push -u origin main
```
Di vercel.com: Add New → Project → Import repositori → Deploy.

## Alur
Halaman masuk (nama, nomor absen, karakter yang bisa dihias) → Peta Petualangan → tema → 4 game berurutan (Kamus Bergambar, Kuis Pintar, Cocokkan Kartu, Pecah Balon).
Game berikutnya terbuka jika game sebelumnya sempurna. Tema berikutnya terbuka jika 4 game tema sebelumnya sempurna.
1 jawaban benar = 10 poin (nilai terbaik tiap game). Poin membuka profil baru (`AVATARS` di `lib/data.ts`).
Progres tersimpan di `localStorage` per siswa (nama + nomor absen) pada perangkat yang sama.

## Mengisi kosakata
`lib/data.ts`: tambahkan baris `Arab berharakat|Arti|emoji` pada blok `W(...)` tiap tema. Guru perlu memeriksa harakat dan arti.

## Ilustrasi dan audio
- Gambar: vektor 2D Twemoji (CC-BY 4.0) dari CDN jsDelivr (butuh internet); pemandangan tema berupa SVG di `components/Illus.tsx`.
- Audio: suara peramban (`ar-SA`). Untuk rekaman guru, ubah `speak` di `lib/util.ts`.

## Aturan
- Keluar atau memuat ulang halaman sebelum satu tema selesai = tema itu diulang dari awal (anti-curang).
- Game yang sudah sempurna tidak bisa dibuka ulang sampai seluruh game di tema itu selesai.
- Kata tunjuk dan sifat mengikuti jenis kata benda (`dem`, `ADJ`, `sentOf` di `lib/data.ts`). Jenis kata dideteksi otomatis (berakhiran ة = muannats) dengan pengecualian di daftar `FEM`/`NOG`.

## Penilaian
Game berikutnya terbuka setelah game sebelumnya selesai (tidak harus sempurna). Setelah tiap game selesai, siswa melihat nilai dan koreksi jawaban yang salah. Soal diacak dengan tiga tingkat: Mudah, Sedang, Sulit.
Suara mengikuti jenis karakter (perempuan atau laki-laki). Efek suara sorak dan "tet-tot" dibuat dengan WebAudio.

## Catatan untuk guru
- Tiap tema berisi 7 game berurutan: Kosakata dalam Kalimat, Kamus Bergambar, Kuis Pintar, Cocokkan Kartu, Susun Huruf (menulis kosakata), Pecah Balon, dan Misi Tema (khusus tiap tema, mengikuti aktivitas pada rancangan).
- Game berikutnya terbuka setelah game sebelumnya selesai. Tiap game dimainkan sekali agar nilainya valid; setelah seluruh tema selesai, game bisa diulang.
- Hasil tiap game menampilkan skor, jumlah salah, dan koreksi jawaban. Jumlah salah juga tersimpan (`salah`) pada data progres di `localStorage`.
- Soal diacak dengan tingkat Mudah, Sedang, dan Sulit.

## Dashboard
- Siswa: `/siswa` (tombol "📊 Dashboard" di Peta). Isinya lencana, progres tiap tema, nilai rata-rata, kata yang perlu diulang, dan riwayat terbaru.
- Guru: `/guru` (tautan "Masuk sebagai guru" di halaman masuk). PIN bawaan `guru123`; ganti lewat variabel lingkungan `NEXT_PUBLIC_GURU_PIN` di Vercel. PIN ini hanya pembatas sederhana di peramban, bukan keamanan sungguhan.
- Data tersimpan di `localStorage` perangkat. Untuk menggabungkan beberapa perangkat: siswa menekan "Unduh hasilku untuk guru", lalu guru memilih berkas itu di "Gabungkan data". Untuk sinkronisasi otomatis antar perangkat dibutuhkan database online (misalnya Supabase).

## Tampilan dan suara
- Ikon: `app/icon.svg` (ikon tab) dan `app/apple-icon.png` (ikon layar utama).
- Gambar kosakata: emoji 3D Noto dari CDN (ukuran besar beranimasi); jika gagal dimuat otomatis beralih ke Twemoji. Perlu internet.
- Backsound dibuat dengan WebAudio, berbeda untuk halaman masuk, peta, tema, tiap game, dan dashboard (`lib/bgm.ts`). Musik baru berbunyi setelah layar disentuh pertama kali; tombol 🎵 di kiri bawah untuk mematikan.

## Halaman awal (4 slide)
1. Selamat datang (ikon, حَمَاسٌ وَنَشَاطٌ، مَرْحَبًا)  2. Isi datamu (Kartu Petualang)  3. Buat karakter (Ruang Ganti)  4. Mulai petualangan. Tiap slide punya lagu sendiri.
Karakter berupa kartun seluruh badan yang digambar dengan SVG (`components/Avatar.tsx`).

## Hasil dari semua perangkat (dashboard guru online)
Hasil siswa dikirim otomatis ke database online sehingga dashboard guru menampilkan semua siswa dari perangkat apa pun, dan siswa yang masuk dari perangkat baru mendapatkan poin dan progresnya kembali.
Cara menghubungkan (sekali saja):
1. Di Vercel, buka proyek → **Storage** → **Create Database** → pilih **Upstash Redis** (paket gratis) → hubungkan ke proyek ini.
2. Vercel otomatis menambahkan `KV_REST_API_URL` dan `KV_REST_API_TOKEN`. (Opsional) tambahkan variabel `GURU_PIN` untuk mengganti PIN guru (bawaan `guru123`).
3. **Redeploy**. Tanpa langkah ini web tetap berjalan, tetapi dashboard guru hanya menampilkan data perangkat itu sendiri.
Catatan: nama, nomor absen, karakter, dan nilai siswa tersimpan di database tersebut. Pastikan sekolah dan orang tua mengetahuinya. PIN guru diperiksa di server.

## Peta dan tampilan
Peta Petualangan berupa peta harta karun dengan 9 pulau, jalur berkelok, dan karakter yang berdiri di pulau yang sedang dikerjakan. Ukuran huruf dan komponen menyesuaikan HP, tablet, dan laptop (`app/globals.css`).
