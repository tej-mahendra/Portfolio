import { useEffect, useRef } from "react";
import { experience, education } from "@/data/site";
import "./Experience.css";

const milestones = [
  ...experience,
  ...education.map(({ years, title, place, score, location }) => ({
    meta: years,
    role: title,
    org: place,
    score,
    location,
  })),
];

// Scroll position alone determines the line, marker and milestone states.
function trackJourney(list) {
  const dots = [...list.querySelectorAll(".journey-dot")];
  if (!dots.length) return;
  let frame = 0;
  const clamp = (value) => Math.max(0, Math.min(1, value));

  function update() {
    frame = 0;
    let parent = list.parentElement;
    while (parent && parent !== document.body) {
      if (
        /^(auto|scroll|overlay)$/.test(getComputedStyle(parent).overflowY) &&
        parent.scrollHeight > parent.clientHeight
      )
        break;
      parent = parent.parentElement;
    }
    const local = parent && parent !== document.body;
    const host = local ? parent : document.documentElement;
    const height = local ? host.clientHeight : window.innerHeight;
    const top = local ? host.getBoundingClientRect().top + host.clientTop : 0;
    const scroll = local ? host.scrollTop : window.scrollY;
    const remaining = Math.max(0, host.scrollHeight - height - scroll);
    const readingY = top + Math.max(0.54 * height, height - remaining);
    const listTop = list.getBoundingClientRect().top;
    const centers = dots.map((dot) => {
      const box = dot.getBoundingClientRect();
      return box.top + box.height / 2;
    });
    const first = centers[0];
    const length = centers[centers.length - 1] - first;
    const progress = length > 0 ? clamp((readingY - first) / length) : 0;
    const offset = length * progress;
    const near = Math.min(...centers.map((y) => Math.abs(y - first - offset)));
    const active = centers.filter((y) => y <= readingY).length - 1;

    list.style.setProperty("--track-top", first - listTop + "px");
    list.style.setProperty("--track-height", length + "px");
    list.style.setProperty("--progress", progress);
    list.style.setProperty("--offset", offset + "px");
    list.style.setProperty("--marker-opacity", clamp((near - 4) / 10));

    dots.forEach((dot, i) => {
      const row = dot.parentElement;
      const distance = Math.abs(centers[i] - readingY);
      const weight = clamp(1 - distance / 64);
      const focus = i === active ? 1 : i === active + 1 ? weight * weight : 0;
      const next = centers[i + 1];
      const fade =
        i === active && next !== undefined ? clamp((next - readingY) / 64) : 1;
      row.style.setProperty("--focus", focus * fade);
      row.classList.toggle("is-reading", i === active);
      dot.classList.toggle("is-reached", i <= active);
    });
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  const observer =
    typeof ResizeObserver === "function" ? new ResizeObserver(schedule) : null;
  observer?.observe(document.body);
  for (const item of list.children) observer?.observe(item);
  window.addEventListener("scroll", schedule, { passive: true, capture: true });
  window.addEventListener("resize", schedule);
  update();
  return () => {
    window.removeEventListener("scroll", schedule, true);
    window.removeEventListener("resize", schedule);
    observer?.disconnect();
    cancelAnimationFrame(frame);
  };
}

export function Experience() {
  const list = useRef(null);
  useEffect(() => trackJourney(list.current), []);

  return (
    <section
      id="experience"
      className="section journey"
      aria-labelledby="journey-title"
    >
      <div className="wrap">
        <div className="section-head">
          <h2 id="journey-title">Journey</h2>
        </div>
        <ol className="journey-list" ref={list} role="list">
          {milestones.map((entry) => (
            <li className="journey-row" key={entry.org + entry.meta}>
              <div className="journey-date">
                <span>{entry.meta}</span>
                {entry.location && <span>{entry.location}</span>}
              </div>
              <span className="journey-dot" aria-hidden="true" />
              <div className="journey-body">
                <h3>{entry.role}</h3>
                <p className="journey-org">{entry.org}</p>
                {entry.focus && <p className="journey-focus">{entry.focus}</p>}
                {entry.text && <p className="journey-copy">{entry.text}</p>}
                {entry.tags?.length > 0 && (
                  <ul className="journey-tags" aria-label="Skills">
                    {entry.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
                {entry.score && <p className="journey-score">{entry.score}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
