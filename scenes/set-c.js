// Scenes: PyTorch, Ollama, context window, inference, RAG, embeddings, vector database, MCP, agents, fine-tuning, pre-training, parameters.
import {C, g, fade, rect, circle, ellipse, line, path, label, check, cross, question, star, ground, glow, bubble, scribble, person, robot, screen, paper, book, brick, crate, cabinet, steam, sparkle, mix, on, seg, pulse, ease} from './kit.js';

const f = (v) => Math.round(v * 10) / 10;
const rad = Math.PI / 180;
// A flash-card shape: 'triangle', 'circle', 'square' or 'star'.
const shape = (kind, x, y, r, color) => g(kind === 'circle' ? circle(0, 0, r * .9, {fill: color}) : kind === 'square' ? rect(-r * .82, -r * .82, r * 1.64, r * 1.64, {fill: color, stroke: 'none', r: 3}) : kind === 'star' ? star(0, 0, r * 1.1, color) :
  `<path d="M 0 ${f(-r * .95)} L ${r} ${f(r * .75)} L ${-r} ${f(r * .75)} Z" fill="${color}" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>`, {x, y});
// A curved "turn it" arrow around (x, y): from angle a1 to a2 in degrees, 0 = up, clockwise.
function turn(x, y, r, a1, a2, color = C.amber, sw = 2.5) {
  const pt = (a, rr = r) => `${f(x + Math.sin(a * rad) * rr)} ${f(y - Math.cos(a * rad) * rr)}`, dir = a2 > a1 ? 1 : -1, back = a2 - dir * 400 / r;
  return path(`M ${pt(a1)} A ${r} ${r} 0 ${Math.abs(back - a1) > 180 ? 1 : 0} ${dir > 0 ? 1 : 0} ${pt(back)}`, {stroke: color, sw}) + `<path d="M ${pt(a2)} L ${pt(back, r + 5)} L ${pt(back, r - 5)} Z" fill="${color}"/>`;
}
const cloud = (x, y, color = C.faint) => ellipse(x, y, 36, 11, {fill: color}) + circle(x - 14, y - 8, 12, {fill: color}) + circle(x + 9, y - 11, 15, {fill: color});
const sun = (x, y, r = 6, color = C.amber) => circle(x, y, r, {fill: color}) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4; return line(x + Math.cos(a) * (r + 2.5), y + Math.sin(a) * (r + 2.5), x + Math.cos(a) * (r + 5.5), y + Math.sin(a) * (r + 5.5), {stroke: color, sw: 1.8}); }).join('');
const car = (x, y, color = C.sky) => g(`<path d="M -8 -4 l 3 -7 h 9 l 4 7 z" fill="${color}"/>` + rect(-14, -4, 28, 10, {fill: color, stroke: 'none', r: 3}) + circle(-8, 6, 3.6, {fill: C.paperInk}) + circle(8, 6, 3.6, {fill: C.paperInk}), {x, y});
// A cat face; sleep closes its eyes.
function catFace(x, y, r, {sleep = false, color = C.amber} = {}) {
  const eye = (ex) => sleep ? path(`M ${f(ex - r * .2)} ${f(-r * .08)} q ${f(r * .2)} ${f(r * .26)} ${f(r * .4)} 0`, {stroke: C.paperInk, sw: 1.6}) : circle(ex, -r * .08, r * .13, {fill: C.paperInk});
  return g(`<path d="M ${f(-r * .96)} ${f(-r * .2)} L ${f(-r * .82)} ${f(-r * 1.3)} L ${f(-r * .12)} ${f(-r * .8)} Z M ${f(r * .96)} ${f(-r * .2)} L ${f(r * .82)} ${f(-r * 1.3)} L ${f(r * .12)} ${f(-r * .8)} Z" fill="${color}"/>` +
    circle(0, 0, r, {fill: color}) + eye(-r * .42) + eye(r * .42) + `<path d="M ${f(-r * .14)} ${f(r * .3)} h ${f(r * .28)} l ${f(-r * .14)} ${f(r * .18)} z" fill="${C.paperInk}"/>`, {x, y});
}
// An open book seen from the front; mark (0–1) lights one line on the right page.
const openBook = (x, y, w, h, {cover = C.amberDeep, mark = 0} = {}) => rect(x - w / 2 - 4, y - h / 2 + 4, w + 8, h, {fill: cover, stroke: 'none', r: 4}) +
  paper(x - w / 2, y - h / 2, w / 2 - 1, h, {lines: 6}) + paper(x + 1, y - h / 2, w / 2 - 1, h, {lines: 6}) + fade(mark, line(x + 6, y - h / 2 + 21, x + w / 2 - 6, y - h / 2 + 21, {stroke: C.amber, sw: 6}));
const lock = (x, y, color = C.ink) => path(`M ${x - 6} ${y - 4} v -5 a 6 6 0 0 1 12 0 v 5`, {stroke: color, sw: 3}) + rect(x - 10, y - 4, 20, 16, {fill: color, stroke: 'none', r: 3}) + circle(x, y + 3, 2.4, {fill: C.floor});
const noSign = (x, y, r = 11) => circle(x, y, r, {fill: C.floor, stroke: C.rose, sw: 3}) + line(x - r * .68, y - r * .68, x + r * .68, y + r * .68, {stroke: C.rose, sw: 3});
const note = (x, y, size, color) => g(ellipse(0, 0, 5, 3.8, {fill: color}) + line(4.2, -1, 4.2, -19, {stroke: color, sw: 2}) + path('M 4.2 -19 q 8 2 6 10', {stroke: color, sw: 2}), {x, y, scale: size});
const loaf = (x, y) => g(`<path d="M -17 8 v -7 q 0 -13 17 -13 q 17 0 17 13 v 7 z" fill="${C.amber}"/>` + [-8, 0, 8].map((dx) => line(dx - 2, -7, dx + 2, -1, {stroke: C.amberDeep, sw: 2})).join(''), {x, y});
const gradCap = (x, y) => rect(x - 14, y + 2, 28, 11, {fill: C.dim, stroke: 'none', r: 2}) + `<path d="M ${x - 30} ${y} L ${x} ${y - 9} L ${x + 30} ${y} L ${x} ${y + 9} Z" fill="${C.ink}"/>` + path(`M ${x} ${y} L ${x + 24} ${y + 3} v 14`, {stroke: C.rose, sw: 2}) + circle(x + 24, y + 19, 3, {fill: C.rose});

export const scenes = {
  // Flash cards: the robot guesses the shape, gets it wrong, turns a dial a little and practices until it is right.
  pytorch(s, p) {
    const wrong = on(s, p, 1), practice = s === 2 ? seg(p, .08, .6) : 0, right = s === 2 ? seg(p, .62, .78) : 0;
    const practicing = practice > 0 && practice < 1, thinking = s === 2 && p >= .08 && right === 0;
    const card = practicing ? ['square', 'circle', 'star', 'triangle'][Math.floor(practice * 4)] : 'triangle';
    const angle = s === 0 ? -70 : s === 1 ? mix(-70, -30, p) : -30 + 80 * practice;
    const guess = right ? fade(right, shape('triangle', 162, 58, 23, C.ink)) : thinking ? [144, 162, 180].map((x, i) => circle(x, 56 - 4 * pulse((p * 9 + i * .3) % 1), 4.5, {fill: C.dim})).join('') : shape('circle', 162, 56, 23, C.ink);
    return ground(172) +
      // the flash card on its easel, with the pile of cards already practiced
      line(40, 140, 30, 172, {stroke: C.dim, sw: 3}) + line(84, 140, 94, 172, {stroke: C.dim, sw: 3}) +
      fade(on(s, p, 2) * .55, paper(30, 30, 84, 104, {r: 6})) + fade(on(s, p, 2) * .75, paper(25, 35, 84, 104, {r: 6})) +
      paper(20, 40, 84, 104, {r: 6}) + shape(card, 62, 94, 26, C.paperInk) +
      // the robot's guess in a thought bubble
      fade(s === 0 ? seg(p, .15, .5) : 1, bubble(116, 18, 92, 76, {tail: null, stroke: s === 1 && wrong > .5 ? C.rose : right > .5 ? C.sage : C.line}) +
        circle(216, 98, 5, {fill: C.panel2, stroke: C.line}) + circle(229, 107, 3, {fill: C.panel2, stroke: C.line}) + guess) +
      fade(s === 1 ? wrong : s === 2 ? 1 - seg(p, 0, .08) : 0, g(cross(0, 0, 22), {x: 162, y: 132})) + fade(right, g(check(0, 0, 28), {x: 160, y: 134})) +
      // the robot with the dial inside it
      (s === 1 ? glow(262, 156, 20 + 8 * pulse(p * 2 % 1), C.amber, .25) : '') +
      robot(262, 172, {scale: 1.9, mood: s === 1 ? 'puzzled' : right > .5 ? 'sure' : 'happy'}) +
      circle(262, 156, 12, {fill: C.panel2, stroke: C.floor, sw: 2}) + fade(s === 1 ? wrong : 0, line(262, 156, 262 + Math.sin(-70 * rad) * 9, 156 - Math.cos(-70 * rad) * 9, {stroke: C.faint, sw: 2.5})) +
      line(262, 156, 262 + Math.sin(angle * rad) * 9, 156 - Math.cos(angle * rad) * 9, {stroke: C.amber, sw: 3}) + circle(262, 156, 2, {fill: C.amber}) +
      fade(s === 1 ? wrong : 0, turn(262, 156, 21, 25, 120, C.ink)) + (right > .9 ? sparkle(160, 132, seg(p, .78, 1)) : '');
  },

  // The AI lives on a far cloud, then comes down into the computer in your own house.
  ollama(s, p) {
    const move = on(s, p, 1), chat = on(s, p, 2), t = move, u = 1 - t;
    const rx = u * u * 276 + 2 * t * u * 280 + t * t * 170, ry = u * u * 70 + 2 * t * u * 150 + t * t * 133, home = move > .9;
    return ground(172) + path('M 8 172 V 60 L 120 4 L 232 60 V 172', {stroke: C.dim, fill: C.panel, sw: 2.5}) +
      // outside: the far cloud and a tree
      line(284, 172, 284, 146, {stroke: C.line, sw: 5}) + circle(284, 134, 18, {fill: C.line}) + fade(1 - .65 * chat, cloud(276, 78)) +
      fade(1 - chat, path('M 276 78 Q 280 150 218 130', {stroke: s === 0 ? C.amber : C.dim, sw: 2.5, dash: '1 7'})) +
      // inside: the computer on its desk
      rect(114, 143, 112, 5, {fill: C.dim, stroke: 'none', r: 2}) + line(124, 148, 124, 172, {stroke: C.dim, sw: 3}) + line(216, 148, 216, 172, {stroke: C.dim, sw: 3}) +
      screen(124, 60, 92, 76, {on: home, stand: true}) + (s === 1 ? glow(rx, ry - 32, 34 + 6 * pulse(p * 3 % 1), C.amber, .2) : '') +
      (home && s === 1 ? sparkle(170, 98, seg(p, .7, 1)) : '') + robot(rx, ry, {scale: 1.3, mood: s === 2 ? 'sure' : 'happy'}) +
      person(56, 172, {arm: s === 2 ? 'out' : ''}) +
      fade(s === 2 ? seg(p, 0, .35) : 0, bubble(24, 72, 60, 26, {tail: 26}) + scribble(34, 82, [40, 26], {color: C.ink})) +
      fade(s === 2 ? seg(p, .4, .75) : 0, bubble(118, 32, 56, 21, {tail: 46, stroke: C.amber}) + scribble(127, 40, [38, 26], {color: C.amber, gap: 6}));
  },

  // A small table holds only three papers; when a new one arrives the oldest slides off.
  context(s, p) {
    const slot = [94, 156, 218], top = 66, shift = s === 2 ? seg(p, 0, .45) : 0, fall = s === 2 ? seg(p, .45, .9) : 0;
    const sheets = {
      ask: paper(0, 0, 52, 62) + question(26, 43, 34, C.amberDeep),
      chat: paper(0, 0, 52, 62, {lines: 7}),
      answer: paper(0, 0, 52, 62) + rect(7, 7, 14, 12, {fill: C.amber, stroke: 'none', r: 4}) + scribble(8, 29, [36, 26, 36, 20], {color: C.dim, gap: 8})
    };
    const put = (kind, x, y, {rotate = 0, opacity = 1} = {}) => g(sheets[kind], {x, y, rotate, ox: 26, oy: 31, opacity});
    const drop = (t2) => mix(-66, top, t2);
    return ground(172) + line(86, 140, 86, 172, {stroke: C.dim, sw: 5}) + line(278, 140, 278, 172, {stroke: C.dim, sw: 5}) +
      path('M 72 134 L 90 56 H 274 L 292 134 Z', {stroke: C.dim, fill: C.panel2, sw: 2}) + rect(70, 133, 224, 9, {fill: C.dim, stroke: 'none', r: 3}) +
      (s === 0 ? glow(182, 97, 44 * pulse(p, .3, 1.7), C.amber, .2) : '') +
      // the oldest paper: lands first on the left, later slides off the edge
      (s === 1 ? put('chat', slot[0], drop(seg(p, 0, .45)), {opacity: seg(p, 0, .15)}) : s === 2 ? put('chat', mix(mix(slot[0], 36, shift), 12, fall), mix(top, 102, fall), {rotate: -24 * ease(fall), opacity: 1 - .4 * fall}) : '') +
      put('ask', s === 2 ? mix(slot[1], slot[0], shift) : slot[1], s === 0 ? drop(seg(p, 0, .6)) : top) +
      (s === 1 ? put('answer', slot[2], drop(seg(p, .45, .9)), {opacity: seg(p, .45, .6)}) : s === 2 ? put('answer', mix(slot[2], slot[1], shift), top) : '') +
      // the new paper that pushes the others along
      (s === 2 ? glow(244, 97, 40 * pulse(p, .2, 1), C.amber, .2) + put('ask', slot[2], drop(seg(p, .15, .6)), {opacity: seg(p, .15, .3)}) : '');
  },

  // A baker who learned long ago just bakes today's bread; the recipe book stays shut on its shelf.
  inference(s, p) {
    const bx = mix(120, 184, s === 0 ? 0 : s === 1 ? seg(p, .1, .7) : 1), walking = s === 1 && p > .1 && p < .7;
    const inOven = s === 1 ? seg(p, .7, 1) : s === 2 ? 1 - seg(p, .5, .85) : 0, baked = s === 2 ? seg(p, .1, .45) : 0;
    const heat = s === 1 ? seg(p, .8, 1) : s === 2 ? 1 - .6 * seg(p, .6, 1) : 0, ix = mix(bx + 30, 267, inOven), iy = mix(133, 124, inOven);
    const baker = g(person(0, 0, {scale: 1, color: C.ink, arm: 'out'}) + rect(-7, -49, 14, 8, {fill: C.paper, stroke: 'none', r: 2}) + ellipse(0, -52, 10, 6.5, {fill: C.paper}), {x: bx, y: 172 - (walking ? Math.abs(Math.sin(p * 24)) * 1.5 : 0), scale: 1.5});
    return ground(172) +
      // the shelf with the closed recipe book, dusty from long ago
      (s === 0 ? glow(55, 40, 36 + 6 * pulse(p * 2 % 1), C.amber, .2) : '') + line(16, 67, 104, 67, {stroke: C.dim, sw: 4}) + line(24, 67, 24, 78, {stroke: C.dim, sw: 3}) + line(96, 67, 96, 78, {stroke: C.dim, sw: 3}) +
      book(34, 17, 42, 48, C.teal) + g(loaf(0, 0), {x: 57, y: 43, scale: .6}) + path('M 76 30 L 100 65 M 76 48 L 88 65 M 78 38 q 5 2 5 7 M 83 44 q 6 4 5 12 M 91 54 q 3 4 1 10', {stroke: C.faint, sw: 1.2}) +
      fade(s === 2 ? seg(p, .6, .9) : 0, rect(27, 10, 56, 60, {fill: 'none', stroke: C.dim, r: 6, dash: '4 4'})) +
      // the work counter
      rect(16, 132, 68, 6, {fill: C.dim, stroke: 'none', r: 2}) + line(26, 138, 26, 172, {stroke: C.dim, sw: 3}) + line(74, 138, 74, 172, {stroke: C.dim, sw: 3}) +
      `<path d="M 22 116 h 30 q 0 16 -15 16 q -15 0 -15 -16 z" fill="${C.sky}"/>` + rect(52, 124, 28, 7, {fill: C.amberDeep, stroke: 'none', r: 3}) +
      // the oven
      rect(226, 56, 82, 116, {fill: C.panel, stroke: C.dim, r: 6, sw: 2}) + [244, 267, 290].map((x) => circle(x, 71, 4, {fill: C.dim})).join('') +
      rect(236, 86, 62, 56, {fill: C.floor, stroke: C.line, r: 5}) + fade(heat * .55, rect(236, 86, 62, 56, {fill: C.amberDeep, stroke: 'none', r: 5})) + line(240, 134, 294, 134, {stroke: C.dim, sw: 2}) + line(240, 152, 294, 152, {stroke: C.ink, sw: 3}) +
      baker + fade(1 - baked, ellipse(ix, iy + 2, 15, 8, {fill: C.paper})) + fade(baked, loaf(ix, iy)) +
      (s === 2 && p > .8 ? steam(ix, iy - 16, p, C.ink) + sparkle(ix, iy - 6, seg(p, .8, 1)) : '');
  },

  // A hard question: the robot takes a book from the shelf, finds the right line and answers with it.
  rag(s, p) {
    const fetch = s === 1 ? seg(p, 0, .4) : s > 1 ? 1 : 0, opened = s === 1 ? seg(p, .35, .55) : s > 1 ? 1 : 0, found = s === 1 ? seg(p, .6, .85) : s > 1 ? 1 : 0;
    const answer = s === 2 ? seg(p, 0, .3) : 0, page = s === 2 ? seg(p, .1, .55) : 0;
    const shelf = [[252, 48, 32, C.teal], [264, 44, 36, C.rose], [276, 52, 28, C.sky], [288, 46, 34, C.violet], [252, 92, 34, C.sage], [280, 96, 30, C.teal], [292, 90, 36, C.rose], [252, 138, 32, C.violet], [264, 142, 28, C.sky], [276, 136, 34, C.sage]];
    return ground(172) +
      // the shelf of books
      rect(244, 34, 64, 138, {fill: C.panel, stroke: C.dim, r: 4}) + line(246, 82, 306, 82, {stroke: C.dim, sw: 3}) + line(246, 128, 306, 128, {stroke: C.dim, sw: 3}) +
      shelf.map(([x, y, h, c]) => book(x, y, 10, h, c)).join('') + (s === 0 ? book(264, 88, 12, 38, C.amberDeep) : rect(264, 88, 12, 38, {fill: 'none', stroke: C.faint, r: 2, dash: '3 3'})) +
      // the person and the hard question
      person(40, 172, {color: C.sky, arm: s === 0 ? 'up' : ''}) +
      fade(s === 0 ? on(s, p, 0) : s === 1 ? 1 - .6 * on(s, p, 1) : .4, bubble(12, 34, 60, 56, {tail: 22}) + question(42, 74, 36)) +
      robot(206, 172, {mood: s === 0 ? 'puzzled' : s === 2 && p > .5 ? 'sure' : 'happy', arm: s === 0 ? '' : 'out', flip: true}) +
      // the book comes off the shelf and opens at the right line
      (s === 1 && opened < 1 ? g(book(-6, -19, 12, 38, C.amberDeep), {x: mix(270, 128, fetch), y: mix(107, 124, fetch), scale: mix(1, 1.4, fetch), opacity: 1 - opened}) : '') +
      (s === 1 ? glow(149, 118, 30 * pulse(p, .6, 1), C.amber, .3) : '') + fade(opened, openBook(128, 124, 84, 56, {mark: found})) +
      // the answer, with the found page beside it
      fade(answer, bubble(100, 10, 138, 60, {tail: 100, stroke: C.amber}) + scribble(154, 26, [70, 54], {color: C.ink, gap: 10}) + fade(seg(p, .55, .8), line(154, 52, 216, 52, {stroke: C.amber, sw: 5}))) +
      (s === 2 ? g(paper(0, 0, 32, 44, {lines: 5}) + line(5, 21, 27, 21, {stroke: C.amber, sw: 5}), {x: mix(132, 112, page), y: mix(98, 18, page), opacity: seg(p, .1, .2)}) : '');
  },

  // Words pinned on a map: puppy sits next to dog, rocket is far away.
  embeddings(s, p) {
    const near = on(s, p, 1), ask = on(s, p, 2), hit = s === 2 ? seg(p, .7, .9) : 0;
    const pin = (x, y, color) => g(`<path d="M 0 0 C -4 -8 -9 -12 -9 -18 A 9 9 0 1 1 9 -18 C 9 -12 4 -8 0 0 Z" fill="${color}"/>` + circle(0, -18, 3.4, {fill: C.floor}), {x, y});
    const word = (text, x, y, w, i, {warm = 0, lit = 0} = {}) => {
      const t = s === 0 ? seg(p, i * .25, i * .25 + .3) : 1;
      return fade(t, g(pin(0, 0, C.ink) + fade(warm, pin(0, 0, C.amber)), {x, y: y - 26 * (1 - ease(t))}) +
        rect(x - w / 2, y + 6, w, 24, {fill: lit > .5 ? C.amber : C.panel2, stroke: warm > .5 ? C.amber : C.dim, r: 9}) + label(x, y + 23, text, {size: 14, fill: lit > .5 ? C.floor : C.ink}));
    };
    return rect(12, 10, 296, 175, {fill: C.panel, stroke: C.dim, r: 8, sw: 2}) +
      [86, 160, 234].map((x) => line(x, 12, x, 183, {stroke: C.line, sw: 1.2, dash: '2 6'})).join('') + [68, 126].map((y) => line(14, y, 306, y, {stroke: C.line, sw: 1.2, dash: '2 6'})).join('') +
      path('M 14 44 q 40 22 76 -4 t 70 -26', {stroke: C.line, sw: 5}) + path('M 180 183 q 20 -40 60 -30 t 66 -36', {stroke: C.line, sw: 5}) +
      // close together, and far away
      fade(s === 1 ? near : s === 2 ? 1 - ask : 0, g(ellipse(0, 0, 70, 40, {fill: C.amber}), {x: 112, y: 126, rotate: -45, opacity: .16})) +
      fade((s === 1 ? near : s === 2 ? 1 : 0) * .9, line(162, 104, 248, 138, {stroke: C.faint, sw: 2, dash: '3 6'})) +
      // asking for "puppy": a ring grows until it reaches "dog"
      fade(ask, circle(136, 90, 58 * ask, {fill: 'none', stroke: C.amber, sw: 2.5}) + fade(.12, circle(136, 90, 58 * ask, {fill: C.amber}))) +
      word('puppy', 136, 90, 70, 0, {warm: near}) + word('dog', 88, 138, 54, 1, {warm: near, lit: hit}) + word('rocket', 266, 146, 68, 2) +
      (hit > 0 ? sparkle(88, 132, seg(p, .7, 1)) : '');
  },

  // A filing cabinet with picture tags: ask for sleepy cats and the cat drawer hands out napping kittens.
  'vector-db'(s, p) {
    const asked = on(s, p, 1), pulled = s === 2 ? seg(p, 0, .3) : 0, rows = [45, 94.5, 143.8];
    const icons = [(x, y) => catFace(x, y + 2, 9), (x, y) => car(x, y), (x, y) => sun(x, y, 5)];
    const start = [[92, 128, -14], [136, 92, 10], [124, 146, 16]];
    const filing = s === 0 ? icons.map((icon, i) => { const t = seg(p, .2 + i * .22, .5 + i * .22), x = mix(start[i][0], 214, t), y = mix(start[i][1], rows[i], t);
      return g(paper(-17, -19, 34, 38) + icon(0, 0), {x, y, rotate: start[i][2] * (1 - ease(t))}); }).join('') : '';
    const kittens = [[130, 56, -8, C.amber], [156, 104, 8, C.dim], [126, 144, -5, C.rose]].map(([x, y, tilt, color], i) => { const t = s === 2 ? seg(p, .25 + i * .18, .6 + i * .18) : 0;
      return fade(seg(t, 0, .2), g(paper(-20, -22, 40, 44) + catFace(0, 3, 12, {sleep: true, color}), {x: mix(214, x, t), y: mix(rows[0], y, t), rotate: tilt * ease(t), scale: mix(.6, 1, t)})); }).join('');
    return ground(172) + filing + (s === 2 ? glow(244, 50, 62 * pulse(p, 0, 1.6), C.amber, .16) : '') +
      cabinet(186, 18, 116, 154, {drawers: 3, open: s === 2 ? 0 : -1, amount: pulled}) +
      icons.map((icon, i) => { const y = rows[i] + (i === 0 ? 12 * ease(pulled) : 0); return fade(s === 0 ? seg(p, i * .08, i * .08 + .15) : 1, paper(196, y - 17, 36, 34) + g(icon(0, 0), {x: 214, y, scale: 1.25})); }).join('') +
      person(44, 172, {color: C.sky, arm: s === 1 ? 'up' : s === 2 ? 'out' : ''}) +
      // "sleepy cats"
      fade(s === 1 ? asked : s === 2 ? 1 - .55 * pulled : 0, bubble(10, 30, 92, 62, {tail: 28}) + catFace(44, 66, 16, {sleep: true}) + label(80, 58, 'zzz', {size: 14, fill: C.sky, keep: true})) +
      kittens;
  },

  // Three tools with three odd plugs become one plug shape; the robot plugs into two and the third stays locked.
  mcp(s, p) {
    const same = on(s, p, 1), allow = on(s, p, 2), rows = [36, 96, 156], colors = [C.rose, C.violet, C.sky];
    const tangled = [[190, 236, 96, -40], [116, 14, 196, 196], [150, 70, 130, 30]], tidy = [[150, 156, 150, 36], [140, 150, 160, 96], [140, 166, 170, 158]];
    const odd = [rect(-17, -9, 17, 18, {fill: C.rose, stroke: 'none', r: 1}), `<path d="M -19 -11 L 0 0 L -19 11 Z" fill="${C.violet}"/>`, circle(-9, 0, 10, {fill: C.sky})];
    const icons = [rect(-12, -11, 24, 23, {fill: C.paper, stroke: 'none', r: 3}) + rect(-12, -11, 24, 8, {fill: C.rose, stroke: 'none', r: 3}) + [-6, 0, 6].map((dx) => circle(dx, 4, 1.8, {fill: C.paperInk})).join(''),
      `<path d="M -14 -10 h 10 l 3 4 h 15 v 16 h -28 z" fill="${C.sky}"/>`,
      rect(-14, -10, 28, 20, {fill: C.paper, stroke: 'none', r: 2}) + path('M -13 -9 l 13 10 l 13 -10', {stroke: C.paperInk, sw: 2})];
    const cables = rows.map((y, i) => {
      const off = i === 2 ? allow : 0, ex = mix(228, 168, off) + (i < 2 ? 10 * allow : 0), ey = mix(y, 166, off);
      const c = tangled[i].map((v, k) => v + (tidy[i][k] - v) * same + (1 - same) * 8 * Math.sin(p * 2 * Math.PI + i * 2 + k)), d = `M 84 154 C ${f(c[0])} ${f(c[1])} ${f(mix(c[2], 120, off))} ${f(mix(c[3], 170, off))} ${f(ex - 14)} ${f(ey)}`;
      return (s === 0 ? glow(ex - 9, ey, 20, colors[i], .3 * pulse(p, i * .3, i * .3 + .4)) : '') + fade(1 - same, path(d, {stroke: colors[i], sw: 3})) + fade(same, path(d, {stroke: off > .5 ? C.dim : C.amber, sw: 3})) +
        g(fade(1 - same, odd[i]) + fade(same, line(-1, -4, 6, -4, {stroke: C.ink, sw: 2.5}) + line(-1, 4, 6, 4, {stroke: C.ink, sw: 2.5}) + rect(-17, -9, 17, 18, {fill: off > .5 ? C.dim : C.amber, stroke: 'none', r: 5})), {x: ex, y: ey});
    }).join('');
    return ground(172) + rows.map((y, i) => (s === 2 && i < 2 ? glow(270, y, 34 + 6 * pulse(p * 2 % 1), C.sage, .16 * allow) : '') +
      rect(238, y - 25, 68, 50, {fill: C.panel2, stroke: i < 2 && allow > .5 ? C.sage : C.dim, r: 8, sw: 2}) + rect(238, y - 9, 8, 18, {fill: C.floor, stroke: 'none', r: 2}) +
      g(icons[i], {x: 276, y, opacity: i === 2 ? 1 - .6 * allow : 1, scale: 1.2})).join('') +
      robot(54, 172, {arm: 'out', mood: s === 0 ? 'puzzled' : 'happy'}) + cables +
      fade(allow, g(lock(0, 0), {x: 226, y: 152, scale: 1.4}) + g(check(0, 0, 13), {x: 214, y: 16}) + g(check(0, 0, 13), {x: 214, y: 76}));
  },

  // A helper robot tidies a messy room one toy at a time and never touches the vase marked "hands off".
  agents(s, p) {
    const look = (i) => s === 0 ? seg(p, .15 + i * .18, .4 + i * .18) : s === 1 ? 1 - seg(p, 0, .15) : 0;
    // one fetch trip: walk to the toy, lift it, carry it to the box and drop it in
    const trip = (from, toyX, toyY, boxX) => {
      const at = toyX - 32, x = p < .3 ? mix(from, at, seg(p, 0, .3)) : mix(at, 204, seg(p, .4, .8)), lift = seg(p, .3, .4), toss = seg(p, .8, 1);
      return {x, tx: toss ? mix(236, boxX, toss) : mix(toyX, x + 32, lift), ty: toss ? mix(146, 134, toss) - 26 * pulse(toss) : mix(toyY, 146, lift), busy: p > .3};
    };
    const first = s === 1 ? trip(36, 100, 161, 260) : null, second = s === 2 ? trip(204, 190, 159, 282) : null, robotX = s === 0 ? 36 : s === 1 ? first.x : second.x;
    const ballAt = s === 0 ? [100, 161] : s === 1 ? [first.tx, first.ty] : [260, 134], starAt = s === 2 ? [second.tx, second.ty] : [190, 159];
    const toys = [[70, 166], [100, 161], [146, 163], [190, 159]];
    return ground(172) + rect(22, 16, 84, 66, {fill: C.panel, stroke: C.dim, r: 4, sw: 2.5}) + line(64, 18, 64, 80, {stroke: C.dim, sw: 2}) + line(24, 49, 104, 49, {stroke: C.dim, sw: 2}) + circle(86, 33, 7, {fill: C.faint}) +
      // the shelf with the vase nobody may touch
      line(196, 62, 306, 62, {stroke: C.dim, sw: 4}) + (s === 2 ? glow(262, 40, 30 + 5 * pulse(p * 2 % 1), C.rose, .14) : '') +
      `<path d="M 232 60 q -12 -16 0 -28 q 3 -4 -1 -10 h 18 q -4 6 -1 10 q 12 12 0 28 z" fill="${C.violet}"/>` + noSign(280, 42, 13) +
      // toys on the floor
      `<path d="M 60 172 v -14 q 0 -6 6 -6 h 3 v 12 h 12 q 5 0 5 4 v 4 z" fill="${C.violet}"/>` + g(brick(-15, -9, 30, 18, C.teal, 2), {x: 146, y: 163, rotate: -14}) +
      toys.map(([x, y], i) => fade(look(i) * .8, line(48, 122, x, y - 12, {stroke: C.amber, sw: 1.8, dash: '3 5'}))).join('') +
      circle(ballAt[0], ballAt[1], 11, {fill: C.rose}) + path(`M ${f(ballAt[0] - 10)} ${f(ballAt[1] - 2)} q 10 6 20 0`, {stroke: C.ink, sw: 2}) + star(starAt[0], starAt[1], 13) +
      crate(240, 132, 60, 40, {open: 1}) +
      robot(robotX, 172, {arm: (s === 1 && first.busy) || (s === 2 && second.busy && p < .85) ? 'out' : '', mood: s === 0 ? 'puzzled' : 'happy'}) +
      // checking again: the next toy is already in view
      fade(s === 2 ? pulse(p, 0, .3) : 0, g(check(0, 0, 16), {x: 270, y: 108})) +
      fade(s === 2 ? seg(p, .85, 1) * .8 : 0, line(192, 124, 150, 150, {stroke: C.amber, sw: 1.8, dash: '3 5'}));
  },

  // A singer who knows many songs practices one special song over and over, then shines with it on stage.
  finetuning(s, p) {
    const practice = s === 1 ? seg(p, 0, .3) : s > 1 ? 1 : 0, show = on(s, p, 2), sway = Math.sin(p * Math.PI * 4);
    const many = [[150, 44, 1.5, C.teal], [196, 76, 1.9, C.rose], [238, 40, 1.4, C.sky], [282, 70, 1.8, C.violet], [158, 118, 1.7, C.sage], [212, 136, 1.4, C.ink], [258, 118, 1.9, C.amber], [296, 148, 1.4, C.teal]];
    const spin = s === 1 ? p * 300 : 300;
    return fade(show, `<path d="M 62 0 L 30 172 H 150 L 106 0 Z" fill="${C.amber}" opacity=".12"/>` + rect(14, 172, 292, 12, {fill: C.panel2, stroke: C.line, r: 3})) + ground(172) +
      // the songs the singer already knows
      fade(s === 0 ? 1 : s === 1 ? 1 - .88 * practice : .12 * (1 - show), many.map(([x, y, size, color], i) => fade(s === 0 ? seg(p, i * .07, i * .07 + .2) : 1, note(x, y + (s === 0 ? Math.sin(p * 6 + i * 1.7) * 3 : 0), size, color))).join('')) +
      // the singer at the microphone
      person(84, 172, {color: C.violet, arm: s === 2 ? 'up' : ''}) + line(116, 172, 116, 126, {stroke: C.dim, sw: 2.5}) + line(116, 126, 106, 121, {stroke: C.dim, sw: 2.5}) + circle(104, 120, 5.5, {fill: C.ink}) +
      // one special song, again and again
      fade(s === 1 ? practice : s === 2 ? 1 - show : 0, line(224, 172, 224, 132, {stroke: C.dim, sw: 3}) + line(206, 172, 242, 172, {stroke: C.dim, sw: 3}) + paper(190, 58, 68, 78, {r: 5}) +
        [78, 100, 122].map((y) => line(197, y, 251, y, {stroke: C.dim, sw: 1.5})).join('') + note(206, 100, 1.2, C.amberDeep) + note(224, 90, 1.2, C.amberDeep) + note(240, 104, 1.2, C.amberDeep) +
        turn(224, 97, 56, spin - 150, spin) + turn(224, 97, 56, spin + 30, spin + 180)) +
      (s === 1 ? note(138 + 8 * (p * 4 % 1), 108 - 22 * (p * 4 % 1), 1.3, C.amber) : '') +
      // show time
      fade(show, `<path d="M 0 0 H 40 q -16 70 -6 128 q -18 26 -34 34 Z" fill="${C.rose}" opacity=".85"/><path d="M 320 0 H 280 q 16 70 6 128 q 18 26 34 34 Z" fill="${C.rose}" opacity=".85"/>` +
        glow(226, 96, 54 + 4 * sway, C.amber, .16) + note(212, 124 - 3 * sway, 4.6, C.amber) + star(168, 46, 9) + star(274, 40, 7) + star(284, 132, 8) + sparkle(226, 84, p));
  },

  // School time: the robot reads a giant pile of books, graduates, and only later answers questions.
  pretraining(s, p) {
    const done = on(s, p, 1), later = on(s, p, 2), colors = [C.teal, C.rose, C.sky, C.violet, C.sage, C.amberDeep];
    const pile = Array.from({length: 11}, (_, i) => book(238 + (i % 3) * 5, 160 - i * 12, 58, 11, colors[i % 6])).join('');
    const words = s === 0 ? [0, 1, 2, 3].map((i) => { const t = (p * 1.6 + i / 4) % 1; return fade(pulse(t), line(mix(232, 184, t), 90 - Math.sin(t * Math.PI) * 30, mix(232, 184, t) + 12, 90 - Math.sin(t * Math.PI) * 30, {stroke: C.amber, sw: 3})); }).join('') : '';
    return ground(172) +
      // the classroom: a chalkboard and the giant pile of books
      fade(1 - later, rect(14, 22, 86, 58, {fill: C.panel2, stroke: C.dim, r: 4, sw: 3}) + scribble(26, 38, [52, 36, 46], {color: C.dim, gap: 12}) + line(22, 84, 92, 84, {stroke: C.dim, sw: 3})) +
      fade(1 - .55 * done, pile) + words +
      // the robot at its school desk
      (s === 0 ? glow(160, 100, 30 + 6 * pulse(p * 3 % 1), C.amber, .16) : s === 1 ? glow(160, 98, 36, C.amber, .2 * done) : '') +
      robot(160, 146, {mood: s === 2 && p > .5 ? 'sure' : 'happy'}) + fade(done, g(gradCap(0, 0), {x: 160, y: mix(34, 75, done)})) +
      rect(108, 136, 104, 36, {fill: C.panel, stroke: C.dim, r: 4}) + rect(102, 130, 116, 7, {fill: C.dim, stroke: 'none', r: 2}) +
      fade(1 - done, rect(134, 107, 52, 25, {fill: C.teal, stroke: 'none', r: 3}) + line(160, 109, 160, 130, {stroke: C.floor, sw: 2}) + rect(132, 104, 56, 4, {fill: C.paper, stroke: 'none', r: 1})) + fade(done, book(112, 120, 40, 10, C.teal)) +
      (s === 1 ? sparkle(160, 92, p) : '') +
      // later: someone asks, and the robot answers
      fade(later, person(46, 172, {color: C.sky, arm: 'up'}) + bubble(14, 44, 58, 46, {tail: 26}) + question(43, 78, 30)) +
      fade(s === 2 ? seg(p, .45, .8) : 0, bubble(100, 4, 124, 48, {tail: 54, stroke: C.amber}) + scribble(114, 20, [72, 52], {color: C.ink, gap: 10}) + g(check(0, 0, 14), {x: 204, y: 28}));
  },

  // Inside the robot's head: lots of little dials, each nudged a bit, all deciding the answer together.
  parameters(s, p) {
    const dx = s === 2 ? mix(0, -56, seg(p, 0, .3)) : 0, wire = s === 2 ? seg(p, .3, .65) : 0, said = s === 2 ? seg(p, .6, .85) : 0;
    const wires = [], dials = Array.from({length: 16}, (_, k) => {
      const x = 100 + (k % 4) * 40 + dx, y = 58 + Math.floor(k / 4) * 30.5, a0 = (k * 73 + 31) % 240 - 120, turnBy = (k % 2 ? 1 : -1) * (26 + k * 13 % 14), order = k * 7 % 16;
      const t = s === 0 ? 0 : s === 1 ? seg(p, order * .045, order * .045 + .3) : 1, a = (a0 + turnBy * ease(t)) * rad, shown = s === 0 ? seg(p, order * .04, order * .04 + .2) : 1, moving = s === 1 && t > 0 && t < 1;
      wires.push(fade(wire * .55, line(x, y, mix(x, 234, wire), mix(y, 100, wire), {stroke: C.amber, sw: 1.4})));
      return fade(shown, circle(x, y, 12, {fill: moving ? C.floor : C.panel2, stroke: moving ? C.amber : C.dim, sw: moving ? 2.5 : 1.5}) +
          fade(s === 1 ? t * .9 : 0, line(x, y, x + Math.sin(a0 * rad) * 9, y - Math.cos(a0 * rad) * 9, {stroke: C.faint, sw: 2.5})) +
          line(x, y, x + Math.sin(a) * 9, y - Math.cos(a) * 9, {stroke: C.amber, sw: 2.5}));
    }).join('');
    return line(160 + dx, 34, 160 + dx, 18, {stroke: C.amber, sw: 3}) + circle(160 + dx, 14, 5.5, {fill: C.amber}) +
      rect(60 + dx, 84, 12, 36, {fill: C.amber, stroke: 'none', r: 4}) + rect(248 + dx, 84, 12, 36, {fill: C.amber, stroke: 'none', r: 4}) +
      rect(72 + dx, 34, 176, 138, {fill: C.panel, stroke: C.amber, r: 26, sw: 3}) + wires.join('') + dials +
      fade(said, bubble(234, 64, 74, 72, {tail: null, stroke: C.amber}) + scribble(248, 82, [46, 32], {color: C.ink, gap: 10}) + g(check(0, 0, 22), {x: 270, y: 118}));
  }
};
