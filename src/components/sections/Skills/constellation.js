// Spring physics for the skill nodes, plus the canvas scenery, links and light pulses behind them.
import { groupAt } from '@/data/skills';

export function startConstellation(stage, skills, links, onSelect) {
  const canvas = stage.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const nodes = skills.map((s, i) => ({ ...s, i, el: stage.querySelector(`[data-id="${s.id}"]`), x: 0, y: 0, vx: 0, vy: 0, hx: 0, hy: 0 }));
  const by = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const edges = links.map(([a, b]) => [by[a], by[b]]);
  const pointer = { x: -999, y: -999 };
  let scale = 1, w = 0, h = 0, raf = 0, last = 0, t = 0, drag = null, active = null, group = null, born = false, css = {};

  const readColors = () => {
    const s = getComputedStyle(stage);
    css = Object.fromEntries(['languages', 'frontend', 'backend', 'ai', 'mobile', 'tools', 'hill1', 'hill2', 'hill3', 'stem', 'petal', 'core', 'mist'].map((k) => [k, s.getPropertyValue(`--${k}`).trim()]));
  };
  // Each group becomes a golden-angle spiral (like a sunflower head); a short relaxation then pushes
  // neighbouring orbs and labels apart. Runs on resize only, so the layout costs nothing per frame.
  const layout = () => {
    const phone = w < 640;
    scale = phone ? .78 : 1;
    stage.style.setProperty('--k', scale);
    const groups = [...new Set(nodes.map((n) => n.g))];
    const centre = {};
    if (phone) {
      let used = 0;
      groups.forEach((g) => { const c = nodes.filter((n) => n.g === g).length; centre[g] = [w / 2, 50 + ((used + c / 2) / nodes.length) * (h - 110)]; used += c; });
    } else groups.forEach((g) => { centre[g] = [groupAt[g][0] * w, groupAt[g][1] * h]; });
    const seen = {};
    nodes.forEach((n) => {
      const k = (seen[n.g] = (seen[n.g] ?? -1) + 1), r = (phone ? 36 : 56) * Math.sqrt(k + .6), a = k * 2.39996;
      n.ax = centre[n.g][0] + Math.cos(a) * r * (phone ? 1.9 : 1.5); n.ay = centre[n.g][1] + Math.sin(a) * r * .8;
      n.px = n.ax; n.py = n.ay;
    });
        for (let it = 0; it < 240; it++) {
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j], dx = (b.px - a.px) * .62, dy = b.py - a.py, d = Math.hypot(dx, dy) || .1;
          const min = (a.size + b.size) * .5 * scale + (phone ? 48 : 56);
          if (d >= min) continue;
          const push = (min - d) * .25;
          a.px -= (dx / d) * push / .62; b.px += (dx / d) * push / .62; a.py -= (dy / d) * push; b.py += (dy / d) * push;
        }
      }
      nodes.forEach((n) => {
        n.px += (n.ax - n.px) * .015; n.py += (n.ay - n.py) * .015;
        const padX = Math.max(44, n.id.length * (phone ? 3.4 : 3.8) + 16); // keep long labels inside the stage
        n.px = Math.min(w - padX, Math.max(padX, n.px)); n.py = Math.min(h - (n.size * scale * .5 + 38), Math.max(n.size * scale * .5 + 12, n.py));
      });
    }
    nodes.forEach((n) => { n.hx = n.px; n.hy = n.py; if (!born) { n.x = w / 2; n.y = h / 2; } });
  };
  const resize = () => {
    w = stage.clientWidth; h = stage.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    layout();
    readColors();
  };

  const step = (k) => {
    nodes.forEach((n) => {
      if (n === drag) return;
      if (still.matches) { n.x = n.hx; n.y = n.hy; return; }
      const held = n.id === active;
      const tx = n.hx + (held ? 0 : Math.sin(t * .6 + n.i * 1.7) * 7 * scale);
      const ty = n.hy + (held ? 0 : Math.cos(t * .5 + n.i * 2.3) * 9 * scale);
      n.vx += (tx - n.x) * .018 * k; n.vy += (ty - n.y) * .018 * k;
      const dx = n.x - pointer.x, dy = n.y - pointer.y, d = Math.hypot(dx, dy);
      if (d > n.size * scale && d < 130) { const f = (1 - d / 130) * .35 * k; n.vx += dx / d * f; n.vy += dy / d * f; }
    });
    if (still.matches) return;
    edges.forEach(([a, b]) => { // links behave like soft elastic, so dragging one node tugs its neighbours
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
      const f = (d - Math.hypot(b.hx - a.hx, b.hy - a.hy)) * .003 * k;
      a.vx += dx / d * f; a.vy += dy / d * f; b.vx -= dx / d * f; b.vy -= dy / d * f;
    });
    nodes.forEach((n) => {
      if (n === drag) return;
      const damp = Math.pow(.9, k);
      n.vx *= damp; n.vy *= damp; n.x += n.vx * k; n.y += n.vy * k;
    });
  };

  const dot = (x, y, r, color, alpha) => { ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };

  const scenery = () => {
    [[.54, 34, css.hill1], [.66, 26, css.hill2], [.79, 18, css.hill3]].forEach(([base, amp, color], l) => {
      ctx.globalAlpha = 1; ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0, h);
      for (let x = 0; x <= w + 12; x += 12) ctx.lineTo(x, h * base + Math.sin(x * .008 + l * 2) * amp + Math.sin(x * .023 + l * 5) * amp * .35);
      ctx.lineTo(w, h); ctx.fill();
      const mx = w / 2 + Math.sin(t * .08 + l * 2) * w * .3; // drifting mist
      const mist = ctx.createRadialGradient(mx, h * base, 0, mx, h * base, w * .45);
      mist.addColorStop(0, css.mist); mist.addColorStop(1, 'transparent');
      ctx.fillStyle = mist; ctx.fillRect(0, 0, w, h);
    });
    const count = Math.round(w / 48);
    for (let i = 0; i < count; i++) {
      const seed = (i * .618) % 1, x = (i + seed) * (w / count), tall = 24 + ((i * .377) % 1) * 62, r = 5 + seed * 7;
      const near = Math.max(0, 1 - Math.hypot(x - pointer.x, h - tall - pointer.y) / 110);
      const sway = still.matches ? 0 : Math.sin(t * 1.1 + i * .7) * 5 + Math.sin(t * .37 + x * .01) * 6 + near * (x < pointer.x ? -22 : 22);
      const fx = x + sway, fy = h - tall;
      ctx.globalAlpha = 1; ctx.strokeStyle = css.stem; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x, h); ctx.quadraticCurveTo(x, h - tall * .5, fx, fy); ctx.stroke();
      ctx.fillStyle = css.petal;
      for (let p = 0; p < 12; p++) {
        const a = p * Math.PI / 6 + sway * .02;
        ctx.beginPath(); ctx.ellipse(fx + Math.cos(a) * r, fy + Math.sin(a) * r * .65, r * .55, r * .2, a, 0, 7); ctx.fill();
      }
      dot(fx, fy, r * .55, css.core, 1);
    }
    if (!still.matches) for (let i = 0; i < 24; i++) { // pollen by day, fireflies by night
      const x = ((i * 137.5 + t * (6 + i % 5)) % w), y = h * ((i * .29) % .9) + Math.sin(t + i) * 14;
      dot(x, y, 1.4, css.petal, .35 + .3 * Math.sin(t * 2 + i));
    }
  };

  const lit = (n) => (active ? n.id === active || edges.some(([a, b]) => (a === n && b.id === active) || (b === n && a.id === active)) : !group || n.g === group);

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    scenery();
    edges.forEach(([a, b], i) => {
      const on = active ? a.id === active || b.id === active : !group || a.g === group || b.g === group;
      const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2 + 26 + (still.matches ? 0 : Math.sin(t + i) * 7);
      ctx.strokeStyle = css[a.g];
      ctx.globalAlpha = on ? (active || group ? .8 : a.g === b.g ? .4 : .13) : .06; // links between groups stay faint until a skill is picked
      ctx.lineWidth = on && active ? 2 : 1.2;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(cx, cy, b.x, b.y); ctx.stroke();
      if (!on || still.matches || (!active && !group && a.g !== b.g && i % 2)) return; // fewer pulses while idle
      const head = (t * (.13 + (i % 4) * .025) + i * .31) % 1;
      for (let s = 0; s < 6; s++) { // pulse with a fading tail
        const p = head - s * .018, q = 1 - p;
        if (p < 0) break;
        dot(q * q * a.x + 2 * q * p * cx + p * p * b.x, q * q * a.y + 2 * q * p * cy + p * p * b.y, 2.8 - s * .35, ctx.strokeStyle, 1 - s / 6);
      }
    });
    ctx.globalAlpha = 1;
    nodes.forEach((n) => {
      n.el.style.transform = `translate3d(${n.x}px, ${n.y}px, 0)`;
      n.el.classList.toggle('is-dim', !lit(n));
    });
  };

  const frame = (now) => {
    const dt = Math.min((now - last) / 1000 || .016, .05);
    last = now; if (!still.matches) t += dt;
    step(dt * 60); draw();
    raf = requestAnimationFrame(frame);
  };

  const local = (e) => { const r = stage.getBoundingClientRect(); pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; };
  let start = null, moved = false;
  const down = (e) => {
    local(e);
    const el = e.target.closest('.sk-node');
    if (!el) return;
    drag = by[el.dataset.id]; start = { ...pointer }; moved = false;
    el.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    local(e);
    if (!drag) return;
    moved ||= Math.hypot(pointer.x - start.x, pointer.y - start.y) > 5;
    drag.vx = (pointer.x - drag.x) * .5; drag.vy = (pointer.y - drag.y) * .5; // keeps momentum on release
    drag.x = Math.min(w - 30, Math.max(30, pointer.x)); drag.y = Math.min(h - 40, Math.max(30, pointer.y));
  };
  const up = () => { drag = null; };
  const leave = () => { if (!drag) pointer.x = pointer.y = -999; };
  const click = (e) => {
    const el = e.target.closest('.sk-node');
    if (moved && e.detail) return;
    const id = el?.dataset.id ?? null;
    onSelect(id === active ? null : id);
  };
  const events = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, pointerleave: leave, click };
  Object.entries(events).forEach(([name, fn]) => stage.addEventListener(name, fn));

  const sizer = new ResizeObserver(resize); sizer.observe(stage);
  const theme = new MutationObserver(readColors); theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const view = new IntersectionObserver(([entry]) => { // only animate while on screen
    cancelAnimationFrame(raf);
    if (!entry.isIntersecting) return;
    born = true; last = 0; raf = requestAnimationFrame(frame);
  }, { threshold: .15 });
  resize(); view.observe(stage);

  return {
    focus(id, g) { active = id; group = g; },
    destroy() {
      cancelAnimationFrame(raf); sizer.disconnect(); theme.disconnect(); view.disconnect();
      Object.entries(events).forEach(([name, fn]) => stage.removeEventListener(name, fn));
    },
  };
}
