import { useRef, useState } from 'react';
import { m } from 'motion/react';
import { PlainPresence, useMotionOK, useMotionPresence, useMotionReady } from '../motion';
import CheckpointDemo from './CheckpointDemo';
import CourseExplorer from './CourseExplorer';
import CountUp from './CountUp';

export default function RobotExplorer({ items }) {
  const [index, setIndex] = useState(0);
  const tabRefs = useRef([]);
  const enabled = useMotionOK();
  const ready = useMotionReady();
  const animatedPresence = useMotionPresence();
  const [usePresence, setUsePresence] = useState(false);
  const Presence = usePresence && animatedPresence ? animatedPresence : PlainPresence;

  const onKeyDown = (event) => {
    const last = items.length - 1;
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = null;
    if (keys[event.key]) next = (index + keys[event.key] + items.length) % items.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    if (animatedPresence) setUsePresence(true);
    setIndex(next);
    tabRefs.current[next]?.focus();
  };

  const active = items[index];

  return (
    <div className="explorer">
      <h2 className="visually-hidden">How Bob works</h2>
      <div className="tab-list" role="tablist" aria-label="How Bob works" onKeyDown={onKeyDown}>
        {items.map((item, i) => (
          <button
            key={item.id}
            ref={(el) => (tabRefs.current[i] = el)}
            id={`tab-${item.id}`}
            role="tab"
            type="button"
            className="tab"
            aria-selected={i === index}
            aria-controls={`panel-${item.id}`}
            tabIndex={i === index ? 0 : -1}
            onClick={() => { if (animatedPresence) setUsePresence(true); setIndex(i); }}
          >
            <span className="tab-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="tab-title">{item.title}</span>
          </button>
        ))}
      </div>

      <div className="tab-panel" role="tabpanel" id={`panel-${active.id}`} aria-labelledby={`tab-${active.id}`}>
        <Presence mode="wait" initial={false}>
        <m.div key={active.id}
          initial={enabled && ready ? { opacity: 0.6, y: 8 } : false}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0.6, y: -8 }}
          transition={{ duration: enabled && ready ? 0.2 : 0 }}>
        <span className="tab-count" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <h3 data-swap>{active.title}</h3>
        <p data-swap>{active.text}</p>
        <ul data-swap>
          {active.points.map((point, pointIndex) => (
            <m.li key={point} initial={index && enabled && ready ? { opacity: 0.6, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }} transition={{ duration: enabled && ready ? 0.2 : 0, delay: enabled && ready ? pointIndex * 0.04 : 0 }}>{point}</m.li>
          ))}
        </ul>
        {active.id === 'line' && <CheckpointDemo />}
        {active.id === 'decisions' && (
          <>
            <CourseExplorer />
            <section className="course-numbers" aria-labelledby="course-numbers-title">
              <h4 id="course-numbers-title">The course in numbers</h4>
              <dl className="facts">
                <div><dt>Tile size</dt><dd aria-label="Tile size: 30 cm"><CountUp value={30} /> cm</dd></div>
                <div><dt>Green marker squares</dt><dd aria-label="Green marker squares: 25 mm"><CountUp value={25} /> mm</dd></div>
                <div><dt>Largest gap in the line</dt><dd aria-label="Largest gap in the line: up to 20 cm">Up to <CountUp value={20} /> cm</dd></div>
              </dl>
            </section>
          </>
        )}
        </m.div>
        </Presence>
      </div>
    </div>
  );
}
