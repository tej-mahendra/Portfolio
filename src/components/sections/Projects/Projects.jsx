import projects from '@/data/projects.json';
import { ProjectCard } from './ProjectCard';
import './Projects.css';

/** The stacked deck of shipped projects. */
export function Projects({ onOpenProject }) {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>Selected work</h2>
          <p>From searching lectures to planning exam seating, here’s what I built and how it works.</p>
        </div>

        <div className="cards">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} onOpen={onOpenProject} />
          ))}
        </div>
      </div>
    </section>
  );
}
