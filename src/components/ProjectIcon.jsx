// One symbol per project, drawn on the same 24px grid as the UI icons.
const glyphs = {
  resolink: <><path d="m16 6 4 14" /><path d="M12 6v14" /><path d="M8 8v12" /><path d="M4 4v16" /></>,
  schedguru: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /><path d="m9 16 2 2 4-4" /></>,
  'resume-jd-matcher': <><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><circle cx="11" cy="14" r="2.5" /><path d="m13 16 2 2" /></>,
  'agri-advisor': <><path d="M7 20h10" /><path d="M10 20c5.5-2.5.8-6.4 3-10" /><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" /><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" /></>,
  'crop-recommendation-yield': <><path d="m22 7-8.5 8.5-5-5L2 17" /><path d="M16 7h6v6" /></>,
  'lung-cancer-detector': <><path d="M12 3v7" /><path d="m12 10-2 2M12 10l2 2" /><path d="M10 7c-3 .5-5.5 5-6 10-.2 2 .8 3 2.3 3S10 19 10 16.5V7Z" /><path d="M14 7c3 .5 5.5 5 6 10 .2 2-.8 3-2.3 3S14 19 14 16.5V7Z" /></>,
};
const hues = { resolink: 190, schedguru: 262, 'resume-jd-matcher': 332, 'agri-advisor': 142, 'crop-recommendation-yield': 38, 'lung-cancer-detector': 6 };

export function ProjectIcon({ slug, size = 52 }) {
  return (
    <span className="picon" style={{ '--h': hues[slug] ?? 200, '--sz': `${size}px` }} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{glyphs[slug]}</svg>
    </span>
  );
}
