import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { motionOK, useMotionOK, watchVisibility } from '../motion';

export default function RobotSchematic() {
  const ref = useRef(null);
  const actionRuns = useRef([]);
  const enabled = useMotionOK();
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 620px)').matches);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 620px)');
    const update = () => setMobile(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  // TODO(team): Update these callouts when the build measurements are recorded.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return undefined;
    const sweep = animate(el.querySelector('.scan-beam'), {
      translateX: [0, 150],
      duration: 2600,
      delay: 2400,
      ease: 'inOutSine',
      alternate: true,
      loop: true,
      autoplay: false,
    });
    const stopWatching = watchVisibility(el, { start: () => sweep.play(), stop: () => sweep.pause() }, 0.3);
    return () => {
      stopWatching();
      sweep.revert();
    };
  }, [enabled]);

  const activate = useCallback(() => {
    actionRuns.current.forEach((run) => run.revert());
    const element = ref.current;
    if (!element || !motionOK()) return;
    const runs = [
      animate(element.querySelectorAll('.sensor-dot'), {
        opacity: [1, 0.15, 1],
        duration: 500,
        loop: 3,
        ease: 'linear',
      }),
    ];
    runs.push(animate(element.querySelectorAll('.schem-wheel'), {
      rotate: [0, 360],
      duration: 1500,
      ease: 'linear',
    }));
    actionRuns.current = runs;
  }, []);

  useEffect(() => {
    if (!enabled) {
      actionRuns.current.forEach((run) => run.revert());
      actionRuns.current = [];
    }
  }, [enabled]);

  useEffect(() => () => {
    actionRuns.current.forEach((run) => run.revert());
    actionRuns.current = [];
  }, []);

  return (
    <div className="schematic-wrap">
    <svg
      ref={ref}
      className="schematic"
      viewBox={mobile ? '0 0 390 520' : '0 0 640 560'}
      role="img"
      aria-labelledby="schem-title"
      aria-describedby="schem-desc"
    >
      <title id="schem-title">Concept drawing of Bob the Build</title>
      <desc id="schem-desc">
        A not-to-scale sketch showing Bob’s hub, colour sensors on the bottom, drive wheels and chassis. At an intersection, green only on the left means go straight, green only on the right means turn right, green on the bottom-left and top-right diagonal means turn left, and no green means go straight. Other marker patterns are to be added.
      </desc>

      <g className="schem-desktop">
      <g className="schem-layer schem-grid">
        <g data-parallax="0.05">
          {Array.from({ length: 11 }, (_, i) => (
            <path key={`v${i}`} d={`M${i * 64} 0V560`} />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <path key={`h${i}`} d={`M0 ${i * 70}H640`} />
          ))}
        </g>
      </g>

      <g className="schem-layer">
        <g data-parallax="-0.03">
          <path className="draw schem-axis" d="M260 40V520" />
          <path className="draw schem-mark" d="M20 20H48M20 20V48M620 540H592M620 540V512" />
        </g>
      </g>

      <g className="schem-layer">
        <path className="draw schem-body" d="M150 150H370L390 170V420H130V170Z" />
        <path className="draw schem-body schem-wheel" d="M100 280H130V380H100Z" />
        <path className="draw schem-body schem-wheel" d="M390 280H420V380H390Z" />
        <path className="draw schem-body" d="M200 230H320V320H200Z" />
        <path className="draw schem-detail" d="M215 230V218M235 230V218M255 230V218M275 230V218M295 230V218" />
        <path className="draw schem-detail" d="M130 500H390M130 492V508M390 492V508" />
      </g>

      <g className="schem-layer">
        <path className="schem-track" d="M170 60H350" />
        <path className="scan-beam" d="M180 78V120" />
        <text className="dim mono-label" x="100" y="42">LEFT ONLY: STRAIGHT · RIGHT ONLY: RIGHT</text>
        <text className="dim mono-label" x="100" y="58">DIAGONAL: LEFT · NO GREEN: STRAIGHT</text>
      </g>

      <g className="schem-layer">
        {[215, 252, 289].map((x) => (
          <rect key={x} className="sensor-dot" x={x} y="120" width="12" height="12" />
        ))}
      </g>

      <g className="schem-layer">
        <path className="draw schem-call" d="M295 126L340 90H440" />
        <path className="draw schem-call" d="M320 275H440" />
        <path className="draw schem-call" d="M410 340H440" />
        <path className="draw schem-call" d="M388 400L420 420H440" />
      </g>

      <g className="mono-text">
        <g className="callout">
          <text x="450" y="94">01 LINE SENSORS</text>
          <text x="450" y="108" className="sub">details not recorded</text>
        </g>
        <g className="callout">
          <text x="450" y="279">02 SPIKE PRIME HUB</text>
          <text x="450" y="293" className="sub">position illustrative</text>
        </g>
        <g className="callout">
          <text x="450" y="344">03 DRIVE WHEELS</text>
          <text x="450" y="358" className="sub">details not recorded</text>
        </g>
        <g className="callout">
          <text x="450" y="424">04 CHASSIS</text>
          <text x="450" y="438" className="sub">layout illustrative</text>
        </g>
        <text className="callout dim" x="260" y="532" textAnchor="middle">SIZE NOT RECORDED</text>
      </g>
      </g>

      <g className="schem-mobile">
        <g className="schem-layer schem-grid">
          {Array.from({ length: 7 }, (_, i) => <path key={`mv${i}`} d={`M${i * 64} 0V300`} />)}
          {Array.from({ length: 5 }, (_, i) => <path key={`mh${i}`} d={`M0 ${i * 64}H390`} />)}
        </g>
        <path className="schem-track" d="M90 42H300" />
        <g className="schem-layer">
          <g transform="translate(49 4) scale(0.55)">
            <path className="draw schem-body" d="M150 150H370L390 170V420H130V170Z" />
            <path className="draw schem-body schem-wheel" d="M100 280H130V380H100Z" />
            <path className="draw schem-body schem-wheel" d="M390 280H420V380H390Z" />
            <path className="draw schem-body" d="M200 230H320V320H200Z" />
            <path className="draw schem-detail" d="M215 230V218M235 230V218M255 230V218M275 230V218M295 230V218" />
            <path className="draw schem-mark" d="M215 120H301" />
            {[215, 252, 289].map((x) => <rect key={x} className="sensor-dot" x={x} y="120" width="12" height="12" />)}
          </g>
        </g>
        <g className="schem-mobile-label mono-text">
          <text className="schem-mobile-title" x="14" y="282">01 LINE SENSORS</text>
          <text className="schem-mobile-sub" x="14" y="306">Colour sensors, underneath</text>
          <text className="schem-mobile-title" x="14" y="330">02 SPIKE PRIME HUB</text>
          <text className="schem-mobile-sub" x="14" y="354">Position illustrative</text>
          <text className="schem-mobile-title" x="14" y="378">03 DRIVE WHEELS</text>
          <text className="schem-mobile-sub" x="14" y="402">Details not recorded</text>
          <text className="schem-mobile-title" x="14" y="426">04 CHASSIS</text>
          <text className="schem-mobile-sub" x="14" y="450">Layout illustrative</text>
          <text className="schem-mobile-sub schem-mobile-rule" x="14" y="474">LEFT ONLY: STRAIGHT · RIGHT ONLY: RIGHT</text>
          <text className="schem-mobile-sub schem-mobile-rule" x="14" y="498">DIAGONAL: LEFT · NO GREEN: STRAIGHT</text>
        </g>
      </g>
    </svg>
    <button className="schematic-action" type="button" aria-label="Make Bob's sensors flash" onClick={activate} />
    </div>
  );
}
