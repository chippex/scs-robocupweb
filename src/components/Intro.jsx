import { useLayoutEffect, useRef, useState } from 'react';
import { createTimeline, stagger, svg } from 'animejs';
import { prefersReducedMotion, useMotionOK } from '../motion';
import './Intro.css';

const rows = [
  { word: 'BOB THE', xs: [107, 210, 313, 487, 590, 693], y: 233 },
  { word: 'BUILD', xs: [160, 280, 400, 520, 640], y: 365 },
];

export default function Intro({ onFinish }) {
  const [visible, setVisible] = useState(() => !prefersReducedMotion());
  const enabled = useMotionOK();
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (!enabled) {
      setVisible(false);
      onFinish();
      return undefined;
    }
    if (!visible) return undefined;
    const root = rootRef.current;
    if (!root) return undefined;

    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    let timeline;
    let finished = false;
    let timeout;
    const finish = () => {
      if (finished) return;
      finished = true;
      setVisible(false);
      onFinish();
    };
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => {
      if (media.matches) finish();
    };

    html.style.overflow = 'hidden';
    timeout = window.setTimeout(finish, 6000);
    window.addEventListener('keydown', finish, { once: true });
    window.addEventListener('pointerdown', finish, { once: true });
    window.addEventListener('wheel', finish, { once: true, passive: true });
    window.addEventListener('touchstart', finish, { once: true, passive: true });
    window.addEventListener('focusin', finish, { once: true });
    media.addEventListener('change', onMotionChange);

    try {
      const path = root.querySelector('.intro-route');
      const { translateX, translateY } = svg.createMotionPath(path);
      const letters = root.querySelectorAll('.intro-letter');
      const traces = root.querySelectorAll('.intro-draw');
      timeline = createTimeline({ defaults: { ease: 'outExpo' }, onComplete: finish });
      timeline
        .add(root.querySelector('.intro-background'), { opacity: [1, 0], duration: 700, ease: 'inOutExpo' }, 0)
        .add(root.querySelector('.intro-stage'), { translateY: [35, 0], scale: [0.9, 1], duration: 1100, ease: 'outExpo' }, 250)
        .add(traces, { strokeDashoffset: [1, 0], duration: 1100, delay: stagger(100), ease: 'inOutQuad' }, 380)
        .add(letters, { strokeDashoffset: [600, 0], duration: 800, delay: stagger(45), ease: 'inOutQuad' }, 480)
        .add(letters, { opacity: [0, 1], duration: 450, delay: stagger(45), ease: 'linear' }, 800)
        .add(letters, { translateY: [45, 0], scale: [0.84, 1], duration: 950, delay: stagger(45), ease: 'outElastic(1, .8)' }, 650)
        .add(root.querySelectorAll('.intro-meta'), { opacity: [0, 1], translateY: [16, 0], duration: 650, delay: stagger(180) }, 1000)
        .add(root.querySelector('.intro-dot'), { opacity: [0, 1], duration: 80 }, 1250)
        .add(root.querySelector('.intro-dot'), { translateX, translateY, duration: 1200, ease: 'inOutSine' }, 1250)
        .add(root.querySelector('.intro-dot'), { scaleX: [{ to: 1.4, duration: 100 }, { to: 1, duration: 450, ease: 'outElastic(1, .6)' }], scaleY: [{ to: 0.7, duration: 100 }, { to: 1, duration: 450, ease: 'outElastic(1, .6)' }] }, 2450)
        .add(root.querySelector('.intro-stage'), { opacity: [1, 0], translateY: [0, -32], scale: [1, 1.04], duration: 550, ease: 'inQuad' }, 3200)
        .add(root.querySelector('.intro-curtain'), { translateY: ['100%', '0%'], duration: 700, ease: 'inOutExpo' }, 3200)
        .add(root, { opacity: [1, 0], duration: 700, ease: 'inOutExpo' }, 3700);
    } catch (error) {
      console.error('Intro animation could not start.', error);
      finish();
    }

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('keydown', finish);
      window.removeEventListener('pointerdown', finish);
      window.removeEventListener('wheel', finish);
      window.removeEventListener('touchstart', finish);
      window.removeEventListener('focusin', finish);
      media.removeEventListener('change', onMotionChange);
      timeline?.revert();
      html.style.overflow = previousOverflow;
    };
  }, [visible, enabled, onFinish]);

  if (!visible) return null;

  return (
    <div className="intro" ref={rootRef} aria-hidden="true">
      <div className="intro-background" />
      <div className="intro-stage">
        <div className="intro-meta intro-meta-top">RoboCupJunior / Rescue Line</div>
        <svg className="intro-graphic" viewBox="0 0 800 480" focusable="false">
          <g className="intro-technical">
            <path className="intro-draw" pathLength="1" d="M40 104H760M40 400H760" />
            <path className="intro-draw" pathLength="1" d="M48 124V104H68M732 104H752V124M48 380V400H68M732 400H752V380" />
            <path className="intro-draw intro-orbit" pathLength="1" d="M190 252C190 142 284 72 400 72S610 142 610 252 516 432 400 432 190 362 190 252Z" />
          </g>
          {rows.map(({ word, xs, y }) => (
            <g key={word}>
              {[...word.replace(' ', '')].map((letter, index) => (
                <text className="intro-letter" x={xs[index]} y={y} textAnchor="middle" key={`${index}-${letter}`}>{letter}</text>
              ))}
            </g>
          ))}
          <path className="intro-route" d="M112 360C82 258 145 116 278 97S644 92 681 184 680 300 650 337" />
          <circle className="intro-dot" r="7" cx="0" cy="0" />
        </svg>
        <div className="intro-meta intro-meta-bottom">Bob the Build / LEGO SPIKE Prime</div>
      </div>
      <div className="intro-curtain" />
    </div>
  );
}
