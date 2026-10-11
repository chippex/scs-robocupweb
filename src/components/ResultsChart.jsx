const W = 640;
const H = 300;
const PAD = { l: 56, r: 24, t: 24, b: 48 };

export default function ResultsChart({ data = [], yLabel = 'Measured value (unit TBC)', xLabel = 'Run' }) {
  const innerW = W - PAD.l - PAD.r;
  const innerH = H - PAD.t - PAD.b;
  const max = Math.max(...data.map((d) => d.value), 0);
  const step = data.length ? innerW / data.length : 0;

  return (
    <div data-reveal="chart" className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={data.length ? 'Bar chart of supplied test results' : 'Empty results chart: no measurements have been supplied yet'}>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} className="draw chart-grid" d={`M${PAD.l} ${PAD.t + (innerH / 3) * i}H${W - PAD.r}`} />
        ))}
        <path className="draw chart-axis" d={`M${PAD.l} ${PAD.t}V${H - PAD.b}H${W - PAD.r}`} />

        {data.map((d, i) => {
          const h = max ? (d.value / max) * innerH : 0;
          return <rect key={d.label} className="bar" x={PAD.l + step * i + step * 0.18} y={H - PAD.b - h} width={step * 0.64} height={h} />;
        })}

        <g className="mono-text">
          <text className="fade-label" x={PAD.l} y={H - 14}>{xLabel.toUpperCase()}</text>
          <text className="fade-label" x={PAD.l + 8} y={PAD.t - 8}>{yLabel.toUpperCase()}</text>
          {!data.length && (
            <text className="fade-label chart-empty" x={PAD.l + innerW / 2} y={PAD.t + innerH / 2} textAnchor="middle">
              NO MEASUREMENTS SUPPLIED YET
            </text>
          )}
        </g>
      </svg>
    </div>
  );
}
