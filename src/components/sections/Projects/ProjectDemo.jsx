import { useEffect, useRef, useState } from 'react';

// Looping product demo for the flagship card: a question is typed, the answer streams in,
// then the matching moment is highlighted on the timeline. The text comes from "demo" in projects.json.
const BARS = Array.from({ length: 56 }, (_, i) => 6 + Math.abs(Math.sin(i * 1.7) * 14 + Math.sin(i * .5) * 8));
const HIGHLIGHT = [21, 32]; // which waveform bars light up

export function ProjectDemo({ demo }) {
  const root = useRef(null);
  const words = demo.answer.split(' ');
  const [s, set] = useState({ q: 0, a: 0, think: false, hi: false });

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      set({ q: demo.question.length, a: words.length, think: false, hi: true });
      return undefined;
    }
    let stop = false, seen = false;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }); // only run while on screen
    io.observe(root.current);
    (async () => {
      while (!stop) {
        while (!seen && !stop) await wait(300);
        set({ q: 0, a: 0, think: false, hi: false }); await wait(900);
        for (let i = 1; i <= demo.question.length && !stop; i++) { set((x) => ({ ...x, q: i })); await wait(80); }
        await wait(300); set((x) => ({ ...x, think: true })); await wait(1000);
        set((x) => ({ ...x, think: false }));
        for (let i = 1; i <= words.length && !stop; i++) { set((x) => ({ ...x, a: i })); await wait(110); }
        await wait(400); set((x) => ({ ...x, hi: true })); await wait(3600);
      }
    })();
    return () => { stop = true; io.disconnect(); };
  }, [demo]);

  const typing = s.q < demo.question.length;
  return (
    <div className="demo" ref={root} aria-hidden="true">
      <div className="demo-bar"><i /><i /><i /><span>SummariV · Ask</span></div>
      <div className="demo-ask"><span>{demo.question.slice(0, s.q) || 'Ask about the lecture…'}</span>{typing && <b className="caret" />}</div>
      <div className="demo-ans">
        {s.think ? <span className="dots"><i /><i /><i /></span> : <p>{words.slice(0, s.a).join(' ')}</p>}
        <div className="conf" data-on={s.a === words.length} style={{ '--v': `${demo.confidence}%` }}><span>Confidence</span><em /><b>{demo.confidence}%</b></div>
      </div>
      <div className="demo-time">
        <div className="wave">{BARS.map((h, i) => <i key={i} style={{ height: h }} className={s.hi && i >= HIGHLIGHT[0] && i <= HIGHLIGHT[1] ? 'on' : ''} />)}</div>
        <span className="head" data-on={s.hi} />
        <span className="tip" data-on={s.hi}>{demo.moment}</span>
      </div>
    </div>
  );
}
