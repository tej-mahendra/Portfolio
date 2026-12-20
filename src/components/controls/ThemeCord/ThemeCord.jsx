import { useRef, useState } from 'react';
import { Icon } from '@/components/ui';
import './ThemeCord.css';

/** Pull cord in the top-left corner. Tap it, press Enter, or pull it down and let go to switch theme. */
export function ThemeCord({ theme, onToggle }) {
  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const handle = useRef(null);
  const startY = useRef(null);
  const dark = theme === 'dark';

  const fire = () => {
    const r = handle.current.getBoundingClientRect();
    onToggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };
  const tug = () => { setPull(28); setTimeout(() => setPull(0), 150); fire(); };

  const down = (e) => { startY.current = e.clientY; setDragging(true); handle.current.setPointerCapture(e.pointerId); };
  const move = (e) => { if (startY.current !== null) setPull(Math.max(0, Math.min(60, e.clientY - startY.current))); };
  const up = () => {
    if (startY.current === null) return;
    const dist = pull;
    startY.current = null;
    setDragging(false);
    if (dist < 4) return tug();
    setPull(0);
    if (dist > 24) fire();
  };
  const key = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tug(); } };

  return (
    <div className={`cord${dragging ? ' dragging' : ''}`} style={{ '--pull': `${pull}px` }}>
      <span className="cord-line" />
      <button
        ref={handle}
        type="button"
        className="cord-handle"
        aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
      >
        <Icon name={dark ? 'sun' : 'moon'} size={18} />
      </button>
    </div>
  );
}
