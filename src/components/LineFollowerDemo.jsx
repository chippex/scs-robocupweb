import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { prefersReducedMotion, watchVisibility } from '../motion';

const PATH = 'M24 210C120 210 150 80 250 80S380 200 470 200S560 90 616 90';
const JUNCTIONS = [0.3, 0.68];

export default function LineFollowerDemo() {
  const wrapRef = useRef(null);
  const pathRef = useRef(null);
  const robotRef = useRef(null);
  const scanRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const readoutRef = useRef(null);
  const markerRefs = useRef([]);
  const animRef = useRef(null);
  const visible = useRef(false);
  const wantPlaying = useRef(!prefersReducedMotion());
  const [playing, setPlaying] = useState(!prefersReducedMotion());

  const sync = () => {
    const run = visible.current && wantPlaying.current && !document.hidden;
    if (run) animRef.current?.play();
    else animRef.current?.pause();
  };

  useEffect(() => {
    const path = pathRef.current;
    const total = path.getTotalLength();
    const state = { t: prefersReducedMotion() ? 0.42 : 0 };
    const junctionAt = JUNCTIONS.map((f) => f * total);
    junctionAt.forEach((l, i) => {
      const p = path.getPointAtLength(l);
      markerRefs.current[i].setAttribute('transform', `translate(${p.x} ${p.y})`);
    });

    const place = (t) => {
      const l = t * total;
      const p = path.getPointAtLength(l);
      const behind = path.getPointAtLength(Math.max(l - 3, 0));
      const ahead = path.getPointAtLength(Math.min(l + 40, total));
      const tangent = (Math.atan2(p.y - behind.y, p.x - behind.x) * 180) / Math.PI;
      const lookAhead = (Math.atan2(ahead.y - p.y, ahead.x - p.x) * 180) / Math.PI;
      const turn = lookAhead - tangent;
      // Small steering corrections around the line, purely illustrative.
      const wobble = Math.sin(l / 22) * 3;

      robotRef.current.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${tangent + wobble})`);
      scanRef.current.setAttribute('transform', `translate(${26 + 10 * Math.abs(Math.sin(l / 14))} 0)`);

      const dir = turn > 6 ? 'right' : turn < -6 ? 'left' : 'straight';
      leftRef.current.classList.toggle('is-lit', dir === 'left');
      rightRef.current.classList.toggle('is-lit', dir === 'right');
      readoutRef.current.textContent =
        dir === 'straight' ? 'Demo: Bob follows a centred line' : dir === 'left' ? 'Demo: Bob steers left toward the line' : 'Demo: Bob steers right toward the line';
      junctionAt.forEach((at, i) => markerRefs.current[i].classList.toggle('is-near', Math.abs(l - at) < 34));
    };

    place(state.t);
    animRef.current = animate(state, {
      t: 1,
      duration: 12000,
      delay: 1800,
      ease: 'linear',
      loop: true,
      autoplay: false,
      onUpdate: () => place(state.t),
    });

    const stopWatching = watchVisibility(
      wrapRef.current,
      {
        start: () => {
          visible.current = true;
          sync();
        },
        stop: () => {
          visible.current = false;
          sync();
        },
      },
      0.3,
    );

    return () => {
      stopWatching();
      animRef.current.revert();
    };
  }, []);

  const toggle = () => {
    wantPlaying.current = !playing;
    setPlaying(!playing);
    sync();
  };

  return (
    <div className="demo" ref={wrapRef}>
      <div data-reveal="draw">
        <svg viewBox="0 0 640 280" className="demo-svg" role="img" aria-labelledby="demo-title demo-desc">
          <title id="demo-title">Conceptual illustration of a robot following a line</title>
          <desc id="demo-desc">A small block representing a robot travels along a curved line past two intersection markers while two sensor markers light up to show which way the line is drifting.</desc>
          <path className="draw demo-grid" d="M0 140H640M0 70H640M0 210H640M160 0V280M320 0V280M480 0V280" />
          <path ref={pathRef} className="draw demo-line" d={PATH} />
          {JUNCTIONS.map((f, i) => (
            <g key={f} ref={(el) => (markerRefs.current[i] = el)} className="demo-junction">
              <circle r="13" />
              <path d="M-19 0H19M0 -19V19" />
            </g>
          ))}
          <g ref={robotRef}>
            <rect className="demo-body" x="-18" y="-11" width="36" height="22" />
            <rect ref={leftRef} className="demo-sensor" x="16" y="-10" width="7" height="7" />
            <rect ref={rightRef} className="demo-sensor" x="16" y="3" width="7" height="7" />
            <path ref={scanRef} className="demo-scan" d="M0 -14V14" />
          </g>
          <text className="fade-label demo-label" x="24" y="40">A DEMO OF THE IDEA, NOT A RECORDING OF BOB</text>
        </svg>
      </div>
      <div className="demo-bar">
        <p className="demo-readout" ref={readoutRef} aria-live="off" />
        <button type="button" className="btn" onClick={toggle} aria-pressed={playing}>
          {playing ? 'Pause line-follow demo' : 'Play line-follow demo'}
        </button>
      </div>
    </div>
  );
}
