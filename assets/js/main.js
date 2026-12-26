/* ==========================================================================
   Anusham Decors — Core Frontend Interactions & Motion Engine
   - Multi-page smooth curtain transitions (bfcache-safe)
   - Transparent-to-solid sticky header & scroll progress indicator
   - Accessible Products dropdown & Mobile drawer
   - GSAP + ScrollTrigger integration with IntersectionObserver fallback
   - Subtle scroll parallax & prefers-reduced-motion compliance
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-ready');

  /* ------------------------------------------------------------------------
     1. Page Enter / Exit Curtain Transitions
     ------------------------------------------------------------------------ */
  function initPageTransitions() {
    const body = document.body;

    // Trigger hero & curtain enter smoothly
    if (!prefersReducedMotion && body.classList.contains('is-entering')) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          body.classList.add('is-entered');
          body.classList.remove('is-entering');
          body.classList.add('hero-ready');
        });
      });
    } else {
      body.classList.remove('is-entering');
      body.classList.add('is-entered', 'hero-ready');
    }

    // Handle browser back / forward cache restore
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) {
        body.classList.remove('is-leaving', 'is-entering');
        body.classList.add('is-entered', 'hero-ready');
      }
    });

    // Intercept internal HTML navigation links for smooth fade/curtain exit
    if (prefersReducedMotion) return;

    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (!link) return;
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

      const rawHref = link.getAttribute('href');
      if (!rawHref) return;
      if (link.hasAttribute('download') || link.getAttribute('target') === '_blank') return;
      if (/^(mailto:|tel:|javascript:|#)/i.test(rawHref)) return;

      let targetUrl;
      try {
        targetUrl = new URL(link.href, window.location.href);
      } catch {
        return;
      }

      if (targetUrl.origin !== window.location.origin) return;
      // Same-page hash scroll
      if (targetUrl.pathname === window.location.pathname && targetUrl.hash) return;
      if (!/\.html?$|\/$/i.test(targetUrl.pathname)) return;
      if (targetUrl.href === window.location.href) return;

      event.preventDefault();
      closeMobileDrawer();
      body.classList.remove('is-entered');
      body.classList.add('is-leaving');

      window.setTimeout(() => {
        window.location.href = targetUrl.href;
      }, 420);
    });
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header State & Scroll Progress Hairline
     ------------------------------------------------------------------------ */
  function initHeader() {
    const header = document.querySelector('.site-header');
    const progress = document.querySelector('.scroll-progress');
    if (!header) return;

    const updateHeader = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      if (scrollY > 40) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }

      if (progress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
        progress.style.transform = `scaleX(${ratio})`;
      }
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    window.addEventListener('resize', updateHeader, { passive: true });
  }

  /* ------------------------------------------------------------------------
     3. Accessible Products Dropdown
     ------------------------------------------------------------------------ */
  function initDropdowns() {
    const dropdownItems = document.querySelectorAll('.nav-item--dropdown');
    dropdownItems.forEach((item) => {
      const trigger = item.querySelector('[aria-expanded]');
      if (!trigger) return;

      const setOpen = (open) => {
        item.classList.toggle('is-open', open);
        trigger.setAttribute('aria-expanded', String(open));
      };

      trigger.addEventListener('click', (e) => {
        if (window.matchMedia('(hover: none)').matches) {
          e.preventDefault();
          setOpen(!item.classList.contains('is-open'));
        }
      });

      item.addEventListener('mouseenter', () => setOpen(true));
      item.addEventListener('mouseleave', () => setOpen(false));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          trigger.focus();
        }
      });

      document.addEventListener('click', (e) => {
        if (!item.contains(e.target)) setOpen(false);
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  let closeMobileDrawer = () => {};

  function initMobileDrawer() {
    const toggle = document.querySelector('.menu-toggle');
    const drawer = document.querySelector('.mobile-drawer');
    const closeBtn = document.querySelector('.mobile-drawer__close');
    if (!toggle || !drawer) return;

    const openDrawer = () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggle.classList.add('is-active');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
      const firstLink = drawer.querySelector('a, button');
      if (firstLink) firstLink.focus();
    };

    closeMobileDrawer = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.classList.remove('is-active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
    };

    toggle.addEventListener('click', () => {
      if (drawer.classList.contains('is-open')) {
        closeMobileDrawer();
      } else {
        openDrawer();
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeMobileDrawer);

    drawer.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        closeMobileDrawer();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeMobileDrawer();
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Animations (GSAP ScrollTrigger + IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initScrollAnimations() {
    const revealEls = document.querySelectorAll('[data-reveal], [data-img-reveal]');

    if (prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    // Apply stagger delays to children inside [data-stagger]
    document.querySelectorAll('[data-stagger]').forEach((container) => {
      const items = container.querySelectorAll('[data-reveal], [data-img-reveal]');
      items.forEach((item, idx) => {
        if (!item.style.getPropertyValue('--reveal-delay')) {
          item.style.setProperty('--reveal-delay', `${Math.min(idx * 65, 420)}ms`);
        }
      });
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
    }

    // Subtle parallax powered by GSAP ScrollTrigger on tablet/desktop only
    const parallaxEls = document.querySelectorAll('[data-parallax]');
    if (!parallaxEls.length || window.innerWidth < 768) return;

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax')) || 12;
        window.gsap.to(el, {
          yPercent: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
          }
        });
      });
    } else {
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const vh = window.innerHeight;
          parallaxEls.forEach((el) => {
            const rect = (el.parentElement || el).getBoundingClientRect();
            const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
            const strength = parseFloat(el.getAttribute('data-parallax')) || 12;
            el.style.transform = `translate3d(0, ${(-progress * strength * 1.6).toFixed(1)}px, 0) scale(1.06)`;
          });
          ticking = false;
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  /* ------------------------------------------------------------------------
     6. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  function initYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll('[data-year]').forEach((el) => {
      el.textContent = year;
    });
  }

  /* ------------------------------------------------------------------------
     7. Active Product / Service Jump Chip Highlight
     ------------------------------------------------------------------------ */
  function initSectionChips() {
    const chips = document.querySelectorAll('.chip-link[href^="#"]');
    if (!chips.length || !('IntersectionObserver' in window)) return;

    const map = new Map();
    chips.forEach((chip) => {
      const target = document.querySelector(chip.getAttribute('href'));
      if (target) map.set(target, chip);
    });

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            chips.forEach((c) => c.classList.remove('is-active'));
            const active = map.get(entry.target);
            if (active) active.classList.add('is-active');
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );

    map.forEach((_, target) => obs.observe(target));
  }

  /* ------------------------------------------------------------------------
     8. Expandable Gallery Toggle (Home)
     ------------------------------------------------------------------------ */
  function initGalleryToggle() {
    const btn = document.querySelector('[data-gallery-toggle]');
    const grid = document.querySelector('#home-gallery-grid');
    if (!btn || !grid) return;

    btn.addEventListener('click', () => {
      const expanded = !grid.classList.contains('gallery-grid--compact');
      grid.classList.toggle('gallery-grid--compact', expanded);
      btn.setAttribute('aria-expanded', String(!expanded));
      btn.innerHTML = expanded
        ? 'View Full Gallery (' + btn.dataset.total + ' Photos)'
        : 'Show Fewer Photos';
      if (!expanded) {
        grid.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initPageTransitions();
    initHeader();
    initDropdowns();
    initMobileDrawer();
    initScrollAnimations();
    initYear();
    initSectionChips();
    initGalleryToggle();
  });
})();
