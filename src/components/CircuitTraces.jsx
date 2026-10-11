import { useLayoutEffect, useRef } from 'react';
import { animate, createTimeline, stagger, svg, utils } from 'animejs';
import { EASE, TIME, prefersReducedMotion, watchVisibility } from '../motion';

/*
 * Each preset is a set of right-angled traces. `nodes` are points that lie on the trace.
 * A trace with `from` is a branch: it starts when the parent's pulse reaches that point.
 * Root traces own an independent looping timeline, so signals drift out of phase.
 */
export const PRESETS = {
  hero: {
    viewBox: '0 0 1400 600',
    traces: [
      {
        id: 'a',
        d: 'M0 60H260L290 90V150H600L630 120H1000L1030 90H1400',
        nodes: [[290, 120], [630, 120], [1000, 120]],
        dur: 5200,
        gap: 1800,
        offset: 0,
      },
      { id: 'a2', from: { trace: 'a', at: [1000, 120] }, d: 'M1000 120V300L1030 330H1400', nodes: [[1000, 300], [1230, 330]], dur: 2400 },
      {
        id: 'b',
        d: 'M1400 540H1100L1070 510H760L730 540H300L270 510H0',
        nodes: [[1070, 510], [730, 540], [270, 510]],
        dur: 6400,
        gap: 900,
        offset: 1500,
      },
      { id: 'b2', from: { trace: 'b', at: [760, 510] }, d: 'M760 510V430L790 400H1000', nodes: [[790, 400], [1000, 400]], dur: 2200 },
    ],
  },
  panel: {
    viewBox: '0 0 600 300',
    traces: [
      { id: 'a', d: 'M0 40H120L150 70H330L360 40H600', nodes: [[150, 70], [330, 70]], dur: 3800, gap: 1400, offset: 0 },
      { id: 'a2', from: { trace: 'a', at: [240, 70] }, d: 'M240 70V180L270 210H600', nodes: [[270, 210]], dur: 2600 },
      { id: 'b', d: 'M600 270H420L390 240H0', nodes: [[420, 270], [390, 240]], dur: 4400, gap: 600, offset: 1200 },
    ],
  },
  band: {
    viewBox: '0 0 1400 80',
    traces: [{ id: 'a', d: 'M0 40H400L430 20H900L930 60H1400', nodes: [[430, 20], [900, 20], [930, 60]], dur: 6000, gap: 1200, offset: 0 }],
  },
};

// Position of a point along a path as a 0..1 fraction, found by sampling.
const fractionOf = (path, [x, y]) => {
  const total = path.getTotalLength();
  let best = 0;
  let bestDist = Infinity;
  for (let l = 0; l <= total; l += 2) {
    const p = path.getPointAtLength(l);
    const d = (p.x - x) ** 2 + (p.y - y) ** 2;
    if (d < bestDist) {
      bestDist = d;
      best = l;
    }
  }
  return best / total;
};

const nodeKey = (id, [x, y]) => `${id}:${x}:${y}`;

export default function CircuitTraces({ preset = 'hero', className = '' }) {
  const ref = useRef(null);
  const { viewBox, traces } = PRESETS[preset];

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    const pathEl = (id) => el.querySelector(`[data-trace="${id}"]`);
    const pulseEl = (id) => el.querySelector(`[data-pulse="${id}"]`);
    const nodeEl = (id, pt) => el.querySelector(`[data-node="${nodeKey(id, pt)}"]`);

    const drawables = svg.createDrawable(el.querySelectorAll('.circuit-trace'));
    utils.set(drawables, { draw: '0 0' });

    // Adds a pulse that travels a trace, lighting each node as it passes.
    const addSignal = (tl, spec, start) => {
      const path = pathEl(spec.id);
      const pulse = pulseEl(spec.id);
      tl.add(pulse, { opacity: [0, 1], duration: 140 }, start)
        .add(pulse, { ...svg.createMotionPath(path), duration: spec.dur, ease: EASE.signal }, start)
        .add(pulse, { opacity: [1, 0], duration: 160 }, start + spec.dur - 160);
      spec.nodes.forEach((pt) => {
        const node = nodeEl(spec.id, pt);
        tl.add(node, { scale: [1, 2.6, 1], opacity: [0.4, 1, 0.4], duration: 650, ease: EASE.soft }, start + fractionOf(path, pt) * spec.dur);
      });
    };

    const loops = traces
      .filter((t) => !t.from)
      .map((root) => {
        const tl = createTimeline({ autoplay: false, loop: true, loopDelay: root.gap ?? TIME.loopDelay });
        addSignal(tl, root, root.offset ?? 0);
        traces
          .filter((t) => t.from?.trace === root.id)
          .forEach((branch) => {
            const join = fractionOf(pathEl(root.id), branch.from.at) * root.dur;
            addSignal(tl, branch, (root.offset ?? 0) + join);
          });
        return tl;
      });

    let drawn = false;
    let active = false;
    const drawIn = animate(drawables, {
      draw: ['0 0', '0 1'],
      duration: TIME.draw,
      delay: stagger(160),
      ease: EASE.draw,
      autoplay: false,
      onComplete: () => {
        drawn = true;
        if (active) loops.forEach((tl) => tl.play());
      },
    });

    const stopWatching = watchVisibility(
      el,
      {
        start: () => {
          active = true;
          if (drawn) loops.forEach((tl) => tl.play());
          else drawIn.play();
        },
        stop: () => {
          active = false;
          loops.forEach((tl) => tl.pause());
        },
      },
      0.1,
    );

    return () => {
      stopWatching();
      drawIn.revert();
      loops.forEach((tl) => tl.revert());
    };
  }, [traces]);

  return (
    <svg ref={ref} className={`circuit ${className}`} viewBox={viewBox} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {traces.map((t) => (
        <path key={t.id} data-trace={t.id} className="circuit-trace" d={t.d} />
      ))}
      {traces.flatMap((t) =>
        t.nodes.map((pt) => <circle key={nodeKey(t.id, pt)} data-node={nodeKey(t.id, pt)} className="circuit-node" cx={pt[0]} cy={pt[1]} r="3.5" />),
      )}
      {traces.map((t) => (
        <circle key={`p-${t.id}`} data-pulse={t.id} className="circuit-pulse" r="3.2" />
      ))}
    </svg>
  );
}
