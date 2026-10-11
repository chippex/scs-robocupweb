import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, GitBranch } from 'lucide-react';
import { useSiteMotion } from './motion';
import {
  eventFacts,
  galleryItems,
  journalEntries,
  logEntries,
  navItems,
  overviewFacts,
  repoNotes,
  REPO_URL,
  robotFocus,
  specRows,
  teamMembers,
  testingRows,
  testRuns,
} from './content';
import SectionHead, { Divider, MaskLine } from './components/SectionHead';
import RobotSchematic from './components/RobotSchematic';
import RobotExplorer from './components/RobotExplorer';
import LineFollowerDemo from './components/LineFollowerDemo';
import ResultsChart from './components/ResultsChart';
import GalleryItem from './components/GalleryItem';
import CircuitTraces from './components/CircuitTraces';
import DataFlow from './components/DataFlow';
import GreenSignals from './components/GreenSignals';
import waffleChip from './assets/waffle-chip.svg';
import './App.css';

const PAGES = navItems.map(({ id }) => id);
const TITLES = Object.fromEntries(navItems.map(({ id, label }) => [id, label]));

const readPage = () => {
  const id = window.location.hash.replace(/^#\/?/, '');
  return PAGES.includes(id) ? id : 'home';
};
const href = (id) => (id === 'home' ? '#/' : `#/${id}`);

function PageHead({ tag, lines, lede }) {
  return (
    <header className="page-head">
      <Divider />
      <div className="page-head-row">
        <div>
          <p className="small-tag">{tag}</p>
          <h1 className="page-title" data-reveal="mask">
            {lines.map((line) => (
              <MaskLine key={line}>{line}</MaskLine>
            ))}
          </h1>
        </div>
        {lede && <p className="lede" data-reveal="stagger"><span data-item>{lede}</span></p>}
      </div>
    </header>
  );
}

function PageLink({ to, children }) {
  return (
    <a className="btn" href={href(to)}>
      <span>{children}</span>
      <ArrowUpRight className="btn-arrow" size={16} aria-hidden="true" />
    </a>
  );
}

function Home() {
  return (
    <>
      <section className="hero-layout" aria-labelledby="hero-title">
        <div className="hero-bg" aria-hidden="true">
          <div data-parallax="0.06" className="hero-bg-grid" />
          <CircuitTraces preset="hero" className="hero-circuit" />
        </div>

        <div className="top-meta">
          <span className="meta-text">RoboCupJunior Line Rescue</span>
          <span className="meta-text meta-right">LEGO SPIKE Prime robot project</span>
        </div>

        <div className="hero-content">
          <div className="hero-copy">
            <h1 className="headline" id="hero-title">
              <MaskLine>BOB THE</MaskLine>
              <MaskLine><span className="title-code">BUILD</span></MaskLine>
            </h1>
            <p className="hero-by hero-sub">A project by <strong>Spare Change Studios</strong></p>
            <p className="hero-lede hero-sub">
              Our autonomous RoboCupJunior Line Rescue robot, built from LEGO SPIKE Prime. Colour sensors let it detect and follow a black line.
            </p>
            <div className="hero-cta">
              <a href={href('robot')} className="btn btn-solid">
                <span>Explore the robot</span>
                <ArrowUpRight className="btn-arrow" size={16} aria-hidden="true" />
              </a>
              <PageLink to="testing">Testing &amp; log</PageLink>
            </div>
          </div>

          <figure className="hero-visual">
            <RobotSchematic />
            <figcaption className="fig-caption mono">Fig. 01 — Conceptual schematic. Not CAD, not to scale.</figcaption>
          </figure>
        </div>
      </section>

      <dl className="facts overview" data-reveal="stagger" data-from="left" data-step="70">
        {overviewFacts.map(({ label, value }) => (
          <div key={label} data-item>
            <dt className="mono">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <section className="band-section split">
        <div>
          <SectionHead tag="Featured / The robot" lines={['Engineered around', 'the line.']} />
          <p className="lede" data-reveal="stagger"><span data-item>Sensors read the line, code decides, motors respond. Each stage is documented with the reasoning behind it and the test that justified it.</span></p>
          <dl className="spec-list" data-reveal="stagger" data-step="60">
            {specRows.slice(0, 4).map(({ label, value, status }) => (
              <div key={label} data-item>
                <dt className="mono">{label}</dt>
                <dd>{value}</dd>
                <span className={`status status-${status}`} aria-label={status === 'confirmed' ? 'Confirmed' : 'To be supplied'} />
              </div>
            ))}
          </dl>
          <PageLink to="robot">Full specification</PageLink>
        </div>
        <div className="panel">
          <CircuitTraces preset="panel" className="panel-circuit" />
          <DataFlow />
        </div>
      </section>

      <section className="band-section split split-demo">
        <div>
          <SectionHead tag="Preview / Testing" lines={['Measured,', 'never assumed.']} />
          <p className="lede" data-reveal="stagger"><span data-item>A conceptual look at how sensors steer a robot along a line. Real runs, results and the development log are on the testing page.</span></p>
          <PageLink to="testing">Testing &amp; log</PageLink>
        </div>
        <LineFollowerDemo />
      </section>
    </>
  );
}

function Robot() {
  return (
    <section className="page-section">
      <PageHead tag="Robot" lines={['Built around', 'the rescue task.']} />
      <div className="split split-even">
        <RobotExplorer items={robotFocus} />
        <div className="panel panel-spec">
          <CircuitTraces preset="panel" className="panel-circuit" />
          <h2 className="ledger-title mono">Specifications</h2>
          <dl className="spec-list spec-list-full" data-reveal="stagger" data-step="60">
            {specRows.map(({ label, value, status }) => (
              <div key={label} data-item>
                <dt className="mono">{label}</dt>
                <dd>{value}</dd>
                <span className={`status status-${status}`} aria-label={status === 'confirmed' ? 'Confirmed' : 'To be supplied'} />
              </div>
            ))}
          </dl>
          <p className="legend mono"><span className="status status-confirmed" /> Confirmed <span className="status status-needed" /> To be supplied</p>
        </div>
      </div>

      <div className="split gs-split">
        <div>
          <h2 className="sub-title mono">How Bob reads green</h2>
          <p className="lede" data-reveal="stagger">
            <span data-item>Bob the Build uses colour sensors to detect and follow a black line. Green markers appear only at the sides of the line, never in place of it.</span>
          </p>
        </div>
        <GreenSignals />
      </div>
    </section>
  );
}

function Testing() {
  return (
    <section className="page-section">
      <PageHead
        tag="Testing & results"
        lines={['Measured,', 'never assumed.']}
        lede="No results are shown until the team supplies real measurements. The chart and table are ready to be populated."
      />
      <div className="split split-even">
        <LineFollowerDemo />
        <div>
          <div className="ledger ledger-tight" data-reveal="stagger" data-step="60">
            {testingRows.map(({ test, measure, data }) => (
              <div key={test} className="ledger-row" data-item>
                <strong>{test}</strong>
                <span>{measure}</span>
                <span className="status status-needed mono">{data}</span>
              </div>
            ))}
          </div>
          <ResultsChart data={testRuns} />
        </div>
      </div>

      <h2 className="sub-title mono">Development log</h2>
      <div className="steps" data-reveal="steps">
        <span className="steps-line" aria-hidden="true" />
        <ol>
          {logEntries.map(({ phase, date, title, text, status }) => (
            <li key={phase} className={`step is-${status}`} data-item>
              <span className="step-node" aria-hidden="true"><i /></span>
              <p className="mono tl-date">{phase} · {date}</p>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Journal() {
  return (
    <section className="page-section">
      <PageHead tag="Competition journal" lines={['Preparation, rules', 'and lessons learnt.']} />
      <div className="columns" data-reveal="stagger" data-step="120">
        {journalEntries.map(({ tag, title, text }) => (
          <article key={title} className="column" data-item>
            <span className="mono">{tag}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <dl className="facts" data-reveal="stagger" data-from="left" data-step="70">
        {eventFacts.map(({ label, value }) => (
          <div key={label} data-item>
            <dt className="mono">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <h2 className="sub-title mono">Gallery</h2>
      <div className="gallery">
        {galleryItems.map((item) => (
          <GalleryItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="page-section">
      <PageHead tag="About the project" lines={['Engineering for', 'a real task.']} />
      <div className="split split-even">
        <div className="prose" data-reveal="stagger" data-step="120">
          <p data-item>
            RoboCupJunior Line Rescue is a robotics competition in which an autonomous robot follows a line through a course, handles obstacles and intersections, and completes a rescue task.
          </p>
          <p data-item>
            Our goal is a robot that behaves predictably. We build deliberately, record failures as clearly as successes, and change the design based on test evidence.
          </p>
        </div>
        <div>
          <h2 className="ledger-title mono">Team</h2>
          <div className="ledger ledger-tight" data-reveal="stagger" data-step="90">
            {teamMembers.map(({ name, role, confirmed, chip }) => (
              <div key={name} className="ledger-row" data-item>
                <strong>
                  {name}
                  {chip && <img className="name-chip" src={waffleChip} alt="Waffle chip" width="18" height="18" />}
                </strong>
                <span>{role}</span>
                <span className="status status-needed mono">{confirmed ? 'Confirmed' : 'Role TBC'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="repo-row" data-reveal="stagger" data-step="100">
        {REPO_URL ? (
          <a className="btn btn-solid" href={REPO_URL} rel="noreferrer" data-item>
            <GitBranch size={16} aria-hidden="true" />
            <span>Open repository</span>
            <ArrowUpRight className="btn-arrow" size={16} aria-hidden="true" />
          </a>
        ) : (
          <p className="placeholder-link mono" data-item>
            <GitBranch size={16} aria-hidden="true" /> Repository URL to be supplied
          </p>
        )}
        <ul className="notes" data-item>
          {repoNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const VIEWS = { home: Home, robot: Robot, testing: Testing, journal: Journal, about: About };

function App() {
  const rootRef = useRef(null);
  const mainRef = useRef(null);
  const firstPage = useRef(true);
  const [page, setPage] = useState(readPage);
  useSiteMotion(rootRef, page);

  useEffect(() => {
    const onHash = () => setPage(readPage());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.title = page === 'home' ? 'Bob the Build · RoboCupJunior Line Rescue' : `${TITLES[page]} · RoboCupJunior Line Rescue`;
    if (firstPage.current) {
      firstPage.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    mainRef.current?.focus({ preventScroll: true });
  }, [page]);

  const View = VIEWS[page];

  return (
    <div className="page-shell" ref={rootRef}>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true" />

      <header className="site-header">
        <a href={href('home')} className="brand-lockup" aria-label="RoboCupJunior Line Rescue home">
          <span className="brand-stack" aria-hidden="true">
            <span>ROBO</span>
            <span>CUP</span>
            <span>JUNIOR</span>
          </span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map(({ id, label }) => (
            <a key={id} className="nav-item" href={href(id)} aria-current={id === page ? 'page' : undefined}>
              {label}
            </a>
          ))}
          <span className="nav-indicator" aria-hidden="true" />
        </nav>
      </header>

      <main id="main" className="main-content" ref={mainRef} tabIndex={-1} key={page}>
        <View />
      </main>

      <footer className="site-footer">
        <CircuitTraces preset="band" className="band-circuit" />
        <div className="footer-row">
          <span className="mono">RoboCupJunior Line Rescue · LEGO SPIKE Prime</span>
          <nav className="footer-links" aria-label="Footer">
            {navItems.filter(({ id }) => id !== page).map(({ id, label }) => (
              <a key={id} className="mono" href={href(id)}>{label}</a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default App;
