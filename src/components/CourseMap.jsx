import { useImperativeHandle, useRef, useState } from 'react';

const FEATURES = [
  { id: 'placement', type: 'landmark', x: 810, y: 300, label: 'T-marked approach', confidence: 'Confirmed', evidence: 'A T-shaped line marking and Bob are visible together at 00:00–00:03. This does not establish that the marking is the official start.' },
  { id: 'junction', type: 'intersection', x: 716, y: 227, label: 'Green-marked junctions', confidence: 'Confirmed', evidence: 'Line junctions and green squares are visible in the rendering and footage. The filmed route through each junction is not established by this view.' },
  { id: 'steps', type: 'line-shape', x: 660, y: 318, label: 'Stepped line', confidence: 'Confirmed', evidence: 'A stepped black line is visible in the footage around 00:18–00:28.' },
  { id: 'tilt', type: 'seesaw', x: 610, y: 360, label: 'Tilting platform', confidence: 'Confirmed', evidence: 'Bob crosses a tilting platform around 00:28–00:31; its position on this rendering is approximate.' },
  { id: 'curves', type: 'line-shape', x: 425, y: 431, label: 'Curves and sharp turns', confidence: 'Confirmed', evidence: 'Wavy, rounded and angular line sections are visible in the footage around 00:32–00:45.' },
  { id: 'crossing', type: 'intersection', x: 419, y: 381, label: 'Central crossing', confidence: 'Confirmed', evidence: 'A green-marked crossing beside a curved section is visible in the rendering and footage. The exact route choice is not shown clearly.' },
  { id: 'obstacle', type: 'object', x: 289, y: 415, label: 'Object beside the line', confidence: 'Probable', evidence: 'A bottle is visible near a straight line section around 00:46–00:51. Its role and exact placement in the rendering are unclear.' },
  { id: 'bridge', type: 'elevated-track', x: 579, y: 86, label: 'Elevated section', confidence: 'Confirmed', evidence: 'An elevated, supported line section with a return turn is visible around 01:00–01:13. The view changes at 01:00.' },
  { id: 'ramp', type: 'ramp', x: 471, y: 250, label: 'Marked slope', confidence: 'Confirmed', evidence: 'A sloped surface with transverse strips is visible around 01:14–01:20. The strips’ purpose is not identified.' },
  { id: 'area', type: 'barrier', x: 232, y: 267, label: 'Walled area', confidence: 'Probable', evidence: 'A walled area is visible in the rendering and footage around 00:32–00:59. Its objects and use are not established.' },
  { id: 'discs', type: 'unclear', x: 711, y: 351, label: 'Orange discs in model', confidence: 'Uncertain', evidence: 'Orange discs are visible in the rendering. Their purpose and presence on the filmed course are not established.' },
  { id: 'gap', type: 'unclear', x: 688, y: 263, label: 'Separated line ends (unclear)', confidence: 'Uncertain', evidence: 'Short separated line segments are visible in footage near a junction. Whether this is an intentional gap and how it corresponds to the rendering are unclear.' },
  { id: 'red', type: 'unclear', x: 563, y: 339, label: 'Red tape near the line', confidence: 'Uncertain', evidence: 'Red tape is visible near the line in the footage around 00:20–00:24 and 01:21–01:23. Its meaning and relation to the rendering are unclear.' },
];

const SIMULATION_PATH = 'M331 469L370 456C365 448 376 437 389 441C403 445 413 454 424 448C431 444 434 439 430 433C440 430 448 425 454 428C470 434 486 431 494 423C501 415 494 408 482 406L454 410L420 382';
const TYPE_LABELS = {
  landmark: 'Line landmark',
  intersection: 'Intersections',
  'line-shape': 'Line shapes',
  seesaw: 'Tilting platform',
  object: 'Nearby object',
  'elevated-track': 'Elevated track',
  ramp: 'Slope',
  barrier: 'Walled area',
  unclear: 'Unclear items',
};
const FEATURE_TYPES = Object.keys(TYPE_LABELS);

// TODO(team): locate the official start, checkpoints and evacuation zone from the course footage.
// TODO(team): confirm whether the separated line ends are a gap and identify the transverse strips' purpose.

export default function CourseMap({ ref }) {
  const [selected, setSelected] = useState(FEATURES[0].id);
  const [zoom, setZoom] = useState(1);
  const [visibleTypes, setVisibleTypes] = useState(FEATURE_TYPES);
  const pathRef = useRef(null);
  const robotRef = useRef(null);
  const active = FEATURES.find((feature) => feature.id === selected);

  useImperativeHandle(ref, () => ({
    updateSimulation({ along, offset, turn }) {
      const path = pathRef.current;
      const length = path.getTotalLength();
      // Align the illustrative loss with an open side of the model's curved line.
      const mapAlong = along <= 0.42 ? along * (0.35 / 0.42) : 0.35 + (along - 0.42) * (0.59 / 0.52);
      const at = mapAlong * length;
      const point = path.getPointAtLength(at);
      const before = path.getPointAtLength(Math.max(0, at - 1));
      const after = path.getPointAtLength(Math.min(length, at + 1));
      const angle = Math.atan2(after.y - before.y, after.x - before.x);
      const distance = offset * 0.55;
      const x = point.x - Math.sin(angle) * distance;
      const y = point.y + Math.cos(angle) * distance;
      robotRef.current.setAttribute('transform', `translate(${x} ${y}) rotate(${(angle + turn) * 180 / Math.PI})`);
    },
  }), []);

  return (
    <section id="course-evidence-map" className="course-map" aria-labelledby="course-map-title">
      <h2 className="sub-title mono" id="course-map-title">Course evidence map</h2>
      <p>Based on visible landmarks in the course rendering and track-testing video. The rendering is a model, not a surveyed plan; the filmed setup may differ. Schematic, not to scale.</p>
      <p>Numbered areas link visible landmarks to footage. The small robot follows the <button type="button" className="course-map-text-link" onClick={() => document.getElementById('line-follow-demo').scrollIntoView({ block: 'start', behavior: 'instant' })}>illustrative demo above</button>, not recorded telemetry; its path through the curved section is approximate and its line loss is hypothetical.</p>
      <p className="demo-note">At intersections, no green or green only on the left means straight; green only on the right means right; bottom-left and top-right diagonal markers mean left. Other marker patterns: to be added. The footage does not establish the intended route at every mapped intersection.</p>
      <div className="course-map-tools" aria-label="Map zoom controls">
        <button type="button" className="btn" onClick={() => setZoom((value) => Math.max(1, value - 0.5))} disabled={zoom === 1}>Zoom out</button>
        <span className="mono" aria-live="polite">{Math.round(zoom * 100)}%</span>
        <button type="button" className="btn" onClick={() => setZoom((value) => Math.min(3, value + 0.5))} disabled={zoom === 3}>Zoom in</button>
        <button type="button" className="btn" onClick={() => setZoom(1)}>Reset zoom</button>
      </div>
      <p className="demo-note">Zoom in, then scroll or use arrow keys in the map to pan. Select a numbered marker or its matching feature below.</p>
      <div className="course-map-filters" role="group" aria-label="Show or hide course feature types">
        {FEATURE_TYPES.map((type) => {
          const shown = visibleTypes.includes(type);
          return (
            <button
              type="button"
              key={type}
              className="course-map-filter"
              aria-pressed={shown}
              onClick={() => setVisibleTypes((current) => shown ? current.filter((value) => value !== type) : [...current, type])}
            >
              {shown ? 'Hide' : 'Show'} {TYPE_LABELS[type]}
            </button>
          );
        })}
      </div>
      <div className="course-map-mat">
      <div className={`course-map-viewport card${zoom > 1 ? ' is-zoomed' : ''}`} tabIndex="0" role="region" aria-label="Course map, scroll to pan when zoomed">
        <svg viewBox="0 0 945 616" role="group" aria-label="Course rendering with interactive evidence markers and illustrative robot position" style={{ width: `${zoom * 100}%` }}>
          <image href="/image.png" width="945" height="616" />
          <path ref={pathRef} className="course-map-simulation-path" d={SIMULATION_PATH} />
          <g ref={robotRef} className="course-map-robot" transform="translate(331 469)" aria-hidden="true">
            <rect x="-9" y="-7" width="18" height="14" />
            <path d="M4 -4L8 0L4 4" />
          </g>
          {FEATURES.map((feature, index) => (
            <g
              key={feature.id}
              className={`course-map-marker is-${feature.confidence.toLowerCase()} is-type-${feature.type}`}
              transform={`translate(${feature.x} ${feature.y})`}
              role="button"
              tabIndex="0"
              aria-label={`${index + 1}. ${feature.label}, ${TYPE_LABELS[feature.type]}, ${feature.confidence}`}
              aria-pressed={selected === feature.id}
              display={visibleTypes.includes(feature.type) ? undefined : 'none'}
              onClick={() => setSelected(feature.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelected(feature.id);
                }
              }}
            >
              <circle r="13" />
              <text y="4" textAnchor="middle">{index + 1}</text>
            </g>
          ))}
        </svg>
      </div>
      </div>
      <div className="course-map-legend">
        <span><i className="map-key-confirmed" /> Seen in rendering and footage</span>
        <span><i className="map-key-probable" /> Probable match</span>
        <span><i className="map-key-uncertain" /> Uncertain placement or source-only</span>
        <span><i className="map-key-route" /> Illustrative demo route</span>
        <span><i className="map-key-robot" /> Illustrative robot position</span>
      </div>
      <div className="course-map-detail" aria-live="polite">
        <p className="mono">{active.confidence}</p>
        <h3>{active.label}</h3>
        <p>{active.evidence}</p>
      </div>
      <ol className="course-map-features" aria-label="Visible course elements">
        {FEATURES.filter((feature) => visibleTypes.includes(feature.type)).map((feature) => {
          const index = FEATURES.indexOf(feature);
          return (
            <li key={feature.id}>
              <button type="button" aria-pressed={selected === feature.id} onClick={() => setSelected(feature.id)}>
                <span className="mono">{String(index + 1).padStart(2, '0')}</span> {feature.label}
              </button>
            </li>
          );
        })}
      </ol>
      <p className="demo-note">Start and checkpoint locations are not established in the footage; the start tile is a checkpoint under the rules. The walled area is not confirmed as an evacuation zone. Gaps, speed bumps and the evacuation zone are not placed on this map because their locations are not clear in the footage. The video changes views and does not establish one continuous route through the full course.</p>
    </section>
  );
}
