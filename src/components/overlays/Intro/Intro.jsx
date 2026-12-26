import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PROFILE_IMAGE } from "@/lib/assets";
import "./Intro.css";

const WORDS = [
  ["Welcome aboard", "en"],
  ["It's good to have you here", "en"],
  ["There's more beneath the surface", "en"],
  ["Let's dive in", "en"],
];
const WORD_MS = 750; // time each greeting is on screen
const HOLD_MS = 1100; // "I am [photo] Tej" rests before the photo flies
const FLIGHT_MS = 1900; // how long the photo takes to reach the hero
// Respect the OS "reduce motion" setting (greetings fade, photo does not fly). Open the site with
// ?motion=full to see the full intro anyway, for example when animations are switched off in Windows.
const wantsFull = () =>
  new URLSearchParams(location.search).get("motion") === "full";
const prefersCalm = (full) =>
  !full && matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Intro({ fullMotion = false }) {
  const full = fullMotion || wantsFull();
  const [done, setDone] = useState(false);
  const [step, setStep] = useState(0); // 0..3 greetings, 4 "I am … Tej"
  const [leaving, setLeaving] = useState(false);
  const photo = useRef(null);
  const finish = useRef(() => {});
  const html = document.documentElement;

  useLayoutEffect(() => {
    if (done) return undefined;
    history.scrollRestoration = "manual";
    // A shared #section link still gets the intro, which ends on the hero.
    if (location.hash)
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search,
      );
    scrollTo(0, 0);
    html.classList.add("intro-lock", "intro-hold", "intro-photo");
    return () =>
      html.classList.remove("intro-lock", "intro-hold", "intro-photo");
  }, [done]);

  useEffect(() => {
    if (done) return undefined;
    const flights = [];
    const timers = WORDS.map((_, i) =>
      setTimeout(() => setStep(i + 1), (i + 1) * WORD_MS),
    );
    finish.current = () => setDone(true);

    // The photo flies on the compositor (translate + scale only), so it stays smooth on any device.
    // Height and width move on separate curves, which bends the path into an arc.
    timers.push(
      setTimeout(
        async () => {
          if (prefersCalm(full)) return setDone(true); // reduced motion: greetings only, no flight
          const from = photo.current;
          const target = document.querySelector(".portrait img");
          await from.decode().catch(() => {});
          if (!target || !from.isConnected) return setDone(true);
          const a = from.getBoundingClientRect();
          const b = target.getBoundingClientRect();
          const scale = a.width / b.width; // starts small, ends at 1: the photo stays sharp throughout
          const radius = (el) =>
            parseFloat(getComputedStyle(el).borderTopLeftRadius);

          const fly = document.createElement("div");
          fly.className = "intro-fly";
          Object.assign(fly.style, {
            left: `${a.left}px`,
            top: `${a.top}px`,
            width: `${b.width}px`,
            height: `${b.height}px`,
          });
          const img = from.cloneNode();
          img.className = "";
          fly.append(img);
          from.closest(".intro").append(fly);
          from.style.visibility = "hidden";
          setLeaving(true);

          const opts = (easing) => ({
            duration: FLIGHT_MS,
            easing,
            fill: "both",
          });
          flights.push(
            fly.animate(
              [{ translate: "0 0" }, { translate: `0 ${b.top - a.top}px` }],
              opts("cubic-bezier(.45, 0, .1, 1)"),
            ),
            img.animate(
              [
                {
                  translate: "0 0",
                  scale,
                  borderRadius: `${radius(from) / scale}px`,
                  boxShadow: "0 14px 28px -16px rgba(0,0,0,.25)",
                },
                {
                  translate: `${(b.left - a.left) * 0.55}px 0`,
                  scale: scale + (1 - scale) * 0.5,
                  boxShadow: "0 50px 90px -30px rgba(0,0,0,.35)",
                  offset: 0.5,
                },
                {
                  translate: `${b.left - a.left}px 0`,
                  scale: 1,
                  borderRadius: `${radius(target)}px`,
                  boxShadow: "0 30px 60px -30px rgba(0,0,0,.25)",
                },
              ],
              opts("cubic-bezier(.65, 0, .2, 1)"),
            ),
          );
          timers.push(
            setTimeout(
              () => html.classList.remove("intro-hold"),
              FLIGHT_MS * 0.55,
            ),
          ); // hero text joins as the photo nears
          Promise.all(flights.map((f) => f.finished)).then(
            () => setDone(true),
            () => {},
          );
        },
        WORDS.length * WORD_MS + HOLD_MS,
      ),
    );

    let width = innerWidth;
    const onKey = (e) => e.key === "Escape" && finish.current();
    const onResize = () => {
      if (innerWidth !== width && flights.length) finish.current();
    }; // layout changed, land at once
    addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    return () => {
      timers.forEach(clearTimeout);
      flights.forEach((f) => f.cancel());
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
    };
  }, [done]);

  if (done) return null;
  return (
    <div
      className={`intro${leaving ? " is-leaving" : ""}${full ? " motion-full" : ""}`}
    >
      <div className="intro-bg" />
      {step < WORDS.length ? (
        <p
          key={step}
          className="intro-word"
          lang={WORDS[step][1]}
          style={{ "--t": `${WORD_MS}ms` }}
        >
          {WORDS[step][0]}
        </p>
      ) : (
        <p className="intro-line">
          <span>I am</span>
          <img ref={photo} src={PROFILE_IMAGE} alt="" />
          <span>Tej</span>
        </p>
      )}
      <button
        type="button"
        className="btn btn-ghost intro-skip"
        onClick={() => finish.current()}
      >
        Skip intro
      </button>
    </div>
  );
}
