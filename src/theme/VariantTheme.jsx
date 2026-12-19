import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { SHOW_THEME_SWITCH } from '../content';
import './variant.css';

const ThemeContext = createContext(null);

export function ThemeSwitch() {
  const { theme, selectTheme } = useContext(ThemeContext);
  if (!SHOW_THEME_SWITCH) return null;

  return (
    <div className="theme-switcher" role="group" aria-label="Website theme">
      <button type="button" aria-label="Original theme" title="Original theme" aria-pressed={theme === 'original'} onClick={() => selectTheme('original')}>
        <Sun size={16} aria-hidden="true" />
      </button>
      <button type="button" aria-label="Dark theme" title="Dark theme" aria-pressed={theme === 'variant-1'} onClick={() => selectTheme('variant-1')}>
        <Moon size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

export default function VariantTheme({ children }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.siteTheme === 'variant-1' ? 'variant-1' : 'original');
  const variant = theme === 'variant-1';
  const [pageHidden, setPageHidden] = useState(() => document.hidden);

  const selectTheme = (next) => {
    setTheme(next);
    try {
      localStorage.setItem('scs-site-theme', next);
    } catch (error) {
      console.warn('Theme preference could not be saved in browser storage.', error);
    }
  };

  useLayoutEffect(() => {
    if (theme !== 'original') document.documentElement.dataset.siteTheme = theme;
    else delete document.documentElement.dataset.siteTheme;
    return () => { delete document.documentElement.dataset.siteTheme; };
  }, [theme]);

  useEffect(() => {
    if (!variant) return undefined;
    const syncVisibility = () => setPageHidden(document.hidden);
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, [variant]);

  useEffect(() => {
    if (!variant) return undefined;
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let target = null;
    let frame = 0;
    let x = 0;
    let y = 0;
    const clear = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      if (target) {
        target.style.removeProperty('--dark-x');
        target.style.removeProperty('--dark-y');
      }
      target = null;
    };
    const move = (event) => {
      if (!pointer.matches || reduced.matches || document.documentElement.classList.contains('animations-off')) {
        clear();
        return;
      }
      const surface = event.target.closest('.hero-visual, .home-study, .panel-spec, .demo, .faq-item');
      if (surface !== target) {
        clear();
        target = surface;
      }
      if (!target) return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = target.getBoundingClientRect();
        target.style.setProperty('--dark-x', `${x - rect.left}px`);
        target.style.setProperty('--dark-y', `${y - rect.top}px`);
      });
    };
    const leave = (event) => {
      if (!event.relatedTarget) clear();
    };
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerout', leave);
    reduced.addEventListener('change', clear);
    pointer.addEventListener('change', clear);
    return () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerout', leave);
      reduced.removeEventListener('change', clear);
      pointer.removeEventListener('change', clear);
      clear();
    };
  }, [variant]);

  return (
    <ThemeContext.Provider value={{ theme, selectTheme }}>
      {variant && (
        <div className="theme-atmosphere" aria-hidden="true" data-paused={pageHidden ? 'true' : undefined}>
          <div className="atmosphere-aurora atmosphere-aurora-one" />
          <div className="atmosphere-aurora atmosphere-aurora-two" />
          <div className="atmosphere-particles" />
          <div className="atmosphere-circuit">
            <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" focusable="false">
              <path d="M0 180H240L280 220H460M1200 530H960L920 490H760M0 630H140L180 590H290" />
              <circle cx="280" cy="220" r="3" />
              <circle cx="460" cy="220" r="3" />
              <circle cx="920" cy="490" r="3" />
              <circle cx="180" cy="590" r="3" />
            </svg>
          </div>
        </div>
      )}
      {children}
    </ThemeContext.Provider>
  );
}
