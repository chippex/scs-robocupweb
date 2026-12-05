import { useRef, useState } from 'react';
import { m } from 'motion/react';
import { PlainPresence, useMotionOK, useMotionPresence, useMotionReady } from '../motion';
import { courseFeatures } from '../content';

export default function CourseExplorer() {
  const [index, setIndex] = useState(0);
  const refs = useRef([]);
  const enabled = useMotionOK();
  const ready = useMotionReady();
  const animatedPresence = useMotionPresence();
  const [usePresence, setUsePresence] = useState(false);
  const Presence = usePresence && animatedPresence ? animatedPresence : PlainPresence;
  const onKeyDown = (event) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next;
    if (keys[event.key]) next = (index + keys[event.key] + courseFeatures.length) % courseFeatures.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = courseFeatures.length - 1;
    else return;
    event.preventDefault();
    if (animatedPresence) setUsePresence(true);
    setIndex(next);
    refs.current[next]?.focus();
  };
  return (
    <div className="course-explorer card">
      <div className="choice-list" role="tablist" aria-label="Course features" onKeyDown={onKeyDown}>
        {courseFeatures.map((feature, i) => (
          <button key={feature.label} ref={(el) => { refs.current[i] = el; }} type="button" className="choice-button" role="tab"
            id={`course-tab-${i}`} aria-controls="course-panel" aria-selected={index === i} tabIndex={index === i ? 0 : -1}
            onClick={() => { if (animatedPresence) setUsePresence(true); setIndex(i); }}>{feature.label}</button>
        ))}
      </div>
      <div id="course-panel" role="tabpanel" aria-labelledby={`course-tab-${index}`} tabIndex={0}>
        <Presence mode="wait" initial={false}>
          <m.p key={index}
            initial={enabled && ready ? { opacity: 0.6, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.6, y: -8 }}
            transition={{ duration: enabled && ready ? 0.2 : 0 }}>{courseFeatures[index].text}</m.p>
        </Presence>
      </div>
    </div>
  );
}
