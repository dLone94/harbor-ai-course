// Page backdrops: Build with AI, How it fits and Reviews each get a moving background of their
// own, drawn by one small WebGL particle system that sits where the neural field sits.
//   build   a building site seen from above the ground: a grid floor running into the distance,
//           pulses of light along its lines, columns that rise and settle
//   map     the signal's road: lanes of light flowing left to right through four gates, one per
//           stage; the chosen stage's gate lights up
//   review  constellations: stars, and lines that draw themselves between them
// Every particle has a place in all three, so moving between these pages morphs one backdrop
// into the next. They are decoration only (aria-hidden, no pointer events) and stay dim behind
// the text. With reduced motion a single still frame is drawn.
const VERTEX = `
attribute vec4 aA; attribute vec4 aB; attribute vec4 aC; attribute vec2 aC2; attribute vec4 aSeed;
uniform vec3 uW; uniform float uTime, uAspect, uDpr, uStage, uPulse, uFit, uShow; uniform vec2 uPtr;
varying vec3 vCol; varying float vA;
const float PI = 3.14159265;
const vec3 VIOLET = vec3(.55, .48, 1.), CYAN = vec3(.24, .84, .96), ICE = vec3(.82, .87, 1.), PERI = vec3(.62, .68, 1.);
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  // 1 · building site
  vec3 a = aA.xyz; vec3 colA = PERI; float brightA = 1.25, sizeA = 1.6;
  a.z = mod(aA.z + uTime * .55, 18.) - 16.;
  if (aA.w < .5) { brightA += 2.4 * pow(max(0., sin(a.z * 1.1 + uTime * 1.5 + aA.x * 2.3)), 16.); colA = mix(PERI, CYAN, .5); }
  else if (aA.w < 1.5) { brightA += 2.4 * pow(max(0., sin(aA.x * 1.3 - uTime * 1.8 + floor(aA.z) * 1.7)), 16.); }
  else {
    float site = hash(vec2(floor(aA.x + .5), floor(aA.z + .5)));
    float grow = smoothstep(0., 1., .5 + .5 * sin(uTime * .35 + site * 6.283));
    a.y = aA.y * (1.1 + 2.3 * site) * grow; colA = mix(VIOLET, CYAN, site); brightA = 2. + step(.93, aA.y) * 1.2 * grow; sizeA = 1.9;
  }
  a.y -= 1.35; a.x *= 1.05;
  // 2 · the signal's road
  vec3 b; vec3 colB; float brightB, sizeB = 1.;
  if (aB.z < .5) {
    float t = fract(aB.y + uTime * (.028 + aSeed.x * .05)), x = mix(-5.4, 5.4, t);
    float pinch = .22 + .78 * abs(sin((x - .8) * PI / 1.6));
    b = vec3(x, (aB.x - 2.5) * .46 * pinch + sin(x * .9 + aB.x * 1.7 + uTime * .3) * .3 * pinch + (aSeed.y - .5) * .1, cos(x * .7 + aB.x) * .5 + (aSeed.z - .5) * .2);
    colB = mix(VIOLET, CYAN, aB.x / 5.); float gate = floor((x + 3.2) / 1.6);
    brightB = .66 + .9 * pow(aSeed.w, 6.) + (abs(gate - uStage) < .5 ? .55 * (1. - pinch) * 1.6 : 0.);
  } else {
    float angle = aB.y + uTime * (.35 + aB.x * .08), lit = abs(aB.x - uStage) < .5 ? 1. : 0., r = (.86 + aB.w * .14) * (1. + lit * .12 * sin(uTime * 3.));
    b = vec3(-2.4 + aB.x * 1.6 + (aSeed.y - .5) * .05, cos(angle) * r, sin(angle) * r);
    colB = mix(ICE, CYAN, lit); brightB = .9 + lit * 1.3; sizeB = 1.1 + lit * .5;
  }
  b.xy *= uFit;
  // 3 · constellations
  float turn = sin(uTime * .07) * .18; vec3 c = aC.xyz; c.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * c.xz; c.y += sin(uTime * .1 + aC.x) * .06; c.xy *= mix(.75, 1., uFit);
  vec3 colC; float brightC, sizeC;
  if (aC.w < .5) { float twinkle = .55 + .45 * sin(uTime * (1.2 + aC2.y * 2.) + aC2.y * 40.); colC = mix(ICE, CYAN, aC2.y * .5); brightC = (1.2 + aSeed.w) * twinkle; sizeC = 1.7; }
  else { float cycle = fract(uTime * .045 + aC2.y), drawn = clamp(cycle * 2.6, 0., 1.), fade = 1. - smoothstep(.86, 1., cycle); colC = PERI; brightC = .85 * step(aC2.x, drawn) * fade + 1.4 * fade * exp(-pow((aC2.x - drawn) * 14., 2.)) * step(drawn, .995); sizeC = .85; }

  vec3 p = a * uW.x + b * uW.y + c * uW.z;
  // while one backdrop turns into another the particles swing out a little
  float between = 1. - max(uW.x, max(uW.y, uW.z));
  p += vec3(sin(aSeed.y * 37. + uTime), cos(aSeed.z * 53. + uTime * .9), sin(aSeed.x * 71. + uTime * .8)) * between * 1.1;
  p.x += uPtr.x * .22; p.y += uPtr.y * .14;
  float w = 5. - p.z;
  gl_Position = vec4(2.9 / uAspect * p.x, 2.9 * p.y, -.1 * w, w);
  float bright = brightA * uW.x + brightB * uW.y + brightC * uW.z, size = sizeA * uW.x + sizeB * uW.y + sizeC * uW.z, depth = 5. / w;
  gl_PointSize = clamp(size * (2.6 + aSeed.w * 3.2) * depth * uDpr * (1. + uPulse * .5), 1.6, 30.);
  vCol = (colA * uW.x + colB * uW.y + colC * uW.z) * (1. + uPulse);
  // on narrow screens the text covers most of the page, so the backdrop steps back
  vA = clamp(bright, 0., 2.6) * clamp(depth * 1.2, .3, 1.25) * uShow * mix(.5, 1., smoothstep(.45, 1., uFit));
}`;
const FRAGMENT = `
precision mediump float; varying vec3 vCol; varying float vA;
void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., 0., d); a = a * a * vA; gl_FragColor = vec4(vCol * a, a); }`;
const SCENES = {build: 0, map: 1, review: 2};
const none = {setScene() {}, setStage() {}, burst() {}, setReduced() {}, dispose() {}};

export function mountBackdrop(host, {reduced = () => false} = {}) {
  if (!host) return none;
  const canvas = document.createElement('canvas'); canvas.className = 'backdrop-canvas';
  const gl = canvas.getContext('webgl', {antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power'});
  if (!gl) return none;
  let disposed = false, frameId = 0;
  try {
    const shader = (type, source) => { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); return s; };
    const program = gl.createProgram(); gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX)); gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT)); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const U = {}; ['uW', 'uTime', 'uAspect', 'uDpr', 'uStage', 'uPulse', 'uFit', 'uShow', 'uPtr'].forEach(name => { U[name] = gl.getUniformLocation(program, name); });
    gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 0);

    const small = window.innerWidth < 700 || (navigator.hardwareConcurrency || 8) <= 4, N = small ? 9000 : 16000;
    const seeded = seed => { let x = seed >>> 0; return () => (x = (x * 1664525 + 1013904223) >>> 0) / 4294967296; }, R = seeded(20261112);
    const A = new Float32Array(N * 4), B = new Float32Array(N * 4), C = new Float32Array(N * 4), C2 = new Float32Array(N * 2), seed = new Float32Array(N * 4);
    // building sites: grid crossings away from the middle lane, so the page's text keeps a calm centre
    const sites = []; while (sites.length < 16) { const x = Math.round((R() - .5) * 16), z = Math.floor(R() * 18); if (Math.abs(x) >= 2 && !sites.some(site => site[0] === x && site[1] === z)) sites.push([x, z]); }
    // stars, each joined to its nearest neighbours
    const stars = Array.from({length: 64}, () => [(R() - .5) * 12.5, (R() - .5) * 7, -5.5 + R() * 6]), lines = [];
    stars.forEach((star, i) => { const near = stars.map((other, j) => [Math.hypot(star[0] - other[0], star[1] - other[1], star[2] - other[2]), j]).filter(pair => pair[1] !== i).sort((p, q) => p[0] - q[0]); for (const [distance, j] of near.slice(0, R() < .45 ? 2 : 1)) if (distance < 3.4 && !lines.some(line => (line[0] === i && line[1] === j) || (line[0] === j && line[1] === i))) lines.push([i, j, R()]); });
    for (let i = 0; i < N; i++) {
      for (let k = 0; k < 4; k++) seed[i * 4 + k] = R();
      const role = R();
      if (role < .42) { A[i * 4] = Math.round((R() - .5) * 18); A[i * 4 + 2] = R() * 18; }
      else if (role < .8) { A[i * 4] = (R() - .5) * 19; A[i * 4 + 2] = Math.floor(R() * 18); A[i * 4 + 3] = 1; }
      else { const site = sites[Math.floor(R() * sites.length)], corner = () => (R() < .5 ? -.3 : .3); A[i * 4 + 3] = 2; if (R() < .6) { A[i * 4] = site[0] + corner(); A[i * 4 + 2] = site[1] + corner(); A[i * 4 + 1] = R(); } else { const along = (R() - .5) * .6, flip = R() < .5; A[i * 4] = site[0] + (flip ? along : corner()); A[i * 4 + 2] = site[1] + (flip ? corner() : along); A[i * 4 + 1] = Math.ceil(R() * 4) / 4; } }
      if (R() < .78) { B[i * 4] = Math.floor(R() * 6); B[i * 4 + 1] = R(); } else { B[i * 4] = Math.floor(R() * 4); B[i * 4 + 1] = R() * 6.2832; B[i * 4 + 2] = 1; B[i * 4 + 3] = R(); }
      if (R() < .36 || !lines.length) { const k = Math.floor(R() * stars.length), star = stars[k], spread = () => (R() + R() + R() - 1.5) * .05; C[i * 4] = star[0] + spread(); C[i * 4 + 1] = star[1] + spread(); C[i * 4 + 2] = star[2] + spread(); C2[i * 2 + 1] = (k * .618) % 1; }
      else { const line = lines[Math.floor(R() * lines.length)], from = stars[line[0]], to = stars[line[1]], u = R(); C[i * 4] = from[0] + (to[0] - from[0]) * u; C[i * 4 + 1] = from[1] + (to[1] - from[1]) * u; C[i * 4 + 2] = from[2] + (to[2] - from[2]) * u; C[i * 4 + 3] = 1; C2[i * 2] = u; C2[i * 2 + 1] = line[2]; }
    }
    [['aA', A, 4], ['aB', B, 4], ['aC', C, 4], ['aC2', C2, 2], ['aSeed', seed, 4]].forEach(([name, data, size]) => { const at = gl.getAttribLocation(program, name); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, size, gl.FLOAT, false, 0, 0); });

    host.prepend(canvas);
    const controller = new AbortController(), {signal} = controller;
    let scene = -1, weights = [0, 0, 0], show = 0, time = 0, last = 0, stage = -1, pulse = 0, pointerX = 0, pointerY = 0, px = 0, py = 0;
    window.addEventListener('pointermove', event => { if (event.pointerType === 'mouse') { pointerX = event.clientX / window.innerWidth * 2 - 1; pointerY = 1 - event.clientY / window.innerHeight * 2; } }, {signal, passive: true});
    const draw = () => {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1), width = host.clientWidth, height = host.clientHeight; if (!width || !height) return;
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) { canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr); }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform3f(U.uW, ...weights); gl.uniform1f(U.uTime, time); gl.uniform1f(U.uAspect, width / height); gl.uniform1f(U.uDpr, dpr); gl.uniform1f(U.uStage, stage); gl.uniform1f(U.uPulse, pulse);
      gl.uniform1f(U.uFit, Math.min(1, (width / height) / 1.25)); gl.uniform1f(U.uShow, show); gl.uniform2f(U.uPtr, px, py);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, N);
    };
    const frame = now => {
      frameId = 0; if (disposed) return;
      const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
      if (!document.hidden) {
        time += dt; const ease = Math.min(1, dt * 1.7);
        weights = weights.map((value, k) => value + ((k === scene ? 1 : 0) - value) * ease);
        const total = weights[0] + weights[1] + weights[2]; if (total > .001) weights = weights.map(value => value / total);
        show += ((scene >= 0 ? 1 : 0) - show) * Math.min(1, dt * 2.2); pulse = Math.max(0, pulse - dt * 1.4);
        px += (pointerX - px) * Math.min(1, dt * 2.5); py += (pointerY - py) * Math.min(1, dt * 2.5);
        draw();
      }
      if (scene >= 0 || show > .01) frameId = requestAnimationFrame(frame); else { show = 0; gl.clear(gl.COLOR_BUFFER_BIT); }
    };
    const wake = () => { if (!frameId && !disposed) { last = performance.now(); frameId = requestAnimationFrame(frame); } };
    // With motion reduced: one still frame of the page's backdrop, no loop.
    const still = () => { cancelAnimationFrame(frameId); frameId = 0; weights = [0, 1, 2].map(k => (k === scene ? 1 : 0)); show = scene >= 0 ? 1 : 0; pulse = 0; px = 0; py = 0; time = 12; if (scene >= 0) draw(); else gl.clear(gl.COLOR_BUFFER_BIT); };
    window.addEventListener('resize', () => { if (reduced()) still(); }, {signal});
    canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); disposed = true; cancelAnimationFrame(frameId); canvas.remove(); }, {signal});
    return {
      /** 'build', 'map' or 'review' shows that backdrop; anything else fades it out. */
      setScene(name) { const next = SCENES[name] ?? -1; if (next >= 0 && show < .02) weights = [0, 1, 2].map(k => (k === next ? 1 : 0)); scene = next; if (reduced()) still(); else wake(); },
      setStage(index) { stage = Number.isFinite(index) ? index : -1; if (reduced()) still(); },
      burst() { if (!reduced() && scene >= 0) { pulse = 1; wake(); } },
      setReduced(on) { if (on) still(); else wake(); },
      dispose() { disposed = true; cancelAnimationFrame(frameId); controller.abort(); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); }
    };
  } catch (error) { console.warn('Backdrop unavailable', error); canvas.remove(); return none; }
}
