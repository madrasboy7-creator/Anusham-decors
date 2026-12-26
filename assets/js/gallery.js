/* ==========================================================================
   Anusham Decors — Accessible Lightbox Gallery Module
   Zero external runtime dependency; supports keyboard navigation,
   touch swipe, focus return, and smooth CSS transitions.
   ========================================================================== */

(function () {
  'use strict';

  function buildLightbox() {
    let el = document.getElementById('ad-lightbox');
    if (el) return el;

    el = document.createElement('div');
    el.id = 'ad-lightbox';
    el.className = 'lightbox';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Image Preview');
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `
      <button type="button" class="lightbox__btn lightbox__close" aria-label="Close image preview">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
          <path d="M18 6L6 18M6 6l12 12"/>
        </svg>
      </button>
      <button type="button" class="lightbox__btn lightbox__prev" aria-label="Previous image">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      <div class="lightbox__stage">
        <img class="lightbox__img" src="" alt="" />
        <p class="lightbox__caption"></p>
      </div>
      <button type="button" class="lightbox__btn lightbox__next" aria-label="Next image">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 18l6-6-6-6"/>
        </svg>
      </button>
    `;
    document.body.appendChild(el);
    return el;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
    if (!triggers.length) return;

    const modal = buildLightbox();
    const imgEl = modal.querySelector('.lightbox__img');
    const captionEl = modal.querySelector('.lightbox__caption');
    const closeBtn = modal.querySelector('.lightbox__close');
    const prevBtn = modal.querySelector('.lightbox__prev');
    const nextBtn = modal.querySelector('.lightbox__next');

    let activeGroup = [];
    let currentIndex = 0;
    let lastFocused = null;
    let touchStartX = 0;

    function render() {
      const item = activeGroup[currentIndex];
      if (!item) return;
      const src = item.getAttribute('data-lightbox-src');
      const alt = item.getAttribute('data-lightbox-caption') || item.querySelector('img')?.alt || 'Anusham Decors project photo';
      imgEl.src = src;
      imgEl.alt = alt;
      captionEl.innerHTML = `${escapeHtml(alt)} <span class="lightbox__counter">${currentIndex + 1} / ${activeGroup.length}</span>`;
      const showNav = activeGroup.length > 1;
      prevBtn.style.display = showNav ? 'grid' : 'none';
      nextBtn.style.display = showNav ? 'grid' : 'none';
    }

    function escapeHtml(str) {
      return String(str).replace(/[&<>"']/g, (m) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[m]));
    }

    function open(trigger) {
      const groupName = trigger.getAttribute('data-lightbox-group') || 'default';
      activeGroup = triggers.filter((t) => (t.getAttribute('data-lightbox-group') || 'default') === groupName);
      currentIndex = Math.max(activeGroup.indexOf(trigger), 0);
      lastFocused = document.activeElement;
      render();
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      closeBtn.focus();
    }

    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    function step(delta) {
      if (!activeGroup.length) return;
      currentIndex = (currentIndex + delta + activeGroup.length) % activeGroup.length;
      render();
    }

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        open(trigger);
      });
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => step(-1));
    nextBtn.addEventListener('click', () => step(1));

    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });

    modal.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    modal.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 48) {
        step(diff < 0 ? 1 : -1);
      }
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    });
  });
})();
