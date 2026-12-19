import { useLayoutEffect, useRef, useState } from 'react';
import { techStack } from '../content';
import { useMotionOK, watchVisibility } from '../motion';
import './TechStack.css';

function Symbols({ items, hidden = false, listRef }) {
  return (
    <ul className="tech-list" aria-hidden={hidden || undefined} ref={listRef}>
      {items.map(({ name, category, symbol }) => (
        <li className="tech-item" key={name}>
          <div className="tech-chip">
            <span className="tech-symbol" aria-hidden="true">
              {symbol === 'blocks' ? (
                <svg viewBox="0 0 28 28" width="28" height="28" focusable="false">
                  <rect x="4" y="4" width="17" height="5" rx="2" />
                  <rect x="7" y="11.5" width="17" height="5" rx="2" />
                  <rect x="4" y="19" width="17" height="5" rx="2" />
                </svg>
              ) : symbol}
            </span>
            <span className="tech-label">
              <span>{name}</span>
              <span className="tech-category mono">{category}</span>
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

function TechRow({ items, reverse = false, running, motionEnabled }) {
  const viewportRef = useRef(null);
  const listRef = useRef(null);
  const [dimensions, setDimensions] = useState({ repeats: 1, duration: 0 });

  useLayoutEffect(() => {
    if (!motionEnabled) return undefined;
    const viewport = viewportRef.current;
    const list = listRef.current;
    const measure = () => {
      const listWidth = list.getBoundingClientRect().width;
      if (!listWidth) return;
      const repeats = Math.max(1, Math.ceil(viewport.clientWidth / listWidth));
      const duration = (listWidth * repeats) / (reverse ? 30 : 40);
      setDimensions((old) => old.repeats === repeats && old.duration === duration ? old : { repeats, duration });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(list);
    measure();
    return () => observer.disconnect();
  }, [motionEnabled, reverse]);

  const copies = Array.from({ length: dimensions.repeats }, (_, index) => index);
  return (
    <div className={`tech-viewport${reverse ? ' tech-viewport-reverse' : ''}`} ref={viewportRef} aria-hidden={reverse || undefined}>
      <div
        className={`tech-track${reverse ? ' tech-track-reverse' : ''}`}
        style={{ '--tech-duration': `${dimensions.duration}s`, animationPlayState: running && dimensions.duration ? 'running' : 'paused' }}
      >
        <div className="tech-set">
          {copies.map((index) => <Symbols key={index} items={items} hidden={reverse || index > 0} listRef={index === 0 ? listRef : undefined} />)}
        </div>
        <div className="tech-set" aria-hidden="true">
          {copies.map((index) => <Symbols key={index} items={items} hidden />)}
        </div>
      </div>
    </div>
  );
}

export default function TechStack() {
  const ref = useRef(null);
  const motionEnabled = useMotionOK();
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useLayoutEffect(() => watchVisibility(ref.current, {
    start: () => setVisible(true),
    stop: () => setVisible(false),
  }, 0), []);

  return (
    <section className={`tech-stack${motionEnabled ? '' : ' tech-stack-static'}`} ref={ref} role="region" aria-label="Languages and tools we used">
      <div className="tech-heading">
        <h2 className="mono">Languages and tools we used</h2>
        {motionEnabled && (
          <button type="button" className="tech-pause mono" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>
            {paused ? 'Play scrolling' : 'Pause scrolling'}
          </button>
        )}
      </div>
      <TechRow items={techStack} running={motionEnabled && visible && !paused} motionEnabled={motionEnabled} />
      <TechRow items={[...techStack].reverse()} reverse running={motionEnabled && visible && !paused} motionEnabled={motionEnabled} />
    </section>
  );
}
