import { useEffect, useRef, useState } from 'react';
import { faqItems, galleryItems, navItems, robotFocus, specRows } from '../content';
import './lab.css';

const stats = [
  { value: '30 cm', label: robotFocus[2].points[0] },
  { value: '25 mm', label: robotFocus[2].points[2] },
  { value: '20 cm', label: robotFocus[2].points[0] },
];

export default function LabPage() {
  const [variant, setVariant] = useState('a');
  const [solid, setSolid] = useState(false);
  const [activeNav, setActiveNav] = useState(null);
  const root = useRef(null);
  const frame = useRef(0);
  const pending = useRef(null);
  const last = useRef(null);
  const faq = faqItems[2];

  useEffect(() => {
    const oldTitle = document.title;
    const existing = document.querySelector('meta[name="robots"]');
    const oldContent = existing?.getAttribute('content');
    const meta = existing || document.createElement('meta');
    meta.setAttribute('name', 'robots');
    meta.setAttribute('content', 'noindex');
    if (!existing) document.head.appendChild(meta);
    document.title = 'Glass test (not part of the site)';
    return () => {
      document.title = oldTitle;
      if (!existing) meta.remove();
      else if (oldContent === null) existing.removeAttribute('content');
      else existing.setAttribute('content', oldContent);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) {
          target.style.removeProperty('--glow-opacity');
          if (last.current === target) last.current = null;
        }
      });
    });
    root.current.querySelectorAll('.glass').forEach((surface) => observer.observe(surface));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const moveHighlight = (event) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const surface = event.target.closest('.glass');
    if (!surface || !root.current?.contains(surface)) return;
    pending.current = { surface, x: event.clientX, y: event.clientY };
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      const { surface: target, x, y } = pending.current;
      const bounds = target.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight || bounds.right <= 0 || bounds.left >= window.innerWidth) {
        frame.current = 0;
        return;
      }
      if (last.current && last.current !== target) last.current.style.removeProperty('--glow-opacity');
      target.style.setProperty('--glow-x', `${x - bounds.left}px`);
      target.style.setProperty('--glow-y', `${y - bounds.top}px`);
      target.style.setProperty('--glow-opacity', '1');
      last.current = target;
      frame.current = 0;
    });
  };

  const clearHighlight = () => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    last.current?.style.removeProperty('--glow-opacity');
    last.current = null;
  };

  return (
    <div className="lab" ref={root} data-variant={variant} data-solid={solid ? 'true' : 'false'} onPointerMove={moveHighlight} onPointerLeave={clearHighlight}>
      <a className="lab-skip" href="#lab-main" onClick={(event) => { event.preventDefault(); document.getElementById('lab-main')?.focus(); }}>Skip to content</a>
      <div className="lab-orb lab-orb-one" aria-hidden="true" />
      <div className="lab-orb lab-orb-two" aria-hidden="true" />
      <div className="lab-wrap">
        <header className="lab-header">
          <a className="lab-brand" href="#/">SPARE<br />CHANGE<br />STUDIOS</a>
          <nav className="lab-nav glass" aria-label="Main navigation" onPointerLeave={() => setActiveNav(null)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActiveNav(null); }}>
            <span className="lab-nav-highlight" aria-hidden="true" style={{ '--nav-index': activeNav ?? 0, opacity: activeNav === null ? 0 : 1 }} />
            {navItems.map(({ id, label }, index) => (
              <a key={id} href={id === 'home' ? '#/' : `#/${id}`} onPointerEnter={() => setActiveNav(index)} onFocus={() => setActiveNav(index)}>{label}</a>
            ))}
          </nav>
        </header>

        <main id="lab-main" tabIndex={-1}>
          <section className="lab-hero" aria-labelledby="lab-title">
            <figure className="lab-hero-photo">
              <img src="/photos/robot-chassis-1.jpg" alt={galleryItems[0].alt} width="1600" height="1200" />
              <figcaption>{galleryItems[0].title}</figcaption>
            </figure>
            <div className="lab-hero-card glass">
              <p className="lab-eyebrow">RoboCupJunior Rescue Line</p>
              <h1 id="lab-title">BOB THE<br /><span>BUILD</span></h1>
              <p>We are <strong>Spare Change Studios</strong>.</p>
              <p>We are building Bob, a LEGO SPIKE Prime robot designed to follow a black line using colour sensors, for RoboCupJunior Rescue Line.</p>
              <div className="lab-actions">
                <a className="lab-button lab-button-solid" href="#/robot">Meet Bob <span aria-hidden="true">↗</span></a>
                <a className="lab-button" href="#/progress">See our progress <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </section>

          <section className="lab-facts-layout" aria-labelledby="lab-facts-title">
            <div className="lab-section-heading">
              <p className="lab-eyebrow">Robot / LEGO SPIKE Prime</p>
              <h2>How Bob follows<br />the line.</h2>
              <p>{robotFocus[0].text}</p>
            </div>
            <div className="lab-facts glass">
              <h2 className="lab-eyebrow" id="lab-facts-title">Quick facts</h2>
              <dl>{specRows.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            </div>
          </section>

          <section className="lab-stats glass" aria-label="The course">
            {stats.map(({ value, label }) => <div key={value}><strong>{value}</strong><p>{label}</p></div>)}
          </section>

          <section className="lab-gallery" aria-labelledby="lab-gallery-title">
            <div className="lab-gallery-heading"><p className="lab-eyebrow">Photos and video</p><h2 id="lab-gallery-title">Photos of Bob</h2></div>
            <div className="lab-gallery-grid">
              {galleryItems.map((item) => (
                <figure key={item.id}>
                  {item.video
                    ? <video src={item.video} controls preload="metadata" playsInline aria-label={item.title} />
                    : <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" style={{ objectFit: item.fit || 'cover' }} />}
                  <figcaption className="glass"><span>{item.tag}</span><strong>{item.title}</strong></figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="lab-faq" aria-labelledby="lab-faq-title">
            <div><p className="lab-eyebrow">FAQ</p><h2 id="lab-faq-title">Questions<br />about Bob.</h2></div>
            <details className="glass">
              <summary>{faq.question}<span aria-hidden="true">+</span></summary>
              <p>{faq.answer}</p>
            </details>
          </section>
        </main>
        <footer className="lab-footer glass">
          <span>RoboCupJunior Rescue Line · LEGO SPIKE Prime</span>
          <a href="#/about">About <span aria-hidden="true">↗</span></a>
        </footer>
      </div>

      <aside className="lab-controls glass" aria-label="Glass test controls">
        <fieldset>
          <legend>Variant</legend>
          <label><input type="radio" name="lab-variant" value="a" checked={variant === 'a'} onChange={() => setVariant('a')} /><span>Variant A</span></label>
          <label><input type="radio" name="lab-variant" value="b" checked={variant === 'b'} onChange={() => setVariant('b')} /><span>Variant B</span></label>
        </fieldset>
        <label className="lab-solid-toggle"><input type="checkbox" checked={solid} onChange={(event) => setSolid(event.target.checked)} /><span>Simulate reduced transparency</span></label>
      </aside>
    </div>
  );
}
