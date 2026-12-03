import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { EASE, prefersReducedMotion } from '../motion';
import CheckpointDemo from './CheckpointDemo';
import CourseExplorer from './CourseExplorer';

export default function RobotExplorer({ items }) {
  const [index, setIndex] = useState(0);
  const tabRefs = useRef([]);
  const panelRef = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return undefined;
    }
    if (prefersReducedMotion()) return undefined;
    const panel = panelRef.current;
    const run = animate(panel.querySelectorAll('[data-swap]'), {
      opacity: [0, 1],
      translateY: [12, 0],
      duration: 700,
      delay: stagger(70),
      ease: EASE.expo,
    });
    const bar = animate(panel.querySelector('.tab-count'), { clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'], duration: 700, ease: EASE.inOut });
    return () => {
      run.revert();
      bar.revert();
    };
  }, [index]);

  const onKeyDown = (event) => {
    const last = items.length - 1;
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = null;
    if (keys[event.key]) next = (index + keys[event.key] + items.length) % items.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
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
            onClick={() => setIndex(i)}
          >
            <span className="tab-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="tab-title">{item.title}</span>
          </button>
        ))}
      </div>

      <div className="tab-panel" role="tabpanel" id={`panel-${active.id}`} aria-labelledby={`tab-${active.id}`} ref={panelRef}>
        <span className="tab-count" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <h3 data-swap>{active.title}</h3>
        <p data-swap>{active.text}</p>
        <ul data-swap>
          {active.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {active.id === 'line' && <CheckpointDemo />}
        {active.id === 'decisions' && <CourseExplorer />}
      </div>
    </div>
  );
}
