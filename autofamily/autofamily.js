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
    const cards = Array.from(track.querySelectorAll('.af-shot-card'));
    const total = triggers.length;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const getStep = () => {
      const card = cards[0];
      return card ? card.getBoundingClientRect().width + 18 : 290;
    };

    const updateCarouselState = () => {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const sl = track.scrollLeft;
      const viewStart = sl - 2;
      const viewEnd = sl + track.clientWidth + 2;
      let firstVisible = total;
      let lastVisible = 1;
      const trackRect = track.getBoundingClientRect();

      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const cardLeft = rect.left - trackRect.left + sl;
        const cardRight = cardLeft + rect.width;
        const overlap = Math.min(cardRight, viewEnd) - Math.max(cardLeft, viewStart);
        if (overlap >= rect.width * 0.5) {
          if (idx + 1 < firstVisible) firstVisible = idx + 1;
          if (idx + 1 > lastVisible) lastVisible = idx + 1;
        }
      });

      if (firstVisible > lastVisible) {
        firstVisible = Math.min(total, Math.max(1, Math.round(sl / getStep()) + 1));
        lastVisible = firstVisible;
      }
      if (sl <= 2) firstVisible = 1;
      if (sl >= maxScroll - 2) lastVisible = total;

      if (counter) {
        counter.textContent = lastVisible > firstVisible
          ? `${firstVisible}-${lastVisible} / ${total}`
          : `${firstVisible} / ${total}`;
      }
      if (prevBtn) prevBtn.disabled = sl <= 2;
      if (nextBtn) nextBtn.disabled = maxScroll <= 2 || sl >= maxScroll - 2;
    };

    track.addEventListener('scroll', updateCarouselState, { passive: true });
    window.addEventListener('resize', updateCarouselState, { passive: true });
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
    updateCarouselState();

    if (lightbox && typeof lightbox.showModal === 'function') {
      const sourceEl = document.getElementById('afLightboxSource');
      const imgEl = document.getElementById('afLightboxImg');
      const titleEl = document.getElementById('afLightboxTitle');
      const lbCounter = document.getElementById('afLightboxCounter');
      const lbPrev = lightbox.querySelector('[data-af-lightbox="prev"]');
      const lbNext = lightbox.querySelector('[data-af-lightbox="next"]');
      const lbClose = lightbox.querySelector('[data-af-lightbox="close"]');
      let activeIndex = 0;
      let touchStartX = null;
      let touchStartY = null;

      const renderSlide = (index) => {
        activeIndex = (index + total) % total;
        const btn = triggers[activeIndex];
        const base = btn.dataset.shotBase || '';
        const tag = btn.dataset.shotTag || '';
        const img = btn.querySelector('img');
        if (sourceEl && base) sourceEl.srcset = `/autofamily/assets/screenshots/${base}.webp?v=1`;
        if (imgEl && base) {
          imgEl.src = `/autofamily/assets/screenshots/${base}.png?v=1`;
          imgEl.alt = img ? img.alt : '';
        }
        const num = String(activeIndex + 1).padStart(2, '0');
        if (titleEl) titleEl.textContent = tag ? `${num} / ${total} \u00B7 ${tag}` : `${num} / ${total}`;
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

      lightbox.addEventListener('touchstart', (event) => {
        if (event.touches.length !== 1) return;
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
      }, { passive: true });

      lightbox.addEventListener('touchend', (event) => {
        if (touchStartX === null || touchStartY === null || event.changedTouches.length !== 1) return;
        const dx = event.changedTouches[0].clientX - touchStartX;
        const dy = event.changedTouches[0].clientY - touchStartY;
        touchStartX = null;
        touchStartY = null;
        if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          renderSlide(dx < 0 ? activeIndex + 1 : activeIndex - 1);
        }
      }, { passive: true });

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

  // 1-click email copy buttons
  const copyStatus = document.getElementById('afCopyStatus');
  const copyButtons = Array.from(document.querySelectorAll('[data-copy-email]'));
  const copyTimers = new WeakMap();

  const fallbackCopy = (text) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  };

  copyButtons.forEach((btn) => {
    const defaultLabel = btn.textContent.trim() || 'Copy';
    btn.addEventListener('click', async () => {
      const email = btn.dataset.copyEmail || '';
      if (!email) return;
      let copied = false;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch (_) {
          copied = fallbackCopy(email);
        }
      } else {
        copied = fallbackCopy(email);
      }
      if (!copied) return;
      btn.textContent = 'Copied';
      btn.classList.add('is-copied');
      if (copyStatus) copyStatus.textContent = `Copied ${email}`;
      const prior = copyTimers.get(btn);
      if (prior) clearTimeout(prior);
      const timer = setTimeout(() => {
        btn.textContent = defaultLabel;
        btn.classList.remove('is-copied');
      }, 2200);
      copyTimers.set(btn, timer);
    });
  });
});
