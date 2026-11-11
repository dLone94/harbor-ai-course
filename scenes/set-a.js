// Scenes: API, Git, Tokens, React, LLM, JSON.
import {C, g, fade, rect, circle, ellipse, line, path, label, check, cross, star, arrow, ground, glow, bubble, scribble, person, robot, paper, book, brick, steam, sparkle, mix, on, seg, pulse, ease} from './kit.js';

const sun = (x, y, r = 6, color = C.amber) => circle(x, y, r, {fill: color}) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4; return line(x + Math.cos(a) * (r + 2.5), y + Math.sin(a) * (r + 2.5), x + Math.cos(a) * (r + 5.5), y + Math.sin(a) * (r + 5.5), {stroke: color, sw: 1.8}); }).join('');
const table = (x, y, w = 44) => rect(x, y, w, 5, {fill: C.dim, stroke: 'none', r: 2}) + line(x + w / 2, y + 5, x + w / 2, 168, {stroke: C.dim, sw: 3});

export const scenes = {
  // A waiter carries the order to the kitchen and brings the answer back.
  api(s, p) {
    const order = on(s, p, 0), toKitchen = on(s, p, 1);
    const waiterX = s === 0 ? 132 : s === 1 ? mix(132, 204, p) : mix(204, 132, seg(p, 0, .8));
    const walking = (s === 1 && p < 1) || (s === 2 && p < .8), bob = walking ? Math.abs(Math.sin(p * 24)) * 1.5 : 0;
    // What the waiter carries: the order slip on the way there, the dish on the way back.
    const carried = s === 1 ? paper(10, -32, 11, 14) + circle(15.5, -25, 2.8, {fill: C.amber})
      : s === 2 ? ellipse(-19, -22, 11, 3, {fill: C.ink}) + sun(-19, -32, 4) : '';
    const waiter = g(person(0, 0, {scale: 1, color: C.ink, arm: s === 0 ? '' : 'out', flip: s === 2}) + rect(-9, -16, 18, 16, {fill: C.panel2, stroke: 'none', r: 2}) + carried, {x: waiterX, y: 172 - bob, scale: 1.5});
    return ground(172) +
      // the customer, the table and the menu
      rect(52, 124, 56, 6, {fill: C.dim, stroke: 'none', r: 2}) + line(80, 130, 80, 172, {stroke: C.dim, sw: 4}) +
      person(32, 172, {color: C.sky}) +
      (s === 0 ? glow(76, 108, 14 + 8 * pulse(p, .1, .8)) : '') + paper(64, 96, 24, 28, {lines: 3, fill: s === 0 ? '#fff3d2' : C.paper}) +
      fade(s === 0 ? order : s === 1 ? 1 - toKitchen : 0, bubble(12, 24, 72, 46, {tail: 14}) + sun(48, 47, 8)) +
      // the kitchen hatch with its pot
      rect(228, 46, 80, 126, {fill: C.panel, stroke: C.dim, r: 6}) + rect(238, 62, 60, 56, {fill: '#0f1413', stroke: C.line, r: 5}) +
      rect(254, 94, 28, 18, {fill: C.dim, stroke: 'none', r: 4}) + line(249, 94, 287, 94, {stroke: C.ink, sw: 3}) +
      (s >= 1 ? steam(268, 90, p, s === 1 && p < .5 ? C.faint : C.ink) : '') + rect(232, 118, 72, 6, {fill: C.dim, stroke: 'none', r: 2}) +
      waiter + (s === 2 && p > .8 ? sparkle(100, 100, seg(p, .8, 1)) : '');
  },

  // Save points: after a mistake you go back to an earlier save.
  git(s, p) {
    const oops = on(s, p, 1), back = on(s, p, 2);
    const house = path('M 44 104 v -40 l 30 -24 l 30 24 v 40 z M 66 104 v -22 h 16 v 22', {stroke: C.paperInk, sw: 2.6});
    const flag = (x, n2, lit) => line(x, 150, x, 104, {stroke: C.ink, sw: 2.5}) + `<path d="M ${x} 104 h 30 l -7 10 l 7 10 h -30 z" fill="${lit ? C.amber : C.dim}"/>` + label(x + 12, 119, n2, {size: 13, fill: C.floor, keep: true}) + circle(x, 150, 5, {fill: lit ? C.amber : C.dim});
    const here = s === 0 ? mix(164, 196, p) : s === 1 ? mix(196, 292, p) : mix(292, 196, back);
    return paper(18, 22, 112, 100, {r: 6}) + fade(s === 0 ? seg(p, 0, .45) : 1, house) +
      // the mistake: a big scribble across the picture
      fade(s === 1 ? oops : s === 2 ? 1 - back : 0, path('M 30 44 q 26 36 46 2 q 18 -26 36 30 q -36 34 -62 8 q -12 -16 28 -34', {stroke: C.rose, sw: 3.6}) + g(cross(0, 0, 14), {x: 114, y: 106})) +
      (s === 2 && p > .75 ? g(check(0, 0, 15), {x: 112, y: 106}) : '') +
      // the line of work with its save point
      line(164, 150, 300, 150, {stroke: C.line, sw: 2.5}) + line(164, 150, here, 150, {stroke: C.ink, sw: 3}) +
      fade(s === 0 ? seg(p, .5, .8) : 1, (s === 0 ? glow(210, 116, 22 * pulse(p, .5, 1)) : '') + flag(196, '1', s !== 1)) +
      circle(here, 150, 6.5, {fill: s === 1 ? C.rose : C.ink}) +
      (s === 2 ? arrow(290, 134, 236, 134, {bend: -30, color: C.amber, dash: '4 4'}) : '');
  },

  // A long sandwich is cut into bites, like an AI cuts words into pieces.
  tokens(s, p, {lang = 'en'} = {}) {
    const cut = on(s, p, 1), words = on(s, p, 2), pieces = lang === 'bg' ? ['не', 'вероят', 'но'] : ['un', 'believ', 'able'];
    const widths = [64, 100, 76], gap = 12 * cut;
    let x = 40 - gap;
    const bites = widths.map((w, i) => {
      const at = x + i * gap; x += w;
      const first = i === 0, last = i === 2;
      return `<path d="M ${at + (first ? 22 : 0)} 34 h ${w - (first ? 22 : 0) - (last ? 22 : 0)} ${last ? 'q 22 0 22 22 q 0 22 -22 22' : 'v 44'} h ${-(w - (first ? 22 : 0) - (last ? 22 : 0))} ${first ? 'q -22 0 -22 -22 q 0 -22 22 -22' : 'z'}" fill="${C.amber}"/>` +
        rect(at + 5, 50, w - 10, 5, {fill: C.sage, stroke: 'none', r: 2}) + rect(at + 5, 58, w - 10, 5, {fill: C.rose, stroke: 'none', r: 2}) +
        fade(words, rect(at + 3, 118, w - 6, 38, {fill: C.panel2, stroke: C.amber, r: 7}) + label(at + w / 2, 143, pieces[i], {size: 18, keep: true}) + line(at + w / 2, 90, at + w / 2, 114, {stroke: C.faint, sw: 1.5, dash: '2 3'}));
    }).join('');
    const knifeX = s === 1 ? (p < .5 ? 104 : 204) : 0, chop = s === 1 ? pulse(p < .5 ? p * 2 : p * 2 - 1) : 0;
    return rect(24, 80, 272, 6, {fill: C.dim, stroke: 'none', r: 2}) + bites +
      (s === 1 ? g(rect(-2.5, -40, 5, 18, {fill: C.dim, stroke: 'none', r: 2}) + `<path d="M -4 -22 h 8 v 38 q -8 -5 -8 -18 z" fill="${C.ink}"/>`, {x: knifeX, y: 30 + chop * 34}) : '');
  },

  // One building piece, used again and again; only the piece that changes is swapped.
  react(s, p) {
    const made = on(s, p, 0), changed = on(s, p, 2);
    const card = (x, y, color, done) => brick(x, y, 104, 30, color, 4) + rect(x + 9, y + 8, 14, 14, {fill: 'rgba(0,0,0,.16)', stroke: 'rgba(0,0,0,.45)', r: 3, sw: 1.4}) + (done ? check(x + 16, y + 15, 10, C.floor) : '') + line(x + 32, y + 15, x + 90, y + 15, {stroke: 'rgba(0,0,0,.35)', sw: 4});
    const slots = [28, 76, 124];
    return fade(made, (s === 0 ? glow(74, 91, 40 + 10 * pulse(p), C.amber, .14) + sparkle(74, 86, p) : '') + card(22, 76, C.amber)) +
      slots.map((y, i) => {
        const t = s === 1 ? seg(p, i * .22, i * .22 + .5) : s > 1 ? 1 : 0, swap = i === 1 && s === 2;
        return fade(s >= 1 ? 1 : 0, rect(190, y, 104, 30, {fill: 'none', stroke: C.line, r: 3, dash: '4 4'})) +
          fade(t ? 1 : 0, swap ? glow(242, y + 15, 50 * pulse(p, .15, .9), C.sage, .2) + card(190, y, changed > .5 ? C.sage : C.amber, changed > .5) : card(mix(22, 190, t), mix(76, y, t), C.amber));
      }).join('') +
      (s === 1 ? arrow(132, 91, 182, 91, {color: C.faint, dash: '3 4'}) : '');
  },

  // A helper that has read lots of words plays "finish my sentence".
  llm(s, p) {
    const asked = on(s, p, 1), guess = on(s, p, 2);
    const colors = [C.teal, C.rose, C.sky, C.violet, C.sage, C.amberDeep];
    const stack = colors.map((c, i) => book(20 + (i % 2) * 5, 158 - i * 14, 58, 12, c)).join('');
    const flying = s === 0 ? [0, 1, 2].map((i) => { const t = (p * 1.5 + i / 3) % 1; return fade(pulse(t), book(mix(84, 226, t), 104 - Math.sin(t * Math.PI) * 52, 26, 8, colors[i])); }).join('') : '';
    return ground(172) + fade(s === 0 ? 1 : 1 - asked, stack) + flying +
      (s === 0 ? glow(254, 112, 30 + 8 * pulse(p * 3 % 1), C.amber, .16) : '') + robot(254, 172, {mood: s === 2 ? 'sure' : 'happy'}) +
      fade(asked, person(58, 172, {color: C.sky, arm: s === 1 ? 'up' : ''}) + bubble(22, 42, 134, 44, {tail: 30}) + label(89, 70, 'Once upon a…', {size: 15})) +
      fade(guess, bubble(170, 22, 128, 54, {tail: 76, stroke: C.amber}) + rect(180, 33, 66, 32, {fill: C.amber, stroke: 'none', r: 8}) + label(213, 55, 'time', {size: 16, fill: C.floor}) +
        fade(.7, rect(254, 34, 34, 12, {fill: C.line, stroke: 'none', r: 5}) + rect(254, 52, 26, 12, {fill: C.line, stroke: 'none', r: 5})));
  },

  // A lunchbox gives each food its own named box; a neat box can still hold the wrong food.
  json(s, p) {
    const packed = on(s, p, 1), wrong = s === 2 ? seg(p, .55, .8) : 0;
    const apple = () => circle(0, 0, 13, {fill: C.rose}) + path('M 0 -13 q 3 -8 9 -8', {stroke: C.sage, sw: 2.5});
    const bread = () => `<path d="M -18 11 v -14 q 0 -11 18 -11 q 18 0 18 11 v 14 z" fill="${C.amber}"/>`;
    const juice = () => rect(-10, -14, 20, 27, {fill: C.sky, stroke: 'none', r: 3}) + line(3, -14, 7, -24, {stroke: C.ink, sw: 2.2});
    const sock = () => path('M -6 -16 v 19 q 0 9 12 9 h 7 q 6 0 6 -7 q 0 -6 -9 -6 h -3 v -15 z', {stroke: 'none', fill: C.violet});
    const names = ['apple', 'bread', 'juice'], xs = [70, 160, 250], from = [[112, 78, -20], [166, 112, 14], [212, 70, 30]];
    const foods = [apple, bread, juice].map((draw, i) => {
      const x = s === 0 ? from[i][0] : mix(from[i][0], xs[i], packed), y = s === 0 ? from[i][1] - (1 - on(s, p, 0)) * 40 : mix(from[i][1], 72, packed);
      return i === 2 && wrong > .5 ? g(sock(), {x: xs[2], y: 72}) : g(draw(), {x, y, rotate: s === 0 ? from[i][2] : from[i][2] * (1 - packed)});
    }).join('');
    return fade(s === 0 ? 1 : 1 - packed, path('M 78 42 q 82 -26 164 0 l 14 100 q -96 26 -192 0 z', {stroke: C.dim, sw: 2, dash: '6 6'})) +
      fade(packed, rect(22, 30, 276, 124, {fill: C.panel, stroke: C.dim, r: 16, sw: 2.5}) + line(115, 36, 115, 148, {stroke: C.dim, sw: 2.5}) + line(205, 36, 205, 148, {stroke: C.dim, sw: 2.5}) +
        names.map((name, i) => rect(xs[i] - 34, 112, 68, 28, {fill: i === 0 && s === 2 ? C.amber : C.panel2, stroke: 'none', r: 7}) + label(xs[i], 131, name, {size: 14, fill: i === 0 && s === 2 ? C.floor : C.ink})).join('')) +
      (s === 2 ? glow(70, 76, 34 * pulse(p, 0, .5), C.amber, .2) + fade(seg(p, .2, .4) * (1 - wrong), g(check(0, 0, 14), {x: 96, y: 48})) + fade(wrong, label(278, 58, '?', {size: 22, fill: C.rose, keep: true, weight: 700})) : '') +
      foods;
  }
};
