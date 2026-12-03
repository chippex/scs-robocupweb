import { useEffect, useRef, useState } from 'react';
import { animate, svg } from 'animejs';
import { prefersReducedMotion } from '../motion';

const choices = [
  { id: 'left', label: 'Green only on the left', result: 'Bob goes straight', path: 'M100 178V20' },
  { id: 'right', label: 'Green only on the right', result: 'Bob turns right', path: 'M100 178V70H175' },
  { id: 'diagonal', label: 'Green on the diagonal', result: 'Bob turns left', path: 'M100 178V70H25' },
  { id: 'none', label: 'No green marker', result: 'Bob goes straight', path: 'M100 178V20' },
];

export default function GreenChooser() {
  const [index, setIndex] = useState(0);
  const route = useRef(null);
  const robot = useRef(null);
  const choice = choices[index];
  useEffect(() => {
    const element = robot.current;
    if (prefersReducedMotion()) return undefined;
    const run = animate(element, { ...svg.createMotionPath(route.current), duration: 1600, ease: 'inOutSine' });
    return () => run.revert();
  }, [index]);
  const end = choice.id === 'right' ? [175, 70] : choice.id === 'diagonal' ? [25, 70] : [100, 20];
  return (
    <div className="green-chooser">
      <fieldset>
        <legend className="mono">Choose a marker</legend>
        <div className="choice-list">
          {choices.map((item, i) => (
            <label key={item.id} className="radio-choice">
              <input type="radio" name="green-choice" checked={index === i} onChange={() => setIndex(i)} />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <svg viewBox="0 0 200 200" className="choice-scene" role="img" aria-label={`${choice.label}. ${choice.result}. Bob approaches from the bottom.`}>
        <rect className="gs-bg" width="200" height="200" />
        <path className="gs-line" d="M100 0V200M0 70H200" />
        <path ref={route} className="gs-route" d={choice.path} />
        {(choice.id === 'left' || choice.id === 'diagonal') && <rect className="gs-green" x="70" y="92" width="22" height="22" />}
        {choice.id === 'right' && <rect className="gs-green" x="108" y="92" width="22" height="22" />}
        {choice.id === 'diagonal' && <rect className="gs-green" x="108" y="20" width="22" height="22" />}
        <g ref={robot} transform={`translate(${end[0]} ${end[1]})`}><rect className="gs-body" x="-10" y="-10" width="20" height="20" /></g>
      </svg>
      <p aria-live="polite">{choice.result}</p>
    </div>
  );
}
