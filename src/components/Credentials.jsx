import credentials from '../data/credentials.json';
import badges from '../data/badges.json';
import { Icon } from './Icon';

const href = (c) => (!c.original ? c.url : c.original.startsWith('http') ? c.original : `/media/${c.original}`);
const featured = credentials.filter((c) => c.image).sort((a, b) => a.displayOrder - b.displayOrder);
const others = credentials.filter((c) => !c.image);
const byDate = [...badges].sort((a, b) => new Date(`1 ${b.date}`) - new Date(`1 ${a.date}`));

export function Credentials() {
  return (
    <section id="credentials" className="section">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>Certificates and badges</h2>
          <p>Coursework in cloud, AI and web development, plus a long LeetCode streak.</p>
        </div>
        <ul className="certs">
          {featured.map((c, i) => (
            <li key={c.title} className="cert glow reveal" style={{ '--d': `${i * 110}ms` }}>
              <img src={`/media/${c.image}`} alt={`${c.featuredTitle} certificate`} loading="lazy" />
              <div>
                <h3>{c.featuredTitle}</h3>
                <p>{c.detail}</p>
                <a className="link" href={href(c)} target="_blank" rel="noopener noreferrer">{c.action}<Icon name="out" size={15} /></a>
              </div>
            </li>
          ))}
        </ul>
        <ul className="more-certs">
          {others.map((c) => (
            <li key={c.title}>
              <span><b>{c.title}</b><small>{c.detail}</small></span>
              {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${c.title}`}><Icon name="out" size={16} /></a>}
            </li>
          ))}
        </ul>
        <h3 className="col-title badges-title">LeetCode badges</h3>
        <ul className="badges">
          {byDate.map((b, i) => (
            <li key={b.name} className="glow reveal" style={{ '--d': `${Math.min(i, 8) * 45}ms` }}>
              <img src={`/media/${b.image}`} alt="" width="72" height="72" loading="lazy" />
              <b>{b.name}</b>
              <small>{b.date}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
