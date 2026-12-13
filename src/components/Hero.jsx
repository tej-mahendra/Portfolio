import { useRef } from 'react';
import { person } from '../data/site';
import { Icon } from './Icon';

const socialIcon = { GitHub: 'github', LinkedIn: 'linkedin', LeetCode: 'code' };

export function Hero({ onResume }) {
  const layer = useRef(null);
  const last = useRef(0);

  // Pointer ripples: a small, user-triggered nod to the water theme of the earlier versions.
  const ripple = (e) => {
    const now = performance.now();
    if (now - last.current < 120 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    last.current = now;
    const box = layer.current.getBoundingClientRect();
    const ring = document.createElement('i');
    ring.className = 'ripple';
    ring.style.left = `${e.clientX - box.left}px`;
    ring.style.top = `${e.clientY - box.top}px`;
    ring.addEventListener('animationend', () => ring.remove());
    layer.current.append(ring);
  };

  return (
    <section id="home" className="hero" aria-labelledby="hero-title" onPointerMove={ripple}>
      <div className="ripples" ref={layer} aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="status"><i />Systems Engineer at TCS, Hyderabad</p>
          <h1 id="hero-title">{person.name}.</h1>
          <p className="hero-role">{person.role}</p>
          <p className="hero-intro">{person.intro}</p>
          <div className="actions">
            <a className="btn btn-primary" href="#work">View my work</a>
            <button type="button" className="btn btn-ghost" onClick={onResume}><Icon name="printer" />Print résumé</button>
            <ul className="socials" aria-label="Profiles">
              {person.socials.map((s) => (
                <li key={s.title}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.title}><Icon name={socialIcon[s.title]} /></a></li>
              ))}
            </ul>
          </div>
          <ul className="facts">
            {person.stats.map((s) => (<li key={s.label}><b>{s.value}</b> {s.label}</li>))}
          </ul>
        </div>
        <figure className="portrait">
          <div className="rings" aria-hidden="true">
            {[60, 130, 200, 270].map((s, i) => (<i key={s} style={{ '--s': s, '--d': `${i * 140}ms`, '--o': 0.42 - i * 0.09 }} />))}
          </div>
          <img src="/media/profile.webp" width="682" height="973" alt="Portrait of Tej Mahendra" fetchPriority="high" />
        </figure>
      </div>
    </section>
  );
}
