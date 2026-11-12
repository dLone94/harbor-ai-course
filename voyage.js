// The homepage voyage: one question followed through four steps by a field of particles.
// It is a teaching picture, not a trace of a real model. The pieces, numbers, network and
// percentages are prepared examples, and nothing here calls an AI service.
//
// One WebGL particle system holds four target shapes (the question as text, one tile per
// piece, a small network, the lessons as clusters). The vertex shader blends every particle
// between its four targets as the reader scrolls, so the GPU does all the moving. The reader
// can type a question of their own: the first three shapes are then rebuilt from it.
import {t, currentLanguage} from './i18n.js';
import {splitTeachingTokens} from './micro-sandboxes.js';

const SANS = "'Geist','Harbor Sans',system-ui,sans-serif";
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const smooth = t => t * t * (3 - 2 * t);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const ATTRIBUTES = [['aA', 3], ['aB', 3], ['aC', 3], ['aC2', 3], ['aD', 3], ['aPal', 4], ['aSeed', 4]];
const VERTEX = `
attribute vec3 aA; attribute vec3 aB; attribute vec3 aC; attribute vec3 aC2; attribute vec3 aD;
attribute vec4 aPal; attribute vec4 aSeed;
uniform float uBeat, uTime, uIntro, uSpread, uScale, uSize, uDpr, uAspect, uF, uDof;
uniform vec3 uOffset, uPtr; uniform mat3 uRot; uniform vec3 uPal[10]; uniform vec4 uAlpha; uniform vec4 uSz;
uniform vec2 uPulse; uniform vec4 uWin;
varying vec3 vCol; varying float vA;
float ease(float t){ return t*t*(3.-2.*t); }
void main(){
  float st = aSeed.x * .4;
  float t0 = ease(clamp((uBeat - st) / .6, 0., 1.));
  float t1 = ease(clamp((uBeat - 1. - st) / .6, 0., 1.));
  float t2 = ease(clamp((uBeat - 2. - st) / .6, 0., 1.));
  float fl = fract(aSeed.y + uTime * (.05 + aSeed.z * .13));
  vec3 net = mix(aC, aC2, fl);
  vec3 p = mix(mix(mix(aA, aB, t0), net, t1), aD, t2);
  vec3 c = mix(mix(mix(uPal[int(aPal.x)], uPal[int(aPal.y)], t0), uPal[int(aPal.z)], t1), uPal[int(aPal.w)], t2);
  float al = mix(mix(mix(uAlpha.x, uAlpha.y, t0), uAlpha.z, t1), uAlpha.w, t2);
  float sz = mix(mix(mix(uSz.x, uSz.y, t0), uSz.z, t1), uSz.w, t2);
  // between two shapes the particles swing out before they settle
  float fly = sin(t0 * 3.14159) + sin(t1 * 3.14159) + sin(t2 * 3.14159);
  vec3 n = vec3(sin(aSeed.y * 37. + uTime * .7), cos(aSeed.z * 53. + uTime * .6), sin(aSeed.x * 71. + uTime * .5));
  p += n * fly * .6;
  p += .011 * vec3(sin(uTime * 1.3 + aSeed.y * 40.), cos(uTime * 1.1 + aSeed.z * 40.), sin(uTime * .9 + aSeed.x * 40.));
  // inside the network: travellers get a bright head, a wave of thought sweeps left to right,
  // and the output that wins lights up
  float inNet = t1 * (1. - t2), onEdge = step(.0001, distance(aC, aC2));
  float head = inNet * onEdge * pow(fl, 6.) * 2.2;
  float wave = inNet * uPulse.y * exp(-pow((net.x - uPulse.x) / .34, 2.));
  float win = inNet * (1. - onEdge) * uWin.w * (1. - smoothstep(0., .3, distance(aC, uWin.xyz)));
  al *= 1. - .35 * inNet * uPulse.y;
  // first load, and every new question: everything flies in from a wide cloud
  float it = ease(clamp((uIntro * 1.5 - aSeed.w * .5), 0., 1.));
  vec3 cloud = (vec3(aSeed.y, aSeed.z, aSeed.x) - .5) * vec3(12., 8., 10.) * uSpread;
  p = mix(cloud, p, it);
  p = uRot * p; p = p * uScale + uOffset;
  // a gentle ripple away from the pointer
  vec2 d = p.xy - uPtr.xy; float f = exp(-dot(d, d) / .05) * uPtr.z;
  p.xy += normalize(d + vec2(.0001)) * f * .1; p.z += f * .3;
  // points far in front of or behind the focus soften, like a shallow lens
  float soft = clamp(abs(p.z - .15) * 1.2, 0., 1.) * uDof;
  float w = 6. - p.z;
  gl_Position = vec4(uF / uAspect * p.x, uF * p.y, -.1 * w, w);
  float depth = 6. / w;
  gl_PointSize = uSize * sz * (.55 + aSeed.w * .9) * depth * uDpr * (1. + head * .5 + f * .8 + wave * .9 + win * .9) * (1. + soft * 1.7);
  vCol = c * (1. + head + f * 1.2 + wave * 2.4 + win * 2.6);
  vA = al * clamp(depth * depth, .3, 1.7) * (.35 + .65 * it) / (1. + soft * 2.4);
}`;
const FRAGMENT = `
precision mediump float; varying vec3 vCol; varying float vA;
void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., 0., d); a = a * a * a; vec3 c = vCol * a * vA; gl_FragColor = vec4(c, max(c.r, max(c.g, c.b))); }`;
// Finishing passes: light trails (each frame keeps a fading copy of the last), then a two-size glow.
const QUAD_VERTEX = 'attribute vec2 aPos; varying vec2 vUv; void main(){ vUv = aPos * .5 + .5; gl_Position = vec4(aPos, 0., 1.); }';
const TRAIL_FRAGMENT = 'precision mediump float; varying vec2 vUv; uniform sampler2D uTex, uPrev; uniform float uKeep; void main(){ gl_FragColor = vec4(max(texture2D(uTex, vUv).rgb, texture2D(uPrev, vUv).rgb * uKeep), 1.); }';
const COPY_FRAGMENT = 'precision mediump float; varying vec2 vUv; uniform sampler2D uTex; void main(){ gl_FragColor = vec4(texture2D(uTex, vUv).rgb, 1.); }';
const BLUR_FRAGMENT = `precision mediump float; varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uDir;
void main(){ vec3 c = texture2D(uTex, vUv).rgb * .227;
  c += (texture2D(uTex, vUv + uDir * 1.38).rgb + texture2D(uTex, vUv - uDir * 1.38).rgb) * .316;
  c += (texture2D(uTex, vUv + uDir * 3.23).rgb + texture2D(uTex, vUv - uDir * 3.23).rgb) * .07;
  gl_FragColor = vec4(c, 1.); }`;
const FINAL_FRAGMENT = `precision mediump float; varying vec2 vUv; uniform sampler2D uTex, uGlowA, uGlowB; uniform vec3 uGlow;
void main(){ vec3 c = texture2D(uTex, vUv).rgb + texture2D(uGlowA, vUv).rgb * uGlow.x + texture2D(uGlowB, vUv).rgb * uGlow.y; c = 1. - exp(-c * uGlow.z); gl_FragColor = vec4(c, max(c.r, max(c.g, c.b))); }`;

const PALETTE = [[.80, .86, 1], [.55, .48, 1], [.24, .84, .96], [.71, .95, .42], [1, .48, .76], [1, .78, .34], [.36, .55, 1], [.37, .92, .83], [.77, .71, .99], [.99, .64, .69]];
const PIECE_COLORS = [1, 2, 3, 4, 5, 6], GUESS_COLORS = [5, 3, 4], CHAPTER_COLORS = [7, 6, 8, 5, 9];
const cssColor = (index, alpha) => `rgba(${PALETTE[index].map(v => Math.round(v * 255)).join(',')},${alpha ?? 1})`;
// The prepared question in each interface language: its teaching pieces ([text, row, joins the
// previous piece]) and, for every word of the prepared answer, three guesses with the winner first.
const EXAMPLES = {
  en: {pieces: [['How', 0], ['does', 0], ['AI', 0], ['actually', 1], ['work', 1], ['?', 1, true]], quote: ['“', '”'],
    steps: [[['It', 64], ['AI', 22], ['Well', 14]], [['predicts', 58], ['works', 31], ['is', 11]], [['the', 61], ['one', 27], ['each', 12]], [['next', 72], ['most', 19], ['right', 9]], [['word', 81], ['token', 15], ['piece', 4]], [['.', 66], [',', 24], ['again', 10]]]},
  bg: {pieces: [['Как', 0], ['всъщ', 0], ['ност', 0, true], ['работи', 1], ['ИИ', 1], ['?', 1, true]], quote: ['„', '“'],
    steps: [[['Той', 64], ['ИИ', 22], ['Ами', 14]], [['предсказва', 58], ['работи', 31], ['е', 11]], [['следващата', 67], ['всяка', 21], ['една', 12]], [['дума', 81], ['стъпка', 12], ['част', 7]], [['.', 66], [',', 24], ['отново', 10]]]}
};
const PIECE_IDS = [2437, 1587, 9552, 3604, 990, 30];
const language = () => (EXAMPLES[currentLanguage()] ? currentLanguage() : 'en');
const preparedExample = () => { const base = EXAMPLES[language()]; return {pieces: base.pieces.map(([text, row, glue]) => ({t: text, row, glue: Boolean(glue)})), ids: PIECE_IDS, steps: base.steps, quote: base.quote, open: false}; };
// A typed question has no prepared answer, so only a likely first word is guessed from how it opens.
const FIRST_WORDS = {
  en: [[/^how\b/i, ['It', 'By', 'Well']], [/^why\b/i, ['Because', 'It', 'The']], [/^what\b/i, ['It', 'A', 'The']], [/^who\b/i, ['The', 'A', 'It']], [/^when\b/i, ['In', 'It', 'When']], [/^where\b/i, ['In', 'It', 'The']],
    [/^(is|are|am|was|were|can|could|do|does|did|will|would|should|have|has)\b/i, ['Yes', 'No', 'It']], [/^(hi|hello|hey)\b/i, ['Hello', 'Hi', 'Hey']], [/[^]/, ['The', 'It', 'I']]],
  bg: [[/^как(?!\p{L})/iu, ['Като', 'С', 'Ами']], [/^защо(?!\p{L})/iu, ['Защото', 'Понеже', 'Ами']], [/^какво(?!\p{L})/iu, ['Това', 'Нещо', 'Един']], [/^(кой|коя|кое|кои)(?!\p{L})/iu, ['Това', 'Той', 'Един']], [/^кога(?!\p{L})/iu, ['През', 'Когато', 'В']], [/^къде(?!\p{L})/iu, ['В', 'На', 'Там']],
    [/(^|\s)ли(?!\p{L})/iu, ['Да', 'Не', 'Може']], [/^(здравей|здрасти|хей)(?!\p{L})/iu, ['Здравей', 'Здрасти', 'Хей']], [/[^]/, ['Това', 'Аз', 'В']]]
};
const hash = text => { let h = 2166136261; for (const ch of text) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0; return h; };
function typedExample(value) {
  const text = String(value ?? '').replace(/\s+/g, ' ').trim(), tokens = splitTeachingTokens(text).tokens.slice(0, 12);
  if (!tokens.length) return null;
  const pieces = tokens.map((token, i) => ({t: token.trim(), glue: i > 0 && !/^\s/.test(token)}));
  const h = hash(text.toLowerCase()), first = 46 + h % 27, second = Math.round((100 - first) * (.58 + ((h >>> 8) % 20) / 100));
  const words = FIRST_WORDS[language()].find(([pattern]) => pattern.test(text))[1];
  // The numbers are illustrative, like the prepared ones: stable for the same text, never from a model.
  return {pieces, ids: pieces.map(piece => 100 + hash(piece.t) % 49900), steps: [[[words[0], first], [words[1], second], [words[2], 100 - first - second]]], quote: EXAMPLES[language()].quote, open: true};
}
const HIDDEN = [8, 8, 8], OUTPUTS = 3;
// Roughly how far each of the four shapes reaches above and below its centre, in scene units.
const EXTENT = [.8, .8, 1.55, 1.75];
const STEPS = ['The question', 'Tokens', 'The model', 'Meaning'];
let playedIntro = false;

export function voyageMarkup({next, pathId, started, total}) {
  const beat = (index, body) => `<div class="voyage-beat" data-voyage-beat="${index}">${body}</div>`;
  const ask = `<form class="voyage-ask" data-voyage-ask novalidate><label class="sr-only" for="voyage-question">Type your own question</label><input id="voyage-question" class="voyage-ask-input" type="text" maxlength="40" autocomplete="off" autocapitalize="sentences" enterkeyhint="go" placeholder="Or type your own question…"><button type="button" class="voyage-ask-reset" data-voyage-reset hidden aria-label="Back to the example question" title="Back to the example question">×</button><button type="submit" class="voyage-ask-go" aria-label="Show my question" title="Show my question"><span aria-hidden="true">↵</span></button></form>`;
  return `<section class="voyage" aria-label="How an AI answers a question, in four steps" data-reduced="false" data-step="0">
    <div class="voyage-track"><div class="voyage-stage">
      <div class="voyage-glow voyage-glow-a" aria-hidden="true"></div><div class="voyage-glow voyage-glow-b" aria-hidden="true"></div>
      <canvas class="voyage-canvas" aria-hidden="true"></canvas>
      <div class="voyage-labels" aria-hidden="true" data-no-translate></div>
      <div class="voyage-copy">
        ${beat(0, `<p class="voyage-eyebrow">A free field guide to AI · ${total} short lessons</p><h1 class="voyage-title">See how AI really works.</h1><p class="voyage-text">Follow one question through the machine. Every point of light you see is part of it.</p><div class="voyage-actions"><a class="voyage-cta" href="#lesson/${esc(next)}" data-path="${esc(pathId)}">${started ? 'Continue learning' : 'Start learning'} <span class="voyage-arrow" aria-hidden="true">→</span></a><button type="button" class="voyage-link" data-voyage-go="1">Follow the question ↓</button></div>${ask}<p class="voyage-assurance">No account. No paid AI calls. Progress stays on this browser.</p>`)}
        ${beat(1, `<p class="voyage-eyebrow">01 · Tokens</p><h2 class="voyage-title">First, it is cut into pieces.</h2><p class="voyage-text">A model never sees your sentence. It sees small pieces called tokens, and every piece becomes a number.</p><a class="voyage-link" href="#lesson/tokens" data-path="essentials">Lesson: Tokens →</a>`)}
        ${beat(2, `<p class="voyage-eyebrow">02 · The model</p><h2 class="voyage-title">Then it runs through the network.</h2><p class="voyage-text">Learned numbers weigh every piece against the others and score what could come next. The best score becomes the next word, and then it all runs again.</p><a class="voyage-link" href="#lesson/llm" data-path="essentials">Lesson: What a language model is →</a><p class="voyage-note">An illustration. No real model runs on this page.</p>`)}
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
  const form = root.querySelector('[data-voyage-ask]'), input = form?.querySelector('input'), resetButton = root.querySelector('[data-voyage-reset]');
  // The canvas is transparent where nothing glows, so the page's own gradient shows through
  // without a CSS blend mode (those are slow and can flicker on phones).
  const gl = canvas.getContext('webgl', {antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance'});
  if (!gl) return null;
  const compile = (type, source) => { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); return s; };
  const link = (vertex, fragment, bind) => { const p = gl.createProgram(); gl.attachShader(p, compile(gl.VERTEX_SHADER, vertex)); gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fragment)); bind(p); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); return p; };
  // The particles use attribute slots 0–6; the full-screen triangle of the finishing passes uses slot 7.
  const program = link(VERTEX, FRAGMENT, p => ATTRIBUTES.forEach(([name], i) => gl.bindAttribLocation(p, i, name)));
  gl.useProgram(program);
  const U = {}; ['uBeat', 'uTime', 'uIntro', 'uSpread', 'uScale', 'uSize', 'uDpr', 'uAspect', 'uF', 'uDof', 'uOffset', 'uPtr', 'uRot', 'uAlpha', 'uSz', 'uPulse', 'uWin'].forEach(name => { U[name] = gl.getUniformLocation(program, name); });
  gl.uniform3fv(gl.getUniformLocation(program, 'uPal[0]'), new Float32Array(PALETTE.flat()));
  gl.uniform4f(U.uAlpha, .95, .6, .55, .6); gl.uniform4f(U.uSz, 1.35, 1.05, 1, 1.2);
  gl.disable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);

  // Finishing passes. If the device cannot provide render targets, or turns out to be slow,
  // the particles are drawn straight to the screen instead.
  const pass = fragment => { const p = link(QUAD_VERTEX, fragment, q => gl.bindAttribLocation(q, 7, 'aPos')), found = {}; return {p, u: name => found[name] ??= gl.getUniformLocation(p, name)}; };
  let fine = true, post = null, passes = null, slow = 0;
  try { passes = {trail: pass(TRAIL_FRAGMENT), copy: pass(COPY_FRAGMENT), blur: pass(BLUR_FRAGMENT), final: pass(FINAL_FRAGMENT)}; } catch { fine = false; }
  const triangle = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, triangle); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(7); gl.vertexAttribPointer(7, 2, gl.FLOAT, false, 0, 0);
  const target = (w, h) => {
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; if (ok) gl.clear(gl.COLOR_BUFFER_BIT); return {tex, fb, w, h, ok};
  };
  const freeTargets = () => { if (post) Object.values(post).forEach(item => { gl.deleteTexture(item.tex); gl.deleteFramebuffer(item.fb); }); post = null; };
  const plain = () => { fine = false; freeTargets(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); root.dataset.quality = 'plain'; };
  const sizeTargets = (w, h) => {
    freeTargets(); const half = [Math.max(2, w >> 1), Math.max(2, h >> 1)], quarter = [Math.max(2, w >> 2), Math.max(2, h >> 2)];
    post = {now: target(w, h), a: target(w, h), b: target(w, h), h1: target(...half), h2: target(...half), q1: target(...quarter), q2: target(...quarter)};
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); if (!Object.values(post).every(item => item.ok)) plain();
  };
  const run = (step, to, textures, set) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.fb : null); gl.viewport(0, 0, to ? to.w : canvas.width, to ? to.h : canvas.height); gl.useProgram(step.p);
    textures.forEach(([name, from], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, from.tex); gl.uniform1i(step.u(name), i); });
    set?.(step); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  root.dataset.quality = fine ? 'fine' : 'plain';

  const small = stage.clientWidth < 700 || (navigator.hardwareConcurrency || 8) <= 4;
  const N = small ? 18000 : 38000, R = Math.random, gauss = () => (R() + R() + R() + R() - 2) * .87;
  const data = {aA: new Float32Array(N * 3), aB: new Float32Array(N * 3), aC: new Float32Array(N * 3), aC2: new Float32Array(N * 3), aD: new Float32Array(N * 3), aPal: new Float32Array(N * 4), aSeed: new Float32Array(N * 4)};
  const {aA: A, aB: B, aC: C, aC2: C2, aD: D, aPal: Pal, aSeed: Seed} = data, buffers = {};
  const put = (array, i, x, y, z) => { array[i * 3] = x; array[i * 3 + 1] = y; array[i * 3 + 2] = z; };
  const upload = names => names.forEach(name => { gl.bindBuffer(gl.ARRAY_BUFFER, buffers[name]); gl.bufferData(gl.ARRAY_BUFFER, data[name], gl.DYNAMIC_DRAW); });
  ATTRIBUTES.forEach(([name, size], i) => { buffers[name] = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffers[name]); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, size, gl.FLOAT, false, 0, 0); });

  // Shape 4, built once: the lessons as clusters, grouped by chapter. Positions are seeded so they never jump.
  const seeded = seed => { let x = seed >>> 0; return () => (x = (x * 1664525 + 1013904223) >>> 0) / 4294967296; };
  const centers = [[-1.05, .42, .25], [-.3, -.7, -.8], [.18, .6, .7], [1.05, -.3, .1], [.35, -.1, -1.15]];
  const points = lessons.map((lesson, i) => { const r = seeded(i * 7919 + 13), center = centers[lesson.chapter % 5], g = () => (r() + r() + r() - 1.5) * .6; return {...lesson, i, ch: lesson.chapter % 5, x: (center[0] + g()) * 1.5, y: (center[1] + g()) * 1.35, z: (center[2] + g()) * 1.5}; });
  const DUST = Math.round(N * .06);
  for (let i = 0; i < N; i++) {
    Seed[i * 4] = R(); Seed[i * 4 + 1] = R(); Seed[i * 4 + 2] = R(); Seed[i * 4 + 3] = R();
    if (i < DUST) { put(D, i, (R() - .5) * 10, (R() - .5) * 6.4, (R() - .5) * 6); Seed[i * 4 + 3] = R() * R(); } // a little dust that never joins a shape, for depth
    else if (R() < .1 || !points.length) { const angle = R() * 6.28, radius = 1.5 + R() * 2.4; put(D, i, Math.cos(angle) * radius, (R() - .5) * 3.4, Math.sin(angle) * radius); }
    else { const point = points[Math.floor(R() * points.length)], s = .1; put(D, i, point.x + gauss() * s, point.y + gauss() * s, point.z + gauss() * s); Pal[i * 4 + 3] = CHAPTER_COLORS[point.ch]; }
  }
  upload(['aD', 'aSeed']);

  // Shapes 1–3 depend on the question, so they are rebuilt whenever it changes.
  const TW = 1400, TH = 520, FONT = 168, SX = 5.2 / TW, GAP = .13;
  const textCanvas = document.createElement('canvas'); textCanvas.width = TW; textCanvas.height = TH;
  const text = textCanvas.getContext('2d', {willReadFrequently: true});
  const make = (tag, className, textContent) => { const node = document.createElement(tag); node.className = className; if (textContent != null) node.textContent = textContent; return node; };
  const pieceColor = k => PIECE_COLORS[k % PIECE_COLORS.length];
  let scene = null, tileLabels = [];
  const build = example => {
    const items = example.pieces.map(piece => ({...piece}));
    const measure = size => { text.font = `700 ${size}px ${SANS}`; items.forEach(item => { item.w = text.measureText(item.t).width; }); return text.measureText(' ').width; };
    const rowOf = row => items.filter(item => item.row === row), width = (line, space) => line.reduce((sum, item, k) => sum + item.w + (k && !item.glue ? space : 0), 0);
    let size = FONT, space = measure(size);
    if (items.some(item => item.row == null)) { // a typed question: one row if short, else two rows of similar width
      items.forEach(item => { item.row = 0; }); const total = width(items, space); let best = 0, gap = Infinity;
      if (total > TW * .5) items.forEach((item, k) => { if (!k || item.glue) return; const left = width(items.slice(0, k), space), difference = Math.abs(left - (total - left - space)); if (difference < gap) { gap = difference; best = k; } });
      if (best) items.forEach((item, k) => { item.row = k < best ? 0 : 1; });
    }
    const rows = items.some(item => item.row === 1) ? 2 : 1, widest = Math.max(width(rowOf(0), space), width(rowOf(1), space));
    // Fill the width: a long question gets smaller letters, a short typed one larger letters.
    const fitted = Math.floor(clamp(size * TW * (example.open ? .84 : .93) / widest, 40, example.open ? (rows === 1 ? 270 : 205) : size));
    if (fitted !== size) { size = fitted; space = measure(size); }
    text.clearRect(0, 0, TW, TH); text.textBaseline = 'middle'; text.fillStyle = '#fff';
    for (let row = 0; row < rows; row++) { const line = rowOf(row); let x = (TW - width(line, space)) / 2; line.forEach((item, k) => { if (k && !item.glue) x += space; item.x0 = x; item.x1 = x + item.w; text.fillText(item.t, x, TH / 2 + (rows === 1 ? 0 : (row ? .58 : -.58) * size)); x += item.w; }); }
    const image = text.getImageData(0, 0, TW, TH).data, pixels = [];
    for (let y = 0; y < TH; y += 2) for (let x = 0; x < TW; x += 2) if (image[(y * TW + x) * 4 + 3] > 120) {
      const row = rows === 1 || y < TH / 2 ? 0 : 1; let who = 0, nearest = Infinity;
      items.forEach((item, k) => { if (item.row !== row) return; const distance = x < item.x0 ? item.x0 - x : x > item.x1 ? x - item.x1 : 0; if (distance < nearest) { nearest = distance; who = k; } });
      pixels.push(x, y, who);
    }
    if (!pixels.length) return false;

    // One rounded tile per piece, in the same rows; long questions get smaller tiles.
    items.forEach(item => { item.tw = Math.max(.5, item.w * (FONT / size) * SX + .26); });
    const span = line => line.reduce((sum, item) => sum + item.tw, 0) + GAP * Math.max(0, line.length - 1), k = Math.min(1, 5.6 / Math.max(span(rowOf(0)), span(rowOf(1))));
    const tileH = FONT * SX * .9 * k, gap = GAP * k;
    for (let row = 0; row < rows; row++) { const line = rowOf(row); let x = -span(line) * k / 2; line.forEach(item => { item.tw *= k; item.tx = x + item.tw / 2; item.ty = rows === 1 ? 0 : (row ? -1 : 1) * (tileH / 2 + gap / 2); x += item.tw + gap; }); }
    const onTile = item => { // a point on the tile's rounded outline, or somewhere inside it
      const w = item.tw, h = tileH, r = .11 * k;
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

    // A small network: one input per piece, three outputs (the guesses).
    const layers = [items.length, ...HIDDEN, OUTPUTS], last = layers.length - 1, depthOf = seeded(7), nodes = [];
    layers.forEach((count, layer) => { for (let n = 0; n < count; n++) nodes.push({layer, k: n, x: -2.3 + layer * 1.05, y: -(n - (count - 1) / 2) * (layer === last ? .72 : 2.9 / Math.max(count, 6)), z: layer === 0 || layer === last ? 0 : (depthOf() - .5) * 1.1}); });
    const first = layers.map((count, layer) => layers.slice(0, layer).reduce((a, b) => a + b, 0)), edges = [];
    for (let layer = 0; layer < last; layer++) for (let a = 0; a < layers[layer]; a++) for (let b = 0; b < layers[layer + 1]; b++) edges.push([first[layer] + a, first[layer + 1] + b]);
    const nodeColor = node => node.layer === 0 ? pieceColor(node.k) : node.layer === last ? GUESS_COLORS[node.k] : node.k % 2 ? 1 : 6;

    for (let i = 0; i < N; i++) {
      if (i < DUST) { [A, B, C, C2].forEach(array => put(array, i, D[i * 3], D[i * 3 + 1], D[i * 3 + 2])); continue; }
      const pick = Math.floor(R() * (pixels.length / 3)) * 3, who = pixels[pick + 2], item = items[who];
      put(A, i, (pixels[pick] + R() * 2 - TW / 2) * SX, -(pixels[pick + 1] + R() * 2 - TH / 2) * SX, (R() - .5) * .05);
      const tile = onTile(item); put(B, i, tile[0], tile[1], (R() - .5) * .04);
      let networkColor;
      if (R() < .3) { const node = R() < .45 ? nodes[who] : nodes[Math.floor(R() * nodes.length)], s = .055; put(C, i, node.x + gauss() * s, node.y + gauss() * s, node.z + gauss() * s); put(C2, i, C[i * 3], C[i * 3 + 1], C[i * 3 + 2]); networkColor = nodeColor(node); }
      else { const edge = edges[Math.floor(R() * edges.length)], a = nodes[edge[0]], b = nodes[edge[1]], j = () => (R() - .5) * .025; put(C, i, a.x + j(), a.y + j(), a.z + j()); put(C2, i, b.x + j(), b.y + j(), b.z + j()); networkColor = R() < .25 ? nodeColor(a) : 0; }
      Pal[i * 4] = R() < .16 ? pieceColor(who) : 0; Pal[i * 4 + 1] = pieceColor(who); Pal[i * 4 + 2] = networkColor;
    }
    upload(['aA', 'aB', 'aC', 'aC2', 'aPal']);

    tileLabels.forEach(node => node.remove());
    tileLabels = items.map((item, n) => { const node = make('div', 'voyage-lab voyage-tile'), id = make('span', 'voyage-tile-id', String(example.ids[n])); id.style.color = cssColor(pieceColor(n)); node.append(make('span', 'voyage-tile-word', item.t), id); labels.append(node); return node; });
    scene = {example, items, tileH, nodes, outputs: nodes.slice(first[last]), bottom: Math.min(...nodes.map(node => node.y))};
    return true;
  };
  if (!build(preparedExample())) return null;

  // Words that sit on top of the particles: the three guesses, the growing answer, the lesson names.
  const guessLabels = GUESS_COLORS.map(color => {
    const node = make('div', 'voyage-lab voyage-out'), word = make('span', 'voyage-out-word'), pct = make('span', 'voyage-out-pct'), bar = make('i', 'voyage-out-bar');
    pct.style.color = cssColor(color); bar.style.background = cssColor(color); node.append(word, pct, bar); labels.append(node); return {node, word, pct, bar, shown: ''};
  });
  const guessCaption = make('div', 'voyage-lab voyage-cap', t('Next word?')), inputCaption = make('div', 'voyage-lab voyage-cap', t('Your pieces'));
  const answer = make('div', 'voyage-lab voyage-answer'), answerCaption = make('span', 'voyage-answer-cap'), answerText = make('span', 'voyage-answer-text'); answer.append(answerCaption, answerText);
  labels.append(guessCaption, inputCaption, answer);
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

  // The model step runs in a loop: a wave crosses the network, three guesses appear, the best
  // one joins the answer, and the next word begins. A typed question stops after its first word.
  const think = {step: 0, t: 0, words: [], added: -1, shown: null};
  const joined = words => words.reduce((line, word) => line + (line && !/^[.,!?…]$/.test(word) ? ' ' : '') + word, '');
  const showAnswer = (words, more) => {
    const {quote, open} = scene.example, line = words.length ? `${quote[0]}${joined(words)}${more ? ' …' : ''}${quote[1]}` : '', key = `${line}|${open}`;
    if (key === think.shown) return; think.shown = key; answerText.textContent = line; answerCaption.textContent = open ? t('First word only. No real model runs here.') : t('The answer so far');
  };
  const showGuess = (k, word, percent, fill, winner) => {
    const label = guessLabels[k], {quote} = scene.example, key = `${word}|${percent}|${winner}`;
    if (key !== label.shown) { label.shown = key; label.word.textContent = `${quote[0]}${word}${quote[1]}`; label.pct.textContent = `${percent}%`; label.node.dataset.win = String(winner); }
    label.bar.style.transform = `scaleX(${fill.toFixed(3)})`;
  };
  const resetThink = () => { think.step = 0; think.t = 0; think.words = []; think.added = -1; };

  let beat = 0, intro = 0, time = 0, last = 0, spin = 0, px = 0, py = 0, pin = 0, inside = false, pointerX = 0, pointerY = 0, shown = 0, touring = false, lastStep = 0, stopped = false, frameId = 0, visible = true, spaceShown = false, first3 = true;
  let waiting = null, away = 0, pulse = 0, glowWin = 0;
  const span = () => Math.max(1, track.offsetHeight - stage.offsetHeight);
  const goTo = i => window.scrollTo({top: window.scrollY + track.getBoundingClientRect().top + (i / 3) * span(), behavior: isReduced() ? 'auto' : 'smooth'});
  const setTour = on => { touring = on && !isReduced(); lastStep = performance.now(); if (!tourButton) return; tourButton.setAttribute('aria-pressed', String(touring)); tourButton.textContent = touring ? 'II' : '▶'; const name = touring ? 'Pause the tour' : 'Play the tour'; tourButton.setAttribute('aria-label', name); tourButton.title = name; };
  root.querySelectorAll('[data-voyage-go]').forEach(button => button.addEventListener('click', () => { setTour(false); goTo(Number(button.dataset.voyageGo)); }, {signal}));
  tourButton?.addEventListener('click', () => { const on = !touring; setTour(on); if (on) goTo((shown + 1) % 4); }, {signal});
  // any scrolling the reader does themselves ends the tour
  ['wheel', 'touchstart', 'keydown'].forEach(type => window.addEventListener(type, event => { if (touring && event.target !== tourButton) setTour(false); }, {signal, passive: true}));
  stage.addEventListener('pointermove', event => { if (event.pointerType !== 'mouse') return; const r = stage.getBoundingClientRect(); pointerX = ((event.clientX - r.left) / r.width) * 2 - 1; pointerY = 1 - ((event.clientY - r.top) / r.height) * 2; inside = true; }, {signal});
  stage.addEventListener('pointerleave', () => { inside = false; }, {signal});
  const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => { visible = entries[entries.length - 1].isIntersecting; }) : null;
  observer?.observe(root);

  // A typed question: the particles scatter, the shapes are rebuilt from the new words, and they return.
  const swap = example => { if (!build(example)) return; resetThink(); think.shown = null; root.dataset.question = example.open ? 'typed' : 'example'; if (resetButton) resetButton.hidden = !example.open; };
  const ask = value => {
    const example = typedExample(value) || preparedExample(), words = example.pieces.map(piece => piece.t).join(' '); setTour(false);
    // Letters of another alphabet may need their own font file before the words can be drawn.
    const ready = document.fonts?.load ? Promise.race([document.fonts.load("700 96px 'Geist'", words), new Promise(resolve => setTimeout(resolve, 1500))]).catch(() => {}) : Promise.resolve();
    ready.then(() => { if (stopped) return; if (isReduced()) swap(example); else waiting = example; });
  };
  form?.addEventListener('submit', event => { event.preventDefault(); ask(input.value); if (window.matchMedia?.('(pointer: coarse)').matches) input.blur(); }, {signal});
  resetButton?.addEventListener('click', () => { input.value = ''; ask(''); }, {signal});
  // A phone's keyboard scrolls the page to show the field. The story holds its step meanwhile,
  // and the page goes back to where it was when typing ends.
  let typing = false, typedFrom = 0;
  input?.addEventListener('focus', () => { typing = true; typedFrom = window.scrollY; setTour(false); }, {signal});
  input?.addEventListener('blur', () => { if (!typing) return; typing = false; if (Math.abs(window.scrollY - typedFrom) > 4) window.scrollTo({top: typedFrom, behavior: 'auto'}); }, {signal});

  const frame = now => {
    if (stopped) return; frameId = requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = now; return; }
    const reduced = isReduced(), elapsed = (now - last) / 1000 || 0, dt = Math.min(.05, elapsed); last = now; if (!reduced) time += dt;
    const dpr = Math.min(2, window.devicePixelRatio || 1), w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    // A device that keeps missing frames gives up the finishing passes for the rest of the visit.
    if (fine && intro >= 1) { slow = elapsed > .045 ? slow + 1 : 0; if (slow > 45) plain(); }
    if (fine && (!post || post.now.w !== canvas.width || post.now.h !== canvas.height)) sizeTargets(canvas.width, canvas.height);
    // Where the story is, from the scroll position. It rests on each step and glides between them.
    const raw = typing ? shown : clamp(-track.getBoundingClientRect().top / span(), 0, 1) * 3, floor = Math.min(2, Math.floor(raw)), goal = floor + smooth(clamp((raw - floor - .12) / .76, 0, 1));
    if (reduced) { beat = clamp(Math.round(raw), 0, 3); intro = 1; } else { beat += (goal - beat) * Math.min(1, dt * 4.5); intro = Math.min(1, intro + dt / (playedIntro ? 1.2 : 2.6)); }
    if (intro >= 1) playedIntro = true;
    // A new question: fly out, rebuild while everything is scattered, fly back in.
    if (waiting) { away = Math.min(1, away + dt / .5); if (away >= 1 || reduced) { swap(waiting); waiting = null; } } else if (away > 0) away = reduced ? 0 : Math.max(0, away - dt / .95);
    const arrived = intro * (1 - smooth(away));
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
    // In the model step a strip just above the text is kept free for the growing answer.
    let scale = Math.min(.56, halfW * .18), centerY = h / 2 + top / 2, answerY = 0;
    if (!wide) {
      let textTop = 0, half = 0; copies.forEach((node, i) => { textTop += weight(i) * (copy.offsetTop + node.offsetTop); half += weight(i) * EXTENT[i]; });
      // On a short phone the text is tall: the shape then keeps at least a quarter of the free height
      // and may reach over the top of the text, which has a dark veil behind it.
      answerY = textTop - 62; const gap = Math.max((h - top) * .26, textTop - top - 62 * weight(2)), widest = ((halfW * .84) / 2.7) * (1 - .2 * weight(3)), fits = (gap / 2 - 10) / (half * F / 6 * h / 2);
      scale = Math.min(widest, Math.max(fits, widest * .5)); centerY = top + gap / 2;
    }
    const ox = wide ? halfW * .4 : -halfW * .05, oy = (1 - 2 * centerY / h) * halfH;

    // The model step's loop.
    const {example, items, nodes, outputs} = scene, steps = example.steps, thinking = !reduced && !waiting && away === 0 && weight(2) > .55;
    let reveal = 1, won = 1, guesses = steps[0];
    if (reduced) { showAnswer([steps[0][0][0]], true); pulse = 0; }
    else if (!thinking) { if (think.t || think.step || think.words.length) resetThink(); reveal = 0; won = 0; pulse += (0 - pulse) * Math.min(1, dt * 6); showAnswer([], false); }
    else {
      think.t += dt; guesses = steps[think.step]; const lastWord = think.step === steps.length - 1;
      reveal = smooth(clamp((think.t - 1.7) / .7, 0, 1)); won = smooth(clamp((think.t - 2.5) / .4, 0, 1));
      pulse += ((think.t < 1.75 ? 1 : 0) - pulse) * Math.min(1, dt * 7);
      if (think.t > 2.7 && think.added !== think.step) { think.added = think.step; think.words.push(guesses[0][0]); }
      showAnswer(think.words, example.open || !(lastWord && think.added === think.step));
      if (think.t >= 3.6 + (lastWord ? 2.8 : 0)) { think.t = 0; think.step = (think.step + 1) % steps.length; if (!think.step) { think.words = []; think.added = -1; } }
    }
    glowWin += ((thinking ? won * (1 - clamp((think.t - 3.3) / .3, 0, 1)) : 0) - glowWin) * Math.min(1, dt * 8);
    guesses.forEach(([word, percent], k) => showGuess(k, word, Math.round(percent * reveal), percent / 100 * reveal, won > .5 && k === 0));

    gl.useProgram(program);
    gl.uniform1f(U.uBeat, beat); gl.uniform1f(U.uTime, time); gl.uniform1f(U.uIntro, arrived); gl.uniform1f(U.uSpread, away > 0 || waiting ? .42 : 1); gl.uniform1f(U.uScale, scale); gl.uniform1f(U.uSize, wide ? 2.5 : 2.1); gl.uniform1f(U.uDpr, dpr); gl.uniform1f(U.uAspect, aspect); gl.uniform1f(U.uF, F);
    gl.uniform1f(U.uDof, weight(2) * .45 + weight(3)); gl.uniform2f(U.uPulse, -3 + clamp(think.t / 1.7, 0, 1) * 5.8, pulse); gl.uniform4f(U.uWin, outputs[0].x, outputs[0].y, outputs[0].z, glowWin);
    gl.uniform3f(U.uOffset, ox, oy, 0); gl.uniform3f(U.uPtr, pointerX * halfW, pointerY * halfH, pin * (1 - weight(3) * .7)); gl.uniformMatrix3fv(U.uRot, false, new Float32Array(rot));
    const drawPoints = () => { gl.useProgram(program); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, N); };
    if (fine && post) {
      // Trails are longest while the particles fly between shapes; with motion reduced there are none.
      const flying = Math.max(Math.min(1, Math.abs(beat - nearest) * 2.5), smooth(away)), keep = reduced ? 0 : Math.pow(.8 + .12 * flying, dt * 60);
      gl.bindFramebuffer(gl.FRAMEBUFFER, post.now.fb); gl.viewport(0, 0, post.now.w, post.now.h); drawPoints(); gl.disable(gl.BLEND);
      run(passes.trail, post.b, [['uTex', post.now], ['uPrev', post.a]], step => gl.uniform1f(step.u('uKeep'), keep)); [post.a, post.b] = [post.b, post.a];
      run(passes.copy, post.h1, [['uTex', post.a]]);
      run(passes.blur, post.h2, [['uTex', post.h1]], step => gl.uniform2f(step.u('uDir'), 1 / post.h1.w, 0)); run(passes.blur, post.h1, [['uTex', post.h2]], step => gl.uniform2f(step.u('uDir'), 0, 1 / post.h1.h));
      run(passes.copy, post.q1, [['uTex', post.h1]]);
      run(passes.blur, post.q2, [['uTex', post.q1]], step => gl.uniform2f(step.u('uDir'), 1 / post.q1.w, 0)); run(passes.blur, post.q1, [['uTex', post.q2]], step => gl.uniform2f(step.u('uDir'), 0, 1 / post.q1.h));
      run(passes.final, null, [['uTex', post.a], ['uGlowA', post.h1], ['uGlowB', post.q1]], step => gl.uniform3f(step.u('uGlow'), .42, .65, 1.3));
    } else { gl.viewport(0, 0, canvas.width, canvas.height); drawPoints(); }

    // The same maths as the shader, to pin words to moving points.
    const project = (x, y, z) => { const x1 = rot[0] * x + rot[3] * y + rot[6] * z, y1 = rot[1] * x + rot[4] * y + rot[7] * z, z1 = rot[2] * x + rot[5] * y + rot[8] * z, depth = 6 - z1 * scale; return [(F / aspect * (x1 * scale + ox) / depth + 1) / 2 * w, (1 - F * (y1 * scale + oy) / depth) / 2 * h, 6 / depth]; };
    const place = (node, x, y, opacity, anchor) => { if (opacity < .02) { if (node.style.visibility !== 'hidden') { node.style.opacity = '0'; node.style.visibility = 'hidden'; } return; } node.style.visibility = 'visible'; node.style.opacity = opacity.toFixed(3); node.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) ${anchor || 'translate(-50%,-50%)'}`; };
    const here = clamp((arrived - .8) / .2, 0, 1), tilesOn = clamp(1 - Math.abs(beat - 1) * 2.6, 0, 1) * here, networkOn = clamp(1 - Math.abs(beat - 2) * 2.6, 0, 1) * here, spaceOn = clamp((beat - 2.55) / .4, 0, 1);
    const tilePixels = Math.abs(project(0, scene.tileH / 2, 0)[1] - project(0, -scene.tileH / 2, 0)[1]);
    items.forEach((item, k) => { const q = project(item.tx, item.ty, 0); tileLabels[k].style.fontSize = `${(tilePixels * .5).toFixed(1)}px`; place(tileLabels[k], q[0], q[1], tilesOn); });
    outputs.forEach((node, k) => { const q = project(node.x, node.y, node.z); place(guessLabels[k].node, q[0] + (wide ? 16 : -14), q[1], networkOn * reveal * (k ? 1 - .55 * won : 1), wide ? 'translate(0,-50%)' : 'translate(-100%,-50%)'); });
    { const q = project(outputs[0].x, outputs[0].y, outputs[0].z); place(guessCaption, q[0] + 16, q[1] - 46, wide ? networkOn * reveal : 0, 'translate(0,-50%)'); const q2 = project(nodes[0].x, nodes[0].y + .42, nodes[0].z); place(inputCaption, q2[0], q2[1], wide ? networkOn : 0); const q3 = wide ? project(-.2, scene.bottom - .3, 0) : [w / 2, answerY]; place(answer, q3[0], q3[1], networkOn * (think.shown && !think.shown.startsWith('|') ? 1 : 0), 'translate(-50%,0)'); }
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
  root.dataset.question = 'example';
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
  const font = document.fonts?.load ? Promise.race([document.fonts.load("700 96px 'Geist'", preparedExample().pieces.map(piece => piece.t).join(' ')), new Promise(resolve => setTimeout(resolve, 2500))]).catch(() => {}) : Promise.resolve();
  font.then(start);
  return {
    setReduced(value) { if (disposed) return; isReduced = Boolean(value); root.dataset.reduced = String(isReduced); engine?.setReduced(isReduced); },
    dispose() { if (disposed) return; disposed = true; controller.abort(); engine?.stop(); engine = null; document.body.classList.remove('has-voyage'); cover(); }
  };
}
