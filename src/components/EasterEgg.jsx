import { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import { useMotionOK } from '../motion';
import BobIcon from './BobIcon';

export default function EasterEgg({ id, onFinish }) {
  const ref = useRef(null);
  const reducedMotion = !useMotionOK();

  useEffect(() => {
    if (reducedMotion) {
      const timeout = window.setTimeout(onFinish, 2200);
      return () => window.clearTimeout(timeout);
    }

    const run = animate(ref.current, {
      translateX: [-48, window.innerWidth + 48],
      duration: 2500,
      ease: 'inOutSine',
      onComplete: onFinish,
    });
    return () => run.revert();
  }, [id, onFinish, reducedMotion]);

  if (reducedMotion) {
    return <div className="easter-toast" aria-live="polite">Bob says hi.</div>;
  }

  return (
    <div ref={ref} className="easter-bob" aria-hidden="true">
      <BobIcon />
    </div>
  );
}
