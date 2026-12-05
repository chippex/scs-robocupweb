import { useEffect, useId, useRef, useState } from 'react';
import { animate } from 'animejs';
import { motionOK, useMotionOK, watchVisibility } from '../motion';

const PATH = 'M40 190H190C255 190 255 80 325 80S410 170 470 170H600';
const PHASES = [
  { at: 0, label: 'Following the line' },
  { at: 0.29, label: 'Drifting on the curve' },
  { at: 0.44, label: 'Line lost; searching' },
  { at: 0.61, label: 'Reacquiring the line' },
  { at: 0.75, label: 'Following again' },
];
const STEP_TIMES = [0.38, 0.49, 0.68, 0.84, 1];
const DURATION = 22000;
const ROBOT_SCALE = 1.5;
const smooth = (n) => {
  const t = Math.max(0, Math.min(1, n));
  return t * t * (3 - 2 * t);
};

export default function LineFollowerDemo({ onProgress }) {
  const outcomeId = useId();
  const wrapRef = useRef(null);
  const pathRef = useRef(null);
  const robotRef = useRef(null);
  const sensorsRef = useRef([]);
  const sensorRuns = useRef([]);
  const wheelsRef = useRef([]);
  const treadRef = useRef([]);
  const readoutRef = useRef(null);
  const animationRef = useRef(null);
  const drawRef = useRef(null);
  const progressRef = useRef(0);
  const onProgressRef = useRef(onProgress);
  const outcomeRef = useRef('recover');
  const visibleRef = useRef(false);
  const mapVisibleRef = useRef(false);
  const playingRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [outcome, setOutcome] = useState('recover');
  const [phase, setPhase] = useState(0);
  const reduced = !useMotionOK();
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    onProgressRef.current = onProgress;
  }, [onProgress]);

  useEffect(() => {
    if (reduced) {
      playingRef.current = false;
      setPlaying(false);
      animationRef.current?.pause();
      sensorRuns.current.forEach((run) => run?.pause());
      sensorsRef.current.forEach((sensor) => {
        if (sensor) sensor.style.opacity = sensor.dataset.lit === 'true' ? '1' : '0';
      });
    }
  }, [reduced]);

  useEffect(() => {
    const path = pathRef.current;
    const total = path.getTotalLength();
    const samples = Array.from({ length: 321 }, (_, i) => path.getPointAtLength((i / 320) * total));
    const point = (fraction) => path.getPointAtLength(Math.max(0, Math.min(1, fraction)) * total);
    const pose = (t) => {
      const failed = outcomeRef.current === 'fail';
      let along;
      let offset;
      if (t < 0.29) {
        along = 0.35 * t / 0.29;
        offset = 0;
      } else if (t < 0.44) {
        const u = (t - 0.29) / 0.15;
        along = 0.35 + 0.07 * u;
        offset = 32 * smooth(u);
      } else if (t < 0.61 || failed) {
        along = 0.42;
        offset = 32;
      } else if (t < 0.75) {
        const u = (t - 0.61) / 0.14;
        along = 0.42 + 0.09 * u;
        offset = 32 * (1 - smooth(u));
      } else {
        along = 0.51 + 0.43 * (t - 0.75) / 0.25;
        offset = 0;
      }
      const p = point(along);
      const before = point(Math.max(0, along - 0.002));
      const after = point(Math.min(1, along + 0.002));
      const angle = Math.atan2(after.y - before.y, after.x - before.x);
      return { x: p.x - Math.sin(angle) * offset, y: p.y + Math.cos(angle) * offset, angle, along, offset };
    };
    const draw = (t) => {
      progressRef.current = t;
      const p = pose(t);
      const next = pose(Math.min(1, t + 0.001));
      const previous = pose(Math.max(0, t - 0.001));
      const moving = Math.hypot(next.x - previous.x, next.y - previous.y) > 0.01;
      let heading = moving ? Math.atan2(next.y - previous.y, next.x - previous.x) : p.angle;
      const searching = t >= 0.44 && t < 0.61;
      if (searching) heading += Math.sin((t - 0.44) / 0.17 * Math.PI * 4) * 0.25 * Math.sin((t - 0.44) / 0.17 * Math.PI);
      const steering = searching ? Math.sin((t - 0.44) / 0.17 * Math.PI * 4) * 12 : Math.max(-12, Math.min(12, (heading - p.angle) * 35));
      robotRef.current.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${heading * 180 / Math.PI}) scale(${ROBOT_SCALE})`);
      wheelsRef.current.forEach((wheel, i) => wheel.setAttribute('transform', `translate(0 ${i ? 16 : -16}) rotate(${steering})`));
      treadRef.current.forEach((tread) => tread.setAttribute('transform', `translate(${moving ? (t * 210) % 8 - 4 : 0} 0)`));
      const hits = [-7, 7].map((side, i) => {
        const x = p.x + ROBOT_SCALE * (17 * Math.cos(heading) - side * Math.sin(heading));
        const y = p.y + ROBOT_SCALE * (17 * Math.sin(heading) + side * Math.cos(heading));
        const hit = samples.some((sample) => Math.hypot(sample.x - x, sample.y - y) < 12);
        const sensor = sensorsRef.current[i];
        if (sensor.dataset.lit !== String(hit)) {
          sensor.dataset.lit = String(hit);
          sensorRuns.current[i]?.pause();
          if (motionOK() && visibleRef.current && !document.hidden) {
            sensorRuns.current[i] = animate(sensor, { opacity: hit ? 1 : 0, duration: 250, ease: 'linear' });
          } else {
            sensor.style.opacity = hit ? '1' : '0';
          }
        }
        return hit;
      });
      readoutRef.current.textContent = `Left sensor: ${hits[0] ? 'line detected' : 'no line'} · Right sensor: ${hits[1] ? 'line detected' : 'no line'}`;
      const index = t >= 0.75 ? 4 : t >= 0.61 ? 3 : t >= 0.44 ? 2 : t >= 0.29 ? 1 : 0;
      setPhase(outcomeRef.current === 'fail' && t >= 0.61 ? 3 : index);
      onProgressRef.current?.({ along: p.along, offset: p.offset, turn: heading - p.angle });
    };
    drawRef.current = draw;
    const state = { t: 0 };
    const animation = animate(state, {
      t: 1,
      duration: DURATION,
      ease: 'linear',
      autoplay: false,
      onUpdate: () => {
        draw(state.t);
        if (outcomeRef.current === 'fail' && state.t >= 0.61) {
          animationRef.current?.pause();
          playingRef.current = false;
          setPlaying(false);
          setFinished(true);
        }
      },
      onComplete: () => {
        playingRef.current = false;
        setPlaying(false);
        setFinished(true);
      },
    });
    animationRef.current = animation;
    draw(0);
    const syncVisibility = () => {
      if ((visibleRef.current || mapVisibleRef.current) && playingRef.current && !document.hidden) animation.play();
      else animation.pause();
    };
    const onVisibilityChange = () => {
      if (document.hidden) {
        animation.pause();
        sensorRuns.current.forEach((run) => run?.pause());
        sensorsRef.current.forEach((sensor) => {
          if (sensor) sensor.style.opacity = sensor.dataset.lit === 'true' ? '1' : '0';
        });
      }
      else if (playingRef.current && (visibleRef.current || mapVisibleRef.current)) animation.play();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    const stopWatching = watchVisibility(wrapRef.current, {
      start: () => {
        visibleRef.current = true;
        syncVisibility();
      },
      stop: () => {
        visibleRef.current = false;
        syncVisibility();
      },
    }, 0.1);
    const map = onProgressRef.current && document.getElementById('course-evidence-map');
    const stopWatchingMap = map && watchVisibility(map, {
      start: () => {
        mapVisibleRef.current = true;
        syncVisibility();
      },
      stop: () => {
        mapVisibleRef.current = false;
        syncVisibility();
      },
    }, 0.1);
    return () => {
      stopWatching();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (stopWatchingMap) stopWatchingMap();
      animation.revert();
      sensorRuns.current.forEach((run) => run?.pause());
      sensorRuns.current = [];
      animationRef.current = null;
      drawRef.current = null;
    };
  }, []);

  const reset = () => {
    playingRef.current = false;
    setPlaying(false);
    setFinished(false);
    animationRef.current?.pause();
    animationRef.current?.seek(0);
    drawRef.current?.(0);
  };
  const replay = () => {
    reset();
    if (!reduced) {
      playingRef.current = true;
      setPlaying(true);
      if ((visibleRef.current || mapVisibleRef.current) && !document.hidden) animationRef.current?.play();
    }
  };
  const toggle = () => {
    if (reduced) {
      if (finished) return;
      const step = STEP_TIMES.find((time) => time > progressRef.current + 0.001) ?? 1;
      const next = outcomeRef.current === 'fail' ? Math.min(step, 0.61) : step;
      animationRef.current?.seek(next * DURATION);
      animationRef.current?.pause();
      drawRef.current?.(next);
      setFinished(next === 1 || (outcomeRef.current === 'fail' && next >= 0.61));
      return;
    }
    if (finished) {
      replay();
      return;
    }
    playingRef.current = !playingRef.current;
    setPlaying(playingRef.current);
    if (playingRef.current && (visibleRef.current || mapVisibleRef.current) && !document.hidden) animationRef.current?.play();
    else animationRef.current?.pause();
  };
  const changeOutcome = (value) => {
    outcomeRef.current = value;
    setOutcome(value);
    reset();
  };
  const phaseLabel = outcome === 'fail' && phase === 3 ? 'Recovery failed; stopped off the line' : PHASES[phase].label;

  return (
    <div className="demo card" ref={wrapRef}>
      <p className="demo-note">Illustration only: this is not Bob’s recorded behaviour or a map of the course. Sensor indicators and steering are conceptual.</p>
      <svg viewBox="0 0 640 280" className="demo-svg" role="img" aria-label="Illustrative line-following simulation: a robot drifts off a black line, searches and either recovers or stops">
        <path className="demo-grid" d="M0 140H640M0 70H640M0 210H640M160 0V280M320 0V280M480 0V280" />
        <path ref={pathRef} className="demo-line" d={PATH} />
        <g ref={robotRef}>
          {[0, 1].map((i) => (
            <g key={i} ref={(el) => { wheelsRef.current[i] = el; }}>
              <rect className="simulation-wheel" x="-13" y="-4" width="26" height="8" />
              <path ref={(el) => { treadRef.current[i] = el; }} className="simulation-tread" d="M-8 -3V3M0 -3V3M8 -3V3" />
            </g>
          ))}
          <rect className="demo-body" x="-18" y="-11" width="36" height="22" />
          {[-7, 7].map((side, i) => (
            <g key={side}>
              <rect className="demo-sensor" x="14" y={side - 3} width="6" height="6" />
              <rect ref={(el) => { sensorsRef.current[i] = el; }} className="demo-sensor-lit" x="14" y={side - 3} width="6" height="6" />
            </g>
          ))}
        </g>
      </svg>
      <div className="simulation-legend mono"><span><i className="simulation-sensor-on" /> Line detected</span><span><i /> No line detected</span></div>
      <p className="demo-readout" ref={readoutRef} />
      <p className="simulation-status" aria-live="polite">{finished ? outcome === 'fail' ? 'Run stopped after the line loss.' : 'Run finished.' : phaseLabel}</p>
      <ol className="simulation-timeline" aria-label="Simulation timeline">
        {PHASES.filter((_, index) => outcome !== 'fail' || index < 4).map((item, index) => (
          <li key={item.at} aria-current={index === phase ? 'step' : undefined}>
            {outcome === 'fail' && index === 3 ? 'Stopped off the line' : item.label}
          </li>
        ))}
      </ol>
      <fieldset className="simulation-outcome">
        <legend>Illustrative outcome</legend>
        <label><input type="radio" name={`outcome-${outcomeId}`} checked={outcome === 'recover'} onChange={() => changeOutcome('recover')} /> Recover</label>
        <label><input type="radio" name={`outcome-${outcomeId}`} checked={outcome === 'fail'} onChange={() => changeOutcome('fail')} /> Stop off the line</label>
      </fieldset>
      {reduced && <p className="demo-note">Reduced motion is on. Use Next step to view the sequence without animation.</p>}
      <div className="demo-bar">
        <div className="choice-list">
          <button type="button" className="btn" onClick={toggle}>{reduced ? 'Next step' : playing ? 'Pause' : 'Play'}</button>
          <button type="button" className="btn" onClick={replay}>Restart</button>
          <button type="button" className="btn" onClick={reset}>Reset</button>
        </div>
      </div>
    </div>
  );
}
