// The live layer: small motion that answers what the reader does, on every screen.
//  · sparks follow the mouse, and buttons and links give off a few when pressed
//  · blocks of a page rise into focus as they come into view
//  · cards lean toward the pointer and light up
//  · a right answer, a finished game level or a change of page sets off a burst of light
// Everything is drawn on one transparent canvas over the page (it never takes clicks) or done
// with classes; with reduced motion none of it runs.
const RISE = '#main.page > *, #main .page > *, #main > section, #main .lesson-panel, #main .path-card, #main .spotlight, #main .review-card, #main .exam-card, #main .bh-tile, #main .bh-world, #main .bh-howto > *, #main .pipeline-node, #main .lesson-link';
const CARDS = '.path-card, .spotlight, .review-card, .exam-card, .bh-tile, .bh-howto > *, .pt-tiles > *';
const WINS = '.bh-done, .pt-done', RIGHT = '.feedback.success, .answer-option.correct, .result-tag.is-correct';
const COLORS = [[169, 150, 255], [61, 214, 245], [240, 244, 255]];
const none = {page() {}, burst() {}, setReduced() {}, dispose() {}};

export function mountLive({reduced = () => false, onReward = () => {}} = {}) {
  const canvas = document.createElement('canvas'), pen = canvas.getContext('2d');
  if (!pen) return none;
  canvas.id = 'live-layer'; canvas.setAttribute('aria-hidden', 'true'); document.body.append(canvas);
  const controller = new AbortController(), {signal} = controller, R = Math.random;
  // One soft dot per colour, drawn once and stamped for every particle.
  const sprites = COLORS.map(([r, g, b]) => { const dot = document.createElement('canvas'); dot.width = dot.height = 48; const d = dot.getContext('2d'), fill = d.createRadialGradient(24, 24, 0, 24, 24, 24); fill.addColorStop(0, `rgba(${r},${g},${b},1)`); fill.addColorStop(.35, `rgba(${r},${g},${b},.45)`); fill.addColorStop(1, `rgba(${r},${g},${b},0)`); d.fillStyle = fill; d.fillRect(0, 0, 48, 48); return dot; });
  let particles = [], rings = [], frameId = 0, last = 0, dpr = 1, width = 0, height = 0, quietUntil = 0, lit = null, watcher = null, rise = null, disposed = false;
  const size = () => { dpr = Math.min(2, window.devicePixelRatio || 1); width = window.innerWidth; height = window.innerHeight; canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr); };
  // The app's own answer is asked every time: a remembered flag can lag behind the device setting.
  const quiet = () => reduced();
  size(); window.addEventListener('resize', size, {signal});

  const frame = now => {
    frameId = 0; const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    pen.setTransform(dpr, 0, 0, dpr, 0, 0); pen.clearRect(0, 0, width, height); pen.globalCompositeOperation = 'lighter';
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
    if (particles.length || rings.length) frameId = requestAnimationFrame(frame);
  };
  const wake = () => { if (!frameId && !disposed) { last = performance.now(); frameId = requestAnimationFrame(frame); } };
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

  // Sparks behind the mouse; none over the homepage story, which has its own ripple.
  let trailX = 0, trailY = 0, owed = 0;
  window.addEventListener('pointermove', event => {
    if (quiet() || event.pointerType !== 'mouse') return;
    const moved = Math.hypot(event.clientX - trailX, event.clientY - trailY); trailX = event.clientX; trailY = event.clientY;
    if (moved > 200 || event.target.closest?.('.voyage-stage')) { owed = 0; } else { owed += moved; for (let n = 0; owed > 18 && n < 3; n++, owed -= 18) spark(trailX, trailY, 52, .95, 15, .72, -18); wake(); }
    // Cards lean toward the pointer.
    const card = event.target.closest?.(CARDS);
    if (card !== lit) { lit?.classList.remove('is-lit'); lit = card || null; lit?.classList.add('is-lit'); }
    if (lit) { const r = lit.getBoundingClientRect(), fx = (event.clientX - r.left) / r.width - .5, fy = (event.clientY - r.top) / r.height - .5; lit.style.setProperty('--live-rx', `${(-fy * 5).toFixed(2)}deg`); lit.style.setProperty('--live-ry', `${(fx * 6).toFixed(2)}deg`); lit.style.setProperty('--live-sx', `${(fx * 26).toFixed(1)}px`); lit.style.setProperty('--live-sy', `${(fy * 26).toFixed(1)}px`); }
  }, {signal, passive: true});
  document.addEventListener('pointerleave', () => { lit?.classList.remove('is-lit'); lit = null; }, {signal});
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

  return {
    burst,
    // Called after every page render: the new blocks rise into focus as they come into view,
    // and a change of page sends a few sparks out of the navigation.
    page({changed = false} = {}) {
      rise?.disconnect(); rise = null; lit = null; quietUntil = performance.now() + 700;
      if (quiet() || disposed || typeof IntersectionObserver !== 'function') return;
      rise = new IntersectionObserver(entries => { let order = 0; for (const entry of entries) { if (!entry.isIntersecting) continue; rise.unobserve(entry.target); entry.target.style.setProperty('--live-delay', `${Math.min(order++, 7) * 55}ms`); entry.target.classList.add('live-rise'); } }, {rootMargin: '0px 0px 10% 0px'});
      document.querySelectorAll(RISE).forEach(element => { if (!element.closest('.voyage')) rise.observe(element); });
      const current = changed && document.querySelector('.topbar nav a[aria-current=page]'); if (current) burst(...centre(current), .28);
    },
    setReduced(on) { document.body.classList.toggle('live-off', Boolean(on)); if (on) { particles = []; rings = []; lit?.classList.remove('is-lit'); lit = null; rise?.disconnect(); pen.setTransform(1, 0, 0, 1, 0, 0); pen.clearRect(0, 0, canvas.width, canvas.height); } },
    dispose() { disposed = true; cancelAnimationFrame(frameId); controller.abort(); watcher?.disconnect(); rise?.disconnect(); canvas.remove(); }
  };
}
