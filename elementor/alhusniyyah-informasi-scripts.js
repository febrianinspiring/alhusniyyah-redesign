/**
 * Halaman Pusat Informasi & Artikel — Filter Kategori Dinamis (Elementor Free + WPCode)
 * Pasang di: WPCode -> Add Snippet -> JavaScript Snippet -> Site Wide Footer
 * Menggunakan class CSS native (.ah-info-tab-* & .ah-cat-*), tanpa data-* attribute.
 */
(function () {
  if (document.body.classList.contains('elementor-editor-active')) return;

  document.addEventListener('DOMContentLoaded', function () {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.ah-info-tab'));
    var cards = Array.prototype.slice.call(document.querySelectorAll('.ah-info-card'));
    var emptyBox = document.querySelector('.ah-dyn-empty');
    if (!tabs.length || !cards.length) return;

    function getTabCategory(el) {
      var classes = el.className.split(/\s+/);
      for (var i = 0; i < classes.length; i++) {
        if (classes[i].indexOf('ah-info-tab-') === 0) {
          var slug = classes[i].slice('ah-info-tab-'.length);
          if (slug && slug !== 'all') return slug;
        }
      }
      return 'all';
    }

    tabs.forEach(function (tab) {
      var trigger = tab.matches('a, button') ? tab : tab.querySelector('a, button');
      if (!trigger) return;

      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        var selected = getTabCategory(tab);
        var visibleCount = 0;

        tabs.forEach(function (t) {
          var isAct = t === tab;
          t.classList.toggle('is-active', isAct);
          if (t.hasAttribute('aria-selected')) {
            t.setAttribute('aria-selected', isAct ? 'true' : 'false');
          }
        });

        cards.forEach(function (card) {
          var show = selected === 'all' || card.classList.contains('ah-cat-' + selected);
          card.classList.toggle('is-filtered-out', !show);
          if (show) visibleCount++;
        });

        if (emptyBox) {
          emptyBox.hidden = visibleCount > 0;
        }
      });
    });
  });
})();
