import { useEffect } from 'react';

// Escape to close, Tab stays inside the dialog, page scroll is locked, focus returns on close.
export function useModal(ref, onClose) {
  useEffect(() => {
    const root = ref.current;
    const previous = document.activeElement;
    document.body.style.overflow = 'hidden';
    root.querySelector('[data-autofocus]')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') return onClose();
      if (e.key !== 'Tab') return;
      const items = [...root.querySelectorAll('a[href],button:not([disabled]),select,[tabindex="0"]')];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previous?.focus?.();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}
