import { useState } from 'react';
import { funFacts } from '../content';

export default function FunFact({ compact = false }) {
  const [index, setIndex] = useState(0);
  return (
    <div className={`fun-fact${compact ? ' fun-fact-compact' : ''}`}>
      <p>
        <strong>Did you know?</strong>{' '}
        <span aria-live="polite">{funFacts[index]}</span>
      </p>
      <button type="button" className="btn" onClick={() => setIndex((current) => (current + 1) % funFacts.length)}>
        Another
      </button>
    </div>
  );
}
