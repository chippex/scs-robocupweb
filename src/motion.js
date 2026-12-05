import { createContext, useContext, useLayoutEffect, useSyncExternalStore } from 'react';
import { animate, createTimeline, spring, stagger, svg, utils } from 'animejs';

// Shared motion language: one easing vocabulary and a small set of durations.
export const EASE = {
  expo: 'outExpo',
  quart: 'outQuart',
  soft: 'outCubic',
  inOut: 'inOutQuart',
  draw: 'inOutQuad',
  signal: 'linear',
};

export const TIME = { fast: 350, draw: 1400, loopDelay: 900 };

const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
export const MotionReadyContext = createContext(false);
export const useMotionReady = () => useContext(MotionReadyContext);
export const MotionPresenceContext = createContext(null);
export const useMotionPresence = () => useContext(MotionPresenceContext);
export const PlainPresence = ({ children }) => children;
const motionKey = 'scs-animations-enabled';
const listeners = new Set();
let savedPreference = null;
try {
  const saved = window.localStorage.getItem(motionKey);
  if (saved === 'on' || saved === 'off') savedPreference = saved === 'on';
} catch (error) {
  console.warn('Animation preference could not be read from browser storage.', error);
}
let siteAnimations = savedPreference ?? !motionMedia.matches;
const notifyMotion = () => listeners.forEach((listener) => listener());
motionMedia.addEventListener('change', () => {
  if (savedPreference === null) siteAnimations = !motionMedia.matches;
  notifyMotion();
});
window.addEventListener('storage', (event) => {
  if (event.key !== motionKey) return;
  savedPreference = event.newValue === 'on' ? true : event.newValue === 'off' ? false : null;
  siteAnimations = savedPreference ?? !motionMedia.matches;
  notifyMotion();
});
const subscribeMotion = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const motionOK = () => siteAnimations && !motionMedia.matches;
export const prefersReducedMotion = () => !motionOK();
export const useMotionOK = () => useSyncExternalStore(subscribeMotion, motionOK, () => false);
export const useSiteAnimations = () => {
  const enabled = useSyncExternalStore(subscribeMotion, () => siteAnimations, () => false);
  const setEnabled = (value) => {
    siteAnimations = value;
    savedPreference = value;
    try {
      window.localStorage.setItem(motionKey, value ? 'on' : 'off');
    } catch (error) {
      console.warn('Animation preference could not be saved in browser storage.', error);
    }
    notifyMotion();
  };
  return [enabled, setEnabled];
};

/**
 * Runs `start` while `el` is on screen and the tab is visible, and `stop` otherwise.
 * Used by every looping animation so nothing runs off-screen or in a hidden tab.
 */
export function watchVisibility(el, { start, stop }, threshold = 0.25) {
  let inView = false;
  let running = false;
  const sync = () => {
    const want = inView && !document.hidden;
    if (want === running) return;
    running = want;
    if (want) start();
    else stop();
  };
  const observer = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      sync();
    },
    { threshold },
  );
  observer.observe(el);
  document.addEventListener('visibilitychange', sync);
  return () => {
    observer.disconnect();
    document.removeEventListener('visibilitychange', sync);
  };
}

const drawables = new Map();

const drawIn = (el) => {
  const paths = drawables.get(el);
  const runs = [];
  if (paths?.length) {
    runs.push(animate(paths, { draw: ['0 0', '0 1'], duration: TIME.draw, delay: stagger(110), ease: EASE.draw }));
  }
  const labels = el.querySelectorAll('.fade-label');
  if (labels.length) {
    runs.push(animate(labels, { opacity: [0.6, 1], translateY: [6, 0], duration: 700, delay: stagger(100, { start: 500 }), ease: EASE.quart }));
  }
  return runs;
};

// Pulses a connection node: the dot pops and a ring expands and fades.
export const nodeFlash = (node, delay = 0) => {
  const ring = node.querySelector('i');
  const runs = [animate(node, { scale: [0, 1.7, 1], opacity: [0, 1], duration: 650, delay, ease: EASE.expo })];
  if (ring) runs.push(animate(ring, { scale: [1, 3.4], opacity: [0.55, 0], duration: 900, delay: delay + 120, ease: EASE.soft }));
  return runs;
};

// Each reveal receives its trigger element once and returns the animations it started.
const reveals = {
  mask: (el) => [
    animate(el.querySelectorAll('.mask-inner'), { opacity: [0.6, 1], translateY: [8, 0], duration: 1000, delay: stagger(90), ease: EASE.expo }),
  ],

  // Section divider: a trace draws across, then lights its junction node.
  divider: (el) => {
    const runs = drawIn(el);
    el.querySelectorAll('.rule-node').forEach((node) => runs.push(...nodeFlash(node, TIME.draw * 0.55)));
    return runs;
  },

  wipe: (el) => {
    const runs = [animate(el, { opacity: [0.6, 1], duration: 800, ease: EASE.inOut })];
    const inner = el.querySelector('.wipe-inner');
    if (inner) runs.push(animate(inner, { scale: [1.18, 1], duration: 1600, ease: EASE.expo }));
    return runs;
  },

  draw: drawIn,

};

const runHero = (root) => {
  const visual = root.querySelector('.hero-visual');
  const paths = drawables.get(visual);
  const tl = createTimeline({ defaults: { ease: EASE.expo } });

  tl.add('.hero-bg', { opacity: [0, 1], duration: 1000, ease: EASE.draw }, 0)
    .add('.hero-layout .top-meta', { opacity: [0.6, 1], duration: 700, ease: EASE.quart }, 100)
    .add('.hero-layout .headline .mask-inner', { opacity: [0.6, 1], translateY: [8, 0], duration: 1100, delay: stagger(110) }, 200)
    .add('.hero-sub', { opacity: [0.6, 1], translateY: [8, 0], duration: 600, delay: stagger(120), ease: EASE.quart }, 250)
    .add('.hero-cta .btn', { opacity: [0.6, 1], translateX: [-8, 0], duration: 700, delay: stagger(90) }, 900)
    .add(
      visual,
      {
        opacity: [0.6, 1],
        duration: 800,
        ease: EASE.inOut,
      },
      450,
    )
    .add('.hero-visual .schem-layer', { opacity: [0.6, 1], translateY: [8, 0], duration: 1100, delay: stagger(140), ease: EASE.quart }, 750);

  if (paths?.length) tl.add(paths, { draw: ['0 0', '0 1'], duration: TIME.draw, delay: stagger(60), ease: EASE.draw }, 900);

  tl.add('.hero-visual .callout', { opacity: [0.6, 1], translateX: [-8, 0], duration: 600, delay: stagger(130), ease: EASE.quart }, 1500).add(
    '.hero-visual .sensor-dot',
    { opacity: [0, 1], scale: [0.4, 1], duration: 500, delay: stagger(90), ease: EASE.expo },
    1500,
  );

  return tl;
};

export function useSiteMotion(rootRef, page) {
  const enabled = useMotionOK();
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('animations-off', !enabled);
    return () => document.documentElement.classList.remove('animations-off');
  }, [enabled]);
  // Shell: header intro and scroll progress. Runs once for the lifetime of the app.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !enabled) return undefined;

    const html = document.documentElement;
    const cleanups = [];
    let active = true;
    try {
      html.classList.add('motion-on');

      const intro = animate('.site-header .brand-lockup, .site-header .nav-item', {
        opacity: [0.6, 1],
        translateY: [-8, 0],
        duration: 600,
        delay: stagger(40, { start: 300 }),
        ease: EASE.quart,
      });
      cleanups.push(() => intro.revert());

      import('./splitBrand').then(({ splitBrand }) => {
        if (!active) return;
        const brand = root.querySelector('.brand-lockup');
        if (!brand) return;
        const splitters = splitBrand(brand);
        let hop;
        const startHop = () => {
          hop?.revert();
          hop = animate(splitters.flatMap((splitter) => splitter.chars), {
            translateY: [0, -4, 0], duration: 400, delay: stagger(20), ease: EASE.soft,
          });
        };
        brand.addEventListener('pointerenter', startHop);
        brand.addEventListener('focus', startHop);
        cleanups.push(() => {
          brand.removeEventListener('pointerenter', startHop);
          brand.removeEventListener('focus', startHop);
          hop?.revert();
          splitters.forEach((splitter) => splitter.revert());
        });
      }).catch((error) => console.error('Brand animation could not start.', error));

      const progress = root.querySelector('.scroll-progress');
      const bob = root.querySelector('.scroll-progress-bob');
      let ticking = false;
      const update = () => {
        ticking = false;
        try {
          const max = html.scrollHeight - window.innerHeight;
          const ratio = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
          if (progress) utils.set(progress, { scaleX: ratio });
          if (bob) {
            const width = bob.getBoundingClientRect().width || 14;
            bob.style.transform = `translateX(${ratio * Math.max(0, window.innerWidth - width)}px)`;
          }
        } catch (error) {
          html.classList.remove('motion-on');
          console.error('Scroll progress motion could not update.', error);
        }
      };
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(update);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      cleanups.push(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      });
      update();

      return () => {
        active = false;
        cleanups.reverse().forEach((cleanup) => cleanup());
        html.classList.remove('motion-on');
      };
    } catch (error) {
      active = false;
      html.classList.remove('motion-on');
      cleanups.reverse().forEach((cleanup) => cleanup());
      console.error('Site shell motion could not start.', error);
      return undefined;
    }
  }, [rootRef, enabled]);

  // Per page: nav indicator, reveals, hero timeline and button affordances.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !enabled) return undefined;

    const html = document.documentElement;
    const running = [];
    const arrowCleanups = [];
    let revealObserver;
    let onResize;
    let onScroll;
    let indicatorFrame = 0;
    let indicatorRun;
    let active = true;
    const track = (items) => running.push(...items.filter(Boolean));
    const cleanup = () => {
      active = false;
      revealObserver?.disconnect();
      if (onResize) window.removeEventListener('resize', onResize);
      if (onScroll) window.removeEventListener('scroll', onScroll);
      if (indicatorFrame) cancelAnimationFrame(indicatorFrame);
      indicatorRun?.pause();
      arrowCleanups.forEach((fn) => fn());
      running.forEach((animation) => animation.revert?.());
      drawables.forEach((paths) => utils.set(paths, { draw: '0 1' }));
      drawables.clear();
    };

    try {
      root.querySelectorAll('[data-reveal="draw"], [data-reveal="divider"], .hero-visual').forEach((el) => {
        const paths = svg.createDrawable(el.querySelectorAll('.draw'));
        utils.set(paths, { draw: '0 0' });
        drawables.set(el, paths);
      });

      if (root.querySelector('.hero-layout')) {
        track([runHero(root)]);
      }

      const observed = new Map();
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            try {
              revealObserver.unobserve(entry.target);
              const el = observed.get(entry.target);
              const run = reveals[el.dataset.reveal];
              if (run) track(run(el));
            } catch (error) {
              html.classList.remove('motion-on');
              console.error('A page reveal could not run.', error);
            }
          });
        },
        { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
      );
      // A fully clipped element reports no visible area, so wipes are watched through their parent.
      root.querySelectorAll('[data-reveal]').forEach((el) => {
        if (el.dataset.reveal === 'steps') return;
        const target = el.dataset.reveal === 'wipe' ? el.parentElement : el;
        observed.set(target, el);
        revealObserver.observe(target);
      });

      const steps = root.querySelector('[data-reveal="steps"]');
      if (steps) {
        const items = [...steps.querySelectorAll('[data-item]')];
        const line = animate(steps.querySelector('.steps-line'), {
          scaleX: [0, 1], duration: 1000, ease: 'linear', autoplay: false,
        });
        let frame = 0;
        const updateSteps = () => {
          frame = 0;
          if (document.hidden) return;
          const rect = steps.getBoundingClientRect();
          const progress = utils.clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0, 1);
          line.seek(progress * 1000);
          items.forEach((item, index) => item.classList.toggle('is-passed', progress >= (index + 1) / items.length));
        };
        const schedule = () => {
          if (!frame) frame = requestAnimationFrame(updateSteps);
        };
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        document.addEventListener('visibilitychange', schedule);
        schedule();
        arrowCleanups.push(() => {
          window.removeEventListener('scroll', schedule);
          window.removeEventListener('resize', schedule);
          document.removeEventListener('visibilitychange', schedule);
          if (frame) cancelAnimationFrame(frame);
          line.revert();
          items.forEach((item) => item.classList.remove('is-passed'));
        });
      }

      // The indicator lives in the shell, so its animation is deliberately not reverted with the page.
      const indicator = root.querySelector('.nav-indicator');
      const link = root.querySelector('.main-nav .nav-item[aria-current]');
      const place = (instant) => {
        if (!link || !indicator) return;
        const target = { translateX: link.offsetLeft, translateY: link.offsetTop + link.offsetHeight + 4, scaleX: link.offsetWidth, opacity: 1 };
        indicatorRun?.pause();
        if (instant) utils.set(indicator, target);
        else indicatorRun = animate(indicator, { ...target, ease: spring({ stiffness: 150, damping: 20 }) });
      };
      const scheduleIndicator = (instant) => {
        if (indicatorFrame) cancelAnimationFrame(indicatorFrame);
        indicatorFrame = requestAnimationFrame(() => {
          indicatorFrame = 0;
          place(instant);
        });
      };
      scheduleIndicator(false);
      onResize = () => scheduleIndicator(true);
      window.addEventListener('resize', onResize);
      if (document.fonts.status !== 'loaded') {
        document.fonts.ready.then(() => {
          if (active) scheduleIndicator(true);
        }).catch((error) => {
          if (active) html.classList.remove('motion-on');
          console.error('The navigation indicator could not be repositioned after fonts loaded.', error);
        });
      }

      const parallax = Array.from(root.querySelectorAll('[data-parallax]'));
      let ticking = false;
      const update = () => {
        ticking = false;
        try {
          parallax.forEach((el) => {
            const rect = el.parentElement.getBoundingClientRect();
            if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
            const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
            utils.set(el, { translateY: utils.clamp(-offset * Number(el.dataset.parallax), -40, 40) });
          });
        } catch (error) {
          html.classList.remove('motion-on');
          console.error('Parallax motion could not update.', error);
        }
      };
      onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(update);
      };
      if (parallax.length) {
        window.addEventListener('scroll', onScroll, { passive: true });
        update();
      }

      root.querySelectorAll('.btn').forEach((btn) => {
        const arrow = btn.querySelector('.btn-arrow');
        if (!arrow) return;
        let run;
        const nudge = () => {
          run?.pause();
          run = animate(arrow, { translateX: 6, duration: TIME.fast, ease: EASE.expo });
        };
        const settle = () => {
          run?.pause();
          run = animate(arrow, { translateX: 0, duration: 450, ease: EASE.soft });
        };
        btn.addEventListener('pointerenter', nudge);
        btn.addEventListener('pointerleave', settle);
        btn.addEventListener('focus', nudge);
        btn.addEventListener('blur', settle);
        arrowCleanups.push(() => {
          btn.removeEventListener('pointerenter', nudge);
          btn.removeEventListener('pointerleave', settle);
          btn.removeEventListener('focus', nudge);
          btn.removeEventListener('blur', settle);
          run?.revert();
          arrow.style.transform = '';
        });
      });

      return cleanup;
    } catch (error) {
      html.classList.remove('motion-on');
      cleanup();
      console.error('Page motion could not start.', error);
      return undefined;
    }
  }, [rootRef, page, enabled]);
}
