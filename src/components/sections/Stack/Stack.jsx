import { useState } from 'react';
import { stack, stackAlso } from '@/data/site';
import { Icon, TechIcon } from '@/components/ui';
import './Stack.css';

const LIMIT = 8;
const savedTone = () => { try { return localStorage.getItem('stackTone') || 'mono'; } catch { return 'mono'; } };

export function Stack() {
  const [cat, setCat] = useState('All');
  const [all, setAll] = useState(false);
  const [tone, setTone] = useState(savedTone);
  const items = cat === 'All' ? Object.values(stack).flat() : stack[cat];
  const shown = all ? items : items.slice(0, LIMIT);
  const also = cat === 'All' ? Object.values(stackAlso).flat() : stackAlso[cat] || [];
  const pickTone = (t) => { setTone(t); try { localStorage.setItem('stackTone', t); } catch { /* storage unavailable */ } };

  return (
    <section id="stack" className="section">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>Tech stack</h2>
          <p>The tools I have shipped with, from interface to model.</p>
        </div>
        <div className="stack-card reveal">
          <div className="stack-head">
            <label htmlFor="stack-cat">Category</label>
            <div className="stack-controls">
              <div className="tone" role="group" aria-label="Icon style" data-active={tone}>
                <span className="tone-thumb" aria-hidden="true" />
                {['color', 'mono'].map((t) => (
                  <button key={t} type="button" aria-pressed={tone === t} onClick={() => pickTone(t)}>{t === 'color' ? 'Color' : 'Mono'}</button>
                ))}
              </div>
              <div className="select">
                <select id="stack-cat" value={cat} onChange={(e) => { setCat(e.target.value); setAll(false); }}>
                  {['All', ...Object.keys(stack)].map((c) => <option key={c}>{c}</option>)}
                </select>
                <Icon name="down" size={16} />
              </div>
            </div>
          </div>
          <ul className="tiles" data-tone={tone}>
            {shown.map(([name, note], i) => (
              <li key={name} className="glow" style={{ '--n': i }}><TechIcon name={name} /><span><b>{name}</b><small>{note}</small></span></li>
            ))}
          </ul>
          {items.length > LIMIT && (
            <button type="button" className="btn btn-ghost wide" onClick={() => setAll(!all)}>
              {all ? 'Show fewer' : 'View all'}
            </button>
          )}
          {also.length > 0 && (
            <p className="also">Also working with <span>{also.join(', ')}</span></p>
          )}
        </div>
      </div>
    </section>
  );
}
