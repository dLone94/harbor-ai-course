// The stage inside each lesson's "Watch it happen" window. It shows the term's own mechanism in
// three steps, drawn with the same particles of light as the rest of the app: text that splits
// into tokens, requests that travel between programs, networks, clusters of meaning. The steps
// are described as data in term-scenes.js; this file turns them into particle targets and
// morphs the particles from one step to the next. It is a drawing, not a live AI or service.
import {t} from './i18n.js';
import {termScenes, expandStep, STAGE_W, STAGE_H} from './term-scenes.js';

const PALETTE = [[.80, .86, 1], [.55, .48, 1], [.24, .84, .96], [.71, .95, .42], [1, .48, .76], [1, .78, .34], [.36, .55, 1]];
const VERTEX = `
attribute vec4 aP0; attribute vec4 aP1; attribute vec4 aP2; attribute vec3 aQ0; attribute vec3 aQ1; attribute vec3 aQ2; attribute vec4 aSeed;
uniform vec3 uW; uniform vec3 uAlpha; uniform vec3 uPal[7]; uniform float uTime, uScale, uScan; uniform vec3 uPtr;
varying vec3 vCol; varying float vA;
vec2 at(vec4 p, vec3 q){ return mix(p.xy, p.zw, fract(aSeed.y + uTime * q.y)); }
float stagger(float w){ return smoothstep(aSeed.x * .3, .7 + aSeed.x * .3, w); }
void main(){
  vec3 w = vec3(stagger(uW.x), stagger(uW.y), stagger(uW.z)); w /= max(.0001, w.x + w.y + w.z);
  vec2 p = at(aP0, aQ0) * w.x + at(aP1, aQ1) * w.y + at(aP2, aQ2) * w.z;
  // between two steps the particles swing out before they settle
  float between = 1. - max(w.x, max(w.y, w.z));
  p += vec2(sin(aSeed.y * 37. + uTime * .9), cos(aSeed.z * 53. + uTime * .8)) * (.3 + between * 15.);
  vec2 d = p - uPtr.xy; float f = exp(-dot(d, d) / 240.) * uPtr.z; p += normalize(d + vec2(.001)) * f * 5.;
  vec3 color = uPal[int(aQ0.x)] * w.x + uPal[int(aQ1.x)] * w.y + uPal[int(aQ2.x)] * w.z;
  float size = aQ0.z * w.x + aQ1.z * w.y + aQ2.z * w.z, alpha = dot(uAlpha, w);
  // a slow sweep of light crosses the picture once per step
  float scan = exp(-pow((p.x - uScan) / 16., 2.));
  float twinkle = .72 + .28 * sin(uTime * 2.1 + aSeed.x * 40.);
  gl_Position = vec4(p.x / ${(STAGE_W / 2).toFixed(1)} - 1., 1. - p.y / ${(STAGE_H / 2).toFixed(1)}, 0., 1.);
  gl_PointSize = uScale * size * (.8 + aSeed.w * 1.) * (1. + scan * .45 + f);
  vCol = color * (1. + scan * .9 + f);
  vA = alpha * twinkle * (1. + scan * .6);
}`;
const FRAGMENT = `
precision mediump float; varying vec3 vCol; varying float vA;
void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., 0., d); a = a * a * vA; gl_FragColor = vec4(vCol * a, a); }`;
const none = {set() {}, relabel() {}, dispose() {}};
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

export function mountTermStage(host, id) {
  const steps = termScenes[id]; if (!host || !steps) return none;
  const canvas = host.querySelector('canvas'), labelHost = host.querySelector('.term-stage-labels');
  const shapes = steps.map(expandStep);
  // Words on top of the particles: one set per step, shown only during that step.
  // Words keep their place on the board, but never hang over its edge (a longer language, a narrow phone).
  const place = () => { const width = host.clientWidth || STAGE_W; labelHost.querySelectorAll('.term-lab').forEach(node => { const own = node.offsetWidth, boxed = node.classList.contains('term-lab--box'); let x = node.dataset.x / STAGE_W * width; x = boxed ? Math.max(4, Math.min(x, width - own - 4)) : Math.max(own / 2 + 4, Math.min(x, width - own / 2 - 4)); node.style.left = `${(x / width * 100).toFixed(2)}%`; node.style.top = `${(node.dataset.y / STAGE_H * 100).toFixed(2)}%`; }); };
  const relabel = () => { labelHost.innerHTML = shapes.map((shape, k) => shape.labels.map(label => `<span class="term-lab term-lab--${label.kind}" data-step="${k}" data-c="${label.c}" data-x="${label.x}" data-y="${label.y}">${esc(label.code ? label.text : t(label.text))}</span>`).join('')).join(''); place(); };
  relabel(); host.dataset.step = '0';
  const gl = canvas?.getContext('webgl', {antialias: false, alpha: true, premultipliedAlpha: true});
  if (!gl) { host.classList.add('term-stage--plain'); return {set(step) { host.dataset.step = String(step); }, relabel, dispose() {}}; }
  let disposed = false, frameId = 0, observer = null;
  const controller = new AbortController(), {signal} = controller;
  try {
    const shader = (type, source) => { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); return s; };
    const program = gl.createProgram(); gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX)); gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT)); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const U = {}; ['uW', 'uAlpha', 'uTime', 'uScale', 'uScan', 'uPtr'].forEach(name => { U[name] = gl.getUniformLocation(program, name); });
    gl.uniform3fv(gl.getUniformLocation(program, 'uPal[0]'), new Float32Array(PALETTE.flat()));
    gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 0);

    // The same seed gives the same picture every time a lesson is opened.
    let state = 0; for (const ch of id) state = (Math.imul(state ^ ch.charCodeAt(0), 16777619) + 97) >>> 0;
    const R = () => (state = (state * 1664525 + 1013904223) >>> 0) / 4294967296;
    const small = window.innerWidth < 700 || (navigator.hardwareConcurrency || 8) <= 4, N = small ? 4200 : 7000, DUST = Math.round(N * .1);
    // Words drawn as particles are sampled from a hidden 2D canvas, once per word.
    const board = document.createElement('canvas'), pen = board.getContext('2d', {willReadFrequently: true}), K = 4;
    const inked = (text, size) => { pen.font = `700 ${size * K}px 'Geist','Harbor Sans',system-ui,sans-serif`; const width = Math.ceil(pen.measureText(text).width) + 8, height = Math.ceil(size * K * 1.4); board.width = width; board.height = height; pen.font = `700 ${size * K}px 'Geist','Harbor Sans',system-ui,sans-serif`; pen.textBaseline = 'middle'; pen.fillStyle = '#fff'; pen.fillText(text, 4, height / 2); const image = pen.getImageData(0, 0, width, height).data, pixels = []; for (let y = 0; y < height; y += 2) for (let x = 0; x < width; x += 2) if (image[(y * width + x) * 4 + 3] > 110) pixels.push((x - width / 2) / K, (y - height / 2) / K); return pixels; };
    const data = {aSeed: new Float32Array(N * 4)}, alphas = [1, 1, 1];
    for (let i = 0; i < N * 4; i++) data.aSeed[i] = R();
    shapes.forEach((shape, k) => {
      const P = data[`aP${k}`] = new Float32Array(N * 4), Q = data[`aQ${k}`] = new Float32Array(N * 3);
      const emitters = shape.emitters.map(emitter => emitter.kind === 'text' ? {...emitter, pixels: inked(t(emitter.text), emitter.size)} : emitter).map(emitter => emitter.kind === 'text' ? {...emitter, weight: emitter.pixels.length * .55} : emitter).filter(emitter => emitter.weight > 0);
      const total = emitters.reduce((sum, emitter) => sum + emitter.weight, 0) || 1;
      // Sparse pictures would otherwise glow too hot, crowded ones too faint.
      alphas[k] = Math.max(.42, Math.min(1.15, .95 / Math.sqrt(Math.max(.2, (N - DUST) / total / 5.5))));
      for (let i = 0; i < N; i++) {
        let x1, y1, x2, y2, color = 0, speed = 0, size = 1;
        if (i < DUST) { x1 = x2 = R() * STAGE_W; y1 = y2 = R() * STAGE_H; color = 6; size = .7; } // a little dust behind every picture
        else {
          let pick = R() * total, emitter = emitters[emitters.length - 1]; for (const candidate of emitters) { pick -= candidate.weight; if (pick <= 0) { emitter = candidate; break; } }
          color = emitter.c; size = emitter.size2 || 1;
          if (emitter.kind === 'text') { const at = Math.floor(R() * (emitter.pixels.length / 2)) * 2; x1 = x2 = emitter.x + emitter.pixels[at] + R() * .5; y1 = y2 = emitter.y + emitter.pixels[at + 1] + R() * .5; size = 1.05; }
          else if (emitter.kind === 'flow') { const j = () => (R() - .5) * 1.6; x1 = emitter.x1 + j(); y1 = emitter.y1 + j(); x2 = emitter.x2 + j(); y2 = emitter.y2 + j(); speed = emitter.speed; size = 1.25; }
          else if (emitter.kind === 'seg') { const u = R(); x1 = x2 = emitter.x1 + (emitter.x2 - emitter.x1) * u + (R() - .5) * .5; y1 = y2 = emitter.y1 + (emitter.y2 - emitter.y1) * u + (R() - .5) * .5; }
          else if (emitter.kind === 'disc') { const angle = R() * 6.2832, r = Math.sqrt(R()) * emitter.r; x1 = x2 = emitter.x + Math.cos(angle) * r; y1 = y2 = emitter.y + Math.sin(angle) * r; size = 1.3; }
          else if (emitter.kind === 'ring') { const angle = R() * 6.2832; x1 = x2 = emitter.x + Math.cos(angle) * emitter.r + (R() - .5) * .5; y1 = y2 = emitter.y + Math.sin(angle) * emitter.r + (R() - .5) * .5; }
          else if (emitter.kind === 'blob') { const g = () => (R() + R() + R() - 1.5) * 1.1; x1 = x2 = emitter.x + g() * emitter.rx; y1 = y2 = emitter.y + g() * emitter.ry; }
          else { x1 = x2 = emitter.x + R() * emitter.w; y1 = y2 = emitter.y + R() * emitter.h; size = emitter.size2 || .9; } // a filled rectangle
        }
        P[i * 4] = x1; P[i * 4 + 1] = y1; P[i * 4 + 2] = x2; P[i * 4 + 3] = y2; Q[i * 3] = color; Q[i * 3 + 1] = speed; Q[i * 3 + 2] = size;
      }
    });
    [['aP0', 4], ['aP1', 4], ['aP2', 4], ['aQ0', 3], ['aQ1', 3], ['aQ2', 3], ['aSeed', 4]].forEach(([name, size]) => { const at = gl.getAttribLocation(program, name); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data[name], gl.STATIC_DRAW); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, size, gl.FLOAT, false, 0, 0); });
    gl.uniform3f(U.uAlpha, ...alphas);

    let step = 0, weights = [1, 0, 0], scan = -99, live = false, visible = true, time = 3, last = 0, pointerX = -99, pointerY = -99, near = 0, push = 0;
    const draw = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1), width = host.clientWidth, height = host.clientHeight; if (!width || !height) return;
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) { canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr); }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform3f(U.uW, ...weights); gl.uniform1f(U.uTime, time); gl.uniform1f(U.uScale, canvas.width / STAGE_W * 1.5); gl.uniform1f(U.uScan, scan); gl.uniform3f(U.uPtr, pointerX, pointerY, push);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, N);
    };
    const frame = now => {
      frameId = 0; if (disposed || !live || !visible || document.hidden) return;
      const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; time += dt;
      const ease = Math.min(1, dt * 2.2); weights = weights.map((value, k) => value + ((k === step ? 1 : 0) - value) * ease); push += (near - push) * Math.min(1, dt * 5);
      draw(); frameId = requestAnimationFrame(frame);
    };
    const wake = () => { if (!frameId && live && visible && !disposed) { last = performance.now(); frameId = requestAnimationFrame(frame); } };
    if (typeof IntersectionObserver === 'function') { observer = new IntersectionObserver(entries => { visible = entries[entries.length - 1].isIntersecting; wake(); }, {rootMargin: '40px'}); observer.observe(host); }
    host.addEventListener('pointermove', event => { if (event.pointerType !== 'mouse') return; const r = host.getBoundingClientRect(); pointerX = (event.clientX - r.left) / r.width * STAGE_W; pointerY = (event.clientY - r.top) / r.height * STAGE_H; near = 1; }, {signal});
    host.addEventListener('pointerleave', () => { near = 0; }, {signal});
    document.addEventListener('visibilitychange', wake, {signal});
    window.addEventListener('resize', () => { place(); if (!live) draw(); }, {signal});
    document.fonts?.ready?.then(() => { if (disposed) return; place(); if (!live) draw(); }).catch(() => {});
    canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); disposed = true; cancelAnimationFrame(frameId); host.classList.add('term-stage--plain'); }, {signal});
    draw();
    return {
      // step 0–2, progress 0–1 within it, and whether the picture is playing or held still.
      set(next, progress = 1, playing = false) {
        if (disposed) return; step = next; host.dataset.step = String(next); live = playing; scan = playing ? -30 + progress * (STAGE_W + 60) : -99;
        if (playing) wake(); else { cancelAnimationFrame(frameId); frameId = 0; weights = [0, 1, 2].map(k => (k === next ? 1 : 0)); push = 0; draw(); }
      },
      relabel,
      dispose() { if (disposed) return; disposed = true; cancelAnimationFrame(frameId); controller.abort(); observer?.disconnect(); gl.getExtension('WEBGL_lose_context')?.loseContext(); }
    };
  } catch (error) { console.warn('Term stage unavailable', error); host.classList.add('term-stage--plain'); return {set(next) { host.dataset.step = String(next); }, relabel, dispose() {}}; }
}
