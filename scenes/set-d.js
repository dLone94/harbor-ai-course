// Scenes: Server, Database, Cloud, Frontier model, Multimodal, Open weights, Hallucinations, Prompt, System prompts, API keys, Self-attention, Temperature.
import {C, g, fade, rect, circle, ellipse, line, path, label, check, cross, question, star, arrow, ground, glow, bubble, scribble, person, robot, screen, paper, cabinet, sparkle, mix, on, seg, pulse, ease} from './kit.js';

const TAU = Math.PI * 2, SKIN = '#e8c9a8', r1 = (v) => Math.round(v * 10) / 10;
// A curved dotted route (cubic curve) and a point on it, for things that travel.
const curve = (c) => `M ${c[0]} ${c[1]} C ${c[2]} ${c[3]} ${c[4]} ${c[5]} ${c[6]} ${c[7]}`;
const along = (c, t) => { const u = 1 - t, k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; return [0, 1].map((i) => k[0] * c[i] + k[1] * c[i + 2] + k[2] * c[i + 4] + k[3] * c[i + 6]); };
const hop = (t, height) => Math.sin(Math.PI * t) * height;

// Small objects that several scenes share.
const webpage = (x, y, w, h) => paper(x, y, w, h) + rect(x + w * .12, y + h * .1, w * .76, h * .13, {fill: C.amberDeep, stroke: 'none', r: 2}) + rect(x + w * .12, y + h * .3, w * .76, h * .3, {fill: C.sky, stroke: 'none', r: 2}) +
  line(x + w * .15, y + h * .72, x + w * .85, y + h * .72, {stroke: C.dim, sw: h * .055}) + line(x + w * .15, y + h * .86, x + w * .6, y + h * .86, {stroke: C.dim, sw: h * .055});
const photo = (x, y, w, h) => rect(x, y, w, h, {fill: C.sky, stroke: C.paper, r: 3, sw: 3}) + circle(x + w * .72, y + h * .32, h * .15, {fill: C.amber}) +
  `<path d="M ${r1(x + 2)} ${r1(y + h - 2)} l ${r1(w * .3)} ${r1(-h * .5)} l ${r1(w * .2)} ${r1(h * .3)} l ${r1(w * .12)} ${r1(-h * .16)} l ${r1(w * .28)} ${r1(h * .36)} z" fill="${C.teal}"/>`;
const padlock = (x, y, color = C.amber) => path(`M ${r1(x - 5)} ${r1(y - 2)} v -5 a 5 5 0 0 1 10 0 v 5`, {stroke: color, sw: 2.6}) + rect(x - 8, y - 2, 16, 13, {fill: color, stroke: C.floor, r: 3, sw: 1}) + circle(x, y + 4.5, 1.9, {fill: C.floor});
const note = (x, y, color = C.amber, k = 1) => g(ellipse(-3, 8, 5, 3.8, {fill: color}) + line(1.6, 8, 1.6, -9, {stroke: color, sw: 2.2}) + path('M 1.6 -9 q 7 1 7 8', {stroke: color, sw: 2.2}), {x, y, scale: k});
// A to-do list: three boxes with lines, the first one ticked.
const todo = (x, y, w, gap, color, k = 1) => [0, 1, 2].map((i) => rect(x, y + i * gap, 11 * k, 11 * k, {fill: 'none', stroke: color, r: 2, sw: 1.8 * k}) +
  line(x + 18 * k, y + i * gap + 5.5 * k, x + w * (i === 1 ? .8 : 1), y + i * gap + 5.5 * k, {stroke: color, sw: 3 * k}) + (i === 0 ? check(x + 5.5 * k, y + 5.5 * k, 9 * k, C.sage) : '')).join('');
// A little shop; ghost draws only a dotted outline (a shop that is not there).
function shop(x, y, w, h, {ghost = false} = {}) {
  const a = h * .3, roof = `M ${r1(x - 4)} ${r1(y + a)} l 6 ${r1(-a)} h ${r1(w - 4)} l 6 ${r1(a)} z`;
  if (ghost) return path(`M ${x} ${r1(y + a)} v ${r1(h - a)} h ${w} v ${r1(a - h)} ${roof} M ${r1(x + w * .58)} ${r1(y + h)} v ${r1(-h * .42)} h ${r1(w * .26)} v ${r1(h * .42)}`, {stroke: C.rose, sw: 2.2, dash: '5 5'});
  return rect(x, y + a, w, h - a, {fill: C.paper, stroke: 'none', r: 2}) + `<path d="${roof}" fill="${C.teal}"/>` +
    rect(x + w * .58, y + h * .58, w * .26, h * .42, {fill: C.paperInk, stroke: 'none', r: 1}) + rect(x + w * .14, y + h * .5, w * .3, h * .26, {fill: C.sky, stroke: 'none', r: 1});
}
// A runner seen from the side; t drives the stride, tilt tips the runner forward.
function runner(x, y, color, t, tilt = 0) {
  const leg = (ph) => { const th = .75 * Math.sin(ph), b = .3 + .95 * Math.max(0, Math.cos(ph)), kx = Math.sin(th) * 15, ky = -29 + Math.cos(th) * 15; return path(`M 0 -29 L ${r1(kx)} ${r1(ky)} L ${r1(kx + Math.sin(th - b) * 15)} ${r1(ky + Math.cos(th - b) * 15)}`, {stroke: color, sw: 4.5}); };
  const arm = (ph) => { const a = .9 * Math.sin(ph), ex = 3 + Math.sin(a) * 10, ey = -49 + Math.cos(a) * 10; return path(`M 3 -49 L ${r1(ex)} ${r1(ey)} L ${r1(ex + Math.sin(a + 1.4) * 9)} ${r1(ey + Math.cos(a + 1.4) * 9)}`, {stroke: color, sw: 3.6}); };
  const ph = t * TAU;
  return g(fade(.6, leg(ph + Math.PI) + arm(ph)) + line(0, -29, 3, -50, {stroke: color, sw: 11}) + leg(ph) + arm(ph + Math.PI) + circle(6, -61, 7.5, {fill: SKIN}), {x, y, scale: 1.5, rotate: tilt});
}
// A small computer with a face and legs (one program talking to another).
const compy = (x, y, {color = C.teal, sad = false} = {}) => g(line(-9, -13, -9, 0, {stroke: color, sw: 4}) + line(9, -13, 9, 0, {stroke: color, sw: 4}) +
  rect(-24, -58, 48, 46, {fill: color, stroke: 'none', r: 9}) + rect(-18, -52, 36, 31, {fill: C.floor, stroke: 'none', r: 5}) + circle(-7, -40, 2.8) + circle(7, -40, 2.8) +
  path(sad ? 'M -5 -29 q 5 -5 10 0' : 'M -5 -32 q 5 5 10 0', {sw: 2}), {x, y, scale: 1.35});
const badge = (x, y, k = 1) => g(rect(-11, -14, 22, 28, {fill: C.amber, stroke: C.floor, r: 4, sw: 1}) + circle(0, -5, 4.2, {fill: 'none', stroke: C.floor, sw: 2.2}) + path('M 0 -1 v 10 h 4 M 0 5 h 3', {stroke: C.floor, sw: 2.2}), {x, y, scale: k});

export const scenes = {
  // A help desk: the server waits, the tablet asks for a page, the page comes back.
  server(s, p) {
    const ask = s === 1 ? ease(seg(p, .1, .5)) : s === 2 ? 1 - seg(p, 0, .25) : 0, awake = s === 1 ? seg(p, 0, .15) : s > 1 ? 1 : 0, fly = s === 2 ? ease(seg(p, .15, .75)) : 0;
    return ground(172) +
      // the tablet, asleep until it asks
      rect(18, 62, 88, 110, {fill: C.panel2, stroke: C.dim, r: 10, sw: 2}) + screen(26, 70, 72, 86, {on: awake > .5}) + circle(62, 164, 2.4, {fill: C.dim}) +
      fade(awake, rect(34, 77, 56, 72, {fill: 'none', stroke: C.faint, r: 3, dash: '4 4'})) +
      fade(ask, bubble(40, 6, 90, 50, {tail: 16, stroke: C.amber}) + webpage(54, 13, 28, 36) + question(106, 42, 28) + arrow(138, 32, 216, 52, {color: C.faint, dash: '3 4', bend: -8})) +
      // the server behind its desk, with a stack of pages
      (s < 2 ? glow(258, 74, 54 + 6 * pulse(p * 2 % 1), C.amber, s === 0 ? .12 : .12 * (1 - seg(p, 0, .2))) : '') +
      rect(226, 30, 64, 88, {fill: C.teal, stroke: 'none', r: 9}) + rect(233, 38, 50, 32, {fill: C.floor, stroke: 'none', r: 6}) +
      circle(248, 52, 3.2) + circle(268, 52, 3.2) + path('M 252 60 q 6 5 12 0', {sw: 2}) +
      line(238, 84, 264, 84, {stroke: C.floor, sw: 3}) + line(238, 98, 264, 98, {stroke: C.floor, sw: 3}) + circle(277, 84, 3, {fill: C.sage}) + fade(.3 + .7 * pulse((s + p) * 3 % 1), circle(277, 98, 3, {fill: C.amber})) +
      rect(190, 118, 116, 54, {fill: C.panel, stroke: C.dim}) + rect(182, 112, 132, 8, {fill: C.dim, stroke: 'none', r: 3}) +
      [0, 1, 2].map((i) => rect(192, 106 - i * 5, 28, 4, {fill: C.paper, stroke: 'none', r: 1})).join('') +
      (fly > 0 ? g(webpage(-14, -18, 28, 36), {x: 206 - 144 * fly, y: 90 + 23 * fly - hop(fly, 36), scale: 1 + fly}) : '') +
      (s === 2 && p > .75 ? sparkle(98, 64, seg(p, .75, 1)) : '');
  },

  // A filing cabinet keeps the app's list while the app is closed.
  database(s, p) {
    const open = s === 0 ? seg(p, 0, .25) : s === 1 ? 1 - seg(p, .1, .45) : seg(p, .1, .4), out = 12 * ease(open), top = 83.3 + out;
    const lit = s === 0 ? 1 : s === 1 ? 1 - ease(seg(p, .1, .4)) : ease(seg(p, 0, .2));
    // go: 0 = the sheet is at the phone, 1 = it is in the drawer
    const go = s === 0 ? ease(seg(p, .25, .85)) : s === 2 ? 1 - ease(seg(p, .4, .85)) : 1, flying = (s === 0 && p > .25 && p < .85) || (s === 2 && p > .4 && p < .85);
    const stored = s > 0 || p >= .85, back = s === 2 && p >= .85, safe = s === 1 ? ease(seg(p, .45, .7)) : s === 2 ? 1 - seg(p, 0, .15) : 0;
    return ground(172) +
      // the phone and its to-do list
      screen(34, 20, 92, 152, {on: lit > .5}) + circle(80, 163, 3, {fill: C.faint}) +
      fade(lit, rect(44, 32, 72, 16, {fill: C.amber, stroke: 'none', r: 5}) + (s < 2 || back ? todo(48, 64, 64, 30, C.ink) : [0, 1, 2].map((i) => rect(46, 62 + i * 30, 68, 15, {fill: 'none', stroke: C.line, r: 3, dash: '4 4'})).join(''))) +
      // the cabinet; the sheet peeks out of the open drawer
      cabinet(196, 36, 98, 136, {drawers: 3, open: 1, amount: open}) +
      (stored ? paper(223, 89 - 14 * ease(open), 44, 30) + todo(229, 94 - 14 * ease(open), 32, 12, C.paperInk, .7) : '') +
      rect(200 - out * .25, top, 90 + out * .5, 40.3, {fill: C.panel2, stroke: stored ? C.amber : C.dim, r: 2, sw: stored ? 2 : 1.2}) + line(239, top + 18.7, 251, top + 18.7, {sw: 2}) +
      fade(safe, glow(245, 104, 46 + 4 * pulse(p * 2 % 1), C.amber, .16) + padlock(276, top + 18)) +
      (flying ? g(paper(-24, -30, 48, 60, {r: 4}) + todo(-17, -20, 34, 17, C.paperInk, .8), {x: 80 + 165 * go, y: 100 - 8 * go - hop(go, 34), scale: 1 - .2 * go, opacity: s === 2 ? seg(p, .4, .5) : 1}) : '') +
      (back ? g(check(0, 0, 18), {x: 152, y: 50}) + sparkle(152, 50, seg(p, .85, 1)) : '');
  },

  // A locker in a far-away building keeps your photo; any of your screens can open it.
  cloud(s, p) {
    const up = [47, 114, 26, -4, 96, 4, 132, 82], down = [132, 82, 150, 176, 206, 184, 266, 145];
    const sent = s === 0 ? ease(seg(p, .1, .9)) : 1, safe = on(s, p, 1), tablet = s === 2 ? seg(p, 0, .2) : 0, got = s === 2 ? ease(seg(p, .25, .8)) : 0;
    const [ux, uy] = along(up, sent), [dx, dy] = along(down, got);
    const locker = (x, y) => rect(x, y, 52, 40, {fill: C.panel2, stroke: C.dim, r: 3, sw: 1.2}) + [0, 1, 2].map((i) => line(x + 10, y + 9 + i * 5, x + 24, y + 9 + i * 5, {stroke: C.line, sw: 2})).join('') + circle(x + 43, y + 22, 2.4, {fill: C.dim});
    return ground(180) +
      // the cloud the building sits in
      [[94, 92, 26], [228, 90, 28], [122, 24, 26], [198, 20, 30]].map(([x, y, r]) => circle(x, y, r, {fill: C.panel2})).join('') + rect(80, 96, 164, 22, {fill: C.panel2, stroke: 'none', r: 11}) +
      path(curve(up), {stroke: C.faint, sw: 2, dash: '2 6'}) + fade(tablet, path(curve(down), {stroke: C.faint, sw: 2, dash: '2 6'})) +
      // the building of lockers, one of them open
      rect(100, 10, 120, 98, {fill: C.panel, stroke: C.dim, r: 5, sw: 2}) + locker(106, 16) + locker(162, 16) + locker(162, 62) + rect(106, 62, 52, 40, {fill: C.floor, stroke: C.dim, r: 3, sw: 1.2}) +
      // your phone, and later your tablet
      screen(16, 80, 62, 98) + circle(47, 170, 2.5, {fill: C.faint}) + photo(24, 96, 46, 36) +
      fade(tablet, screen(224, 112, 84, 66)) +
      (s === 1 ? glow(132, 82, 34 + 5 * pulse(p * 2 % 1), C.amber, .2 * safe) : '') +
      (s > 0 || p > .1 ? g(photo(-23, -18, 46, 36), {x: ux, y: uy, scale: 1 - .13 * sent}) : '') +
      fade(safe, rect(106, 62, 52, 40, {fill: 'none', stroke: C.amber, r: 3, sw: 2.5}) + padlock(151, 93)) +
      (got > 0 ? g(photo(-23, -18, 46, 36), {x: dx, y: dy, scale: .87 + .43 * got}) : '') +
      (s === 2 && p > .8 ? sparkle(266, 110, seg(p, .8, 1)) : '');
  },

  // A race: this year's fastest runner leads, trips, and is later passed by someone new.
  'frontier-model'(s, p) {
    const t = s + p, trip = s === 1 ? ease(seg(p, .15, .6)) : s === 2 ? 1 - ease(seg(p, 0, .3)) : 0;
    const leadX = s === 0 ? 212 : s === 1 ? 212 - 22 * seg(p, .15, 1) : 190, sageX = s === 0 ? 108 : s === 1 ? 108 + 10 * p : 118, violetX = s === 0 ? 38 : s === 1 ? 38 + 12 * p : 50;
    const newX = s === 2 ? -44 + 316 * ease(seg(p, .05, .85)) : -44, crown = s === 2 ? ease(seg(p, .55, .9)) : 0;
    const rockX = s === 0 ? 340 : s === 1 ? (p < .15 ? 340 - 112 * p / .15 : leadX + 14) : 200 - 260 * seg(p, 0, .5), scroll = t * 90 % 24;
    return path('M 0 8 q 160 14 320 0', {stroke: C.line, sw: 1.5}) +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const x = 16 + i * 32, u = x / 320, y = 8 + 14 * 2 * u * (1 - u); return `<path d="M ${x - 8} ${r1(y)} h 16 l -8 13 z" fill="${i % 2 ? C.faint : C.line}"/>`; }).join('') +
      // the track, sliding past
      line(0, 140, 320, 140, {stroke: C.line, sw: 1.5}) + [154, 164, 174, 186].map((y) => line(-scroll, y, 330, y, {stroke: C.line, sw: 2, dash: '12 12'})).join('') +
      runner(violetX, 150, C.violet, t * 7 + .3) + runner(sageX, 159, C.sage, t * 7 + .7) +
      ellipse(rockX, 169, 7, 4.5, {fill: C.dim}) +
      (s > 0 ? fade(s === 1 ? seg(p, .15, .3) : 1 - seg(p, 0, .15), path(`M ${r1(leadX + 4)} 176 l -8 5 M ${r1(leadX + 12)} 178 l 0 9 M ${r1(leadX + 22)} 176 l 8 5`, {stroke: C.rose, sw: 2.6})) : '') +
      runner(leadX, 168, C.amber, t * 7, 58 * trip) +
      (s === 2 ? runner(newX, 178, C.teal, t * 7 + .5) : '') +
      star(leadX + 9 + (272 - leadX) * crown, 50 + 10 * crown - hop(crown, 14), 10);
  },

  // Three ways to tell the helper something: words, a picture, a sound.
  multimodal(s, p) {
    const slot = [180, 232, 284], from = [[66, 62], [84, 89], [100, 92]];
    const arrive = [s === 0 ? ease(seg(p, .45, .9)) : 1, s === 1 ? ease(seg(p, .5, .9)) : s > 1 ? 1 : 0, s === 2 ? ease(seg(p, .35, .75)) : 0], done = s === 2 && p > .82;
    const picture = () => paper(-15, -13, 30, 26) + path('M -8 9 v -9 l 7 -6 l 7 6 v 9 z', {stroke: C.paperInk, sw: 1.8}) + circle(9, -7, 2.6, {fill: C.amberDeep});
    const icons = [() => scribble(-13, -8, [26, 18, 24], {color: C.ink, gap: 8}), picture, () => note(-1, 0, C.amber, 1.4)];
    const tiles = icons.map((icon, i) => arrive[i] <= 0 ? '' : fade(seg(arrive[i], .8, 1), rect(slot[i] - 22, 22, 44, 44, {fill: C.panel2, stroke: done ? C.sage : C.line, r: 9})) +
      g(icon(), {x: from[i][0] + (slot[i] - from[i][0]) * arrive[i], y: from[i][1] + (44 - from[i][1]) * arrive[i] - hop(arrive[i], 18)}) + (done ? check(slot[i], 79, 13) : '')).join('');
    const showing = s === 1 ? seg(p, .15, .4) : s === 2 ? 1 - seg(p, 0, .2) : 0, playing = s === 2 ? seg(p, .15, .35) : 0;
    return ground(172) + person(44, 172, {arm: s === 0 ? '' : 'up'}) + robot(232, 172, {mood: done ? 'sure' : 'happy'}) +
      // words
      fade(s === 0 ? seg(p, 0, .3) : s === 1 ? 1 - seg(p, 0, .25) : 0, bubble(16, 34, 100, 56, {tail: 24}) + scribble(30, 50, [70, 52, 62], {color: C.ink, gap: 12, sw: 3})) +
      // a picture held up
      fade(showing, glow(84, 89, 40, C.amber, .16) + g(picture(), {x: 84, y: 89, scale: 2})) +
      // a sound
      fade(playing, rect(56, 98, 22, 28, {fill: C.dim, stroke: 'none', r: 5}) + circle(67, 112, 6.5, {fill: C.floor}) + circle(67, 112, 2.5, {fill: C.dim}) +
        path('M 85 102 q 7 10 0 20', {stroke: C.amber, sw: 2.6}) + path('M 93 96 q 11 16 0 32', {stroke: C.amber, sw: 2.6}) + note(112, 78 - 4 * pulse(p * 3 % 1), C.amber, 1.2)) +
      tiles;
  },

  // A song on the radio can only be heard; a song you were given plays on your own computer.
  'open-weights'(s, p) {
    const t = s + p, got = s === 1 ? ease(seg(p, .15, .75)) : s === 2 ? 1 : 0, radioOn = s === 2 ? 1 - seg(p, 0, .3) : 1, mine = s === 2 ? seg(p, .1, .4) : 0;
    const notes = (x, y, color, strength) => strength <= 0 ? '' : [0, 1, 2].map((i) => { const u = (t * 1.3 + i / 3) % 1; return fade(strength * pulse(u), note(x + i * 24 - 24 + Math.sin(u * 6 + i * 2) * 6, y - u * 62, color, 1.4)); }).join('');
    const disc = (x, y, turn) => circle(x, y, 26, {fill: C.panel2, stroke: C.ink, sw: 2}) + circle(x, y, 18, {fill: 'none', stroke: C.faint, sw: 1}) + circle(x, y, 11, {fill: C.amber}) + g(note(0, -1, C.floor, .62), {x, y, rotate: turn});
    return ground(168) +
      // the radio: you can listen, but there is nothing to keep
      fade(.45 + .55 * radioOn, rect(24, 100, 116, 68, {fill: C.panel2, stroke: C.dim, r: 10, sw: 2}) + circle(60, 134, 23, {fill: C.floor, stroke: C.dim}) + circle(60, 134, 9, {fill: C.dim}) +
        rect(92, 112, 36, 13, {fill: C.floor, stroke: C.line, r: 3, sw: 1}) + line(104, 113, 104, 124, {stroke: radioOn > .5 ? C.amber : C.faint, sw: 2}) + circle(101, 146, 7, {fill: C.dim}) + circle(121, 146, 7, {fill: C.dim}) +
        line(120, 100, 142, 56, {stroke: C.dim, sw: 2.5}) + circle(142, 56, 3.2, {fill: C.dim})) +
      notes(64, 92, C.amber, s === 0 ? 1 : s === 1 ? 1 - .55 * seg(p, 0, .3) : .45 * radioOn) +
      // your own computer
      screen(184, 84, 114, 76, {stand: true}) +
      fade(1 - got, circle(241, 122, 26, {fill: 'none', stroke: C.line, sw: 1.5, dash: '4 4'})) +
      (s === 1 ? line(241, -4, 241, mix(-4, 74, seg(p, .15, .6)), {stroke: C.amber, sw: 2, dash: '3 5'}) : s === 2 ? fade(1 - seg(p, 0, .2), line(241, -4, 241, 74, {stroke: C.amber, sw: 2, dash: '3 5'})) : '') +
      (s === 1 ? glow(241, 122, 40 * pulse(p, .6, 1) + 30 * seg(p, .7, 1), C.amber, .16) : '') +
      (got > 0 ? disc(241, -30 + 152 * got, s === 2 ? p * 720 : 0) : '') +
      notes(241, 76, C.amber, mine) + (s === 2 && p > .4 ? sparkle(292, 90, p) : '');
  },

  // A helper happily points the way to a shop that is not there.
  hallucinations(s, p) {
    const asked = s === 0 ? seg(p, .1, .4) : s === 1 ? 1 - seg(p, 0, .3) : 0, told = on(s, p, 1), walk = s === 2 ? ease(seg(p, 0, .55)) : 0, empty = s === 2 ? seg(p, .5, .75) : 0;
    const cloudlet = (x, y) => path(`M ${x} ${y} h 44 a 9 9 0 0 0 -6 -15 a 14 14 0 0 0 -26 -3 a 10 10 0 0 0 -12 18 z`, {stroke: C.line, sw: 1.5});
    return ground(172) + cloudlet(232, 36) + cloudlet(266, 62) +
      // the lot where the shop should be
      fade(empty, shop(250, 108, 56, 64, {ghost: true}) + label(278, 100, '?', {size: 26, fill: C.rose, weight: 700, keep: true})) +
      // the signpost the helper points along
      fade(s === 1 ? seg(p, .3, .6) : s === 2 ? 1 : 0, line(186, 172, 186, 96, {stroke: C.dim, sw: 4}) + `<path d="M 170 98 h 34 l 12 11 l -12 11 h -34 z" fill="${C.amber}"/>`) +
      robot(138, 172, {mood: s === 0 ? 'happy' : 'sure', arm: s === 0 ? '' : 'out'}) +
      fade(told, bubble(124, 14, 100, 58, {tail: 14, stroke: C.amber}) + arrow(136, 44, 168, 44, {sw: 3}) + shop(178, 24, 36, 38)) +
      person(70 + 160 * walk, 172 - (walk > 0 && walk < 1 ? Math.abs(Math.sin(p * 30)) * 1.5 : 0)) +
      fade(asked, bubble(40, 20, 92, 60, {tail: 24}) + shop(52, 30, 42, 42) + question(114, 62, 28));
  },

  // A vague note leaves the helper guessing; a clear note gets exactly the right drawing.
  prompt(s, p) {
    const vague = s === 0 ? 1 : s === 1 ? 1 - seg(p, 0, .3) : 0, clear = s === 1 ? ease(seg(p, .25, .6)) : s === 2 ? 1 : 0, guess = s === 0 ? 1 : s === 1 ? 1 - seg(p, 0, .25) : 0;
    const slice = (x, y, turn) => g(`<path d="M -16 0 A 16 16 0 0 0 16 0 Z" fill="${C.rose}"/><path d="M -12 0 A 12 12 0 0 0 12 0 Z" fill="${C.paper}"/>` + fade(.3, `<path d="M -12 0 A 12 12 0 0 0 12 0 Z" fill="${C.amber}"/>`) + circle(-3, 4.5, 1.4, {fill: C.paperInk}) + circle(3, 4.5, 1.4, {fill: C.paperInk}), {x, y, rotate: turn, scale: .92});
    // three dim guesses for "food": bread, juice, a carrot
    const guesses = [`<path d="M 240 62 v -8 q 0 -8 13 -8 q 13 0 13 8 v 8 z" fill="${C.amber}"/>`, rect(278, 44, 15, 20, {fill: C.sky, stroke: 'none', r: 2}) + line(288, 44, 291, 37, {stroke: C.dim, sw: 2}),
      `<path d="M 252 84 l 30 8 l -30 8 z" fill="${C.amberDeep}"/>` + path('M 252 92 l -8 -5 M 252 92 l -9 3', {stroke: C.teal, sw: 2.4})];
    return ground(172) + person(30, 172, {arm: 'out'}) +
      // the note: first one scribble, then a red apple with cut lines and a knife
      g(fade(vague, paper(58, 52, 72, 88, {r: 5}) + path('M 72 96 q 6 -11 12 0 t 12 0 t 12 0 t 10 0', {stroke: C.dim, sw: 3})), {y: s === 1 ? 14 * seg(p, 0, .3) : 0}) +
      fade(clear, glow(94, 96, 56 + 5 * pulse(p * 2 % 1), C.amber, s === 1 ? .16 : .16 * (1 - seg(p, 0, .2))) + paper(58, 52, 72, 88, {r: 5}) + circle(94, 88, 19, {fill: C.rose}) + path('M 94 69 q 3 -9 10 -9', {stroke: C.teal, sw: 3}) +
        [-9, 0, 9].map((dx) => line(94 + dx, 64, 94 + dx, 112, {stroke: C.paper, sw: 2, dash: '4 3'})).join('') +
        rect(68, 120, 16, 7, {fill: C.amberDeep, stroke: 'none', r: 2}) + `<path d="M 84 120 h 34 q -6 9 -34 7 z" fill="${C.dim}"/>`) +
      // the helper and its easel
      line(246, 112, 238, 172, {stroke: C.dim, sw: 3}) + line(292, 112, 300, 172, {stroke: C.dim, sw: 3}) + paper(232, 30, 74, 84, {r: 4}) +
      guesses.map((d, i) => fade(.55 * guess * (s === 0 ? seg(p, .15 + i * .2, .35 + i * .2) : 1), d)).join('') +
      robot(196, 172, {mood: s === 0 ? 'puzzled' : s === 2 && p > .7 ? 'sure' : 'happy', arm: s === 2 ? 'out' : ''}) + fade(guess, question(196, 90, 24)) +
      (s === 2 ? [[252, 50, -14], [286, 56, 12], [269, 86, 2]].map(([x, y, turn], i) => fade(seg(p, .1 + i * .2, .3 + i * .2), slice(x, y, turn))).join('') +
        fade(seg(p, .75, .9), g(check(0, 0, 18), {x: 214, y: 56})) + (p > .75 ? sparkle(214, 56, seg(p, .75, 1)) : '') : '');
  },

  // The app hands the helper a rule card before you walk in; you never see the card.
  'system-prompts'(s, p) {
    const given = s === 0 ? ease(seg(p, .35, .85)) : 1, hide = s === 1 ? seg(p, 0, .3) : s > 1 ? 1 : 0, leave = s === 1 ? ease(seg(p, 0, .35)) : s > 1 ? 1 : 0;
    const door = s === 1 ? ease(seg(p, 0, .15)) : s > 1 ? 1 : 0, arrive = s === 1 ? ease(seg(p, .1, .6)) : s > 1 ? 1 : 0, asked = s === 1 ? seg(p, .6, .85) : s > 1 ? 1 : 0, answer = s === 2 ? ease(seg(p, .15, .5)) : 0;
    // the rule: a star and two short lines
    const rule = (ink, starColor) => star(-12, 0, 7.5, starColor) + line(-1, -5, 15, -5, {stroke: ink, sw: 3}) + line(-1, 5, 11, 5, {stroke: ink, sw: 3});
    return ground(172) +
      // the door you come in through
      rect(12, 84, 44, 88, {fill: C.floor, stroke: C.dim, r: 3}) + rect(12, 84, 44 - 34 * door, 88, {fill: C.panel2, stroke: C.dim, r: 3}) + circle(49 - 34 * door, 130, 2.6, {fill: C.dim}) +
      // the rule card, later tucked out of sight behind the helper
      fade(hide, (s === 2 ? glow(206, 136, 30 * pulse(p * 2 % 1), C.amber, .2) : '') + rect(180, 118, 46, 36, {fill: C.panel, stroke: C.amber, r: 4, sw: 2, dash: '4 4'}) + fade(.7, g(rule(C.dim, C.amber), {x: 206, y: 136}))) +
      robot(170, 172, {mood: answer > .5 ? 'sure' : 'happy'}) +
      fade((s === 0 ? seg(p, 0, .3) : 1) * (1 - hide), glow(262 - 59 * given, 124 + 12 * given - hop(given, 26), 32, C.amber, .2) +
        g(rect(-23, -18, 46, 36, {fill: C.paper, stroke: C.amber, r: 4, sw: 2.5}) + rule(C.paperInk, C.amberDeep), {x: 262 - 59 * given, y: 124 + 12 * given - hop(given, 26)})) +
      fade(1 - leave, person(290 + 40 * leave, 172, {color: C.violet, arm: s === 0 ? 'out' : '', flip: true})) +
      // you arrive and ask
      fade(s === 1 ? seg(p, .05, .2) : s > 1 ? 1 : 0, person(34 + 52 * arrive, 172 - (arrive > 0 && arrive < 1 ? Math.abs(Math.sin(p * 30)) * 1.5 : 0))) +
      fade(asked, bubble(46, 38, 60, 48, {tail: 34}) + question(76, 73, 28)) +
      fade(answer, bubble(118, 14, 108, 54, {tail: 47, stroke: C.amber}) + g(rule(C.ink, C.amber), {x: 168, y: 41, scale: 1.7}));
  },

  // A badge at the club door: the guard checks it, and only the badge holder gets in.
  'api-keys'(s, p) {
    const show = s === 0 ? ease(seg(p, .2, .7)) : 1, look = s === 1 ? seg(p, 0, .2) : s === 2 ? 1 - seg(p, 0, .15) : 0, ok = s === 1 ? seg(p, .6, .8) : s === 2 ? 1 - seg(p, 0, .2) : 0;
    const open = s === 2 ? ease(seg(p, 0, .3)) : 0, walk = s === 2 ? ease(seg(p, .2, .8)) : 0, other = s === 2 ? ease(seg(p, .3, .75)) : 0, stopped = s === 2 ? seg(p, .75, .9) : 0;
    const ax = 100 + 168 * walk, bx = -40 + 104 * other, step = (v) => v > 0 && v < 1 ? Math.abs(Math.sin(p * 30)) * 1.5 : 0;
    const badgeX = ax + 52 - 30 * walk, badgeY = 150 - 38 * show + 34 * walk, mx = 152 + Math.sin(p * 10) * 5 * (1 - ok);
    return ground(172) +
      // the club door
      rect(232, 48, 72, 124, {fill: C.panel, stroke: C.dim, r: 5, sw: 2}) + rect(238, 54, 60, 118, {fill: C.floor, stroke: 'none', r: 3}) + fade(.3 * open, rect(238, 54, 60, 118, {fill: C.amber, stroke: 'none', r: 3})) +
      rect(238 + 50 * open, 54, 60 - 50 * open, 118, {fill: C.panel2, stroke: C.line, r: 3}) + circle(246 + 46 * open, 116, 3, {fill: C.dim}) +
      // the guard, with a cap
      person(200, 172, {color: C.ink, arm: s === 1 || stopped > 0 ? 'out' : '', flip: true}) + `<path d="M 188 115 q 12 -16 24 0 z" fill="${C.faint}"/>` + line(183, 115, 198, 115, {stroke: C.faint, sw: 3.5}) +
      // a second computer with no badge
      (s === 2 ? compy(bx, 172 - step(other), {color: C.rose, sad: true}) + fade(stopped, g(cross(0, 0, 16), {x: 64, y: 78})) : '') +
      // the computer with the badge
      compy(ax, 172 - step(walk)) + line(ax + 30, 134, badgeX - 4, badgeY + 8, {stroke: C.teal, sw: 5}) +
      glow(badgeX, badgeY, 32 * show, C.amber, s === 0 ? .2 : s === 1 ? .2 * (1 - seg(p, 0, .2)) : 0) + badge(badgeX, badgeY, 1.5) +
      fade(look, circle(mx, 112, 19, {fill: 'none', stroke: C.ink, sw: 3}) + line(mx + 13, 126, 175, 141, {sw: 4.5})) +
      fade(ok, glow(152, 68, 19, C.sage, .2) + g(check(0, 0, 22), {x: 152, y: 70}));
  },

  // The word "bat" looks at "hit" and "ball" to work out which bat it is.
  attention(s, p) {
    const clue = s === 1 ? seg(p, 0, .3) : s > 1 ? 1 : 0, link = (a, b) => s === 1 ? seg(p, a, b) : s > 1 ? 1 : 0, chosen = on(s, p, 2);
    const tile = (cx, word, lit, opacity = 1) => fade(opacity, rect(cx - 34, 106, 68, 40, {fill: C.panel2, stroke: lit ? C.amber : C.line, r: 8, sw: lit ? 2.5 : 1.5}) + label(cx, 133, word, {size: 19, keep: true}));
    const wing = 'M -5 -5 Q -18 -22 -42 -13 Q -33 -6 -31 7 Q -25 -2 -19 7 Q -12 0 -6 9 Z';
    const flyingBat = g(`<path d="${wing}" fill="${C.violet}"/>` + g(`<path d="${wing}" fill="${C.violet}" transform="scale(-1 1)"/>`) + ellipse(0, 2, 7.5, 11, {fill: C.violet}) + `<path d="M -6 -6 l 1 -9 l 5 6 l 5 -6 l 1 9 z" fill="${C.violet}"/>` + circle(-3, -1, 1.6, {fill: C.floor}) + circle(3, -1, 1.6, {fill: C.floor}), {x: 92, y: 50, scale: 1.15});
    const gameBat = g(`<path d="M -34 -3 L 6 -7 Q 32 -9 34 0 Q 32 9 6 7 L -34 3 Z" fill="${C.amber}"/>` + rect(-39, -5.5, 6, 11, {fill: C.amberDeep, stroke: 'none', r: 2}) + line(-28, 0, -14, 0, {stroke: C.amberDeep, sw: 5}), {x: 222, y: 50, rotate: -32}) +
      circle(264, 64, 9, {fill: C.paper}) + path('M 258 59 q 5 5 2 12', {stroke: C.rose, sw: 1.6});
    return bubble(28, 8, 268, 80, {tail: 225}) +
      fade(1 - .8 * chosen, flyingBat) + fade(chosen, rect(176, 15, 112, 66, {fill: 'none', stroke: C.amber, r: 8, sw: 2.5})) + gameBat +
      fade(1 - chosen, question(160, 60, 30)) + fade(chosen, g(check(0, 0, 16), {x: 194, y: 31})) +
      // the links from "bat" to its clue words
      fade(link(.3, .55), path('M 258 148 Q 209 184 160 148', {stroke: C.amber, sw: 3}) + circle(160, 149, 4, {fill: C.amber})) +
      fade(link(.55, .8), path('M 258 148 Q 160 208 62 148', {stroke: C.amber, sw: 3}) + circle(62, 149, 4, {fill: C.amber})) + fade(link(.3, .55), circle(258, 149, 4, {fill: C.amber})) +
      tile(62, 'hit', link(.55, .8) >= 1, .3 + .7 * clue) + tile(160, 'ball', link(.3, .55) >= 1, .3 + .7 * clue) + tile(258, 'bat', true);
  },

  // A dial for surprise: low gives the usual words, high gives playful ones; both can be wrong.
  temperature(s, p) {
    const angle = s === 0 ? mix(0, -110, seg(p, 0, .5)) : s === 1 ? mix(-110, 110, seg(p, 0, .5)) : 110 * Math.cos(1.5 * Math.PI * p), rad = angle * Math.PI / 180;
    const usual = (i) => s === 0 ? seg(p, .45 + i * .1, .6 + i * .1) : 1, playful = (i) => s === 1 ? seg(p, .5 + i * .1, .65 + i * .1) : s > 1 ? 1 : 0;
    const dimmed = s === 1 ? 1 - .6 * seg(p, 0, .3) : s === 2 ? .4 + .6 * seg(p, 0, .2) : 1, wrong = s === 2 ? seg(p, .3, .5) : 0;
    const wrongMark = (x, y) => path(`M ${x - 7} ${y - 7} l 14 14 M ${x + 7} ${y - 7} l -14 14`, {stroke: C.floor, sw: 7}) + cross(x, y, 14);
    const shapes = [(x, y) => star(x, y, 12, C.amber), (x, y) => circle(x, y, 9.5, {fill: C.rose}), (x, y) => `<path d="M ${r1(x - 11)} ${r1(y + 9)} l 11 -19 l 11 19 z" fill="${C.teal}"/>`, (x, y) => g(rect(-9, -9, 18, 18, {fill: C.violet, stroke: 'none', r: 4}), {x, y, rotate: 18})];
    return ground(172) +
      // the dial box
      rect(14, 40, 108, 132, {fill: C.panel, stroke: C.line, r: 12}) +
      [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const a = (-120 + i * 30) * Math.PI / 180, len = 4 + i * 1.2; return line(68 + Math.sin(a) * 42, 104 - Math.cos(a) * 42, 68 + Math.sin(a) * (42 + len), 104 - Math.cos(a) * (42 + len), {stroke: i > 4 ? C.amber : C.dim, sw: 2 + i * .25}); }).join('') +
      circle(68, 104, 35, {fill: C.panel2, stroke: C.dim, sw: 2}) + line(68, 104, 68 + Math.sin(rad) * 28, 104 - Math.cos(rad) * 28, {stroke: C.amber, sw: 5}) + circle(68, 104, 5, {fill: C.amber}) +
      robot(236, 172) +
      // the usual words: one plain row
      fade(dimmed * (s === 0 ? seg(p, .3, .45) : 1), bubble(136, 46, 170, 36, {tail: 95}) + [0, 1, 2, 3].map((i) => fade(usual(i), rect(148 + i * 39, 55, 30, 18, {fill: C.dim, stroke: 'none', r: 5}))).join('') + fade(wrong, wrongMark(241, 64))) +
      // the playful words: mixed shapes
      fade(s === 1 ? seg(p, .35, .5) : s > 1 ? 1 : 0, bubble(136, 4, 170, 36, {tail: null}) + shapes.map((draw, i) => fade(playful(i), draw(163 + i * 39, 22 - (s === 1 ? Math.abs(Math.sin(p * 14 + i * 1.3)) * 3 * (1 - seg(p, .9, 1)) : 0)))).join('') + fade(wrong, wrongMark(241, 22)));
  }
};
