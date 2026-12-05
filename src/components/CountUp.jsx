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
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || document.hidden) return;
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
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      run?.revert();
      element.textContent = String(value);
    };
  }, [enabled, value]);

  return <><span ref={ref} aria-hidden="true">{value}</span><span className="visually-hidden">{value}</span></>;
}
