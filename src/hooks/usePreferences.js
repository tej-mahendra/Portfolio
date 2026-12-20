import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const root = () => document.documentElement;
const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const canAnimateChange = () => Boolean(document.startViewTransition) && !prefersReducedMotion();

/** Theme (light/dark): state, persistence and animated switching. */
export function usePreferences() {
  const [theme, setTheme] = useState(() => root().dataset.theme || 'light'); // index.html sets it before first paint

  useEffect(() => {
    root().dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
      localStorage.removeItem('mode'); // the old layout choice no longer exists
    } catch { /* storage unavailable */ }
  }, [theme]);

  // The new theme grows out of the cord handle as a circle.
  const toggleTheme = (origin) => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const apply = () => {
      root().dataset.theme = next;
      flushSync(() => setTheme(next));
    };
    if (!canAnimateChange()) return apply();

    const radius = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y));
    root().classList.add('theme-vt');
    const transition = document.startViewTransition(apply);
    transition.ready.then(() => root().animate(
      { clipPath: [`circle(0px at ${origin.x}px ${origin.y}px)`, `circle(${radius}px at ${origin.x}px ${origin.y}px)`] },
      { duration: 850, easing: 'cubic-bezier(.65, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' },
    ));
    transition.finished.finally(() => root().classList.remove('theme-vt'));
  };

  return { theme, toggleTheme };
}
