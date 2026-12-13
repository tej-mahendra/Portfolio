import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';

const sections = [
  ['home', 'Home', 'home'], ['work', 'Projects', 'folder'], ['experience', 'Experience', 'briefcase'],
  ['stack', 'Stack', 'layers'], ['credentials', 'Credentials', 'award'], ['contact', 'Contact', 'mail'],
];
const BOOST = 0.85; // how much the icon under the pointer grows (0.85 = 1.85x)
const SPREAD = 64;  // how far the growth reaches to neighbours, in px

/* Bottom icon dock. Icons grow with a gaussian falloff around the pointer and push their neighbours aside. */
export function Nav({ onResume }) {
  const [active, setActive] = useState('home');
  const track = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);

  const items = () => [...track.current.querySelectorAll('.dock-item')];
  const magnify = (e) => {
    if (e.pointerType !== 'mouse') return;
    const left = track.current.getBoundingClientRect().left;
    const els = items();
    const scales = els.map((el) => {
      const d = e.clientX - (left + el.offsetLeft + el.offsetWidth / 2);
      return 1 + BOOST * Math.exp(-(d * d) / (2 * SPREAD * SPREAD));
    });
    const extra = scales.map((s, i) => (s - 1) * els[i].offsetWidth);
    const total = extra.reduce((a, b) => a + b, 0);
    let run = 0;
    els.forEach((el, i) => {
      el.style.setProperty('--s', scales[i].toFixed(3));
      el.style.setProperty('--x', `${(run + extra[i] / 2 - total / 2).toFixed(1)}px`);
      run += extra[i];
    });
    track.current.style.setProperty('--e', `${total.toFixed(1)}px`);
  };
  const reset = () => {
    items().forEach((el) => { el.style.setProperty('--s', 1); el.style.setProperty('--x', '0px'); });
    track.current.style.setProperty('--e', '0px');
  };

  return (
    <nav className="dock" aria-label="Sections">
      <div className="dock-track" ref={track} onPointerMove={magnify} onPointerLeave={reset}>
        {sections.map(([id, label, icon]) => (
          <a key={id} className="dock-item" href={`#${id}`} aria-label={label} aria-current={active === id ? 'true' : undefined}>
            <span className="dock-icon"><Icon name={icon} size={22} /></span>
            <span className="dock-label" aria-hidden="true">{label}</span>
          </a>
        ))}
        <span className="dock-sep" aria-hidden="true" />
        <button type="button" className="dock-item" aria-label="Print résumé" onClick={onResume}>
          <span className="dock-icon"><Icon name="printer" size={22} /></span>
          <span className="dock-label" aria-hidden="true">Résumé</span>
        </button>
      </div>
    </nav>
  );
}

/* Bottom-right layout switch with a sliding thumb. */
export function ModeSwitch({ mode, setMode }) {
  return (
    <div className="modes" role="group" aria-label="Layout" data-active={mode}>
      <span className="modes-thumb" aria-hidden="true" />
      {['minimal', 'original'].map((m) => (
        <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>
          {m === 'minimal' ? 'Minimal' : 'Original'}
        </button>
      ))}
    </div>
  );
}

/* Pull cord in the top-left corner. Tap it, press Enter, or pull it down and let go to switch theme. */
export function ThemeCord({ theme, onToggle }) {
  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const handle = useRef(null);
  const startY = useRef(null);
  const dark = theme === 'dark';

  const fire = () => {
    const r = handle.current.getBoundingClientRect();
    onToggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };
  const tug = () => { setPull(28); setTimeout(() => setPull(0), 150); fire(); };

  const down = (e) => { startY.current = e.clientY; setDragging(true); handle.current.setPointerCapture(e.pointerId); };
  const move = (e) => { if (startY.current !== null) setPull(Math.max(0, Math.min(60, e.clientY - startY.current))); };
  const up = () => {
    if (startY.current === null) return;
    const dist = pull;
    startY.current = null;
    setDragging(false);
    if (dist < 4) return tug();
    setPull(0);
    if (dist > 24) fire();
  };
  const key = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tug(); } };

  return (
    <div className={`cord${dragging ? ' dragging' : ''}`} style={{ '--pull': `${pull}px` }}>
      <span className="cord-line" />
      <button
        ref={handle}
        type="button"
        className="cord-handle"
        aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
      >
        <Icon name={dark ? 'sun' : 'moon'} size={18} />
      </button>
    </div>
  );
}
