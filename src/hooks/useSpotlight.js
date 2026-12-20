import { useEffect } from 'react';

// Tracks the pointer over any .glow element so its CSS spotlight can follow it (--mx / --my).
export function useSpotlight() {
  useEffect(() => {
    const onMove = (event) => {
      const el = event.target.closest?.('.glow');
      if (!el) return;
      const box = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${event.clientX - box.left}px`);
      el.style.setProperty('--my', `${event.clientY - box.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);
}
