import { useLayoutEffect } from 'react';
import { animate, createTimeline, stagger, svg, utils } from 'animejs';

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

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

const WIPE_FROM = {
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
  up: 'inset(100% 0% 0% 0%)',
  down: 'inset(0% 0% 100% 0%)',
};

const drawables = new Map();

const drawIn = (el) => {
  const paths = drawables.get(el);
  const runs = [];
  if (paths?.length) {
    runs.push(animate(paths, { draw: ['0 0', '0 1'], duration: TIME.draw, delay: stagger(110), ease: EASE.draw }));
  }
  const labels = el.querySelectorAll('.fade-label');
  if (labels.length) {
    runs.push(animate(labels, { opacity: [0, 1], translateY: [6, 0], duration: 700, delay: stagger(100, { start: 500 }), ease: EASE.quart }));
  }
  const bars = el.querySelectorAll('.bar');
  if (bars.length) {
    runs.push(animate(bars, { scaleY: [0, 1], duration: 900, delay: stagger(80, { start: 700 }), ease: EASE.expo }));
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
    animate(el.querySelectorAll('.mask-inner'), { translateY: ['110%', '0%'], duration: 1000, delay: stagger(90), ease: EASE.expo }),
  ],

  // Section divider: a trace draws across, then lights its junction node.
  divider: (el) => {
    const runs = drawIn(el);
    el.querySelectorAll('.rule-node').forEach((node) => runs.push(...nodeFlash(node, TIME.draw * 0.55)));
    return runs;
  },

  wipe: (el) => {
    const runs = [animate(el, { clipPath: [WIPE_FROM[el.dataset.from] || WIPE_FROM.left, 'inset(0% 0% 0% 0%)'], duration: 1200, ease: EASE.inOut })];
    const inner = el.querySelector('.wipe-inner');
    if (inner) runs.push(animate(inner, { scale: [1.18, 1], duration: 1600, ease: EASE.expo }));
    return runs;
  },

  draw: drawIn,
  chart: drawIn,

  // Development log: a trace runs left to right and each step node lights as it arrives.
  steps: (el) => {
    const items = el.querySelectorAll('[data-item]');
    const total = 1500;
    const runs = [animate(el.querySelector('.steps-line'), { scaleX: [0, 1], duration: total, ease: EASE.draw })];
    items.forEach((item, i) => {
      const at = ((total * i) / Math.max(items.length - 1, 1)) * 0.9;
      runs.push(animate(item, { opacity: [0, 1], translateY: [14, 0], duration: 700, delay: at, ease: EASE.quart }));
      const node = item.querySelector('.step-node');
      if (node) runs.push(...nodeFlash(node, at));
    });
    return runs;
  },
};

const runHero = (root) => {
  const visual = root.querySelector('.hero-visual');
  const paths = drawables.get(visual);
  const tl = createTimeline({ defaults: { ease: EASE.expo } });

  tl.add('.hero-bg', { opacity: [0, 1], duration: 1000, ease: EASE.draw }, 0)
    .add('.hero-layout .top-meta', { opacity: [0, 1], duration: 700, ease: EASE.quart }, 100)
    .add('.hero-layout .headline .mask-inner', { translateY: ['110%', '0%'], duration: 1100, delay: stagger(110) }, 200)
    .add('.hero-sub', { opacity: [0, 1], translateY: [14, 0], duration: 900, delay: stagger(120), ease: EASE.quart }, 700)
    .add('.hero-cta > *', { opacity: [0, 1], translateX: [-16, 0], duration: 700, delay: stagger(90) }, 900)
    .add(
      visual,
      {
        clipPath: ['polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%, 0% 100%)', 'polygon(0% 0%, 100% 0%, 100% 90%, 90% 100%, 0% 100%)'],
        duration: 1300,
        ease: EASE.inOut,
      },
      450,
    )
    .add('.hero-visual .schem-layer', { opacity: [0, 1], translateY: [18, 0], duration: 1100, delay: stagger(140), ease: EASE.quart }, 750);

  if (paths?.length) tl.add(paths, { draw: ['0 0', '0 1'], duration: TIME.draw, delay: stagger(60), ease: EASE.draw }, 900);

  tl.add('.hero-visual .callout', { opacity: [0, 1], translateX: [-10, 0], duration: 600, delay: stagger(130), ease: EASE.quart }, 1500).add(
    '.hero-visual .sensor-dot',
    { opacity: [0, 1], scale: [0.4, 1], duration: 500, delay: stagger(90), ease: EASE.expo },
    1500,
  );

  return tl;
};

export function useSiteMotion(rootRef, page) {
  // Shell: header intro and scroll progress. Runs once for the lifetime of the app.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;

    const html = document.documentElement;
    const cleanups = [];
    try {
      html.classList.add('motion-on');

      const intro = animate('.site-header .brand-lockup, .site-header .nav-item', {
        opacity: [0, 1],
        translateY: [-8, 0],
        duration: 600,
        delay: stagger(40, { start: 300 }),
        ease: EASE.quart,
      });
      cleanups.push(() => intro.revert());

      const progress = root.querySelector('.scroll-progress');
      let ticking = false;
      const update = () => {
        ticking = false;
        try {
          const max = html.scrollHeight - window.innerHeight;
          if (progress) utils.set(progress, { scaleX: max > 0 ? window.scrollY / max : 0 });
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
      cleanups.push(() => window.removeEventListener('scroll', onScroll));
      update();

      return () => {
        cleanups.reverse().forEach((cleanup) => cleanup());
        html.classList.remove('motion-on');
      };
    } catch (error) {
      html.classList.remove('motion-on');
      cleanups.reverse().forEach((cleanup) => cleanup());
      console.error('Site shell motion could not start.', error);
      return undefined;
    }
  }, [rootRef]);

  // Per page: nav indicator, reveals, hero timeline and button affordances.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;

    const html = document.documentElement;
    const running = [];
    const arrowCleanups = [];
    let revealObserver;
    let onResize;
    let onScroll;
    let active = true;
    const track = (items) => running.push(...items.filter(Boolean));
    const cleanup = () => {
      active = false;
      revealObserver?.disconnect();
      if (onResize) window.removeEventListener('resize', onResize);
      if (onScroll) window.removeEventListener('scroll', onScroll);
      arrowCleanups.forEach((fn) => fn());
      running.forEach((animation) => animation.revert?.());
      drawables.clear();
    };

    try {
      root.querySelectorAll('[data-reveal="draw"], [data-reveal="chart"], [data-reveal="divider"], .hero-visual').forEach((el) => {
        const paths = svg.createDrawable(el.querySelectorAll('.draw'));
        utils.set(paths, { draw: '0 0' });
        drawables.set(el, paths);
      });

      if (root.querySelector('.hero-layout')) track([runHero(root)]);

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
        const target = el.dataset.reveal === 'wipe' ? el.parentElement : el;
        observed.set(target, el);
        revealObserver.observe(target);
      });

      // The indicator lives in the shell, so its animation is deliberately not reverted with the page.
      const indicator = root.querySelector('.nav-indicator');
      const link = root.querySelector('.main-nav .nav-item[aria-current]');
      const place = (instant) => {
        if (!link || !indicator) return;
        const target = { translateX: link.offsetLeft, translateY: link.offsetTop + link.offsetHeight + 4, width: link.offsetWidth, opacity: 1 };
        if (instant) utils.set(indicator, target);
        else animate(indicator, { ...target, duration: 650, ease: EASE.expo });
      };
      place(false);
      onResize = () => place(true);
      window.addEventListener('resize', onResize);
      document.fonts.ready.then(() => {
        if (active) place(true);
      }).catch((error) => {
        if (active) html.classList.remove('motion-on');
        console.error('The navigation indicator could not be repositioned after fonts loaded.', error);
      });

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
        const nudge = () => animate(arrow, { translateX: 6, duration: TIME.fast, ease: EASE.expo });
        const settle = () => animate(arrow, { translateX: 0, duration: 450, ease: EASE.soft });
        btn.addEventListener('pointerenter', nudge);
        btn.addEventListener('pointerleave', settle);
        btn.addEventListener('focus', nudge);
        btn.addEventListener('blur', settle);
        arrowCleanups.push(() => {
          btn.removeEventListener('pointerenter', nudge);
          btn.removeEventListener('pointerleave', settle);
          btn.removeEventListener('focus', nudge);
          btn.removeEventListener('blur', settle);
        });
      });

      return cleanup;
    } catch (error) {
      html.classList.remove('motion-on');
      cleanup();
      console.error('Page motion could not start.', error);
      return undefined;
    }
  }, [rootRef, page]);
}
