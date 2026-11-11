// Drawing kit for the small "Watch it happen" pictures. Every scene is an everyday
// picture of its term (a waiter for API, save points for Git) drawn in the Harbor
// colors on a 320 × 195 canvas. Scenes are functions (stage 0–2, progress 0–1) → SVG.
export const W = 320, H = 195;
export const C = {
  ink: '#f0eee6', dim: '#9aa19b', faint: '#59625e', line: '#3b4541',
  panel: '#1b2220', panel2: '#252e2b', floor: '#141a18',
  amber: '#f4b860', amberDeep: '#c98a2e', sage: '#b2d1b7', teal: '#3fb2a2',
  rose: '#f08a98', violet: '#a895f0', sky: '#7fb8ea', paper: '#f3efe2', paperInk: '#2a302d'
};
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const n = (v) => Math.round(v * 10) / 10;

// Timing helpers.
export const clamp = (v) => Math.max(0, Math.min(1, v));
export const ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
export const mix = (a, b, p) => a + (b - a) * ease(p);
// 1 after stage `at`, eased progress during it, 0 before it.
export const on = (s, p, at) => s > at ? 1 : s === at ? ease(p) : 0;
// Progress of the slice [a, b] of a stage, for actions that follow each other.
export const seg = (p, a, b) => clamp((p - a) / (b - a));
// 0 → 1 → 0 across a slice: a tap, a bounce, a glow.
export const pulse = (p, a = 0, b = 1) => Math.sin(Math.PI * seg(p, a, b));

// Basic shapes.
export const g = (content, {x = 0, y = 0, scale = 1, rotate = 0, opacity = 1, ox = 0, oy = 0} = {}) =>
  `<g transform="translate(${n(x)} ${n(y)})${rotate ? ` rotate(${n(rotate)} ${ox} ${oy})` : ''}${scale !== 1 ? ` scale(${n(scale)})` : ''}"${opacity !== 1 ? ` opacity="${n(clamp(opacity))}"` : ''}>${content}</g>`;
export const fade = (opacity, content) => opacity <= 0 ? '' : `<g opacity="${n(clamp(opacity))}">${content}</g>`;
export const rect = (x, y, w, h, {fill = C.panel, stroke = C.line, r = 6, sw = 1.5, dash = ''} = {}) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const circle = (x, y, r, {fill = C.ink, stroke = 'none', sw = 1.5} = {}) =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(0, r))}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
export const ellipse = (x, y, rx, ry, {fill = C.ink, stroke = 'none', sw = 1.5} = {}) =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
export const line = (x1, y1, x2, y2, {stroke = C.ink, sw = 2, dash = ''} = {}) =>
  `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const path = (d, {stroke = C.ink, fill = 'none', sw = 2, dash = ''} = {}) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
// Short labels only. keep: text that must stay as written in every language.
export const label = (x, y, value, {size = 12, fill = C.ink, anchor = 'middle', weight = 600, keep = false} = {}) =>
  `<text x="${n(x)}" y="${n(y)}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"${keep ? ' data-no-translate' : ''}>${esc(value)}</text>`;

// Marks.
export const check = (x, y, size = 10, color = C.sage) => path(`M ${n(x - size * .5)} ${n(y)} l ${n(size * .35)} ${n(size * .38)} l ${n(size * .65)} ${n(-size * .8)}`, {stroke: color, sw: 3});
export const cross = (x, y, size = 9, color = C.rose) => path(`M ${n(x - size / 2)} ${n(y - size / 2)} l ${size} ${size} M ${n(x + size / 2)} ${n(y - size / 2)} l ${-size} ${size}`, {stroke: color, sw: 3});
export const question = (x, y, size = 16, color = C.amber) => label(x, y, '?', {size, fill: color, weight: 700, keep: true});
export function star(x, y, r = 8, fill = C.amber) {
  let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += `${i ? 'L' : 'M'} ${n(x + Math.cos(a) * rr)} ${n(y + Math.sin(a) * rr)} `; }
  return `<path d="${d}Z" fill="${fill}"/>`;
}
// A straight or gently curved arrow. bend lifts the middle (negative = upward).
export function arrow(x1, y1, x2, y2, {color = C.amber, sw = 2, bend = 0, dash = ''} = {}) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + bend, a = Math.atan2(y2 - my, x2 - mx), h = 6;
  return path(`M ${n(x1)} ${n(y1)} Q ${n(mx)} ${n(my)} ${n(x2)} ${n(y2)}`, {stroke: color, sw, dash}) +
    `<path d="M ${n(x2)} ${n(y2)} L ${n(x2 - h * Math.cos(a - .5))} ${n(y2 - h * Math.sin(a - .5))} L ${n(x2 - h * Math.cos(a + .5))} ${n(y2 - h * Math.sin(a + .5))} Z" fill="${color}"/>`;
}
// The ground line most scenes stand on.
export const ground = (y = 168, x1 = 14, x2 = 306) => line(x1, y, x2, y, {stroke: C.line, sw: 1.5});
// A soft highlight behind the thing that matters right now.
export const glow = (x, y, r, color = C.amber, strength = .22) => fade(strength, circle(x, y, r, {fill: color}));

// Speech bubble with its tail at the bottom (tail = x offset from the left edge; negative width side = none).
export function bubble(x, y, w, h, {fill = C.panel2, stroke = C.line, tail = 14, tailDown = true} = {}) {
  const ty = tailDown ? y + h : y, dy = tailDown ? 7 : -7;
  return rect(x, y, w, h, {fill, stroke, r: 9}) + (tail === null ? '' : `<path d="M ${n(x + tail)} ${n(ty - (tailDown ? 1 : -1))} l 4 ${dy} l 6 ${-dy} z" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>` + line(x + tail + .8, ty - (tailDown ? 1.2 : -1.2), x + tail + 9.2, ty - (tailDown ? 1.2 : -1.2), {stroke: fill, sw: 2.4}));
}
// Lines of "writing" for notes, pages and bubbles that need no real words.
export const scribble = (x, y, widths = [30, 22], {color = C.dim, gap = 7, sw = 2.5} = {}) => widths.map((w, i) => line(x, y + i * gap, x + w, y + i * gap, {stroke: color, sw})).join('');

// People: x, y is where the feet stand; at the default scale a person is about 66 tall and 27 wide. arm: 'up' waves, 'out' reaches toward +x (or -x with flip).
export function person(x, y, {color = C.sky, skin = '#e8c9a8', arm = '', flip = false, scale = 1.5} = {}) {
  const dir = flip ? -1 : 1;
  const armPath = arm === 'up' ? path(`M ${6 * dir} -22 l ${7 * dir} -11`, {stroke: color, sw: 4}) : arm === 'out' ? path(`M ${6 * dir} -22 l ${11 * dir} 2`, {stroke: color, sw: 4}) : '';
  return g(`<path d="M -9 0 v -20 q 0 -8 9 -8 q 9 0 9 8 v 20 z" fill="${color}"/>` + armPath + circle(0, -36, 7.5, {fill: skin}), {x, y, scale});
}
// The AI helper that appears across the course (about 76 tall and 36 wide at the default scale). mood: 'happy', 'sure', 'puzzled', 'sleep'.
export function robot(x, y, {mood = 'happy', color = C.amber, scale = 1.5, arm = '', flip = false} = {}) {
  const dir = flip ? -1 : 1, eye = (ex) => mood === 'sleep' ? line(ex - 2.5, -31, ex + 2.5, -31, {stroke: C.floor, sw: 2}) : circle(ex, -31, 2.4, {fill: C.floor});
  const mouth = mood === 'puzzled' ? path('M -4 -23 q 2 -3 4 0 q 2 3 4 0', {stroke: C.floor, sw: 1.8}) : mood === 'sure' ? path('M -5 -25 q 5 6 10 0', {stroke: C.floor, sw: 2}) : mood === 'sleep' ? line(-3, -24, 3, -24, {stroke: C.floor, sw: 1.8}) : path('M -4 -25 q 4 4 8 0', {stroke: C.floor, sw: 1.8});
  const armPath = arm === 'up' ? path(`M ${9 * dir} -12 l ${8 * dir} -12`, {stroke: color, sw: 4}) : arm === 'out' ? path(`M ${9 * dir} -12 l ${12 * dir} 0`, {stroke: color, sw: 4}) : '';
  return g(line(0, -41, 0, -47, {stroke: color, sw: 2}) + circle(0, -48.5, 2.6, {fill: color}) +
    `<rect x="-12" y="-41" width="24" height="22" rx="7" fill="${color}"/>` + eye(-5) + eye(5) + mouth +
    `<rect x="-9" y="-17" width="18" height="17" rx="5" fill="${color}" opacity=".82"/>` + armPath, {x, y, scale});
}
// A screen (phone, tablet or computer). Draw its content on top with your own shapes.
export const screen = (x, y, w, h, {on: lit = true, stand = false} = {}) =>
  rect(x, y, w, h, {fill: lit ? '#0f1716' : '#0a0d0c', stroke: lit ? C.dim : C.faint, r: 5, sw: 2}) + (stand ? line(x + w / 2, y + h, x + w / 2, y + h + 7, {stroke: C.dim, sw: 2}) + line(x + w / 2 - 10, y + h + 7, x + w / 2 + 10, y + h + 7, {stroke: C.dim, sw: 2}) : '');
// A sheet of paper or a card; draw scribbles or a picture on it yourself.
export const paper = (x, y, w, h, {fill = C.paper, lines = 0, r = 3} = {}) =>
  rect(x, y, w, h, {fill, stroke: 'none', r}) + (lines ? scribble(x + 5, y + 8, Array.from({length: lines}, (_, i) => (w - 10) * (i % 2 ? .65 : 1)), {color: '#b9b3a0', gap: 6.5, sw: 2}) : '');
export const book = (x, y, w, h, color = C.teal) => rect(x, y, w, h, {fill: color, stroke: 'none', r: 2}) + line(x + 3, y + 2, x + 3, y + h - 2, {stroke: 'rgba(0,0,0,.28)', sw: 1.5});
// A building brick with studs on top.
export function brick(x, y, w, h, color = C.amber, studs = 2) {
  const step = w / studs;
  return Array.from({length: studs}, (_, i) => rect(x + i * step + step / 2 - 4, y - 4, 8, 5, {fill: color, stroke: 'none', r: 1.5})).join('') + rect(x, y, w, h, {fill: color, stroke: 'rgba(0,0,0,.25)', r: 2.5, sw: 1});
}
// A box or crate; open tilts the lid back.
export const crate = (x, y, w, h, {color = C.amberDeep, open = 0} = {}) =>
  rect(x, y, w, h, {fill: color, stroke: 'rgba(0,0,0,.3)', r: 3, sw: 1}) + g(rect(0, -6, w + 4, 7, {fill: color, stroke: 'rgba(0,0,0,.3)', r: 2, sw: 1}), {x: x - 2, y, rotate: -70 * ease(open), ox: 0, oy: 0});
// A filing cabinet with `drawers` drawers; drawer `open` slides out by `amount` (0–1).
export function cabinet(x, y, w, h, {drawers = 3, open = -1, amount = 0} = {}) {
  const dh = (h - 6) / drawers;
  return rect(x, y, w, h, {fill: C.panel2, stroke: C.dim, r: 4}) + Array.from({length: drawers}, (_, i) => {
    const out = i === open ? 12 * ease(amount) : 0;
    return (out ? rect(x + 4, y + 4 + i * dh, w - 8, dh - 3, {fill: '#0f1413', stroke: 'none', r: 2}) : '') +
      rect(x + 4 - out * .25, y + 4 + i * dh + out, w - 8 + out * .5, dh - 3, {fill: i === open && amount > 0 ? '#34403c' : C.panel, stroke: C.dim, r: 2, sw: 1.2}) + line(x + w / 2 - 6, y + 4 + i * dh + out + dh / 2 - 1.5, x + w / 2 + 6, y + 4 + i * dh + out + dh / 2 - 1.5, {stroke: C.ink, sw: 2});
  }).join('');
}
// A round dial with a pointer; angle in degrees, 0 = up.
export const dial = (x, y, r, angle = 0, {color = C.amber, fill = C.panel2} = {}) =>
  circle(x, y, r, {fill, stroke: C.dim}) + line(x, y, x + Math.sin(angle * Math.PI / 180) * (r - 3), y - Math.cos(angle * Math.PI / 180) * (r - 3), {stroke: color, sw: 2.5}) + circle(x, y, 1.8, {fill: color});
// Rising steam or "sleeping" puffs, drifting with p.
export const steam = (x, y, p, color = C.dim) => [0, 1, 2].map((i) => { const t = (p * 1.6 + i / 3) % 1; return fade(.8 * (1 - t), path(`M ${n(x + i * 7 - 7)} ${n(y - t * 16)} q 4 -4 0 -8 q -4 -4 0 -8`, {stroke: color, sw: 1.8})); }).join('');
// Small twinkles around something that just worked.
export const sparkle = (x, y, p, color = C.amber) => [[-14, -8], [13, -12], [16, 6], [-12, 9]].map(([dx, dy], i) => fade(pulse((p * 1.4 + i * .22) % 1), star(x + dx, y + dy, 3.4, color))).join('');
