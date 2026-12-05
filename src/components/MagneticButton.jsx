import { useRef, useState } from 'react';
import { useMotionOK, useMotionReady } from '../motion';

export default function MagneticButton({ children }) {
  const [MotionButton, setMotionButton] = useState(null);
  const ref = useRef(null);
  const enabled = useMotionOK();
  const ready = useMotionReady();
  const load = () => {
    if (!enabled || !ready || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    import('./MagneticMotion').then(({ default: component }) => {
      if (ref.current?.isConnected && !ref.current.contains(document.activeElement)) {
        setMotionButton(() => component);
      }
    }).catch((error) => console.error('Magnetic button motion could not be loaded.', error));
  };
  if (MotionButton) return <MotionButton>{children}</MotionButton>;
  return <span ref={ref} className="magnetic-button" onPointerEnter={load}>{children}</span>;
}
