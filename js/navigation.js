/**
 * navigation.js
 * Mengatur perilaku sticky navbar, drawer navigasi mobile, smooth anchor scroll, dan tombol kembali ke atas.
 */

export function initNavigation() {
  const header = document.querySelector('#site-header');
  const menuToggle = document.querySelector('#mobile-menu-toggle');
  const mobileDrawer = document.querySelector('#mobile-drawer');
  const scrollTopBtn = document.querySelector('#scroll-top-btn');

  // Atur mode navbar (transparan di atas hero beranda, solid ivory setelah scroll)
  if (header) {
    const hasHeroOverlay = header.dataset.transparentHero === 'true';

    const updateHeaderState = () => {
      const scrolled = window.scrollY > 40;
      if (hasHeroOverlay) {
        header.classList.toggle('is-transparent', !scrolled);
        header.classList.toggle('is-scrolled', scrolled);
      } else {
        header.classList.add('is-solid');
        header.classList.toggle('is-scrolled', scrolled);
      }
    };

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
  }

  // Smooth scroll tautan anchor internal via JS (menghindari konflik CSS scroll-behavior dengan GSAP ScrollTrigger)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const headerOffset = header ? header.offsetHeight + 16 : 80;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReduced ? 'auto' : 'smooth'
      });
    });
  });

  // Toggle mobile navigation drawer dengan aksesibilitas penuh
  if (menuToggle && mobileDrawer) {
    const closeMenu = () => {
      if (mobileDrawer.hidden) return;
      mobileDrawer.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Buka menu navigasi');
      menuToggle.classList.remove('is-open');
      document.body.classList.remove('overflow-hidden');
    };

    const openMenu = () => {
      mobileDrawer.hidden = false;
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'Tutup menu navigasi');
      menuToggle.classList.add('is-open');
      document.body.classList.add('overflow-hidden');
    };

    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (!mobileDrawer.hidden && header && !header.contains(event.target)) {
        closeMenu();
      }
    });

    const desktopBreakpoint = window.matchMedia('(min-width: 1024px)');
    if (typeof desktopBreakpoint.addEventListener === 'function') {
      desktopBreakpoint.addEventListener('change', (event) => {
        if (event.matches) closeMenu();
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // Tombol Kembali ke Atas
  if (scrollTopBtn) {
    const toggleScrollTop = () => {
      const shouldShow = window.scrollY > 420;
      scrollTopBtn.classList.toggle('is-hidden', !shouldShow);
    };

    toggleScrollTop();
    window.addEventListener('scroll', toggleScrollTop, { passive: true });

    scrollTopBtn.addEventListener('click', () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? 'auto' : 'smooth'
      });
    });
  }
}
