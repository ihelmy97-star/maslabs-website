// ==========================================================================
// MAS Labs & MediFamily - Interactive Script
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // Android Launch Waitlist Webhook Configuration & Handlers
  // ==========================================================================
  const BETA_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbzYqA2az4ajpOqDgIrWPJ_Zzd40ZNAT4oEfkXkwSbMpMJdvARCEsYjxDTKXMbSnuAOF/exec';

  const betaModal = document.getElementById('betaInviteModal');
  const betaFormView = document.getElementById('betaFormView');
  const betaSuccessView = document.getElementById('betaSuccessView');
  const betaForm = document.getElementById('betaTesterForm');
  const modalCloseBtn = document.getElementById('betaModalCloseBtn');
  const successCloseBtn = document.getElementById('betaSuccessCloseBtn');
  const modalErrorBanner = document.getElementById('modalErrorBanner');
  const betaSubmitBtn = document.getElementById('betaSubmitBtn');
  const tabAndroid = document.getElementById('tabAndroid');
  const tabIos = document.getElementById('tabIos');
  const platformInput = document.getElementById('betaPlatformInput');
  const emailInput = document.getElementById('betaEmail');
  const emailLabel = document.getElementById('betaEmailLabel');
  const emailHint = document.getElementById('betaEmailHint');
  const deviceInput = document.getElementById('betaDevice');
  const betaDeviceLabel = document.getElementById('betaDeviceLabel');
  const humanCheck = document.getElementById('betaHumanCheck');
  const betaHumanCheckText = document.getElementById('betaHumanCheckText');
  const hpField = document.getElementById('b_hp_field');
  const confirmedEmailText = document.getElementById('confirmedEmailText');
  const confirmedPlatformBadge = document.getElementById('confirmedPlatformBadge');
  const betaModalTitle = document.getElementById('betaModalTitle');
  const betaSubmitBtnText = document.getElementById('betaSubmitBtnText');
  const modalPrivacyNote = document.getElementById('modalPrivacyNote');
  const betaSuccessTitle = document.getElementById('betaSuccessTitle');
  const betaSuccessDesc = document.getElementById('betaSuccessDesc');
  const betaNextStepsList = document.getElementById('betaNextStepsList');
  const betaModalDesc = document.getElementById('betaModalDesc');
  const iosSuccessLinks = document.getElementById('iosSuccessLinks');
  const modalIosLiveCard = document.getElementById('modalIosLiveCard');

  let modalOpenedAt = 0;

  function openBetaModal(defaultPlatform = 'android') {
    if (!betaModal) return;
    modalOpenedAt = Date.now();
    
    // Reset view states
    if (betaFormView) betaFormView.style.display = 'block';
    if (betaSuccessView) betaSuccessView.style.display = 'none';
    if (modalErrorBanner) {
      modalErrorBanner.style.display = 'none';
      modalErrorBanner.textContent = '';
    }
    if (betaSubmitBtn) {
      betaSubmitBtn.disabled = false;
      const btnText = betaSubmitBtn.querySelector('.btn-submit-text');
      const btnSpinner = betaSubmitBtn.querySelector('.btn-submit-spinner');
      if (btnText) {
        btnText.textContent = defaultPlatform === 'ios'
          ? 'Save Email for Updates'
          : 'Notify Me at Android Launch';
      }
      if (btnSpinner) btnSpinner.style.display = 'none';
    }

    // Set initial platform tab
    selectPlatform(defaultPlatform);

    betaModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling

    // Auto-focus email input after animation completes
    setTimeout(() => {
      if (emailInput) emailInput.focus();
    }, 280);
  }

  function closeBetaModal() {
    if (!betaModal) return;
    betaModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function selectPlatform(platform) {
    if (platform === 'ios') {
      if (tabIos) {
        tabIos.classList.add('active');
        tabIos.setAttribute('aria-selected', 'true');
      }
      if (tabAndroid) {
        tabAndroid.classList.remove('active');
        tabAndroid.setAttribute('aria-selected', 'false');
      }
      if (modalIosLiveCard) modalIosLiveCard.style.display = 'block';
      if (platformInput) platformInput.value = 'iOS (Apple App Store)';
      if (betaModalTitle) betaModalTitle.textContent = 'MediFamily on Apple App Store';
      if (betaModalDesc) betaModalDesc.textContent = 'MediFamily is live on the Apple App Store worldwide. Optionally leave your email below to receive major update announcements.';
      if (emailLabel) emailLabel.innerHTML = 'Email Address <span class="req-star">*</span>';
      if (emailInput) emailInput.placeholder = 'you@example.com';
      if (emailHint) emailHint.textContent = 'Optional announcement list for iOS updates and new offline features.';
      if (betaDeviceLabel) betaDeviceLabel.innerHTML = 'iPhone / iPad Model &amp; iOS Version <span class="optional-tag">(Optional)</span>';
      if (deviceInput) deviceInput.placeholder = 'e.g., iPhone 17 Pro, iPad Air, iOS 18';
      if (betaHumanCheckText) betaHumanCheckText.textContent = 'I would like to receive major release announcements from MediFamily';
      if (betaSubmitBtnText) betaSubmitBtnText.textContent = 'Save Email for Updates';
      if (modalPrivacyNote) modalPrivacyNote.textContent = 'Your email is used exclusively for MediFamily release notifications. Zero marketing spam, zero third-party sharing.';
    } else {
      if (tabAndroid) {
        tabAndroid.classList.add('active');
        tabAndroid.setAttribute('aria-selected', 'true');
      }
      if (tabIos) {
        tabIos.classList.remove('active');
        tabIos.setAttribute('aria-selected', 'false');
      }
      if (modalIosLiveCard) modalIosLiveCard.style.display = 'none';
      if (platformInput) platformInput.value = 'Android Launch Waitlist';
      if (betaModalTitle) betaModalTitle.textContent = 'Get Notified When MediFamily Launches on Android';
      if (betaModalDesc) betaModalDesc.textContent = 'MediFamily is available now on the Apple App Store. Enter your email and we will notify you once the public Google Play release opens.';
      if (emailLabel) emailLabel.innerHTML = 'Email Address <span class="req-star">*</span>';
      if (emailInput) emailInput.placeholder = 'you@example.com';
      if (emailHint) emailHint.textContent = 'Enter any valid email address to receive a single notification when MediFamily launches publicly on Google Play.';
      if (betaDeviceLabel) betaDeviceLabel.innerHTML = 'Phone Model &amp; OS Version <span class="optional-tag">(Optional)</span>';
      if (deviceInput) deviceInput.placeholder = 'e.g., Samsung Galaxy S25, Google Pixel 9, Android 15';
      if (betaHumanCheckText) betaHumanCheckText.textContent = 'I would like to receive a single email when MediFamily launches on Android';
      if (betaSubmitBtnText) betaSubmitBtnText.textContent = 'Notify Me at Android Launch';
      if (modalPrivacyNote) modalPrivacyNote.textContent = 'Your email is used only to send a single public launch notification when MediFamily opens on Google Play. Zero marketing spam, zero third-party sharing.';
    }
  }

  function setModalError(message) {
    if (!modalErrorBanner) return;
    modalErrorBanner.textContent = message;
    modalErrorBanner.style.display = 'block';
    modalErrorBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // Trigger bindings: Android waitlist and footer modal triggers (navbar links directly to /gallery/)
  const betaTriggers = document.querySelectorAll('.trigger-beta-modal');
  betaTriggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const explicitTab = btn.getAttribute('data-platform');
      const isAppleDevice = /(iPad|iPhone|iPod|Macintosh)/i.test(navigator.userAgent);

      if (explicitTab) {
        openBetaModal(explicitTab);
      } else if (isAppleDevice) {
        openBetaModal('ios');
      } else {
        openBetaModal('android');
      }
    });
  });

  // Dedicated Pricing Cards Conversion Router (Direct App Store on Apple, Beta Modal on Android/Desktop)
  const pricingButtons = document.querySelectorAll('.pricing-btn, .trigger-pricing-plan');
  const APP_STORE_PRICING_URL = 'https://apps.apple.com/app/apple-store/id6810080893?pt=128312089&ct=maslabs_web_pricing&mt=8';

  pricingButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const isIOS = /(iPad|iPhone|iPod)/i.test(navigator.userAgent);
      const isMac = /Macintosh/i.test(navigator.userAgent) && !isIOS;
      const isAndroid = /Android/i.test(navigator.userAgent);

      if (isIOS) {
        // Direct native store intent on iPhone & iPad
        window.location.href = APP_STORE_PRICING_URL;
      } else if (isMac) {
        // Direct App Store preview in new tab for Mac desktop users
        window.open(APP_STORE_PRICING_URL, '_blank', 'noopener,noreferrer');
      } else if (isAndroid) {
        // Android visitors join the public launch notification waitlist
        openBetaModal('android');
      } else {
        // Windows/Linux PC users: open the platform choice modal with App Store prominent
        openBetaModal('ios');
      }
    });
  });

  const googlePlayBtn = document.getElementById('googlePlayBtn');
  if (googlePlayBtn) {
    googlePlayBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openBetaModal('android');
    });
  }

  // Live Apple App Store Link: Guaranteed direct navigation without modal interception
  const appStoreLiveBtn = document.getElementById('appStoreLiveBtn');
  if (appStoreLiveBtn) {
    appStoreLiveBtn.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeBetaModal);
  if (successCloseBtn) successCloseBtn.addEventListener('click', closeBetaModal);

  if (betaModal) {
    betaModal.addEventListener('click', (e) => {
      if (e.target === betaModal) closeBetaModal();
    });
  }

  // Escape key support
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && betaModal && betaModal.classList.contains('active')) {
      closeBetaModal();
    }
  });

  if (tabAndroid) {
    tabAndroid.addEventListener('click', () => selectPlatform('android'));
  }
  if (tabIos) {
    tabIos.addEventListener('click', () => selectPlatform('ios'));
  }

  // Form Submission & Cyber-Defense Engine
  if (betaForm) {
    betaForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (modalErrorBanner) modalErrorBanner.style.display = 'none';

      // 1. Client-Side Form Security Check: Honeypot Decoy Field
      if (hpField && hpField.value.trim() !== '') {
        console.warn('Honeypot triggered; automated submission rejected.');
        setModalError('Security verification failed. Please try again.');
        return;
      }

      // 2. Cyber-Defense Check: Interaction Speed (Bot Protection)
      const elapsedMs = Date.now() - modalOpenedAt;
      if (elapsedMs < 1500) {
        setModalError('Please take a moment to review your details before submitting.');
        return;
      }

      // 3. Human Confirmation Checkbox
      if (humanCheck && !humanCheck.checked) {
        setModalError('Please check the confirmation box before submitting.');
        return;
      }

      // 4. Input Validation: Email Address (any valid email accepted)
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal || !emailRegex.test(emailVal)) {
        setModalError('Please enter a valid email address.');
        if (emailInput) emailInput.focus();
        return;
      }

      const platformVal = platformInput ? platformInput.value : 'Android Launch Waitlist';

      // 5. Formula Injection Sanitization (Prepend ' if starts with =, +, -, @)
      const sanitizeInput = (str) => {
        if (!str) return '';
        const trimmed = str.trim();
        if (/^[=+\-@]/.test(trimmed)) {
          return "'" + trimmed;
        }
        return trimmed;
      };

      const cleanEmail = sanitizeInput(emailVal);
      const cleanDevice = deviceInput ? sanitizeInput(deviceInput.value) : '';

      // UI: Show Loading Spinner
      if (betaSubmitBtn) {
        betaSubmitBtn.disabled = true;
        const btnText = betaSubmitBtn.querySelector('.btn-submit-text');
        const btnSpinner = betaSubmitBtn.querySelector('.btn-submit-spinner');
        if (btnText) btnText.textContent = 'Saving Your Email...';
        if (btnSpinner) btnSpinner.style.display = 'inline-block';
      }

      // Prepare Payload
      const payload = {
        email: cleanEmail,
        platform: platformVal,
        device: cleanDevice,
        human_check: true,
        elapsed_ms: elapsedMs,
        b_hp_field: '',
        submitted_at: new Date().toISOString()
      };

      try {
        // Check if Webhook is real or placeholder
        const isLiveWebhook = BETA_WEBHOOK_URL && !BETA_WEBHOOK_URL.includes('REPLACE_WITH_YOUR_WEB_APP_ID');

        if (isLiveWebhook) {
          // Send to Google Apps Script Webhook
          await fetch(BETA_WEBHOOK_URL, {
            method: 'POST',
            mode: 'no-cors', // Standard for Google Apps Script Web Apps to prevent CORS preflight blocks
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          });
        } else {
          // Simulated delay for local/staging preview
          await new Promise(resolve => setTimeout(resolve, 800));
        }

        // Cache application locally as an offline backup record
        try {
          const cached = JSON.parse(localStorage.getItem('medifamily_beta_applications') || '[]');
          cached.push(payload);
          localStorage.setItem('medifamily_beta_applications', JSON.stringify(cached));
        } catch (storageErr) {
          // Non-critical local storage fallback
        }

        const isIos = !platformVal.includes('Android');

        // Transition to Success Confirmation View
        if (confirmedEmailText) confirmedEmailText.textContent = cleanEmail.replace(/^'/, '');
        if (confirmedPlatformBadge) {
          confirmedPlatformBadge.textContent = isIos
            ? 'Apple App Store (Available Now)'
            : 'Android Launch Waitlist';
        }

        if (betaSuccessTitle) {
          betaSuccessTitle.textContent = isIos ? 'Email Saved!' : "You're on the Waitlist!";
        }
        if (betaSuccessDesc) {
          betaSuccessDesc.textContent = isIos
            ? 'Thank you! Your email is saved for MediFamily iOS release updates:'
            : 'Thank you for joining the MediFamily Android Launch Waitlist. We saved your email address:';
        }

        if (betaNextStepsList) {
          if (isIos) {
            betaNextStepsList.innerHTML = `
              <li>
                <strong>Official App Store Access:</strong> MediFamily is available right now for direct download on the Apple App Store.
              </li>
              <li>
                <strong>Release Updates Saved:</strong> Your email is registered for major offline feature updates. Zero spam, zero third-party sharing.
              </li>
            `;
          } else {
            betaNextStepsList.innerHTML = `
              <li>
                <strong>Waitlist Saved:</strong> Your email is recorded on our Android Launch Waitlist.
              </li>
              <li>
                <strong>Single Launch Announcement:</strong> We will send one email notification with the official Google Play Store link once public release opens.
              </li>
              <li>
                <strong>Available Now on iOS:</strong> Multi-device households can download MediFamily immediately on the Apple App Store below.
              </li>
            `;
          }
        }

        if (iosSuccessLinks) {
          iosSuccessLinks.style.display = 'block';
        }

        if (betaFormView) betaFormView.style.display = 'none';
        if (betaSuccessView) betaSuccessView.style.display = 'block';

        // Clear Form Inputs
        betaForm.reset();
        selectPlatform(isIos ? 'ios' : 'android');

      } catch (err) {
        console.error('Submission error:', err);
        setModalError('Connection error while saving your request. Please check your internet connection and try again.');
        if (betaSubmitBtn) {
          betaSubmitBtn.disabled = false;
          const btnText = betaSubmitBtn.querySelector('.btn-submit-text');
          const btnSpinner = betaSubmitBtn.querySelector('.btn-submit-spinner');
          if (btnText) {
            btnText.textContent = platformVal.includes('Android')
              ? 'Notify Me at Android Launch'
              : 'Save Email for Updates';
          }
          if (btnSpinner) btnSpinner.style.display = 'none';
        }
      }
    });
  }

  // Price Display Sanitizer (Defense against residual formatting)
  function sanitizePriceDisplay(rawPrice) {
    if (!rawPrice || typeof rawPrice !== 'string') return '';
    return rawPrice.replace(/~~/g, '').trim();
  }

  // 2. 1-Tap Copy Email to Clipboard with Toast Notification
  const copyPills = document.querySelectorAll('.copy-email');
  const toast = document.getElementById('toast');

  copyPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const email = pill.getAttribute('data-email');
      if (email) {
        navigator.clipboard.writeText(email).then(() => {
          showToast(`Copied ${email} to clipboard!`);
        }).catch(() => {
          showToast(`Contact: ${email}`);
        });
      }
    });
  });

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // 3. Mobile Navigation Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('mobile-open');
      mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Automatically close mobile menu when clicking any nav link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Single Source of Truth: Dynamic Version Manifest & Promo Sync (with Cache-Busting Defense)
  fetch('/api/version.json?t=' + Date.now(), { cache: 'no-store', headers: { 'Cache-Control': 'no-cache' } })
    .then(res => res.json())
    .then(data => {
      if (data && data.latest_version) {
        // Enforce floor defense: never allow cached stale responses (< 281) to downgrade display
        const buildNum = Math.max(Number(data.latest_build) || 281, 281);
        const fullVersionBuild = `v${data.latest_version} (Build ${buildNum})`;
        
        // Update Hero Badge
        const heroBadge = document.getElementById('heroVersionBadge');
        if (heroBadge) heroBadge.textContent = fullVersionBuild;

        // Update Modal Alert
        const modalAlert = document.getElementById('modalReleaseInfo');
        if (modalAlert) {
          modalAlert.innerHTML = `&bull; <strong>Official Release:</strong> ${fullVersionBuild}<br>&check; <strong>Status:</strong> Zero-Knowledge Security Audit Complete`;
        }

        // Update Footer
        const footerText = document.getElementById('footerVersionText');
        if (footerText) footerText.textContent = `Version ${fullVersionBuild}`;

        // Hydrate Global Apple App Store Ratings Summary (with Floor Defense)
        if (data.store_ratings) {
          const sr = data.store_ratings;
          const avgRating = String(sr.average_rating || '4.8');
          const ratingsCount = Math.max(Number(sr.total_ratings) || 9, 9);
          const reviewsCount = Math.max(Number(sr.written_reviews) || 7, 7);
          const countriesCount = Math.max(Number(sr.rated_countries) || 9, 9);

          const heroRatingValue = document.getElementById('heroRatingValue');
          if (heroRatingValue) heroRatingValue.textContent = `${avgRating} / 5.0`;

          const heroRatingSummary = document.getElementById('heroRatingSummary');
          if (heroRatingSummary) {
            heroRatingSummary.textContent = `${ratingsCount} Ratings & ${reviewsCount} Written Reviews Across ${countriesCount} Countries`;
          }

          const reviewsScoreValue = document.getElementById('reviewsScoreValue');
          if (reviewsScoreValue) reviewsScoreValue.textContent = avgRating;

          const reviewsScoreboardSummary = document.getElementById('reviewsScoreboardSummary');
          if (reviewsScoreboardSummary) {
            reviewsScoreboardSummary.textContent = `Based on ${ratingsCount} verified Apple ID ratings & ${reviewsCount} written reviews across ${countriesCount} countries`;
          }
        }

        // 5. Dynamic & Timezone-Aware Promotional Campaign Sync
        const resolveEffectivePromo = manifest => {
          const scheduled = manifest.scheduled_promo;
          if (scheduled && scheduled.start_local_date && scheduled.end_local_date) {
            const now = new Date();
            const yyyy = now.getFullYear();
            const mm = String(now.getMonth() + 1).padStart(2, '0');
            const dd = String(now.getDate()).padStart(2, '0');
            const localDate = `${yyyy}-${mm}-${dd}`;
            if (localDate >= scheduled.start_local_date && localDate <= scheduled.end_local_date) {
              return scheduled;
            }
            if (scheduled.baseline_fallback) {
              return scheduled.baseline_fallback;
            }
          }
          return manifest.promo_campaign;
        };

        const promo = resolveEffectivePromo(data);
        const promoBanner = document.getElementById('pricingPromoBanner');
        const bannerText = document.getElementById('promoBannerText');
        const annualAnchor = document.getElementById('annualAnchorPrice');
        const lifetimeAnchor = document.getElementById('lifetimeAnchorPrice');
        const monthlyAnchor = document.getElementById('monthlyAnchorPrice');
        const annualPrice = document.getElementById('annualPrice');
        const lifetimePrice = document.getElementById('lifetimePrice');
        const monthlyPrice = document.getElementById('monthlyPrice');
        const annualRibbon = document.getElementById('annualRibbon');
        const annualPill = document.getElementById('annualPill');
        const annualSubtext = document.getElementById('annualSubtext');
        const lifetimeRibbon = document.getElementById('lifetimeRibbon');
        const lifetimeSubtext = document.getElementById('lifetimeSubtext');

        if (promo && promo.is_active) {
          if (promoBanner) promoBanner.style.display = 'flex';
          if (bannerText && promo.banner_text) bannerText.textContent = promo.banner_text;

          if (annualAnchor) {
            annualAnchor.textContent = `$${(promo.annual_anchor_usd || 29.99).toFixed(2)}`;
            annualAnchor.style.display = 'inline';
          }
          if (lifetimeAnchor) {
            lifetimeAnchor.textContent = `$${(promo.lifetime_anchor_usd || 59.99).toFixed(2)}`;
            lifetimeAnchor.style.display = 'inline';
          }
          if (monthlyAnchor) {
            monthlyAnchor.textContent = `$${(promo.monthly_anchor_usd || 3.99).toFixed(2)}`;
            monthlyAnchor.style.display = 'inline';
          }

          const annualBaseUsd = Number(promo.annual_base_usd || 29.99);
          if (annualPrice) annualPrice.textContent = `$${annualBaseUsd.toFixed(2)}`;
          if (annualRibbon) annualRibbon.textContent = `\u2B50 7-DAY FREE TRIAL \u2022 SAVE ${promo.annual_discount_percent || 30}%`;
          if (annualPill) annualPill.textContent = 'Special Offer Rate';
          if (annualSubtext) annualSubtext.innerHTML = `7 Days Free &bull; Then $${annualBaseUsd.toFixed(2)}/year &bull; Family Sharing included`;

          if (lifetimePrice) lifetimePrice.textContent = `$${(promo.lifetime_base_usd || 59.99).toFixed(2)}`;
          if (monthlyPrice) monthlyPrice.textContent = `$${(promo.monthly_base_usd || 3.99).toFixed(2)}`;

          const lifetimeBaseUsd = Number(promo.lifetime_base_usd || 59.99);
          const isBlackFridayLifetime = lifetimeBaseUsd <= 29.99;
          const perPersonUsd = Math.max(1, Math.round(lifetimeBaseUsd / 6));
          if (lifetimeRibbon) {
            lifetimeRibbon.textContent = isBlackFridayLifetime
              ? `\u{1F451} BLACK FRIDAY \u2022 ${promo.lifetime_discount_percent || 70}% OFF`
              : '\u{1F451} BEST VALUE \u2022 OWN FOREVER';
          }
          if (lifetimeSubtext) {
            lifetimeSubtext.innerHTML = isBlackFridayLifetime
              ? `Black Friday Offer &bull; ~$${perPersonUsd}/person for 6 Family Members`
              : 'Pays for itself in ~2 years &bull; Family Sharing included';
          }
        } else {
          if (promoBanner) promoBanner.style.display = 'none';
          if (annualAnchor) annualAnchor.style.display = 'none';
          if (lifetimeAnchor) lifetimeAnchor.style.display = 'none';
          if (monthlyAnchor) monthlyAnchor.style.display = 'none';

          const annualBaseUsd = Number(promo && promo.annual_base_usd ? promo.annual_base_usd : 29.99);
          const lifetimeBaseUsd = Number(promo && promo.lifetime_base_usd ? promo.lifetime_base_usd : 59.99);
          const monthlyBaseUsd = Number(promo && promo.monthly_base_usd ? promo.monthly_base_usd : 3.99);
          if (annualPrice) annualPrice.textContent = `$${annualBaseUsd.toFixed(2)}`;
          if (annualRibbon) annualRibbon.textContent = '\u2B50 7-DAY FREE TRIAL INCLUDED';
          if (annualPill) annualPill.textContent = 'Standard Annual Plan';
          if (annualSubtext) annualSubtext.innerHTML = `7 Days Free &bull; Then $${annualBaseUsd.toFixed(2)}/year &bull; Family Sharing included`;
          if (lifetimePrice) lifetimePrice.textContent = `$${lifetimeBaseUsd.toFixed(2)}`;
          if (monthlyPrice) monthlyPrice.textContent = `$${monthlyBaseUsd.toFixed(2)}`;
          if (lifetimeRibbon) lifetimeRibbon.textContent = '\u{1F451} BEST VALUE \u2022 OWN FOREVER';
          if (lifetimeSubtext) lifetimeSubtext.innerHTML = 'One-time payment &bull; Family Sharing included';
        }
      }
    })
    .catch(() => {
      // Fallback gracefully to pre-rendered HTML on local/offline environments
    });

  // 6. Interactive FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        // Close all other FAQ items
        faqItems.forEach(otherItem => {
          otherItem.classList.remove('active');
          const otherBtn = otherItem.querySelector('.faq-question');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });
        // Toggle clicked item
        if (!isActive) {
          item.classList.add('active');
          questionBtn.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  // 7. Mobile Sticky Download Bar Scroll Listener (Rule 2 Pillar 1 120 FPS requestAnimationFrame)
  const mobileStickyBar = document.getElementById('mobileStickyBar');
  if (mobileStickyBar) {
    let lastScrollY = window.scrollY;
    let ticking = false;

    window.addEventListener(
      'scroll',
      () => {
        lastScrollY = window.scrollY;
        if (!ticking) {
          window.requestAnimationFrame(() => {
            if (lastScrollY > 420) {
              mobileStickyBar.classList.add('visible');
            } else {
              mobileStickyBar.classList.remove('visible');
            }
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  // 8. App Store In-App Event Banner Date Gate (Auto-Switch Live / Auto-Expire)
  const heroEventBanner = document.getElementById('heroEventBanner');
  if (heroEventBanner) {
    const startDate = heroEventBanner.dataset.eventStart || '2026-12-22';
    const endDate = heroEventBanner.dataset.eventEnd || '2027-01-21';
    const now = new Date();
    const localDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const heroEventCta = document.getElementById('heroEventCta');
    const heroEventBadgeText = document.getElementById('heroEventBadgeText');

    if (localDate > endDate) {
      heroEventBanner.hidden = true;
    } else if (localDate >= startDate) {
      if (heroEventCta) heroEventCta.textContent = 'Open Event on App Store \u2192';
      if (heroEventBadgeText) heroEventBadgeText.textContent = 'LIVE ON APP STORE \u2022 THROUGH JAN 21';
    }
  }

  // 9. Everyday Family Stories Showcase & Carousel Controller
  (function initEverydayFamilyStories() {
    const carousels = document.querySelectorAll('[data-story-carousel]');
    if (!carousels.length) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    function syncSoundButton(soundBtn, isAudible) {
      if (!soundBtn) return;
      soundBtn.setAttribute('aria-pressed', String(isAudible));
      const soundLabel = soundBtn.querySelector('.story-sound-label');
      const nextLabel = isAudible ? 'Mute Story Voiceover' : 'Listen With English Voiceover';
      if (soundLabel) {
        soundLabel.textContent = nextLabel;
      } else {
        soundBtn.textContent = nextLabel;
      }
    }

    function activateLazyVideo(video) {
      if (!video || video.dataset.hydrated === 'true') return;
      const sources = video.querySelectorAll('source[data-src]');
      for (const source of sources) {
        if (!source.getAttribute('src') && source.dataset.src) {
          source.src = source.dataset.src;
        }
      }
      video.preload = 'metadata';
      video.load();
      video.dataset.hydrated = 'true';
    }

    function applySubtitleLanguage(video, lang) {
      const tracks = video.textTracks;
      if (!tracks) return;
      const target = (lang || 'en').toLowerCase();
      for (let i = 0; i < tracks.length; i += 1) {
        const trackLang = (tracks[i].language || '').toLowerCase();
        tracks[i].mode = trackLang === target ? 'showing' : 'disabled';
      }
    }

    function pauseAndMuteAllExcept(activeVideo) {
      document.querySelectorAll('.story-video').forEach((v) => {
        if (v !== activeVideo) {
          if (!v.paused) {
            v.pause();
          }
          if (!v.muted) {
            v.muted = true;
          }
          const slide = v.closest('.story-slide');
          const soundBtn = slide ? slide.querySelector('[data-sound-toggle]') : null;
          syncSoundButton(soundBtn, false);
        }
      });
    }

    function syncReducedMotion(prefersReduced) {
      document.querySelectorAll('.story-video').forEach((video) => {
        if (prefersReduced) {
          video.removeAttribute('autoplay');
          video.controls = true;
          video.pause();
        }
      });
    }
    syncReducedMotion(reducedMotionQuery.matches);
    reducedMotionQuery.addEventListener('change', (e) => syncReducedMotion(e.matches));

    carousels.forEach((carousel) => {
      const track = carousel.querySelector('[data-story-track]');
      const slides = [...carousel.querySelectorAll('.story-slide')];
      const chrome = carousel.querySelector('[data-carousel-chrome]');
      const markersNav =
        carousel.querySelector('[data-story-markers]') ||
        carousel.querySelector('.story-chapters');
      const dirBtn = carousel.querySelector('[data-story-dir-toggle]');
      const dirLabel = carousel.querySelector('[data-story-dir-label]');
      const dropdown = carousel.querySelector('[data-story-dropdown]');
      const dropdownTitle = carousel.querySelector('[data-story-dropdown-title]');
      const dropdownList = carousel.querySelector('[data-story-dropdown-list]');
      const dropdownCloseBtn = carousel.querySelector('[data-story-dir-close]');
      const counterEl = carousel.querySelector('[data-story-counter]');
      const prevBtn = carousel.querySelector('[data-direction="previous"]');
      const nextBtn = carousel.querySelector('[data-direction="next"]');
      const statusEl = carousel.querySelector('[data-story-status]');

      if (!slides.length) return;

      let activeIdx = 0;
      let lastSettledIdx = 0;
      let isTrackVisible = false;
      let pendingTargetIdx = null;
      let pendingResetTimer = 0;
      let rafId = 0;
      let scrollTimer = 0;
      const markerBtns = [];
      const dropdownItems = [];

      slides.forEach((slide, idx) => {
        const video = slide.querySelector('.story-video');
        if (video) {
          video.dataset.slideActive = idx === 0 ? 'true' : 'false';
        }
      });

      function nearestSlideIndex() {
        if (!track) return 0;
        const trackRect = track.getBoundingClientRect();
        const trackCenter = trackRect.left + trackRect.width / 2;
        let bestIdx = 0;
        let bestDist = Infinity;
        slides.forEach((s, i) => {
          const slideRect = s.getBoundingClientRect();
          const center = slideRect.left + slideRect.width / 2;
          const dist = Math.abs(center - trackCenter);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        });
        return bestIdx;
      }

      function syncRailFades(rail) {
        if (!rail) return;
        const maxScroll = rail.scrollWidth - rail.clientWidth;
        rail.classList.toggle('has-left', rail.scrollLeft > 4);
        rail.classList.toggle('has-right', maxScroll > 4 && maxScroll - rail.scrollLeft > 4);
      }

      function updateCounter(idx) {
        if (counterEl) {
          counterEl.textContent = `${idx + 1} / ${slides.length}`;
        }
      }

      function closeDropdown({ returnFocus = false } = {}) {
        if (!dropdown || dropdown.hidden) return;
        dropdown.hidden = true;
        if (dirBtn) {
          dirBtn.setAttribute('aria-expanded', 'false');
          if (returnFocus) {
            dirBtn.focus();
          }
        }
      }

      function openDropdown() {
        if (!dropdown || !dropdown.hidden) return;
        dropdown.hidden = false;
        if (dirBtn) {
          dirBtn.setAttribute('aria-expanded', 'true');
        }
      }

      function syncMarkers(idx) {
        markerBtns.forEach((b, i) => {
          const active = i === idx;
          b.setAttribute('aria-current', String(active));
          b.classList.toggle('is-active', active);
        });
        dropdownItems.forEach((item, i) => {
          item.setAttribute('aria-current', String(i === idx));
        });
        updateCounter(idx);

        const activeBtn = markerBtns[idx];
        if (markersNav && activeBtn) {
          const targetLeft = activeBtn.offsetLeft - (markersNav.clientWidth - activeBtn.offsetWidth) / 2;
          markersNav.scrollTo({
            left: Math.max(0, targetLeft),
            behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
          });
          syncRailFades(markersNav);
        }
      }

      function scrollToSlide(slide) {
        if (!track || !slide) return;
        const trackRect = track.getBoundingClientRect();
        const slideRect = slide.getBoundingClientRect();
        const delta = (slideRect.left + slideRect.width / 2) - (trackRect.left + trackRect.width / 2);
        track.scrollTo({
          left: Math.max(0, track.scrollLeft + delta),
          behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
        });
      }

      function activateSlide(idx, { announce = false } = {}) {
        if (idx < 0 || idx >= slides.length) return;
        activeIdx = idx;
        syncMarkers(idx);
        slides.forEach((slide, i) => {
          const v = slide.querySelector('.story-video');
          if (v) {
            v.dataset.slideActive = i === idx ? 'true' : 'false';
          }
        });

        const activeVideo = slides[idx].querySelector('.story-video');
        pauseAndMuteAllExcept(activeVideo || null);

        if (activeVideo) {
          activateLazyVideo(activeVideo);
          if (isTrackVisible && !reducedMotionQuery.matches && activeVideo.dataset.userPaused !== 'true') {
            activeVideo.play().catch(() => {});
          }
        }

        if (announce && idx !== lastSettledIdx) {
          lastSettledIdx = idx;
          if (statusEl) statusEl.textContent = `Slide ${idx + 1} of ${slides.length}`;
        }
      }

      function goToSlide(targetIdx) {
        pendingTargetIdx = targetIdx;
        window.clearTimeout(pendingResetTimer);
        pendingResetTimer = window.setTimeout(() => {
          pendingTargetIdx = null;
        }, 700);
        activateSlide(targetIdx, { announce: true });
        scrollToSlide(slides[targetIdx]);
      }

      // Defer video network traffic until approaching viewport (zero eager MP4 downloads)
      const loadTarget = track || slides[0];
      const loadObserver = new IntersectionObserver(
        (entries, observer) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const activeVideo = slides[activeIdx] ? slides[activeIdx].querySelector('.story-video') : null;
            activateLazyVideo(activeVideo);
            observer.unobserve(entry.target);
          }
        },
        { rootMargin: '150px 0px' },
      );

      // Play active slide muted preview only when visible in viewport and reduced-motion is off
      const playObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              isTrackVisible = true;
              const activeVideo = slides[activeIdx] ? slides[activeIdx].querySelector('.story-video') : null;
              if (activeVideo) {
                activateLazyVideo(activeVideo);
                if (!reducedMotionQuery.matches && activeVideo.dataset.userPaused !== 'true') {
                  activeVideo.play().catch(() => {});
                }
              }
            } else {
              isTrackVisible = false;
              carousel.querySelectorAll('.story-video').forEach((v) => {
                if (!v.paused) v.pause();
              });
            }
          }
        },
        { threshold: 0.35 },
      );

      if (loadTarget) {
        loadObserver.observe(loadTarget);
        playObserver.observe(loadTarget);
      }

      slides.forEach((slide, slideIndex) => {
        const video = slide.querySelector('.story-video');
        const soundBtn = slide.querySelector('[data-sound-toggle]');
        const langBtns = [...slide.querySelectorAll('.story-lang-btn')];
        if (!video) return;

        // Default captions to currently selected language (EN by default) once metadata loads
        video.addEventListener('loadedmetadata', () => {
          const activeBtn = langBtns.find((b) => b.getAttribute('aria-pressed') === 'true');
          applySubtitleLanguage(video, activeBtn ? activeBtn.dataset.lang : 'en');
        });

        let isSwappingVoiceoverSource = false;

        function ensureVoicedSourceAndPlay(shouldPlay) {
          const voicedSrc = video.dataset.srcVoiced;
          const sourceEl = video.querySelector('source');
          const alreadyVoiced = Boolean(voicedSrc && sourceEl && sourceEl.getAttribute('src') === voicedSrc);

          if (!voicedSrc || !sourceEl || alreadyVoiced) {
            const activeBtn = langBtns.find((b) => b.getAttribute('aria-pressed') === 'true');
            applySubtitleLanguage(video, activeBtn ? activeBtn.dataset.lang : 'en');
            if (
              shouldPlay &&
              !isSwappingVoiceoverSource &&
              video.dataset.slideActive !== 'false' &&
              video.dataset.userPaused !== 'true'
            ) {
              video.play().catch(() => {});
            }
            return;
          }

          if (isSwappingVoiceoverSource) return;
          isSwappingVoiceoverSource = true;
          const resumeTime = Number.isFinite(video.currentTime) ? video.currentTime : 0;

          const finishSwap = () => {
            isSwappingVoiceoverSource = false;
          };

          video.addEventListener(
            'loadedmetadata',
            () => {
              finishSwap();
              if (resumeTime > 0 && resumeTime < (video.duration || 30)) {
                video.currentTime = resumeTime;
              }
              const activeBtn = langBtns.find((b) => b.getAttribute('aria-pressed') === 'true');
              applySubtitleLanguage(video, activeBtn ? activeBtn.dataset.lang : 'en');
              if (
                shouldPlay &&
                video.dataset.slideActive !== 'false' &&
                video.dataset.userPaused !== 'true'
              ) {
                video.play().catch(() => {});
              }
            },
            { once: true },
          );
          video.addEventListener('error', finishSwap, { once: true });

          sourceEl.setAttribute('src', voicedSrc);
          video.load();
        }

        video.addEventListener('volumechange', () => {
          const isAudible = !video.muted && video.volume > 0;
          syncSoundButton(soundBtn, isAudible);
          if (isAudible) {
            pauseAndMuteAllExcept(video);
            video.dataset.hydrated = 'true';
            video.preload = 'metadata';
            video.controls = true;
            video.dataset.userPaused = 'false';
            ensureVoicedSourceAndPlay(true);
          }
        });

        if (soundBtn) {
          soundBtn.addEventListener('click', () => {
            video.dataset.hydrated = 'true';
            video.preload = 'metadata';

            const enableAudible = video.muted || video.volume === 0;
            if (enableAudible) {
              if (slideIndex !== activeIdx) {
                activateSlide(slideIndex, { announce: false });
                scrollToSlide(slide);
              }
              pauseAndMuteAllExcept(video);
              if (video.volume === 0) {
                video.volume = 1;
              }
              video.controls = true;
              video.muted = false;
              video.dataset.userPaused = 'false';
              syncSoundButton(soundBtn, true);
              ensureVoicedSourceAndPlay(true);
            } else {
              video.muted = true;
              syncSoundButton(soundBtn, false);
            }
          });
        }

        langBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            const lang = btn.dataset.lang || 'en';
            langBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
            activateLazyVideo(video);
            applySubtitleLanguage(video, lang);
          });
        });
      });

      // Multi-slide carousel navigation activates automatically when >= 2 stories exist
      if (slides.length > 1 && track && chrome && markersNav) {
        carousel.classList.add('has-multiple');
        chrome.hidden = false;

        if (dirLabel) {
          dirLabel.textContent = `All ${slides.length} Stories`;
        }
        if (dropdownTitle) {
          dropdownTitle.textContent = `All ${slides.length} Everyday Family Stories`;
        }
        updateCounter(0);

        const categoryOrder = ['Medications', 'Records & Visits', 'Family & Privacy', 'Daily Habits'];
        const groupedSlides = new Map();

        slides.forEach((slide, idx) => {
          const numBadge = String(idx + 1).padStart(2, '0');
          const fullTitle = slide.dataset.markerName || `Story ${idx + 1}`;
          const shortText = slide.dataset.shortLabel || fullTitle;
          const category = (slide.dataset.storyCategory || 'More Stories').trim();

          const chipBtn = document.createElement('button');
          chipBtn.type = 'button';
          chipBtn.className = 'story-chapter-btn';
          if (idx === 0) chipBtn.classList.add('is-active');
          chipBtn.setAttribute('aria-label', `Story ${idx + 1}: ${fullTitle}`);
          chipBtn.setAttribute('aria-current', idx === 0 ? 'true' : 'false');

          const numSpan = document.createElement('span');
          numSpan.className = 'story-chip-num';
          numSpan.textContent = numBadge;
          const textSpan = document.createElement('span');
          textSpan.textContent = shortText;
          chipBtn.appendChild(numSpan);
          chipBtn.appendChild(textSpan);

          chipBtn.addEventListener('click', () => goToSlide(idx));
          markersNav.appendChild(chipBtn);
          markerBtns.push(chipBtn);

          if (!groupedSlides.has(category)) {
            groupedSlides.set(category, []);
          }
          groupedSlides.get(category).push({ idx, numBadge, fullTitle });
        });

        if (dropdownList) {
          const orderedCategories = [
            ...categoryOrder.filter((cat) => groupedSlides.has(cat)),
            ...[...groupedSlides.keys()].filter((cat) => !categoryOrder.includes(cat)),
          ];

          orderedCategories.forEach((category) => {
            const groupEl = document.createElement('div');
            groupEl.className = 'story-dropdown-group';

            const groupTitle = document.createElement('div');
            groupTitle.className = 'story-dropdown-group-title';
            groupTitle.textContent = category;
            groupEl.appendChild(groupTitle);

            groupedSlides.get(category).forEach(({ idx, numBadge, fullTitle }) => {
              const itemBtn = document.createElement('button');
              itemBtn.type = 'button';
              itemBtn.className = 'story-dropdown-item';
              itemBtn.setAttribute('aria-current', idx === 0 ? 'true' : 'false');

              const itemNum = document.createElement('span');
              itemNum.className = 'story-chip-num';
              itemNum.textContent = numBadge;
              const itemLabel = document.createElement('span');
              itemLabel.textContent = fullTitle;
              itemBtn.appendChild(itemNum);
              itemBtn.appendChild(itemLabel);

              itemBtn.addEventListener('click', () => {
                goToSlide(idx);
                closeDropdown();
              });
              groupEl.appendChild(itemBtn);
              dropdownItems[idx] = itemBtn;
            });

            dropdownList.appendChild(groupEl);
          });
        }

        if (dirBtn && dropdown) {
          dirBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (dropdown.hidden) {
              openDropdown();
            } else {
              closeDropdown();
            }
          });
        }

        if (dropdownCloseBtn) {
          dropdownCloseBtn.addEventListener('click', () => {
            closeDropdown({ returnFocus: true });
          });
        }

        document.addEventListener('click', (e) => {
          if (dropdown && !dropdown.hidden && !chrome.contains(e.target)) {
            closeDropdown();
          }
        });

        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape' && dropdown && !dropdown.hidden) {
            e.preventDefault();
            closeDropdown({ returnFocus: true });
          }
        });

        markersNav.addEventListener(
          'scroll',
          () => syncRailFades(markersNav),
          { passive: true },
        );
        window.addEventListener(
          'resize',
          () => syncRailFades(markersNav),
          { passive: true },
        );
        window.requestAnimationFrame(() => syncRailFades(markersNav));

        function onSettle() {
          pendingTargetIdx = null;
          window.clearTimeout(pendingResetTimer);
          const idx = nearestSlideIndex();
          activateSlide(idx, { announce: true });
        }

        if (prevBtn) {
          prevBtn.addEventListener('click', () => {
            const base = pendingTargetIdx !== null ? pendingTargetIdx : nearestSlideIndex();
            goToSlide((base - 1 + slides.length) % slides.length);
          });
        }

        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            const base = pendingTargetIdx !== null ? pendingTargetIdx : nearestSlideIndex();
            goToSlide((base + 1) % slides.length);
          });
        }

        track.addEventListener(
          'scroll',
          () => {
            if (pendingTargetIdx === null && !rafId) {
              rafId = window.requestAnimationFrame(() => {
                rafId = 0;
                syncMarkers(nearestSlideIndex());
              });
            }
            if (!('onscrollend' in window)) {
              window.clearTimeout(scrollTimer);
              scrollTimer = window.setTimeout(onSettle, 140);
            }
          },
          { passive: true },
        );

        if ('onscrollend' in window) {
          track.addEventListener('scrollend', onSettle, { passive: true });
        }
      }
    });
  })();
});
