/**
 * Pondok Pesantren Modern Al Husniyyah — WPCode JavaScript Snippet
 * Pasang di: WPCode -> Add Snippet -> JavaScript Snippet -> Site Wide Footer
 * Ringan, zero-dependency, tidak memakai data-* attribute agar 100% aman di Elementor Free.
 */

(function () {
  if (document.body.classList.contains('elementor-editor-active')) return;

  document.addEventListener('DOMContentLoaded', function () {
    initStickyAndMobileHeader();
    initHeroSlideshow();
    initScrollReveal();
  });

  /* 1. Sticky Header Shadow, Mobile Drawer Toggle, & Placeholder Links */
  function initStickyAndMobileHeader() {
    var header = document.querySelector('.ah-site-header');
    var menuToggle = document.querySelector('.ah-menu-toggle a, .ah-menu-toggle button');
    var headerRight = document.querySelector('.ah-header-right');

    if (header) {
      var onScroll = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 24);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (menuToggle && headerRight) {
      menuToggle.addEventListener('click', function (e) {
        e.preventDefault();
        headerRight.classList.toggle('is-open');
      });
    }

    // Highlight menu aktif otomatis sesuai URL halaman saat ini
    var currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    document.querySelectorAll('.ah-nav-link').forEach(function (navItem) {
      var link = navItem.querySelector('a');
      if (!link) return;
      try {
        var linkPath = new URL(link.href, window.location.origin).pathname.replace(/\/+$/, '') || '/';
        navItem.classList.toggle('is-active', linkPath === currentPath);
      } catch (err) {}

      link.addEventListener('click', function () {
        if (headerRight) headerRight.classList.remove('is-open');
      });
    });
  }

  /* 2. Hero Background Slideshow (Ken Burns Smooth Crossfade + Dots) */
  function initHeroSlideshow() {
    var hero = document.querySelector('.ah-hero');
    var heroContent = document.querySelector('.ah-hero-content');
    if (!hero) return;

    var slideUrls = [
      'https://alhusniyyah.ponpes.id/wp-content/uploads/2026/09/Gedung-Sekolah.webp',
      'https://alhusniyyah.ponpes.id/wp-content/uploads/2026/08/kegiatan-upacara-di-halaman-sekolah.webp',
      'https://alhusniyyah.ponpes.id/wp-content/uploads/2026/09/tahfidzul-quran.webp',
      'https://alhusniyyah.ponpes.id/wp-content/uploads/2026/09/lab-kom.webp',
      'https://alhusniyyah.ponpes.id/wp-content/uploads/2026/09/gazebo.webp',
      'https://alhusniyyah.ponpes.id/wp-content/uploads/2026/09/wisuda-sekolah.webp'
    ];

    var layer = document.createElement('div');
    layer.className = 'ah-hero-slides-layer';
    layer.setAttribute('aria-hidden', 'true');

    var slides = slideUrls.map(function (url, idx) {
      var div = document.createElement('div');
      div.className = 'ah-hero-slide' + (idx === 0 ? ' is-active' : '');
      div.style.backgroundImage = 'url("' + url + '")';
      layer.appendChild(div);
      return div;
    });
    hero.insertBefore(layer, hero.firstChild);

    var dots = [];
    if (heroContent) {
      var dotsWrap = document.createElement('div');
      dotsWrap.className = 'ah-hero-dots';
      dotsWrap.setAttribute('aria-label', 'Indikator slide hero');

      dots = slideUrls.map(function (_, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ah-hero-dot' + (idx === 0 ? ' is-active' : '');
        btn.setAttribute('aria-label', 'Slide ' + (idx + 1));
        btn.addEventListener('click', function () {
          showSlide(idx);
          startAuto();
        });
        dotsWrap.appendChild(btn);
        return btn;
      });
      heroContent.appendChild(dotsWrap);
    }

    var current = 0;
    var timer = null;

    function showSlide(index) {
      slides[current].classList.remove('is-active');
      if (dots[current]) dots[current].classList.remove('is-active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('is-active');
      if (dots[current]) dots[current].classList.add('is-active');
    }

    function startAuto() {
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(function () {
        showSlide(current + 1);
      }, 6000);
    }

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      startAuto();
    }
  }

  /* 3. Staggered Scroll Reveal (IntersectionObserver) */
  function initScrollReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.ah-reveal'));
    if (!items.length) return;

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach(function (el) { observer.observe(el); });
  }
})();
