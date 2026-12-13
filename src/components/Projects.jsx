import { Icon } from './Icon';
import { ProjectIcon } from './ProjectIcon';

export const yearOf = (p) => {
  const t = p.facts.find((f) => f.title === 'Timeline')?.detail || '';
  const years = t.match(/\d{4}/g);
  return years ? years[years.length - 1] : '';
};

export function Projects({ projects, onOpen }) {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>Selected work</h2>
          <p>Six projects across web, mobile and machine learning. Open any card for the full case study and screenshots.</p>
        </div>
        <div className="cards">
          {projects.map((p, i) => (
            <article key={p.slug} className="card glow reveal" style={{ '--i': i }}>
              <div className="card-media">
                <img src={`/media/${p.cover}`} alt={p.alt} loading={i < 2 ? 'eager' : 'lazy'} />
              </div>
              <div className="card-body">
                <ProjectIcon slug={p.slug} size={52} />
                <div className="card-top">
                  <span className="pill">{p.category}</span>
                  <span className="card-year">{yearOf(p)}</span>
                </div>
                <h3><button type="button" className="card-link" onClick={() => onOpen(p.slug)}>{p.title}</button></h3>
                <p className="card-kind">{p.discipline}</p>
                <p className="card-sum">{p.summary}</p>
                <ul className="chips">{p.technology.slice(0, 5).map((t) => <li key={t}>{t}</li>)}</ul>
                <span className="card-go" aria-hidden="true"><Icon name="out" /></span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
