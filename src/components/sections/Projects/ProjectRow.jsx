import { Icon, ProjectIcon } from '@/components/ui';

/** Level 3: compact row with icon, name, domain and arrow. */
export function ProjectRow({ project, onOpen }) {
  return (
    <li className="prow">
      <button type="button" aria-haspopup="dialog" onClick={() => onOpen(project.slug)}>
        <span className="prow-icon"><ProjectIcon project={project} size={28} /></span>
        <span className="prow-name">{project.title}</span>
        <span className="prow-domain">{project.domain}</span>
        <Icon name="out" />
      </button>
    </li>
  );
}
