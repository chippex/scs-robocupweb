export function MaskLine({ children }) {
  return (
    <span className="mask">
      <span className="mask-inner">{children}</span>
    </span>
  );
}

// A technical divider: a trace with one step that lights a junction node as it draws in.
export function Divider({ at = 30 }) {
  return (
    <div className="divider" data-reveal="divider" aria-hidden="true">
      <svg viewBox="0 0 1000 14" preserveAspectRatio="none" focusable="false">
        <path className="draw" d={`M0 11H${at * 10}V3H1000`} />
      </svg>
      <span className="rule-node" style={{ left: `${at}%` }}>
        <i />
      </span>
    </div>
  );
}

export default function SectionHead({ tag, lines, children }) {
  return (
    <header className="section-head">
      <Divider />
      <p className="small-tag">{tag}</p>
      <h2 data-reveal="mask">
        {lines.map((line) => (
          <MaskLine key={line}>{line}</MaskLine>
        ))}
      </h2>
      {children}
    </header>
  );
}
