import { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import { useMotionOK } from '../motion';

export default function CountUp({ value }) {
  const ref = useRef(null);
  const completed = useRef(false);
  const enabled = useMotionOK();

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    element.textContent = String(value);
    if (!enabled || completed.current) {
      completed.current = true;
      return undefined;
    }
    let run;
    let inView = false;
    const start = () => {
      if (!inView || document.hidden || completed.current) return;
      observer.disconnect();
      completed.current = true;
      const state = { number: 0 };
      run = animate(state, {
        number: value,
        duration: 900,
        ease: 'outCubic',
        onUpdate: () => { element.textContent = String(Math.round(state.number)); },
        onComplete: () => { element.textContent = String(value); },
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      start();
    });
    observer.observe(element);
    document.addEventListener('visibilitychange', start);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', start);
      run?.revert();
      element.textContent = String(value);
    };
  }, [enabled, value]);

  return <><span ref={ref} aria-hidden="true">{value}</span><span className="visually-hidden">{value}</span></>;
}
