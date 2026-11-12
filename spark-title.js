// A page title made of light. Particles fly in and settle into the heading's own letters; the
// real heading then fades in on top, so the text stays crisp, selectable and readable by screen
// readers, and a thin shimmer stays behind that ripples away from the pointer. When the heading's
// text changes (another language, another level) the particles re-form the new words.
// With reduced motion or without WebGL nothing is mounted and the heading simply shows.
const VERTEX = `
attribute vec2 aFrom; attribute vec2 aTo; attribute vec4 aSeed; attribute float aTint;
uniform vec2 uRes; uniform float uForm, uMorph, uTime, uDpr, uCalm; uniform vec3 uPtr;
varying vec3 vCol; varying float vA;
float ease(float t){ return t*t*(3.-2.*t); }
void main(){
  vec2 to = mix(aFrom, aTo, ease(clamp(uMorph * 1.4 - aSeed.x * .4, 0., 1.)));
  float it = ease(clamp(uForm * 1.5 - aSeed.w * .5, 0., 1.));
  vec2 cloud = to + (aSeed.yz - .5) * vec2(uRes.x * .7, uRes.y * 1.5);
  vec2 p = mix(cloud, to, it);
  float swing = sin(it * 3.14159) + sin(uMorph * 3.14159) * .7;
  p += vec2(sin(aSeed.y * 37. + uTime * .9), cos(aSeed.z * 53. + uTime * .8)) * (1. + swing * 14.);
  vec2 d = p - uPtr.xy; float f = exp(-dot(d, d) / 4200.) * uPtr.z; p += normalize(d + vec2(.001)) * f * 22.;
  gl_Position = vec4(p.x / uRes.x * 2. - 1., 1. - p.y / uRes.y * 2., 0., 1.);
  float twinkle = .5 + .5 * sin(uTime * 2.2 + aSeed.x * 40.);
  gl_PointSize = (1.6 + aSeed.w * 2.2) * uDpr * (1. + f * 1.2) * mix(1., .75 + twinkle * .6, uCalm);
  vec3 accent = mix(vec3(.55, .48, 1.), vec3(.24, .84, .96), clamp(to.x / uRes.x, 0., 1.));
  vCol = mix(vec3(.82, .87, 1.), accent, aTint) * (1. + f);
  vA = (.35 + .65 * it) * mix(.95, .16 + .6 * twinkle * twinkle, uCalm) * (1. + f * 2.);
}`;
const FRAGMENT = `
precision mediump float; varying vec3 vCol; varying float vA;
void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., 0., d); a = a * a * vA; gl_FragColor = vec4(vCol * a, a); }`;
const PAD_X = 56, PAD_Y = 44, clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const none = {setReduced() {}, dispose() {}};

export function mountSparkTitle(heading, {reduced = () => false, onLost = () => {}} = {}) {
  if (!heading?.isConnected || reduced() || typeof heading.getClientRects !== 'function') return none;
  const host = heading.parentElement, canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', {antialias: false, alpha: true, premultipliedAlpha: true});
  if (!gl || !host) return none;
  const controller = new AbortController(), {signal} = controller;
  let disposed = false, frameId = 0, observer = null, resizer = null, watcher = null;
  const dispose = () => {
    if (disposed) return; disposed = true; cancelAnimationFrame(frameId); controller.abort(); observer?.disconnect(); resizer?.disconnect(); watcher?.disconnect();
    heading.classList.remove('spark-title', 'is-forming'); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
  try {
    const shader = (type, source) => { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); return s; };
    const program = gl.createProgram(); gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX)); gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT)); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const U = {}; ['uRes', 'uForm', 'uMorph', 'uTime', 'uDpr', 'uCalm', 'uPtr'].forEach(name => { U[name] = gl.getUniformLocation(program, name); });
    gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 0);

    // The heading's own words, drawn where the browser laid them out, become the particles' targets.
    const board = document.createElement('canvas'), pen = board.getContext('2d', {willReadFrequently: true});
    const read = () => {
      const box = heading.getBoundingClientRect(); if (box.width < 4 || box.height < 4) return null;
      // Room around the letters for arriving particles, but never past the edge of the page.
      const left = Math.floor(clamp(box.left, 0, PAD_X)), right = Math.floor(clamp(document.documentElement.clientWidth - box.right, 0, PAD_X));
      const width = Math.ceil(box.width + left + right), height = Math.ceil(box.height + PAD_Y * 2);
      board.width = width; board.height = height; pen.textBaseline = 'middle';
      const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT), range = document.createRange();
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const style = getComputedStyle(node.parentElement), upper = style.textTransform === 'uppercase';
        pen.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        if ('letterSpacing' in pen) pen.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing;
        pen.fillStyle = node.parentElement.closest('em') ? 'rgb(255,0,0)' : 'rgb(255,255,255)';
        for (const match of node.data.matchAll(/\S+/g)) {
          range.setStart(node, match.index); range.setEnd(node, match.index + match[0].length);
          const rect = range.getClientRects()[0]; if (!rect) continue;
          pen.fillText(upper ? match[0].toUpperCase() : match[0], rect.left - box.left + left, rect.top - box.top + PAD_Y + rect.height / 2);
        }
      }
      const image = pen.getImageData(0, 0, width, height).data, pixels = [];
      for (let y = 0; y < height; y += 2) for (let x = 0; x < width; x += 2) { const at = (y * width + x) * 4; if (image[at + 3] > 110) pixels.push(x, y, image[at + 1] < 128 ? 1 : 0); }
      return pixels.length ? {width, height, left, pixels} : null;
    };
    let shape = read(); if (!shape) { dispose(); return none; }
    const N = clamp(Math.round(shape.pixels.length / 3 * 2.2), 2500, 14000), R = Math.random;
    const from = new Float32Array(N * 2), to = new Float32Array(N * 2), seed = new Float32Array(N * 4), tint = new Float32Array(N), buffers = {};
    const attribute = (name, data, size) => { const at = gl.getAttribLocation(program, name); buffers[name] = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffers[name]); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, size, gl.FLOAT, false, 0, 0); };
    const send = (name, data) => { gl.bindBuffer(gl.ARRAY_BUFFER, buffers[name]); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); };
    const aim = () => { const count = shape.pixels.length / 3; for (let i = 0; i < N; i++) { const k = Math.floor(R() * count) * 3; to[i * 2] = shape.pixels[k] + R() * 2; to[i * 2 + 1] = shape.pixels[k + 1] + R() * 2; tint[i] = shape.pixels[k + 2] || R() < .14 ? 1 : 0; } };
    for (let i = 0; i < N * 4; i++) seed[i] = R();
    aim(); from.set(to);
    attribute('aFrom', from, 2); attribute('aTo', to, 2); attribute('aSeed', seed, 4); attribute('aTint', tint, 1);

    // The canvas sits over the heading, a little larger so the particles have room to arrive.
    if (getComputedStyle(host).position === 'static') host.classList.add('spark-host');
    canvas.className = 'spark-canvas'; canvas.setAttribute('aria-hidden', 'true'); heading.after(canvas); heading.classList.add('spark-title', 'is-forming');
    const fit = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.style.left = `${heading.offsetLeft - shape.left}px`; canvas.style.top = `${heading.offsetTop - PAD_Y}px`; canvas.style.width = `${shape.width}px`; canvas.style.height = `${shape.height}px`;
      canvas.width = Math.round(shape.width * dpr); canvas.height = Math.round(shape.height * dpr); gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(U.uRes, shape.width, shape.height); gl.uniform1f(U.uDpr, dpr);
    };
    fit();

    let form = 0, morph = 1, calm = 0, time = 0, last = 0, visible = true, pointerX = -999, pointerY = -999, near = 0, push = 0, again = 0;
    // New words or a new size: the particles leave their old places for the new ones.
    const reshape = () => {
      if (disposed) return; const next = read(); if (!next) return;
      from.set(to); shape = next; aim(); send('aFrom', from); send('aTo', to); send('aTint', tint); fit(); morph = 0;
    };
    const later = () => { clearTimeout(again); again = setTimeout(reshape, 120); };
    watcher = new MutationObserver(later); watcher.observe(heading, {subtree: true, childList: true, characterData: true});
    if (typeof ResizeObserver === 'function') { let first = true; resizer = new ResizeObserver(() => { if (first) first = false; else later(); }); resizer.observe(heading); }
    if (typeof IntersectionObserver === 'function') { observer = new IntersectionObserver(entries => { visible = entries[entries.length - 1].isIntersecting; }); observer.observe(canvas); }
    window.addEventListener('pointermove', event => { const r = canvas.getBoundingClientRect(); pointerX = event.clientX - r.left; pointerY = event.clientY - r.top; near = pointerX > -40 && pointerY > -40 && pointerX < r.width + 40 && pointerY < r.height + 40 ? 1 : 0; }, {signal, passive: true});
    document.fonts?.ready?.then(later).catch(() => {}); // the display font may arrive after the first layout
    canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); dispose(); }, {signal});

    const frame = now => {
      if (disposed) return;
      if (!heading.isConnected) { dispose(); onLost(); return; }
      frameId = requestAnimationFrame(frame);
      if (!visible || document.hidden) { last = now; return; }
      const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; time += dt;
      form = Math.min(1, form + dt / 1.25); morph = Math.min(1, morph + dt / .9);
      if (form > .8) heading.classList.remove('is-forming');
      calm += ((form >= 1 && morph >= 1 ? 1 : 0) - calm) * Math.min(1, dt * 2.5); push += (near - push) * Math.min(1, dt * 5);
      gl.uniform1f(U.uForm, form); gl.uniform1f(U.uMorph, morph); gl.uniform1f(U.uTime, time); gl.uniform1f(U.uCalm, calm); gl.uniform3f(U.uPtr, pointerX, pointerY, push);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, N);
    };
    signal.addEventListener('abort', () => clearTimeout(again));
    frameId = requestAnimationFrame(frame);
  } catch (error) { console.warn('Spark title unavailable', error); dispose(); return none; }
  return {setReduced(on) { if (on) dispose(); }, dispose};
}
