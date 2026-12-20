const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

// The visitor taking over (wheel, touch, keys) cancels an animated scroll.
const TAKE_OVER_EVENTS = ["wheel", "touchstart", "keydown"];

let frame = 0;
let endRunningScroll = null;

/** Stops the animated scroll that is running, if any. */
export function cancelSmoothScroll() {
  endRunningScroll?.();
}

/**
 * Eased scroll to the section with this id (the dock and the hero buttons share it).
 * The target is re-measured every frame, so late-loading images cannot leave it short.
 * `onStart` / `onEnd` run when the animation begins and when it finishes or is cancelled.
 * Returns false when there is no such section.
 */
function smoothScrollToSection(id, { onStart, onEnd } = {}) {
  const el = document.getElementById(id);
  if (!el) return false;

  cancelSmoothScroll();
  history.replaceState(
    history.state,
    "",
    id === "home" ? location.pathname + location.search : `#${id}`,
  );

  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const targetTop = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    return Math.min(
      Math.max(el.getBoundingClientRect().top + scrollY - margin, 0),
      max,
    );
  };
  const from = scrollY;
  const distance = targetTop() - from;

  // 'instant' overrides the page's CSS smooth scrolling, which would otherwise fight every frame of this animation.
  if (Math.abs(distance) < 2) {
    scrollTo({ top: targetTop(), behavior: "instant" });
    return true;
  }

  const duration = Math.min(1400, Math.max(650, Math.abs(distance) * 0.35));
  const start = performance.now();
  const stop = () => {
    cancelAnimationFrame(frame);
    TAKE_OVER_EVENTS.forEach((name) => removeEventListener(name, stop));
    endRunningScroll = null;
    onEnd?.();
  };
  endRunningScroll = stop;
  TAKE_OVER_EVENTS.forEach((name) =>
    addEventListener(name, stop, { passive: true }),
  );
  onStart?.();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    scrollTo({
      top: from + (targetTop() - from) * easeInOutCubic(progress),
      behavior: "instant",
    });
    if (progress < 1) frame = requestAnimationFrame(step);
    else stop();
  };
  frame = requestAnimationFrame(step);
  return true;
}

/**
 * Click handler for an `<a href="#id">`: glides to the section instead of jumping.
 * Ctrl/Cmd/Shift-clicks and middle clicks are left to the browser (open in a new tab).
 * Returns true when it handled the click.
 */
export function scrollToSectionFromClick(event, id, callbacks) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return false;
  if (!smoothScrollToSection(id, callbacks)) return false;
  event.preventDefault();
  return true;
}
