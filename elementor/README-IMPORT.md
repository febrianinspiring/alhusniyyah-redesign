# Panduan Import Homepage Al Husniyyah ke WordPress + Elementor + WPCode

Paket ini 100% menggunakan **Elementor Flexbox Containers** dan **widget native Elementor Free** (kompatibel penuh dengan Elementor Free maupun Pro), tanpa Custom HTML shortcut, serta seluruh URL gambar sudah mengarah langsung ke Media Library `https://alhusniyyah.ponpes.id/wp-content/uploads/...`.

## File Deliverables
1. **Opsi Terpisah (Disarankan — untuk Elementor Header & Footer Builder):**
   - `alhusniyyah-header-elementor.json` — Global Header (1 baris: Logo + 8 menu + 4 ikon sosmed)
   - `alhusniyyah-homepage-body-elementor.json` — Isi Homepage (7 section tanpa Header & Footer)
   - `alhusniyyah-footer-elementor.json` — Global Footer (4 kolom)
2. **Opsi Gabungan (Opsional):**
   - `alhusniyyah-homepage-elementor.json` — Semua jadi 1 halaman (untuk `Elementor Canvas`)
3. **Skrip Wajib WPCode:**
   - `alhusniyyah-additional-styles.css` — Skrip CSS wajib untuk **WPCode (Site Wide Header)**
   - `alhusniyyah-scripts.js` — Skrip JS wajib untuk **WPCode (Site Wide Footer)**

---

## Langkah Pemasangan (Dengan Plugin Elementor Header & Footer Builder)

### Langkah 1: Pastikan Flexbox Container & Plugin Aktif
1. Masuk ke **Elementor → Settings → Features** → pastikan **Flexbox Container** berstatus **Active**.
2. Install & aktifkan plugin gratis **Elementor Header & Footer Builder** *(oleh Brainstorm Force)*.

### Langkah 2: Pasang 2 Skrip Wajib di WPCode
1. **CSS Snippet:**
   - Masuk ke **WPCode → + Add Snippet → Add Your Custom Code → CSS Snippet**.
   - Judul: `Al Husniyyah - Global Styles`.
   - Paste seluruh isi `alhusniyyah-additional-styles.css`.
   - **Insertion:** Auto Insert → **Site Wide Header** → aktifkan **Active** → **Save Snippet**.
2. **JavaScript Snippet:**
   - Masuk ke **WPCode → + Add Snippet → Add Your Custom Code → JavaScript Snippet**.
   - Judul: `Al Husniyyah - Animations & Slideshow`.
   - Paste seluruh isi `alhusniyyah-scripts.js`.
   - **Insertion:** Auto Insert → **Site Wide Footer** → aktifkan **Active** → **Save Snippet**.

### Langkah 3: Import 3 File JSON ke Saved Templates
1. Masuk ke **Templates → Saved Templates → Import Templates**.
2. Upload satu per satu:
   - `alhusniyyah-header-elementor.json`
   - `alhusniyyah-homepage-body-elementor.json`
   - `alhusniyyah-footer-elementor.json`

### Langkah 4: Pasang Global Header & Footer
1. Masuk ke **Appearance → Elementor Header & Footer Builder → Add New**:
   - **Judul:** `Header Al Husniyyah`
   - **Type of Template:** `Header`
   - **Display On:** `Entire Website`
   - Klik **Publish**, lalu klik **Edit with Elementor** → klik ikon **Folder (My Templates)** → Insert **Al Husniyyah - Global Header** → **Update**.
2. Ulangi langkah yang sama untuk Footer:
   - **Judul:** `Footer Al Husniyyah`
   - **Type of Template:** `Footer`
   - **Display On:** `Entire Website`
   - Klik **Publish**, lalu klik **Edit with Elementor** → Insert **Al Husniyyah - Global Footer** → **Update**.

### Langkah 5: Pasang Isi Homepage
1. Buka halaman Beranda (**Pages → Edit with Elementor**).
2. Klik ikon **Settings (gerigi kiri bawah)** → **Page Layout** → pilih **`Elementor Full Width`** *(agar Global Header & Footer otomatis tampil mengapit isi halaman)*.
3. Klik ikon **Folder (My Templates)** → Insert **Al Husniyyah - Homepage Body (Tanpa Header & Footer)** → **Update / Publish**.

### Langkah 6: Clear Cache & Regenerate CSS
1. Masuk ke **Elementor → Tools → General** → klik **Regenerate Files & Data**.
2. Bersihkan cache (LiteSpeed Cache / WP Rocket / Cloudflare jika ada), lalu cek tampilan di tab Incognito.
