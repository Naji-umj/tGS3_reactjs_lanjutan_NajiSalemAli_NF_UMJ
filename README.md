# ReactJS Lanjutan — Admin Genre & Penulis (Read & Create)

Proyek ini dibuat sesuai tugas: **Buat fitur Read & Create untuk Genre dan Author** pada tampilan Admin.

## Teknologi
- React + Vite
- React Router DOM
- Axios
- Bootstrap

## API
Base URL: `https://akmal-bc.karyakreasi.id`  
Endpoint yang dipakai (sesuaikan jika berbeda):
- `GET /genres` — daftar genre
- `POST /genres` — tambah genre
- `GET /authors` — daftar penulis
- `POST /authors` — tambah penulis

> Jika nama field berbeda (mis. `nama` atau `title`), komponen sudah menanganinya dengan fungsi `getNama()`.

## Cara Menjalankan
1. Buka folder ini di VS Code
2. Jalankan:
   ```bash
   npm install
   npm run dev
   ```
3. Buka URL yang ditampilkan (mis. `http://localhost:5173/`)
4. Navigasi ke **Genre** dan **Penulis** dari navbar

## Catatan
- Jika endpoint berbeda dari contoh di atas, ubah di `src/api.js`.
- Kode sudah menyertakan *error handling* dan *alert* sederhana.
