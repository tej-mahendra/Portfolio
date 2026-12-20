import { person } from '@/data/site';
import { Icon } from '@/components/ui';
import './About.css';

const socialIcon = { GitHub: 'github', LinkedIn: 'linkedin', LeetCode: 'code' };

export function About() {
  const { lead, paragraphs } = person.about;
  return (
    <section id="about" className="section">
      <div className="wrap about">
        <div className="section-head reveal"><h2>About</h2></div>
        <div className="about-body reveal">
          <p className="about-lead">{lead}</p>
          {paragraphs.map((t) => <p key={t}>{t}</p>)}
          <ul className="about-links" aria-label="Elsewhere online">
            {person.socials.map((s) => (
              <li key={s.title}>
                <a className="btn btn-ghost" href={s.url} target="_blank" rel="noopener noreferrer"><Icon name={socialIcon[s.title]} />{s.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
