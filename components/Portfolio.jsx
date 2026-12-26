'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  siPython, siHtml5, siCss, siJavascript, siReact, siDjango, siMysql, siSupabase, siGithub, siClaude,
} from 'simple-icons';
import { scrollAnimations } from './scrollAnimations.js';
import { cursorAnimations } from './cursorAnimations.js';
import { profile, intro, objective, projects, experience, skills, education, stats, services } from './content.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const NAV = [
  ['About', '#about'],
  ['What I do', '#services'],
  ['Projects', '#projects'],
  ['Toolkit', '#toolkit'],
  ['Experience', '#experience'],
  ['Education', '#education'],
];

const LOGOS = {
  Python: siPython,
  HTML: siHtml5,
  CSS: siCss,
  'JavaScript (React.js)': siJavascript,
  'Django (REST API)': siDjango,
  MySQL: siMysql,
  Supabase: siSupabase,
  GitHub: siGithub,
  Claude: siClaude,
};

const tel = `tel:${profile.phone.replace(/\s/g, '')}`;

function Icon({ path, size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}
const UP_RIGHT = 'M7 17 17 7M8 7h9v9';
const DOWN = 'M12 4v14M6 13l6 6 6-6';
const CODE = 'm8 7-5 5 5 5M16 7l5 5-5 5';
const SERVICE_ICONS = {
  api: CODE,
  ui: 'M3 5h18v12H3zM8 21h8M12 17v4',
  data: 'M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
  test: 'M9 11l3 3 8-9M20 12v7H4V5h10',
};

function Button({ href, children, icon = UP_RIGHT, variant = 'solid', ...rest }) {
  return (
    <a className={`btn btn-${variant}`} href={href} {...rest}>
      <span>{children}</span>
      <span className="btn-icon">
        <Icon path={icon} />
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`header ${open ? 'is-open' : ''}`}>
      <span className="progress" aria-hidden="true" />
      <a className="logo" href="#top" aria-label={`${profile.name}, back to top`}>
        {profile.short}
        <span aria-hidden="true" />
      </a>
      <button className="menu-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="site-nav" aria-label="Main">
        {NAV.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
          Get in touch
        </a>
      </nav>
    </header>
  );
}

// Round badge with the monogram
function Badge() {
  return (
    <div className="badge" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <path id="ring" d="M60 14a46 46 0 1 1-.1 0" fill="none" />
        <text>
          <textPath href="#ring" textLength="286">PYTHON · DJANGO · REACT · MYSQL ·</textPath>
        </text>
      </svg>
      <b>{profile.short}</b>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero wrap" id="top">
      <div className="hero-text">
        <div className="depth-name">
          <p className="status">Seeking an entry-level opportunity</p>
          <h1>
            <span className="sr-only">{profile.name}, </span>
            <span className="h1-line h1-accent">Python &amp; Web</span>{' '}
            <span className="h1-line">Developer</span>
          </h1>
          <p className="signature" aria-hidden="true">Jayarathinam</p>
        </div>
        <div className="hero-side">
          <p>{intro}</p>
          <div className="actions">
            <Button href="#projects" icon={DOWN}>
              See my work
            </Button>
            <Button href={profile.resume} variant="ghost" icon={DOWN} download>
              Download resume
            </Button>
          </div>
        </div>
      </div>
      <div className="hero-photo">
        <div className="glow" />
        <div className="depth-photo">
          <img
            className="portrait"
            src="/portrait.webp"
            width="1152"
            height="1366"
            alt={`${profile.name} in a black suit, smiling`}
            fetchPriority="high"
          />
        </div>
        <Badge />
      </div>
    </section>
  );
}

function Stats() {
  return (
    <ul className="stats wrap" aria-label="At a glance">
      {stats.map((s) => (
        <li key={s.label}>
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </li>
      ))}
    </ul>
  );
}

function About() {
  return (
    <section className="about section wrap" id="about">
      <h2 className="statement">
        <span className="slide-l">APIs in Python.</span>
        <span className="slide-r">
          Interfaces in <em>React.</em>
        </span>
      </h2>
      <div className="about-grid">
        <img
          className="halftone"
          src="/portrait-dots.png"
          width="558"
          height="558"
          loading="lazy"
          alt=""
        />
        <div className="about-text">
          {objective.map((p) => (
            <p key={p}>
              {p.split(' ').map((word, i) => (
                <span className="word" key={i}>
                  {word}{' '}
                </span>
              ))}
            </p>
          ))}
          <p className="about-where">Based in {profile.location}.</p>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services section wrap" id="services">
      <h2 className="title">What I do</h2>
      <ol className="service-grid">
        {services.map((s, i) => (
          <li key={s.id} className="service card">
            <span className="service-icon">
              <Icon path={SERVICE_ICONS[s.id]} size={32} />
            </span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="service-no" aria-hidden="true">0{i + 1}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function ProjectArt({ id }) {
  if (id === 'doctor')
    return (
      <div className="art art-doctor" aria-hidden="true">
        {['Book', 'Update', 'View', 'Cancel'].map((op) => (
          <span key={op}>
            <b>{op}</b>
          </span>
        ))}
      </div>
    );
  if (id === 'student')
    return (
      <div className="art art-student" aria-hidden="true">
        {['add', 'view', 'search', 'update', 'delete'].map((op) => (
          <span key={op}>&gt; {op}</span>
        ))}
        <i />
      </div>
    );
  return (
    <div className={`art art-word art-${id}`} aria-hidden="true">
      <span>{id === 'equitiqe' ? 'Equitiqe' : 'Elite Groupz'}</span>
    </div>
  );
}

function Projects() {
  return (
    <section className="projects section wrap" id="projects">
      <h2 className="title">Featured projects</h2>
      <div className="project-grid">
        {projects.map((p) => (
          <article key={p.id} className="project card">
            <ProjectArt id={p.id} />
            <div className="project-body">
              <h3>{p.name}</h3>
              {p.context && <p className="context">{p.context}</p>}
              <ul className="chips" aria-label="Built with">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <ul className="points">
                {p.points.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {(p.live || p.code) && (
                <div className="actions">
                  {p.live && (
                    <Button href={p.live} target="_blank" rel="noreferrer">
                      Visit site
                    </Button>
                  )}
                  {p.code && (
                    <Button href={p.code} variant="ghost" target="_blank" rel="noreferrer">
                      View code
                    </Button>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Logo({ name }) {
  const logo = LOGOS[name];
  return logo ? (
    <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true" className={name === 'MySQL' ? 'logo-wide' : undefined}>
      <path d={logo.path} />
    </svg>
  ) : (
    <Icon path={CODE} size={30} />
  );
}

function Toolkit() {
  return (
    <section className="toolkit" id="toolkit">
      <h2 className="title">My toolkit</h2>
      {skills.map((s) => (
        <div className="tool-group" key={s.group}>
          <h3>{s.group}</h3>
          <ul>
            {s.items.map((i) => (
              <li key={i}>
                <div className="tool card">
                  <Logo name={i} />
                  <span>{i}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

function Experience() {
  return (
    <section className="experience" id="experience">
      <h2 className="title">Experience</h2>
      <div className="job card">
        <h3>{experience.company}</h3>
        <p className="job-role">{experience.role}</p>
        <p className="job-dates">{experience.dates}</p>
        <ol>
          {experience.points.map((t, i) => (
            <li key={t}>
              <span className="step" aria-hidden="true">0{i + 1}</span>
              <p>{t}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="education section wrap" id="education">
      <h2 className="title">Education</h2>
      <ol className="edu-grid">
        {education.map((e) => (
          <li key={e.course} className="edu card">
            <p className="edu-years">{e.years}</p>
            <h3>{e.course}</h3>
            <p className="edu-school">{e.school}</p>
            <p className="edu-score">
              <strong>{e.score}</strong>
              <span>{e.scoreLabel}</span>
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contact() {
  return (
    <footer className="contact wrap" id="contact">
      <div className="panel">
        <h2>
          Let’s build something <span className="script">together</span>
        </h2>
        <p className="contact-lead">Have an entry-level role in Python or web development? Write or call me.</p>
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <ul className="contact-list">
          <li>
            <a href={tel}>{profile.phone}</a>
          </li>
          <li>{profile.location}</li>
          {profile.github && (
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
          )}
          {profile.linkedin && (
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          )}
        </ul>
        <Button href={profile.resume} variant="ink" icon={DOWN} download>
          Download resume
        </Button>
      </div>
      <div className="legal">
        <p>© 2026 {profile.name}</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}

export default function App() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('.hero', { visibility: 'visible' });
        gsap
          .timeline({ defaults: { ease: 'power4.out', duration: 1 } })
          .from('.portrait', { y: 70, autoAlpha: 0 }, 0.1)
          .from('.h1-line', { xPercent: -10, autoAlpha: 0, stagger: 0.12, duration: 0.8 }, 0.25)
          .from('.signature', { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.2, ease: 'power2.inOut' }, 0.8)
          .from('.status, .hero-side, .badge', { autoAlpha: 0, duration: 0.6 }, 0.8);
      });
      scrollAnimations();
      cursorAnimations(root.current);

      // the web fonts change section heights once they arrive
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Services />
        <Projects />
        <div className="split section wrap">
          <Toolkit />
          <Experience />
        </div>
        <Education />
      </main>
      <Contact />
      <span className="cursor cursor-ring" aria-hidden="true" />
      <span className="cursor cursor-dot" aria-hidden="true" />
    </div>
  );
}
