import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { prefersReducedMotion } from '../motion';

export default function CheckpointDemo() {
  const [lost, setLost] = useState(false);
  const robot = useRef(null);
  useEffect(() => {
    if (!lost || prefersReducedMotion()) return undefined;
    const run = animate(robot.current, { translateX: [80, 0], duration: 900, ease: 'outCubic' });
    return () => run.revert();
  }, [lost]);
  return (
    <div className="checkpoint-demo">
      <h4>What if Bob loses the line?</h4>
      <p>Illustration, not a real course.</p>
      <svg viewBox="0 0 400 110" role="img" aria-label="A row of tiles, with a start checkpoint and another checkpoint">
        <path className="checkpoint-tiles" d="M1 10H399V80H1ZM100 10V80M200 10V80M300 10V80" />
        <path className="checkpoint-line" d="M1 45H399" />
        <text x="50" y="100" textAnchor="middle">START / CHECKPOINT</text>
        <text x="250" y="100" textAnchor="middle">CHECKPOINT</text>
        <g transform={lost && !prefersReducedMotion() ? 'translate(250 45)' : 'translate(330 45)'}>
          <rect ref={robot} className="gs-body" x="-14" y="-10" width="28" height="20" />
        </g>
      </svg>
      <div className="choice-list">
        <button type="button" className="btn" onClick={() => setLost(true)}>Make Bob lose the line</button>
        <button type="button" className="btn" onClick={() => setLost(false)}>Reset</button>
      </div>
      <p aria-live="polite">{lost ? 'Bob returns to the last checkpoint.' : 'Bob has passed the checkpoint.'}</p>
    </div>
  );
}
