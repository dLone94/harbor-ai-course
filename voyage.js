// The homepage voyage: one question followed through four steps by a field of particles.
// It is a teaching picture, not a trace of a real model. The pieces, numbers, network and
// percentages are prepared examples, and nothing here calls an AI service.
//
// One WebGL particle system holds four target shapes (the question as text, one tile per
// piece, a small network, the lessons as clusters). The vertex shader blends every particle
// between its four targets as the reader scrolls, so the GPU does all the moving.
import {t, currentLanguage} from './i18n.js';

const SANS = "'Geist','Harbor Sans',system-ui,sans-serif";
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const smooth = t => t * t * (3 - 2 * t);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const VERTEX = `
attribute vec3 aA; attribute vec3 aB; attribute vec3 aC; attribute vec3 aC2; attribute vec3 aD;
attribute vec4 aPal; attribute vec4 aSeed;
uniform float uBeat, uTime, uIntro, uScale, uSize, uDpr, uAspect, uF;
uniform vec3 uOffset, uPtr; uniform mat3 uRot; uniform vec3 uPal[10]; uniform vec4 uAlpha; uniform vec4 uSz;
varying vec3 vCol; varying float vA;
float ease(float t){ return t*t*(3.-2.*t); }
void main(){
  float st = aSeed.x * .4;
  float t0 = ease(clamp((uBeat - st) / .6, 0., 1.));
  float t1 = ease(clamp((uBeat - 1. - st) / .6, 0., 1.));
  float t2 = ease(clamp((uBeat - 2. - st) / .6, 0., 1.));
  float fl = fract(aSeed.y + uTime * (.05 + aSeed.z * .13));
  vec3 p = mix(mix(mix(aA, aB, t0), mix(aC, aC2, fl), t1), aD, t2);
  vec3 c = mix(mix(mix(uPal[int(aPal.x)], uPal[int(aPal.y)], t0), uPal[int(aPal.z)], t1), uPal[int(aPal.w)], t2);
  float al = mix(mix(mix(uAlpha.x, uAlpha.y, t0), uAlpha.z, t1), uAlpha.w, t2);
  float sz = mix(mix(mix(uSz.x, uSz.y, t0), uSz.z, t1), uSz.w, t2);
  // between two shapes the particles swing out before they settle
  float fly = sin(t0 * 3.14159) + sin(t1 * 3.14159) + sin(t2 * 3.14159);
  vec3 n = vec3(sin(aSeed.y * 37. + uTime * .7), cos(aSeed.z * 53. + uTime * .6), sin(aSeed.x * 71. + uTime * .5));
  p += n * fly * .6;
  p += .011 * vec3(sin(uTime * 1.3 + aSeed.y * 40.), cos(uTime * 1.1 + aSeed.z * 40.), sin(uTime * .9 + aSeed.x * 40.));
  // particles travelling along a network connection get a bright head
  float head = t1 * (1. - t2) * step(.0001, distance(aC, aC2)) * pow(fl, 6.) * 2.2;
  // first load: everything flies in from a wide cloud
  float it = ease(clamp((uIntro * 1.5 - aSeed.w * .5), 0., 1.));
  vec3 cloud = (vec3(aSeed.y, aSeed.z, aSeed.x) - .5) * vec3(12., 8., 10.);
  p = mix(cloud, p, it);
  p = uRot * p; p = p * uScale + uOffset;
  // a gentle ripple away from the pointer
  vec2 d = p.xy - uPtr.xy; float f = exp(-dot(d, d) / .05) * uPtr.z;
  p.xy += normalize(d + vec2(.0001)) * f * .1; p.z += f * .3;
  float w = 6. - p.z;
  gl_Position = vec4(uF / uAspect * p.x, uF * p.y, -.1 * w, w);
  float depth = 6. / w;
  gl_PointSize = uSize * sz * (.55 + aSeed.w * .9) * depth * uDpr * (1. + head * .5 + f * .8);
  vCol = c * (1. + head + f * 1.2);
  vA = al * clamp(depth * depth, .3, 1.7) * (.35 + .65 * it);
}`;
const FRAGMENT = `
precision mediump float; varying vec3 vCol; varying float vA;
void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., 0., d); a = a * a * a; gl_FragColor = vec4(vCol * a * vA, 1.); }`;

const PALETTE = [[.80, .86, 1], [.55, .48, 1], [.24, .84, .96], [.71, .95, .42], [1, .48, .76], [1, .78, .34], [.36, .55, 1], [.37, .92, .83], [.77, .71, .99], [.99, .64, .69]];
const PIECE_COLORS = [1, 2, 3, 4, 5, 6], CHAPTER_COLORS = [7, 6, 8, 5, 9];
const cssColor = (index, alpha) => `rgba(${PALETTE[index].map(v => Math.round(v * 255)).join(',')},${alpha ?? 1})`;
// The example question in each interface language, already cut into six teaching pieces
// ([text, row, joins the previous piece]), and three guesses for the first word of the answer.
const EXAMPLES = {
  en: {pieces: [['How', 0], ['does', 0], ['AI', 0], ['actually', 1], ['work', 1], ['?', 1, true]], guesses: [['It', 64, 5], ['AI', 22, 3], ['Well', 14, 4]], quote: ['“', '”']},
  bg: {pieces: [['Как', 0], ['всъщ', 0], ['ност', 0, true], ['работи', 1], ['ИИ', 1], ['?', 1, true]], guesses: [['Той', 64, 5], ['ИИ', 22, 3], ['Ами', 14, 4]], quote: ['„', '“']}
};
const example = () => EXAMPLES[currentLanguage()] || EXAMPLES.en;
const PIECE_IDS = [2437, 1587, 9552, 3604, 990, 30];
const LAYERS = [6, 8, 8, 8, 3];
// Roughly how far each of the four shapes reaches above and below its centre, in scene units.
const EXTENT = [.8, .8, 1.5, 1.75];
const STEPS = ['The question', 'Tokens', 'The model', 'Meaning'];
let playedIntro = false;

export function voyageMarkup({next, pathId, started, total}) {
  const beat = (index, body) => `<div class="voyage-beat" data-voyage-beat="${index}">${body}</div>`;
  return `<section class="voyage" aria-label="How an AI answers a question, in four steps" data-reduced="false" data-step="0">
    <div class="voyage-track"><div class="voyage-stage">
      <div class="voyage-glow voyage-glow-a" aria-hidden="true"></div><div class="voyage-glow voyage-glow-b" aria-hidden="true"></div>
      <canvas class="voyage-canvas" aria-hidden="true"></canvas>
      <div class="voyage-labels" aria-hidden="true" data-no-translate></div>
      <div class="voyage-copy">
        ${beat(0, `<p class="voyage-eyebrow">A free field guide to AI · ${total} short lessons</p><h1 class="voyage-title">See how AI really works.</h1><p class="voyage-text">Follow one question through the machine. Every point of light you see is part of it.</p><div class="voyage-actions"><a class="voyage-cta" href="#lesson/${esc(next)}" data-path="${esc(pathId)}">${started ? 'Continue learning' : 'Start learning'} <span class="voyage-arrow" aria-hidden="true">→</span></a><button type="button" class="voyage-link" data-voyage-go="1">Follow the question ↓</button></div><p class="voyage-assurance">No account. No paid AI calls. Progress stays on this browser.</p>`)}
        ${beat(1, `<p class="voyage-eyebrow">01 · Tokens</p><h2 class="voyage-title">First, it is cut into pieces.</h2><p class="voyage-text">A model never sees your sentence. It sees small pieces called tokens, and every piece becomes a number.</p><a class="voyage-link" href="#lesson/tokens" data-path="essentials">Lesson: Tokens →</a>`)}
        ${beat(2, `<p class="voyage-eyebrow">02 · The model</p><h2 class="voyage-title">Then it runs through the network.</h2><p class="voyage-text">Learned numbers weigh every piece against the others and score what could come next. The best scores become the first word of the answer.</p><a class="voyage-link" href="#lesson/llm" data-path="essentials">Lesson: What a language model is →</a>`)}
        ${beat(3, `<p class="voyage-eyebrow">03 · Meaning</p><h2 class="voyage-title">Every idea has a place.</h2><p class="voyage-text">To an AI, related ideas sit close together. Harbor’s ${total} lessons are laid out the same way. Pick any point.</p><div class="voyage-card" aria-hidden="true" data-no-translate><p class="voyage-card-meta" data-voyage-card="meta"></p><p class="voyage-card-title" data-voyage-card="title"></p><p class="voyage-card-hook" data-voyage-card="hook"></p></div><a class="voyage-cta voyage-cta-plain" href="#concepts" data-browse>Open all ${total} lessons <span class="voyage-arrow" aria-hidden="true">→</span></a>`)}
      </div>
      <nav class="voyage-rail" aria-label="Steps of the story">${STEPS.map((name, i) => `<button type="button" class="voyage-dot" data-voyage-go="${i}" aria-label="Step ${i + 1}: ${name}"${i ? '' : ' aria-current="step"'}><span></span></button>`).join('')}<button type="button" class="voyage-tour" data-voyage-tour aria-pressed="false" aria-label="Play the tour" title="Play the tour">▶</button></nav>
      <p class="voyage-hint" aria-hidden="true"><span>Scroll</span><span class="voyage-hint-arrow">↓</span></p>
    </div></div>
    <div class="voyage-outro" aria-hidden="true"></div>
  </section>`;
}

function createEngine(root, {lessons, chapters, isReduced, lift, signal}) {
  const track = root.querySelector('.voyage-track'), stage = root.querySelector('.voyage-stage'), canvas = root.querySelector('.voyage-canvas'), labels = root.querySelector('.voyage-labels');
  const copy = root.querySelector('.voyage-copy'), card = root.querySelector('.voyage-card'), hint = root.querySelector('.voyage-hint'), tourButton = root.querySelector('[data-voyage-tour]');
  const gl = canvas.getContext('webgl', {antialias: false, alpha: false, powerPreference: 'high-performance'});
  if (!gl) return null;
  const {pieces: PIECES, guesses: GUESSES, quote} = example();
  const shader = (type, source) => { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); return s; };
  const program = gl.createProgram(); gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX)); gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT)); gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const U = {}; ['uBeat', 'uTime', 'uIntro', 'uScale', 'uSize', 'uDpr', 'uAspect', 'uF', 'uOffset', 'uPtr', 'uRot', 'uAlpha', 'uSz'].forEach(name => { U[name] = gl.getUniformLocation(program, name); });
  gl.uniform3fv(gl.getUniformLocation(program, 'uPal[0]'), new Float32Array(PALETTE.flat()));
  gl.uniform4f(U.uAlpha, .95, .6, .55, .6); gl.uniform4f(U.uSz, 1.35, 1.05, 1, 1.2);
  gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 1);

  const small = stage.clientWidth < 700 || (navigator.hardwareConcurrency || 8) <= 4;
  const N = small ? 18000 : 38000, R = Math.random, gauss = () => (R() + R() + R() + R() - 2) * .87;
  const A = new Float32Array(N * 3), B = new Float32Array(N * 3), C = new Float32Array(N * 3), C2 = new Float32Array(N * 3), D = new Float32Array(N * 3), Pal = new Float32Array(N * 4), Seed = new Float32Array(N * 4);
  const put = (array, i, x, y, z) => { array[i * 3] = x; array[i * 3 + 1] = y; array[i * 3 + 2] = z; };

  // Shape 1: the question as text, sampled from a hidden 2D canvas.
  const TW = 1400, TH = 520, FONT = 168, SX = 5.2 / TW;
  const textCanvas = document.createElement('canvas'); textCanvas.width = TW; textCanvas.height = TH;
  const text = textCanvas.getContext('2d'); text.font = `700 ${FONT}px ${SANS}`; text.textBaseline = 'middle'; text.fillStyle = '#fff';
  const space = text.measureText(' ').width, items = PIECES.map(([t, row, glue]) => ({t, row, glue: Boolean(glue), w: text.measureText(t).width}));
  [0, 1].forEach(row => {
    const line = items.filter(item => item.row === row), total = line.reduce((sum, item, k) => sum + item.w + (k && !item.glue ? space : 0), 0); let x = (TW - total) / 2;
    line.forEach((item, k) => { if (k && !item.glue) x += space; item.x0 = x; item.x1 = x + item.w; text.fillText(item.t, x, TH / 2 + (row ? .58 : -.58) * FONT); x += item.w; });
  });
  const image = text.getImageData(0, 0, TW, TH).data, pixels = [];
  for (let y = 0; y < TH; y += 2) for (let x = 0; x < TW; x += 2) if (image[(y * TW + x) * 4 + 3] > 120) {
    const row = y < TH / 2 ? 0 : 1; let who = 0, best = Infinity;
    items.forEach((item, k) => { if (item.row !== row) return; const distance = x < item.x0 ? item.x0 - x : x > item.x1 ? x - item.x1 : 0; if (distance < best) { best = distance; who = k; } });
    pixels.push(x, y, who);
  }
  if (!pixels.length) return null;

  // Shape 2: one rounded tile per piece, in the same two rows.
  const TILE_H = FONT * SX * .9, GAP = .13;
  [0, 1].forEach(row => { const line = items.filter(item => item.row === row); line.forEach(item => { item.tw = Math.max(.5, item.w * SX + .26); }); const total = line.reduce((sum, item) => sum + item.tw, 0) + GAP * (line.length - 1); let x = -total / 2; line.forEach(item => { item.tx = x + item.tw / 2; item.ty = (row ? -1 : 1) * (TILE_H / 2 + GAP / 2); x += item.tw + GAP; }); });
  const onTile = item => { // a point on the tile's rounded outline, or somewhere inside it
    const w = item.tw, h = TILE_H, r = .11;
    if (R() < .42) return [item.tx + (R() - .5) * (w - .05), item.ty + (R() - .5) * (h - .05)];
    const sw = w - 2 * r, sh = h - 2 * r, arc = Math.PI * r / 2; let u = R() * (2 * sw + 2 * sh + 4 * arc);
    const corner = (cx, cy, from) => { const angle = from - (u / arc) * Math.PI / 2; return [item.tx + cx + Math.cos(angle) * r, item.ty + cy + Math.sin(angle) * r]; };
    if (u < sw) return [item.tx - sw / 2 + u, item.ty + h / 2]; u -= sw;
    if (u < arc) return corner(sw / 2, sh / 2, Math.PI / 2); u -= arc;
    if (u < sh) return [item.tx + w / 2, item.ty + sh / 2 - u]; u -= sh;
    if (u < arc) return corner(sw / 2, -sh / 2, 0); u -= arc;
    if (u < sw) return [item.tx + sw / 2 - u, item.ty - h / 2]; u -= sw;
    if (u < arc) return corner(-sw / 2, -sh / 2, -Math.PI / 2); u -= arc;
    if (u < sh) return [item.tx - w / 2, item.ty - sh / 2 + u]; u -= sh;
    return corner(-sw / 2, sh / 2, Math.PI);
  };

  // Shape 3: a small network. Six inputs (the pieces), three outputs (the guesses).
  const nodes = []; LAYERS.forEach((count, layer) => { for (let k = 0; k < count; k++) nodes.push({layer, k, x: -2.3 + layer * 1.05, y: -(k - (count - 1) / 2) * (layer === 4 ? .72 : 2.9 / count), z: layer === 0 || layer === 4 ? 0 : (R() - .5) * 1.1}); });
  const first = LAYERS.map((count, layer) => LAYERS.slice(0, layer).reduce((a, b) => a + b, 0)), edges = [];
  for (let layer = 0; layer < LAYERS.length - 1; layer++) for (let a = 0; a < LAYERS[layer]; a++) for (let b = 0; b < LAYERS[layer + 1]; b++) edges.push([first[layer] + a, first[layer + 1] + b]);
  const nodeColor = node => node.layer === 0 ? PIECE_COLORS[node.k] : node.layer === 4 ? GUESSES[node.k][2] : node.k % 2 ? 1 : 6;

  // Shape 4: the lessons as clusters, grouped by chapter. Positions are seeded so they never jump.
  const seeded = seed => { let x = seed >>> 0; return () => (x = (x * 1664525 + 1013904223) >>> 0) / 4294967296; };
  const centers = [[-1.05, .42, .25], [-.3, -.7, -.8], [.18, .6, .7], [1.05, -.3, .1], [.35, -.1, -1.15]];
  const points = lessons.map((lesson, i) => { const r = seeded(i * 7919 + 13), center = centers[lesson.chapter % 5], g = () => (r() + r() + r() - 1.5) * .6; return {...lesson, i, ch: lesson.chapter % 5, x: (center[0] + g()) * 1.5, y: (center[1] + g()) * 1.35, z: (center[2] + g()) * 1.5}; });

  const DUST = Math.round(N * .06);
  for (let i = 0; i < N; i++) {
    Seed[i * 4] = R(); Seed[i * 4 + 1] = R(); Seed[i * 4 + 2] = R(); Seed[i * 4 + 3] = R();
    if (i < DUST) { // a little dust that never joins a shape, for depth
      const x = (R() - .5) * 10, y = (R() - .5) * 6.4, z = (R() - .5) * 6; [A, B, C, C2, D].forEach(array => put(array, i, x, y, z)); Seed[i * 4 + 3] = R() * R(); continue;
    }
    const k = Math.floor(R() * (pixels.length / 3)) * 3, who = pixels[k + 2], item = items[who];
    put(A, i, (pixels[k] + R() * 2 - TW / 2) * SX, -(pixels[k + 1] + R() * 2 - TH / 2) * SX, (R() - .5) * .05);
    const tile = onTile(item); put(B, i, tile[0], tile[1], (R() - .5) * .04);
    let networkColor;
    if (R() < .3) { const node = R() < .45 ? nodes[who] : nodes[Math.floor(R() * nodes.length)], s = .055; put(C, i, node.x + gauss() * s, node.y + gauss() * s, node.z + gauss() * s); put(C2, i, C[i * 3], C[i * 3 + 1], C[i * 3 + 2]); networkColor = nodeColor(node); }
    else { const edge = edges[Math.floor(R() * edges.length)], a = nodes[edge[0]], b = nodes[edge[1]], j = () => (R() - .5) * .025; put(C, i, a.x + j(), a.y + j(), a.z + j()); put(C2, i, b.x + j(), b.y + j(), b.z + j()); networkColor = R() < .25 ? nodeColor(a) : 0; }
    let spaceColor;
    if (R() < .1 || !points.length) { const angle = R() * 6.28, radius = 1.5 + R() * 2.4; put(D, i, Math.cos(angle) * radius, (R() - .5) * 3.4, Math.sin(angle) * radius); spaceColor = 0; }
    else { const point = points[Math.floor(R() * points.length)], s = .1; put(D, i, point.x + gauss() * s, point.y + gauss() * s, point.z + gauss() * s); spaceColor = CHAPTER_COLORS[point.ch]; }
    Pal[i * 4] = R() < .16 ? PIECE_COLORS[who] : 0; Pal[i * 4 + 1] = PIECE_COLORS[who]; Pal[i * 4 + 2] = networkColor; Pal[i * 4 + 3] = spaceColor;
  }
  const attribute = (name, data, size) => { const location = gl.getAttribLocation(program, name); if (location < 0) return; const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.enableVertexAttribArray(location); gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0); };
  attribute('aA', A, 3); attribute('aB', B, 3); attribute('aC', C, 3); attribute('aC2', C2, 3); attribute('aD', D, 3); attribute('aPal', Pal, 4); attribute('aSeed', Seed, 4);

  // Words that sit on top of the particles: piece names, the three guesses, the lesson names.
  const make = (tag, className, textContent) => { const node = document.createElement(tag); node.className = className; if (textContent != null) node.textContent = textContent; return node; };
  labels.replaceChildren();
  const tileLabels = items.map((item, k) => { const node = make('div', 'voyage-lab voyage-tile'); const id = make('span', 'voyage-tile-id', String(PIECE_IDS[k])); id.style.color = cssColor(PIECE_COLORS[k]); node.append(make('span', 'voyage-tile-word', item.t), id); labels.append(node); return node; });
  const guessLabels = GUESSES.map(([word, percent, color]) => { const node = make('div', 'voyage-lab voyage-out'); const pct = make('span', 'voyage-out-pct', `${percent}%`); pct.style.color = cssColor(color); node.append(make('span', '', `${quote[0]}${word}${quote[1]}`), pct); labels.append(node); return node; });
  const guessCaption = make('div', 'voyage-lab voyage-cap', t('Next word?')), inputCaption = make('div', 'voyage-lab voyage-cap', t('Your pieces')); labels.append(guessCaption, inputCaption);
  let focus = -1, hovering = false, lastPick = 0;
  const setFocus = i => {
    if (i === focus) return; if (focus >= 0) lessonLabels[focus].dataset.on = 'false'; focus = i; if (i < 0 || !card) return;
    const point = points[i]; lessonLabels[i].dataset.on = 'true'; card.style.borderColor = cssColor(CHAPTER_COLORS[point.ch], .5);
    card.querySelector('[data-voyage-card="meta"]').textContent = `${t(chapters[point.chapter]?.name || 'Lesson')} · ${t('Lesson')} ${String(i + 1).padStart(2, '0')}`;
    card.querySelector('[data-voyage-card="title"]').textContent = t(point.title); card.querySelector('[data-voyage-card="hook"]').textContent = t(point.hook);
  };
  const lessonLabels = points.map((point, i) => {
    const node = make('a', 'voyage-lab voyage-lesson', t(point.title)); node.href = `#lesson/${point.id}`; node.tabIndex = -1; node.dataset.path = 'all';
    node.addEventListener('pointerenter', () => { hovering = true; setFocus(i); }, {signal}); node.addEventListener('pointerleave', () => { hovering = false; lastPick = performance.now(); }, {signal});
    labels.append(node); return node;
  });
  const copies = [...root.querySelectorAll('[data-voyage-beat]')], dots = [...root.querySelectorAll('.voyage-dot')];

  let beat = 0, intro = 0, time = 0, last = 0, spin = 0, px = 0, py = 0, pin = 0, inside = false, pointerX = 0, pointerY = 0, shown = 0, touring = false, lastStep = 0, stopped = false, frameId = 0, visible = true, spaceShown = false, first3 = true;
  const span = () => Math.max(1, track.offsetHeight - stage.offsetHeight);
  const goTo = i => window.scrollTo({top: window.scrollY + track.getBoundingClientRect().top + (i / 3) * span(), behavior: isReduced() ? 'auto' : 'smooth'});
  const setTour = on => { touring = on && !isReduced(); lastStep = performance.now(); if (!tourButton) return; tourButton.setAttribute('aria-pressed', String(touring)); tourButton.textContent = touring ? 'II' : '▶'; const name = touring ? 'Pause the tour' : 'Play the tour'; tourButton.setAttribute('aria-label', name); tourButton.title = name; };
  root.querySelectorAll('[data-voyage-go]').forEach(button => button.addEventListener('click', () => { setTour(false); goTo(Number(button.dataset.voyageGo)); }, {signal}));
  tourButton?.addEventListener('click', () => { const on = !touring; setTour(on); if (on) goTo((shown + 1) % 4); }, {signal});
  // any scrolling the reader does themselves ends the tour
  ['wheel', 'touchstart', 'keydown'].forEach(type => window.addEventListener(type, event => { if (touring && event.target !== tourButton) setTour(false); }, {signal, passive: true}));
  stage.addEventListener('pointermove', event => { const r = stage.getBoundingClientRect(); pointerX = ((event.clientX - r.left) / r.width) * 2 - 1; pointerY = 1 - ((event.clientY - r.top) / r.height) * 2; inside = true; }, {signal});
  stage.addEventListener('pointerleave', () => { inside = false; }, {signal});
  const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => { visible = entries[entries.length - 1].isIntersecting; }) : null;
  observer?.observe(root);

  const frame = now => {
    if (stopped) return; frameId = requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = now; return; }
    const reduced = isReduced(), dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (!reduced) time += dt;
    const dpr = Math.min(2, window.devicePixelRatio || 1), w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    gl.viewport(0, 0, canvas.width, canvas.height);
    // Where the story is, from the scroll position. It rests on each step and glides between them.
    const raw = clamp(-track.getBoundingClientRect().top / span(), 0, 1) * 3, floor = Math.min(2, Math.floor(raw)), target = floor + smooth(clamp((raw - floor - .12) / .76, 0, 1));
    if (reduced) { beat = clamp(Math.round(raw), 0, 3); intro = 1; } else { beat += (target - beat) * Math.min(1, dt * 4.5); intro = Math.min(1, intro + dt / (playedIntro ? 1.2 : 2.6)); }
    if (intro >= 1) playedIntro = true;
    const weight = i => Math.max(0, 1 - Math.abs(beat - i)), nearest = Math.round(beat);
    if (touring && now - lastStep > 6500) { lastStep = now; goTo((Math.round(raw) + 1) % 4); }
    // The camera tilts slightly with the pointer; the lesson space keeps turning by itself.
    const still = reduced || !inside;
    px += ((still ? 0 : pointerX) - px) * Math.min(1, dt * 3); py += ((still ? 0 : pointerY) - py) * Math.min(1, dt * 3); pin += ((still ? 0 : 1) - pin) * Math.min(1, dt * 4);
    if (reduced) { px = 0; py = 0; pin = 0; } else spin += dt * .09 * weight(3) * (hovering ? .15 : 1);
    const yaw = (weight(0) + weight(1)) * px * .14 + weight(2) * (.3 + px * .22) + weight(3) * (spin + px * .35), pitch = -(weight(0) + weight(1)) * py * .08 + weight(2) * (-.12 - py * .12) + weight(3) * (-.2 - py * .25);
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const rot = [cy, sy * sp, -sy * cp, 0, cp, sp, sy, -cy * sp, cy * cp]; // column-major Rx(pitch) · Ry(yaw)
    // Layout: beside the text on wide screens, above it on phones. The site header covers the top.
    const aspect = w / h, F = 1 / Math.tan(19 * Math.PI / 180), halfH = 6 / F, halfW = halfH * aspect, wide = w > 860, top = lift();
    // On phones the shape takes the gap between the header and the text of the step in view, however
    // tall that text is (a longer language, a wrapped title), and shrinks if the gap is small.
    let scale = Math.min(.56, halfW * .18), centerY = h / 2 + top / 2;
    if (!wide) {
      let textTop = 0, half = 0; copies.forEach((node, i) => { textTop += weight(i) * (copy.offsetTop + node.offsetTop); half += weight(i) * EXTENT[i]; });
      const gap = Math.max(60, textTop - top), widest = ((halfW * .9) / 2.7) * (1 - .2 * weight(3)), fits = (gap / 2 - 10) / (half * F / 6 * h / 2);
      scale = Math.min(widest, Math.max(fits, widest * .5)); centerY = top + gap / 2;
    }
    const ox = wide ? halfW * .4 : 0, oy = (1 - 2 * centerY / h) * halfH;
    gl.uniform1f(U.uBeat, beat); gl.uniform1f(U.uTime, time); gl.uniform1f(U.uIntro, intro); gl.uniform1f(U.uScale, scale); gl.uniform1f(U.uSize, wide ? 2.5 : 2.1); gl.uniform1f(U.uDpr, dpr); gl.uniform1f(U.uAspect, aspect); gl.uniform1f(U.uF, F);
    gl.uniform3f(U.uOffset, ox, oy, 0); gl.uniform3f(U.uPtr, pointerX * halfW, pointerY * halfH, pin * (1 - weight(3) * .7)); gl.uniformMatrix3fv(U.uRot, false, new Float32Array(rot));
    gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, N);

    // The same maths as the shader, to pin words to moving points.
    const project = (x, y, z) => { const x1 = rot[0] * x + rot[3] * y + rot[6] * z, y1 = rot[1] * x + rot[4] * y + rot[7] * z, z1 = rot[2] * x + rot[5] * y + rot[8] * z, depth = 6 - z1 * scale; return [(F / aspect * (x1 * scale + ox) / depth + 1) / 2 * w, (1 - F * (y1 * scale + oy) / depth) / 2 * h, 6 / depth]; };
    const place = (node, x, y, opacity, anchor) => { if (opacity < .02) { if (node.style.visibility !== 'hidden') { node.style.opacity = '0'; node.style.visibility = 'hidden'; } return; } node.style.visibility = 'visible'; node.style.opacity = opacity.toFixed(3); node.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) ${anchor || 'translate(-50%,-50%)'}`; };
    const tilesOn = clamp(1 - Math.abs(beat - 1) * 2.6, 0, 1) * intro, networkOn = clamp(1 - Math.abs(beat - 2) * 2.6, 0, 1), spaceOn = clamp((beat - 2.55) / .4, 0, 1);
    const tilePixels = Math.abs(project(0, TILE_H / 2, 0)[1] - project(0, -TILE_H / 2, 0)[1]);
    items.forEach((item, k) => { const q = project(item.tx, item.ty, 0); tileLabels[k].style.fontSize = `${(tilePixels * .5).toFixed(1)}px`; place(tileLabels[k], q[0], q[1], tilesOn); });
    GUESSES.forEach((guess, k) => { const node = nodes[first[4] + k], q = project(node.x, node.y, node.z); place(guessLabels[k], q[0] + (wide ? 16 : -14), q[1], networkOn, wide ? 'translate(0,-50%)' : 'translate(-100%,-50%)'); });
    { const out = nodes[first[4]], q = project(out.x, out.y, out.z); place(guessCaption, q[0] + 16, q[1] - 46, wide ? networkOn : 0, 'translate(0,-50%)'); const input = nodes[0], q2 = project(input.x, input.y + .42, input.z); place(inputCaption, q2[0], q2[1], wide ? networkOn : 0); }
    if (spaceOn > 0 && points.length) {
      spaceShown = true; const P = points.map(point => project(point.x, point.y, point.z));
      if (first3 || (!hovering && !reduced && now - lastPick > 2600)) { first3 = false; lastPick = now; const front = points.filter((point, i) => P[i][2] > 1.03 && P[i][0] > w * (wide ? .45 : 0)); if (front.length) setFocus(front[Math.floor(R() * front.length)].i); else if (focus < 0) setFocus(0); }
      points.forEach((point, i) => { const q = P[i], near = clamp((q[2] - .99) * 6, 0, 1) * (wide ? clamp((q[0] - w * .4) / (w * .08), 0, 1) : 0); lessonLabels[i].style.pointerEvents = near > .4 ? 'auto' : 'none'; place(lessonLabels[i], q[0] + 10, q[1], wide ? spaceOn * Math.max(i === focus ? 1 : 0, near * .85) : 0, 'translate(0,-50%)'); });
    } else if (spaceShown) { spaceShown = false; lessonLabels.forEach(node => { node.style.opacity = '0'; node.style.visibility = 'hidden'; node.style.pointerEvents = 'none'; }); }
    copies.forEach((node, i) => { const opacity = clamp(1 - Math.abs(beat - i) * 2.3, 0, 1); node.style.opacity = opacity.toFixed(3); node.style.visibility = opacity > .01 ? 'visible' : 'hidden'; node.style.pointerEvents = opacity > .6 ? 'auto' : 'none'; node.style.transform = `translateY(${((i - beat) * 46).toFixed(1)}px)`; });
    if (hint) hint.style.opacity = clamp(1 - raw * 4, 0, 1).toFixed(2);
    if (nearest !== shown || root.dataset.step !== String(nearest)) { shown = nearest; root.dataset.step = String(nearest); dots.forEach((dot, i) => { if (i === nearest) dot.setAttribute('aria-current', 'step'); else dot.removeAttribute('aria-current'); }); }
  };
  canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); stopped = true; cancelAnimationFrame(frameId); root.classList.add('voyage--static'); copies.forEach(node => node.removeAttribute('style')); }, {signal});
  frameId = requestAnimationFrame(frame);
  return {
    // Turning motion off also halts a tour or a glide that is already under way.
    setReduced(on) { if (on) { setTour(false); window.scrollTo({top: window.scrollY, behavior: 'auto'}); } },
    stop() { stopped = true; cancelAnimationFrame(frameId); observer?.disconnect(); gl.getExtension('WEBGL_lose_context')?.loseContext(); }
  };
}

// onCover(true) is reported while the stage fills the whole window, so whatever sits behind it can rest.
export function mountVoyage(container, {reduced = () => false, lessons = [], chapters = [], onCover = () => {}} = {}) {
  const root = container?.matches?.('.voyage') ? container : container?.querySelector?.('.voyage');
  if (!root) return {dispose() {}, setReduced() {}};
  const controller = new AbortController(), {signal} = controller;
  let disposed = false, engine = null, isReduced = Boolean(reduced()), lift = 0;
  root.dataset.reduced = String(isReduced);
  // The story starts at the very top of the page, underneath the site header: it is pulled up by
  // everything that sits above it (its natural position is where it is now plus the current pull).
  const measure = () => { lift = Math.max(0, Math.round(root.getBoundingClientRect().top + window.scrollY + lift)); root.style.setProperty('--voyage-lift', `${lift}px`); };
  document.body.classList.add('has-voyage'); measure(); window.addEventListener('resize', measure, {signal});
  const track = root.querySelector('.voyage-track');
  let covering = false;
  const cover = () => { const r = track.getBoundingClientRect(), on = !disposed && r.top <= 1 && r.bottom >= window.innerHeight - 1; if (on !== covering) { covering = on; onCover(on); } };
  cover(); window.addEventListener('scroll', cover, {signal, passive: true}); window.addEventListener('resize', cover, {signal});
  const start = () => {
    if (disposed) return;
    try { engine = createEngine(root, {lessons, chapters, isReduced: () => isReduced, lift: () => lift, signal}); } catch (error) { console.warn('Voyage unavailable', error); engine = null; }
    if (!engine) root.classList.add('voyage--static');
  };
  // The question is drawn with the display font, so wait for it (briefly) before sampling the text.
  const font = document.fonts?.load ? Promise.race([document.fonts.load("700 96px 'Geist'", example().pieces.map(piece => piece[0]).join(' ')), new Promise(resolve => setTimeout(resolve, 2500))]).catch(() => {}) : Promise.resolve();
  font.then(start);
  return {
    setReduced(value) { if (disposed) return; isReduced = Boolean(value); root.dataset.reduced = String(isReduced); engine?.setReduced(isReduced); },
    dispose() { if (disposed) return; disposed = true; controller.abort(); engine?.stop(); engine = null; document.body.classList.remove('has-voyage'); cover(); }
  };
}
