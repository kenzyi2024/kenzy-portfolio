import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import BarTint from './BarTint';
import Cursor from './Cursor';
import Stitch from './Stitch';
import useScroll from './lib/useScroll';
import { still } from './lib/stitch';
import * as cloths from './lib/cloths';
import { jobs, loves, me, projects, skills, study } from './data';
import logo from './assets/kenzyLogo.webp';
import portrait from './assets/kenzy.webp';
import meadow from './assets/paintings/meadow.webp';
import rose from './assets/paintings/rose.webp';

const clamp = n => Math.max(0, Math.min(1, n));
const away = { target: '_blank', rel: 'noreferrer' };

// A glass bar that folds away on the way down the page and returns on the way up
function TopBar() {
  const [hidden, setHidden] = useState(false);
  const trail = useRef({ last: 0, turn: 0, dir: 0 });
  useScroll(() => {
    const t = trail.current, y = window.scrollY, dir = Math.sign(y - t.last);
    if (dir && dir !== t.dir) { t.dir = dir; t.turn = t.last; }
    t.last = y;
    if (y < 90 || (t.dir < 0 && t.turn - y > 12)) setHidden(false);
    else if (t.dir > 0 && y - t.turn > 12) setHidden(true);
  });
  return (
    <div className={`top${hidden ? ' away' : ''}`} onFocus={() => setHidden(false)}>
      <a href="#top" aria-label="Kenzy Ibrahim, home"><img src={logo} alt="" width="96" height="60" /></a>
      <nav aria-label="Sections">
        <a href="#about">About me</a>
        <a href="#work">Work</a>
        <a href="#grow">Experience</a>
        <a href="#hello">Contact</a>
        <a className="cv" href={me.resume} {...away}>Résumé</a>
      </nav>
    </div>
  );
}

const Hero = () => (
  <header id="top" data-cloth data-bar="#8c8832">
    <img src={meadow} alt="Gustav Klimt’s flowering meadow" fetchPriority="high" />
    <div className="sheet paper" />
    <div className="sprays"><Stitch cloth={cloths.sprays} /></div>
    <h1 className="title" aria-label="Kenzy Ibrahim"><Stitch cloth={cloths.kenzy} /><Stitch cloth={cloths.ibrahim} /></h1>
    <p className="lede">Full-stack and machine learning engineer <i>Engineering technology for life</i></p>
  </header>
);

// The painted rose gives way to the stitched one, from the stem up
function Belief() {
  const plate = useRef(null), painted = useRef(null);
  useScroll(() => {
    const r = plate.current.getBoundingClientRect(), h = window.innerHeight;
    const p = still ? 1 : clamp((h - r.top) / (r.height + h * .65));
    painted.current.style.clipPath = `inset(0 0 ${p * 100}% 0)`;
  });
  return (
    <section className="belief" data-cloth>
      <h2>To find <i>magic</i> around you, you must carry <i>magic</i> inside of you.</h2>
      <div className="plate" ref={plate}>
        <img ref={painted} src={rose} alt="Redouté’s hundred-petalled rose, turning into cross-stitch" />
        <Stitch cloth={cloths.paintedRose} />
      </div>
    </section>
  );
}

const About = () => (
  <section className="about" id="about" aria-label="About me">
    <div className="portrait paper"><div className="me"><img src={portrait} alt="Kenzy Ibrahim" loading="lazy" /></div></div>
    <div>
      <p className="say">I study computer science at George Mason and build software people actually use.</p>
      <p>My roots are in design. I care how things feel as much as whether they work.</p>
    </div>
    <ul className="study">
      {study.map(s => <li key={s.name}><b>{s.name}</b>{s.where}<br /><i>{s.when}</i></li>)}
    </ul>
  </section>
);

// An old picture of what the project is about, with the project's part sewn over it
function Scene({ scene: s, employer }) {
  const marks = useMemo(() => cloths.marks(s.marks, s.thread, s.focus), [s]);
  const name = useMemo(() => employer && cloths.employer(employer.name), [employer]);
  return (
    <div className={`scene${s.plate ? ' plated' : ''}`} data-cloth style={{ '--at': `${(s.focus ?? .5) * 100}% 50%` }}>
      <img src={s.picture} alt={s.alt} loading="lazy" />
      <div className="marks"><Stitch cloth={marks} /></div>
      {s.label && <p className="slip" style={s.spot}><b>{s.label[0]}</b>{s.label[1]}</p>}
      {employer && (
        <div className="slip made">
          <p>Built at</p>
          <Stitch cloth={name} label={employer.name} />
          <p>{employer.lines[0]}<br />{employer.lines[1]}</p>
        </div>
      )}
      <p className="credit">{s.credit}</p>
    </div>
  );
}

// A paper sleeve; its painting slides out with the scroll. On a phone it slides out once, as a single
// transition the browser can run by itself, because following a thumb frame by frame stutters on iOS.
const phone = matchMedia('(max-width: 800px)');
function Project({ project: p, index }) {
  const row = useRef(null), card = useRef(null), foot = useRef(null);
  const [out, setOut] = useState(still);
  const border = useMemo(() => cloths.border(p.thread, index), [p.thread, index]);
  useScroll(() => {
    if (phone.matches) return;
    const h = window.innerHeight, t = still ? 1 : clamp((h * .92 - row.current.getBoundingClientRect().top) / (h * .72));
    card.current.style.setProperty('--p', t * t * (3 - 2 * t));
  });
  // The card waits below the sleeve on a phone, so it starts once the sleeve's foot is in view
  useEffect(() => {
    if (still) return;
    // the tall top margin counts every sleeve already scrolled past, however fast the flick
    const io = new IntersectionObserver(e => setOut(e.at(-1).isIntersecting), { rootMargin: '1000000px 0px -8% 0px' });
    io.observe(foot.current);
    return () => io.disconnect();
  }, []);
  return (
    <article className="row" id={p.id} ref={row} style={{ '--bg': p.cloth, '--fg': p.ink, '--pink': p.pink }}>
      <div className="sleeve paper" data-cloth>
        <div className="in paper" />
        <h3>{p.name}</h3>
        <p className="hook">{p.line}</p>
        <p className="story">{p.story}</p>
        <p className="f">{p.fact}</p>
        <div className="go">
          {p.live && <a href={p.live} {...away}>Open the app<span className="sr">, {p.name}</span></a>}
          {p.code && <a href={p.code} {...away}>See the code<span className="sr"> for {p.name}</span></a>}
        </div>
        <div className="flora"><Stitch cloth={border} /></div>
        <i className="foot" ref={foot} />
      </div>
      <div className={`card${out ? ' out' : ''}`} ref={card}>
        <Scene scene={p.scene} employer={p.employer} />
      </div>
    </article>
  );
}

const Angelou = () => (
  <figure className="angelou paper" data-cloth data-bar="#6b1232">
    <div className="fl"><Stitch cloth={cloths.quoteRose} /></div>
    <blockquote>You can’t use up creativity. <i>The more you use, the more you have.</i></blockquote>
    <figcaption>Maya Angelou</figcaption>
  </figure>
);

const Work = () => (
  <section id="work">
    <div className="chapter"><h2>Previous <i>work</i></h2><p>Five things I’ve made, and the story behind each one.</p></div>
    {projects.map((p, i) => <Fragment key={p.id}>{i === 3 && <Angelou />}<Project project={p} index={i} /></Fragment>)}
  </section>
);

const Grown = () => (
  <section className="grow paper" id="grow" data-bar="#4b4c2c">
    <h2>Where I’ve <i>grown</i></h2>
    <ol className="stem">
      <li className="plant" aria-hidden="true"><Stitch cloth={cloths.stem} /></li>
      {jobs.map(j => (
        <li className="job" key={j.org}>
          <b>{j.number}</b><h3>{j.org}</h3><p>{j.what}</p><p className="also">{j.also}</p><small>{j.role}<br />{j.when}</small>
        </li>
      ))}
    </ol>
  </section>
);

const lovesSewn = loves.map(l => ({ ...l, cloth: cloths.icon(l.icon) }));
const Hands = () => (
  <section className="hands paper" data-bar="#c3b588">
    <div>
      <h2>What I <i>work</i> with</h2>
      {skills.map(s => <p className="sk" key={s.group}><b>{s.group}</b>{s.items.join(', ')}</p>)}
    </div>
    <div>
      <h2>What I <i>love</i></h2>
      <div className="love" data-cloth>
        {lovesSewn.map(l => <figure key={l.name}><Stitch cloth={l.cloth} /><figcaption>{l.name}</figcaption></figure>)}
      </div>
    </div>
  </section>
);

const Contact = () => (
  <footer id="hello" data-cloth data-bar="#a44a61" data-foot="#687a55">
    <img src={meadow} alt="" loading="lazy" />
    <div className="bye paper">
      <h2 className="hi" aria-label="Say hello"><Stitch cloth={cloths.sayHello} /></h2>
      <p><a className="mail" href={`mailto:${me.email}`}>{me.email}</a></p>
      <p className="more"><a href={me.resume} {...away}>Résumé</a><a href={me.github} {...away}>GitHub</a><a href={me.linkedin} {...away}>LinkedIn</a></p>
    </div>
  </footer>
);

export default function App() {
  return (
    <>
      <TopBar />
      <Hero />
      <main><Belief /><About /><Work /><Grown /><Hands /></main>
      <Contact />
      <Cursor />
      <BarTint />
    </>
  );
}
