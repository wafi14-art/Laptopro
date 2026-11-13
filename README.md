# PilihLaptop — Sistem Rekomendasi Laptop Mahasiswa (SAW)

Aplikasi web (Next.js 16 + TypeScript + SQLite) yang meranking 238 laptop dengan metode
Simple Additive Weighting berdasarkan bobot, anggaran, dan filter pengguna.

## Menjalankan

Butuh Node.js ≥ 22.13 (memakai `node:sqlite` bawaan, tanpa dependensi native).

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # uji mesin SAW terhadap hasil Excel acuan
npm run build && npm start
```

Database `data/app.db` dibuat otomatis dan diisi dari `data/laptops.json` saat pertama dijalankan.

## Struktur

| Path | Isi |
| --- | --- |
| `src/lib/saw.ts` | Mesin SAW murni: normalisasi, skor, peringkat, filter |
| `src/lib/saw.test.ts` | Uji unit; membandingkan 238 nilai & peringkat dengan Excel |
| `src/lib/db.ts` | SQLite (`node:sqlite`), skema dan seed |
| `src/lib/query.ts` | Parsing/penyusunan query string preferensi |
| `src/app/page.tsx` | Form preferensi (bobot, anggaran, filter, preset) |
| `src/app/hasil/page.tsx` | Tabel Top-N |
| `src/app/laptop/[id]/page.tsx` | Rincian normalisasi dan kontribusi per kriteria |
| `data/saw_dihitung_ulang.xlsx` | Perhitungan acuan (rumus Excel) |
| `scripts/export_seed.py` | Ekspor data bersih + nilai acuan dari Excel ke JSON |

## Data

CPU_frequency dan Weight_kg pada file asli rusak (terbaca sebagai waktu Excel). Aturan dekode ada di
sheet `Catatan` pada `data/saw_dihitung_ulang.xlsx`. Bobot awal (25/20/25/20/10) adalah usulan dan
dapat diubah pengguna di aplikasi.

## Belum dikerjakan (dari PRD)

Perbandingan 2–3 laptop, ekspor CSV/PDF, modul admin (login, impor, CRUD), tabel `criteria`.
