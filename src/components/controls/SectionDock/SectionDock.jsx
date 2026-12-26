import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui";
import {
  cancelSmoothScroll,
  scrollToSectionFromClick,
} from "@/lib/smoothScroll";
import "./SectionDock.css";

const sections = [
  ["home", "Home", "home"],
  ["about", "About", "user"],
  ["experience", "Experience", "briefcase"],
  ["work", "Projects", "folder"],
  ["stack", "Stack", "layers"],
  ["credentials", "Credentials", "award"],
  ["contact", "Contact", "mail"],
];
const BOOST = 0.85; // how much the icon under the pointer grows (0.85 = 1.85x)
const SPREAD = 64; // how far the growth reaches to neighbours, in px

/* Bottom icon dock. Icons grow with a gaussian falloff around the pointer and push their neighbours aside. */
export function SectionDock({ onResume }) {
  const [active, setActive] = useState("home");
  // The dock stays out of the way while the Home section is on screen, and slides in once the visitor has scrolled past it.
  const [atHome, setAtHome] = useState(true);
  const track = useRef(null);
  const scrolling = useRef(false); // true while a dock click is scrolling, so the highlight does not flicker past sections

  useEffect(() => {
    const home = document.getElementById("home");
    if (!home) return undefined;
    // Same middle-of-the-screen line the section highlight uses: Home counts until its bottom edge rises above it.
    const io = new IntersectionObserver(
      ([entry]) => setAtHome(entry.isIntersecting),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    io.observe(home);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) =>
            e.isIntersecting && !scrolling.current && setActive(e.target.id === "skills" ? "stack" : e.target.id),
        ),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach(([id]) => {
      const el = document.getElementById(id);
      el && io.observe(el);
    });
    const skills = document.getElementById("skills"); // shares the Stack dock icon
    skills && io.observe(skills);
    return () => {
      io.disconnect();
      cancelSmoothScroll();
    };
  }, []);

  const scrollCallbacks = {
    onStart: () => {
      scrolling.current = true;
    },
    onEnd: () => {
      scrolling.current = false;
    },
  };
  const goTo = (event, id) => {
    if (scrollToSectionFromClick(event, id, scrollCallbacks)) setActive(id);
  };

  const items = () => [...track.current.querySelectorAll(".dock-item")];
  const magnify = (e) => {
    if (e.pointerType !== "mouse") return;
    const left = track.current.getBoundingClientRect().left;
    const els = items();
    const scales = els.map((el) => {
      const d = e.clientX - (left + el.offsetLeft + el.offsetWidth / 2);
      return 1 + BOOST * Math.exp(-(d * d) / (2 * SPREAD * SPREAD));
    });
    const extra = scales.map((s, i) => (s - 1) * els[i].offsetWidth);
    const total = extra.reduce((a, b) => a + b, 0);
    let run = 0;
    els.forEach((el, i) => {
      el.style.setProperty("--s", scales[i].toFixed(3));
      el.style.setProperty(
        "--x",
        `${(run + extra[i] / 2 - total / 2).toFixed(1)}px`,
      );
      run += extra[i];
    });
    track.current.style.setProperty("--e", `${total.toFixed(1)}px`);
  };
  const reset = () => {
    items().forEach((el) => {
      el.style.setProperty("--s", 1);
      el.style.setProperty("--x", "0px");
    });
    track.current.style.setProperty("--e", "0px");
  };

  return (
    <nav className={atHome ? "dock dock-hidden" : "dock"} aria-label="Sections">
      <div
        className="dock-track"
        ref={track}
        onPointerMove={magnify}
        onPointerLeave={reset}
      >
        {sections.map(([id, label, icon]) => (
          <a
            key={id}
            className="dock-item"
            href={`#${id}`}
            onClick={(e) => goTo(e, id)}
            aria-label={label}
            aria-current={active === id ? "true" : undefined}
          >
            <span className="dock-icon">
              <Icon name={icon} size={24} />
            </span>
            <span className="dock-label" aria-hidden="true">
              {label}
            </span>
          </a>
        ))}
        <span className="dock-sep" aria-hidden="true" />
        <button
          type="button"
          className="dock-item"
          aria-label="Print résumé"
          onClick={onResume}
        >
          <span className="dock-icon">
            <Icon name="printer" size={24} />
          </span>
          <span className="dock-label" aria-hidden="true">
            Résumé
          </span>
        </button>
      </div>
    </nav>
  );
}
