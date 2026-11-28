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
        {lede && <p className="lede">{lede}</p>}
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
            <p className="hero-by hero-sub">We are <strong>Spare Change Studios</strong>.</p>
            <p className="hero-lede hero-sub">
              We are building Bob for RoboCupJunior Line Rescue. Bob uses LEGO SPIKE Prime and is designed to follow a black line with colour sensors.
            </p>
            <div className="hero-cta">
              <a href={href('robot')} className="btn btn-solid">
                <span>Meet Bob</span>
                <ArrowUpRight className="btn-arrow" size={16} aria-hidden="true" />
              </a>
              <PageLink to="testing">Our testing</PageLink>
            </div>
          </div>

          <figure className="hero-visual">
            <RobotSchematic />
            <figcaption className="fig-caption mono">A concept drawing of Bob, not a measured build plan.</figcaption>
          </figure>
        </div>
      </section>

      <dl className="facts overview">
        {overviewFacts.map(({ label, value }) => (
          <div key={label} data-item>
            <dt className="mono">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <section className="band-section split">
        <div>
          <SectionHead tag="Bob the Build / Robot" lines={['How Bob follows', 'a line.']} />
          <p className="lede">We are working out how Bob’s colour sensors can read the line and how the motors should respond.</p>
          <dl className="spec-list">
            {specRows.slice(0, 4).map(({ label, value, status }) => (
              <div key={label} data-item>
                <dt className="mono">{label}</dt>
                <dd>
                  {value}
                  <span className="visually-hidden">{status === 'confirmed' ? 'Recorded in our notes.' : 'We have not recorded this detail yet.'}</span>
                  <span className={`status status-${status}`} aria-hidden="true" />
                </dd>
              </div>
            ))}
          </dl>
          <PageLink to="robot">All robot details</PageLink>
        </div>
        <div className="panel">
          <CircuitTraces preset="panel" className="panel-circuit" />
          <DataFlow />
        </div>
      </section>

      <section className="band-section split split-demo">
        <div>
          <SectionHead tag="Robot demo / Testing" lines={['See how line', 'following works.']} />
          <p className="lede">This demo shows the idea behind line following. It is not a recording of Bob on a track.</p>
          <PageLink to="testing">What we are testing</PageLink>
        </div>
        <LineFollowerDemo />
      </section>
    </>
  );
}

function Robot() {
  return (
    <section className="page-section">
      <PageHead tag="Robot / LEGO SPIKE Prime" lines={['How Bob follows', 'the line.']} />
      <div className="split split-even">
        <RobotExplorer items={robotFocus} />
        <div className="panel panel-spec">
          <CircuitTraces preset="panel" className="panel-circuit" />
          <h2 className="ledger-title mono">Bob’s details</h2>
          <dl className="spec-list spec-list-full">
            {specRows.map(({ label, value, status }) => (
              <div key={label} data-item>
                <dt className="mono">{label}</dt>
                <dd>
                  {value}
                  <span className="visually-hidden">{status === 'confirmed' ? 'Recorded in our notes.' : 'We have not recorded this detail yet.'}</span>
                  <span className={`status status-${status}`} aria-hidden="true" />
                </dd>
              </div>
            ))}
          </dl>
          <p className="legend mono"><span className="status status-confirmed" aria-hidden="true" /> Recorded in our notes <span className="status status-needed" aria-hidden="true" /> Not recorded yet</p>
        </div>
      </div>

      <div className="split gs-split">
        <div>
          <h2 className="sub-title mono">How Bob responds to green</h2>
          <p className="lede">
            Green markers appear at the sides of the line, never in place of it. At a + intersection, one green marker only on the left means Bob goes straight, and one only on the right means it turns right. Green on the bottom-left and top-right diagonal means Bob turns left, while green on both sides means it makes a U-turn. With no green marker, Bob goes straight.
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
        tag="Testing Bob"
        lines={['What we plan', 'to check on Bob.']}
        lede="We have not logged test measurements yet. This page shows what we plan to check as we test Bob."
      />
      <div className="split split-even">
        <LineFollowerDemo />
        <div>
          <div className="ledger ledger-tight">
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

      <h2 className="sub-title mono">What we are working on</h2>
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
      <PageHead tag="RoboCupJunior / Journal" lines={['Our progress', 'with Bob.']} />
      <div className="columns">
        {journalEntries.map(({ tag, title, text }) => (
          <article key={title} className="column" data-item>
            <span className="mono">{tag}</span>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <dl className="facts">
        {eventFacts.map(({ label, value }) => (
          <div key={label} data-item>
            <dt className="mono">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <h2 className="sub-title mono">Photos and project work</h2>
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
      <PageHead tag="About our team" lines={['Why we are', 'building Bob.']} />
      <div className="split split-even">
        <div className="prose">
          <p>
            We are building Bob with LEGO SPIKE Prime for RoboCupJunior Line Rescue. The challenge is to make a robot follow a line and respond to the course.
          </p>
          <p>
            We want Bob to follow the line reliably. Testing will help us find problems and decide what to change.
          </p>
          <p>
            We are not attempting survivor pickup this season. It is worth only 3 points, so we are focusing on following the line well.
          </p>
        </div>
        <div>
          <h2 className="ledger-title mono">Team</h2>
          <div className="ledger ledger-tight">
            {teamMembers.map(({ name, role, confirmed }) => (
              <div key={name} className="ledger-row" data-item>
                <strong>{name}</strong>
                <span>{role}</span>
                <span className={`status status-${confirmed ? 'confirmed' : 'needed'} mono`}>{confirmed ? 'Listed' : 'Role not listed'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="repo-row">
        {REPO_URL ? (
          <a className="btn btn-solid" href={REPO_URL} rel="noreferrer" data-item>
            <GitBranch size={16} aria-hidden="true" />
            <span>Open repository</span>
            <ArrowUpRight className="btn-arrow" size={16} aria-hidden="true" />
          </a>
        ) : (
          <p className="placeholder-link mono" data-item>
            <GitBranch size={16} aria-hidden="true" /> We have not linked the repository yet.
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
  const [page, setPage] = useState(readPage);
  const previousPage = useRef(page);
  useSiteMotion(rootRef, page);

  useEffect(() => {
    const onHash = () => setPage(readPage());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.title = page === 'home' ? 'Bob the Build · RoboCupJunior Line Rescue' : `${TITLES[page]} · RoboCupJunior Line Rescue`;
    if (previousPage.current === page) return;
    previousPage.current = page;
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
        <a href={href('home')} className="brand-lockup" aria-label="Spare Change Studios home">
          <span className="brand-stack" aria-hidden="true">
            <span>SPARE</span>
            <span>CHANGE</span>
            <span>STUDIOS</span>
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
