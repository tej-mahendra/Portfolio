import { useEffect, useRef, useState } from 'react';
import { links, skillGroups, skills } from '@/data/skills';
import { TechIcon } from '@/components/ui';
import { startConstellation } from './constellation';
import './Skills.css';

export function Skills() {
  const stage = useRef(null);
  const engine = useRef(null);
  const [active, setActive] = useState(null);
  const [group, setGroup] = useState(null);

  useEffect(() => {
    engine.current = startConstellation(stage.current, skills, links, setActive);
    return () => engine.current.destroy();
  }, []);
  useEffect(() => { engine.current.focus(active, group); }, [active, group]);

  const info = skills.find((s) => s.id === active);
  const near = links.filter((l) => l.includes(active)).map(([a, b]) => (a === active ? b : a));

  return (
    <section id="skills" className="section">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>Skills</h2>
          <p>How my tools work together. Pick one to trace its connections, or drag it around.</p>
        </div>
        <div className="sk reveal">
          <div className="sk-filters" role="group" aria-label="Highlight a skill group">
            {Object.entries(skillGroups).map(([key, label]) => (
              <button key={key} type="button" data-g={key} aria-pressed={group === key}
                onClick={() => { setActive(null); setGroup(group === key ? null : key); }}>{label}</button>
            ))}
          </div>
          <div className="sk-stage" ref={stage}>
            <canvas aria-hidden="true" />
            {skills.map((s) => (
              <button key={s.id} type="button" className="sk-node" data-id={s.id} data-g={s.g}
                style={{ '--size': `${s.size}px` }} aria-pressed={active === s.id} aria-label={`${s.id}: ${s.note}`}>
                <span className="sk-orb">{s.abbr ? <span className="sk-abbr">{s.abbr}</span> : <TechIcon name={s.id} />}</span>
                <span className="sk-label">{s.id}</span>
              </button>
            ))}
          </div>
          <p className="sk-info" aria-live="polite">
            {info ? <><b>{info.id}</b> {info.note}. Connects to {near.join(', ')}.</> : 'Select a skill to see what it connects to.'}
          </p>
        </div>
      </div>
    </section>
  );
}
