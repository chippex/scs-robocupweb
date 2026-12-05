import { useLayoutEffect, useRef } from 'react';
import { createTimeline } from 'animejs';
import { EASE, useMotionOK, watchVisibility } from '../motion';
import { greenCases } from '../content';

const SCENE_W = 200;
const LINE_X = 100;
const JUNCTION_Y = 70;
const START_Y = 190;
const SENSE_Y = 120;

const ROUTES = {
  none: `M${LINE_X} ${START_Y}V0`,
  left: `M${LINE_X} ${START_Y}V0`,
  right: `M${LINE_X} ${START_Y}V${JUNCTION_Y}H166`,
  diagonal: `M${LINE_X} ${START_Y}V${JUNCTION_Y}H34`,
  both: `M${LINE_X - 9} ${START_Y}V${SENSE_Y - 6}A9 9 0 0 1 ${LINE_X + 9} ${SENSE_Y - 6}V${START_Y}`,
};

function moves(id, tl, robot, turn, at) {
  const x = LINE_X;
  const direction = id === 'diagonal' ? -1 : id === 'right' ? 1 : 0;
  if (direction === 0) {
    tl.add(robot, { translateY: [SENSE_Y, 0], duration: 1500, ease: EASE.quart }, at);
    return at + 1500;
  }
  tl.add(robot, { translateY: [SENSE_Y, JUNCTION_Y], duration: 800, ease: EASE.quart }, at)
    .add(turn, { rotate: [0, direction * 90], duration: 600, ease: EASE.expo }, at + 750)
    .add(robot, { translateX: [x, x + direction * 62], duration: 1000, ease: EASE.quart }, at + 1300);
  return at + 2300;
}

export default function GreenSignals() {
  const ref = useRef(null);
  const enabled = useMotionOK();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return undefined;

    const scenes = el.querySelectorAll('.gs-scene');

    // Each scene runs on its own offset so the three cases never move in lockstep.
    const loop = createTimeline({ autoplay: false, loop: true, loopDelay: 1400 });
    scenes.forEach((scene, i) => {
      const id = greenCases[i].id;
      const robot = scene.querySelector('.gs-robot');
      const turn = scene.querySelector('.gs-turn');
      const x = LINE_X;
      const t0 = i * 450;
      loop
        .add(robot, { opacity: [0, 1], duration: 300 }, t0)
        .add(turn, { rotate: [0, 0], duration: 1 }, t0)
        .add(robot, { translateX: [x, x], translateY: [START_Y, SENSE_Y], duration: 1500, ease: EASE.soft }, t0);
      const end = moves(id, loop, robot, turn, t0 + 1700);
      loop.add(robot, { opacity: [1, 0], duration: 350 }, end + 500);
    });

    const stopWatching = watchVisibility(el, {
      start: () => loop.play(),
      stop: () => loop.pause(),
    });

    return () => {
      stopWatching();
      loop.revert();
    };
  }, [enabled]);

  return (
    <figure className="gs">
      <ol ref={ref} className="gs-cases">
        {greenCases.map(({ id, label, action }, i) => (
          <li key={id}>
            <svg
              viewBox={`0 0 ${SCENE_W} 200`}
              role="img"
              aria-labelledby={`gs-${id}-title gs-${id}-desc`}
            >
              <title id={`gs-${id}-title`}>Case 0{i + 1}: {label}</title>
              <desc id={`gs-${id}-desc`}>
                Bob enters the intersection from the bottom. {label}. The dashed route shows Bob’s action: {action.toLowerCase()}.
              </desc>
              <g className="gs-scene">
                <rect className="gs-bg" width={SCENE_W} height="200" />
                <path className="gs-line" d={`M${LINE_X} 200V0`} />
                <path className="gs-line" d={`M0 ${JUNCTION_Y}H${SCENE_W}`} />
                <path className="gs-route" d={ROUTES[id]} transform="translate(0 0)" />
                {(id === 'left' || id === 'diagonal') && (
                  <rect className="gs-green gs-marker" x={LINE_X - 30} y="92" width="22" height="22" />
                )}
                {id === 'right' && (
                  <rect className="gs-green gs-marker" x={LINE_X + 8} y="92" width="22" height="22" />
                )}
                {id === 'diagonal' && (
                  <rect className="gs-green gs-marker" x={LINE_X + 8} y="20" width="22" height="22" />
                )}
                <g className="gs-robot" style={{ transform: `translate(${LINE_X}px, ${START_Y}px)` }}>
                  <g className="gs-turn">
                    <rect className="gs-body" x="-13" y="-18" width="26" height="36" />
                    <rect className="gs-wheel" x="-17" y="-8" width="4" height="16" />
                    <rect className="gs-wheel" x="13" y="-8" width="4" height="16" />
                    <rect className="gs-sensor" x="-8" y="-22" width="5" height="5" />
                    <rect className="gs-sensor" x="3" y="-22" width="5" height="5" />
                  </g>
                </g>
              </g>
            </svg>
            <span className="mono">Case 0{i + 1}</span>
            <strong>{label}</strong>
            <span className="gs-action">→ {action}</span>
          </li>
        ))}
      </ol>
      <figcaption className="fig-caption mono">
        Each case label and action appears directly below its diagram.
      </figcaption>
    </figure>
  );
}
