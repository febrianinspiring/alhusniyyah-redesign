/**
 * Pondok Pesantren Modern Al Husniyyah — Interactive Script
 * Ringan, zero-dependency, siap di-port langsung ke Elementor Custom Code.
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileMenu();
  initHeroSlideshow();
  initScrollReveal();
  initGalleryLightbox();
  initFooterYear();
});

/* 1. Sticky Glass Header & Active Section Scroll-Spy */
function initStickyHeader() {
  const header = document.getElementById('siteHeader');
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.replace('#', '');
      return id ? { id, el: document.getElementById(id), link } : null;
    })
    .filter((item) => item && item.el);

  const onScroll = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 36);
    }
    const scrollPos = window.scrollY + 140;
    let active = sections[0];
    for (const sec of sections) {
      if (sec.el.offsetTop <= scrollPos) {
        active = sec;
      }
    }
    navLinks.forEach((l) => l.classList.remove('is-active'));
    if (active) active.link.classList.add('is-active');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* 2. Mobile Navigation Drawer */
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggle || !drawer) return;

  const setOpen = (isOpen) => {
    toggle.setAttribute('aria-expanded', String(isOpen));
    drawer.hidden = !isOpen;
  };

  toggle.addEventListener('click', () => {
    const currentlyOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!currentlyOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) setOpen(false);
  });
}

/* 3. Hero Background Slideshow dengan Ken Burns Smooth Crossfade */
function initHeroSlideshow() {
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.slide-dot'));
  if (slides.length <= 1) return;

  let current = 0;
  let timer = null;

  const showSlide = (index) => {
    slides[current].classList.remove('is-active');
    dots[current]?.classList.remove('is-active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('is-active');
    dots[current]?.classList.add('is-active');
  };

  const startAuto = () => {
    stopAuto();
    timer = window.setInterval(() => showSlide(current + 1), 6000);
  };

  const stopAuto = () => {
    if (timer) window.clearInterval(timer);
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.slide);
      if (!Number.isNaN(idx)) {
        showSlide(idx);
        startAuto();
      }
    });
  });

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced) startAuto();
}

/* 4. Staggered Scroll Reveal (Framer Motion Feel via IntersectionObserver) */
function initScrollReveal() {
  const elements = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!elements.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = Number(el.dataset.delay || 0);
        if (delay > 0) {
          el.style.transitionDelay = `${delay}ms`;
        }
        el.classList.add('is-visible');
        observer.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* 5. Gallery Lightbox Modal */
function initGalleryLightbox() {
  const cards = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  const modal = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  if (!cards.length || !modal || !img || !caption) return;

  let activeIndex = 0;

  const render = (index) => {
    activeIndex = (index + cards.length) % cards.length;
    const item = cards[activeIndex];
    img.src = item.dataset.lightboxSrc;
    img.alt = item.dataset.lightboxCaption || '';
    caption.textContent = item.dataset.lightboxCaption || '';
  };

  const open = (index) => {
    render(index);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  cards.forEach((card, index) => {
    card.addEventListener('click', () => open(index));
  });

  modal.querySelectorAll('[data-lightbox-close]').forEach((el) => {
    el.addEventListener('click', close);
  });

  prevBtn?.addEventListener('click', () => render(activeIndex - 1));
  nextBtn?.addEventListener('click', () => render(activeIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') render(activeIndex - 1);
    if (e.key === 'ArrowRight') render(activeIndex + 1);
  });
}

/* 6. Dynamic Copyright Year */
function initFooterYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}
