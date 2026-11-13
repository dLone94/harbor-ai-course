// The live layer: small motion that answers what the reader does, on every screen.
//  · a ribbon of light follows the mouse and sheds a few sparks; buttons and links spark when pressed
//  · blocks of a page rise into focus as they come into view
//  · cards lean toward the pointer and light up
//  · a right answer, a finished game level or a change of page sets off a burst of light
// Everything is drawn on one transparent canvas over the page (it never takes clicks) or done
// with classes; with reduced motion none of it runs.
const RISE = '#main.page > *, #main .page > *, #main > section, #main .lesson-panel, #main .path-card, #main .spotlight, #main .review-card, #main .exam-card, #main .bh-tile, #main .bh-world, #main .bh-howto > *, #main .pipeline-node, #main .lesson-link';
const CARDS = '.path-card, .spotlight, .review-card, .exam-card, .bh-tile, .bh-howto > *, .pt-tiles > *';
const WINS = '.bh-done, .pt-done', RIGHT = '.feedback.success, .answer-option.correct, .result-tag.is-correct';
const COLORS = [[169, 150, 255], [61, 214, 245], [240, 244, 255]];
// The ribbon behind the mouse: how long a point of it stays lit, how far apart its dots are drawn,
// and its colours from the fading end (violet) through cyan to the bright head.
const TAIL = 420, STEP = 2.5, SHADES = 12;
// The canvas covers the whole window, so its size is the cost of every frame. Soft light needs
// no sharp pixels: the drawing surface is kept under about 2.4 million of them on any screen.
const BUDGET = 2.4e6;
const none = {page() {}, burst() {}, setReduced() {}, dispose() {}};

export function mountLive({reduced = () => false, onReward = () => {}} = {}) {
  const canvas = document.createElement('canvas'), pen = canvas.getContext('2d');
  if (!pen) return none;
  canvas.id = 'live-layer'; canvas.setAttribute('aria-hidden', 'true'); document.body.append(canvas);
  const controller = new AbortController(), {signal} = controller, R = Math.random;
  // One soft dot per colour, drawn once and stamped for every particle.
  const dot = ([r, g, b]) => { const sprite = document.createElement('canvas'); sprite.width = sprite.height = 48; const d = sprite.getContext('2d'), fill = d.createRadialGradient(24, 24, 0, 24, 24, 24); fill.addColorStop(0, `rgba(${r},${g},${b},1)`); fill.addColorStop(.35, `rgba(${r},${g},${b},.45)`); fill.addColorStop(1, `rgba(${r},${g},${b},0)`); d.fillStyle = fill; d.fillRect(0, 0, 48, 48); return sprite; };
  const sprites = COLORS.map(dot);
  const blend = (a, b, t) => a.map((value, i) => Math.round(value + (b[i] - value) * t));
  const shades = Array.from({length: SHADES}, (_, i) => { const t = i / (SHADES - 1); return dot(t < .5 ? blend(COLORS[0], COLORS[1], t * 2) : blend(COLORS[1], COLORS[2], t * 2 - 1)); });
  let particles = [], rings = [], path = [], frameId = 0, last = 0, dpr = 1, width = 0, height = 0, quietUntil = 0, lit = null, watcher = null, rise = null, disposed = false;
  const size = () => { width = window.innerWidth; height = window.innerHeight; dpr = Math.max(.5, Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(BUDGET / Math.max(1, width * height)))); canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr); };
  // The app's own answer is asked every time: a remembered flag can lag behind the device setting.
  const quiet = () => reduced();
  size(); window.addEventListener('resize', size, {signal});

  // The ribbon is drawn as one unbroken line through every place the mouse has been, so it has
  // no gaps however fast the mouse moves. Corners are rounded, dots are spaced evenly along it,
  // and each fades and thins with the age of its place on the line.
  const stamp = (x, y, time, now) => {
    const life = 1 - (now - time) / TAIL; if (life <= 0) return;
    const s = 4 + 16 * life; pen.globalAlpha = .25 * life * life; pen.drawImage(shades[Math.min(SHADES - 1, Math.floor(life * SHADES))], x - s / 2, y - s / 2, s, s);
  };
  const ribbon = now => {
    while (path.length > 1 && now - path[1].t > TAIL) path.shift();
    if (path.length && now - path[path.length - 1].t > TAIL) path = [];
    let owed = 0;
    // From the middle of one stretch to the middle of the next, bending at the point between.
    const piece = (ax, ay, at, cx, cy, ct, bx, by, bt) => {
      const steps = Math.max(1, Math.ceil((Math.hypot(cx - ax, cy - ay) + Math.hypot(bx - cx, by - cy)) / 1.5)); let px = ax, py = ay;
      for (let k = 1; k <= steps; k++) {
        const u = k / steps, v = 1 - u, x = v * v * ax + 2 * v * u * cx + u * u * bx, y = v * v * ay + 2 * v * u * cy + u * u * by;
        owed += Math.hypot(x - px, y - py); px = x; py = y;
        if (owed >= STEP) { owed %= STEP; stamp(x, y, v * v * at + 2 * v * u * ct + u * u * bt, now); }
      }
    };
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1], b = path[i]; if (b.start) continue;
      const first = i === 1 || a.start, end = i === path.length - 1 || path[i + 1].start, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, mt = (a.t + b.t) / 2;
      if (first) piece(a.x, a.y, a.t, (a.x + mx) / 2, (a.y + my) / 2, (a.t + mt) / 2, mx, my, mt);
      if (end) piece(mx, my, mt, (mx + b.x) / 2, (my + b.y) / 2, (mt + b.t) / 2, b.x, b.y, b.t);
      else { const c = path[i + 1]; piece(mx, my, mt, b.x, b.y, b.t, (b.x + c.x) / 2, (b.y + c.y) / 2, (b.t + c.t) / 2); }
    }
  };

  // Cards lean toward the pointer. The lean is eased here, frame by frame, and only the card's
  // transform changes, so following the mouse never repaints the card or its glow.
  const leaning = new Map();
  let aimX = 0, aimY = 0;
  const lean = dt => {
    if (!leaning.size) return;
    const box = lit && leaning.has(lit) ? lit.getBoundingClientRect() : null, k = 1 - Math.exp(-dt * 13);
    for (const [card, state] of leaning) {
      const on = card === lit && box && box.width > 0;
      const rx = on ? -((aimY - box.top) / box.height - .5) * 5 : 0, ry = on ? ((aimX - box.left) / box.width - .5) * 6 : 0, lift = on ? -3 : 0;
      state.rx += (rx - state.rx) * k; state.ry += (ry - state.ry) * k; state.lift += (lift - state.lift) * k;
      if (!on && (!card.isConnected || Math.abs(state.rx) + Math.abs(state.ry) + Math.abs(state.lift) < .02)) { card.classList.remove('is-leaning'); leaning.delete(card); continue; }
      card.style.setProperty('--live-rx', `${state.rx.toFixed(3)}deg`); card.style.setProperty('--live-ry', `${state.ry.toFixed(3)}deg`); card.style.setProperty('--live-lift', `${state.lift.toFixed(2)}px`);
    }
  };
  const light = card => {
    if (card === lit) return; lit?.classList.remove('is-lit'); lit = card || null;
    if (lit) { lit.classList.add('is-lit', 'is-leaning'); if (!leaning.has(lit)) leaning.set(lit, {rx: 0, ry: 0, lift: 0}); }
  };

  let idle = 0;
  const frame = now => {
    frameId = 0; const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    lean(dt);
    pen.setTransform(dpr, 0, 0, dpr, 0, 0); pen.clearRect(0, 0, width, height); pen.globalCompositeOperation = 'lighter';
    ribbon(performance.now());
    const drag = Math.pow(.9, dt * 60);
    particles = particles.filter(p => {
      p.age += dt; if (p.age >= p.life) return false;
      p.vx *= drag; p.vy = p.vy * drag + p.fall * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      const left = 1 - p.age / p.life, s = p.size * (.5 + .5 * left); pen.globalAlpha = p.alpha * left * left; pen.drawImage(sprites[p.color], p.x - s / 2, p.y - s / 2, s, s); return true;
    });
    rings = rings.filter(ring => {
      ring.age += dt; if (ring.age >= ring.life) return false; if (ring.age < 0) return true;
      const t = ring.age / ring.life, ease = 1 - (1 - t) * (1 - t); pen.globalAlpha = (1 - t) * .7; pen.lineWidth = 2.5 * (1 - t) + .5; pen.strokeStyle = `rgb(${COLORS[ring.color].join(',')})`;
      pen.beginPath(); pen.arc(ring.x, ring.y, ring.reach * ease, 0, 6.2832); pen.stroke(); return true;
    });
    pen.globalAlpha = 1;
    // A card under a resting mouse needs a few more frames to finish its lean, then nothing.
    const drawing = particles.length || rings.length || path.length; idle = drawing || !lit ? 0 : idle + dt;
    if (drawing || [...leaning.keys()].some(card => card !== lit) || (lit && idle < .6)) frameId = requestAnimationFrame(frame);
  };
  const wake = () => { idle = 0; if (!frameId && !disposed) { last = performance.now(); frameId = requestAnimationFrame(frame); } };
  const spark = (x, y, speed, life, sizePx, alpha, fall = 0) => {
    if (particles.length > 700) return; const angle = R() * 6.2832, v = speed * (.25 + R() * .75);
    particles.push({x, y, vx: Math.cos(angle) * v, vy: Math.sin(angle) * v, fall, age: 0, life: life * (.6 + R() * .6), size: sizePx * (.6 + R() * .8), alpha, color: Math.floor(R() * 3)});
  };
  // power 1 is a full reward; a press or a page change uses a fraction of it.
  const burst = (x, y, power = 1) => {
    if (quiet() || disposed) return;
    for (let i = 0; i < Math.round(90 * power); i++) spark(x, y, 620 * (.5 + power * .5), 1.25, 16, .95, 120);
    if (power > .3) rings.push({x, y, age: 0, life: .75, reach: 90 + 150 * power, color: 1}, {x, y, age: -.12, life: .9, reach: 60 + 110 * power, color: 0});
    wake();
  };
  const centre = element => { const r = element.getBoundingClientRect(); return [clamp(r.left + r.width / 2, 24, width - 24), clamp(r.top + r.height / 2, 24, height - 24)]; };
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const reward = element => { if (performance.now() < quietUntil) return; quietUntil = performance.now() + 500; burst(...centre(element), 1); onReward(); };

  // The mouse draws the ribbon; none over the homepage story, which has its own ripple. A mouse
  // reports its place more often than the screen redraws, and every one of those places is used.
  let shed = 0, broken = true;
  const trace = (x, y, t) => {
    const before = path[path.length - 1], moved = before ? Math.hypot(x - before.x, y - before.y) : 0;
    if (before && !broken && moved < 1) return;
    const start = broken || !before || moved > 420; broken = false; path.push({x, y, t, start});
    if (start) { shed = 0; return; }
    // A few sparks come loose along the stretch just drawn, not all at its end.
    for (shed += moved; shed > 34; shed -= 34) { const f = R(); spark(before.x + (x - before.x) * f, before.y + (y - before.y) * f, 46, .85, 11, .6, -16); }
  };
  window.addEventListener('pointermove', event => {
    if (quiet() || event.pointerType !== 'mouse') return;
    aimX = event.clientX; aimY = event.clientY;
    if (event.target.closest?.('.voyage-stage')) broken = true;
    else { const now = performance.now(), places = event.getCoalescedEvents?.() || []; for (const place of places.length ? places : [event]) trace(place.clientX, place.clientY, now - Math.max(0, event.timeStamp - place.timeStamp)); }
    light(event.target.closest?.(CARDS) || null); wake();
  }, {signal, passive: true});
  document.addEventListener('pointerleave', () => { light(null); broken = true; wake(); }, {signal});
  // A press on anything that does something gives off a few sparks; a newly right answer earns a burst.
  document.addEventListener('pointerdown', event => {
    if (quiet()) return; const target = event.target.closest?.('a, button, label, summary, [role="button"]'); if (!target || target.closest('.voyage-stage')) return;
    for (let i = 0; i < 10; i++) spark(event.clientX, event.clientY, 190, .6, 11, .8); wake();
  }, {signal, passive: true});
  document.addEventListener('click', event => {
    if (quiet()) return; const before = document.querySelectorAll(RIGHT).length, x = event.clientX, y = event.clientY;
    setTimeout(() => { if (disposed || quiet()) return; const found = document.querySelectorAll(RIGHT); if (found.length > before && performance.now() >= quietUntil) { quietUntil = performance.now() + 500; const visible = [...found].reverse().find(node => { const r = node.getBoundingClientRect(); return r.bottom > 0 && r.top < height && r.width; }); if (visible) burst(...centre(visible), 1); else burst(x || width / 2, y || height / 2, 1); onReward(); } }, 140);
  }, {signal});
  // A finished game level appears on its own, some time after the last press.
  const app = document.querySelector('#app');
  if (app && typeof MutationObserver === 'function') {
    watcher = new MutationObserver(records => { if (quiet()) return; for (const record of records) for (const node of record.addedNodes) { if (node.nodeType !== 1) continue; const won = node.matches(WINS) ? node : node.querySelector(WINS); if (won) { reward(won); return; } } });
    watcher.observe(app, {subtree: true, childList: true});
  }
  const rest = () => { lit?.classList.remove('is-lit'); lit = null; for (const card of leaning.keys()) card.classList.remove('is-leaning'); leaning.clear(); path = []; broken = true; };

  return {
    burst,
    // Called after every page render: the new blocks rise into focus as they come into view,
    // and a change of page sends a few sparks out of the navigation.
    page({changed = false} = {}) {
      rise?.disconnect(); rise = null; lit = null; for (const card of [...leaning.keys()]) if (!card.isConnected) leaning.delete(card); quietUntil = performance.now() + 700;
      if (quiet() || disposed || typeof IntersectionObserver !== 'function') return;
      rise = new IntersectionObserver(entries => { let order = 0; for (const entry of entries) { if (!entry.isIntersecting) continue; rise.unobserve(entry.target); entry.target.style.setProperty('--live-delay', `${Math.min(order++, 7) * 55}ms`); entry.target.classList.add('live-rise'); } }, {rootMargin: '0px 0px 10% 0px'});
      document.querySelectorAll(RISE).forEach(element => { if (!element.closest('.voyage')) rise.observe(element); });
      const current = changed && document.querySelector('.topbar nav a[aria-current=page]'); if (current) burst(...centre(current), .28);
    },
    setReduced(on) { document.body.classList.toggle('live-off', Boolean(on)); if (on) { particles = []; rings = []; rest(); rise?.disconnect(); pen.setTransform(1, 0, 0, 1, 0, 0); pen.clearRect(0, 0, canvas.width, canvas.height); } },
    dispose() { disposed = true; cancelAnimationFrame(frameId); controller.abort(); watcher?.disconnect(); rise?.disconnect(); rest(); canvas.remove(); }
  };
}
