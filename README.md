# HyperBoostX V3 — Complete Standalone Edition Prototype

**Status: browser-only target product prototype.** The page describes the intended Complete Standalone Edition experience; it does not call Windows APIs, start the elevated Worker, or mutate the host.

Dibuat sebagai acuan visual dan interaksi untuk Antigravity yang mengerjakan HyperBoostX V3: shell WPF/MVVM, typed Core, native Windows providers, authenticated Worker IPC, CLI recovery, Safety Guard, evidence, rollback, dan full feature workflow.

Target product surface:

- 73 modul lengkap dalam 14 kelompok navigasi.
- 371 capability dan 444 navigation items.
- 606 legacy actions sebagai referensi parity V1–V2.
- Semua workflow menggunakan preview, consent, backup, verify, dan rollback.

## Open & deploy

- **Offline langsung:** buka `index.html` lewat Chrome/Edge (double click). Semua file bersifat lokal, tanpa CDN.
- **GitHub Pages:** commit seluruh isi folder ini ke root branch `main` dari repo prototipe yang ingin digunakan. Aktifkan *Settings → Pages → Deploy from branch → main / root*. Jangan hanya upload `index.html` — folder `assets/` dan `data/` dibutuhkan.
- **Development server:** jalankan `python -m http.server 8080` di folder ini, buka `http://localhost:8080`.
- **Versi satu file:** gunakan `HyperBoostX-V3-Unified-Standalone.html` (diberikan terpisah) untuk pratinjau tanpa folder tambahan.

## Isi prototype

- 73 modul V3 dikelompokkan dalam 14 kelompok navigasi.
- 73 nama menu V2 dari `docs/UI_ACTION_MAP_v2.10.0.md` dipetakan secara eksplisit ke modul V3 lewat `data/catalog.json`.
- Tombol fitur membuka feature contract, lifecycle action, dan Safety Guard flow; tidak mengubah PC dari browser.
- Katalog fitur dapat dicari dengan Ctrl+K / ⌘K; pencarian juga mengindeks nama menu V2.
- Dark/light mode, favorit, draft profil, daftar game demo, skenario contoh, catatan aksi simulasi, serta ekspor JSON.
- Dashboard menampilkan target product experience: telemetry preview, Health Score, command center, architecture surfaces, dan complete feature map.
- Simulasi alur approve dan kriteria Safety Guard. AI Assistant menggunakan jawaban aturan sederhana lokal dan tidak terhubung ke model AI.
- Research Mode A/B/C/D mempertahankan skema penelitian satu PC, tanpa mengarang hasil.
- Responsif untuk desktop dan mobile; tidak memerlukan library online.

## Sumber historis

- Repo V1–V2: https://github.com/jxxzy/HyperBoostX
- Action Map V2: https://github.com/jxxzy/HyperBoostX/blob/main/docs/UI_ACTION_MAP_v2.10.0.md
- Feature Truth Matrix V2: https://github.com/jxxzy/HyperBoostX/blob/main/docs/FEATURE_TRUTH_MATRIX_v2.10.0.md
- Prototipe awal V3: https://github.com/jxxzy/hyperboostx-v3-prototype

Dokumentasi V2 menyebut **73 menu dan 606 aksi**. Keduanya adalah *source reference*, bukan hasil verifikasi runtime dari prototipe baru. `catalog.json` hanya memuat pemetaan tingkat menu, bukan 606 ActionId/endpoint historis. Untuk menjaga parity sesungguhnya, developer harus mengimpor, memetakan, mengimplementasikan, dan menguji tiap aksi V2, termasuk fungsi dari V1 yang tidak terwadahi pada V2 akhir.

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
- `data/catalog.json` — readable route catalog, target product metadata, dan crosswalk historis.
- `data/catalog.js` — bentuk inline/global katalog, agar dapat dibuka via `file://`.
- `data/build_data.py` — sumber katalog dan generator file data.
- `tests/validate.mjs` — uji integritas dasar katalog.

## Keamanan dan privasi

Preferensi dan daftar game/profil disimpan di localStorage browser. Jangan memasukkan password, API key, token webhook, atau informasi sensitif. JSON ekspor **selalu** mencantumkan `browserPreview: true`, `simulated: true`, dan `realWindowsMeasurements: false`. Tidak ada API backend atau permintaan jaringan dari kode ini. Tombol preview hanya mencatat alur UI lokal.
