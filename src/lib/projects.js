// The last year mentioned in the project's Timeline fact, e.g. "Jan 2024 – Feb 2024" gives "2024".
export function completionYear(project) {
  const timeline = (project.facts || []).find((fact) => fact.title === 'Timeline')?.detail || '';
  const years = timeline.match(/\d{4}/g);
  return years ? years[years.length - 1] : '';
}
