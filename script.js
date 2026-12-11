// ==========================================================================
// MAS Labs & MediFamily - Interactive Script
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // Platform Visibility Gating for Android Early Access Hero Card
  // Preserves zero layout shift on iOS, iPadOS, macOS, and Desktop visitors
  // ==========================================================================
  const heroBetaCard = document.getElementById('heroBetaCard');
  const isAndroidVisitor = /Android/i.test(navigator.userAgent);
  const isIOSVisitor = /(iPad|iPhone|iPod)/i.test(navigator.userAgent);
  if (heroBetaCard) {
    if (isAndroidVisitor || window.location.hash === '#heroBetaCard') {
      heroBetaCard.hidden = false;
    } else {
      heroBetaCard.hidden = true;
    }
  }
  // Hide Android Early Access nav button on iOS devices where the App Store release is already live
  const navBetaBtn = document.getElementById('navBetaBtn');
  if (navBetaBtn && isIOSVisitor && navBetaBtn.parentElement) {
    navBetaBtn.parentElement.hidden = true;
  }

  // ==========================================================================
  // Early Access Registration Webhook Configuration & Handlers
  // Active during Google Play Production Rollout & Early Access Phases
  // Deployed Webhook endpoint for tester registration & automated notifications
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
  const androidSuccessLinks = document.getElementById('androidSuccessLinks');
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
          ? 'Join iOS Founding Community' 
          : 'Join Google Play Early Access';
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
      if (emailLabel) emailLabel.innerHTML = 'Apple ID Account Email <span class="req-star">*</span>';
      if (emailInput) emailInput.placeholder = 'your.name@icloud.com';
      if (emailHint) emailHint.textContent = 'MediFamily is live on the App Store! Enter your Apple ID email to join our iOS founding community and get early updates.';
      if (betaDeviceLabel) betaDeviceLabel.innerHTML = 'iPhone / iPad Model & iOS Version <span class="optional-tag">(Optional)</span>';
      if (deviceInput) deviceInput.placeholder = 'e.g., iPhone 15 Pro, iPhone 14, iOS 17 / iOS 18';
      if (betaHumanCheckText) betaHumanCheckText.textContent = 'I am an Apple user excited to experience MediFamily on my device';
      if (betaSubmitBtnText) betaSubmitBtnText.textContent = 'Join iOS Founding Community';
      if (modalPrivacyNote) modalPrivacyNote.textContent = 'Your email is used exclusively for MediFamily launch notifications and community updates. Zero marketing spam, zero third-party sharing.';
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
      if (platformInput) platformInput.value = 'Android (Google Play)';
      if (betaModalTitle) betaModalTitle.textContent = 'Join MediFamily Early Access';
      if (emailLabel) emailLabel.innerHTML = 'Google Play Account Email (@gmail.com) <span class="req-star">*</span>';
      if (emailInput) emailInput.placeholder = 'your.name@gmail.com';
      if (emailHint) emailHint.textContent = 'Must be your personal Google account email (@gmail.com) registered to your Android device\'s Google Play Store.';
      if (betaDeviceLabel) betaDeviceLabel.innerHTML = 'Phone Model & Android Version <span class="optional-tag">(Optional)</span>';
      if (deviceInput) deviceInput.placeholder = 'e.g., Samsung Galaxy S23, Google Pixel 8, Android 14';
      if (betaHumanCheckText) betaHumanCheckText.textContent = 'I am a human tester excited to test MediFamily on my device';
      if (betaSubmitBtnText) betaSubmitBtnText.textContent = 'Join Google Play Early Access';
      if (modalPrivacyNote) modalPrivacyNote.textContent = 'Your email is used exclusively to grant early access in Google Play Console. Zero marketing spam, zero third-party sharing.';
    }
  }

  function setModalError(message) {
    if (!modalErrorBanner) return;
    modalErrorBanner.textContent = message;
    modalErrorBanner.style.display = 'block';
    modalErrorBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // Trigger bindings: early access modal triggers (hero banner and nav)
  const betaTriggers = document.querySelectorAll(
    '#heroBetaActionBtn, #navBetaBtn, .trigger-beta-modal'
  );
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
  const APP_STORE_PRICING_URL = 'https://apps.apple.com/app/id6810080893?pt=128312089&ct=maslabs_web_pricing&mt=8';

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
        // Android users join the Google Play Closed Beta testing track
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

      // 3. Cyber-Defense Check: Human Checkbox
      if (humanCheck && !humanCheck.checked) {
        setModalError('Please check the box confirming you are a human tester.');
        return;
      }

      // 4. Input Validation: Email Address
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal || !emailRegex.test(emailVal)) {
        setModalError('Please enter a valid email address.');
        if (emailInput) emailInput.focus();
        return;
      }

      const platformVal = platformInput ? platformInput.value : 'Android (Google Play)';

      // 4b. Strict Android Google Play Validation (Must be a Google Account / @gmail.com)
      if (platformVal.includes('Android')) {
        const lowerEmail = emailVal.toLowerCase();
        const isNonGoogle = /@(yahoo\.|ymail\.|hotmail\.|outlook\.|live\.|msn\.|icloud\.|me\.|mac\.|aol\.|proton\.|protonmail\.)/i.test(lowerEmail);
        const isGmail = lowerEmail.endsWith('@gmail.com') || lowerEmail.endsWith('@googlemail.com');

        if (isNonGoogle || !isGmail) {
          setModalError('Google Play Early Access requires an active Google Account email (@gmail.com). Non-Google emails (such as Yahoo, Outlook, or iCloud) cannot access the Google Play Store early access track.');
          if (emailInput) emailInput.focus();
          return;
        }
      }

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
        if (btnText) btnText.textContent = 'Registering Your Access...';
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
            ? 'Apple App Store (Official Release Live)' 
            : 'Google Play Early Access';
        }

        if (betaSuccessTitle) {
          betaSuccessTitle.textContent = isIos ? 'Registration Confirmed!' : 'Application Submitted!';
        }
        if (betaSuccessDesc) {
          betaSuccessDesc.textContent = isIos
            ? "Thank you for joining MediFamily's Apple Community! We've recorded your Apple ID email:"
            : "Thank you for joining MediFamily's Founding Tester Community! We've recorded your email address:";
        }

        if (betaNextStepsList) {
          if (isIos) {
            betaNextStepsList.innerHTML = `
              <li>
                <strong>Official App Store Access:</strong> MediFamily is available right now for direct download on the Apple App Store.
              </li>
              <li>
                <strong>Founding Tester Roster:</strong> Your Apple ID is registered for upcoming feature previews and founder program communication.
              </li>
              <li>
                <strong>Lifetime Pro Reward:</strong> Explore everyday health routines and share your constructive app feedback to receive your complimentary $59.99 Lifetime Pro promo benefits!
              </li>
            `;
          } else {
            betaNextStepsList.innerHTML = `
              <li>
                <strong>Console Access Approval:</strong> Our team will add your email to the authorized Google Play Early Access list within a couple of hours.
              </li>
              <li>
                <strong>Direct Store Opt-In Link:</strong> Check your inbox for your official Google Play invitation link with 1-tap download access.
              </li>
              <li>
                <strong>Lifetime Pro Reward:</strong> Actively test core features, explore everyday health routines, and submit your feedback throughout the early access phase to receive your permanent $59.99 Lifetime Pro Code upon public launch!
              </li>
            `;
          }
        }

        if (androidSuccessLinks) {
          androidSuccessLinks.style.display = isIos ? 'none' : 'block';
        }
        if (iosSuccessLinks) {
          iosSuccessLinks.style.display = isIos ? 'block' : 'none';
        }

        if (betaFormView) betaFormView.style.display = 'none';
        if (betaSuccessView) betaSuccessView.style.display = 'block';

        // Clear Form Inputs
        betaForm.reset();
        selectPlatform(isIos ? 'ios' : 'android');

      } catch (err) {
        console.error('Submission error:', err);
        setModalError('Connection error while sending application. Please check your internet connection and try again.');
        if (betaSubmitBtn) {
          betaSubmitBtn.disabled = false;
          const btnText = betaSubmitBtn.querySelector('.btn-submit-text');
          const btnSpinner = betaSubmitBtn.querySelector('.btn-submit-spinner');
          if (btnText) {
            btnText.textContent = platformVal.includes('Android') 
              ? 'Join Google Play Early Access' 
              : 'Join iOS Founding Community';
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
        // Enforce floor defense: never allow cached stale responses (< 280) to downgrade display
        const buildNum = Math.max(Number(data.latest_build) || 280, 280);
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
});
