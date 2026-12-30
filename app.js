(() => {
  'use strict';

  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Enforce obsidian dark theme and clear any legacy theme preference.
  root.dataset.theme = 'dark';
  try {
    localStorage.removeItem('ajay-links-theme');
  } catch {
    // Ignore storage access errors in restricted browsing modes.
  }
  themeMeta?.setAttribute('content', '#0b0c0e');

  /* ------------------------------------------------------------------------
     Toast Notification Helper
     ------------------------------------------------------------------------ */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2000);
  };

  /* ------------------------------------------------------------------------
     Copy Email Button
     ------------------------------------------------------------------------ */
  const copyButton = document.getElementById('copyEmail');
  let copyResetTimer = null;

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    textarea.remove();
  };

  copyButton?.addEventListener('click', async () => {
    const email = copyButton.dataset.email;
    if (!email) return;
    try {
      await copyText(email);
      copyButton.classList.add('is-copied');
      copyButton.setAttribute('aria-label', 'Email address copied');
      showToast('Email copied to clipboard');
      clearTimeout(copyResetTimer);
      copyResetTimer = window.setTimeout(() => {
        copyButton.classList.remove('is-copied');
        copyButton.setAttribute('aria-label', 'Copy email address');
      }, 1700);
    } catch {
      showToast('Copy failed — tap the email instead');
    }
  });

  /* ------------------------------------------------------------------------
     Featured Image Viewer (Lightbox)
     ------------------------------------------------------------------------ */
  const imageViewerTrigger = document.getElementById('imageViewerTrigger');
  const imageViewer = document.getElementById('imageViewer');
  const imageViewerImage = document.getElementById('imageViewerImage');
  const imageViewerClose = document.getElementById('imageViewerClose');
  const imageViewerBackdrop = imageViewer?.querySelector('[data-image-viewer-close]');
  let imageViewerReturnFocus = null;
  let imageViewerHideTimer = null;

  const syncImageViewerAspect = () => {
    if (!imageViewer || !imageViewerImage || !imageViewerImage.naturalWidth || !imageViewerImage.naturalHeight) return;
    const ratio = imageViewerImage.naturalWidth / imageViewerImage.naturalHeight;
    imageViewer.style.setProperty('--viewer-ratio', String(ratio));
    imageViewer.style.setProperty('--viewer-aspect', `${imageViewerImage.naturalWidth} / ${imageViewerImage.naturalHeight}`);
  };

  const openImageViewer = () => {
    if (!imageViewer || !imageViewerTrigger || !imageViewerImage) return;
    clearTimeout(imageViewerHideTimer);
    imageViewerReturnFocus = document.activeElement;

    if (!imageViewerImage.getAttribute('src')) {
      imageViewerImage.setAttribute('src', imageViewerImage.dataset.src || '/assets/image.jpg');
    }

    if (imageViewerImage.complete) {
      syncImageViewerAspect();
    } else {
      imageViewerImage.addEventListener('load', syncImageViewerAspect, { once: true });
    }

    imageViewer.hidden = false;
    imageViewerTrigger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('image-viewer-open');

    requestAnimationFrame(() => {
      imageViewer.classList.add('is-open');
      imageViewerClose?.focus({ preventScroll: true });
    });
  };

  const closeImageViewer = () => {
    if (!imageViewer || imageViewer.hidden) return;
    imageViewer.classList.remove('is-open');
    imageViewerTrigger?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('image-viewer-open');

    imageViewerHideTimer = window.setTimeout(() => {
      imageViewer.hidden = true;
      const focusTarget = imageViewerReturnFocus instanceof HTMLElement
        ? imageViewerReturnFocus
        : imageViewerTrigger;
      focusTarget?.focus({ preventScroll: true });
    }, 240);
  };

  imageViewerTrigger?.addEventListener('click', openImageViewer);
  imageViewerClose?.addEventListener('click', closeImageViewer);
  imageViewerBackdrop?.addEventListener('click', closeImageViewer);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && imageViewer && !imageViewer.hidden) {
      closeImageViewer();
    }
  });

  /* ------------------------------------------------------------------------
     Scroll Progress Hairline (Projects Page)
     ------------------------------------------------------------------------ */
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  if (scrollProgressBar) {
    let scrollRaf = 0;
    const updateScrollProgress = () => {
      scrollRaf = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      scrollProgressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(updateScrollProgress);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScrollProgress();
  }

  /* ------------------------------------------------------------------------
     Staggered Scroll Reveal for Project Cards
     ------------------------------------------------------------------------ */
  const projectCards = Array.from(document.querySelectorAll('.project-card.reveal'));
  if (projectCards.length > 0) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      projectCards.forEach((card) => card.classList.add('is-in-view'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in-view');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      projectCards.forEach((card) => observer.observe(card));
    }
  }

  /* ------------------------------------------------------------------------
     Ambient Cursor Glow & Interactive Card Spotlight + Subtle 3D Tilt
     ------------------------------------------------------------------------ */
  if (isFinePointer && !prefersReducedMotion) {
    let bodyRaf = 0;
    let pointerX = 0;
    let pointerY = 0;

    document.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType !== 'mouse') return;
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!bodyRaf) {
          bodyRaf = requestAnimationFrame(() => {
            bodyRaf = 0;
            root.style.setProperty('--pointer-x', `${pointerX}px`);
            root.style.setProperty('--pointer-y', `${pointerY}px`);
            root.style.setProperty('--pointer-opacity', '1');
          });
        }
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', () => {
      root.style.setProperty('--pointer-opacity', '0');
    });

    const interactiveCards = document.querySelectorAll('.link-card, .project-card');
    interactiveCards.forEach((card) => {
      const isProjectCard = card.classList.contains('project-card');
      const maxTilt = isProjectCard ? 2.6 : 1.6;
      const liftY = isProjectCard ? -4 : -2.5;
      let cardRaf = 0;
      let localX = 0;
      let localY = 0;
      let rect = null;

      card.addEventListener('pointerenter', () => {
        rect = card.getBoundingClientRect();
        card.classList.add('is-tilting');
      });

      card.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        if (!rect) rect = card.getBoundingClientRect();
        localX = event.clientX - rect.left;
        localY = event.clientY - rect.top;

        if (!cardRaf) {
          cardRaf = requestAnimationFrame(() => {
            cardRaf = 0;
            if (!rect || rect.width === 0 || rect.height === 0) return;
            const normX = localX / rect.width;
            const normY = localY / rect.height;
            const rotateY = (normX - 0.5) * maxTilt * 2;
            const rotateX = (0.5 - normY) * maxTilt * 2;

            card.style.setProperty('--card-x', `${localX.toFixed(1)}px`);
            card.style.setProperty('--card-y', `${localY.toFixed(1)}px`);
            card.style.transform = `perspective(900px) translateY(${liftY}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
          });
        }
      });

      card.addEventListener('pointerleave', () => {
        if (cardRaf) {
          cancelAnimationFrame(cardRaf);
          cardRaf = 0;
        }
        rect = null;
        card.classList.remove('is-tilting');
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     Trigger Initial Entrance Animations & Release Transform Fill After Settle
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));

  revealElements.forEach((el) => {
    const settle = () => {
      el.classList.remove('reveal', 'is-in-view');
      el.classList.add('is-revealed');
    };
    el.addEventListener(
      'animationend',
      (event) => {
        if (event.target === el && (event.animationName === 'reveal-up' || event.animationName === 'reveal-avatar')) {
          settle();
        }
      },
      { once: true }
    );
  });

  if (prefersReducedMotion) {
    revealElements.forEach((el) => {
      el.classList.remove('reveal', 'is-in-view');
      el.classList.add('is-revealed');
    });
  } else {
    requestAnimationFrame(() => {
      document.body.classList.add('is-ready');
    });
    // Safety fallback for home-page elements in case animationend is skipped (e.g. background tab).
    window.setTimeout(() => {
      revealElements.forEach((el) => {
        if (el.classList.contains('project-card') && !el.classList.contains('is-in-view')) return;
        if (el.classList.contains('reveal')) {
          el.classList.remove('reveal', 'is-in-view');
          el.classList.add('is-revealed');
        }
      });
    }, 1800);
  }
})();
