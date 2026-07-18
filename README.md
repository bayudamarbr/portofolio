# Portfolio — Bayu Damar Breh Pambudi

Website portofolio pribadi, dibangun dengan **React + TypeScript + Vite**.
Tema: navy / hitam / putih — simple, elegant, profesional, dengan sentuhan
interaktif bergaya "terminal" yang cocok dengan latar belakang IT/developer.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Build untuk production

```bash
npm run build
npm run preview   # opsional, untuk cek hasil build
```

Hasil build ada di folder `dist/` — folder ini yang di-deploy (misalnya ke
Vercel, Netlify, GitHub Pages, atau hosting statis lainnya).

## Struktur proyek

```
src/
  components/       -> semua section (Hero, About, Experience, dst)
  data/profile.ts    -> SEMUA data resume ada di sini (satu sumber kebenaran)
  styles/layout.css  -> styling utama (layout, warna, komponen)
  index.css          -> design tokens (variabel warna & font) + reset
```

## Cara menambahkan project

Buka `src/data/profile.ts`, cari array `projects`, lalu tambahkan objek baru:

```ts
{
  title: "Nama Project",
  description: "Deskripsi singkat project, teknologi yang dipakai, dan apa yang kamu selesaikan.",
  tags: ["Laravel", "MySQL", "React"],
  link: "https://github.com/bayudamarbr/nama-repo", // opsional
}
```

Card project baru akan otomatis muncul di section "Selected work" — tidak
perlu mengubah komponen React sama sekali.

## Cara mengubah data lain (pengalaman kerja, skill, dll)

Semua konten (nama, ringkasan, pengalaman kerja, pendidikan, skill,
sertifikasi, kontak) terpusat di `src/data/profile.ts`. Edit di satu file
ini, seluruh halaman akan otomatis ter-update.

## Palet warna

| Token         | Hex       | Kegunaan                              |
|---------------|-----------|-----------------------------------------|
| `--navy-950`  | `#060c18` | Background hero (paling gelap)          |
| `--navy-900`  | `#0a1930` | Sidebar & aksen gelap                   |
| `--steel-500` | `#4a76ae` | Warna interaktif utama (link, tombol)   |
| `--steel-400` | `#7aa2d6` | Aksen sekunder                          |
| `--paper`     | `#ffffff` | Background section terang               |
| `--mist`      | `#f5f7fa` | Background section abu terang           |

## Fitur interaktif

- Hero dengan animasi "typing" ala terminal (`whoami`, `cat role.txt`, dst)
- Sidebar navigasi dengan highlight otomatis mengikuti section yang sedang
  dilihat (scroll-spy)
- Reveal-on-scroll halus di setiap section
- Menu mobile (hamburger) untuk layar kecil
- Menghormati preferensi `prefers-reduced-motion` pengguna
