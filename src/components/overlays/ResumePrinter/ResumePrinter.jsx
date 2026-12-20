import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui';
import { person, experience, education, stack } from '@/data/site';
import { useOverlay } from '@/hooks';
import '../Overlay.css';
import './ResumePrinter.css';

const RULE = '-'.repeat(34);
const SKILLS_SHOWN = 12;

const skillsLine = () => [...stack.Languages, ...stack.Frontend, ...stack.Backend].map(([name]) => name).slice(0, SKILLS_SHOWN).join(', ');

const resumeText = () => `${person.name.toUpperCase()}
${person.role}
${RULE}
${person.email}
Hyderabad, India
${RULE}
EXPERIENCE
${experience.map((job) => `${job.meta}\n  ${job.role}, ${job.org}`).join('\n')}
${RULE}
EDUCATION
${education.map((e) => `${e.years}\n  ${e.title}\n  ${e.place}, ${e.score}`).join('\n')}
${RULE}
SKILLS
  ${skillsLine()}
${RULE}
   *** END OF RÉSUMÉ ***`;

/** The résumé "prints" out of a slot, then offers the PDF. */
export function ResumePrinter({ onClose }) {
  const { ref, close, overlayProps } = useOverlay(onClose, { className: 'printer-overlay' });
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setDone(true);
  }, []);

  return (
    <div {...overlayProps}>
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
            <pre>{resumeText()}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
