import { experience, education } from '../data/site';

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>Experience and education</h2>
          <p>From campus leadership to a full-time engineering role.</p>
        </div>
        <div className="two">
          <div>
            <h3 className="col-title">Experience</h3>
            <ol className="timeline">
              {experience.map((j, i) => (
                <li key={j.org} className={`reveal${i === 0 ? ' current' : ''}`} style={{ '--d': `${i * 110}ms` }}>
                  <p className="meta">{j.meta}</p>
                  <h4>{j.role}</h4>
                  <p className="org">{j.org}</p>
                  <p className="text">{j.text}</p>
                  <ul className="chips">{j.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="col-title">Education</h3>
            <ol className="timeline">
              {education.map((e, i) => (
                <li key={e.title} className="reveal" style={{ '--d': `${i * 110 + 120}ms` }}>
                  <p className="meta">{e.years}</p>
                  <h4>{e.title}</h4>
                  <p className="org">{e.place}</p>
                  <p className="score">{e.score}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
