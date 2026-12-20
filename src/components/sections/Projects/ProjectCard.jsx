import { Icon, ProjectIcon } from '@/components/ui';
import { projectImage } from '@/lib/assets';

const TAG_LIMIT = 4;

export function ProjectCard({ project, index, onOpen }) {
  const { title, category, slug, year, cover, alt, discipline, summary, technology } = project;
  const extra = technology.length - TAG_LIMIT;

  return (
    <article className="card glow reveal" style={{ '--i': index }}>
      <div className={cover ? 'card-media' : 'card-media empty'}>
        {cover ? (
          <img src={projectImage(slug, cover)} alt={alt} loading={index < 2 ? 'eager' : 'lazy'} />
        ) : (
          <ProjectIcon project={project} size={96} />
        )}
      </div>
      <div className="card-body">
        <div className="card-top">
          <span className="pill">{category}</span>
          {year && <span className="card-year">{year}</span>}
        </div>
        <h3>
          <button type="button" className="card-link" aria-haspopup="dialog" onClick={() => onOpen(slug)}>
            {title}
          </button>
        </h3>
        <p className="card-kind">{discipline}</p>
        <p className="card-sum">{summary}</p>
        <ul className="chips" aria-label="Technology">
          {technology.slice(0, TAG_LIMIT).map(tech => <li key={tech}>{tech}</li>)}
          {extra > 0 && <li>+{extra}</li>}
        </ul>
        <span className="card-go" aria-hidden="true">Read case study <Icon name="out" /></span>
      </div>
    </article>
  );
}
