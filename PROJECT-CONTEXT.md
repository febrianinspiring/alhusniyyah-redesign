# Project Context — Redesign Website Pondok Pesantren Modern Al Husniyyah

Dokumen ini adalah acuan utama untuk setiap percakapan baru di workspace `/Users/febrian/Downloads/alhusniyyah` agar seluruh halaman yang dibuat tetap konsisten secara desain, teknis, dan arsitektur WordPress.

---

## 1. Informasi Proyek & Repository
- **Website Asli:** `https://alhusniyyah.ponpes.id/`
- **GitHub Repository:** `https://github.com/febrianinspiring/alhusniyyah-redesign` (branch `main`)
- **Live Preview (GitHub Pages):** `https://febrianinspiring.github.io/alhusniyyah-redesign/`

## 2. Stack & Arsitektur WordPress
- **Theme:** Astra
- **Page Builder:** Elementor (**Elementor Free** + Flexbox Containers aktif)
- **Header & Footer Global:** Plugin **Elementor Header & Footer Builder** *(oleh Brainstorm Force)*
  - Header & Footer sudah dipisah menjadi template global (`Entire Website`).
  - **Aturan Halaman Baru:** Setiap halaman baru **TIDAK** perlu menyertakan Header & Footer di dalam JSON-nya, dan wajib memakai Page Layout **`Elementor Full Width`**.
- **Custom CSS & JS:** Plugin **WPCode**
  - CSS Global: `elementor/alhusniyyah-additional-styles.css` (*Site Wide Header*)
  - JS Global: `elementor/alhusniyyah-scripts.js` (*Site Wide Footer*)

## 3. Aturan Desain & Konversi Elementor
- Baca [DESIGN.md](./DESIGN.md) untuk token warna (`#102A2C`, `#164247`, `#236167`, `#2E8B6E`, `#F5C43D`, `#F4F8F7`), tipografi (`Plus Jakarta Sans` + `Montserrat`), dan kurva animasi (`cubic-bezier(0.22, 1, 0.36, 1)`).
- **Wajib Native Elementor Free:** Gunakan Flexbox Containers & widget native (`heading`, `text-editor`, `image`, `button`, `icon`, `icon-list`, `social-icons`). Dilarang menggunakan widget `html` (Custom HTML), `settings.custom_css`, atau atribut `data-*`.
- Gunakan class `.ah-*` yang sudah tersedia di `elementor/alhusniyyah-additional-styles.css` (seperti `.ah-section`, `.ah-section-teal`, `.ah-reveal`, `.ah-btn-gold`, `.ah-btn-teal`, `.ah-eyebrow`).
- Terapkan standar **`landing-page-audit`** (anti-AI-slop, variasi layout, 1 `<h1>` per halaman, kontras WCAG AA, responsif desktop/tablet/mobile).

## 4. Struktur 8 Halaman Utama (Sesuai Header)
1. **Beranda** — Selesai (`index.html` & `elementor/alhusniyyah-homepage-body-elementor.json`)
2. **Tentang Ponpes** (`/tentang-ponpes-al-husniyyah/`)
3. **Program** (`/program-pendidikan`)
4. **Fasilitas** (`/fasilitas`)
5. **Pusat Informasi** (`/pusat-informasi`)
6. **Prestasi** (`/prestasi-santri`)
7. **Biaya dan Pendaftaran** (`/biaya-pendaftaran`)
8. **Kontak** (`/kontak`)

## 5. Aset Gambar
- **Folder Lokal Workspace:** `./assets/images/` (berisi 24 file `.webp` termasuk 4 logo unit: PPM, MTs Al Ishlah, SMP Al Husniyyah, MA Al Husniyyah).
- **Sumber Foto Lengkap di MacBook User:** `/Users/febrian/Documents/Al Husniyyah/webp`
- **URL Media Library Live:** `https://alhusniyyah.ponpes.id/wp-content/uploads/...`
