// Build with AI → Python Trail. A level map (#python) and one page per level (#python/<id>).
// The learner writes Python (tapped lines in early levels, typed later), runs it and watches
// the robot follow it line by line.
import {levels, worlds} from './pytrail-data.js';
import {compile, execute} from './pytrail-python.js';
import {makeWorld, worldCommands, goalStatus, countLines, mapCount, starsFor, COMMAND_NAMES} from './pytrail-world.js';
import {freshTrail, trailDone, trailOpen, trailStars, trailLevelsDone, trailMaxStars, trailNext} from './pytrail-state.js';
import {C, g, rect, circle, line, path, star, robot, label} from './scenes/kit.js';
import {starsMarkup, gameSwitch} from './bughunt.js';
import {t} from './i18n.js';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const pad = (n) => String(n).padStart(2, '0');
const CELL = 44, MAX_INDENT = 3;
// Commands the learner can see happen; the rest (questions like path_ahead) pass without a pause.
const VISIBLE = new Set(['move', 'turn_left', 'turn_right', 'collect', 'print']);

// ---- The map ----
function mapMarkup(world, {at = world.robot, said = '', bump = false} = {}) {
  const cells = [];
  for (let y = 0; y < world.rows; y++) for (let x = 0; x < world.cols; x++) {
    const px = x * CELL, py = y * CELL, wall = world.walls.has(`${x},${y}`);
    cells.push(wall ? rect(px + 1.5, py + 1.5, CELL - 3, CELL - 3, {fill: '#0b0f0e', stroke: '#161c1a', r: 7}) + path(`M ${px + 10} ${py + 30} l 9 -12 l 8 7 l 7 -9`, {stroke: '#222a27', sw: 2})
      : rect(px + 1.5, py + 1.5, CELL - 3, CELL - 3, {fill: C.panel, stroke: C.line, r: 7}));
  }
  const stars = [...world.stars].map((spot) => { const [x, y] = spot.split(',').map(Number); return circle(x * CELL + CELL / 2, y * CELL + CELL / 2, 15, {fill: 'rgba(169,182,255,.16)'}) + star(x * CELL + CELL / 2, y * CELL + CELL / 2, 11); }).join('');
  const flag = world.flag ? g(line(0, 14, 0, -15, {stroke: C.ink, sw: 2.5}) + `<path d="M 1 -15 h 17 l -5 6 l 5 6 h -17 z" fill="${C.sage}"/>` + circle(0, 14, 3, {fill: C.ink}), {x: world.flag.x * CELL + 16, y: world.flag.y * CELL + CELL / 2}) : '';
  const gates = world.gates.map((gate) => { const px = gate.x * CELL, py = gate.y * CELL;
    return gate.open ? rect(px + 7, py + 4, CELL - 14, CELL - 8, {fill: 'none', stroke: C.sage, r: 5, dash: '4 4'})
      : rect(px + 7, py + 4, CELL - 14, CELL - 8, {fill: C.violet, stroke: 'rgba(0,0,0,.35)', r: 5}) + circle(px + CELL / 2, py + CELL / 2 - 2, 5, {fill: 'none', stroke: C.floor, sw: 2.5}) + rect(px + CELL / 2 - 6, py + CELL / 2, 12, 9, {fill: C.floor, stroke: 'none', r: 2}); }).join('');
  // The robot, with a small arrow showing which way it faces.
  const cx = at.x * CELL + CELL / 2, cy = at.y * CELL + CELL / 2, angle = world.robot.dir * 90;
  const bot = (bump ? circle(cx, cy, 20, {fill: 'rgba(240,138,152,.3)'}) : '') + robot(cx, at.y * CELL + CELL - 5, {scale: .68, mood: bump ? 'puzzled' : 'happy'}) +
    g(`<path d="M 17 -6 l 8 6 l -8 6 z" fill="${C.ink}"/>`, {x: cx, y: cy, rotate: angle});
  const words = said ? (() => { const text = said.length > 16 ? `${said.slice(0, 15)}…` : said, w = Math.max(30, text.length * 7 + 14), bx = Math.max(2, Math.min(world.cols * CELL - w - 2, cx - w / 2)), by = Math.max(2, at.y * CELL - 20);
    return rect(bx, by, w, 20, {fill: C.paper, stroke: 'none', r: 8}) + label(bx + w / 2, by + 14, text, {size: 11, fill: C.paperInk, keep: true}); })() : '';
  return cells.join('') + stars + flag + gates + bot + words;
}

// ---- Pages ----
function mapPage(state) {
  const stars = trailStars(state), done = trailLevelsDone(state), next = trailNext(state);
  const cta = done === levels.length ? 'Play again from level 1' : state.started ? 'Continue the trail' : 'Start the trail';
  const tile = (level) => {
    const n = levels.indexOf(level) + 1, status = trailDone(state, level) ? 'done' : trailOpen(state, level) ? 'open' : 'locked';
    const badge = status === 'done' ? starsMarkup(state.stars[level.id]) : status === 'open' ? '<span class="bh-tile-play">Play →</span>' : '<span class="bh-tile-lock">Locked</span>';
    return `<li><a class="bh-tile is-${status}" href="#python/${level.id}"><span class="bh-tile-num">${pad(n)}</span><strong>${esc(level.title)}</strong>${badge}</a></li>`;
  };
  return `<main id="main" class="page bh-map pt-map-page" tabindex="-1">${gameSwitch('python')}
    <header class="bh-hero"><div><p class="eyebrow">Build with AI · Python Trail</p><h1>Write Python.<br><em>Walk the robot home.</em></h1>
      <p>Learn the Python language by using it. Each level gives the robot a small job. You write the code, press Run, and watch every line happen. The early levels are built by tapping lines; later you type them yourself.</p>
      <p class="bh-score"><span class="count">${stars} / ${trailMaxStars} ★</span> · <span>${done} / ${levels.length} levels</span></p>
      <progress class="glow-progress" value="${stars}" max="${trailMaxStars}" aria-label="Python Trail stars"></progress>
      <div class="actions"><a class="primary" href="#python/${done === levels.length ? levels[0].id : next.id}">${cta} →</a></div></div>
      <ol class="bh-howto">
        <li><b>1</b><span><strong>Read the new idea</strong>Each level teaches one small piece of Python.</span></li>
        <li><b>2</b><span><strong>Write the code</strong>Tap lines into place at first. Type them later.</span></li>
        <li><b>3</b><span><strong>Run it and watch</strong>The robot follows your code line by line. Short code earns more stars.</span></li>
      </ol></header>
    ${worlds.map((world, i) => `<section class="bh-world" aria-labelledby="pt-world-${world.id}"><h2 id="pt-world-${world.id}"><span>World ${i + 1}</span>${esc(world.title)}</h2><p>${esc(world.blurb)}</p><ol class="bh-tiles pt-tiles">${levels.filter((level) => level.world === world.id).map(tile).join('')}</ol></section>`).join('')}
    <p class="bh-foot"><span>Real Python · runs in your browser · nothing is sent</span><span><a class="text-link" href="#lesson/python">What is Python? →</a> <button type="button" class="text-button" data-reset-trail>Reset Python Trail</button></span></p>
  </main>`;
}

const head = (level, hud = '') => {
  const n = levels.indexOf(level) + 1, world = worlds.find((item) => item.id === level.world);
  return `<header class="bh-head"><p class="eyebrow"><a href="#python">Python Trail</a> · Level ${n} of ${levels.length} · ${esc(world.title)}</p><h1>${esc(level.title)}</h1>${hud}</header>`;
};

const dialogs = `<dialog id="trail-reset-dialog" aria-labelledby="trail-reset-title"><h2 id="trail-reset-title">Reset Python Trail?</h2><p>This clears the stars and the code of all eighteen levels. Your lessons, reviews and Bug Hunt stars are kept.</p><div class="actions"><button class="quiet" id="cancel-trail-reset">Keep my stars</button><button class="primary" id="confirm-trail-reset">Reset</button></div></dialog>`;

// A typed program as tappable lines: [{text, indent}]. Only lines the level offers are kept.
function linesFromSource(level, source) {
  return String(source || '').split('\n').map((raw) => ({text: raw.trim(), indent: Math.min(MAX_INDENT, Math.floor((raw.length - raw.trimStart().length) / 4))})).filter((item) => level.blocks.includes(item.text));
}
const sourceFromLines = (lines) => lines.map((item) => '    '.repeat(item.indent) + item.text).join('\n');
// A typed level starts with a few given lines; its comments are shown in the learner's language.
const starterSource = (level) => level.starter.map((raw) => raw.replace(/^(\s*)# (.+)$/, (m, space, text) => `${space}# ${t(text)}`)).join('\n');

export function mountPythonTrail(host, {state, route = '', onSave, reduced = () => false}) {
  const level = levels.find((item) => item.id === route) || null, open = level && trailOpen(state, level);
  let disposed = false, saveTimer = 0;
  // What the learner is writing, and the run in progress (if any).
  const edit = level && open ? {lines: level.mode === 'blocks' ? linesFromSource(level, state.code[level.id]) : [], selected: -1,
    source: level.mode === 'type' ? state.code[level.id] ?? starterSource(level) : '', hints: 0, fast: false} : null;
  let run = null; // {program, gen, world, mapIndex, line, status: 'paused' | 'playing' | 'error' | 'failed' | 'solved', message, token, said, lines, stars}

  const source = () => level.mode === 'blocks' ? sourceFromLines(edit.lines) : edit.source;
  // The learner's code is kept once they change it: at once for taps, shortly after typing, and before the page goes away.
  let edited = false;
  const keep = () => { clearTimeout(saveTimer); if (edited) { state.code[level.id] = source().slice(0, 3000); onSave(); } };
  const remember = (soon = false) => { edited = true; state.code[level.id] = source().slice(0, 3000); clearTimeout(saveTimer); if (soon) saveTimer = setTimeout(onSave, 400); else onSave(); };

  // ---- Markup for one level ----
  function listing() {
    const rows = level.mode === 'blocks' ? edit.lines.map((item) => ({text: item.text, indent: item.indent}))
      : source().split('\n').map((raw) => ({text: raw.trimStart(), indent: Math.min(6, Math.floor((raw.length - raw.trimStart().length) / 4))}));
    return rows.map((row, i) => {
      const flags = [run && run.line === i + 1 ? (run.status === 'error' ? 'is-error' : 'is-active') : '', !run && edit.selected === i ? 'is-selected' : '', `pt-indent-${row.indent}`].filter(Boolean).join(' ');
      const code = `<span class="pt-num" aria-hidden="true">${i + 1}</span><code>${esc(row.text) || '&nbsp;'}</code>`;
      return `<li class="pt-line ${flags}">${!run && level.mode === 'blocks' ? `<button type="button" data-select="${i}" aria-pressed="${edit.selected === i}">${code}</button>` : `<span class="pt-line-text">${code}</span>`}</li>`;
    }).join('');
  }
  function editorMarkup() {
    if (run) return `<ol class="pt-program is-running" aria-label="Your program">${listing()}</ol>`;
    if (level.mode === 'blocks') {
      const has = edit.selected >= 0 && edit.selected < edit.lines.length, tool = (id, text, name, on = has) => `<button type="button" class="quiet" data-tool="${id}" aria-label="${name}" ${on ? '' : 'disabled'}>${text}</button>`;
      return `<ol class="pt-program" aria-label="Your program">${listing() || ''}</ol>
        ${edit.lines.length ? '' : '<p class="pt-empty">Your program is empty. Tap a line below to add it.</p>'}
        <div class="pt-tools" role="group" aria-label="Change the selected line">${tool('up', '↑', 'Move line up')}${tool('down', '↓', 'Move line down')}${tool('out', '←', 'Pull line out of the loop')}${tool('in', '→', 'Push line into the loop')}${tool('delete', '✕', 'Delete line')}${tool('clear', 'Clear all', 'Clear all lines', edit.lines.length > 0)}</div>
        <p class="pt-label">Tap to add a line</p>
        <div class="pt-palette">${level.blocks.map((text) => `<button type="button" data-block="${esc(text)}"><code>${esc(text)}</code></button>`).join('')}</div>`;
    }
    return `<label class="pt-label" for="pt-code">Your Python code</label>
      <textarea id="pt-code" class="pt-code" rows="${Math.max(8, source().split('\n').length + 2)}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" data-no-translate>${esc(source())}</textarea>
      <p class="pt-label">Tap to add</p>
      <div class="pt-palette">${level.chips.map((text) => `<button type="button" data-chip="${esc(text)}"><code>${esc(text)}</code></button>`).join('')}</div>`;
  }
  function controlsMarkup() {
    if (!run) return `<button type="button" class="primary" data-run>▶ Run</button><button type="button" class="quiet" data-step>Step</button><button type="button" class="quiet" data-hint ${edit.hints >= level.hints.length ? 'disabled' : ''}><span aria-hidden="true">💡</span> Hint</button><button type="button" class="quiet" data-speed aria-pressed="${edit.fast}">Fast</button>`;
    const live = run.status === 'paused' || run.status === 'playing';
    return `${run.status === 'paused' ? '<button type="button" class="primary" data-run>▶ Continue</button><button type="button" class="quiet" data-step>Step</button>' : ''}${run.status === 'playing' ? '<button type="button" class="primary" data-pause>❚❚ Pause</button>' : ''}<button type="button" class="${live ? 'quiet' : 'primary'}" data-edit>${run.status === 'solved' ? 'Improve my code' : live ? 'Stop' : '✎ Change my code'}</button><button type="button" class="quiet" data-speed aria-pressed="${edit.fast}">Fast</button>`;
  }
  function messageMarkup() {
    if (!run || !run.message) return '';
    if (run.status === 'solved') {
      const next = levels[levels.indexOf(level) + 1];
      return `<div class="pt-done" tabindex="-1"><p class="eyebrow">Level complete</p>${starsMarkup(run.stars, 'is-big')}
        <p class="bh-lesson">${esc(run.message)}</p>
        <p class="small">${run.stars === 3 ? 'Short and clear: three stars!' : `You used ${run.lines} lines. Three stars need ${level.par} or fewer.`}</p>
        <div class="actions">${next ? `<a class="primary" href="#python/${next.id}">Next level: ${esc(next.title)} →</a>` : '<a class="primary" href="#python">See all your stars →</a>'}</div></div>`;
    }
    const bad = run.status === 'error' || run.status === 'failed';
    return `<p class="pt-message ${bad ? 'is-bad' : ''}" tabindex="-1">${esc(run.message)}</p>`;
  }
  function sideMarkup() {
    const world = run?.world || makeWorld(level, 0), maps = mapCount(level), index = run?.mapIndex || 0;
    const said = run ? [...run.world.said.map((text) => ({text, keep: true})), ...run.world.notes.map((text) => ({text}))] : [];
    return `<p class="bh-version">${maps > 1 ? `Map ${index + 1} of ${maps}` : 'The map'}</p>
      <div class="pt-map"><svg viewBox="0 0 ${world.cols * CELL} ${world.rows * CELL}" width="${world.cols * 62}" height="${world.rows * 62}" role="img" aria-label="The robot’s map">${mapMarkup(world, {said: run?.world.said.at(-1) || '', bump: run?.status === 'error' && run.world.bumped})}</svg></div>
      <div class="pt-said"><p class="pt-label">The robot says</p>${said.length ? `<ul>${said.map((item) => `<li${item.keep ? ' data-no-translate' : ' class="is-note"'}>${esc(item.text)}</li>`).join('')}</ul>` : '<p class="pt-quiet">Nothing yet. print() makes it speak.</p>'}</div>`;
  }
  function levelPage() {
    const i = levels.indexOf(level);
    if (!open) return `<main id="main" class="page bh-page" tabindex="-1">${head(level)}<div class="bh-locked"><p>Finish the level before this one to unlock it.</p><a class="primary" href="#python/${levels[i - 1].id}">Go to level ${i}: ${esc(levels[i - 1].title)} →</a></div><a class="text-link" href="#python">← Level map</a></main>`;
    const lines = countLines(source()), hud = `<div class="bh-hud"><span class="bh-moves${lines > level.par ? ' is-over' : ''}">Lines <b data-line-count>${lines}</b> / par ${level.par}</span>${starsMarkup(state.stars[level.id])}</div>`;
    return `<main id="main" class="page bh-page pt-page" tabindex="-1">${head(level, hud)}
      <div class="bh-workspace pt-workspace">
        <section class="bh-panel pt-panel" aria-label="Your code">
          <div class="pt-idea"><p class="eyebrow">New idea · ${esc(level.idea.title)}</p><p>${esc(level.idea.text)}</p><pre data-no-translate><code>${esc(level.idea.code)}</code></pre></div>
          <p class="pt-goal"><strong>Your job.</strong> ${esc(level.goal)}</p>
          <div class="pt-editor">${editorMarkup()}</div>
          ${edit.hints && !run ? `<ul class="pt-hints">${level.hints.slice(0, edit.hints).map((hint) => `<li><span aria-hidden="true">💡</span> ${esc(hint)}</li>`).join('')}</ul>` : ''}
          <div class="pt-controls">${controlsMarkup()}</div>
          <div class="pt-result" role="status">${messageMarkup()}</div>
        </section>
        <div class="bh-side pt-side">${sideMarkup()}</div>
      </div>
      <a class="text-link" href="#python">← Level map</a>
    </main>`;
  }

  function paint(focus) {
    host.innerHTML = (level ? levelPage() : mapPage(state)) + dialogs;
    bind();
    if (focus) host.querySelector(focus)?.focus({preventScroll: true});
  }
  // While a program runs only the moving parts are redrawn, so the page stays still.
  function refresh({from, focus} = {}) {
    const side = host.querySelector('.pt-side'); if (!side) return;
    side.innerHTML = sideMarkup();
    if (from && !reduced()) glide(from);
    host.querySelector('.pt-editor').innerHTML = editorMarkup();
    host.querySelector('.pt-controls').innerHTML = controlsMarkup();
    host.querySelector('.pt-result').innerHTML = messageMarkup();
    host.querySelector('.pt-panel').classList.toggle('is-running', Boolean(run));
    // Keep the running line in view inside the program box, without moving the page.
    const list = host.querySelector('.pt-program'), active = list?.querySelector('.is-active, .is-error');
    if (active && list.scrollHeight > list.clientHeight) list.scrollTop = active.offsetTop - list.clientHeight / 2;
    bindLevel();
    if (focus) host.querySelector(focus)?.focus({preventScroll: true});
  }
  // Slide the robot from its old square to the new one.
  function glide(from) {
    const svg = host.querySelector('.pt-map svg'), world = run.world, began = performance.now(), length = edit.fast ? 110 : 260;
    const frame = (now) => {
      // A newer redraw replaces this picture, which ends the slide.
      if (disposed || !svg.isConnected) return;
      const k = Math.min(1, (now - began) / length), e = k * k * (3 - 2 * k);
      svg.innerHTML = mapMarkup(world, {at: {x: from.x + (world.robot.x - from.x) * e, y: from.y + (world.robot.y - from.y) * e}, said: world.said.at(-1) || ''});
      if (k < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  // ---- Running ----
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  function stopWith(status, message, line = run.line) { run.status = status; run.message = message; run.line = line; run.token += 1; }
  function begin() {
    let program;
    run = {program: null, gen: null, world: makeWorld(level, 0), mapIndex: 0, line: 0, status: 'paused', message: '', token: 0, lines: 0, stars: 0};
    try { program = compile(source(), {names: COMMAND_NAMES}); }
    catch (error) { stopWith('error', error.line ? `Line ${error.line}: ${error.message}` : error.message, error.line || 0); return false; }
    run.program = program; run.gen = execute(program, {commands: worldCommands(run.world)});
    return true;
  }
  // Take one thing from the program. Returns 'line' (about to run a line), 'act' (the robot did something), 'quiet', or 'end'.
  function advance() {
    let result;
    try { result = run.gen.next(); }
    catch (error) { stopWith('error', error.line ? `Line ${error.line}: ${error.message}` : error.message, error.line || run.line); return 'end'; }
    if (!result.done) {
      if (result.value.command) return VISIBLE.has(result.value.command) ? 'act' : 'quiet';
      run.line = result.value.line; return 'line';
    }
    const status = goalStatus(run.world);
    if (!status.done) { stopWith('failed', status.reason, 0); return 'end'; }
    if (run.mapIndex + 1 < mapCount(level)) {
      run.mapIndex += 1; run.world = makeWorld(level, run.mapIndex); run.gen = execute(run.program, {commands: worldCommands(run.world)}); run.line = 0;
      run.message = `It works! Now the same code on map ${run.mapIndex + 1}.`; return 'line';
    }
    run.lines = countLines(source()); run.stars = starsFor(level, run.lines);
    state.stars[level.id] = Math.max(state.stars[level.id], run.stars); onSave();
    stopWith('solved', level.idea.text, 0); return 'end';
  }
  // Run until the next line is about to start (one Step), drawing what the robot did on the way.
  function stepOnce() {
    const from = {...run.world.robot};
    let kind = advance();
    while (kind === 'act' || kind === 'quiet') kind = advance();
    const moved = from.x !== run.world.robot.x || from.y !== run.world.robot.y;
    refresh({from: moved ? from : null});
    return kind;
  }
  async function play() {
    run.status = 'playing'; const token = ++run.token;
    refresh({focus: '[data-pause]'});
    while (run && run.token === token && run.status === 'playing') {
      const kind = stepOnce();
      if (kind === 'end') break;
      await wait(edit.fast ? 130 : 430);
      if (disposed) return;
    }
    if (run && run.status !== 'playing' && run.status !== 'paused') finish();
  }
  function finish() {
    refresh({focus: run.status === 'solved' ? '.pt-done' : '.pt-message'});
    const hud = host.querySelector('.bh-hud .bh-stars'); if (hud) hud.outerHTML = starsMarkup(state.stars[level.id]);
  }

  // ---- Editing ----
  function addBlock(text) {
    const at = edit.selected >= 0 ? edit.selected : edit.lines.length - 1, before = edit.lines[at];
    const indent = before ? Math.min(MAX_INDENT, before.indent + (before.text.endsWith(':') ? 1 : 0)) : 0;
    edit.lines.splice(at + 1, 0, {text, indent}); edit.selected = at + 1;
  }
  function useTool(tool) {
    const i = edit.selected, item = edit.lines[i];
    if (tool === 'clear') { edit.lines = []; edit.selected = -1; }
    else if (!item) return;
    else if (tool === 'delete') { edit.lines.splice(i, 1); edit.selected = Math.min(i, edit.lines.length - 1); }
    else if (tool === 'up' && i > 0) { edit.lines.splice(i - 1, 0, edit.lines.splice(i, 1)[0]); edit.selected = i - 1; }
    else if (tool === 'down' && i < edit.lines.length - 1) { edit.lines.splice(i + 1, 0, edit.lines.splice(i, 1)[0]); edit.selected = i + 1; }
    else if (tool === 'in') item.indent = Math.min(MAX_INDENT, item.indent + 1);
    else if (tool === 'out') item.indent = Math.max(0, item.indent - 1);
  }
  // Put a tapped piece on its own line at the cursor, lined up with the code around it.
  function insertChip(area, chip) {
    const value = area.value, start = area.selectionStart, lineStart = value.lastIndexOf('\n', start - 1) + 1, lineEnd = value.indexOf('\n', start) < 0 ? value.length : value.indexOf('\n', start);
    const current = value.slice(lineStart, lineEnd), space = current.match(/^\s*/)[0];
    const empty = !current.trim() || current.trim().startsWith('#');
    const indent = empty ? space : space + (current.trimEnd().endsWith(':') ? '    ' : '');
    const text = empty && !current.trim() ? indent + chip : `${current}\n${indent}${chip}`;
    area.value = value.slice(0, lineStart) + text + value.slice(lineEnd);
    area.selectionStart = area.selectionEnd = lineStart + text.length;
  }
  function onKey(event) {
    const area = event.target, {selectionStart: start, selectionEnd: end, value} = area;
    if (event.key === 'Tab' && !event.shiftKey) { event.preventDefault(); area.setRangeText('    ', start, end, 'end'); }
    else if (event.key === 'Enter') {
      const lineStart = value.lastIndexOf('\n', start - 1) + 1, current = value.slice(lineStart, start), space = current.match(/^\s*/)[0];
      event.preventDefault(); area.setRangeText(`\n${space}${current.trimEnd().endsWith(':') ? '    ' : ''}`, start, end, 'end');
    } else if (event.key === 'Backspace' && start === end && /(^|\n) {4}$/.test(value.slice(Math.max(0, start - 5), start)) && !value.slice(value.lastIndexOf('\n', start - 1) + 1, start).trim()) {
      event.preventDefault(); area.setRangeText('', start - 4, start, 'end');
    } else return;
    area.dispatchEvent(new Event('input', {bubbles: true}));
  }

  // ---- Wiring ----
  function bindLevel() {
    const editor = host.querySelector('.pt-editor'), area = host.querySelector('#pt-code');
    const lineCount = () => { const count = host.querySelector('[data-line-count]'); if (count) { const n = countLines(source()); count.textContent = n; count.parentElement.classList.toggle('is-over', n > level.par); } };
    const redraw = (focus) => { remember(); host.querySelector('.pt-editor').innerHTML = editorMarkup(); bindLevel(); lineCount(); if (focus) host.querySelector(focus)?.focus({preventScroll: true}); };
    editor.querySelectorAll('[data-select]').forEach((button) => button.onclick = () => { const i = Number(button.dataset.select); edit.selected = edit.selected === i ? -1 : i; redraw(`[data-select="${i}"]`); });
    editor.querySelectorAll('[data-block]').forEach((button) => button.onclick = () => { addBlock(button.dataset.block); redraw(`[data-block="${CSS.escape(button.dataset.block)}"]`); });
    editor.querySelectorAll('[data-tool]').forEach((button) => button.onclick = () => { useTool(button.dataset.tool); redraw(`[data-tool="${button.dataset.tool}"]`); });
    editor.querySelectorAll('[data-chip]').forEach((button) => button.onclick = () => { insertChip(area, button.dataset.chip); edit.source = area.value; remember(); lineCount(); area.focus(); });
    if (area) { area.oninput = () => { edit.source = area.value; remember(true); lineCount(); }; area.onkeydown = onKey; }
    const on = (selector, handler) => { const button = host.querySelector(selector); if (button) button.onclick = handler; };
    on('[data-run]', () => { if (!run && !begin()) return finish(); play(); });
    on('[data-step]', () => { if (!run && !begin()) return finish(); run.status = 'paused'; const kind = stepOnce(); if (kind === 'end') finish(); else host.querySelector('[data-step]')?.focus({preventScroll: true}); });
    on('[data-pause]', () => { run.status = 'paused'; run.token += 1; refresh({focus: '[data-run]'}); });
    on('[data-edit]', () => { run = null; refresh({focus: level.mode === 'type' ? '#pt-code' : '.pt-palette button'}); lineCount(); });
    on('[data-speed]', () => { edit.fast = !edit.fast; host.querySelector('[data-speed]').setAttribute('aria-pressed', String(edit.fast)); });
    on('[data-hint]', () => { edit.hints = Math.min(level.hints.length, edit.hints + 1); paint('.pt-hints'); });
  }
  function bind() {
    if (level && open) bindLevel();
    const dialog = host.querySelector('#trail-reset-dialog');
    host.querySelector('[data-reset-trail]')?.addEventListener('click', () => dialog.showModal());
    host.querySelector('#cancel-trail-reset').onclick = () => dialog.close();
    host.querySelector('#confirm-trail-reset').onclick = () => { dialog.close(); Object.assign(state, freshTrail()); onSave(); paint('#main'); scrollTo(0, 0); };
  }

  if (level && open) { state.started = true; state.last = level.id; onSave(); addEventListener('pagehide', keep); }
  paint();
  return {dispose() { disposed = true; removeEventListener('pagehide', keep); if (run) run.token += 1; if (edit) keep(); }, setReduced() {}};
}
