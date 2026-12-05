import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { m } from 'motion/react';
import { PlainPresence, useMotionOK, useMotionPresence, useMotionReady } from '../motion';
import { faqItems } from '../content';
import { renderGlossary } from '../glossary';

export default function FaqAccordion() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(() => faqItems.map((_, i) => i));
  const [bulk, setBulk] = useState(false);
  const [usePresence, setUsePresence] = useState(false);
  const enabled = useMotionOK();
  const ready = useMotionReady();
  const animatedPresence = useMotionPresence();
  const Presence = usePresence && animatedPresence ? animatedPresence : PlainPresence;
  const matching = faqItems.map((item, index) => ({ ...item, index }))
    .filter((item) => `${item.question} ${item.answer}`.toLowerCase().includes(query.trim().toLowerCase()));
  const seenTerms = new Set();
  const visible = matching.map((item) => ({
    ...item,
    renderedAnswer: renderGlossary(item.answer, seenTerms),
  }));
  const toggle = (index) => {
    setBulk(false);
    if (animatedPresence) setUsePresence(true);
    setOpen((prev) => prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]);
  };
  return (
    <div className="faq">
      <label htmlFor="faq-filter">Filter questions</label>
      <input id="faq-filter" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      <div className="choice-list">
        <button type="button" className="btn" onClick={() => { if (animatedPresence) setUsePresence(true); setBulk(true); setOpen(faqItems.map((_, i) => i)); }}>Expand all</button>
        <button type="button" className="btn" onClick={() => { if (animatedPresence) setUsePresence(true); setBulk(true); setOpen([]); }}>Collapse all</button>
      </div>
      <p aria-live="polite">{visible.length === 0 ? 'No questions match' : ''}</p>
      <div className="faq-list">
        {visible.map(({ question, index, link, linkText, renderedAnswer }) => (
          <section className="faq-item card" key={question}>
            <h2>
              <button type="button" className="faq-question" aria-expanded={open.includes(index)}
                aria-controls={`faq-answer-${index}`} onClick={() => toggle(index)}>
                {question}<m.span className="faq-chevron" aria-hidden="true" initial={false}
                  animate={{ rotate: open.includes(index) ? 180 : 0 }}
                  transition={{ duration: enabled && ready ? 0.25 : 0 }}><ChevronDown size={20} /></m.span>
              </button>
            </h2>
            <div id={`faq-answer-${index}`} inert={!open.includes(index) || undefined} aria-hidden={!open.includes(index)}>
              <Presence initial={false}>
                {open.includes(index) && (
                  <m.div key="answer" className="faq-answer"
                    initial={enabled && ready ? { height: 0, opacity: 0.6 } : false}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0.6 }}
                    transition={{ duration: enabled && ready ? 0.25 : 0, delay: enabled && ready && bulk ? index * 0.04 : 0 }}>
                    <p>{renderedAnswer}</p>
                    {link && <a href={link === 'video' ? '#/progress?video' : '#/about'}>{linkText}</a>}
                  </m.div>
                )}
              </Presence>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
