// stage.js: the paper, the clock and the capture hook.
import { use, grain } from './wood.js';
// The sheet is 720 x 1280 units; the output can be any 9:16 size
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1 with a small overshoot */
export const pop = (t, start, dur = 0.45) => { const k = ramp(t, start, dur), u = k - 1; return k <= 0 ? 0 : 1 + 2.4 * u * u * u + 1.4 * u * u; };
export const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k;

/** 0, going up and down for ever: water, boats, branches. every: seconds of each swing */
export const sway = (t, every = 2, late = 0) => Math.sin((t / every + late) * Math.PI * 2);

/** draw(t) draws one pose. poses: pictures per second. wood: how much the grain is seen */
export async function run({ draw: sheet, dur = 8, poses = 12, sounds = [], wood = 1 }) {
  const f = new FontFace('Kaisei', "url('./kaisei-tokumin-latin-800-normal.woff2')"); document.fonts.add(await f.load());
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || '1080x1920').split('x').map(Number), S = w / 720, cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = w; cv.height = h; document.body.appendChild(cv); const marks = grain(w, h, wood);
  let t = 0, pose = -1, drawn = -2; const step = () => { const i = Math.floor(t * poses + 1e-4); if (i === pose) return 0; pose = i; return 1; };
  const draw = () => { if (drawn === pose) return; drawn = pose; use(g); g.setTransform(S, 0, 0, S, 0, 0); sheet(pose / poses); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(marks, 0, 0); };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw(); window.__stage = { dur, poses, sounds, restart, advance: (x) => { t += x; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
