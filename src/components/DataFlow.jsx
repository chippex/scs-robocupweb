import { useLayoutEffect, useRef } from 'react';
import { createTimeline, stagger, svg, utils } from 'animejs';
import { EASE, prefersReducedMotion, watchVisibility } from '../motion';
import { pipelineStages } from '../content';

const BOX_W = 132;
const GAP = 37;
const Y = 18;
const BOX_H = 52;
const centre = (i) => i * (BOX_W + GAP) + BOX_W / 2;
const CYCLE = 4600;

export default function DataFlow() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    const boxes = el.querySelectorAll('.flow-box');
    const labels = el.querySelectorAll('.flow-label');
    const pulse = el.querySelector('.flow-pulse');
    const wheel = el.querySelector('.flow-wheel');
    const path = el.querySelector('.flow-route');
    const links = svg.createDrawable(el.querySelectorAll('.flow-link'));
    utils.set(links, { draw: '0 0' });
    utils.set(boxes, { opacity: 0 });
    utils.set(labels, { opacity: 0 });

    // Played once when the diagram first enters the viewport.
    const intro = createTimeline({ autoplay: false, defaults: { ease: EASE.quart } });
    intro
      .add(boxes, { opacity: [0, 1], translateY: [10, 0], duration: 700, delay: stagger(140) }, 0)
      .add(labels, { opacity: [0, 1], duration: 600, delay: stagger(140) }, 200)
      .add(links, { draw: ['0 0', '0 1'], duration: 900, delay: stagger(140), ease: EASE.draw }, 500);

    // The signal passes through each stage, then repeats quietly.
    const signal = createTimeline({ autoplay: false, loop: true, loopDelay: 1600 });
    signal
      .add(pulse, { opacity: [0, 1], duration: 160 }, 0)
      .add(pulse, { ...svg.createMotionPath(path), duration: CYCLE, ease: EASE.signal }, 0)
      .add(pulse, { opacity: [1, 0], duration: 200 }, CYCLE - 200);
    boxes.forEach((box, i) => {
      signal.add(box, { fillOpacity: [0.04, 0.2, 0.04], duration: 700, ease: EASE.soft }, Math.max((CYCLE * i) / (boxes.length - 1) - 300, 0));
    });
    signal.add(wheel, { rotate: [0, 180], duration: 1100, ease: EASE.expo }, CYCLE - 700);

    let introDone = false;
    let introStarted = false;
    let active = false;
    intro.then(() => {
      introDone = true;
      if (active) signal.play();
    });

    const stopWatching = watchVisibility(el, {
      start: () => {
        active = true;
        if (introDone) signal.play();
        else if (!introStarted) {
          introStarted = true;
          intro.play();
        }
      },
      stop: () => {
        active = false;
        signal.pause();
      },
    });

    return () => {
      stopWatching();
      intro.revert();
      signal.revert();
    };
  }, []);

  const route = `M${centre(0)} ${Y + BOX_H / 2}H${centre(3)}`;

  return (
    <figure className="flow">
      <svg ref={ref} viewBox="0 0 640 118" role="img" aria-labelledby="flow-title flow-desc">
        <title id="flow-title">How Bob responds to green markers at an intersection</title>
        <desc id="flow-desc">At a plus intersection, a single green marker only on the left means go straight, a single marker only on the right means turn right, green on the bottom-left and top-right diagonal means turn left, and markers on both sides mean a U-turn.</desc>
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
      <figcaption className="fig-caption mono">At a plus intersection, one green marker only on the left means go straight, one only on the right means turn right, the bottom-left and top-right diagonal means turn left, and markers on both sides mean a U-turn.</figcaption>
    </figure>
  );
}
