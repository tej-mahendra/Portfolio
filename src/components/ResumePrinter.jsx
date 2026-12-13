import { useEffect, useRef, useState } from 'react';
import { person, experience, education, stack } from '../data/site';
import { Icon } from './Icon';
import { useModal } from './useModal';

const rule = '-'.repeat(34);

export function ResumePrinter({ onClose }) {
  const ref = useRef(null);
  const [done, setDone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const close = () => { if (!leaving) { setLeaving(true); setTimeout(onClose, 260); } };
  useModal(ref, close);
  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) setDone(true); }, []);
  const skills = [...stack.Languages, ...stack.Frontend, ...stack.Backend].map(([n]) => n).slice(0, 12).join(', ');

  return (
    <div className={`overlay printer-overlay${leaving ? ' leaving' : ''}`} onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div ref={ref} className={`printer${done ? ' done' : ''}`} role="dialog" aria-modal="true" aria-label="Résumé">
        <button type="button" className="close" onClick={close} aria-label="Close résumé" data-autofocus><Icon name="x" /></button>
        <div className="printer-body">
          <p className="printer-status" role="status"><i className="led" />{done ? 'Ready' : 'Printing résumé…'}</p>
          <div className={`printer-actions${done ? ' show' : ''}`}>
            <a className="btn btn-primary" href={person.resume} download><Icon name="download" />Download PDF</a>
            <a className="btn btn-ghost" href={person.resume} target="_blank" rel="noopener noreferrer"><Icon name="out" />Open full résumé</a>
          </div>
          <div className="slot" />
        </div>
        <div className="tray">
          <div className="paper" onAnimationEnd={(e) => e.target === e.currentTarget && setDone(true)}>
            <pre>
{`${person.name.toUpperCase()}
${person.role}
${rule}
${person.email}
Hyderabad, India
${rule}
EXPERIENCE
${experience.map((j) => `${j.meta}\n  ${j.role}, ${j.org}`).join('\n')}
${rule}
EDUCATION
${education.map((e) => `${e.years}\n  ${e.title}\n  ${e.place}, ${e.score}`).join('\n')}
${rule}
SKILLS
  ${skills}
${rule}
   *** END OF RÉSUMÉ ***`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
