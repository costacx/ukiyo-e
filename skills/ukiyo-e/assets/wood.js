// wood.js: colour blocks, wiped ink, carved lines, swells, foam, and the printer who rubs the paper. Units: a 720 x 1280 sheet.
const { sin, cos, PI, max, min, floor, hypot, abs } = Math; let g = null, sd = 7, turn = 0, made = null, night = null; const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }, next = () => { sd = 1 + (++turn * 7919) % 99991; };
export const use = (c) => { g = c; turn = 0; };
export const KEY = '#1d1b22', PAPER = '#efe0c2', PRUSSIAN = '#123f73', BLUE = '#4f97b3', PALE = '#9fc6c8', SLATE = '#6f7f8a', RED = '#c8402c', ROSE = '#e3a58c', PINE = '#3f6b52', STRAW = '#d9b066', FOAM = '#f6ecd6', EARTH = '#9a6b55', MINT = '#a9dccb';
export const NIGHT = { [PAPER]: '#6d8ba0', [ROSE]: '#365a83', [PALE]: '#4c7d94', [BLUE]: '#276089', [SLATE]: '#40526a', [PRUSSIAN]: '#0c2850', [STRAW]: '#b98f55', [EARTH]: '#6a4846', [PINE]: '#2b4b46', [FOAM]: '#e3e6dc' };

// ---- the blocks of the printer: which colours are already on the paper, and with which ink ----
const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), hex = (a) => '#' + a.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
/** The ink of a colour now. '' when its block has not been printed yet */
const I = (c) => { if (made && !made.includes(c)) return ''; if (!night || !night.map[c]) return c; const a = rgb(c), b = rgb(night.map[c]); return hex(a.map((v, i) => v + (b[i] - v) * night.k)); };
/** Inside fn only these colours have been printed. The rest is still paper */
export const printed = (colors, fn) => { const old = made; made = colors; fn(); made = old; };
/** Inside fn the inks change towards others. k: 0 to 1 */
export const tint = (map, k, fn) => { const old = night; night = k > 0 ? { map, k } : null; fn(); night = old; };

// ---- shapes: SVG paths ----
const P = (d) => typeof d === 'string' ? new Path2D(d) : d, svg = document.createElementNS('http://www.w3.org/2000/svg', 'path'); let memo = {}, many = 0;
/** n + 1 points along a path */
export function along(d, n) { const id = d + n; if (memo[id]) return memo[id]; if (++many > 5000) { memo = {}; many = 0; } svg.setAttribute('d', d); const L = svg.getTotalLength(), o = []; for (let i = 0; i <= n; i++) { const p = svg.getPointAtLength(L * i / n); o.push([p.x, p.y]); } o.len = L; return memo[id] = o; }
export const poly = (p, close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
export const rect = (x, y, w, h) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
export const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}Z`;
/** The frame, with its four corners cut */
export const FRAME = 'M62 34H658Q660 62 686 64V1216Q660 1218 658 1246H62Q60 1218 34 1216V64Q60 62 62 34Z';

// ---- printing ----
/** Flat colour */
export function block(d, c, a = 1) { const ink = I(c); if (!ink && c === KEY) return; g.save(); if (c !== KEY && c !== PAPER) g.translate(0.9, 1.1); g.globalAlpha = a; g.fillStyle = ink || PAPER; g.fill(P(d), 'evenodd'); g.restore(); }
/** Ink wiped with a cloth: all of it at (x, y), nothing at (X, Y) */
export function bokashi(d, c, x, y, X, Y, a = 1) { const ink = I(c); if (!ink || a <= 0 || (c === KEY && made && !made.includes(PRUSSIAN))) return; const q = g.createLinearGradient(x, y, X, Y), h = (k) => ink + Math.round(255 * k * a).toString(16).padStart(2, '0'); q.addColorStop(0, h(1)); q.addColorStop(0.35, h(0.72)); q.addColorStop(0.7, h(0.24)); q.addColorStop(1, h(0)); g.save(); g.fillStyle = q; g.fill(P(d), 'evenodd'); g.restore(); }
/** Round light: lanterns, moon */
export function glow(x, y, r, c, a = 0.8) { const ink = I(c); if (!ink || a <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, ink + Math.round(255 * a).toString(16).padStart(2, '0')); q.addColorStop(1, ink + '00'); g.save(); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); }
/** Carved line: pointed at its ends, fat in the middle, with small nicks. ends: 0 pointed, 1 even */
export function key(d, w = 3, { c = KEY, ends = 0.25, fat = 0.45, nick = 0.22 } = {}) { next(); const ink = I(c) || (c === KEY ? '' : PAPER); if (!ink) return; for (const s of d.split(/(?=M)/)) { const n = max(6, floor(along(s, 8).len / 5)), p = along(s, n), a = [], b = []; for (let i = 0; i <= n; i++) { const u = p[max(0, i - 1)], v = p[min(n, i + 1)], l = hypot(v[0] - u[0], v[1] - u[1]) || 1, k = i / n, e = k < fat ? k / fat : (1 - k) / (1 - fat), h = w / 2 * (ends + (1 - ends) * sin(e * PI / 2)) * (1 - nick / 2 + nick * R()), nx = -(v[1] - u[1]) / l, ny = (v[0] - u[0]) / l; a.push([p[i][0] + nx * h, p[i][1] + ny * h]); b.push([p[i][0] - nx * h, p[i][1] - ny * h]); } block(poly(a.concat(b.reverse())), c); } }
/** Even line, for outlines */
export const edge = (d, w = 3.4, o = {}) => key(d, w, { ends: 0.85, nick: 0.14, ...o });
/** Only what is inside the shape can be seen */
export function inside(d, fn) { g.save(); g.clip(P(d), 'evenodd'); fn(); g.restore(); }
/** Everything drawn inside fn goes around (x, y), turned (r) and sized */
export function at(x, y, fn, { r = 0, s = 1, sx = 1, sy = 1 } = {}) { g.save(); g.translate(x, y); g.rotate(r); g.scale(s * sx, s * sy); fn(); g.restore(); }
/** Water between two lines. bands: [[from, to, color], …], lines: [0.2, …], both from 0 (first line) to 1. move: makes it run */
export function flow(A, B, bands, lines = [], w = 2.6, move = 0) { const n = 60, a = along(A, n), b = along(B, n), m = (k) => a.map((p, i) => { const q = k + (k > 0 && k < 1 ? 0.022 * sin(i * 0.17 + k * 21 - move) : 0); return [p[0] + (b[i][0] - p[0]) * q, p[1] + (b[i][1] - p[1]) * q]; }); for (const [f, t, c] of bands) block(poly(m(f).concat(m(t).reverse())), c); for (const k of lines) key(poly(m(k), false), w, { ends: 0.1, fat: 0.3 }); }
/** Foam along a line: lumps with small claws on their upper side */
export function foam(d, size, { n = 14 } = {}) { next(); const p = along(d, n), L = [], H = [], c = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}Z`;
  p.forEach(([x, y], i) => { const e = sin(PI * (i + 0.6) / (n + 1.2)), big = size * (0.35 + 0.65 * e), m = 2 + floor(2.4 * e); for (let k = 0; k < m; k++) L.push([x + (R() - 0.5) * size * 0.7, y - k * big * 0.42 + (R() - 0.5) * size * 0.2, big * (0.34 + 0.2 * R())]); });
  for (const [x, y, r] of L) { const low = L.some((q) => abs(q[0] - x) < size * 0.28 && q[1] < y - size * 0.12); for (const a of [-2.5, -1.95, -1.4, -0.85]) { const A = a + (R() - 0.5) * 0.3, l = r * (0.42 + 0.3 * R()), bx = x + cos(A) * r * 0.86, by = y + sin(A) * r * 0.86, w = r * 0.24, tx = bx + cos(A) * l + r * 0.2, ty = by + sin(A) * l + r * 0.12; if (!low) H.push(`M${bx + sin(A) * w} ${by - cos(A) * w}Q${bx + cos(A) * l * 0.9 + sin(A) * w} ${by + sin(A) * l * 0.9 - cos(A) * w} ${tx} ${ty}Q${bx + cos(A) * l * 0.4 - sin(A) * w * 0.4} ${by + sin(A) * l * 0.4 + cos(A) * w * 0.4} ${bx - sin(A) * w} ${by + cos(A) * w}Z`); } }
  g.save(); g.strokeStyle = I(KEY) || 'transparent'; g.lineWidth = 4.6; g.lineJoin = 'round'; for (const h of H) g.stroke(new Path2D(h)); for (const [x, y, r] of L) g.stroke(new Path2D(c(x, y, r))); g.restore(); for (const h of H) block(h, FOAM); for (const [x, y, r] of L) block(c(x, y, r), FOAM);
  for (const [x, y, r] of L) { if (R() < 0.75) block(`M${x - r * 0.7} ${y + r * 0.1}Q${x - r * 0.1} ${y + r * 0.95} ${x + r * 0.75} ${y + r * 0.15}Q${x} ${y + r * 0.55} ${x - r * 0.7} ${y + r * 0.1}Z`, R() < 0.5 ? PALE : BLUE); if (R() < 0.55) key(`M${x - r * 0.55} ${y - r * 0.35}Q${x} ${y - r * 0.95} ${x + r * 0.5} ${y - r * 0.3}Q${x + r * 0.55} ${y + r * 0.1} ${x + r * 0.2} ${y + r * 0.05}`, 2); } }
/** Cloth or paper pattern of waves, inside a shape. size: radius of each one */
export function scales(d, a, b, size = 23) { const [x0, y0] = along(d, 8)[0]; inside(d, () => { for (let j = -12; j < 26; j++) for (let i = -9; i < 10; i++) { const x = x0 + i * size * 2 + (j & 1) * size, y = y0 + j * size * 1.12; for (const [k, c] of [[1, b], [0.74, a], [0.48, b], [0.22, a]]) block(`M${x - size * k} ${y}A${size * k} ${size * k} 0 0 1 ${x + size * k} ${y}Z`, c); } }); }

// ---- words ----
export function text(s, x, y, size, c = KEY, { space = 0, align = 'center' } = {}) { const ink = I(c); if (!ink) return; g.save(); g.font = `800 ${size}px Kaisei`; g.fillStyle = ink; g.textAlign = align; g.letterSpacing = space + 'px'; g.fillText(s, x + (align === 'center' ? space / 2 : 0), y); g.restore(); }
const plate = (x, y, w, h) => `M${x + 10} ${y}H${x + w - 10}Q${x + w - 8} ${y + 8} ${x + w} ${y + 10}V${y + h - 10}Q${x + w - 8} ${y + h - 8} ${x + w - 10} ${y + h}H${x + 10}Q${x + 8} ${y + h - 8} ${x} ${y + h - 10}V${y + 10}Q${x + 8} ${y + 8} ${x + 10} ${y}Z`;
/** Title plate, one letter above another. (x, y): the middle of its top */
export function cartouche(s, x, y, size, { paper = RED, ink = FOAM } = {}) { const w = size * 1.9, h = size * (1.12 * s.length + 0.75), d = plate(x - w / 2, y, w, h); block(d, paper); edge(d, 4); [...s].forEach((c, i) => text(c, x, y + size * (1.16 + 1.12 * i), size, ink)); }
/** The same, from left to right. (x, y): its middle */
export function label(s, x, y, size, { paper = RED, ink = FOAM, space = 0 } = {}) { g.save(); g.font = `800 ${size}px Kaisei`; g.letterSpacing = space + 'px'; const w = g.measureText(s).width - space + size * 1.2; g.restore(); const d = plate(x - w / 2, y - size * 0.8, w, size * 1.6); block(d, paper); edge(d, 4); text(s, x, y + size * 0.32, size, ink, { space }); }

// ---- the printer ----
let layer = null; const ZIG = 'M-60 60L780 150L-60 330L780 480L-60 660L780 820L-60 1000L780 1140L-60 1260';
/** Rubs the paper from the top to the bottom: where it has passed there is after() in place of before(). k: 0 to 1. Gives the place of the hand */
export function rub(k, before, after) { const n = turn; if (k < 1) before(); if (k >= 1) { turn = n; after(); return null; } const p = along(ZIG, 400), at = p[Math.round(400 * max(0, k))]; if (k <= 0) return at;
  const cv = g.canvas, G = g; layer ||= document.createElement('canvas'); if (layer.width !== cv.width || layer.height !== cv.height) { layer.width = cv.width; layer.height = cv.height; } const l = layer.getContext('2d'); l.setTransform(1, 0, 0, 1, 0, 0); l.globalCompositeOperation = 'source-over'; l.clearRect(0, 0, cv.width, cv.height); l.setTransform(G.getTransform()); g = l; turn = n; after(); l.globalCompositeOperation = 'destination-in'; l.lineWidth = 250; l.lineCap = l.lineJoin = 'round'; l.setLineDash([p.len * k, p.len * 2]); l.stroke(new Path2D(ZIG)); l.setLineDash([]); l.globalCompositeOperation = 'source-over'; g = G; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(layer, 0, 0); g.restore(); return at; }
/** The round pad of the printer */
export function baren(x, y, r = 92) { block(disc(x + 9, y + 14, r), KEY, 0.22); at(x, y, () => { block(disc(0, 0, r), STRAW); bokashi(disc(0, 0, r), EARTH, r * 0.7, r * 0.7, -r * 0.4, -r * 0.4, 0.8); inside(disc(0, 0, r), () => { for (let i = -7; i <= 7; i++) key(`M${i * 14 - 10} ${-r}Q${i * 14 + 10} 0 ${i * 14 - 10} ${r}`, 2); }); edge(disc(0, 0, r), 5); const h = `M${-r * 0.92} -13Q0 -40 ${r * 0.92} -13V13Q0 -8 ${-r * 0.92} 13Z`; block(h, EARTH); edge(h, 4); key(`M${-r * 0.8} 0Q0 -24 ${r * 0.8} 0`, 2.4); }, { r: 0.5 }); }

/** The marks of the wood and the paper. Drawn once, over everything */
export function grain(w, h, amount = 1) { const cv = document.createElement('canvas'), S = w / 720, c = cv.getContext('2d'); cv.width = w; cv.height = h; c.scale(S, S); sd = 77; for (let i = 0; i < 620; i++) { const y = R() * 1280, x = R() * 720 - 60, l = 60 + R() * 320; c.strokeStyle = `rgba(84,58,36,${(0.03 + R() * 0.06) * amount})`; c.lineWidth = 0.6 + R() * 1.3; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + l / 2, y + (R() - 0.5) * 9, x + l, y + (R() - 0.5) * 5); c.stroke(); } for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(247,234,206,${R() * 0.34 * amount})`; c.fillRect(R() * 720, R() * 1280, 1 + R() * 2, 0.7 + R()); } return cv; }
