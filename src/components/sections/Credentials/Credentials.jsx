import credentials from '@/data/credentials.json';
import badges from '@/data/badges.json';
import { Icon } from '@/components/ui';
import { badgeImage, certificateImage } from '@/lib/assets';
import { hashHue } from '@/lib/hue';
import './Credentials.css';

const ISSUER_HUES = {
  Amazon: 32, AWS: 32, Microsoft: 205, Databricks: 8, Anthropic: 18, Infosys: 212,
  Google: 150, GeeksforGeeks: 140, Cisco: 195, NPTEL: 28, freeCodeCamp: 235,
};
const issuerHue = (issuer = '') => {
  const known = Object.keys(ISSUER_HUES).find((name) => issuer.includes(name));
  return known ? ISSUER_HUES[known] : hashHue(issuer);
};

const credlyBadgeId = (url = '') => url.match(/badges\/([0-9a-f-]{36})/i)?.[1];
const actionFor = (c) => {
  if (c.credly) return { href: c.credly, label: 'Verify on Credly' };
  if (c.link) return { href: c.link, label: 'View certificate' };
  return null;
};

const featured = credentials.filter((c) => c.featured);
const others = credentials.filter((c) => !c.featured);
const badgesNewestFirst = [...badges].sort((a, b) => new Date(`1 ${b.date}`) - new Date(`1 ${a.date}`));

/** Large preview: Credly's own embed (opt-in), your image, or a generated emblem until you add one. */
function CertificateMedia({ cert }) {
  const embedId = cert.embed && credlyBadgeId(cert.credly);
  if (embedId) {
    return (
      <div className="cert-media embed">
        <iframe title={`${cert.title} Credly badge`} src={`https://www.credly.com/embedded_badge/${embedId}`} width="150" height="270" loading="lazy" />
      </div>
    );
  }
  if (cert.image) {
    return (
      <div className={`cert-media ${cert.fit === 'cover' ? 'cover' : 'contain'}`}>
        <img src={certificateImage(cert.image)} alt={`${cert.title} ${cert.credly ? 'badge' : 'certificate'}`} loading="lazy" />
      </div>
    );
  }
  return (
    <div className="cert-media emblem" style={{ '--h': issuerHue(cert.issuer) }}>
      <Icon name="award" size={46} />
      <span>{cert.issuer}</span>
    </div>
  );
}

function FeaturedCertificate({ cert, index }) {
  const action = actionFor(cert);
  return (
    <li className="cert glow reveal" style={{ '--d': `${index * 110}ms` }}>
      <CertificateMedia cert={cert} />
      <div>
        <h3>{cert.title}</h3>
        <p>{cert.issuer}</p>
        {action && (
          <a className="link" href={action.href} target="_blank" rel="noopener noreferrer">
            {action.label}<Icon name="out" size={15} />
          </a>
        )}
      </div>
    </li>
  );
}

function CertificateRow({ cert }) {
  const action = actionFor(cert);
  return (
    <li>
      <span className="thumb" style={{ '--h': issuerHue(cert.issuer) }}>
        {cert.image ? <img src={certificateImage(cert.image)} alt="" loading="lazy" /> : <Icon name="award" size={20} />}
      </span>
      <span className="cert-name"><b>{cert.title}</b><small>{cert.issuer}</small></span>
      {action && (
        <a href={action.href} target="_blank" rel="noopener noreferrer" aria-label={`${action.label}: ${cert.title}`} title={action.label}>
          <Icon name="out" size={16} />
        </a>
      )}
    </li>
  );
}

export function Credentials() {
  return (
    <section id="credentials" className="section">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>Certificates and badges</h2>
          <p>
            {credentials.length} certifications across cloud, data and
            generative AI, plus a long LeetCode streak.
          </p>
        </div>

        <ul className="certs">
          {featured.map((cert, i) => (
            <FeaturedCertificate key={cert.title} cert={cert} index={i} />
          ))}
        </ul>
        <ul className="more-certs">
          {others.map((cert) => (
            <CertificateRow key={cert.title} cert={cert} />
          ))}
        </ul>

        <h3 className="col-title badges-title">LeetCode badges</h3>
        <ul className="badges">
          {badgesNewestFirst.map((badge, i) => (
            <li
              key={badge.name}
              className="glow reveal"
              style={{ "--d": `${Math.min(i, 8) * 45}ms` }}
            >
              <img
                src={badgeImage(badge.image)}
                alt=""
                width="72"
                height="72"
                loading="lazy"
              />
              <b>{badge.name}</b>
              <small>{badge.date}</small>
            </li>
          ))}
        </ul>
      </div>
      <div
        data-iframe-width="150"
        data-iframe-height="270"
        data-share-badge-id="d617227b-01ed-4f85-bb61-d1e1703754d1"
        data-share-badge-host="https://www.credly.com"
      ></div>
      <script
        type="text/javascript"
        async
        src="//cdn.credly.com/assets/utilities/embed.js"
      ></script>
    </section>
  );
}
