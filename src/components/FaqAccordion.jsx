import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { useMotionOK, useMotionReady } from '../motion';
import { faqItems } from '../content';
import { renderGlossary } from '../glossary';

export default function FaqAccordion({ items = faqItems, hideShortFilter = false }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(() => items.map((_, i) => i));
  const id = useId();
  const filterId = items === faqItems ? 'faq-filter' : `${id}-filter`;
  const [bulk, setBulk] = useState(false);
  const enabled = useMotionOK();
  const ready = useMotionReady();
  const matching = items.map((item, index) => ({ ...item, index }))
    .filter((item) => `${item.question} ${item.answer}`.toLowerCase().includes(query.trim().toLowerCase()));
  const seenTerms = new Set();
  const visible = matching.map((item) => ({
    ...item,
    renderedAnswer: renderGlossary(item.answer, seenTerms),
  }));
  const toggle = (index) => {
    setBulk(false);
    setOpen((prev) => prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]);
  };
  return (
    <div className="faq">
      {(!hideShortFilter || items.length > 4) && <>
        <label htmlFor={filterId}>Filter questions</label>
        <input id={filterId} type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </>}
      <div className="choice-list">
        <button type="button" className="btn" onClick={() => { setBulk(true); setOpen(items.map((_, i) => i)); }}>Expand all</button>
        <button type="button" className="btn" onClick={() => { setBulk(true); setOpen([]); }}>Collapse all</button>
      </div>
      <p aria-live="polite">{visible.length === 0 ? 'No questions match' : ''}</p>
      <div className="faq-list">
        {visible.map(({ question, answer, index, link, linkText, url, renderedAnswer }) => (
          <section className="faq-item card" key={question}>
            <h2>
              <button type="button" className="faq-question" aria-expanded={open.includes(index)}
                aria-controls={`${id}-answer-${index}`} onClick={() => toggle(index)}>
                {question}<m.span className="faq-chevron" aria-hidden="true" initial={false}
                  animate={{ rotate: open.includes(index) ? 180 : 0 }}
                  transition={{ duration: enabled && ready ? 0.25 : 0 }}><ChevronDown size={20} /></m.span>
              </button>
            </h2>
            <div id={`${id}-answer-${index}`} inert={!open.includes(index) || undefined} aria-hidden={!open.includes(index)}>
              <AnimatePresence initial={false}>
                {open.includes(index) && (
                  <m.div key="answer" className="faq-answer"
                    initial={enabled && ready ? { height: 0, opacity: 0.6 } : false}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0.6 }}
                    transition={{ duration: enabled && ready ? 0.25 : 0, delay: enabled && ready && bulk ? index * 0.04 : 0 }}>
                    {answer.trim() && <p>{renderedAnswer}</p>}
                    {link && <a href={link === 'official' ? url : link === 'video' ? '#/progress?video' : link === 'nationals' ? '#/nationals' : link === 'robot' ? '#/robot?green' : '#/about'} target={link === 'official' ? '_blank' : undefined} rel={link === 'official' ? 'noopener noreferrer' : undefined}>{linkText}</a>}
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
