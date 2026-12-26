import { Icon, ProjectIcon } from '@/components/ui';
import { projectImage } from '@/lib/assets';

/** Level 2: half-width card with the real app preview. */
export function ProjectFeatured({ project, onOpen }) {
  const { title, slug, tagline, technology, cover, alt } = project;
  return (
    <article className="feat glow reveal">
      <div className={cover ? 'feat-media' : 'feat-media empty'}>
        {cover ? <img src={projectImage(slug, cover)} alt={alt} loading="lazy" /> : <ProjectIcon project={project} size={72} />}
      </div>
      <div className="feat-body">
        <span className="rule" />
        <h3><button type="button" className="card-link" aria-haspopup="dialog" onClick={() => onOpen(slug)}>{title}</button></h3>
        <p>{tagline}</p>
        <ul className="chips" aria-label="Technology">{technology.slice(0, 3).map((t) => <li key={t}>{t}</li>)}</ul>
        <span className="card-go" aria-hidden="true">Read case study <Icon name="out" /></span>
      </div>
    </article>
  );
}
