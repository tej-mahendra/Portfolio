import { useEffect, useRef, useState } from "react";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiArrowLeft,
  FiGlobe,
  FiLayers,
  FiTarget,
  FiUser,
  FiBox,
} from "react-icons/fi";
import { Icon } from "@/components/ui";
import { person } from "@/data/site";
import { useOverlay } from "@/hooks";
import { ProjectGallery } from "./ProjectGallery";
import "../Overlay.css";
import "./ProjectDetail.css";

const icons = {
  Domain: FiGlobe,
  Solution: FiBox,
  "My role": FiUser,
  Architecture: FiLayers,
  "Engineering focus": FiTarget,
};

function Contents({ sheet, close }) {
  const [current, setCurrent] = useState("Overview");
  const labels = ["Overview", "In action", "Decisions", "How it works"];
  const nav = useRef(null);

  useEffect(() => {
    const page = sheet.current;
    const root = page.parentElement;
    const sections = [...page.querySelectorAll("[data-part]")];
    const update = () => {
      const line = nav.current.getBoundingClientRect().bottom + 50;
      const visible = sections.filter(
        (el) => el.getBoundingClientRect().top <= line,
      );
      if (
        root.scrollHeight > root.clientHeight &&
        root.scrollTop + root.clientHeight >= root.scrollHeight - 2
      ) {
        setCurrent(sections.at(-1).dataset.part);
        return;
      }
      setCurrent((visible.at(-1) || sections[0]).dataset.part);
    };
    root.addEventListener("scroll", update, { passive: true });
    update();
    return () => root.removeEventListener("scroll", update);
  }, [sheet]);

  useEffect(() => {
    const menu = nav.current.querySelector("nav");
    const button = menu.querySelector("[aria-current]");
    if (menu.scrollWidth > menu.clientWidth && button) {
      const x =
        button.getBoundingClientRect().left - menu.getBoundingClientRect().left;
      if (x < 0 || x + button.offsetWidth > menu.clientWidth) {
        menu.scrollLeft += x - (menu.clientWidth - button.offsetWidth) / 2;
      }
    }
  }, [current]);

  function jump(label) {
    const section = sheet.current.querySelector('[data-part="' + label + '"]');
    section.focus({ preventScroll: true });
    section.scrollIntoView({
      block: "start",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <div className="case-bar" ref={nav}>
      <button
        type="button"
        className="case-back"
        data-autofocus
        onClick={close}
        aria-label="Back to projects"
      >
        <FiArrowLeft aria-hidden="true" />
        <span>All projects</span>
      </button>
      <nav aria-label="In this case study">
        {labels.map((label) => (
          <button
            type="button"
            key={label}
            onClick={() => jump(label)}
            aria-current={current === label ? "location" : undefined}
          >
            {label}
          </button>
        ))}
      </nav>
      <button
        type="button"
        className="case-x"
        onClick={close}
        aria-label="Close project"
      >
        <Icon name="x" />
      </button>
    </div>
  );
}

function BuildDetails({ facts }) {
  return (
    <aside className="case-facts">
      <h3>Behind the build</h3>
      <dl>
        {facts.map(({ title, detail }) => {
          const Mark = icons[title] || FiBox;
          return (
            <div key={title}>
              <dt>
                <Mark aria-hidden="true" />
                {title}
              </dt>
              <dd>{detail}</dd>
            </div>
          );
        })}
      </dl>
    </aside>
  );
}

function CaseHero({ project: p }) {
  const role = p.facts.find((f) => f.title === "My role")?.detail;
  return (
    <header className="case-hero" tabIndex={-1} data-part="Overview">
      <div>
        <p className="case-meta">
          {p.category}
          {p.year && <span> · {p.year}</span>}
        </p>
        <h2 id="detail-title">{p.title}</h2>
        <p className="case-summary">{p.summary}</p>
        <p className="case-role">
          <FiUser aria-hidden="true" />
          {role}
        </p>
        <div className="actions">
          {p.live && (
            <a
              className="btn btn-primary"
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              Try the project <Icon name="out" />
            </a>
          )}
          {p.source && (
            <a
              className="btn btn-ghost"
              href={p.source}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="github" />
              Source code
            </a>
          )}
        </div>
      </div>
      <ProjectGallery key={p.slug} project={p} />
    </header>
  );
}

export function ProjectDetail({ project: p, onClose }) {
  const { ref, close, overlayProps } = useOverlay(onClose);
  const contact =
    "mailto:" +
    person.email +
    "?subject=" +
    encodeURIComponent("Project enquiry inspired by " + p.title);
  return (
    <div {...overlayProps}>
      <article
        className="sheet"
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
      >
        <Contents sheet={ref} close={close} />
        <CaseHero project={p} />
        <div className="case-intro">
          <div>
            <h3>{p.lead}</h3>
            {p.story.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <BuildDetails facts={p.facts.filter((f) => f.title !== "My role")} />
        </div>
        <section className="case-block" tabIndex={-1} data-part="In action">
          <h3>{p.featureHeading}</h3>
          <div className="case-features">
            {p.features.map((item) => (
              <div key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="case-block" tabIndex={-1} data-part="Decisions">
          <h3>{p.decisionHeading}</h3>
          {p.challenges.map((item) => (
            <div className="case-decision" key={item.title}>
              <div>
                <h4>{item.title}</h4>
                <p>{item.problem}</p>
              </div>
              <p>{item.decision}</p>
            </div>
          ))}
        </section>
        <section
          className="case-engineering"
          tabIndex={-1}
          data-part="How it works"
        >
          <h3>How it works</h3>
          <ol className="case-flow">
            {p.workflow.map((step, i) => (
              <li key={step}>
                {step}
                {i < p.workflow.length - 1 && (
                  <FiArrowRight aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
          <p>{p.engineering}</p>
          <h4>What I built it with</h4>
          <ul className="chips">
            {p.technology.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </section>
        <footer className="case-footer">
          <a href={contact} className="btn btn-primary">
            Discuss a similar project <FiArrowUpRight aria-hidden="true" />
          </a>
        </footer>
      </article>
    </div>
  );
}
