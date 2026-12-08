import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { m } from 'motion/react';
import { motionOK, useMotionOK, useMotionReady, useSiteAnimations, useSiteMotion } from './motion';
import {
  eventFacts,
  galleryItems,
  journalEntries,
  logEntries,
  navItems,
  overviewFacts,
  robotBlueprint,
  robotFocus,
  specRows,
  teamMembers,
  testingRows,
} from './content';
import SectionHead, { Divider, MaskLine } from './components/SectionHead';
import RobotSchematic from './components/RobotSchematic';
import RobotExplorer from './components/RobotExplorer';
import LineFollowerDemo from './components/LineFollowerDemo';
import CourseFootage from './components/CourseFootage';
import CourseMap from './components/CourseMap';
import Gallery from './components/Gallery';
import CircuitTraces from './components/CircuitTraces';
import DataFlow from './components/DataFlow';
import GreenSignals from './components/GreenSignals';
import GreenChooser from './components/GreenChooser';
import Intro from './components/Intro';
import FaqAccordion from './components/FaqAccordion';
import BobIcon from './components/BobIcon';
import EasterEgg from './components/EasterEgg';
import FunFact from './components/FunFact';
import JustForFun from './components/JustForFun';
import { renderGlossary } from './glossary';
import MagneticButton from './components/MagneticButton';
import './App.css';

const PAGES = navItems.map(({ id }) => id);
const TITLES = Object.fromEntries(navItems.map(({ id, label }) => [id, label]));

const readPage = () => {
  const id = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  if (id === 'testing' || id === 'journal') {
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}#/progress`);
    return 'progress';
  }
  if (!id || id === 'home') return 'home';
  return PAGES.includes(id) ? id : 'wrong';
};
const href = (id) => (id === 'home' ? '#/' : `#/${id}`);

function PageHead({ tag, lines, lede, animated = true }) {
  return (
    <header className="page-head">
      <Divider />
      <div className="page-head-row">
        <div>
          <p className="small-tag">{tag}</p>
          <h1 className="page-title" data-reveal={animated ? 'mask' : undefined}>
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

function PageStrip({ label, decorative = false }) {
  return (
    <div className="top-meta" aria-hidden={decorative || undefined}>
      <span className="meta-text">RoboCupJunior Rescue Line</span>
      <span className="meta-text meta-right">{label}</span>
    </div>
  );
}

function PageLink({ to, children }) {
  return (
    <MagneticButton>
      <a className="btn" href={href(to)}>
        <span>{children}</span>
        <ArrowUpRight className="btn-arrow" size={16} aria-hidden="true" />
      </a>
    </MagneticButton>
  );
}

function Home() {
  return (
    <>
      <section className="hero-layout" aria-labelledby="hero-title">
        <div className="hero-bg" aria-hidden="true">
          <CircuitTraces preset="hero" className="hero-circuit" />
        </div>

        <PageStrip label="LEGO SPIKE Prime robot project" />

        <div className="hero-content">
          <div className="hero-copy">
            <h1 className="headline" id="hero-title">
              <MaskLine>BOB THE</MaskLine>
              <MaskLine><span className="title-code">BUILD</span></MaskLine>
            </h1>
            <p className="hero-by hero-sub">We are <strong>Spare Change Studios</strong>.</p>
            <p className="hero-lede hero-sub">
              We are building Bob, a LEGO SPIKE Prime robot designed to follow a black line using colour sensors, for RoboCupJunior Rescue Line.
            </p>
            <div className="hero-cta">
              <MagneticButton>
                <a href={href('robot')} className="btn btn-solid">
                  <span>Meet Bob</span>
                  <ArrowUpRight className="btn-arrow" size={16} aria-hidden="true" />
                </a>
              </MagneticButton>
              <PageLink to="progress">See our progress</PageLink>
            </div>
          </div>

          <figure className="hero-visual card">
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
          <SectionHead tag="The robot" lines={['How Bob follows', 'a line.']} />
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
          <PageLink to="robot">Explore the robot</PageLink>
        </div>
        <div className="panel card home-study">
          <CircuitTraces preset="panel" className="panel-circuit" />
          <figure className="home-photo">
            <img
              src="/photos/robot-chassis-1.jpg"
              alt="Bob faces the camera on a tabletop."
              width="1600"
              height="1200"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="fig-caption mono">Bob the Build / Front view</figcaption>
          </figure>
          <DataFlow />
        </div>
      </section>

      <section className="band-section split split-demo">
        <div>
          <SectionHead tag="Progress" lines={['See how line', 'following works.']} />
          <p className="lede">This demo shows the idea behind line following. It is not a recording of Bob on a track.</p>
          <PageLink to="progress">See our progress</PageLink>
        </div>
        <LineFollowerDemo />
      </section>
    </>
  );
}

function Robot() {
  // TODO(team): transcribe key dimensions
  const seenTerms = new Set();
  const robotItems = robotFocus.map((item) => ({
    ...item,
    text: renderGlossary(item.text, seenTerms),
    points: item.points.map((point) => renderGlossary(point, seenTerms)),
  }));
  return (
    <section className="page-section">
      <PageHead tag="Robot / LEGO SPIKE Prime" lines={['How Bob follows', 'the line.']} />
      <div className="split split-even">
        <RobotExplorer items={robotItems} />
        <div className="panel card panel-spec">
          <CircuitTraces preset="panel" className="panel-circuit" />
          <h2 className="ledger-title mono">Quick facts</h2>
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

      <section className="blueprint-section" aria-labelledby="robot-blueprint-title">
        <h2 className="sub-title mono" id="robot-blueprint-title">Blueprint</h2>
        <p>Front, side and top drawings of Bob, with a parts list and sensor-detail diagrams.</p>
        <Gallery items={[robotBlueprint]} />
      </section>

      <div className="split gs-split">
        <div>
          <h2 className="sub-title mono">How Bob reads green</h2>
          <p className="lede">
            Green markers appear at the sides of the line, never in place of it. At an intersection, green only on the left or no green means Bob goes straight, green only on the right means it turns right, and green on the bottom-left and top-right diagonal means it turns left. Other marker patterns are to be added.
          </p>
        </div>
        <GreenSignals />
      </div>
      <GreenChooser />
      <h2 className="sub-title mono">Photos of Bob</h2>
      <Gallery items={galleryItems} />
    </section>
  );
}

function Progress() {
  const courseMapRef = useRef(null);
  return (
    <section className="page-section">
      <PageHead
        tag="Progress"
        lines={['What we have', 'done so far']}
        animated={false}
        lede="We have not logged test measurements yet. This page shows what we plan to check as we test Bob."
      />
      <div className="split split-even">
        <div>
          <h2 className="sub-title mono" id="line-follow-demo">Try the line-follower demo</h2>
          <LineFollowerDemo onProgress={(pose) => courseMapRef.current?.updateSimulation(pose)} />
        </div>
        <div>
          <h2 className="sub-title mono">What we have tested</h2>
          <table className="testing-table">
            <thead>
              <tr>
                <th scope="col">Test</th>
                <th scope="col">What we check</th>
                <th scope="col">Our notes</th>
              </tr>
            </thead>
            <tbody>
              {testingRows.map(({ test, measure, data }) => (
                <tr key={test} data-item>
                  <th scope="row">{test}</th>
                  <td>{measure}</td>
                  <td><span className="status status-needed mono">{data}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CourseMap ref={courseMapRef} />
      <h2 className="sub-title mono">Our timeline</h2>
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
      <h2 className="sub-title mono">Notes from the team</h2>
      <div className="columns">
        {journalEntries.map(({ tag, title, text }) => (
          <article key={title} className="column" data-item>
            <span className="mono">{tag}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <h2 className="sub-title mono">Event details</h2>
      <dl className="facts">
        {eventFacts.map(({ label, value }) => (
          <div key={label} data-item>
            <dt className="mono">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <CourseFootage />
      <h2 className="sub-title mono">Photos and video</h2>
      <Gallery items={galleryItems} />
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
            We are Spare Change Studios, building Bob with LEGO SPIKE Prime for RoboCupJunior Rescue Line.
          </p>
          <p>
            Bob is designed to follow a black line using colour sensors. Our tests help us find problems and decide what to change.
          </p>
        </div>
        <div>
          <h2 className="ledger-title mono">Team</h2>
          <div className="ledger ledger-tight">
            {teamMembers.map(({ name, role, title, description, confirmed }) => (
              <div key={name} className="ledger-row" data-item>
                <strong>
                  {name}
                  {title && <span className="mono team-title">{title}</span>}
                </strong>
                <span>{role}</span>
                <span className={`status status-${confirmed ? 'confirmed' : 'needed'} mono`}>{confirmed ? 'Listed' : 'Role not listed'}</span>
                {description && <p className="team-description">{description}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}

function Faq() {
  return (
    <section className="page-section">
      <PageHead tag="FAQ" lines={['Questions', 'about Bob.']} animated={false} />
      <FaqAccordion />
      <JustForFun />
    </section>
  );
}

function WrongTurn() {
  return (
    <section className="page-section">
      <PageHead tag="Wrong turn" lines={['Bob took a', 'wrong turn.']} animated={false} />
      <div className="wrong-turn-content">
        <p>Bob took a wrong turn. This page doesn&apos;t exist.</p>
        <svg className="wrong-turn-scene" viewBox="0 0 320 180" role="img" aria-label="Still illustration of Bob beside a gap in the black line.">
          <rect width="320" height="180" fill="var(--paper)" />
          <path d="M92 0V57M92 112V180" fill="none" stroke="var(--ink)" strokeWidth="8" />
          <g transform="translate(184 104)">
            <rect x="-15" y="-25" width="30" height="50" rx="4" fill="var(--navy)" />
            <rect x="-20" y="-16" width="5" height="12" fill="var(--ivory)" />
            <rect x="15" y="-16" width="5" height="12" fill="var(--ivory)" />
            <rect x="-20" y="6" width="5" height="12" fill="var(--ivory)" />
            <rect x="15" y="6" width="5" height="12" fill="var(--ivory)" />
            <circle cx="-5" cy="19" r="2" fill="var(--ivory)" />
            <circle cx="5" cy="19" r="2" fill="var(--ivory)" />
          </g>
        </svg>
        <a className="btn" href={href('home')}><span>Back to the line</span><ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </section>
  );
}

const VIEWS = { home: Home, robot: Robot, progress: Progress, faq: Faq, about: About, wrong: WrongTurn };

function App() {
  const rootRef = useRef(null);
  const mainRef = useRef(null);
  const logoClicks = useRef([]);
  const konamiIndex = useRef(0);
  const eggId = useRef(0);
  const [page, setPage] = useState(readPage);
  const [hasNavigated, setHasNavigated] = useState(false);
  const [hash, setHash] = useState(() => window.location.hash);
  const [easterEgg, setEasterEgg] = useState(null);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 0);
  const [animations, setAnimations] = useSiteAnimations();
  const motionEnabled = useMotionOK();
  const motionReady = useMotionReady();
  const [introComplete, setIntroComplete] = useState(() => !motionOK());
  const previousPage = useRef(page);
  useSiteMotion(rootRef, page, introComplete);

  const triggerEasterEgg = useCallback(() => {
    eggId.current += 1;
    setEasterEgg({ id: eggId.current });
  }, []);

  const finishEasterEgg = useCallback(() => setEasterEgg(null), []);
  const finishIntro = useCallback(() => setIntroComplete(true), []);

  const onLogoClick = () => {
    const now = Date.now();
    const recent = logoClicks.current.filter((time) => now - time <= 3000);
    recent.push(now);
    if (recent.length >= 5) {
      logoClicks.current = [];
      triggerEasterEgg();
    } else {
      logoClicks.current = recent;
    }
  };

  useEffect(() => {
    let lastScrolled;
    const onScroll = () => {
      const nextScrolled = window.scrollY > 0;
      if (nextScrolled === lastScrolled) return;
      lastScrolled = nextScrolled;
      setScrolled(nextScrolled);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onHash = () => {
      setHasNavigated(true);
      setHash(window.location.hash);
      setPage(readPage());
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const sequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    const onKeyDown = (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return;
      const key = event.key.startsWith('Arrow') ? event.key : event.key.toLowerCase();
      if (key === sequence[konamiIndex.current]) {
        konamiIndex.current += 1;
        if (konamiIndex.current === sequence.length) {
          konamiIndex.current = 0;
          triggerEasterEgg();
        }
      } else {
        konamiIndex.current = key === sequence[0] ? 1 : 0;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerEasterEgg]);

  useEffect(() => {
    document.title = page === 'wrong'
      ? 'Wrong turn · RoboCupJunior Rescue Line'
      : page === 'home'
        ? 'Bob the Build · RoboCupJunior Rescue Line'
        : `${TITLES[page]} · RoboCupJunior Rescue Line`;
    if (previousPage.current === page) return;
    previousPage.current = page;
    window.scrollTo({ top: 0, behavior: 'instant' });
    mainRef.current?.focus({ preventScroll: true });
  }, [page]);

  useEffect(() => {
    if (page === 'progress' && hash.endsWith('?video')) document.getElementById('track-testing-video')?.scrollIntoView();
    if (page === 'faq' && hash.endsWith('?play')) document.getElementById('just-for-fun')?.scrollIntoView();
  }, [page, hash]);

  const View = VIEWS[page];

  return (
    <div className="page-shell" ref={rootRef}>
      <Intro onFinish={finishIntro} />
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
      <BobIcon className="scroll-progress-bob" />

      <header className="site-header" data-scrolled={scrolled || undefined}>
        <a href={href('home')} className="brand-lockup" aria-label="Spare Change Studios home" onClick={onLogoClick}>
          <span className="brand-stack" aria-hidden="true">
            <span>SPARE </span>
            <span>CHANGE </span>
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
        <m.div
          initial={!hasNavigated || !motionEnabled || !motionReady ? false : { opacity: 0.6, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: motionEnabled ? 0.35 : 0, ease: 'easeOut' }}
        >
        {page !== 'home' && <PageStrip label={page === 'wrong' ? 'Wrong turn' : TITLES[page]} decorative />}
        <View />
        </m.div>
      </main>

      <footer className="site-footer">
        <CircuitTraces preset="band" className="band-circuit" />
        <div className="footer-row">
          <span className="mono">RoboCupJunior Rescue Line · LEGO SPIKE Prime</span>
          <nav className="footer-links" aria-label="Footer">
            {navItems.filter(({ id }) => id !== page).map(({ id, label }) => (
              <a key={id} className="mono" href={href(id)}>{label}</a>
            ))}
            {page !== 'faq' && <a className="mono" href="#/faq?play">Play</a>}
            <button type="button" className="footer-motion mono" aria-pressed={animations} onClick={() => setAnimations(!animations)}>
              Animations: {animations ? 'On' : 'Off'}{animations && !motionEnabled ? ' (reduced motion)' : ''}
            </button>
          </nav>
        </div>
        <FunFact compact />
      </footer>
      {easterEgg && <EasterEgg key={easterEgg.id} {...easterEgg} onFinish={finishEasterEgg} />}
    </div>
  );
}

export default App;
