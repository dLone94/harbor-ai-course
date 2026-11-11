// Scenes: JavaScript, Node.js, Three.js, Next.js, TypeScript, Python, FastAPI, SDK, npm, Vercel, GitHub, Frontend, Backend.
import {C, g, fade, rect, circle, ellipse, line, path, label, check, cross, star, arrow, ground, glow, bubble, scribble, person, robot, screen, paper, brick, crate, steam, sparkle, mix, on, seg, pulse, ease} from './kit.js';

const SKIN = '#e8c9a8'; // the skin tone the kit gives its people
const DARK = '#0f1413'; // the inside of a box, a hatch or an oven
const f = (v) => Math.round(v * 1000) / 1000;

// A pointing hand in a sleeve; x, y is the fingertip. rotate 0 points down.
const hand = (x, y, rotate = 0) => g(rect(-8, -84, 24, 50, {fill: C.sky, stroke: 'none', r: 5}) + rect(-11, -42, 30, 24, {fill: SKIN, stroke: 'none', r: 9}) + rect(-5, -24, 10, 25, {fill: SKIN, stroke: 'none', r: 5}), {x, y, rotate});
// A pencil; x, y is its tip.
const pencil = (x, y) => g(rect(-3.5, -36, 7, 28, {fill: C.amber, stroke: 'none', r: 1.5}) + `<path d="M -3.5 -8 L 0 0 L 3.5 -8 z" fill="${C.paper}"/>`, {x, y, rotate: 28});
// A stove with a pot on it; x is its left edge, y the floor. 72 wide, the pot's rim is 83 above the floor.
const stove = (x, y, fire = false) => rect(x, y - 52, 72, 52, {fill: C.panel2, stroke: C.dim, r: 5}) + rect(x + 10, y - 30, 52, 22, {fill: DARK, stroke: C.line, r: 4}) +
  [0, 1, 2].map((i) => circle(x + 16 + i * 20, y - 41, 3, {fill: i === 1 && fire ? C.amber : C.dim})).join('') +
  rect(x + 16, y - 57, 40, 5, {fill: fire ? C.amber : C.faint, stroke: 'none', r: 2}) +
  rect(x + 14, y - 83, 44, 26, {fill: C.dim, stroke: 'none', r: 5}) + line(x + 8, y - 83, x + 64, y - 83, {stroke: C.ink, sw: 3});
// A plate of food; x, y is the middle of the plate.
const dish = (x, y, scale = 1) => g(ellipse(0, 0, 21, 4.5, {fill: C.ink}) + `<path d="M -14 -2 q 14 -24 28 0 z" fill="${C.amber}"/>`, {x, y, scale});
const wheel = (x, y, r = 14, color = C.dim) => circle(x, y, r, {fill: color}) + circle(x, y, r * .42, {fill: C.floor});
// A small computer on legs with a face; x is its middle, y the floor. 64 wide and 100 tall.
const computerPal = (x, y, happy = false) => [-12, 12].map((dx) => line(x + dx, y - 48, x + dx, y - 1, {stroke: C.dim, sw: 3}) + line(x + dx - 6, y - 1, x + dx + 6, y - 1, {stroke: C.dim, sw: 3})).join('') +
  screen(x - 32, y - 100, 64, 54) + circle(x - 11, y - 79, 4, {fill: C.sky}) + circle(x + 11, y - 79, 4, {fill: C.sky}) +
  path(happy ? `M ${x - 11} ${y - 67} q 11 11 22 0` : `M ${x - 7} ${y - 65} q 7 5 14 0`, {stroke: C.sky, sw: 2.5}) + line(x + 32, y - 66, x + 46, y - 72, {stroke: C.dim, sw: 3});
// A wall of bricks: staggered joints, one brick every `step`, inside a panel.
const brickWall = (x, y, w, h, step = 68) => rect(x, y, w, h, {fill: C.panel2, stroke: C.dim, r: 4, sw: 2}) +
  Array.from({length: Math.floor(h / 27)}, (_, i) => line(x + 2, y + 27 * (i + 1), x + w - 2, y + 27 * (i + 1), {stroke: C.line, sw: 1.5})).join('') +
  Array.from({length: Math.ceil(h / 27)}, (_, i) => [0, 1, 2].map((j) => { const jx = x + (i % 2 ? step / 2 : step) + j * step; return jx < x + w - 6 ? line(jx, y + 27 * i + 2, jx, Math.min(y + h, y + 27 * (i + 1)) - 2, {stroke: C.line, sw: 1.5}) : ''; }).join('')).join('');

export const scenes = {
  // A toy robot gets a recipe card with one rule: when the button is tapped, show a star.
  javascript(s, p) {
    const give = s === 0 ? seg(p, .3, .9) : 1, press = s === 1 ? ease(seg(p, .5, .7)) : s === 2 ? 1 : 0, show = s === 2 ? ease(seg(p, .1, .4)) : 0;
    const tipY = s === 0 ? -40 : s === 1 ? mix(-40, 124, seg(p, 0, .5)) + 8 * press : 132, dome = 28 - 8 * press, cardX = mix(20, 166, give), cardY = mix(14, 72, give);
    const rule = paper(0, 0, 56, 70, {r: 5}) + rect(17, 21, 22, 5, {fill: C.paperInk, stroke: 'none', r: 2}) + `<path d="M 20 21 q 0 -11 8 -11 q 8 0 8 11 z" fill="${C.rose}"/>` + arrow(28, 31, 28, 43, {color: C.paperInk}) + star(28, 56, 9, C.amberDeep);
    const key = line(9, -5, 15, -5, {stroke: C.dim, sw: 2}) + ellipse(18.5, -5, 3.5, s === 2 ? Math.max(.8, 3.5 * Math.abs(Math.cos(p * 12))) : 3.5, {fill: 'none', stroke: C.dim, sw: 2});
    const toy = g(robot(0, 0, {scale: 1, color: C.teal, arm: 'out', flip: true, mood: s === 2 ? 'sure' : 'happy'}) + key + (show ? path(`M 9 -12 l ${f(8 * show)} ${f(-12 * show)}`, {stroke: C.teal, sw: 4}) : ''), {x: 262, y: 172, scale: 1.8});
    return ground(172) +
      // the big button
      (press > .5 ? glow(70, 142, 40 + 5 * pulse(p * 2 % 1), C.rose, .2) : '') + `<path d="M 42 154 q 0 ${f(-dome)} 28 ${f(-dome)} q 28 0 28 ${f(dome)} z" fill="${C.rose}"/>` + rect(30, 154, 80, 18, {fill: C.dim, stroke: 'none', r: 4}) +
      // the recipe card travels to the robot
      (s === 0 ? glow(cardX + 34, cardY + 42, 52 * pulse(p, 0, .35), C.amber, .18) : '') +
      fade(s === 0 ? seg(p, 0, .15) : 1, g(rule, {x: cardX, y: cardY, scale: 1.2})) + toy + hand(70, tipY, -8) +
      fade(show, glow(288, 42, 28, C.amber, .2) + g(star(0, 0, 20), {x: 288, y: 42, scale: show * (1 + .3 * pulse(p, .1, .6))}));
  },

  // A recipe card can't cook on a counter; in the kitchen its steps run and dinner appears.
  nodejs(s, p) {
    const moved = on(s, p, 1), drop = s === 0 ? seg(p, 0, .4) : 1, lit = s === 2 ? (p < .1 ? 0 : p < .26 ? 1 : p < .42 ? 2 : 3) : 0, served = s === 2 ? seg(p, .48, .82) : 0;
    const recipe = paper(0, 0, 48, 62, {r: 4}) + [0, 1, 2].map((i) => { const color = i < lit ? C.amberDeep : C.dim; return circle(10, 15 + i * 16, 3.5, {fill: color}) + line(19, 15 + i * 16, 40 - (i % 2) * 8, 15 + i * 16, {stroke: color, sw: 3}); }).join('');
    return ground(172) +
      // the kitchen: dark until the recipe moves in
      fade(.2 + .8 * moved, rect(148, 16, 160, 156, {fill: C.panel, stroke: C.dim, r: 8}) + path('M 240 16 v 14 l -12 12 h 52 l -12 -12 v -14', {stroke: C.dim, fill: C.panel2, sw: 1.5}) + stove(218, 172, s === 2 && p > .08)) +
      (s === 2 ? fade(seg(p, .08, .25), steam(254, 84, p, C.ink)) : '') +
      // the counter with an empty plate
      rect(16, 128, 122, 6, {fill: C.dim, stroke: 'none', r: 2}) + line(30, 134, 30, 172, {stroke: C.dim, sw: 3}) + line(124, 134, 124, 172, {stroke: C.dim, sw: 3}) + ellipse(104, 124.5, 21, 4.5, {fill: C.ink}) +
      (s === 0 ? glow(60, 98, 40 * pulse(p, .4, 1), C.amber, .14) : '') +
      fade(drop, g(recipe, {x: mix(36, 160, moved), y: mix(67, 36, moved) - (1 - ease(drop)) * 30, rotate: -6 * (1 - moved)})) +
      // dinner comes out of the pot and lands on the plate
      fade(seg(served, 0, .15), dish(mix(254, 104, served), mix(88, 124.5, served) - Math.sin(Math.PI * served) * 44, 1.25)) +
      (served === 1 ? steam(104, 92, p, C.amber) + sparkle(104, 104, seg(p, .82, 1)) : '');
  },

  // A toy block on a little round stage: put it down, light it, turn it to see another side.
  threejs(s, p) {
    const placed = s === 0 ? seg(p, .1, .6) : 1, lit = on(s, p, 1), turn = on(s, p, 2);
    const yaw = (-25 - 90 * turn) * Math.PI / 180, cosY = Math.cos(yaw), sinY = Math.sin(yaw), k = 30, cosT = .91, sinT = .41, cx = 184, cy = 128;
    const view = ([x, y, z]) => [x * cosY + z * sinY, y, -x * sinY + z * cosY];
    const flat = ([x, y, z]) => [x * k, (-y * cosT + z * sinT) * k];
    const drop = (1 - ease(placed)) * -100;
    const leaned = (u, v, c, content) => `<g transform="matrix(${f(u[0] / k)} ${f(u[1] / k)} ${f(v[0] / k)} ${f(v[1] / k)} ${f(cx + c[0])} ${f(cy + c[1] + drop)})">${content}</g>`;
    const face = (color, picture, shade) => rect(-k, -k, 2 * k, 2 * k, {fill: color, stroke: 'none', r: 3}) + picture + rect(-k, -k, 2 * k, 2 * k, {fill: `rgba(0,0,0,${f(shade)})`, stroke: 'none', r: 3});
    // One side of the block: drawn flat, leaned into place, darker when it faces away from the lamp.
    const side = ([nx, nz], color, picture) => {
      const nv = view([nx, 0, nz]);
      if (nv[2] <= .02) return '';
      const bright = Math.max(0, nv[0] * -.57 + nv[2] * .43);
      return leaned(flat(view([nz, 0, -nx])), [0, cosT * k], flat(view([nx, 1, nz])), face(color, picture, .28 + (Math.max(0, .62 - .9 * bright) - .28) * lit));
    };
    const smile = circle(-11, -7, 4.5, {fill: C.floor}) + circle(11, -7, 4.5, {fill: C.floor}) + path('M -11 8 q 11 10 22 0', {stroke: C.floor, sw: 3.5});
    const block = side([0, 1], C.teal, smile) + side([1, 0], C.rose, star(0, 0, 17, C.ink)) + side([0, -1], C.violet, circle(0, 0, 13, {fill: C.ink})) + side([-1, 0], C.sky, '') +
      leaned(flat(view([1, 0, 0])), flat(view([0, 0, 1])), flat([0, 2, 0]), face(C.sage, '', .22 * (1 - lit)));
    const marks = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const [x, y] = flat(view([2.35 * Math.cos(i * Math.PI / 4), 0, 2.35 * Math.sin(i * Math.PI / 4)])); return circle(cx + x, cy + y, 2.4, {fill: i ? C.faint : C.amber}); }).join('');
    const topY = cy - 2 * k * cosT + drop - (s === 0 ? ease(seg(p, .6, .9)) * 50 : 0);
    return fade(.13 * lit, `<path d="M 74 28 L 276 96 L 250 170 L 108 170 L 56 46 z" fill="${C.amber}"/>`) +
      // the lamp
      rect(14, 168, 40, 6, {fill: C.dim, stroke: 'none', r: 3}) + line(34, 168, 34, 62, {stroke: C.dim, sw: 3}) + line(34, 62, 58, 36, {stroke: C.dim, sw: 3}) +
      g(`<path d="M -9 -10 h 18 l 9 19 h -36 z" fill="${lit > .3 ? C.amber : C.dim}"/>` + circle(0, 10, 6.5, {fill: lit > .3 ? C.paper : C.faint}), {x: 64, y: 34, rotate: -52}) +
      // the round stage
      ellipse(cx, cy + 9, 86, 35, {fill: C.line}) + rect(cx - 86, cy, 172, 9, {fill: C.line, stroke: 'none', r: 0}) + ellipse(cx, cy, 86, 35, {fill: C.panel2, stroke: C.dim}) + marks +
      fade(lit, ellipse(cx + 46, cy + 5, 36, 13, {fill: 'rgba(0,0,0,.5)'})) + block +
      (s === 0 ? fade(1 - seg(p, .7, .9), g(rect(-9, -70, 18, 50, {fill: C.sky, stroke: 'none', r: 4}) + rect(-18, -26, 36, 20, {fill: SKIN, stroke: 'none', r: 9}), {x: cx, y: topY})) : '') +
      (s === 2 ? fade(seg(p, 0, .2), arrow(cx + 52, 181, cx - 52, 181, {bend: 9})) : '');
  },

  // A house kit: a box of bricks and a plan; each room holds one page; doors join the rooms.
  nextjs(s, p) {
    const open = on(s, p, 0), planGone = s === 1 ? seg(p, 0, .3) : s === 2 ? 1 : 0, joined = s === 2 ? seg(p, 0, .3) : 0, walk = s === 2 ? seg(p, .3, .95) : 0;
    const rooms = [[124, C.teal], [182, C.rose], [240, C.violet]];
    const drawing = (color) => rooms.map(([x]) => rect(x, 92, 58, 78, {fill: 'none', stroke: color, r: 2, sw: 2, dash: '5 4'})).join('') + path('M 116 84 L 211 46 L 306 84', {stroke: color, sw: 2, dash: '5 4'});
    const built = rooms.map(([x, color], i) => {
      const t = s === 1 ? seg(p, .22 + i * .2, .5 + i * .2) : s === 2 ? 1 : 0;
      return fade(seg(t, .75, 1), (s === 1 ? glow(x + 29, 115, 22 * pulse(t, .75, 1), C.amber, .3) : '') + rect(x, 92, 58, 78, {fill: C.panel, stroke: color, r: 2, sw: 4}) + brick(x - 2, 85, 62, 8, color, 4) + paper(x + 18, 102, 22, 27, {lines: 3})) +
        (t > 0 && t < 1 ? brick(mix(44, x + 16, t), mix(104, 90, t) - Math.sin(Math.PI * t) * 44, 26, 12, color, 2) : '');
    }).join('');
    return (s >= 1 ? drawing(C.faint) : '') +
      fade(s === 0 ? seg(p, .35, .7) : 1 - planGone, paper(108, 34, 204, 144, {r: 6}) + drawing(C.paperInk)) +
      fade(s === 1 ? seg(p, .85, 1) : s === 2 ? 1 : 0, path('M 114 84 L 211 44 L 308 84 z', {stroke: C.dim, fill: C.panel2, sw: 2})) + built +
      // the kit box with its bricks
      g(brick(34, 110, 26, 14, C.teal, 2) + brick(62, 106, 26, 18, C.rose, 2) + brick(46, 96, 26, 12, C.violet, 2), {y: (1 - open) * 22}) + crate(18, 122, 78, 48, {open}) +
      // doors between the rooms, and someone walking through
      fade(joined, [182, 240].map((x) => rect(x - 9, 126, 18, 44, {fill: C.floor, stroke: C.amber, r: 3, sw: 2})).join('') +
        person(mix(148, 214, walk), 170 - (walk > 0 && walk < 1 ? Math.abs(Math.sin(p * 26)) * 1.5 : 0), {scale: .8}));
  },

  // A helper with a magnifying glass spots a word in the box for a number, and it gets fixed.
  typescript(s, p) {
    const wrote = s === 0 ? seg(p, .15, .8) : 1, came = s === 1 ? seg(p, 0, .45) : s === 2 ? 1 : 0, spotted = s === 1 ? seg(p, .5, .7) : s === 2 ? 1 : 0;
    const erased = s === 2 ? seg(p, .05, .25) : 0, fixed = s === 2 ? seg(p, .3, .5) : 0, good = s === 2 && p > .6;
    const helperX = mix(430, 284, came), tone = good ? C.sage : spotted > .5 ? C.rose : C.dim;
    // The pencil rests in the writer's hand, writes the word, and comes back to write the number.
    const reach = s === 0 ? seg(p, 0, .15) - seg(p, .85, 1) : s === 2 ? seg(p, .05, .28) - seg(p, .5, .7) : 0;
    const pen = pencil(mix(66, s === 2 ? 156 : 110 + 82 * ease(wrote), reach), mix(152, 110, reach));
    return ground(172) + person(36, 172, {arm: 'out'}) +
      // the form with its box for age
      rect(72, 28, 158, 120, {fill: C.panel, stroke: C.dim, r: 10, sw: 2}) + label(88, 60, 'Age', {size: 15, anchor: 'start', fill: C.dim}) +
      rect(86, 72, 130, 48, {fill: DARK, stroke: tone, r: 8, sw: 2.5}) + fade(.16 * spotted * (good ? 0 : 1), rect(86, 72, 130, 48, {fill: C.rose, stroke: 'none', r: 8})) +
      fade(1 - erased, label(150, 103, 'banana', {size: 19}) + rect(110 + 82 * ease(wrote), 78, 82 * (1 - ease(wrote)) + 1, 36, {fill: DARK, stroke: 'none', r: 0})) +
      fade(fixed, label(150, 105, '7', {size: 24, keep: true})) + pen +
      // the helper and the magnifying glass
      person(helperX, 172, {color: C.violet, arm: 'out', flip: true}) + line(helperX - 27, 141, helperX - 51, 112, {stroke: C.ink, sw: 4}) +
      (spotted > 0 && !good ? glow(helperX - 62, 98, 26 * pulse(spotted), C.rose, .3) : '') +
      circle(helperX - 62, 98, 19, {fill: C.panel2, stroke: C.ink, sw: 3.5}) +
      fade(good ? 0 : spotted, cross(helperX - 62, 98, 14)) + (good ? g(check(0, 0, 18), {x: helperX - 63, y: 99}) : '');
  },

  // Three simple lines on a note; the computer reads them one by one and sorts the blocks.
  python(s, p) {
    const wrote = s === 0 ? seg(p, .1, .8) : 1, sent = s === 1 ? seg(p, 0, .35) : s === 2 ? 1 : 0, read = s === 1 ? seg(p, .45, 1) : s === 2 ? 1 : 0;
    const widths = [46, 30, 52], row = ease(seg(read, .25, .45)) + ease(seg(read, .65, .85));
    const heights = [42, 18, 66, 30, 54], rank = [2, 0, 4, 1, 3], colors = [C.rose, C.teal, C.violet, C.sky, C.sage];
    const bars = heights.map((h, i) => { const t = s === 2 ? seg(p, .08 + i * .06, .5 + i * .06) : 0; return rect(206 + 18 * mix(i, rank[i], t), 134 - h - Math.sin(Math.PI * t) * (i % 2 ? 8 : -6), 14, h, {fill: colors[i], stroke: 'none', r: 3}); }).join('');
    const written = seg(wrote, 0, .3) * 46 + seg(wrote, .35, .6) * 30 + seg(wrote, .65, 1) * 52, line3 = wrote < .33 ? 0 : wrote < .62 ? 1 : 2;
    const note = paper(0, 0, 62, 72, {r: 4}) + widths.map((w, i) => { const part = i === 0 ? seg(wrote, 0, .3) : i === 1 ? seg(wrote, .35, .6) : seg(wrote, .65, 1); return part ? line(8, 16 + i * 20, 8 + w * part, 16 + i * 20, {stroke: C.paperInk, sw: 4}) : ''; }).join('');
    return ground(172) + person(32, 172, {arm: 'out'}) +
      // the computer on its desk
      rect(112, 155, 200, 5, {fill: C.dim, stroke: 'none', r: 2}) + line(126, 160, 126, 172, {stroke: C.dim, sw: 3}) + line(298, 160, 298, 172, {stroke: C.dim, sw: 3}) +
      screen(120, 24, 186, 124, {stand: true}) + line(197, 34, 197, 138, {stroke: C.line, sw: 1.5}) + bars +
      // the lines on the screen, with the one being read lit up
      fade(seg(sent, .6, 1), (read > 0 ? rect(128, 49 + 24 * row, 64, 22, {fill: C.amberDeep, stroke: 'none', r: 5}) : '') +
        widths.map((w, i) => line(134, 60 + i * 24, 134 + w, 60 + i * 24, {stroke: read > 0 && Math.round(row) === i ? C.floor : C.ink, sw: 4})).join('')) +
      // the note travels from the writer into the computer
      fade(1 - seg(sent, .55, .95), g(note, {x: mix(54, 128, sent), y: mix(64, 40, sent)})) +
      (s === 0 && wrote < 1 ? pencil(54 + 8 + written - (line3 === 0 ? 0 : line3 === 1 ? 46 : 76), 64 + 16 + line3 * 20) : '') +
      (s === 2 && p > .75 ? g(check(0, 0, 16), {x: 286, y: 46}) + sparkle(250, 60, seg(p, .75, 1)) : '');
  },

  // A front desk: a little computer hands in a note, the clerk checks it and hands back an answer.
  fastapi(s, p) {
    const slide = s === 0 ? seg(p, .15, .9) : 1, lift = s === 1 ? seg(p, 0, .35) : s === 2 ? 1 : 0, ticks = s === 1 ? (p < .45 ? 0 : p < .6 ? 1 : p < .75 ? 2 : 3) : s === 2 ? 3 : 0;
    const ok = s === 1 ? seg(p, .8, .95) : s === 2 ? 1 : 0, back = s === 2 ? seg(p, .15, .75) : 0;
    const note = paper(0, 0, 44, 54, {r: 4}) + [0, 1, 2].map((i) => rect(6, 7 + i * 15, 10, 10, {fill: 'none', stroke: C.paperInk, r: 2, sw: 1.5}) + line(22, 12 + i * 15, 38 - (i % 2) * 6, 12 + i * 15, {stroke: C.dim, sw: 3}) + (i < ticks ? check(11, 12 + i * 15, 9, C.teal) : '')).join('');
    return ground(172) + computerPal(50, 172, back === 1) +
      // the clerk behind the desk
      person(262, 134, {color: C.violet, arm: s === 1 ? 'up' : s === 2 ? 'out' : '', flip: true}) +
      rect(116, 118, 192, 54, {fill: C.panel2, stroke: C.dim, r: 6}) + rect(108, 112, 206, 8, {fill: C.dim, stroke: 'none', r: 3}) +
      `<path d="M 286 112 q 0 -11 10 -11 q 10 0 10 11 z" fill="${C.amberDeep}"/>` + circle(296, 99, 2.5, {fill: C.amberDeep}) +
      // the note crosses the desk and is held up to be checked
      (s === 1 ? glow(200, 50, 44 * pulse(p, .35, 1), C.amber, .14) : '') +
      g(note, {x: s === 0 ? mix(94, 188, slide) : mix(188, 178, lift), y: mix(74, 20, lift), scale: mix(.7, 1, lift)}) +
      fade(ok, g(check(0, 0, 20), {x: 242, y: 46})) +
      // the answer comes back
      fade(seg(back, 0, .12), g(paper(0, 0, 32, 36, {fill: C.amber, r: 4}) + star(16, 18, 10, C.floor), {x: mix(204, 96, back), y: 76 - Math.sin(Math.PI * back) * 8})) +
      (back === 1 ? sparkle(112, 70, seg(p, .75, 1)) : '');
  },

  // A kit arrives in a box; inside are parts and a picture booklet; the parts snap into a cart.
  sdk(s, p) {
    const boxX = s === 0 ? mix(-110, 72, seg(p, 0, .7)) : s === 1 ? mix(72, 22, seg(p, 0, .25)) : 22, lid = s === 1 ? seg(p, 0, .3) : s === 2 ? 1 : 0, out = s === 1 ? seg(p, .25, .95) : s === 2 ? 1 : 0, snap = s === 2 ? seg(p, .1, .6) : 0;
    // Each part flies out of the box to where it lies (x, y, turn), then moves to its place in the cart.
    const part = (i, shape, [lx, ly, turn], [fx, fy]) => { const t = seg(out, i * .1, i * .1 + .55); return t ? g(shape, {x: mix(mix(64, lx, t), fx, snap), y: mix(mix(112, ly, t) - Math.sin(Math.PI * t) * 34, fy, snap), rotate: turn * ease(t) * (1 - ease(snap))}) : ''; };
    const booklet = paper(0, 0, 44, 58, {r: 4}) + circle(13, 13, 5, {fill: C.dim}) + circle(31, 13, 5, {fill: C.dim}) + rect(8, 21, 28, 6, {fill: C.teal, stroke: 'none', r: 2}) + arrow(22, 31, 22, 39, {color: C.paperInk, sw: 1.8}) +
      rect(8, 42, 28, 7, {fill: C.teal, stroke: 'none', r: 2}) + circle(14, 51, 4, {fill: C.paperInk}) + circle(30, 51, 4, {fill: C.paperInk});
    return ground(168) + person(292, 168, {arm: s === 0 ? 'up' : 'out', flip: true}) +
      crate(boxX, 100, 96, 68, {open: lid}) + rect(boxX + 42, 100, 12, 68, {fill: 'rgba(0,0,0,.22)', stroke: 'none', r: 0}) + rect(boxX + 30, 124, 36, 22, {fill: C.paper, stroke: 'none', r: 3}) + star(boxX + 48, 135, 8, C.amberDeep) +
      (s === 2 ? glow(174, 130, 56 * pulse(p, .5, 1), C.amber, .16) : '') +
      part(4, booklet, [230, 84, 0], [230, 84]) +
      part(1, brick(0, 0, 34, 22, C.rose, 2), [184, 46, 12], [144, 102]) + part(0, brick(0, 0, 76, 20, C.teal, 4), [138, 96, -8], [136, 124]) +
      part(2, wheel(0, 0), [150, 150, 0], [156, 154]) + part(3, wheel(0, 0), [206, 142, 0], [194, 154]) +
      (s === 2 && p > .6 ? sparkle(140, 96, seg(p, .6, 1)) + sparkle(212, 112, seg(p, .6, 1) * .8 + .2) : '');
  },

  // A cart is missing a wheel; you ask, the big cupboard opens and hands one over.
  npm(s, p) {
    const open = s === 1 ? seg(p, .15, .45) : s === 2 ? 1 : 0, fetched = s === 1 ? seg(p, .5, 1) : s === 2 ? 1 : 0, fit = s === 2 ? seg(p, .05, .55) : 0, level = s === 2 ? ease(seg(p, .5, .7)) : 0;
    const wx = s < 2 ? mix(278, 186, fetched) : mix(186, 94, fit), wy = s < 2 ? mix(96, 136, fetched) - Math.sin(Math.PI * fetched) * 14 : mix(136, 154, fit) - Math.sin(Math.PI * fit) * 40;
    const door = mix(52, 8, open);
    return ground(168) +
      // the cart, tipping over where its wheel is missing
      g(brick(-16, -32, 88, 22, C.teal, 4) + brick(-8, -56, 36, 24, C.rose, 2) + wheel(0, 0), {x: 38, y: 154, rotate: 9 * (1 - level)}) +
      fade(1 - level, (s === 0 ? glow(94, 154, 18 + 7 * pulse(p * 2 % 1), C.amber, .2) : '') + path('M 80 154 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0', {stroke: C.amber, sw: 2, dash: '4 4'})) +
      person(152, 168, {arm: s === 0 ? '' : 'out', flip: s === 2}) +
      fade(s === 1 ? seg(p, 0, .15) : s === 2 ? 1 - seg(p, 0, .2) : 0, bubble(124, 28, 58, 44, {tail: 22}) + wheel(153, 50, 12, C.amber)) +
      // the cupboard full of pieces
      rect(204, 20, 104, 148, {fill: DARK, stroke: C.dim, r: 5, sw: 2}) + line(206, 66, 306, 66, {stroke: C.dim, sw: 2}) + line(206, 112, 306, 112, {stroke: C.dim, sw: 2}) +
      wheel(232, 51, 12) + brick(252, 48, 40, 16, C.sky, 3) + brick(218, 94, 38, 16, C.violet, 3) + brick(218, 146, 30, 20, C.rose, 2) + wheel(276, 153, 12) +
      rect(204, 20, door, 148, {fill: C.panel2, stroke: C.dim, r: 4, sw: 2}) + rect(308 - door, 20, door, 148, {fill: C.panel2, stroke: C.dim, r: 4, sw: 2}) +
      fade(1 - open, circle(249, 96, 3, {fill: C.ink}) + circle(263, 96, 3, {fill: C.ink})) +
      // the fetched wheel
      (open > .3 ? wheel(wx, wy, 14, C.amber) : '') +
      (s === 2 && p > .7 ? g(check(0, 0, 18), {x: 62, y: 70}) + sparkle(94, 150, seg(p, .7, 1)) : '');
  },

  // Your page lies on your desk; it is hung on the big wall and people come to look.
  vercel(s, p) {
    const hung = s === 1 ? seg(p, .1, .8) : s === 2 ? 1 : 0;
    const page = paper(0, 0, 40, 50, {r: 3}) + rect(4, 4, 32, 6, {fill: C.teal, stroke: 'none', r: 2}) + circle(13, 22, 6, {fill: C.amber}) + line(24, 19, 35, 19, {stroke: C.dim, sw: 2.2}) + line(24, 25, 32, 25, {stroke: C.dim, sw: 2.2}) +
      rect(4, 33, 32, 4, {fill: C.dim, stroke: 'none', r: 2}) + rect(4, 41, 15, 5, {fill: C.rose, stroke: 'none', r: 2});
    const visitors = [[162, C.rose, ''], [218, C.sage, 'up'], [274, C.violet, '']].map(([x, color, arm], i) => { const t = s === 2 ? seg(p, i * .14, .5 + i * .14) : 0; return t ? person(mix(350 + i * 20, x, t), 172 - (t < 1 ? Math.abs(Math.sin(p * 26 + i)) * 1.5 : 0), {color, arm: t === 1 ? arm : '', flip: true, scale: 1.3}) : ''; }).join('');
    return rect(128, 4, 186, 168, {fill: C.panel, stroke: C.line, r: 4}) + ground(172) +
      paper(140, 26, 30, 38, {fill: C.line, lines: 3}) + paper(268, 40, 32, 40, {fill: C.line, lines: 3}) +
      fade(1 - hung, rect(182, 12, 72, 90, {fill: 'none', stroke: C.faint, r: 4, dash: '5 5'})) +
      // the desk and its owner
      person(30, 172, {arm: s === 0 ? 'out' : 'up'}) + rect(50, 134, 68, 6, {fill: C.dim, stroke: 'none', r: 2}) + line(60, 140, 60, 172, {stroke: C.dim, sw: 3}) + line(108, 140, 108, 172, {stroke: C.dim, sw: 3}) +
      (s === 0 ? glow(84, 100, 34 + 8 * pulse(p * 2 % 1), C.amber, .14) : hung === 1 ? glow(218, 57, 62 + 6 * pulse(p * 2 % 1), C.amber, .13) : '') +
      g(page, {x: mix(58, 182, hung), y: mix(69, 12, hung) - Math.sin(Math.PI * hung) * 10, scale: mix(1.3, 1.8, hung)}) +
      fade(seg(hung, .9, 1), circle(218, 16, 4, {fill: C.rose})) + visitors +
      (s === 2 && p > .8 ? sparkle(168, 40, seg(p, .8, 1)) + sparkle(270, 50, seg(p, .8, 1) * .7 + .3) : '');
  },

  // A project box goes on a shared shelf; a friend sticks a note on it; friends agree and it joins the box.
  github(s, p) {
    const shelved = s === 0 ? seg(p, .15, .85) : 1, came = s === 1 ? seg(p, 0, .45) : s === 2 ? 1 : 0, stuck = s === 1 ? seg(p, .5, .9) : s === 2 ? 1 : 0;
    const agreed = s === 2 ? seg(p, .08, .35) : 0, merged = s === 2 ? seg(p, .45, .8) : 0;
    const boxX = mix(60, 150, shelved), boxY = mix(92, 36, shelved) - Math.sin(Math.PI * shelved) * 20, friendX = mix(350, 284, came), bob = came > 0 && came < 1 ? Math.abs(Math.sin(p * 26)) * 1.5 : 0;
    const noteX = mix(mix(friendX - 44, 198, stuck), 169, merged), noteY = mix(mix(104, 50, stuck), 53, merged);
    const old = (x, y, w, h) => rect(x, y, w, h, {fill: C.panel2, stroke: C.faint, r: 3});
    return ground(172) +
      // the shelf, with older boxes below
      line(116, 88, 116, 172, {stroke: C.dim, sw: 3}) + line(246, 88, 246, 172, {stroke: C.dim, sw: 3}) + rect(108, 86, 146, 6, {fill: C.dim, stroke: 'none', r: 2}) + rect(116, 128, 130, 4, {fill: C.faint, stroke: 'none', r: 2}) +
      old(126, 104, 34, 24) + old(170, 108, 28, 20) + old(206, 102, 30, 26) + old(130, 148, 42, 24) + old(184, 152, 30, 20) +
      // friends and the owner
      (came ? person(mix(-30, 84, came), 172 - bob, {color: C.rose, arm: agreed > .5 ? 'up' : ''}) : '') + person(34, 172, {arm: s === 0 ? 'out' : ''}) +
      (came ? person(friendX, 172 - bob, {color: C.violet, arm: stuck === 1 ? 'up' : 'out', flip: true}) : '') +
      // the project box
      (s === 0 ? glow(boxX + 30, boxY + 24, 44 * pulse(p, .7, 1), C.amber, .16) : '') +
      rect(boxX, boxY, 60, 50, {fill: C.teal, stroke: 'rgba(0,0,0,.3)', r: 4, sw: 1}) + rect(boxX, boxY, 60, 11, {fill: 'rgba(0,0,0,.2)', stroke: 'none', r: 4}) +
      // the suggested change
      (came > .1 ? (merged > 0 ? glow(noteX + 11, noteY + 11, 26 * pulse(merged), C.amber, .3) : '') + rect(noteX, noteY, 22, 22, {fill: C.amber, stroke: 'none', r: 2}) + scribble(noteX + 5, noteY + 8, [12, 8], {color: C.floor, gap: 6, sw: 2}) : '') +
      fade(agreed, g(check(0, 0, 18), {x: 84, y: 88}) + g(check(0, 0, 18), {x: 284, y: 88})) +
      (merged === 1 ? sparkle(180, 24, seg(p, .8, 1)) : '');
  },

  // A big tablet: what you see and tap is the frontend; the work happens behind a wall.
  frontend(s, p) {
    const slide = s === 2 ? seg(p, 0, .4) : 0, x = mix(85, 16, slide), tapped = s === 1 ? p > .38 : s === 2, typed = s === 1 ? seg(p, .68, .95) : s === 2 ? 1 : 0;
    const show = (a, b, content) => fade(s === 0 ? seg(p, a, b) : 1, content);
    const tipX = s === 1 ? mix(mix(x + 150, x + 48, seg(p, 0, .3)), x + 96, seg(p, .5, .68)) : x + 96, tipY = s === 1 ? mix(mix(230, 116, seg(p, 0, .3)), 152, seg(p, .5, .68)) + 4 * pulse(p, .3, .46) : 152;
    return screen(x, 10, 150, 174) +
      // a picture, two buttons and a box to type in
      show(.05, .3, rect(x + 14, 24, 122, 62, {fill: C.panel2, stroke: C.line, r: 6}) + circle(x + 42, 46, 10, {fill: C.amber}) + `<path d="M ${f(x + 16)} 84 l 34 -26 l 22 16 l 18 -14 l 44 24 z" fill="${C.teal}"/>`) +
      show(.3, .55, (tapped ? glow(x + 43, 111, 34, C.amber, .22) : '') + rect(x + 14, 96, 58, 30, {fill: tapped ? C.amber : C.amberDeep, stroke: 'none', r: 9}) + star(x + 43, 111, 9, C.floor) +
        rect(x + 78, 96, 58, 30, {fill: C.panel2, stroke: C.dim, r: 9}) + circle(x + 107, 111, 7, {fill: C.dim})) +
      show(.55, .8, rect(x + 14, 138, 122, 30, {fill: DARK, stroke: typed ? C.ink : C.dim, r: 7}) + (typed ? scribble(x + 24, 153, [70 * typed], {color: C.ink, sw: 3.5}) : '')) +
      (s === 1 ? hand(tipX, tipY, 152) : s === 2 ? fade(1 - seg(p, 0, .25), hand(tipX, tipY, 152)) : '') +
      // the wall, and the hidden work behind it
      fade(s === 2 ? seg(p, .3, .6) : 0, brickWall(182, -6, 32, 208, 21)) +
      fade(s === 2 ? .6 * seg(p, .45, .8) : 0, stove(232, 152, true) + steam(268, 62, p, C.ink) + line(222, 152, 314, 152, {stroke: C.dim, sw: 1.5})) +
      (s === 2 && p > .6 ? arrow(x + 76, 111, 226, 111, {dash: '4 5', bend: -14}) : '');
  },

  // A restaurant wall with a hatch: the order goes in, the hidden kitchen works, the dish comes out.
  backend(s, p) {
    const peek = s === 1 ? seg(p, 0, .3) : s === 2 ? 1 - seg(p, 0, .3) : 0, sent = s === 0 ? seg(p, .15, .8) : 1, pinned = s === 1 ? seg(p, .25, .5) : s === 2 ? 1 : 0;
    const checked = s === 1 ? seg(p, .55, .7) : s === 2 ? 1 : 0, cooking = (s === 1 && p > .7) || s === 2, out = s === 2 ? seg(p, .4, .85) : 0;
    const slip = paper(0, 0, 18, 22) + circle(9, 11, 4, {fill: C.amber});
    return ground(172) +
      // the hidden kitchen
      fade(peek, stove(202, 172, cooking) + (cooking ? steam(238, 84, p, C.ink) : '') + person(290, 172, {color: C.ink, arm: 'out', flip: true}) + rect(280, 96, 20, 15, {fill: C.paper, stroke: 'none', r: 5}) +
        fade(checked, g(check(0, 0, 18), {x: 270, y: 44}))) +
      // the wall and its hatch
      fade(1 - .68 * ease(peek), brickWall(112, 8, 200, 164)) + rect(124, 70, 66, 52, {fill: peek > .5 ? 'none' : DARK, stroke: C.dim, r: 5, sw: 2}) + rect(70, 122, 124, 6, {fill: C.dim, stroke: 'none', r: 2}) +
      person(42, 172, {arm: s === 2 && out === 1 ? 'up' : 'out'}) +
      // the order slip goes in and is pinned up in the kitchen
      (s === 0 ? glow(mix(84, 157, sent), 100, 20 * pulse(p, .15, .9), C.amber, .2) : '') +
      fade(s === 2 ? peek : 1, g(slip, {x: mix(mix(68, 145, sent), 220, pinned), y: mix(mix(92, 82, sent), 22, pinned), scale: mix(1.3, 1.8, pinned)})) +
      // the dish comes out through the hatch
      fade(seg(out, 0, .2), dish(mix(160, 98, out), 117, 1.25) + (out === 1 ? steam(98, 86, p, C.amber) : '')) +
      (out === 1 ? sparkle(98, 98, seg(p, .85, 1)) : '');
  }
};
