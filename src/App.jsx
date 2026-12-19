import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { m } from 'motion/react';
import { motionOK, useMotionOK, useMotionReady, useSiteMotion } from './motion';
import {
  eventFacts,
  galleryItems,
  journalEntries,
  logEntries,
  nationals,
  nationalsRobot,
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
import TechStack from './components/TechStack';
import CountUp from './components/CountUp';
import { ThemeSwitch } from './theme/VariantTheme';
import { formatNationalsDates, nationalsAvailable, nationalsStatus, nationalsTiming } from './nationals';
import { resolveRoute } from './routes';
import { renderGlossary } from './glossary';
import MagneticButton from './components/MagneticButton';
import './App.css';

// TODO(team): provide the event name and start date to enable the Nationals page.
const visibleNavItems = navItems.filter(({ id }) => id !== 'nationals' || nationalsAvailable(nationals));
const PAGES = visibleNavItems.map(({ id }) => id);
const TITLES = Object.fromEntries(visibleNavItems.map(({ id, label }) => [id, label]));

const readPage = () => {
  const { page, redirect } = resolveRoute(window.location.hash, PAGES);
  if (redirect) window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}${redirect}`);
  return page;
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

      <TechStack />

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
          <h2 className="sub-title mono" id="robot-green">How Bob reads green</h2>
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
  const showNationals = nationalsAvailable(nationals);
  const dates = showNationals ? formatNationalsDates(nationals.startDate, nationals.endDate) : '';
  const timing = showNationals ? nationalsStatus(nationals.startDate, nationals.endDate) : '';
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
          {showNationals && (
            <li className="step is-pending nationals-step" data-item>
              <span className="step-node" aria-hidden="true"><i /></span>
              <p className="mono tl-date">{dates}</p>
              <h3><a href="#/nationals">Nationals</a></h3>
              <p>{nationals.eventName}</p>
            </li>
          )}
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
      {!showNationals && (
        <>
          <h2 className="sub-title mono">Event details</h2>
          <dl className="facts">
            {eventFacts.map(({ label, value }) => (
              <div key={label} data-item>
                <dt className="mono">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      {showNationals && (
        <section className="panel card nationals-teaser">
          <p>Next up: Nationals · {dates}{nationals.cityVenue.trim() && ` · ${nationals.cityVenue}`} · {timing.replace('Coming up · ', '')}</p>
          <PageLink to="nationals">See Nationals</PageLink>
        </section>
      )}
      <CourseFootage />
      <h2 className="sub-title mono">Photos and video</h2>
      <Gallery items={galleryItems} />
    </section>
  );
}

function Nationals() {
  const dates = formatNationalsDates(nationals.startDate, nationals.endDate);
  const { status, days } = nationalsTiming(nationals.startDate, nationals.endDate);
  const daysText = days === null ? '' : `${days} ${days === 1 ? 'day' : 'days'} to go`;
  const details = [
    { label: 'Event', value: nationals.eventName },
    { label: 'Date', value: dates },
    { label: 'City / venue', value: nationals.cityVenue },
    { label: 'Category', value: nationals.category },
    { label: 'How we qualified', value: nationals.qualification },
  ].filter(({ label, value }) => value.trim() && (label === 'Event' || value.trim().toLocaleLowerCase() !== nationals.eventName.trim().toLocaleLowerCase()));
  const faq = [
    { question: 'When and where is it?', answer: `${dates}${nationals.cityVenue.trim() ? ` · ${nationals.cityVenue}` : ''}.` },
    { question: "What's changing on Bob?", answer: "We're planning a new design for nationals that includes a grabber. The design isn't final yet." },
    { question: 'Is the logic the same?', answer: 'Yes. The same line following, green-marker rules and restart from the last checkpoint.', link: 'robot', linkText: 'See the green-marker rules' },
    ...(nationals.result.trim() || nationals.officialUrl.trim() ? [{
      question: 'How can I follow the result?',
      answer: nationals.result.trim(),
      ...(nationals.officialUrl.trim() ? { link: 'official', linkText: 'Official event page', url: nationals.officialUrl } : {}),
    }] : []),
  ];
  const reviewedPhoto = (photo, id, tag) => {
    if (!photo.reviewed || !photo.src || !photo.alt || !photo.width || !photo.height) {
      throw new Error('Nationals images require review, descriptive alt text and dimensions.');
    }
    return { ...photo, id, title: photo.alt, tag };
  };
  const eventMedia = nationals.photos.map((photo, index) => reviewedPhoto(photo, `event-${index}`, 'Nationals'));
  if (nationals.video.trim()) eventMedia.push({ id: 'nationals-video', videoId: 'nationals-video', videoLabel: 'Nationals video', video: nationals.video, title: 'Nationals video', tag: 'Nationals' });
  const robotPhotos = nationalsRobot.photos.map((photo, index) => reviewedPhoto(photo, `design-${index}`, 'Nationals'));
  const blueprint = nationalsRobot.blueprint ? reviewedPhoto(nationalsRobot.blueprint, 'nationals-blueprint', 'Blueprint') : null;
  const robotVideo = nationalsRobot.video.trim() ? [{ id: 'nationals-design-video', videoId: 'nationals-design-video', videoLabel: 'Nationals design video', video: nationalsRobot.video, title: 'Nationals design video', tag: 'Nationals' }] : [];
  const specs = nationalsRobot.specs.filter(({ label, value }) => label.trim() && value.trim());
  const buildLog = nationalsRobot.buildLog.filter(({ date, title, text }) => date.trim() || title.trim() || text.trim());

  return (
    <section className="page-section nationals-page">
      <PageHead tag="Nationals" lines={['Road to', 'nationals.']} lede={`${nationals.eventName} · ${dates}${nationals.cityVenue.trim() ? ` · ${nationals.cityVenue}` : ''}`} animated={false} />
      <div className="split split-even">
        <div className="panel card nationals-card">
          <span className="status status-confirmed mono">{status}</span>
          {days !== null && <div className="nationals-countdown" role="img" aria-label={daysText}><span aria-hidden="true"><CountUp value={days} /> {days === 1 ? 'day' : 'days'} to go</span></div>}
        </div>
        <div className="panel card nationals-card">
          <h2 className="ledger-title mono">Event</h2>
          <dl className="spec-list spec-list-full">
            {details.map(({ label, value }) => <div key={label}><dt className="mono">{label}</dt><dd>{value}</dd></div>)}
          </dl>
          {nationals.result.trim() && <p><strong>Result:</strong> {nationals.result}</p>}
          {nationals.teamNote.trim() && <blockquote><p>{nationals.teamNote}</p><cite>Spare Change Studios</cite></blockquote>}
          {nationals.officialUrl.trim() && <a className="btn" href={nationals.officialUrl} target="_blank" rel="noopener noreferrer">Official event page</a>}
        </div>
      </div>
      {eventMedia.length > 0 && <Gallery items={eventMedia} />}

      <h2 className="sub-title mono">Planned for nationals</h2>
      {/* TODO(team): confirm the grabber design, then update this card */}
      <div className="panel card nationals-card split split-even nationals-plan">
        <div>
          <h3>What we&apos;re changing</h3>
          <ul><li>A new design for Bob</li><li>A grabber (the design isn&apos;t final yet)</li></ul>
        </div>
        <div>
          <h3>What stays the same</h3>
          <p>The logic:</p>
          <ul>
            <li>Line following</li>
            <li><a href="#/robot?green">Green-marker rules</a>: diagonal bottom-left and top-right: turn left; green only on the left: go straight; green only on the right: turn right; no green: go straight.</li>
            <li>Restart from the last checkpoint if the line is missed.</li>
          </ul>
        </div>
      </div>

      {(nationalsRobot.summary.trim() || nationalsRobot.grabberDescription.trim() || specs.length > 0 || robotPhotos.length > 0 || blueprint || robotVideo.length > 0 || buildLog.length > 0) && (
        <section>
          <h2 className="sub-title mono">Design details</h2>
          {(nationalsRobot.summary.trim() || nationalsRobot.grabberDescription.trim() || specs.length > 0) && (
            <div className="panel card nationals-card">
              {nationalsRobot.summary.trim() && <p>{nationalsRobot.summary}</p>}
              {nationalsRobot.grabberDescription.trim() && <p>{nationalsRobot.grabberDescription}</p>}
              {specs.length > 0 && <dl className="spec-list spec-list-full">{specs.map(({ label, value }) => <div key={label}><dt className="mono">{label}</dt><dd>{value}</dd></div>)}</dl>}
            </div>
          )}
          {robotPhotos.length > 0 && <Gallery items={robotPhotos} />}
          {blueprint && <div className="blueprint-section"><Gallery items={[blueprint]} /></div>}
          {robotVideo.length > 0 && <Gallery items={robotVideo} />}
          {buildLog.length > 0 && <div className="steps"><span className="steps-line" aria-hidden="true" /><ol>{buildLog.map(({ date, title, text }, index) => <li className="step is-pending" key={`${date}-${title}-${index}`}><span className="step-node" aria-hidden="true"><i /></span>{date.trim() && <p className="mono tl-date">{date}</p>}{title.trim() && <h3>{title}</h3>}{text.trim() && <p>{text}</p>}</li>)}</ol></div>}
        </section>
      )}
      <h2 className="sub-title mono">Nationals FAQ</h2>
      <FaqAccordion items={faq} hideShortFilter />
      <div className="hero-cta nationals-actions">
        <PageLink to="robot">See Bob</PageLink>
        <PageLink to="progress">See our progress</PageLink>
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

const VIEWS = { home: Home, robot: Robot, progress: Progress, nationals: Nationals, faq: Faq, about: About, wrong: WrongTurn };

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
      const nextPage = readPage();
      setHash(window.location.hash);
      setPage(nextPage);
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
    if (page === 'robot' && hash.endsWith('?green')) document.getElementById('robot-green')?.scrollIntoView();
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
          {visibleNavItems.map(({ id, label }) => (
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
            {visibleNavItems.filter(({ id }) => id !== page).map(({ id, label }) => (
              <a key={id} className="mono" href={href(id)}>{label}</a>
            ))}
            {page !== 'faq' && <a className="mono" href="#/faq?play">Play</a>}
          </nav>
        </div>
        <FunFact compact><ThemeSwitch /></FunFact>
      </footer>
      {easterEgg && <EasterEgg key={easterEgg.id} {...easterEgg} onFinish={finishEasterEgg} />}
    </div>
  );
}

export default App;
