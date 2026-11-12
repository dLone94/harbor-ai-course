// Harbor neural field: a decorative full-page three.js background.
// Symbolic art (like signal-atlas.js), not a trace of real model internals.
// Loaded on demand from app.js after the first render so text paints first.
import * as THREE from 'three';

export const STAGE_LAYERS = [[0, 1], [1, 2], [2, 3, 4], [5, 6]];
const MODES = {
  home:   {p: [8, 5, 33],    t: [-8, 0, 0], dim: 1},
  lesson: {p: [-14, 20, 40], t: [-6, 0, 0], dim: .5},
  map:    {p: [0, 2, 44],    t: [0, -2, 0], dim: .9},
  build:  {p: [-34, 8, 18],  t: [0, 0, 0],  dim: .55},
  review: {p: [10, -5, 28],  t: [0, 0, 0],  dim: .5}
};
const WORDS = ['Book', ' dentist', 'Fri', 'day', 'Alex', ' send', 'the', ' draft', 'tok', 'en', '##ing', 'prompt', '{"', 'title', '":', 'context', '→', 'why', '?', 'RAG'];

// Points: nodes, halos (a cheap bloom), pulse heads and dust share one shader.
const POINT_VS = 'attribute float aGlow; attribute float aSize; attribute float aHi; attribute float aTint; uniform float uPR; uniform float uScale; varying float vG; varying float vH; varying float vF; varying float vT;' +
  'void main(){ vec4 mv = modelViewMatrix * vec4(position,1.); gl_PointSize = aSize * uScale * uPR * (1. + aGlow * 1.8) * (42. / -mv.z); gl_Position = projectionMatrix * mv; vG = aGlow; vH = aHi; vT = aTint; vF = smoothstep(130., 16., -mv.z); }';
const POINT_FS = 'uniform float uSquare; uniform float uDim; uniform float uAlpha; uniform vec3 uIvory; uniform vec3 uAmber; uniform vec3 uTeal; varying float vG; varying float vH; varying float vF; varying float vT;' +
  'void main(){ vec2 c = gl_PointCoord - .5; float d = mix(length(c), max(abs(c.x), abs(c.y)), uSquare) * 2.; if (d > 1.) discard;' +
  ' float core = mix(pow(1. - d, 2.6) + .5 * pow(1. - d, 12.), step(d, .42) * .9 + (1. - d) * .2, uSquare);' +
  ' float k = clamp(vH * .75 + vG, 0., 1.); vec3 hot = mix(uAmber, uTeal, vT);' +
  ' vec3 col = mix(uIvory * .8, hot, k) + vec3(1.) * pow(clamp(vG - .6, 0., 1.), 2.) * .6;' +
  ' gl_FragColor = vec4(col, core * (.26 + .74 * k) * uDim * vF * uAlpha); }';
// Edges carry a moving band of light ("flowing energy").
const EDGE_VS = 'attribute float aT; attribute float aS; attribute float aK; varying float vT; varying float vS; varying float vK; varying float vF;' +
  'void main(){ vec4 mv = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * mv; vT = aT; vS = aS; vK = aK; vF = smoothstep(130., 16., -mv.z); }';
const EDGE_FS = 'uniform float uTime; uniform float uDim; uniform float uBase; uniform vec3 uIvory; uniform vec3 uAmber; varying float vT; varying float vS; varying float vK; varying float vF;' +
  'void main(){ float flow = pow(fract(vT * 2. - uTime * .45 + vS), 10.);' +
  ' vec3 col = mix(uIvory * .55, uAmber, clamp(vK + flow * .6, 0., 1.));' +
  ' float a = (uBase * (.4 + .9 * vK) + flow * (.18 + .8 * vK)) * uDim * vF; gl_FragColor = vec4(col, a); }';
// Comet trails fade from tail to head.
const TRAIL_VS = 'attribute float aT; attribute float aTint; varying float vT; varying float vTint; varying float vF; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * mv; vT = aT; vTint = aTint; vF = smoothstep(130., 16., -mv.z); }';
const TRAIL_FS = 'uniform float uDim; uniform vec3 uAmber; uniform vec3 uTeal; varying float vT; varying float vTint; varying float vF; void main(){ gl_FragColor = vec4(mix(uAmber, uTeal, vTint), vT * vT * .9 * uDim * vF); }';

const unavailable = host => { host.dataset.field = 'unavailable'; return {setMode() {}, setStage() {}, burst() {}, setReduced() {}, setPaused() {}, dispose() {}}; };

/**
 * @param {HTMLElement} host  fixed, full-viewport container
 * @param {{direction?: 'field'|'lattice', reduced?: () => boolean, onStats?: (s: string) => void}} options
 */
export function mountNeuralField(host, {direction = 'field', reduced = () => false, onStats} = {}) {
  if (!host) return unavailable({dataset: {}});
  const B = direction === 'lattice';
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  host.prepend(canvas);

  let R;
  try { R = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true}); }
  catch { canvas.remove(); return unavailable(host); }
  host.dataset.field = 'ready';
  const PR = Math.min(2, window.devicePixelRatio || 1);
  R.setPixelRatio(PR); R.setClearColor(0x000000, 0);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(46, 1, .1, 500), world = new THREE.Group();
  scene.add(world);
  const IVORY = new THREE.Color('#f2f4fb'), AMBER = new THREE.Color('#a9b6ff'), TEAL = new THREE.Color('#3dd6f5');
  const ADD = THREE.AdditiveBlending;
  const pick = arr => arr[(Math.random() * arr.length) | 0];

  // Seven layers of nodes, left to right along x.
  const counts = B ? [9, 16, 25, 36, 25, 16, 9] : [10, 18, 26, 32, 26, 18, 10];
  const LX = l => (l - 3) * 9.5;
  const nodes = [], byLayer = [];
  counts.forEach((n, l) => {
    byLayer[l] = [];
    const side = Math.ceil(Math.sqrt(n)), R0 = 3 + n * .3;
    for (let i = 0; i < n; i++) {
      let y, z;
      if (B) { y = ((i % side) - (side - 1) / 2) * 2.3; z = (Math.floor(i / side) - (side - 1) / 2) * 2.3; }
      else { const ang = i * 2.39996, r = R0 * Math.sqrt((i + .5) / n); y = r * Math.cos(ang); z = r * Math.sin(ang); }
      nodes.push({x: LX(l) + (B ? 0 : (Math.random() - .5) * 1.4), y, z, l, glow: 0, hi: 0, hov: 0, out: []});
      byLayer[l].push(nodes.length - 1);
    }
  });
  const edges = [];
  nodes.forEach((n, i) => {
    if (n.l >= counts.length - 1) return;
    byLayer[n.l + 1].map(j => ({j, d: (nodes[j].y - n.y) ** 2 + (nodes[j].z - n.z) ** 2 + Math.random() * 30}))
      .sort((p, q) => p.d - q.d).slice(0, B ? 2 : 3)
      .forEach(({j}) => { edges.push([i, j]); n.out.push(edges.length - 1); });
  });

  const mkMat = (scale, alpha, square) => new THREE.ShaderMaterial({vertexShader: POINT_VS, fragmentShader: POINT_FS, transparent: true, depthWrite: false, blending: ADD,
    uniforms: {uPR: {value: PR}, uScale: {value: scale}, uAlpha: {value: alpha}, uSquare: {value: square}, uDim: {value: 1}, uIvory: {value: IVORY}, uAmber: {value: AMBER}, uTeal: {value: TEAL}}});
  const mat = mkMat(1, 1, B ? 1 : 0), halo = mkMat(B ? 3.2 : 4.2, B ? .12 : .16, 0);
  const mkGeo = (n, size, hi, glow) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array(n).fill(size), 1));
    g.setAttribute('aHi', new THREE.BufferAttribute(new Float32Array(n).fill(hi), 1));
    g.setAttribute('aGlow', new THREE.BufferAttribute(new Float32Array(n).fill(glow), 1));
    g.setAttribute('aTint', new THREE.BufferAttribute(new Float32Array(n), 1));
    return g;
  };
  const addPts = (g, m) => { const p = new THREE.Points(g, m); p.frustumCulled = false; world.add(p); return p; };
  const nG = mkGeo(nodes.length, B ? 7 : 9, 0, 0);
  nodes.forEach((n, i) => nG.attributes.position.array.set([n.x, n.y, n.z], i * 3));
  addPts(nG, halo); addPts(nG, mat);

  const eG = new THREE.BufferGeometry(), ePos = new Float32Array(edges.length * 6), eT = new Float32Array(edges.length * 2), eS = new Float32Array(edges.length * 2), eK = new Float32Array(edges.length * 2);
  edges.forEach(([i, j], k) => { ePos.set([nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z], k * 6); eT.set([0, 1], k * 2); const s = Math.random(); eS.set([s, s], k * 2); });
  eG.setAttribute('position', new THREE.BufferAttribute(ePos, 3));
  eG.setAttribute('aT', new THREE.BufferAttribute(eT, 1)); eG.setAttribute('aS', new THREE.BufferAttribute(eS, 1)); eG.setAttribute('aK', new THREE.BufferAttribute(eK, 1));
  const eMat = new THREE.ShaderMaterial({vertexShader: EDGE_VS, fragmentShader: EDGE_FS, transparent: true, depthWrite: false, blending: ADD,
    uniforms: {uTime: {value: 0}, uDim: {value: 1}, uBase: {value: B ? .2 : .16}, uIvory: {value: IVORY}, uAmber: {value: AMBER}}});
  world.add(new THREE.LineSegments(eG, eMat));

  // Pulses ("tokens"): glowing heads with comet trails; about a fifth are teal.
  const NP = B ? 170 : 260;
  const pG = mkGeo(NP, B ? 4.5 : 5.5, 1, .55), pHalo = mkGeo(NP, B ? 4.5 : 5.5, 1, .55);
  pHalo.setAttribute('position', pG.attributes.position);
  addPts(pHalo, halo); addPts(pG, mat);
  const tG = new THREE.BufferGeometry(), tPos = new Float32Array(NP * 6), tT = new Float32Array(NP * 2), tTint = new Float32Array(NP * 2);
  for (let i = 0; i < NP; i++) tT.set([0, 1], i * 2);
  tG.setAttribute('position', new THREE.BufferAttribute(tPos, 3)); tG.setAttribute('aT', new THREE.BufferAttribute(tT, 1)); tG.setAttribute('aTint', new THREE.BufferAttribute(tTint, 1));
  const tMat = new THREE.ShaderMaterial({vertexShader: TRAIL_VS, fragmentShader: TRAIL_FS, transparent: true, depthWrite: false, blending: ADD, uniforms: {uDim: {value: 1}, uAmber: {value: AMBER}, uTeal: {value: TEAL}}});
  const trails = new THREE.LineSegments(tG, tMat); trails.frustumCulled = false; world.add(trails);
  const layerEdges = counts.map((_, l) => edges.map((e, k) => nodes[e[0]].l === l ? k : -1).filter(k => k >= 0));
  const pulses = Array.from({length: NP}, (_, i) => {
    const tint = Math.random() < .22 ? 1 : 0;
    pG.attributes.aTint.array[i] = tint; pHalo.attributes.aTint.array[i] = tint; tTint.set([tint, tint], i * 2);
    return {e: pick(layerEdges[(Math.random() * 6) | 0]), t: Math.random(), v: .35 + Math.random() * .6};
  });
  pG.attributes.aTint.needsUpdate = pHalo.attributes.aTint.needsUpdate = true;

  let dust = null, scan = null;
  if (!B) { // Direction "field": a drifting dust shell
    const nd = 900, dG = mkGeo(nd, 2.2, 0, 0), arr = dG.attributes.position.array;
    for (let i = 0; i < nd; i++) { const r = 30 + Math.random() * 70, th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1); arr.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * .6, r * Math.sin(ph) * Math.sin(th)], i * 3); }
    dust = addPts(dG, mat);
  } else { // Direction "lattice": floor grid, layer frames, sweeping scan plane
    const grid = new THREE.GridHelper(220, 88, 0x3d4744, 0x171b33); grid.position.y = -15; grid.material.transparent = true; grid.material.opacity = .55; world.add(grid);
    const frameMat = new THREE.LineBasicMaterial({color: 0x8a948f, transparent: true, opacity: .22});
    counts.forEach((n, l) => { const side = Math.ceil(Math.sqrt(n)), h = (side - 1) / 2 * 2.3 + 1.6, x = LX(l);
      world.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([[-h, -h], [h, -h], [h, h], [-h, h], [-h, -h]].map(([y, z]) => new THREE.Vector3(x, y, z))), frameMat)); });
    const sg = new THREE.PlaneGeometry(30, 30);
    scan = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({color: 0xa9b6ff, transparent: true, opacity: .05, side: THREE.DoubleSide, blending: ADD, depthWrite: false}));
    scan.rotation.y = Math.PI / 2; world.add(scan);
    scan.add(new THREE.LineSegments(new THREE.EdgesGeometry(sg), new THREE.LineBasicMaterial({color: 0xa9b6ff, transparent: true, opacity: .6})));
  }

  // Shockwave rings on burst.
  const rings = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.96, 1, 96), new THREE.MeshBasicMaterial({color: 0xa9b6ff, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: ADD, depthWrite: false}));
    m.rotation.y = Math.PI / 2; m.position.x = LX(0); world.add(m); return {m, t: 1}; });
  let ringI = 0, kick = 0;

  // Word tokens drift into the first layer and light it up.
  const mkWord = w => { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d');
    g.font = '34px "Harbor Mono", ui-monospace, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(169,182,255,.16)'; const tw = g.measureText(w).width + 28; g.fillRect(128 - tw / 2, 10, tw, 44);
    g.strokeStyle = 'rgba(169,182,255,.7)'; g.lineWidth = 2; g.strokeRect(128 - tw / 2, 10, tw, 44);
    g.fillStyle = '#f2f4fb'; g.fillText(w, 128, 33); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const texCache = {}, tex = w => texCache[w] || (texCache[w] = mkWord(w));
  const toks = Array.from({length: B ? 10 : 14}, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: tex(pick(WORDS)), transparent: true, depthWrite: false, blending: ADD, opacity: 0}));
    s.scale.set(4, 1, 1); world.add(s); return {s, x: 0, y: 0, z: 0, v: 0}; });
  const respawn = (tk, first) => { tk.x = LX(0) - 14 - Math.random() * (first ? 30 : 12); tk.y = (Math.random() - .5) * 14; tk.z = (Math.random() - .5) * 14; tk.v = 2.5 + Math.random() * 3; tk.s.material.map = tex(pick(WORDS)); tk.s.material.needsUpdate = true; };
  toks.forEach(tk => respawn(tk, true));
  const fireFrom = (nodeIdx, n) => { const out = nodes[nodeIdx].out; if (!out.length) return; for (let i = 0; i < n; i++) { const p = pulses[(Math.random() * NP) | 0]; p.e = pick(out); p.t = 0; } };

  let mode = MODES.home, stage = -1, isReduced = Boolean(reduced()), mx = 0, my = 0, dim = 0, raf = 0, last = performance.now(), statT = 0, time = 0, disposed = false, paused = false;
  const cp = new THREE.Vector3(60, 34, 110), ct = new THREE.Vector3(), tp = new THREE.Vector3(), tt = new THREE.Vector3(), v3 = new THREE.Vector3();
  const controller = new AbortController();
  window.addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, {signal: controller.signal, passive: true});
  const resize = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  const ro = new ResizeObserver(resize); ro.observe(host); resize();
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); raf = 0; if (!document.hidden && !disposed && !paused) { last = performance.now(); raf = requestAnimationFrame(loop); } }, {signal: controller.signal});
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; host.dataset.field = 'unavailable'; }, {signal: controller.signal});

  function loop(now) {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const sp = isReduced ? .12 : 1; time += dt * sp;
    const prog = Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
    tp.set(mode.p[0] + (isReduced ? 0 : mx * 3), mode.p[1] - (isReduced ? 0 : my * 2) + prog * 6, mode.p[2] - prog * 6); tt.set(...mode.t);
    if (isReduced) { cp.copy(tp); ct.copy(tt); } else { cp.lerp(tp, .03); ct.lerp(tt, .04); }
    cam.position.copy(cp); cam.lookAt(ct);
    kick *= .93; cam.fov = 46 - (isReduced ? 0 : kick * 2.5); cam.updateProjectionMatrix();
    world.rotation.y = isReduced ? 0 : Math.sin(now * .00008) * .18 + prog * .5;
    world.updateMatrixWorld();
    if (dust) dust.rotation.y += dt * .012 * sp;
    dim += (mode.dim - dim) * .04;
    mat.uniforms.uDim.value = halo.uniforms.uDim.value = eMat.uniforms.uDim.value = tMat.uniforms.uDim.value = dim;
    eMat.uniforms.uTime.value = time;

    const hiSet = stage >= 0 ? STAGE_LAYERS[stage] : null;
    const sx = scan ? ((time / 6) % 1) * 66 - 33 : 1e9;
    if (scan) scan.position.x = sx;
    const mxN = mx * 2, myN = -my * 2;
    const gA = nG.attributes.aGlow.array, hA = nG.attributes.aHi.array;
    nodes.forEach((n, i) => {
      n.hi += ((hiSet && hiSet.includes(n.l) ? 1 : 0) - n.hi) * .06;
      if (scan && Math.abs(n.x - sx) < 1.2) n.glow = Math.max(n.glow, .9);
      // Cursor spotlight: nodes near the pointer brighten and sometimes fire.
      v3.set(n.x, n.y, n.z).applyMatrix4(world.matrixWorld).project(cam);
      const dx = (v3.x - mxN) * cam.aspect, dy = v3.y - myN, near = isReduced ? 0 : Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / .16);
      n.hov += (near - n.hov) * .12;
      if (near > .85 && Math.random() < .02 * sp) fireFrom(i, 1);
      n.glow *= .95; gA[i] = Math.min(1.4, n.glow + n.hov * .8); hA[i] = n.hi;
    });
    nG.attributes.aGlow.needsUpdate = nG.attributes.aHi.needsUpdate = true;
    edges.forEach(([i, j], k) => { const v = Math.min(1, (nodes[i].hi + nodes[j].hi) * .5 + (nodes[i].glow + nodes[j].glow) * .3 + (nodes[i].hov + nodes[j].hov) * .4); eK[k * 2] = eK[k * 2 + 1] = v; });
    eG.attributes.aK.needsUpdate = true;
    const pp = pG.attributes.position.array;
    pulses.forEach((p, i) => {
      p.t += p.v * dt * sp * 1.2;
      if (p.t >= 1) { const j = edges[p.e][1]; nodes[j].glow = Math.min(1.3, nodes[j].glow + .5); const out = nodes[j].out; p.e = out.length ? pick(out) : pick(layerEdges[Math.random() < .7 ? 0 : 1]); p.t = 0; }
      const [i0, j0] = edges[p.e], A = nodes[i0], Bn = nodes[j0], t = p.t, t2 = Math.max(0, t - .32);
      const hx = A.x + (Bn.x - A.x) * t, hy = A.y + (Bn.y - A.y) * t, hz = A.z + (Bn.z - A.z) * t;
      pp[i * 3] = hx; pp[i * 3 + 1] = hy; pp[i * 3 + 2] = hz;
      tPos.set([A.x + (Bn.x - A.x) * t2, A.y + (Bn.y - A.y) * t2, A.z + (Bn.z - A.z) * t2, hx, hy, hz], i * 6);
    });
    pG.attributes.position.needsUpdate = true; tG.attributes.position.needsUpdate = true;
    rings.forEach(r => { if (r.t >= 1) { r.m.material.opacity = 0; return; } r.t = Math.min(1, r.t + dt * .7); const e = 1 - Math.pow(1 - r.t, 3); r.m.scale.setScalar(2 + e * 22); r.m.material.opacity = (1 - r.t) * .55 * dim; });
    toks.forEach(tk => {
      tk.x += tk.v * dt * sp; const end = LX(0) - 1, start = end - 26, life = Math.min(1, Math.max(0, (tk.x - start) / 26));
      tk.s.position.set(tk.x, tk.y + Math.sin(time * 1.3 + tk.z) * .4, tk.z);
      tk.s.material.opacity = Math.min(life * 3, 1, (end - tk.x) / 3) * .85 * dim;
      if (tk.x >= end) {
        let best = byLayer[0][0], bd = 1e9; byLayer[0].forEach(i => { const d = (nodes[i].y - tk.y) ** 2 + (nodes[i].z - tk.z) ** 2; if (d < bd) { bd = d; best = i; } });
        nodes[best].glow = 1.4; fireFrom(best, 3); respawn(tk, false);
      }
    });
    R.render(scene, cam);
    if (onStats && (statT += dt) > .5) { statT = 0; onStats(`Tokens in flight ${NP} · Nodes ${nodes.length} · Links ${edges.length}`); }
  }
  if (!document.hidden) raf = requestAnimationFrame(loop);

  return {
    /** 'home' | 'lesson' | 'map' | 'build' | 'review' */
    setMode(name) { mode = MODES[name] || MODES.home; },
    /** 0–3 lights a Signal Console / map stage; -1 clears */
    setStage(i) { stage = Number.isInteger(i) && i >= 0 && i < STAGE_LAYERS.length ? i : -1; },
    /** Fire a fresh request through the network (lesson step, quiz check, mission change) */
    burst() { if (disposed) return; byLayer[0].forEach(i => { nodes[i].glow = 1.3; fireFrom(i, 4); }); const r = rings[ringI++ % 3]; r.t = 0; kick = 1; },
    setReduced(value) { isReduced = Boolean(value); },
    /** Rest while something opaque covers the whole field (the homepage voyage), and pick up again after. */
    setPaused(value) { const on = Boolean(value); if (on === paused || disposed) return; paused = on; cancelAnimationFrame(raf); raf = 0; if (!paused && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } },
    dispose() {
      disposed = true; cancelAnimationFrame(raf); controller.abort(); ro.disconnect();
      Object.values(texCache).forEach(t => t.dispose());
      scene.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose?.(); o.material?.dispose?.(); });
      R.dispose(); canvas.remove(); delete host.dataset.field;
    }
  };
}
