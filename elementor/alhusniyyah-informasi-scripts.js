/**
 * Halaman Pusat Informasi & Artikel — Filter Kategori Ringan (Elementor Free)
 * Pasang di: WPCode -> Add Snippet -> JavaScript Snippet -> Site Wide Footer
 * Menggunakan class CSS native (.ah-info-tab-* & .ah-cat-*), tanpa data-* attribute.
 */
(function () {
  if (document.body.classList.contains('elementor-editor-active')) return;

  document.addEventListener('DOMContentLoaded', function () {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.ah-info-tab'));
    var cards = Array.prototype.slice.call(document.querySelectorAll('.ah-info-card'));
    if (!tabs.length || !cards.length) return;

    var categories = ['pengumuman', 'pendidikan', 'kepesantrenan', 'prestasi'];

    function getTabCategory(el) {
      for (var i = 0; i < categories.length; i++) {
        if (el.classList.contains('ah-info-tab-' + categories[i])) {
          return categories[i];
        }
      }
      return 'all';
    }

    tabs.forEach(function (tab) {
      var btn = tab.querySelector('a, button');
      if (!btn) return;
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var selected = getTabCategory(tab);

        tabs.forEach(function (t) {
          t.classList.toggle('is-active', t === tab);
        });

        cards.forEach(function (card) {
          var show = selected === 'all' || card.classList.contains('ah-cat-' + selected);
          card.classList.toggle('is-filtered-out', !show);
        });
      });
    });
  });
})();
