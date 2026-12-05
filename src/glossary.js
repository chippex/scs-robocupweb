import { createElement } from 'react';
import Term from './components/Term';

const termPattern = /(lack of progress|checkpoints?|calibration|autonomous|intersections?)/gi;

export function renderGlossary(text, seen) {
  return text.split(termPattern).map((part, index) => {
    const normalized = part.toLowerCase();
    const term = normalized.startsWith('lack of progress')
      ? 'lack of progress'
      : normalized.startsWith('checkpoint')
        ? 'checkpoint'
        : normalized.startsWith('calibration')
          ? 'calibration'
          : normalized.startsWith('autonomous')
            ? 'autonomous'
            : normalized.startsWith('intersection')
              ? 'intersection'
              : null;

    if (!term || seen.has(term)) return part;
    seen.add(term);
    return createElement(Term, { key: `${term}-${index}`, term }, part);
  });
}
