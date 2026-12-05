import { useEffect, useRef, useState } from 'react';
import { animate, svg } from 'animejs';
import { useMotionOK } from '../motion';
import { greenChooserCases } from '../content';

export function GreenChooserScene({ choice, routeRef, robotRef, showResult = true }) {
  const end = choice.id === 'right' ? [175, 70] : choice.id === 'diagonal' ? [25, 70] : [100, 20];
  const robot = showResult ? end : [100, 178];
  const sceneLabel = !showResult && choice.id === 'diagonal'
    ? 'Green on the bottom-left and top-right diagonal'
    : choice.label;
  return (
    <svg
      viewBox="0 0 200 200"
      className="choice-scene"
      role="img"
      aria-label={`${sceneLabel}. ${showResult ? `${choice.result}. ` : ''}Bob approaches from the bottom.`}
    >
      <rect className="gs-bg" width="200" height="200" />
      <path className="gs-line" d="M100 0V200M0 70H200" />
      {showResult && <path ref={routeRef} className="gs-route" d={choice.path} />}
      {(choice.id === 'left' || choice.id === 'diagonal') && <rect className="gs-green" x="70" y="92" width="22" height="22" />}
      {choice.id === 'right' && <rect className="gs-green" x="108" y="92" width="22" height="22" />}
      {choice.id === 'diagonal' && <rect className="gs-green" x="108" y="20" width="22" height="22" />}
      <g ref={robotRef} transform={`translate(${robot[0]} ${robot[1]})`}><rect className="gs-body" x="-10" y="-10" width="20" height="20" /></g>
    </svg>
  );
}

export default function GreenChooser() {
  const [index, setIndex] = useState(0);
  const route = useRef(null);
  const robot = useRef(null);
  const choice = greenChooserCases[index];
  const enabled = useMotionOK();
  useEffect(() => {
    const element = robot.current;
    if (!enabled) return undefined;
    const run = animate(element, { ...svg.createMotionPath(route.current), duration: 1600, ease: 'inOutSine' });
    return () => run.revert();
  }, [index, enabled]);
  return (
    <div className="green-chooser card">
      <fieldset>
        <legend className="mono">Choose a marker</legend>
        <div className="choice-list">
          {greenChooserCases.map((item, i) => (
            <label key={item.id} className="radio-choice">
              <input type="radio" name="green-choice" checked={index === i} onChange={() => setIndex(i)} />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <GreenChooserScene choice={choice} routeRef={route} robotRef={robot} />
      <p aria-live="polite">{choice.result}</p>
    </div>
  );
}
