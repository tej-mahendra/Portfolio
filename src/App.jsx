import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import projects from './data/projects.json';
import { Nav, ModeSwitch, ThemeCord } from './components/Nav';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { ProjectDetail } from './components/ProjectDetail';
import { Experience } from './components/Experience';
import { Stack } from './components/Stack';
import { Credentials } from './components/Credentials';
import { Contact } from './components/Contact';
import { ResumePrinter } from './components/ResumePrinter';

const read = (key, fallback) => document.documentElement.dataset[key] || fallback;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function App() {
  const [theme, setTheme] = useState(() => read('theme', 'light'));
  const [mode, setMode] = useState(() => read('mode', 'original'));
  const [open, setOpen] = useState(null);
  const [resume, setResume] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.mode = mode;
    try { localStorage.setItem('theme', theme); localStorage.setItem('mode', mode); } catch { /* storage unavailable */ }
  }, [theme, mode]);

  // Scroll reveal: anything with .reveal fades up once when it enters the viewport.
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Pointer spotlight on any .glow element.
  useEffect(() => {
    const move = (e) => {
      const el = e.target.closest?.('.glow');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => document.removeEventListener('pointermove', move);
  }, []);

  // The new theme grows out of the cord handle as a circle.
  const toggleTheme = (origin) => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const apply = () => { document.documentElement.dataset.theme = next; flushSync(() => setTheme(next)); };
    if (!document.startViewTransition || reduced()) return apply();
    const root = document.documentElement;
    const radius = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y));
    root.classList.add('theme-vt');
    const t = document.startViewTransition(apply);
    t.ready.then(() => root.animate(
      { clipPath: [`circle(0px at ${origin.x}px ${origin.y}px)`, `circle(${radius}px at ${origin.x}px ${origin.y}px)`] },
      { duration: 850, easing: 'cubic-bezier(.65, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' },
    ));
    t.finished.finally(() => root.classList.remove('theme-vt'));
  };

  // Layout switch cross-fades instead of jumping.
  const changeMode = (m) => {
    if (m === mode) return;
    const apply = () => { document.documentElement.dataset.mode = m; flushSync(() => setMode(m)); };
    if (!document.startViewTransition || reduced()) apply(); else document.startViewTransition(apply);
  };

  const project = projects.find((p) => p.slug === open);
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <div className="progress" aria-hidden="true" />
      <ThemeCord theme={theme} onToggle={toggleTheme} />
      <main>
        <Hero onResume={() => setResume(true)} />
        <Projects projects={projects} onOpen={setOpen} />
        <Experience />
        <Stack />
        <Credentials />
      </main>
      <Contact onResume={() => setResume(true)} />
      <Nav onResume={() => setResume(true)} />
      <ModeSwitch mode={mode} setMode={changeMode} />
      {project && <ProjectDetail project={project} onClose={() => setOpen(null)} />}
      {resume && <ResumePrinter onClose={() => setResume(false)} />}
    </>
  );
}
