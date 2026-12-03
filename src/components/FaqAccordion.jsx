import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '../content';

export default function FaqAccordion() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(() => faqItems.map((_, i) => i));
  const visible = faqItems.map((item, index) => ({ ...item, index }))
    .filter((item) => `${item.question} ${item.answer}`.toLowerCase().includes(query.trim().toLowerCase()));
  const toggle = (index) => setOpen((prev) => prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]);
  return (
    <div className="faq">
      <label htmlFor="faq-filter">Filter questions</label>
      <input id="faq-filter" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      <div className="choice-list">
        <button type="button" className="btn" onClick={() => setOpen(faqItems.map((_, i) => i))}>Expand all</button>
        <button type="button" className="btn" onClick={() => setOpen([])}>Collapse all</button>
      </div>
      <p aria-live="polite">{visible.length === 0 ? 'No questions match' : ''}</p>
      <div className="faq-list">
        {visible.map(({ question, answer, index, link, linkText }) => (
          <section className="faq-item" key={question}>
            <h2>
              <button type="button" className="faq-question" aria-expanded={open.includes(index)}
                aria-controls={`faq-answer-${index}`} onClick={() => toggle(index)}>
                {question}<ChevronDown size={20} aria-hidden="true" />
              </button>
            </h2>
            <div id={`faq-answer-${index}`} hidden={!open.includes(index)} className="faq-answer">
              <p>{answer}</p>
              {link && <a href={link === 'video' ? '#/progress?video' : '#/about'}>{linkText}</a>}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
