import { useEffect } from 'react';
import { m, useMotionValue, useSpring } from 'motion/react';
import { useMotionOK, useMotionReady } from '../motion';

export default function MagneticMotion({ children }) {
  const enabled = useMotionOK();
  const ready = useMotionReady();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 350, damping: 25 });
  const springY = useSpring(y, { stiffness: 350, damping: 25 });
  useEffect(() => {
    if (!enabled) {
      x.jump(0);
      y.jump(0);
      springX.jump(0);
      springY.jump(0);
    }
  }, [enabled, x, y, springX, springY]);
  const reset = () => { x.set(0); y.set(0); };
  const onMove = (event) => {
    if (!enabled || !ready || !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
        event.currentTarget.contains(document.activeElement)) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(Math.max(-6, Math.min(6, (event.clientX - rect.left - rect.width / 2) * 0.1)));
    y.set(Math.max(-6, Math.min(6, (event.clientY - rect.top - rect.height / 2) * 0.1)));
  };
  return (
    <m.span className="magnetic-button" style={{ x: springX, y: springY }}
      onPointerMove={onMove} onPointerLeave={reset}
      onFocusCapture={() => { x.jump(0); y.jump(0); springX.jump(0); springY.jump(0); }}>
      {children}
    </m.span>
  );
}
