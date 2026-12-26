import { Icon } from '@/components/ui';
import { projectImage } from '@/lib/assets';
import { ProjectDemo } from './ProjectDemo';

/** Level 1: full-width flagship with the animated product demo. */
export function ProjectFlagship({ project, onOpen }) {
  const { title, slug, tagline, technology, demo, cover, alt } = project;
  return (
    <article className="flag glow reveal">
      <div className="flag-text">
        <span className="rule" />
        <h3><button type="button" className="card-link" aria-haspopup="dialog" onClick={() => onOpen(slug)}>{title}</button></h3>
        <p>{tagline}</p>
        <ul className="chips" aria-label="Technology">{technology.slice(0, 4).map((t) => <li key={t}>{t}</li>)}</ul>
        <span className="btn btn-primary" aria-hidden="true">Explore project <Icon name="out" /></span>
      </div>
      <div className="flag-media">
        {demo ? <ProjectDemo demo={demo} /> : <img src={projectImage(slug, cover)} alt={alt} />}
      </div>
    </article>
  );
}
