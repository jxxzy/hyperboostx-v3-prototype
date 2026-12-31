# HyperBoostX V3 — Complete Standalone Edition Prototype

**Status: browser-only target product prototype.** The page describes the intended Complete Standalone Edition experience; it does not call Windows APIs, start the elevated Worker, or mutate the host.

Dibuat sebagai acuan visual dan interaksi untuk Antigravity yang mengerjakan HyperBoostX V3: shell WPF/MVVM, typed Core, native Windows providers, authenticated Worker IPC, CLI recovery, Safety Guard, evidence, rollback, dan full feature workflow.

Target product surface:

- 73 modul lengkap dalam 14 kelompok navigasi.
- 371 capability dan 444 navigation items.
- 73 workflow lengkap dengan jalur pemulihan yang jelas.
- Semua workflow menggunakan preview, consent, backup, verify, dan rollback.


## Action contract tanpa mengubah visual prototype

`index.html` tetap menjadi prototype visual kanonis. `action-first.html` adalah mirror identik agar tidak ada desain kedua yang berbeda. Kontrak aksi 73 menu disimpan terpisah untuk acuan implementasi native; kontrak ini menambah detail workflow tanpa mengganti layout, warna, sidebar, hero, kartu telemetry, chart, dan spacing prototype asli.

Halaman prototype tetap memetakan 8 workspace utama, 14 kelompok internal, dan seluruh 73 menu ke kontrak aksi yang konkret. Setiap menu memiliki primary action, provider boundary, evidence, lifecycle, dan recovery policy.

- `data/action-first-contract.js` — kontrak 73 route yang dapat dibaca frontend/native implementation.
- `assets/action-first.css` — design system responsif untuk action-first shell.
- `assets/action-first.js` — interaksi workspace, command palette, route detail, preview modal, dan theme.
- `ACTION_FIRST_PROTOTYPE_SPEC.md` — aturan tampilan dan handoff ke WPF.

Prototype browser ini tidak mengubah Windows. Tombol simulasi hanya menguji alur visual; aplikasi native wajib mengisi state aktual, typed ActionId, evidence, consent, verify, dan rollback.

## Open & deploy

- **Offline langsung:** buka `index.html` lewat Chrome/Edge (double click). Semua file bersifat lokal, tanpa CDN.
- **GitHub Pages:** commit seluruh isi folder ini ke root branch `main` dari repo prototipe yang ingin digunakan. Aktifkan *Settings → Pages → Deploy from branch → main / root*. Jangan hanya upload `index.html` — folder `assets/` dan `data/` dibutuhkan.
- **Development server:** jalankan `python -m http.server 8080` di folder ini, buka `http://localhost:8080`.
- **Versi satu file:** gunakan `HyperBoostX-V3-Unified-Standalone.html` (diberikan terpisah) untuk pratinjau tanpa folder tambahan.

## Isi prototype

- 73 modul V3 dikelompokkan dalam 14 kelompok navigasi.
- Tombol fitur membuka product contract, lifecycle action, dan Safety Guard flow; tidak mengubah PC dari browser.
- Katalog fitur dapat dicari dengan Ctrl+K / ⌘K.
- Dark/light mode, favorit, draft profil, daftar game demo, skenario contoh, catatan aksi simulasi, serta ekspor JSON.
- Dashboard menampilkan target product experience: telemetry preview, Health Score, command center, architecture surfaces, dan complete feature map.
- Simulasi alur approve dan kriteria Safety Guard. AI Assistant menggunakan jawaban aturan sederhana lokal dan tidak terhubung ke model AI.
- Research Mode A/B/C/D mempertahankan skema penelitian satu PC, tanpa mengarang hasil.
- Responsif untuk desktop dan mobile; tidak memerlukan library online.

## Arsitektur yang harus dikerjakan Antigravity

1. `HyperBoostX.App`: WPF presentation/MVVM shell dan 73 route binding.
2. `HyperBoostX.Core`: typed feature contracts, ActionId registry, Safety Guard, journal, SQLite, DPAPI, evidence, dan rollback.
3. `HyperBoostX.Windows`: native providers untuk telemetry, Registry, WMI/COM, Event Log, dan bounded handoffs.
4. `HyperBoostX.Worker`: authenticated named-pipe IPC untuk 9 elevated-only ActionId; bukan arbitrary shell executor.
5. `HyperBoostX.Cli`: diagnostics dan recovery yang memakai runtime yang sama.
6. Gunakan `ANTIGRAVITY_UI_UX_IMPLEMENTATION_SPEC.md` sebagai brief implementasi UI/UX dan acceptance checklist.

## Struktur

- `index.html` — app shell HTML.
- `assets/styles.css` — design system, dark/light, desktop/mobile.
- `assets/app.js` — route engine, state, modal, command search, demo features.
- `data/catalog.json` — readable route catalog dan target product metadata.
- `data/catalog.js` — bentuk inline/global katalog, agar dapat dibuka via `file://`.
- `data/build_data.py` — sumber katalog dan generator file data.
- `tests/validate.mjs` — uji integritas dasar katalog.

## Keamanan dan privasi

Preferensi dan daftar game/profil disimpan di localStorage browser. Jangan memasukkan password, API key, token webhook, atau informasi sensitif. JSON ekspor **selalu** mencantumkan `browserPreview: true`, `simulated: true`, dan `realWindowsMeasurements: false`. Tidak ada API backend atau permintaan jaringan dari kode ini. Tombol preview hanya mencatat alur UI lokal.
