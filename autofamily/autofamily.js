// ==========================================================================
// MAS Labs & AutoFamily - Pre-Launch Compliance Page Script
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('mobile-open');
      mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Hydrate pre-launch build badge from the isolated AutoFamily manifest only
  const versionBadge = document.getElementById('afVersionBadge');
  if (versionBadge) {
    fetch('/api/autofamily/version.json?t=' + Date.now(), {
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache' }
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !data.ios) return;
        const version = data.ios.latest_version || '1.0.0';
        const build = Math.max(Number(data.ios.latest_build) || 1, 1);
        versionBadge.textContent = `Pre-Launch v${version} (Build ${build})`;
      })
      .catch(() => {});
  }

  const track = document.getElementById('afShowcaseTrack');
  const prevBtn = document.querySelector('[data-af-scroll="prev"]');
  const nextBtn = document.querySelector('[data-af-scroll="next"]');
  const counter = document.getElementById('afShowcaseCounter');
  const triggers = Array.from(document.querySelectorAll('.af-shot-trigger'));
  const lightbox = document.getElementById('afLightbox');

  if (track && triggers.length > 0) {
    const total = triggers.length;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const getStep = () => {
      const card = track.querySelector('.af-shot-card');
      return card ? card.getBoundingClientRect().width + 18 : 290;
    };

    const updateCounter = () => {
      if (!counter) return;
      const idx = Math.min(total, Math.max(1, Math.round(track.scrollLeft / getStep()) + 1));
      counter.textContent = `${idx} / ${total}`;
    };

    track.addEventListener('scroll', updateCounter, { passive: true });
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -getStep(), behavior: reducedMotion ? 'auto' : 'smooth' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: getStep(), behavior: reducedMotion ? 'auto' : 'smooth' });
      });
    }
    updateCounter();

    if (lightbox && typeof lightbox.showModal === 'function') {
      const sourceEl = document.getElementById('afLightboxSource');
      const imgEl = document.getElementById('afLightboxImg');
      const titleEl = document.getElementById('afLightboxTitle');
      const subEl = document.getElementById('afLightboxSub');
      const lbCounter = document.getElementById('afLightboxCounter');
      const lbPrev = lightbox.querySelector('[data-af-lightbox="prev"]');
      const lbNext = lightbox.querySelector('[data-af-lightbox="next"]');
      const lbClose = lightbox.querySelector('[data-af-lightbox="close"]');
      let activeIndex = 0;

      const renderSlide = (index) => {
        activeIndex = (index + total) % total;
        const btn = triggers[activeIndex];
        const base = btn.dataset.shotBase || '';
        const img = btn.querySelector('img');
        if (sourceEl && base) sourceEl.srcset = `/autofamily/assets/screenshots/${base}.webp?v=1`;
        if (imgEl && base) {
          imgEl.src = `/autofamily/assets/screenshots/${base}.png?v=1`;
          imgEl.alt = img ? img.alt : '';
        }
        if (titleEl) titleEl.textContent = btn.dataset.shotTitle || '';
        if (subEl) subEl.textContent = btn.dataset.shotSub || '';
        if (lbCounter) lbCounter.textContent = `${activeIndex + 1} / ${total}`;
      };

      triggers.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          renderSlide(idx);
          lightbox.showModal();
        });
      });

      if (lbPrev) lbPrev.addEventListener('click', () => renderSlide(activeIndex - 1));
      if (lbNext) lbNext.addEventListener('click', () => renderSlide(activeIndex + 1));
      if (lbClose) lbClose.addEventListener('click', () => lightbox.close());

      lightbox.addEventListener('keydown', (event) => {
        if (!lightbox.open) return;
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          renderSlide(activeIndex - 1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          renderSlide(activeIndex + 1);
        }
      });

      if (!('closedBy' in HTMLDialogElement.prototype)) {
        lightbox.addEventListener('click', (event) => {
          if (event.target !== lightbox) return;
          const rect = lightbox.getBoundingClientRect();
          const inside =
            rect.top <= event.clientY &&
            event.clientY <= rect.top + rect.height &&
            rect.left <= event.clientX &&
            event.clientX <= rect.left + rect.width;
          if (!inside) lightbox.close();
        });
      }
    }
  }
});
