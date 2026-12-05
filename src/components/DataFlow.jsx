import { useLayoutEffect, useRef } from 'react';
import { createTimeline, svg } from 'animejs';
import { EASE, useMotionOK, watchVisibility } from '../motion';
import { pipelineStages } from '../content';

const BOX_W = 132;
const GAP = 37;
const Y = 18;
const BOX_H = 52;
const centre = (i) => i * (BOX_W + GAP) + BOX_W / 2;
const CYCLE = 4600;

export default function DataFlow() {
  const ref = useRef(null);
  const enabled = useMotionOK();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return undefined;

    const pulse = el.querySelector('.flow-pulse');
    const wheel = el.querySelector('.flow-wheel');
    const path = el.querySelector('.flow-route');

    // The signal passes through each stage, then repeats quietly.
    const signal = createTimeline({ autoplay: false, loop: true, loopDelay: 1600 });
    signal
      .add(pulse, { opacity: [0, 1], duration: 160 }, 0)
      .add(pulse, { ...svg.createMotionPath(path), duration: CYCLE, ease: EASE.signal }, 0)
      .add(pulse, { opacity: [1, 0], duration: 200 }, CYCLE - 200);
    signal.add(wheel, { rotate: [0, 180], duration: 1100, ease: EASE.expo }, CYCLE - 700);

    const stopWatching = watchVisibility(el, {
      start: () => signal.play(),
      stop: () => signal.pause(),
    });

    return () => {
      stopWatching();
      signal.revert();
    };
  }, [enabled]);

  const route = `M${centre(0)} ${Y + BOX_H / 2}H${centre(3)}`;

  return (
    <figure className="flow">
      <svg ref={ref} viewBox="0 0 640 118" role="img" aria-labelledby="flow-title flow-desc">
        <title id="flow-title">From sensing the line to movement</title>
        <desc id="flow-desc">Sensors read the line, processing determines a response, and motor control sets the speeds that move the robot.</desc>
        <path className="flow-route" d={route} fill="none" />
        {[0, 1, 2].map((i) => (
          <path key={i} className="flow-link draw" d={`M${i * (BOX_W + GAP) + BOX_W} ${Y + BOX_H / 2}H${(i + 1) * (BOX_W + GAP)}`} />
        ))}
        {pipelineStages.map(({ id, label, note }, i) => (
          <g key={id}>
            <rect className="flow-box" x={i * (BOX_W + GAP)} y={Y} width={BOX_W} height={BOX_H} />
            <g className="flow-label mono-text">
              <text x={centre(i)} y={Y + BOX_H / 2 + 4} textAnchor="middle">{label.toUpperCase()}</text>
              <text x={centre(i)} y={Y + BOX_H + 22} textAnchor="middle" className="sub">{note}</text>
            </g>
          </g>
        ))}
        <g transform={`translate(${centre(3) + 46} ${Y + 12})`}>
          <g className="flow-wheel">
            <circle r="7" />
            <path d="M-7 0H7M0 -7V7" />
          </g>
        </g>
        <circle className="flow-pulse" r="4" />
      </svg>
      <figcaption className="fig-caption mono">A simplified view of line following, from sensor readings to movement.</figcaption>
    </figure>
  );
}
