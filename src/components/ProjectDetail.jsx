import { useRef, useState } from 'react';
import { Icon } from './Icon';
import { useModal } from './useModal';
import { yearOf } from './Projects';
import { ProjectIcon } from './ProjectIcon';

const factIcon = { Timeline: 'clock', Team: 'users', Role: 'user', Completed: 'calendar' };

function Gallery({ p }) {
  const images = [
    { src: `/media/${p.cover}`, caption: 'Cover', alt: p.alt },
    ...(p.screenshot ? [{ src: `/media/${p.screenshot}`, caption: 'Interface capture', alt: `${p.title} interface` }] : []),
    ...p.gallery.map((g) => ({ src: `/media/gallery/${p.slug}/${g.file}`, caption: g.caption, alt: g.alt })),
  ];
  const [i, setI] = useState(0);
  const go = (d) => setI((n) => (n + d + images.length) % images.length);
  const cur = images[i];
  return (
    <section className="gallery" aria-label="Project gallery">
      <h3>Project gallery</h3>
      <div
        className="viewer"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
        aria-label={`Image ${i + 1} of ${images.length}. Use the arrow keys to browse.`}
      >
        <img key={cur.src} src={cur.src} alt={cur.alt} />
        <button type="button" className="viewer-btn prev" onClick={() => go(-1)} aria-label="Previous image"><Icon name="left" /></button>
        <button type="button" className="viewer-btn next" onClick={() => go(1)} aria-label="Next image"><Icon name="right" /></button>
        <p className="viewer-cap">{cur.caption}<span>{i + 1} / {images.length}</span></p>
      </div>
      <ul className="thumbs">
        {images.map((img, n) => (
          <li key={img.src}>
            <button type="button" onClick={() => setI(n)} aria-label={`Show ${img.caption}`} aria-current={n === i ? 'true' : undefined}>
              <img src={img.src} alt="" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

const List = ({ items, icon }) => (
  <ul className="points">
    {items.map((t) => (
      <li key={typeof t === 'string' ? t : t.challenge}>
        <Icon name={icon} size={16} />
        {typeof t === 'string' ? t : <span><b>{t.challenge}</b><br />{t.solution}</span>}
      </li>
    ))}
  </ul>
);

export function ProjectDetail({ project: p, onClose }) {
  const ref = useRef(null);
  const [leaving, setLeaving] = useState(false);
  const close = () => { if (!leaving) { setLeaving(true); setTimeout(onClose, 260); } };
  useModal(ref, close);
  const hasMore = p.challenges.length + p.future.length > 0;
  const tabs = ['Overview', 'Features', ...(hasMore ? ['Challenges & next steps'] : [])];
  const [tab, setTab] = useState(tabs[0]);
  const details = [...p.facts, { title: 'Completed', detail: yearOf(p) }];

  const onTabKey = (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (d) setTab(tabs[(tabs.indexOf(tab) + d + tabs.length) % tabs.length]);
  };

  return (
    <div className={`overlay${leaving ? ' leaving' : ''}`} onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="sheet" ref={ref} role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <button type="button" className="close" onClick={close} aria-label="Close project" data-autofocus><Icon name="x" /></button>
        <header className="sheet-head">
          <ProjectIcon slug={p.slug} size={68} />
          <div>
            <span className="pill">{p.category}</span>
            <h2 id="detail-title">{p.title}</h2>
            <p>{p.summary}</p>
          </div>
        </header>
        <div className="detail">
          <div className="detail-main">
            <div className="tabs" role="tablist" aria-label="Project sections" onKeyDown={onTabKey}>
              {tabs.map((t) => (
                <button key={t} type="button" role="tab" aria-selected={tab === t} tabIndex={tab === t ? 0 : -1} onClick={() => setTab(t)}>{t}</button>
              ))}
            </div>
            <div className="tabpanel" role="tabpanel">
              {tab === 'Overview' && <p className="lead">{p.overview}</p>}
              {tab === 'Features' && <List items={p.features} icon="check" />}
              {tab === 'Challenges & next steps' && (
                <>
                  {p.challenges.length > 0 && <><h3>Challenges</h3><List items={p.challenges} icon="check" /></>}
                  {p.future.length > 0 && <><h3>Next steps</h3><List items={p.future} icon="right" /></>}
                </>
              )}
            </div>
            <Gallery p={p} />
          </div>
          <aside className="detail-side" aria-label="Project details">
            <h3>Project details</h3>
            <dl>
              {details.map((f) => (
                <div key={f.title}>
                  <Icon name={factIcon[f.title] || 'check'} />
                  <dt>{f.title}</dt>
                  <dd>{f.detail}</dd>
                </div>
              ))}
            </dl>
            <ul className="chips">{p.technology.map((t) => <li key={t}>{t}</li>)}</ul>
            {p.live && <a className="btn btn-primary" href={p.live} target="_blank" rel="noopener noreferrer"><Icon name="out" />View live project</a>}
            {p.source && <a className="btn btn-ghost" href={p.source} target="_blank" rel="noopener noreferrer"><Icon name="github" />View source code</a>}
          </aside>
        </div>
      </div>
    </div>
  );
}
