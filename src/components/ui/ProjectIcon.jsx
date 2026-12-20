import { hashHue } from '@/lib/hue';
import './ProjectIcon.css';

// One symbol per project on the same 24px grid as the UI icons.
// Pick one with "icon" in projects.json; "hue" (0-360) sets the colour. Both are optional.
const glyphs = {
  wallet: <><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" /></>,
  code: <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />,
  sparkles: <><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" /><path d="M19 3v4M17 5h4" /><path d="M5 17v4M3 19h4" /></>,
};
export function ProjectIcon({ project, size = 52 }) {
  const glyph = glyphs[project.icon] || glyphs.code;
  return (
    <span className="picon" style={{ '--h': project.hue ?? hashHue(project.slug), '--sz': `${size}px` }} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{glyph}</svg>
    </span>
  );
}
