import { useEffect, useRef, useState } from 'react';

const FOCUSABLE = 'a[href], button:not([disabled]):not([tabindex="-1"]), select, [tabindex="0"]:not([hidden])';
const EXIT_MS = 260; // keep in step with the .overlay.leaving animation in Overlay.css

/**
 * Behaviour shared by every full-screen overlay: Escape closes, Tab stays inside, page scroll is locked,
 * focus moves in and is restored on close, and closing plays an exit animation first.
 *
 * Each overlay also owns one history entry while it is open, so the browser Back button or a swipe-back
 * gesture closes just the overlay and leaves the visitor on the portfolio instead of navigating away.
 * Spread `overlayProps` on the outer element and attach `ref` to the dialog inside it.
 */
export function useOverlay(onClose, { className = '', dismissOnBackdrop = true } = {}) {
  const ref = useRef(null);
  const [leaving, setLeaving] = useState(false);
  const leavingRef = useRef(false);
  const token = useRef('');
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Plays the exit animation, then unmounts. Safe to call more than once.
  const finish = () => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    setLeaving(true);
    setTimeout(() => onCloseRef.current(), EXIT_MS);
  };

  // Close button, Escape, backdrop: step back through history so the entry this overlay added is consumed.
  // The popstate listener below then runs the exit animation, exactly as if the visitor had swiped back.
  const close = () => {
    if (leavingRef.current) return;
    if (history.state?.overlay === token.current) {
      history.back();
      setTimeout(finish, 400); // safety net if popstate never arrives
    } else {
      finish();
    }
  };
  const latestClose = useRef(close);
  latestClose.current = close;

  useEffect(() => {
    const dialog = ref.current;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = 'hidden';
    dialog.querySelector('[data-autofocus]')?.focus();

    token.current = Math.random().toString(36).slice(2);
    history.pushState({ overlay: token.current }, '');
    const onPopState = () => finish();
    window.addEventListener('popstate', onPopState);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') return latestClose.current();
      if (event.key !== 'Tab') return;
      const items = [...dialog.querySelectorAll(FOCUSABLE)];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      previouslyFocused?.focus?.();
    };
  }, []);

  const overlayProps = {
    className: ['overlay', className, leaving && 'leaving'].filter(Boolean).join(' '),
    onMouseDown: dismissOnBackdrop ? (event) => event.target === event.currentTarget && close() : undefined,
  };
  return { ref, close, overlayProps };
}
