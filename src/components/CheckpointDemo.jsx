import { useEffect, useRef, useState } from 'react';
import { createTimeline } from 'animejs';
import { useMotionOK } from '../motion';

const CHECKPOINT = 0.35;
const LOSS_POINT = 0.58;
const STEP_LABELS = ['Follow the line past checkpoint 2', 'Lose the line', 'Return to checkpoint 2', 'Continue from the checkpoint'];
const STEP_STATUS = [
  'Bob follows the line and passes checkpoint 2.',
  'Line lost. Bob has made no progress.',
  'No progress. Bob is placed back at checkpoint 2.',
  'Bob continues from the checkpoint.',
];

export default function CheckpointDemo() {
  const reduced = !useMotionOK();
  const [manualStep, setManualStep] = useState(0);
  const [hasRun, setHasRun] = useState(false);
  const [lineLost, setLineLost] = useState(false);
  const [noProgress, setNoProgress] = useState(false);
  const [status, setStatus] = useState(STEP_STATUS[0]);
  const rootRef = useRef(null);
  const pathRef = useRef(null);
  const robotRef = useRef(null);
  const sensorsRef = useRef([]);
  const checkpointRef = useRef(null);
  const timelineRef = useRef(null);
  const stateRef = useRef({ distance: 0, offset: 0, opacity: 1, scale: 1, left: 1, right: 1 });
  const drawRef = useRef(() => {});
  const activeRef = useRef(false);
  const shownLineLost = reduced ? manualStep === 1 : lineLost;
  const shownNoProgress = reduced ? manualStep === 2 : noProgress;
  const shownStatus = reduced ? STEP_STATUS[manualStep] : status;

  useEffect(() => {
    if (reduced) {
        timelineRef.current?.pause();
        activeRef.current = false;
        setHasRun(false);
        setManualStep(0);
        setLineLost(false);
        setNoProgress(false);
        setStatus(STEP_STATUS[0]);
    }
  }, [reduced]);

  useEffect(() => {
    const path = pathRef.current;
    const robot = robotRef.current;
    const checkpoint = checkpointRef.current;
    const state = stateRef.current;
    if (!path || !robot || !checkpoint) return undefined;

    const draw = () => {
      const length = path.getTotalLength();
      const at = Math.max(0, Math.min(1, state.distance)) * length;
      const point = path.getPointAtLength(at);
      const before = path.getPointAtLength(Math.max(0, at - 1));
      const after = path.getPointAtLength(Math.min(length, at + 1));
      const angle = Math.atan2(after.y - before.y, after.x - before.x);
      const x = point.x - Math.sin(angle) * state.offset;
      const y = point.y + Math.cos(angle) * state.offset;
      robot.setAttribute('transform', `translate(${x} ${y}) rotate(${angle * 180 / Math.PI}) scale(${state.scale})`);
      robot.style.opacity = String(state.opacity);
      sensorsRef.current[0]?.classList.toggle('is-lit', state.left > 0.5);
      sensorsRef.current[1]?.classList.toggle('is-lit', state.right > 0.5);
    };
    drawRef.current = draw;
    draw();

    const timeline = createTimeline({ autoplay: false });
    timeline
      .add(state, { distance: [0, CHECKPOINT], duration: 1800, ease: 'inOutSine', onUpdate: draw }, 0)
      .add(state, { distance: [CHECKPOINT, LOSS_POINT], offset: [0, 32], duration: 1400, ease: 'inOutSine', onUpdate: draw }, 1800)
      .add(state, { left: [1, 0], duration: 250, onUpdate: draw }, 3100)
      .add(state, { right: [1, 0], duration: 250, onUpdate: draw }, 3350)
      .call(() => {
        setLineLost(true);
        setStatus(STEP_STATUS[1]);
      }, 3600)
      .add(rootRef.current.querySelector('.checkpoint-loss-label'), { opacity: [0, 1], duration: 250 }, 3600)
      .add(rootRef.current.querySelector('.checkpoint-no-progress'), { opacity: [0, 1], scale: [0.85, 1], duration: 450 }, 3900)
      .add(checkpoint, { scale: [1, 1.25, 1], opacity: [0.55, 1, 0.55], duration: 900 }, 3900)
      .call(() => {
        setNoProgress(true);
        setStatus(STEP_STATUS[2]);
      }, 4350)
      .add(state, {
        opacity: [1, 0],
        scale: [1, 0.65],
        duration: 450,
        onUpdate: draw,
        onComplete: () => {
          state.distance = CHECKPOINT;
          state.offset = 0;
          draw();
        },
      }, 4800)
      .add(state, { opacity: [0, 1], scale: [0.65, 1], duration: 650, onUpdate: draw }, 5250)
      .call(() => {
        setLineLost(false);
        setNoProgress(false);
        setStatus('Bob is lifted and placed back at checkpoint 2.');
      }, 5900)
      .add(state, { distance: [CHECKPOINT, 1], left: [0, 1], right: [0, 1], duration: 3200, ease: 'inOutSine', onUpdate: draw }, 5900)
      .call(() => {
        setStatus(STEP_STATUS[3]);
        activeRef.current = false;
      }, 9100);

    timelineRef.current = timeline;
    const onVisibilityChange = () => {
      if (document.hidden) {
        timeline.pause();
      } else if (activeRef.current) {
        timeline.play();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      activeRef.current = false;
      timeline.revert();
      timelineRef.current = null;
      drawRef.current = () => {};
    };
  }, []);

  useEffect(() => {
    if (!reduced) return;
    const positions = [CHECKPOINT, LOSS_POINT, CHECKPOINT, 1];
    const isLost = manualStep === 1;
    const state = stateRef.current;
    state.distance = positions[manualStep];
    state.offset = isLost ? 32 : 0;
    state.opacity = 1;
    state.scale = 1;
    state.left = isLost ? 0 : 1;
    state.right = isLost ? 0 : 1;
    drawRef.current();
  }, [manualStep, reduced]);

  const reset = () => {
    activeRef.current = false;
    timelineRef.current?.pause();
    timelineRef.current?.seek(0, true);
    const state = stateRef.current;
    Object.assign(state, { distance: 0, offset: 0, opacity: 1, scale: 1, left: 1, right: 1 });
    drawRef.current();
    setLineLost(false);
    setNoProgress(false);
    setStatus(STEP_STATUS[0]);
    setManualStep(0);
  };

  const start = () => {
    reset();
    setHasRun(true);
    activeRef.current = true;
    if (!document.hidden) timelineRef.current?.play();
  };

  return (
    <div className="checkpoint-demo card" ref={rootRef}>
      <h4>What if Bob loses the line?</h4>
      <p>Illustration, not a real course.</p>
      <svg className="checkpoint-demo-svg" viewBox="0 0 400 180" role="img" aria-label="Illustration of Bob following a line, losing it, returning to checkpoint 2 and continuing">
        <path className="checkpoint-tiles" d="M1 10H399V150H1ZM100 10V150M200 10V150M300 10V150" />
        <path ref={pathRef} className="checkpoint-line" d="M28 94H152C176 94 185 76 198 55C210 37 220 36 244 36H282C306 36 312 56 324 75C336 94 345 94 378 94" />
        <circle className={`checkpoint-marker${shownNoProgress ? ' is-active' : ''}`} cx="28" cy="94" r="13" />
        <circle ref={checkpointRef} className={`checkpoint-marker${shownNoProgress ? ' is-active' : ''}`} cx="152" cy="94" r="13" />
        <text x="28" y="130" textAnchor="middle">START</text>
        <text x="152" y="130" textAnchor="middle">CHECKPOINT 2</text>
        <g ref={robotRef} className="checkpoint-robot" transform="translate(28 94)">
          <rect className="simulation-wheel" x="-13" y="-4" width="26" height="8" />
          <rect className="simulation-wheel" x="-13" y="-4" width="26" height="8" transform="translate(0 16)" />
          <rect className="demo-body" x="-18" y="-11" width="36" height="22" />
          {[-7, 1].map((y, index) => (
            <g key={y}>
              <rect className="demo-sensor" x="14" y={y} width="6" height="6" />
              <rect ref={(element) => { sensorsRef.current[index] = element; }} className="demo-sensor-lit is-lit" x="14" y={y} width="6" height="6" />
            </g>
          ))}
        </g>
        <text className={`checkpoint-loss-label${shownLineLost ? ' is-visible' : ''}`} x="230" y="108">LINE LOST</text>
        <g className={`checkpoint-no-progress${shownNoProgress ? ' is-visible' : ''}`} transform="translate(270 15)">
          <rect x="0" y="0" width="112" height="25" />
          <text x="56" y="17" textAnchor="middle">NO PROGRESS</text>
        </g>
      </svg>
      <ol className="checkpoint-steps" aria-label="Checkpoint recovery steps">
        {STEP_LABELS.map((label, index) => (
          <li key={label} aria-current={reduced && manualStep === index ? 'step' : undefined}>{label}</li>
        ))}
      </ol>
      <p className="checkpoint-status" aria-live="polite">{shownStatus}</p>
      <div className="choice-list">
        {reduced ? (
          <>
            <button type="button" className="btn" onClick={() => setManualStep((step) => Math.max(0, step - 1))} disabled={manualStep === 0}>Back</button>
            <button type="button" className="btn" onClick={() => setManualStep((step) => Math.min(STEP_LABELS.length - 1, step + 1))} disabled={manualStep === STEP_LABELS.length - 1}>Next step</button>
          </>
        ) : (
          <>
            <button type="button" className="btn" onClick={start}>Make Bob lose the line</button>
            {hasRun && (
              <>
                <button type="button" className="btn" onClick={start}>Replay</button>
                <button type="button" className="btn" onClick={() => { reset(); setHasRun(false); }}>Reset</button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
