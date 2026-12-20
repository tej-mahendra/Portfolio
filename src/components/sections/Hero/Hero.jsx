import { useEffect, useRef } from "react";
import { person } from "@/data/site";
import { PROFILE_IMAGE } from "@/lib/assets";
import { scrollToSectionFromClick } from "@/lib/smoothScroll";
import "./Hero.css";

const RIPPLE_INTERVAL_MS = 120;
const RING_SIZES = [60, 130, 200, 270];

export function Hero() {
  const layer = useRef(null);
  const lastRipple = useRef(0);

  // On phones the portrait is sized from the screen height (see Hero.css). A mobile browser's address and tool bars
  // slide away on the first scroll, which makes the screen taller, so the height is read once and only refreshed
  // when the width changes (rotation, window resize). That keeps the portrait from growing while scrolling.
  useEffect(() => {
    let lastWidth = 0;
    const measure = () => {
      if (innerWidth === lastWidth) return;
      lastWidth = innerWidth;
      document.documentElement.style.setProperty(
        "--hero-vh",
        `${innerHeight}px`,
      );
    };
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, []);

  // A ripple follows the pointer across the hero: a small nod to the water theme.
  const addRipple = (event) => {
    const now = performance.now();
    if (
      now - lastRipple.current < RIPPLE_INTERVAL_MS ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    lastRipple.current = now;

    const box = layer.current.getBoundingClientRect();
    const ripple = document.createElement("i");
    ripple.className = "ripple";
    ripple.style.left = `${event.clientX - box.left}px`;
    ripple.style.top = `${event.clientY - box.top}px`;
    ripple.addEventListener("animationend", () => ripple.remove());
    layer.current.append(ripple);
  };

  return (
    <section
      id="home"
      className="hero"
      aria-labelledby="hero-title"
      onPointerMove={addRipple}
    >
      <div className="ripples" ref={layer} aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-greeting">Hey, I'm</p>

          <h1 id="hero-title">{person.name}.</h1>

          <p className="tagline">{person.tagline}</p>

          <div className="hero-intro">
            {person.intro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="actions">
            <a
              className="btn btn-primary"
              href="#about"
              onClick={(event) => scrollToSectionFromClick(event, "about")}
            >
              Get to know me
            </a>
            <a
              className="btn btn-ghost"
              href="#work"
              onClick={(event) => scrollToSectionFromClick(event, "work")}
            >
              Explore my work
            </a>
          </div>
        </div>
        <figure className="portrait">
          <div className="rings" aria-hidden="true">
            {RING_SIZES.map((size, i) => (
              <i
                key={size}
                style={{
                  "--s": size,
                  "--d": `${i * 140}ms`,
                  "--o": 0.42 - i * 0.09,
                }}
              />
            ))}
          </div>
          <img
            src={PROFILE_IMAGE}
            width="682"
            height="973"
            alt={`Portrait of ${person.name}`}
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>
  );
}
