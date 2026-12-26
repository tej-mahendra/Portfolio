import projects from '@/data/projects.json';
import { ProjectFeatured } from './ProjectFeatured';
import { ProjectFlagship } from './ProjectFlagship';
import { ProjectRow } from './ProjectRow';
import './Projects.css';

// Each project's "tier" in projects.json decides how it appears:
// "flagship" = full width with the live demo, "featured" = half width, "row" = compact row.
// If projects.json is missing those fields (for example an older copy), fall back to the first
// project as flagship, the next two as featured and the rest as rows, so the section is never blank.
const hasTiers = projects.some((p) => p.tier);
const sorted = projects
  .map((p, i) => ({
    ...p,
    order: p.order ?? i,
    tier: hasTiers ? p.tier ?? 'row' : i === 0 ? 'flagship' : i < 3 ? 'featured' : 'row',
    tagline: p.tagline ?? p.summary,
    domain: p.domain ?? p.category,
  }))
  .sort((a, b) => a.order - b.order);
if (!hasTiers && import.meta.env.DEV) console.warn('projects.json has no "tier" fields; using the default order. Copy the updated projects.json.');
const flagship = sorted.find((p) => p.tier === 'flagship') ?? sorted.find((p) => p.tier === 'featured');
const featured = sorted.filter((p) => p.tier === 'featured' && p !== flagship);
const rows = sorted.filter((p) => p.tier === 'row');
const half = Math.ceil(rows.length / 2); // two independent columns so a long title never stretches the other column
const columns = [rows.slice(0, half), rows.slice(half)].filter((c) => c.length);

export function Projects({ onOpenProject }) {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>Selected work</h2>
          <p>From searching lectures to planning exam seating, here’s what I built and how it works.</p>
        </div>

        {flagship && <ProjectFlagship project={flagship} onOpen={onOpenProject} />}

        {featured.length > 0 && (
          <div className="feat-grid">
            {featured.map((p) => <ProjectFeatured key={p.slug} project={p} onOpen={onOpenProject} />)}
          </div>
        )}

        {rows.length > 0 && (
          <div className="prows reveal">
            {columns.map((list, i) => (
              <ul key={i} aria-label="More projects">
                {list.map((p) => <ProjectRow key={p.slug} project={p} onOpen={onOpenProject} />)}
              </ul>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
