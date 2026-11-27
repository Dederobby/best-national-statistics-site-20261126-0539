# DataNusa — Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Dederobby/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Dederobby/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Portal statistik Indonesia: penduduk, ekonomi, kemiskinan, ketenagakerjaan, dan pembangunan manusia — semua angka nyata dari BPS, dengan sumber dan tahun tercantum di setiap kartu dan grafik. Angka terakhir dicek 28 November 2026.

## Use it

Serve `app/` with any static server (or `node serve.ts`) and open http://localhost:8080. It runs offline in a desktop browser and on phones — no network, no build step.

- **Beranda** — enam angka utama (penduduk 281,6 jt; pertumbuhan ekonomi 5,03%; inflasi 1,57%; TPT 4,91%; kemiskinan 8,57%; IPM 75,02), grafik penduduk 2020–2026 yang bisa dialihkan batang/garis, dan sorotan 2024.
- **Kependudukan** — tren penduduk 2020–2026 dan laju pertumbuhan per tahun.
- **Ekonomi** — pemilih tahun (2021–2025) yang mengubah semua kartu angka; grafik pertumbuhan PDB dan inflasi; tabel perdagangan luar negeri yang bisa diurutkan.
- **Sosial & Pembangunan** — grafik kemiskinan, pengangguran terbuka, dan IPM.
- **Sumber Data** — daftar lengkap 12 sumber dengan tahun dan catatan, bisa dicari dengan kolom filter.

## Layout

- `main.ts` — the hand-in program (Node 22, stdlib only): copies `app/` and `screenshots/` to `/output` and writes `dossier.json`.
- `app/data.js` — every figure, with its source and year.
- `app/charts.js` — hand-rolled canvas bar/line/grouped-bar charts (no library).
- `app/main.js` — hash router, page views, and all working controls.
- `app/index.html`, `app/style.css` — shell and original design.
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged.
