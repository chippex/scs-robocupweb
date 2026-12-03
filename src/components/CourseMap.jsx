import { useImperativeHandle, useRef, useState } from 'react';

const FEATURES = [
  { id: 'placement', x: 810, y: 300, label: 'T-marked approach', confidence: 'Confirmed', evidence: 'Bob is placed near a T marking at 00:00–00:03. The rendering shows a similar marking; its official start or finish status is not established.' },
  { id: 'junction', x: 716, y: 227, label: 'Green-marked junctions', confidence: 'Confirmed', evidence: 'Junctions and green squares appear in the rendering and at 00:06–00:18. Some adjacent line ends appear separated in the video; their exact correspondence to the rendering is uncertain.' },
  { id: 'steps', x: 660, y: 318, label: 'Stepped line', confidence: 'Confirmed', evidence: 'The distinctive stepped path appears in the rendering and at 00:18–00:28; it leads toward the tilting platform in the video.' },
  { id: 'tilt', x: 610, y: 360, label: 'Tilting platform', confidence: 'Confirmed', evidence: 'The platform shown in the rendering resembles the seesaw Bob crosses at 00:28–00:31.' },
  { id: 'curves', x: 425, y: 431, label: 'Curves and sharp turns', confidence: 'Confirmed', evidence: 'The wavy line, large rounded turn and adjacent angular bends appear in the rendering and at 00:32–00:45.' },
  { id: 'crossing', x: 419, y: 381, label: 'Central crossing', confidence: 'Confirmed', evidence: 'A green-marked crossing beside the curved section is visible in the rendering and at 00:33–00:39 and 00:52–00:57.' },
  { id: 'obstacle', x: 289, y: 415, label: 'Object beside the line', confidence: 'Probable', evidence: 'The model shows a cylinder by the line; a bottle occupies a similar position at 00:46–00:51. Their exact dimensions and placement are not established.' },
  { id: 'bridge', x: 579, y: 86, label: 'Elevated section', confidence: 'Confirmed', evidence: 'The elevated, supported section with a return turn appears in the rendering and at 01:00–01:13. The video cuts to this view at 01:00.' },
  { id: 'ramp', x: 471, y: 250, label: 'Marked slope', confidence: 'Confirmed', evidence: 'A sloped surface with short transverse strips appears in the rendering and at 01:14–01:20.' },
  { id: 'area', x: 232, y: 267, label: 'Walled area', confidence: 'Probable', evidence: 'A walled area with coloured corners appears in the model; a walled area with a red corner is visible at 00:32–00:59. The model’s objects and the area’s use are not confirmed by the video.' },
  { id: 'discs', x: 711, y: 351, label: 'Orange discs in model', confidence: 'Uncertain', evidence: 'The rendering contains orange discs, but their purpose and presence on the filmed course are not established.' },
  { id: 'gap', x: 688, y: 263, label: 'Line break near junction', confidence: 'Uncertain', evidence: 'Separated line ends are visible near the junction at 00:17–00:19. Their exact position in the rendering and whether they are an intentional gap are uncertain.' },
  { id: 'red', x: 563, y: 339, label: 'Red marking', confidence: 'Probable', evidence: 'A red stripe appears near the tilting platform in the model, and red tape appears near the slope at 00:20–00:24 and 01:21–01:23. Their exact correspondence and meaning are unconfirmed.' },
];

const SIMULATION_PATH = 'M331 469L370 456C365 448 376 437 389 441C403 445 413 454 424 448C431 444 434 439 430 433C440 430 448 425 454 428C470 434 486 431 494 423C501 415 494 408 482 406L454 410L420 382';

export default function CourseMap({ ref }) {
  const [selected, setSelected] = useState(FEATURES[0].id);
  const [zoom, setZoom] = useState(1);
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
      <p>Based on the course rendering and the track-testing video. The rendering is a model, not a surveyed plan; the filmed setup may differ. The layout is not to scale.</p>
      <p>Numbered areas link visible landmarks to footage. The small robot follows the <button type="button" className="course-map-text-link" onClick={() => document.getElementById('line-follow-demo').scrollIntoView({ block: 'start', behavior: 'instant' })}>illustrative demo above</button>, not recorded telemetry; its path through the curved section is approximate and its line loss is hypothetical.</p>
      <div className="course-map-tools" aria-label="Map zoom controls">
        <button type="button" className="btn" onClick={() => setZoom((value) => Math.max(1, value - 0.5))} disabled={zoom === 1}>Zoom out</button>
        <span className="mono" aria-live="polite">{Math.round(zoom * 100)}%</span>
        <button type="button" className="btn" onClick={() => setZoom((value) => Math.min(3, value + 0.5))} disabled={zoom === 3}>Zoom in</button>
        <button type="button" className="btn" onClick={() => setZoom(1)}>Reset zoom</button>
      </div>
      <p className="demo-note">Zoom in, then scroll or use arrow keys in the map to pan. Select a numbered marker or its matching feature below.</p>
      <div className={`course-map-viewport${zoom > 1 ? ' is-zoomed' : ''}`} tabIndex="0" role="region" aria-label="Course map, scroll to pan when zoomed">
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
              className={`course-map-marker is-${feature.confidence.toLowerCase()}`}
              transform={`translate(${feature.x} ${feature.y})`}
              role="button"
              tabIndex="0"
              aria-label={`${index + 1}. ${feature.label}, ${feature.confidence}`}
              aria-pressed={selected === feature.id}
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
      <div className="course-map-legend">
        <span><i className="map-key-confirmed" /> Confirmed in both sources</span>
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
      <div className="course-map-features" aria-label="Course features">
        {FEATURES.map((feature, index) => (
          <button type="button" key={feature.id} aria-pressed={selected === feature.id} onClick={() => setSelected(feature.id)}>
            <span className="mono">{String(index + 1).padStart(2, '0')}</span> {feature.label}
          </button>
        ))}
      </div>
      <p className="demo-note">Start and finish designation, checkpoint locations, any black zone, rescue objects in the filmed setup, and obscured connections remain unconfirmed. The video’s cut at 01:00 prevents establishing a continuous filmed route through the whole course.</p>
    </section>
  );
}
