# Panduan Import Homepage Al Husniyyah ke WordPress + Elementor + WPCode

Paket ini 100% menggunakan **Elementor Flexbox Containers** dan **widget native Elementor Free** (kompatibel penuh dengan Elementor Free maupun Pro), tanpa Custom HTML shortcut, serta seluruh URL gambar sudah mengarah langsung ke Media Library `https://alhusniyyah.ponpes.id/wp-content/uploads/...`.

## File Deliverables
1. `alhusniyyah-homepage-elementor.json` — Template Homepage lengkap (Header 1 baris + 7 section + Footer)
2. `alhusniyyah-additional-styles.css` — Skrip CSS wajib untuk **WPCode**
3. `alhusniyyah-scripts.js` — Skrip JS wajib untuk **WPCode** (Slideshow Hero Ken Burns, Sticky Header, Mobile Drawer, Staggered Scroll Reveal)

---

## Langkah Pemasangan (Urutan Wajib)

### Langkah 1: Pastikan Flexbox Container Aktif di Elementor
1. Masuk ke **WordPress Admin → Elementor → Settings → Features**.
2. Pastikan **Flexbox Container** berstatus **Active**.
3. Pastikan **Load Font Awesome 4 Support** atau ikon Font Awesome 5 bawaan aktif (default Elementor sudah aktif).

### Langkah 2: Pasang Skrip CSS Wajib di WPCode
1. Masuk ke **WPCode → + Add Snippet → Add Your Custom Code (New Snippet)**.
2. Pilih **CSS Snippet**.
3. Beri judul: `Al Husniyyah - Homepage Styles`.
4. Copy seluruh isi file `alhusniyyah-additional-styles.css` dan paste ke editor WPCode.
5. **Insertion:** Auto Insert → **Site Wide Header**.
6. Aktifkan toggle **Active** lalu klik **Save Snippet**.

### Langkah 3: Pasang Skrip JS Wajib di WPCode
1. Masuk ke **WPCode → + Add Snippet → Add Your Custom Code (New Snippet)**.
2. Pilih **JavaScript Snippet**.
3. Beri judul: `Al Husniyyah - Homepage Animations & Slideshow`.
4. Copy seluruh isi file `alhusniyyah-scripts.js` dan paste ke editor WPCode.
5. **Insertion:** Auto Insert → **Site Wide Footer**.
6. Aktifkan toggle **Active** lalu klik **Save Snippet**.

### Langkah 4: Import File JSON Template ke Elementor
1. Masuk ke **Templates → Saved Templates → Import Templates**.
2. Upload file `alhusniyyah-homepage-elementor.json` lalu klik **Import Now**.
3. Buka halaman Beranda (**Pages → Edit with Elementor**).
4. Klik ikon **Settings (gerigi kiri bawah)** → **Page Layout** → pilih **Elementor Canvas** *(wajib agar Header & Footer bawaan tema Astra tidak tampil ganda dan 100% identik dengan preview HTML)*.
5. Klik ikon **Folder (Add Template)** → tab **My Templates** → pilih **Al Husniyyah Homepage Redesign (Modern)** → klik **Insert** (pilih *Apply* jika ditanya Page Settings).
6. Klik **Publish / Update**.

### Langkah 5: Clear Cache & Regenerate CSS
1. Masuk ke **Elementor → Tools → General** → klik **Regenerate Files & Data**.
2. Bersihkan cache plugin caching (LiteSpeed Cache / WP Rocket / Cloudflare jika ada), lalu buka `https://alhusniyyah.ponpes.id/` di tab Incognito untuk verifikasi.
