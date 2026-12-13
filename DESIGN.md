# Design System — Pondok Pesantren Modern Al Husniyyah

Dokumen ini mencatat sistem desain untuk redesign homepage **Pondok Pesantren Modern Al Husniyyah** (`alhusniyyah.ponpes.id`) dengan estetika modern ala Next.js yang siap diimplementasikan di **WordPress + Elementor (Flexbox Containers)**.

## 1. Palet Warna (Berbasis Logo & Brand Asli)

| Token | Hex | Peran |
| :--- | :--- | :--- |
| `--teal-900` | `#102A2C` | Teks heading utama (pengganti hitam pekat `#000000`) |
| `--teal-800` | `#164247` | Dark surface, hover tombol primary, dasar gradient Yayasan & CTA |
| `--teal-700` | `#236167` | Primary Brand Teal (diselaraskan dengan warna logo) |
| `--emerald-600` | `#2E8B6E` | Secondary Crisp Emerald (aksen positif, kontras ramah WCAG AA) |
| `--gold-500` | `#F5C43D` | Accent Warm Gold (selaras pita emas logo, tombol CTA utama) |
| `--gold-600` | `#DDA91F` | Hover state tombol Warm Gold |
| `--gold-100` | `#FEF7E0` | Soft Gold tint untuk highlight halus |
| `--surface-white` | `#FFFFFF` | Background utama & kartu elevated |
| `--surface-mint` | `#F4F8F7` | Background selang-seling section |
| `--border-subtle` | `#DCE7E5` | Garis pemisah struktural 1px |
| `--text-muted` | `#4A6062` | Body text & deskripsi |

## 2. Tipografi (Selaras Font Geometris Logo)

- **Primary / Heading & Body:** `Plus Jakarta Sans` (Google Fonts, native di Elementor)
- **Label / Eyebrow Uppercase:** `Montserrat` (dekat dengan huruf lebar geometris pada pita logo `"AL HUSNIYYAH"`)
- **Skala Tipografi:**
  - `H1 (Hero)`: `clamp(2.25rem, 4.4vw, 3.5rem)` / weight `800` / tracking `-0.03em` / line-height `1.12`
  - `H2 (Section)`: `clamp(1.75rem, 3vw, 2.5rem)` / weight `700` / tracking `-0.025em` / line-height `1.18`
  - `H3 (Card/Item)`: `1.125rem–1.25rem` / weight `700` / tracking `-0.01em`
  - `Body`: `1rem` (`16px`) / weight `400` / line-height `1.7` / max-width `62ch`

## 3. Prinsip Animasi (Next.js / Framer Motion Feel untuk Elementor)

- **Kurva Easing Standar:** `cubic-bezier(0.22, 1, 0.36, 1)`
- **Scroll Reveal:** `IntersectionObserver` ringan dengan transisi GPU-only (`transform`, `opacity`) dan jeda bertingkat (`60ms–80ms`).
- **Hero Slideshow:** Crossfade + Ken Burns zoom lambat (`scale(1.0) -> scale(1.08)`).
- **Aksesibilitas:** Mendukung penuh `@media (prefers-reduced-motion: reduce)`.
