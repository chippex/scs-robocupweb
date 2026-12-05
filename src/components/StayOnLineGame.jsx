import { useEffect, useRef, useState } from 'react';
import { watchVisibility } from '../motion';
import CountUp from './CountUp';

const GAME_SECONDS = 30;
const BEST_KEY = 'scs-stay-on-line-best';
const ROBOT_Y = 180;

function lineCenterAt(y, travel) {
  const phase = y - travel;
  return 160 + Math.sin(phase / 34) * 48 + Math.sin(phase / 69) * 24;
}

function buildLine(travel) {
  let path = '';
  for (let y = -40; y <= 280; y += 8) {
    path += `${y === -40 ? 'M' : ' L'}${lineCenterAt(y, travel).toFixed(1)} ${y}`;
  }
  return path;
}

function readBest() {
  try {
    const saved = window.localStorage.getItem(BEST_KEY);
    if (saved === null || saved.trim() === '') return { score: null, blocked: false };
    const score = Number(saved);
    return Number.isInteger(score) && score >= 0 && score <= 100
      ? { score, blocked: false }
      : { score: null, blocked: false };
  } catch {
    return { score: null, blocked: true };
  }
}

export default function StayOnLineGame() {
  const hostRef = useRef(null);
  const lineRef = useRef(null);
  const bobRef = useRef(null);
  const leftSensorRef = useRef(null);
  const rightSensorRef = useRef(null);
  const flagRef = useRef(null);
  const rafRef = useRef(null);
  const frameRef = useRef(null);
  const visibleRef = useRef(false);
  const heldKeys = useRef(new Set());
  const lastFrame = useRef(null);
  const model = useRef({
    phase: 'idle',
    elapsed: 0,
    onLine: 0,
    offLine: 0,
    travel: 0,
    checkpointTravel: 0,
    checkpointIndex: 0,
    playerX: lineCenterAt(ROBOT_Y, 0),
    lastRemaining: GAME_SECONDS,
    restarts: 0,
  });
  const [phase, setPhase] = useState('idle');
  const [remaining, setRemaining] = useState(GAME_SECONDS);
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState('Press Start, then use the arrow keys or A/D to steer.');
  const [bestState, setBestState] = useState(readBest);
  const bestRef = useRef(bestState.score);

  const drawScene = (state) => {
    lineRef.current?.setAttribute('d', buildLine(state.travel));
    bobRef.current?.setAttribute('transform', `translate(${state.playerX.toFixed(1)} ${ROBOT_Y})`);
    const onLine = Math.abs(state.playerX - lineCenterAt(ROBOT_Y, state.travel)) <= 16;
    leftSensorRef.current?.classList.toggle('is-lit', onLine);
    rightSensorRef.current?.classList.toggle('is-lit', onLine);

    const flagY = 18 + ((state.elapsed % 10) / 10) * 180;
    const flagX = lineCenterAt(flagY, state.travel);
    flagRef.current?.setAttribute('transform', `translate(${flagX.toFixed(1)} ${flagY.toFixed(1)})`);
  };

  useEffect(() => {
    const finish = (state) => {
      state.phase = 'finished';
      setPhase('finished');
      const percent = Math.max(0, Math.min(100, Math.round((state.onLine / GAME_SECONDS) * 100)));
      setResult({ percent, restarts: state.restarts });
      setMessage(`Game finished. Bob stayed on the line ${percent}% of the time.`);
      if (bestRef.current === null || percent > bestRef.current) {
        try {
          window.localStorage.setItem(BEST_KEY, String(percent));
          bestRef.current = percent;
          setBestState({ score: percent, blocked: false });
        } catch {
          bestRef.current = percent;
          setBestState({ score: percent, blocked: true });
        }
      }
    };

    const tick = (timestamp) => {
      rafRef.current = null;
      const state = model.current;
      if (!visibleRef.current || state.phase !== 'running') return;
      if (lastFrame.current === null) lastFrame.current = timestamp;
      const delta = Math.min(0.1, Math.max(0, (timestamp - lastFrame.current) / 1000));
      lastFrame.current = timestamp;
      const step = Math.min(delta, GAME_SECONDS - state.elapsed);
      state.elapsed += step;
      state.travel += step * 44;

      const checkpointIndex = Math.floor(state.elapsed / 10);
      if (checkpointIndex > state.checkpointIndex && checkpointIndex < 3) {
        state.checkpointIndex = checkpointIndex;
        state.checkpointTravel = state.travel;
        setMessage(`Checkpoint ${checkpointIndex} passed.`);
      }

      const left = heldKeys.current.has('left') ? 1 : 0;
      const right = heldKeys.current.has('right') ? 1 : 0;
      state.playerX = Math.max(42, Math.min(278, state.playerX + (right - left) * step * 105));

      const distance = Math.abs(state.playerX - lineCenterAt(ROBOT_Y, state.travel));
      if (distance <= 16) {
        state.onLine += step;
        state.offLine = 0;
      } else {
        state.offLine += step;
        if (state.offLine >= 1.5) {
          state.restarts += 1;
          state.travel = state.checkpointTravel;
          state.playerX = lineCenterAt(ROBOT_Y, state.travel);
          state.offLine = 0;
          setMessage('Line lost. Bob returned to the last checkpoint.');
        }
      }

      const secondsLeft = Math.ceil(GAME_SECONDS - state.elapsed);
      if (secondsLeft !== state.lastRemaining) {
        state.lastRemaining = secondsLeft;
        setRemaining(secondsLeft);
      }
      drawScene(state);

      if (state.elapsed >= GAME_SECONDS) {
        finish(state);
        return;
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };
    frameRef.current = tick;

    const stopWatching = watchVisibility(hostRef.current, {
      start: () => {
        visibleRef.current = true;
        lastFrame.current = null;
        if (model.current.phase === 'running') rafRef.current = window.requestAnimationFrame(tick);
      },
      stop: () => {
        visibleRef.current = false;
        lastFrame.current = null;
        heldKeys.current.clear();
        if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      },
    }, 0.1);

    return () => {
      stopWatching();
      visibleRef.current = false;
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, []);

  const start = () => {
    const state = {
      phase: 'running',
      elapsed: 0,
      onLine: 0,
      offLine: 0,
      travel: 0,
      checkpointTravel: 0,
      checkpointIndex: 0,
      playerX: lineCenterAt(ROBOT_Y, 0),
      lastRemaining: GAME_SECONDS,
      restarts: 0,
    };
    model.current = state;
    setPhase('running');
    setRemaining(GAME_SECONDS);
    setResult(null);
    setMessage('Bob is on the line. Steer to stay on it.');
    drawScene(state);
    if (visibleRef.current && frameRef.current) {
      lastFrame.current = null;
      rafRef.current = window.requestAnimationFrame(frameRef.current);
    }
  };

  const steer = (direction) => {
    if (model.current.phase !== 'running') return;
    model.current.playerX = Math.max(42, Math.min(278, model.current.playerX + direction * 26));
    drawScene(model.current);
  };

  const onKeyDown = (event) => {
    const key = event.key.toLowerCase();
    const direction = key === 'arrowleft' || key === 'a'
      ? 'left'
      : key === 'arrowright' || key === 'd'
        ? 'right'
        : null;
    if (!direction || model.current.phase !== 'running') return;
    event.preventDefault();
    heldKeys.current.add(direction);
  };

  const onKeyUp = (event) => {
    const key = event.key.toLowerCase();
    if (key === 'arrowleft' || key === 'a') heldKeys.current.delete('left');
    if (key === 'arrowright' || key === 'd') heldKeys.current.delete('right');
  };

  return (
    <div
      ref={hostRef}
      className="stay-game"
      tabIndex={0}
      role="group"
      aria-label="Stay on the line game. Use the arrow keys or A and D to steer."
      onKeyDown={onKeyDown}
      onKeyUp={onKeyUp}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) heldKeys.current.clear();
      }}
    >
      <p>A game, not Bob&apos;s real program.</p>
      <svg className="stay-game-scene" viewBox="0 0 320 240" role="img" aria-label="A winding black line scrolls down as Bob tries to stay over it.">
        <rect width="320" height="240" fill="var(--paper)" />
        <path ref={lineRef} d={buildLine(0)} className="stay-game-line" />
        <g ref={flagRef} className="stay-game-flag" aria-hidden="true">
          <path d="M0 0V14" />
          <path d="M0 0H19L14 6L19 12H0Z" />
          <text x="2" y="9">CP</text>
        </g>
        <g ref={bobRef} transform={`translate(${lineCenterAt(ROBOT_Y, 0)} ${ROBOT_Y})`}>
          <rect x="-13" y="-18" width="26" height="36" rx="3" className="stay-game-body" />
          <rect x="-18" y="-12" width="5" height="9" className="stay-game-wheel" />
          <rect x="13" y="-12" width="5" height="9" className="stay-game-wheel" />
          <rect x="-18" y="5" width="5" height="9" className="stay-game-wheel" />
          <rect x="13" y="5" width="5" height="9" className="stay-game-wheel" />
          <circle ref={leftSensorRef} cx="-5" cy="14" r="2.5" className="stay-game-sensor" />
          <circle ref={rightSensorRef} cx="5" cy="14" r="2.5" className="stay-game-sensor" />
        </g>
      </svg>
      <div className="stay-game-controls" role="group" aria-label="Steering controls">
        <button type="button" className="btn" disabled={phase !== 'running'} onClick={() => steer(-1)} aria-label="Steer left">← Left</button>
        {phase === 'idle' || phase === 'finished' ? (
          <button type="button" className="btn" onClick={start}>{phase === 'finished' ? 'Play again' : 'Start'}</button>
        ) : (
          <span className="mono" aria-label={`${remaining} seconds remaining`}>{remaining}s</span>
        )}
        <button type="button" className="btn" disabled={phase !== 'running'} onClick={() => steer(1)} aria-label="Steer right">Right →</button>
      </div>
      <p className="stay-game-status" aria-live="polite">
        {result
          ? <>Bob stayed on the line <CountUp value={result.percent} />% of the time with {result.restarts} restarts.</>
          : message}
      </p>
      <p className="mono stay-game-best">
        Best: {bestState.score === null ? 'not set' : `${bestState.score}%`}
        {bestState.blocked && ' — browser storage is unavailable; this best is not saved.'}
      </p>
      {phase === 'running' && <p className="visually-hidden">Use the left and right arrow keys or A and D while this game is focused.</p>}
    </div>
  );
}
