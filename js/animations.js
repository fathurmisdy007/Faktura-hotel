/**
 * animations.js
 * Modul animasi GSAP + ScrollTrigger terkoordinasi:
 * - Multi-Layer Parallax Scrolling (5 layer Hero + section bawah) dengan overscan terukur
 * - Pinned Horizontal Scroll deterministik berdasarkan scrollWidth aktual
 * - Scroll Pinning Storytelling dengan stacked crossfade bebas flicker
 * - Text/Image Reveal cepat-tanggap & pembaruan lifecycle saat filter/resize/akordeon
 */

const MOTION_STORAGE_KEY = 'fakturaMotionMode';

export function initAnimations() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (!gsap || !ScrollTrigger) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const reducedMediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const searchParams = new URLSearchParams(window.location.search);
  const debugMarkers = searchParams.get('debug-scroll') === '1';

  let activeMatchMedia = null;
  let pillButton = null;
  let resizeTimer = null;

  function resolveMotionState() {
    const queryParam = searchParams.get('motion');
    if (queryParam === 'full' || queryParam === 'reduced') {
      try {
        sessionStorage.setItem(MOTION_STORAGE_KEY, queryParam);
      } catch (_) {}
    }

    let storedOverride = null;
    try {
      const saved = sessionStorage.getItem(MOTION_STORAGE_KEY);
      if (saved === 'full' || saved === 'reduced') {
        storedOverride = saved;
      }
    } catch (_) {}

    const systemReduced = reducedMediaQuery.matches;
    const override = queryParam === 'full' || queryParam === 'reduced' ? queryParam : storedOverride;
    const effectiveMode = override || (systemReduced ? 'reduced' : 'full');

    return { systemReduced, override, effectiveMode };
  }

  function ensureMotionPill(state) {
    const shouldShow = state.systemReduced || state.override !== null;
    if (!shouldShow) {
      if (pillButton) {
        pillButton.remove();
        pillButton = null;
      }
      return;
    }

    if (!pillButton) {
      pillButton = document.createElement('button');
      pillButton.id = 'motion-toggle-pill';
      pillButton.type = 'button';
      pillButton.className =
        'motion-toggle-pill no-print fixed bottom-6 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-gold/60 bg-forest/95 px-4 py-2.5 text-[11px] font-medium tracking-wide text-ivory shadow-editorial backdrop-blur-sm hover:bg-charcoal';
      pillButton.addEventListener('click', () => {
        const current = resolveMotionState().effectiveMode;
        setMotionMode(current === 'full' ? 'reduced' : 'full');
      });
      document.body.appendChild(pillButton);
    }

    if (state.effectiveMode === 'reduced') {
      pillButton.textContent = 'Mode Gerak Terbatas — Aktifkan Animasi';
      pillButton.setAttribute('aria-pressed', 'false');
    } else {
      pillButton.textContent = 'Animasi Aktif — Mode Tenang';
      pillButton.setAttribute('aria-pressed', 'true');
    }
  }

  function settleVisibleReveals() {
    const thresholdY = window.innerHeight * 0.94;
    document.querySelectorAll('.reveal-text, .reveal-image, .stagger-item').forEach((el) => {
      if (el.closest('[hidden]')) return;
      const rect = el.getBoundingClientRect();
      if (rect.height > 0 && rect.top <= thresholdY) {
        gsap.set(el, { clearProps: 'opacity,transform,clipPath' });
        const innerImg = el.classList.contains('reveal-image') ? el.querySelector('img') : null;
        if (innerImg && !innerImg.hasAttribute('data-parallax-layer')) {
          gsap.set(innerImg, { clearProps: 'transform' });
        }
      }
    });
  }

  function applyAnimations() {
    if (activeMatchMedia) {
      activeMatchMedia.revert();
      activeMatchMedia = null;
    }

    const state = resolveMotionState();
    ensureMotionPill(state);

    if (state.effectiveMode === 'full') {
      document.documentElement.setAttribute('data-motion-override', 'full');
    } else {
      document.documentElement.removeAttribute('data-motion-override');
      ScrollTrigger.refresh();
      return;
    }

    activeMatchMedia = gsap.matchMedia();

    // ------------------------------------------------------------------------
    // 1. Animasi Umum (Semua Viewport saat effectiveMode === 'full')
    // ------------------------------------------------------------------------
    activeMatchMedia.add('all', () => {
      const isCompact = window.innerWidth < 768;

      // A. Hero Entrance Reveal
      const heroEls = document.querySelectorAll('.hero-reveal');
      if (heroEls.length) {
        gsap.from(heroEls, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        });
      }

      // B. Multi-Layer Parallax Scrolling pada Hero Stage (#hero-parallax-stage)
      // 5 lapisan independen (bg, mid, subject, typography, foreground) dengan scrub presisi
      const heroStage = document.querySelector('#hero-parallax-stage');
      if (heroStage) {
        const heroLayers = [
          { selector: '[data-parallax-layer="bg"]', toY: isCompact ? 9 : 15, unit: 'percent' },
          { selector: '[data-parallax-layer="mid"]', toY: isCompact ? 6 : 11, unit: 'percent' },
          { selector: '[data-parallax-layer="subject"]', toY: isCompact ? -16 : -44, unit: 'px' },
          { selector: '[data-parallax-layer="typography"]', toY: isCompact ? -24 : -64, toOpacity: 0.5, unit: 'px' },
          { selector: '[data-parallax-layer="foreground"]', toY: isCompact ? -8 : -20, unit: 'px' }
        ];

        heroLayers.forEach((cfg) => {
          const el = heroStage.querySelector(cfg.selector);
          if (!el) return;

          const fromVars = cfg.unit === 'percent' ? { yPercent: 0 } : { y: 0 };
          const toVars = cfg.unit === 'percent' ? { yPercent: cfg.toY } : { y: cfg.toY };

          if (typeof cfg.toOpacity === 'number') {
            fromVars.opacity = 1;
            toVars.opacity = cfg.toOpacity;
          }

          gsap.fromTo(el, fromVars, {
            ...toVars,
            ease: 'none',
            scrollTrigger: {
              trigger: heroStage,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
              markers: debugMarkers
            }
          });
        });
      }

      // C. Multi-Layer Parallax Stage di Section Bawah Hero ([data-parallax-stage])
      // Masing-masing stage di-scope agar gambar tidak pernah keluar dari containernya
      document.querySelectorAll('[data-parallax-stage]').forEach((stage) => {
        stage.querySelectorAll('[data-parallax-layer]').forEach((layer) => {
          const range = Number(layer.dataset.parallaxRange || 10);
          const unit = layer.dataset.parallaxUnit === 'px' ? 'px' : 'percent';
          const effectiveRange = isCompact ? Math.round(range * 0.55) : range;

          const fromVars = unit === 'percent' ? { yPercent: -effectiveRange } : { y: -effectiveRange };
          const toVars = unit === 'percent' ? { yPercent: effectiveRange } : { y: effectiveRange };

          gsap.fromTo(layer, fromVars, {
            ...toVars,
            ease: 'none',
            scrollTrigger: {
              trigger: stage,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
              markers: debugMarkers
            }
          });
        });
      });

      // D. Parallax media tunggal tambahan (.parallax-media tanpa data-parallax-layer)
      document.querySelectorAll('.parallax-media:not([data-parallax-layer])').forEach((media) => {
        const speed = Number(media.dataset.parallaxSpeed || 10);
        const movePercent = isCompact ? Math.min(speed * 0.5, 6) : speed;
        const container = media.closest('.parallax-frame') || media.parentElement;

        gsap.fromTo(
          media,
          { yPercent: -movePercent },
          {
            yPercent: movePercent,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
              markers: debugMarkers
            }
          }
        );
      });

      // E. Text Reveal cepat-tanggap (fastScrollEnd menjaga scroll cepat tetap tampil utuh)
      document.querySelectorAll('.reveal-text').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
            fastScrollEnd: true,
            markers: debugMarkers
          }
        });
      });

      // F. Image Mask Reveal (clip-path masking halus)
      document.querySelectorAll('.reveal-image').forEach((wrapper) => {
        const img = wrapper.querySelector('img');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 92%',
            once: true,
            fastScrollEnd: true,
            markers: debugMarkers
          }
        });

        tl.from(wrapper, {
          clipPath: 'inset(10% 0% 10% 0% round 1rem)',
          opacity: 0.25,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'clipPath,opacity'
        });

        if (img && !img.hasAttribute('data-parallax-layer')) {
          tl.from(
            img,
            {
              scale: 1.09,
              duration: 0.95,
              ease: 'power3.out',
              clearProps: 'transform'
            },
            0
          );
        }
      });

      // G. Stagger Cards
      document.querySelectorAll('.stagger-group').forEach((group) => {
        const items = group.querySelectorAll('.stagger-item');
        if (!items.length) return;

        gsap.from(items, {
          y: 28,
          opacity: 0,
          duration: 0.72,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 90%',
            once: true,
            fastScrollEnd: true,
            markers: debugMarkers
          }
        });
      });
    });

    // ------------------------------------------------------------------------
    // 2. Pinned Horizontal Scroll & Scroll Pinning Storytelling (>= 900px & height >= 620px)
    // ------------------------------------------------------------------------
    activeMatchMedia.add('(min-width: 900px) and (min-height: 620px)', () => {
      // A. Pinned Horizontal Scroll pada Beranda (#pengalaman-horizontal)
      const horizontalSection = document.querySelector('#pengalaman-horizontal');
      const horizontalViewport = horizontalSection?.querySelector('.horizontal-viewport');
      const horizontalTrack = horizontalSection?.querySelector('.horizontal-track');
      const progressBar = horizontalSection?.querySelector('#horizontal-progress');
      const counterEl = horizontalSection?.querySelector('#horizontal-counter');
      const panels = horizontalTrack ? Array.from(horizontalTrack.querySelectorAll('.horizontal-panel')) : [];

      if (horizontalSection && horizontalViewport && horizontalTrack && panels.length > 0) {
        const getScrollDistance = () => {
          return Math.max(0, horizontalTrack.scrollWidth - horizontalViewport.clientWidth);
        };

        const updateHorizontalMetrics = (progress) => {
          const translateProgress = Math.min(1, Math.max(0, progress / 0.94));
          if (progressBar) {
            progressBar.style.transform = `scaleX(${Math.max(0.06, translateProgress)})`;
          }

          if (counterEl && panels.length) {
            const vpRect = horizontalViewport.getBoundingClientRect();
            let dominantIdx = 0;
            let bestVisibleWidth = -1;

            panels.forEach((panel, idx) => {
              const pRect = panel.getBoundingClientRect();
              const overlap = Math.max(0, Math.min(vpRect.right, pRect.right) - Math.max(vpRect.left, pRect.left));
              if (overlap > bestVisibleWidth) {
                bestVisibleWidth = overlap;
                dominantIdx = idx;
              }
            });

            // Pada awal atau akhir translasi, kunci ke panel pertama / terakhir secara deterministik
            if (translateProgress <= 0.08) {
              dominantIdx = 0;
            } else if (translateProgress >= 0.9) {
              dominantIdx = panels.length - 1;
            }

            counterEl.textContent = `${String(dominantIdx + 1).padStart(2, '0')} / ${String(panels.length).padStart(2, '0')}`;
          }
        };

        const horizontalTl = gsap.timeline({
          scrollTrigger: {
            trigger: horizontalSection,
            start: 'top top',
            end: () => `+=${Math.max(320, getScrollDistance() + 80)}`,
            pin: true,
            pinSpacing: true,
            scrub: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            markers: debugMarkers,
            onUpdate: (self) => updateHorizontalMetrics(self.progress)
          }
        });

        horizontalTl
          .to(horizontalTrack, {
            x: () => -getScrollDistance(),
            ease: 'none',
            duration: 0.94
          })
          .to({}, { duration: 0.06 });

        panels.forEach((panel) => {
          const panelImg = panel.querySelector('img');
          if (!panelImg) return;
          gsap.fromTo(
            panelImg,
            { scale: 1.06, xPercent: -2.5 },
            {
              scale: 1.06,
              xPercent: 2.5,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTl,
                start: 'left right',
                end: 'right left',
                scrub: true
              }
            }
          );
        });
      }

      // B. Scroll Pinning Storytelling pada Section Immersive Beranda (#immersive-experience)
      const storySection = document.querySelector('#immersive-experience');
      const storyGrid = storySection?.querySelector('[data-story-grid]');
      const storyPinCol = storySection?.querySelector('[data-story-pin]');
      const storyStepsCol = storySection?.querySelector('[data-story-steps]');
      const storyFrames = storySection ? Array.from(storySection.querySelectorAll('[data-story-frame]')) : [];
      const storyStageLabel = document.querySelector('#story-stage-label');
      const storySteps = storySection ? Array.from(storySection.querySelectorAll('[data-story-step]')) : [];

      if (storySection && storyGrid && storyPinCol && storyStepsCol && storySteps.length && storyFrames.length) {
        let currentActiveIdx = 0;

        const activateStep = (activeStep) => {
          const nextIdx = Number(activeStep.dataset.storyIndex || 0);
          storySteps.forEach((step) => {
            step.dataset.active = String(step === activeStep);
          });

          if (storyStageLabel && activeStep.dataset.storyLabel) {
            storyStageLabel.textContent = activeStep.dataset.storyLabel;
          }

          if (nextIdx !== currentActiveIdx) {
            currentActiveIdx = nextIdx;
            storyFrames.forEach((frame, idx) => {
              gsap.to(frame, {
                opacity: idx === nextIdx ? 1 : 0,
                duration: 0.32,
                ease: 'power2.out',
                overwrite: 'auto'
              });
            });
          }
        };

        ScrollTrigger.create({
          trigger: storyGrid,
          start: 'top top+=84',
          end: () => `+=${Math.max(120, storyStepsCol.offsetHeight - storyPinCol.offsetHeight)}`,
          pin: storyPinCol,
          pinSpacing: false,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          markers: debugMarkers,
          onUpdate: (self) => {
            const targetIdx = Math.min(
              storySteps.length - 1,
              Math.max(0, Math.floor((self.progress + 0.01) * storySteps.length))
            );
            activateStep(storySteps[targetIdx]);
          }
        });
      }

      // C. Scroll Pinning Sidebar Panduan Fasilitas pada halaman fasilitas.html
      document.querySelectorAll('[data-pin-stage]').forEach((stage) => {
        const stickyCol = stage.querySelector('[data-pin-col]');
        const scrollCol = stage.querySelector('[data-pin-content]');
        if (!stickyCol || !scrollCol) return;

        ScrollTrigger.create({
          trigger: stage,
          start: 'top top+=88',
          end: () => `+=${Math.max(100, scrollCol.offsetHeight - stickyCol.offsetHeight)}`,
          pin: stickyCol,
          pinSpacing: false,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          markers: debugMarkers
        });

        const navLinks = stickyCol.querySelectorAll('[data-facility-nav]');
        const cards = scrollCol.querySelectorAll('article[id]');
        cards.forEach((card) => {
          ScrollTrigger.create({
            trigger: card,
            start: 'top center',
            end: 'bottom center',
            onToggle: ({ isActive }) => {
              if (!isActive) return;
              navLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('href') === `#${card.id}`);
              });
            }
          });
        });
      });

      return () => {
        if (horizontalTrack) gsap.set(horizontalTrack, { clearProps: 'transform' });
        if (progressBar) progressBar.style.transform = '';
        if (storyFrames && storyFrames.length) {
          storyFrames.forEach((frame, idx) => {
            frame.style.opacity = idx === 0 ? '1' : '0';
          });
        }
      };
    });

    ScrollTrigger.refresh();
  }

  function setMotionMode(mode) {
    const normalized = mode === 'full' || mode === 'reduced' ? mode : null;
    try {
      if (normalized) {
        sessionStorage.setItem(MOTION_STORAGE_KEY, normalized);
      } else {
        sessionStorage.removeItem(MOTION_STORAGE_KEY);
      }
    } catch (_) {}
    searchParams.delete('motion');
    applyAnimations();
  }

  const handleViewportChange = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);
  };

  window.addEventListener('resize', handleViewportChange, { passive: true });
  window.addEventListener('orientationchange', handleViewportChange, { passive: true });

  if (typeof reducedMediaQuery.addEventListener === 'function') {
    reducedMediaQuery.addEventListener('change', applyAnimations);
  }

  // API publik untuk inspeksi, refresh setelah filter/akordeon, dan mode pengujian eksplisit
  window.FakturaMotion = {
    getState: () => ({
      ...resolveMotionState(),
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      gsapLoaded: Boolean(window.gsap),
      scrollTriggerLoaded: Boolean(window.ScrollTrigger),
      scrollTriggersCount: ScrollTrigger.getAll().length
    }),
    setMode: setMotionMode,
    revealVisible: settleVisibleReveals,
    refresh: () => {
      settleVisibleReveals();
      ScrollTrigger.refresh();
    }
  };

  applyAnimations();

  const refreshAfterLoad = () => {
    settleVisibleReveals();
    ScrollTrigger.refresh();
  };

  if (document.readyState === 'complete') {
    window.requestAnimationFrame(refreshAfterLoad);
  } else {
    window.addEventListener('load', refreshAfterLoad, { once: true });
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshAfterLoad);
  }
}
