import { animate, createTimeline, stagger, svg, utils } from 'animejs';
import { EASE, TIME, watchVisibility } from '../motion';

const fractionOf = (path, [x, y]) => {
  const total = path.getTotalLength();
  let best = 0;
  let bestDist = Infinity;
  for (let length = 0; length <= total; length += 2) {
    const point = path.getPointAtLength(length);
    const distance = (point.x - x) ** 2 + (point.y - y) ** 2;
    if (distance < bestDist) {
      bestDist = distance;
      best = length;
    }
  }
  return best / total;
};

export default function circuitMotion(el, traces) {
  const pathEl = (id) => el.querySelector(`[data-trace="${id}"]`);
  const pulseEl = (id) => el.querySelector(`[data-pulse="${id}"]`);
  const nodeEl = (id, [x, y]) => el.querySelector(`[data-node="${id}:${x}:${y}"]`);
  const drawables = svg.createDrawable(el.querySelectorAll('.circuit-trace'));
  utils.set(drawables, { draw: '0 0' });

  const addSignal = (timeline, spec, start) => {
    const path = pathEl(spec.id);
    const pulse = pulseEl(spec.id);
    timeline.add(pulse, { opacity: [0, 1], duration: 140 }, start)
      .add(pulse, { ...svg.createMotionPath(path), duration: spec.dur, ease: EASE.signal }, start)
      .add(pulse, { opacity: [1, 0], duration: 160 }, start + spec.dur - 160);
    spec.nodes.forEach((point) => {
      const node = nodeEl(spec.id, point);
      timeline.add(node, { scale: [1, 2.6, 1], opacity: [0.4, 1, 0.4], duration: 650, ease: EASE.soft }, start + fractionOf(path, point) * spec.dur);
    });
  };
  const loops = traces.filter((trace) => !trace.from).map((root) => {
    const timeline = createTimeline({ autoplay: false, loop: true, loopDelay: root.gap ?? TIME.loopDelay });
    addSignal(timeline, root, root.offset ?? 0);
    traces.filter((trace) => trace.from?.trace === root.id).forEach((branch) => {
      const join = fractionOf(pathEl(root.id), branch.from.at) * root.dur;
      addSignal(timeline, branch, (root.offset ?? 0) + join);
    });
    return timeline;
  });
  let drawn = false;
  let active = false;
  const drawIn = animate(drawables, {
    draw: ['0 0', '0 1'], duration: TIME.draw, delay: stagger(160), ease: EASE.draw, autoplay: false,
    onComplete: () => {
      drawn = true;
      if (active) loops.forEach((timeline) => timeline.play());
    },
  });
  const stopWatching = watchVisibility(el, {
    start: () => {
      active = true;
      if (drawn) loops.forEach((timeline) => timeline.play());
      else drawIn.play();
    },
    stop: () => {
      active = false;
      drawIn.pause();
      loops.forEach((timeline) => timeline.pause());
    },
  }, 0.1);
  return () => {
    stopWatching();
    drawIn.revert();
    loops.forEach((timeline) => timeline.revert());
    utils.set(drawables, { draw: '0 1' });
  };
}
