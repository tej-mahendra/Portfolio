import { useState } from 'react';
import { stack } from '../data/site';
import { Icon } from './Icon';
import { TechIcon } from './TechIcon';

const LIMIT = 8;
export function Stack() {
  const [cat, setCat] = useState('All');
  const [all, setAll] = useState(false);
  const items = cat === 'All' ? Object.values(stack).flat() : stack[cat];
  const shown = all ? items : items.slice(0, LIMIT);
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
            <div className="select">
              <select id="stack-cat" value={cat} onChange={(e) => { setCat(e.target.value); setAll(false); }}>
                {['All', ...Object.keys(stack)].map((c) => <option key={c}>{c}</option>)}
              </select>
              <Icon name="down" size={16} />
            </div>
          </div>
          <ul className="tiles">
            {shown.map(([name, note], i) => (
              <li key={name} className="glow" style={{ '--n': i }}><TechIcon name={name} /><span><b>{name}</b><small>{note}</small></span></li>
            ))}
          </ul>
          {items.length > LIMIT && (
            <button type="button" className="btn btn-ghost wide" onClick={() => setAll(!all)}>
              {all ? 'Show fewer' : `View all ${items.length}`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
