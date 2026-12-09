import {
  SITE_CONFIG,
  VIDEOS,
  WRITTEN_REVIEWS,
  GRADUATION_GALLERY,
  ACADEMY_BRANCHES,
  UI_TRANSLATIONS
} from './site-data.js?v=20261210-1';

const LANG_STORAGE_KEY = 'samra_lang';

const getInitialLang = () => {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (urlLang === 'en' || urlLang === 'ar') return urlLang;
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore storage restriction
  }
  return 'ar';
};

let currentLang = getInitialLang();

const applyDocumentLang = (lang) => {
  currentLang = lang === 'en' ? 'en' : 'ar';
  const html = document.documentElement;
  html.lang = currentLang;
  html.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

  try {
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);
  } catch {
    // Ignore storage restriction
  }

  const pageTitleEl = document.querySelector('meta[name="page-title-ar"]');
  const titleAttr = currentLang === 'ar' ? 'page-title-ar' : 'page-title-en';
  const customTitle = document.querySelector(`meta[name="${titleAttr}"]`)?.content;
  if (customTitle) {
    document.title = customTitle;
  } else if (pageTitleEl) {
    document.title = UI_TRANSLATIONS[currentLang].siteTitleSuffix;
  }

  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.textContent = UI_TRANSLATIONS[currentLang].nav.langSwitch;
    btn.setAttribute(
      'aria-label',
      currentLang === 'ar' ? 'Switch website language to English' : 'تبديل لغة الموقع إلى العربية'
    );
  });

  renderDynamicSections();
  localizeFormOptions();
};

const createPlayIconSvg = () => `
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5.14v14l11-7-11-7z"/>
  </svg>
`;

const escapeHtml = (str) =>
  String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const renderVideoCard = (video, categoryLabel) => {
  const title = currentLang === 'ar' ? video.titleAr : video.titleEn;
  const desc = currentLang === 'ar' ? video.descAr : video.descEn;
  const watchLabel = currentLang === 'ar' ? `تشغيل فيديو: ${video.titleAr}` : `Play video: ${video.titleEn}`;
  const thumbUrl = `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg`;

  return `
    <article class="video-card ${video.isShort ? 'video-card--short' : ''}">
      <button
        type="button"
        class="video-thumb-btn"
        data-video-id="${escapeHtml(video.id)}"
        data-video-title="${escapeHtml(title)}"
        aria-label="${escapeHtml(watchLabel)}"
      >
        <img
          src="${thumbUrl}"
          alt="${escapeHtml(title)}"
          width="480"
          height="360"
          loading="lazy"
          decoding="async"
        >
        <span class="video-num">${escapeHtml(video.num)}</span>
        ${video.isShort ? '<span class="video-short-tag">YouTube Short</span>' : ''}
        <span class="video-play-badge" aria-hidden="true">${createPlayIconSvg()}</span>
      </button>
      <div class="video-body">
        <span class="eyebrow ${categoryLabel === 'mobile' ? 'eyebrow--cyan' : ''}" style="align-self:flex-start; font-size:0.74rem; padding:0.2rem 0.65rem;">
          ${escapeHtml(
            currentLang === 'ar'
              ? categoryLabel === 'electronics'
                ? 'الإلكترونيات العملية'
                : categoryLabel === 'mobile'
                  ? 'صيانة الموبايل'
                  : 'رأي خريج'
              : categoryLabel === 'electronics'
                ? 'Practical Electronics'
                : categoryLabel === 'mobile'
                  ? 'Mobile Maintenance'
                  : 'Graduate Story'
          )}
        </span>
        <h3 class="video-title">${escapeHtml(title)}</h3>
        <p class="video-desc">${escapeHtml(desc)}</p>
      </div>
    </article>
  `;
};

const renderDynamicSections = () => {
  document.querySelectorAll('[data-video-grid]').forEach((container) => {
    const key = container.dataset.videoGrid;
    const limit = Number(container.dataset.limit || 0);
    const list = VIDEOS[key] || [];
    const slice = limit > 0 ? list.slice(0, limit) : list;
    container.innerHTML = slice.map((v) => renderVideoCard(v, key)).join('');
  });

  document.querySelectorAll('[data-reviews-grid]').forEach((container) => {
    if (container.children.length > 0) return;
    container.innerHTML = WRITTEN_REVIEWS.map((r) => {
      const name = currentLang === 'ar' ? r.nameAr : r.nameEn;
      const role = currentLang === 'ar' ? r.roleAr : r.roleEn;
      const quote = currentLang === 'ar' ? r.quoteAr : r.quoteEn;
      return `
        <article class="card review-card">
          <div>
            <div class="stars" aria-label="${currentLang === 'ar' ? 'تقييم 5 من 5 نجوم' : 'Rated 5 out of 5 stars'}">★★★★★</div>
            <blockquote class="review-quote" style="margin:0.85rem 0 0;">“${escapeHtml(quote)}”</blockquote>
          </div>
          <div class="review-author">
            <strong>${escapeHtml(name)}</strong>
            <span>${escapeHtml(role)}</span>
          </div>
        </article>
      `;
    }).join('');
  });

  document.querySelectorAll('[data-graduation-gallery]').forEach((container) => {
    container.innerHTML = GRADUATION_GALLERY.map((item, idx) => {
      const alt = currentLang === 'ar' ? item.altAr : item.altEn;
      const cap = currentLang === 'ar' ? item.captionAr : item.captionEn;
      return `
        <button
          type="button"
          class="gallery-btn"
          data-lightbox-src="${escapeHtml(item.src)}"
          data-lightbox-caption="${escapeHtml(cap)}"
          aria-label="${escapeHtml(alt)}"
        >
          <img
            src="${escapeHtml(item.src)}"
            alt="${escapeHtml(alt)}"
            width="${item.width}"
            height="${item.height}"
            loading="lazy"
            decoding="async"
          >
        </button>
      `;
    }).join('');
  });

  document.querySelectorAll('[data-branches-grid]').forEach((container) => {
    container.innerHTML = ACADEMY_BRANCHES.map((b) => {
      const name = currentLang === 'ar' ? b.nameAr : b.nameEn;
      const addr = currentLang === 'ar' ? b.addrAr : b.addrEn;
      return `
        <div class="branch-item">
          <strong>${escapeHtml(name)}</strong>
          <span>${escapeHtml(addr)}</span>
        </div>
      `;
    }).join('');
  });
};

const localizeFormOptions = () => {
  document.querySelectorAll('select[data-localize-options] option').forEach((opt) => {
    const label = currentLang === 'ar' ? opt.dataset.ar : opt.dataset.en;
    if (label) opt.textContent = label;
  });
  document.querySelectorAll('[data-placeholder-ar]').forEach((el) => {
    const ph = currentLang === 'ar' ? el.dataset.placeholderAr : el.dataset.placeholderEn;
    if (ph) el.setAttribute('placeholder', ph);
  });
};

// Light-dismiss polyfill for Safari / older browsers lacking closedBy
const setupDialogLightDismiss = () => {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e, dialog);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e, dialog)) dialog.close();
    });
  });
};

const setupModals = () => {
  const videoModal = document.getElementById('video-modal');
  const videoFrame = document.getElementById('video-modal-frame');
  const videoTitleEl = document.getElementById('video-modal-title');

  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-caption');

  const drawer = document.getElementById('mobile-drawer');
  const menuBtn = document.getElementById('mobile-menu-btn');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      drawer.showModal();
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => drawer.close());
    });
  }

  document.addEventListener('click', (e) => {
    const videoBtn = e.target.closest('[data-video-id]');
    if (videoBtn && videoModal && videoFrame && videoTitleEl) {
      const videoId = videoBtn.dataset.videoId;
      const title = videoBtn.dataset.videoTitle || '';
      videoTitleEl.textContent = title;
      videoFrame.innerHTML = '';
      if (typeof videoModal.showModal === 'function') {
        videoModal.showModal();
      }
      requestAnimationFrame(() => {
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?playsinline=1&rel=0`;
        iframe.title = title;
        iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        iframe.setAttribute(
          'allow',
          'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
        );
        iframe.allowFullscreen = true;
        videoFrame.replaceChildren(iframe);
      });
      return;
    }

    const lbBtn = e.target.closest('[data-lightbox-src]');
    if (lbBtn && lightboxModal && lightboxImg && lightboxCap) {
      const src = lbBtn.dataset.lightboxSrc;
      const cap = lbBtn.dataset.lightboxCaption || '';
      lightboxImg.src = src;
      lightboxImg.alt = cap;
      lightboxCap.textContent = cap;
      lightboxModal.showModal();
    }
  });

  if (videoModal && videoFrame) {
    videoModal.addEventListener('close', () => {
      videoFrame.innerHTML = '';
      videoModal.returnValue = '';
    });
  }
  if (lightboxModal) {
    lightboxModal.addEventListener('close', () => {
      lightboxModal.returnValue = '';
    });
  }
};

// Accessible form validation + WhatsApp & optional Web3Forms submission
const setupConsultationForm = () => {
  const form = document.getElementById('consultation-form');
  if (!form) return;

  const statusBox = document.getElementById('form-status');
  const submitBtn = form.querySelector('button[type="submit"]');

  // Polite live region for screen reader announcements
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);

  let announceTimer;
  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const dirtyState = new WeakMap();
  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');

  const syncAria = (el, announce = false) => {
    if (!el.matches?.('input, select, textarea') || el.type === 'hidden') return;
    const invalid = supportsUserInvalid
      ? el.matches(':user-invalid')
      : el.classList.contains('user-invalid-fallback');

    el.setAttribute('aria-invalid', invalid ? 'true' : 'false');
    linkError(el, invalid);

    if (invalid && announce) {
      const errNode = document.getElementById(el.dataset.error || '');
      if (errNode) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
        announceTimer = setTimeout(() => {
          announcer.textContent = errNode.textContent.trim();
        }, 400);
      }
    }
  };

  form.querySelectorAll('input, select, textarea').forEach((el) => {
    if (el.type !== 'hidden') el.setAttribute('aria-invalid', 'false');
  });

  form.addEventListener(
    'blur',
    (e) => {
      const el = e.target;
      if (!supportsUserInvalid && el.checkValidity) {
        const st = dirtyState.get(el) || { interacted: false };
        if (st.interacted) {
          el.classList.toggle('user-invalid-fallback', !el.validity.valid);
          el.classList.toggle('user-valid-fallback', el.validity.valid);
        }
      }
      syncAria(el, true);
    },
    true
  );

  form.addEventListener('input', (e) => {
    const el = e.target;
    if (!supportsUserInvalid && el.checkValidity) {
      dirtyState.set(el, { interacted: true });
      if (el.classList.contains('user-invalid-fallback') && el.validity.valid) {
        el.classList.remove('user-invalid-fallback');
        el.classList.add('user-valid-fallback');
      }
    }
    syncAria(el, false);
  });

  form.addEventListener(
    'invalid',
    (e) => {
      if (!supportsUserInvalid) {
        e.target.classList.add('user-invalid-fallback');
      }
      syncAria(e.target, false);
    },
    true
  );

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.botcheck?.value) return; // Honeypot guard

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) {
        if (!supportsUserInvalid) firstInvalid.classList.add('user-invalid-fallback');
        syncAria(firstInvalid, true);
        firstInvalid.focus();
      }
      return;
    }

    const data = new FormData(form);
    const fullName = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const email = String(data.get('email') || '').trim();
    const service = String(data.get('service') || '').trim();
    const format = String(data.get('format') || '').trim();
    const details = String(data.get('message') || '').trim();

    if (submitBtn) submitBtn.disabled = true;

    const waLines =
      currentLang === 'ar'
        ? [
            'السلام عليكم مهندس أحمد سمرة،',
            'طلب استشارة / تدريب جديد من موقع ahmedsamra.com:',
            `• الاسم: ${fullName}`,
            `• رقم الموبايل: ${phone}`,
            email ? `• البريد الإلكتروني: ${email}` : null,
            `• التخصص / الطلب: ${service}`,
            `• المكان / الأسلوب المفضل: ${format}`,
            `• التفاصيل: ${details}`
          ].filter(Boolean)
        : [
            'Hello Eng. Ahmed Samra,',
            'New Consultation / Training Request via ahmedsamra.com:',
            `• Name: ${fullName}`,
            `• Phone: ${phone}`,
            email ? `• Email: ${email}` : null,
            `• Inquiry Type: ${service}`,
            `• Preferred Format/Branch: ${format}`,
            `• Details: ${details}`
          ].filter(Boolean);

    const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      waLines.join('\n')
    )}`;

    // Open WhatsApp synchronously inside the user gesture so Safari/iOS never blocks it
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    // Deliver via Vercel Serverless + Resend (/api/contact), with automatic fallback to Web3Forms
    let emailDelivered = false;
    const contactPayload = {
      name: fullName,
      phone,
      email,
      service,
      format,
      message: details
    };

    try {
      const apiRes = await fetch('/api/contact', {
        method: 'POST',
        keepalive: true,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(contactPayload)
      });
      if (apiRes.ok) {
        const apiJson = await apiRes.json();
        emailDelivered = Boolean(apiJson.ok);
      }
    } catch {
      emailDelivered = false;
    }

    if (!emailDelivered && SITE_CONFIG.web3formsAccessKey) {
      try {
        const payload = {
          access_key: SITE_CONFIG.web3formsAccessKey,
          subject: `طلب استشارة / تدريب جديد - ${fullName}`,
          from_name: 'ahmedsamra.com',
          name: fullName,
          phone,
          service,
          format,
          message: details
        };
        if (email) {
          payload.email = email;
          payload.replyto = email;
        }
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          keepalive: true,
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(payload)
        });
        const json = await res.json();
        emailDelivered = Boolean(json.success);
      } catch {
        emailDelivered = false;
      }
    }

    if (statusBox) {
      statusBox.className = 'form-status is-visible form-status--ok';
      statusBox.innerHTML =
        currentLang === 'ar'
          ? `${
              emailDelivered
                ? 'تم إرسال طلبك بنجاح إلى البريد الإلكتروني وتجهيز محادثة واتساب مباشرة مع المهندس أحمد سمرة'
                : 'تم تجهيز طلبك وفتح محادثة واتساب مباشرة مع المهندس أحمد سمرة'
            } (${SITE_CONFIG.phoneDisplay}). <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline; color:inherit;">اضغط هنا لفتح واتساب</a>.`
          : `${
              emailDelivered
                ? 'Your inquiry was emailed successfully and formatted for WhatsApp'
                : 'Your request has been formatted for WhatsApp'
            } (${SITE_CONFIG.phoneDisplay}). <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline; color:inherit;">Open WhatsApp</a>.`;
    }

    form.reset();
    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
      if (el.type !== 'hidden') el.setAttribute('aria-invalid', 'false');
    });
    if (submitBtn) submitBtn.disabled = false;
  });
};

const setupSliders = () => {
  document.addEventListener('click', (e) => {
    const prevBtn = e.target.closest('[data-slider-prev]');
    const nextBtn = e.target.closest('[data-slider-next]');
    const btn = prevBtn || nextBtn;
    if (!btn) return;

    const targetId = prevBtn ? prevBtn.dataset.sliderPrev : nextBtn.dataset.sliderNext;
    const track = document.getElementById(targetId);
    if (!track) return;

    const isRtl = getComputedStyle(track).direction === 'rtl';
    const step = Math.max(260, Math.round(track.clientWidth * 0.78));
    const direction = nextBtn ? (isRtl ? -1 : 1) : (isRtl ? 1 : -1);
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  });
};

const setupExpandToggles = () => {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-toggle-target]');
    if (!btn) return;

    const targetId = btn.dataset.toggleTarget;
    const target = document.getElementById(targetId);
    if (!target) return;

    const isExpanded = btn.getAttribute('aria-expanded') === 'true';
    const nextExpanded = !isExpanded;
    btn.setAttribute('aria-expanded', String(nextExpanded));

    if (btn.dataset.toggleMode === 'reviews') {
      target.classList.toggle('reviews-collapsed', !nextExpanded);
    } else {
      target.hidden = !nextExpanded;
    }

    const arMore = btn.dataset.labelArMore || 'عرض المزيد';
    const arLess = btn.dataset.labelArLess || 'عرض أقل';
    const enMore = btn.dataset.labelEnMore || 'Show More';
    const enLess = btn.dataset.labelEnLess || 'Show Less';

    const arSpan = btn.querySelector('[data-lang="ar"]');
    const enSpan = btn.querySelector('[data-lang="en"]');
    if (arSpan) arSpan.textContent = nextExpanded ? arLess : arMore;
    if (enSpan) enSpan.textContent = nextExpanded ? enLess : enMore;
  });
};

const setupVideoTabs = () => {
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-video-tab]');
    if (!tab) return;

    const targetKey = tab.dataset.videoTab;
    const tablist = tab.closest('[role="tablist"]');
    if (tablist) {
      tablist.querySelectorAll('[data-video-tab]').forEach((btn) => {
        btn.setAttribute('aria-selected', String(btn === tab));
      });
    }

    document.querySelectorAll('[data-video-panel]').forEach((panel) => {
      const match = panel.dataset.videoPanel === targetKey;
      panel.hidden = !match;
      if (match) {
        const track = panel.querySelector('.slider-track');
        if (track) track.scrollLeft = 0;
      }
    });
  });
};

document.addEventListener('DOMContentLoaded', () => {
  applyDocumentLang(currentLang);

  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyDocumentLang(currentLang === 'ar' ? 'en' : 'ar');
    });
  });

  setupDialogLightDismiss();
  setupModals();
  setupSliders();
  setupExpandToggles();
  setupVideoTabs();
  setupConsultationForm();
});
