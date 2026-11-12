// Build with AI → Bug Hunt. A level map (#build) and one page per level
// (#build/<level id>). Each level: find the bug in a small app, pick the bug
// report an AI assistant needs, then test its fix before shipping.
import {levels, worlds} from './bughunt-data.js';
import {startApp, act, appMarkup} from './bughunt-apps.js';
import {freshHunt, levelDone, levelOpen, totalStars, levelsDone, maxStars, nextLevel} from './bughunt-state.js';
import {lessons} from './course.js';
import {simpleTermMarkup, mountSimpleTerm} from './simple-term-view.js';
import {t} from './i18n.js';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const pad = (n) => String(n).padStart(2, '0');
export const starsMarkup = (n, extra = '') => `<span class="bh-stars${extra ? ` ${extra}` : ''}" role="img" aria-label="${n} of 3 stars">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</span>`;
// Build with AI holds two games; this switch sits at the top of both level maps.
export const gameSwitch = (current) => `<nav class="game-switch" aria-label="Parts of Build with AI">${[['hunt', '#build', 'Bug Hunt', 'Find bugs and check AI fixes'], ['python', '#python', 'Learn Python', 'Read and write real code, step by step']].map(([id, href, name, about]) => `<a href="${href}"${id === current ? ' aria-current="page"' : ''}><strong>${name}</strong><span>${about}</span></a>`).join('')}</nav>`;
const phases = [['hunt', 'Find the bug'], ['report', 'Report it'], ['verify', 'Check the fix']];

function freshPlay(level) {
  return {phase: 'hunt', mode: 'bug', app: startApp(level), moves: 0, overPar: false, hint: false, wrongReports: 0, wrongCalls: 0, tried: [], log: [], seen: 0, tested: false, sawBug: false, say: ''};
}
const playStars = (play) => Math.max(1, 3 - (play.overPar ? 1 : 0) - (play.hint ? 1 : 0) - play.wrongReports - play.wrongCalls);

function mapPage(state) {
  const stars = totalStars(state), done = levelsDone(state), next = nextLevel(state);
  const label = done === levels.length ? 'Play again from level 1' : state.started ? 'Continue playing' : 'Start playing';
  const tile = (level) => {
    const n = levels.indexOf(level) + 1, status = levelDone(state, level) ? 'done' : levelOpen(state, level) ? 'open' : 'locked';
    const badge = status === 'done' ? starsMarkup(state.stars[level.id]) : status === 'open' ? '<span class="bh-tile-play">Play →</span>' : '<span class="bh-tile-lock">Locked</span>';
    return `<li><a class="bh-tile is-${status}" href="#build/${level.id}"><span class="bh-tile-num">${pad(n)}</span><strong>${esc(level.title)}</strong>${badge}</a></li>`;
  };
  return `<main id="main" class="page bh-map" tabindex="-1">${gameSwitch('hunt')}
    <header class="bh-hero"><div><p class="eyebrow">Build with AI · Bug Hunt</p><h1>Find the bug.<br><em>Brief the AI. Check the fix.</em></h1>
      <p>Every small app here hides a bug. Use the app until the bug shows up, choose the bug report your AI assistant needs, then test its fix. Careful: AI fixes aren’t always right.</p>
      <p class="bh-score"><span class="count">${stars} / ${maxStars} ★</span> · <span>${done} / ${levels.length} levels</span></p>
      <progress class="glow-progress" value="${stars}" max="${maxStars}" aria-label="Bug Hunt stars"></progress>
      <div class="actions"><a class="primary" href="#build/${done === levels.length ? levels[0].id : next.id}">${label} →</a></div></div>
      <ol class="bh-howto">
        <li><b>1</b><span><strong>Find the bug</strong>Use the app until something goes wrong. Fewer moves, more stars.</span></li>
        <li><b>2</b><span><strong>Report it</strong>Pick the message that tells the AI exactly what happened.</span></li>
        <li><b>3</b><span><strong>Check the fix</strong>Test again. Ship it only if it really works.</span></li>
      </ol></header>
    ${worlds.map((world, i) => `<section class="bh-world" aria-labelledby="bh-world-${world.id}"><h2 id="bh-world-${world.id}"><span>World ${i + 1}</span>${esc(world.title)}</h2><p>${esc(world.blurb)}</p><ol class="bh-tiles">${levels.filter((level) => level.world === world.id).map(tile).join('')}</ol></section>`).join('')}
    <p class="bh-foot"><span>Pretend apps · prepared replies · nothing is sent</span><button type="button" class="text-button" data-reset-hunt>Reset Bug Hunt</button></p>
  </main>`;
}

function head(level, play) {
  const n = levels.indexOf(level) + 1, world = worlds.find((w) => w.id === level.world);
  const hud = play ? `<div class="bh-hud"><span class="bh-moves${play.overPar ? ' is-over' : ''}">Moves <b>${play.moves}</b> / par ${level.par}</span>${starsMarkup(playStars(play))}</div>` : '';
  return `<header class="bh-head"><p class="eyebrow"><a href="#build">Bug Hunt</a> · Level ${n} of ${levels.length} · ${esc(world.title)}</p><h1>${esc(level.title)}</h1>${hud}</header>`;
}

const termsMarkup = (level) => `<div class="project-terms"><span>Words in this level</span>${level.terms.map((id) => `<button type="button" class="connection-pill" data-project-term="${id}">${esc(lessons.find((l) => l.id === id)?.title)}</button>`).join('')}</div>`;

function logMarkup(play, reduced) {
  const icon = {found: '🐞', you: '', ai: '', user: '', note: ''};
  return play.log.map((entry, i) => {
    const fresh = i >= play.seen && !reduced ? ` is-new delay-${Math.min(3, i - play.seen)}` : '';
    const who = entry.kind === 'you' ? 'You' : entry.kind === 'ai' ? 'AI assistant' : entry.kind === 'found' ? 'Bug found' : entry.kind === 'user' ? 'User' : 'Note';
    return `<li class="bh-msg bh-msg-${entry.kind}${fresh}"><span class="bh-msg-who">${icon[entry.kind] ? `<span aria-hidden="true">${icon[entry.kind]}</span> ` : ''}${who}</span><span class="bh-msg-text">${esc(entry.text)}</span>${entry.penalty ? '<span class="bh-penalty">−1 ★</span>' : ''}</li>`;
  }).join('');
}

function actionMarkup(level, play) {
  if (play.phase === 'hunt') return `<p class="bh-task"><strong>Find the bug.</strong> Use the app until the problem shows up. Find it within ${level.par} moves to keep every star.</p>
    ${play.hint ? `<p class="bh-hint" tabindex="-1"><span aria-hidden="true">💡</span> ${esc(level.hint)}</p>` : '<button type="button" class="quiet bh-hint-button" data-hint><span aria-hidden="true">💡</span> Show a hint (−1 ★)</button>'}`;
  if (play.phase === 'report') return `<p class="bh-task"><strong>Report it.</strong> Which message helps your AI assistant fix it?</p>
    <div class="bh-choices">${level.reports.map((report, i) => `<button type="button" class="bh-choice${play.tried.includes(i) ? ' is-tried' : ''}" data-report="${i}" ${play.tried.includes(i) ? 'disabled' : ''}>${esc(report.text)}</button>`).join('')}</div>`;
  if (play.phase === 'verify') return `<p class="bh-task"><strong>Check the fix.</strong> The AI says it’s fixed. Test the app again, like the user would. Is it really fixed?</p>
    <div class="bh-verdict"><button type="button" class="primary" data-ship ${play.tested ? '' : 'disabled'}>✓ It works · ship it</button><button type="button" class="quiet" data-broken ${play.tested ? '' : 'disabled'}>✕ Still broken</button></div>
    ${play.tested ? '' : '<p class="small bh-wait">Use the app at least once before you decide.</p>'}`;
  const stars = playStars(play), next = levels[levels.indexOf(level) + 1];
  const lost = [[play.overPar ? 1 : 0, 'Found the bug in more moves than par'], [play.hint ? 1 : 0, 'Used the hint'],
    [play.wrongReports, 'Sent a report the AI couldn’t use'], [play.wrongCalls, 'Made the wrong call on the AI’s fix']].filter(([count]) => count);
  const floored = lost.reduce((sum, [count]) => sum + count, 0) > 2;
  return `<div class="bh-done"><p class="eyebrow">Level complete</p>${starsMarkup(stars, 'is-big')}<p class="bh-lesson">${esc(level.lesson)}</p>
    ${lost.length ? `<ul class="bh-lost">${lost.map(([count, text]) => `<li><span>−${count} ★</span>${text}</li>`).join('')}</ul>${floored ? '<p class="small">You always keep at least one star.</p>' : ''}` : '<p class="bh-perfect">Perfect run: no stars lost!</p>'}
    ${stars < 3 ? '<p class="small">Play again any time to earn all three stars.</p>' : ''}
    <div class="actions">${next ? `<a class="primary" href="#build/${next.id}">Next level: ${esc(next.title)} →</a>` : '<a class="primary" href="#build">See all your stars →</a>'}<button type="button" class="quiet" data-replay>Play again</button></div></div>`;
}

function levelPage(state, level, play, reduced) {
  const i = levels.indexOf(level);
  if (!levelOpen(state, level)) {
    const prev = levels[i - 1];
    return `<main id="main" class="page bh-page" tabindex="-1">${head(level, null)}<div class="bh-locked"><p>Finish the level before this one to unlock it.</p><a class="primary" href="#build/${prev.id}">Go to level ${i}: ${esc(prev.title)} →</a></div><a class="text-link" href="#build">← Level map</a></main>`;
  }
  const current = phases.findIndex(([id]) => id === play.phase);
  const steps = phases.map(([, label], k) => `<li class="${play.phase === 'done' || k < current ? 'is-done' : k === current ? 'is-current' : ''}"${k === current ? ' aria-current="step"' : ''}><span>${play.phase === 'done' || k < current ? '✓' : k + 1}</span>${label}</li>`).join('');
  const version = play.mode === 'bug' ? 'Version 1 · the bug is in here somewhere' : play.mode === 'partial' || play.phase !== 'done' ? 'Version 2 · after the AI’s fix' : 'Version 2 · fixed and shipped';
  return `<main id="main" class="page bh-page" tabindex="-1">${head(level, play)}
    <ol class="bh-phases" aria-label="Level steps">${steps}</ol>
    <div class="bh-workspace">
      <section class="bh-panel" aria-label="Your mission">
        <div class="bh-complaint"><span class="bh-avatar" aria-hidden="true">${esc(t(level.complaint.who)[0])}</span><div><p class="bh-who">${esc(level.complaint.who)}</p><p class="bh-said">${esc(level.complaint.text)}</p></div></div>
        ${play.log.length ? `<ol class="bh-log">${logMarkup(play, reduced)}</ol>` : ''}
        <div class="bh-action" tabindex="-1">${actionMarkup(level, play)}</div>
      </section>
      <div class="bh-side"><p class="bh-version">${version}</p><div id="bh-app-host" tabindex="-1">${appMarkup(play.app, level, play.mode)}</div></div>
    </div>
    <p class="sr-only" role="status" id="bh-live"></p>
    ${termsMarkup(level)}
    <a class="text-link" href="#build">← Level map</a>
  </main>`;
}

const dialogs = `<dialog id="project-term-dialog" aria-labelledby="project-term-title"><button class="quiet term-close" id="close-project-term" autofocus>Close explanation</button><p class="eyebrow">A useful word</p><h2 id="project-term-title"></h2><div id="project-term-simple"></div><a class="primary" id="project-term-link">Read the full lesson →</a><p class="small">Your stars are saved. Use “Back to Bug Hunt” in the lesson to return.</p></dialog><dialog id="project-reset-dialog" aria-labelledby="project-reset-title"><h2 id="project-reset-title">Reset Bug Hunt?</h2><p>This clears the stars of all twelve levels. Your lessons and reviews are kept.</p><div class="actions"><button class="quiet" id="cancel-project-reset">Keep my stars</button><button class="primary" id="confirm-project-reset">Reset</button></div></dialog>`;

// explainLevel / onExplainLevel: the learner's saved "How simple?" choice, shared with the lessons.
export function mountBugHunt(host, {state, route = '', onSave, reduced = () => false, explainLevel, onExplainLevel}) {
  const level = levels.find((item) => item.id === route) || null;
  let play = level ? freshPlay(level) : null, mini = null, returnFocus = null;

  // keep: half-typed text in the app's other boxes survives the repaint.
  function paint(focus, {keep = {}} = {}) {
    mini?.dispose(); mini = null;
    const fresh = play ? play.log.slice(play.seen) : [];
    host.innerHTML = (level ? levelPage(state, level, play, reduced()) : mapPage(state)) + dialogs;
    if (play) play.seen = play.log.length;
    bind();
    for (const [id, value] of Object.entries(keep)) { const input = host.querySelector(`#${id}`); if (input) input.value = value; }
    if (focus) {
      const target = host.querySelector(focus);
      // A control that vanished or switched off cannot take focus: stay in the app instead.
      (target && !target.disabled ? target : host.querySelector('#bh-app-host'))?.focus({preventScroll: true});
    }
    // New messages scroll inside the log; the page itself stays where the player is working.
    const log = host.querySelector('.bh-log');
    if (log && fresh.length) log.scrollTop = log.scrollHeight;
    // A region filled just after the repaint is announced by screen readers.
    const said = [...fresh.map((entry) => entry.text), play?.say].filter(Boolean);
    if (play) play.say = '';
    const live = host.querySelector('#bh-live');
    if (live && said.length) setTimeout(() => { if (live.isConnected) live.replaceChildren(...said.map((text) => Object.assign(document.createElement('span'), {textContent: `${text} `}))); }, 80);
  }

  function finish() {
    play.phase = 'done';
    state.stars[level.id] = Math.max(state.stars[level.id], playStars(play));
    onSave();
  }

  function useApp(action, value, focus, used) {
    const keep = {};
    host.querySelectorAll('#bh-app-host input[name="value"]').forEach((input) => { if (input !== used && input.id) keep[input.id] = input.value; });
    const before = play.phase, result = act(play.app, level, play.mode, action, value, {text: t});
    if (play.phase === 'hunt') {
      play.moves += 1;
      if (play.moves > level.par && !play.overPar) { play.overPar = true; play.log.push({kind: 'note', text: `That’s more than ${level.par} moves.`, penalty: true}); }
      if (result.bug) { play.phase = 'report'; play.log.push({kind: 'found', text: level.found}); }
    }
    if (play.phase === 'verify') { play.tested = true; if (result.bug) play.sawBug = true; }
    play.say = result.message;
    paint(play.phase !== before ? '.bh-action' : focus, {keep});
  }

  function retest(entries) {
    play.log.push(...entries);
    play.mode = 'fixed'; play.app = startApp(level); play.tested = false; play.sawBug = false;
  }

  function bind() {
    const app = host.querySelector('#bh-app-host');
    app?.addEventListener('submit', (event) => {
      const form = event.target.closest('[data-act-form]');
      if (!form) return;
      event.preventDefault();
      useApp(form.dataset.actForm, form.elements.value.value, `#${form.elements.value.id}`, form.elements.value);
    });
    app?.addEventListener('change', (event) => {
      const box = event.target.closest('input[type=checkbox][data-act]');
      if (box) useApp(box.dataset.act, box.dataset.value, `[data-act="toggle"][data-value="${box.dataset.value}"]`);
    });
    app?.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-act]');
      if (button) useApp(button.dataset.act, button.dataset.value, `#bh-app-host button[data-act="${button.dataset.act}"]${button.dataset.value ? `[data-value="${button.dataset.value}"]` : ''}`);
    });
    host.querySelector('[data-hint]')?.addEventListener('click', () => { play.hint = true; paint('.bh-hint'); });
    host.querySelectorAll('[data-report]').forEach((button) => button.addEventListener('click', () => {
      const i = Number(button.dataset.report), report = level.reports[i];
      play.log.push({kind: 'you', text: report.text});
      if (report.good) {
        play.log.push({kind: 'ai', text: level.partial ? level.partial.claim : level.fix});
        play.phase = 'verify'; play.mode = level.partial ? 'partial' : 'fixed'; play.app = startApp(level); play.tested = false; play.sawBug = false;
      } else {
        play.wrongReports += 1; play.tried.push(i);
        play.log.push({kind: 'ai', text: report.reply, penalty: true});
      }
      paint('.bh-action');
    }));
    host.querySelector('[data-ship]')?.addEventListener('click', () => {
      if (play.mode === 'partial') {
        play.wrongCalls += 1;
        retest([{kind: 'user', text: level.partial.reveal, penalty: true}, {kind: 'ai', text: level.partial.refix}]);
      } else finish();
      paint('.bh-action');
    });
    host.querySelector('[data-broken]')?.addEventListener('click', () => {
      play.log.push({kind: 'you', text: 'It’s still broken. Please look again.'});
      // "Still broken" needs evidence: the player must have seen the leftover problem in the app.
      if (play.mode === 'partial' && play.sawBug) retest([{kind: 'ai', text: level.partial.refix}]);
      else if (play.mode === 'partial') play.log.push({kind: 'ai', text: 'I can’t see what is still wrong. Use the app until it goes wrong, then tell me again.'});
      else { play.wrongCalls += 1; play.log.push({kind: 'ai', text: 'I tested it again, and it works the way the user expected. Look closely before calling it broken.', penalty: true}); }
      paint('.bh-action');
    });
    host.querySelector('[data-replay]')?.addEventListener('click', () => { play = freshPlay(level); paint('#main'); scrollTo(0, 0); });

    host.querySelectorAll('[data-project-term]').forEach((button) => button.addEventListener('click', () => {
      returnFocus = button;
      const l = lessons.find((item) => item.id === button.dataset.projectTerm), href = (id) => `#lesson/${id}?level=${level.id}`;
      host.querySelector('#project-term-title').textContent = l.title;
      host.querySelector('#project-term-simple').innerHTML = simpleTermMarkup(l.id, {lessonHref: href, level: explainLevel?.()});
      host.querySelector('#project-term-link').href = href(l.id);
      host.querySelector('#project-term-dialog').showModal();
      mini?.dispose();
      mini = mountSimpleTerm(host.querySelector('#project-term-simple .simple-term-card'), l.id, {reduced, lessonHref: href, level: explainLevel, onLevel: onExplainLevel});
    }));
    const termDialog = host.querySelector('#project-term-dialog');
    host.querySelector('#close-project-term').onclick = () => termDialog.close();
    termDialog.onclose = () => { mini?.dispose(); mini = null; returnFocus?.focus({preventScroll: true}); };
    const resetDialog = host.querySelector('#project-reset-dialog');
    host.querySelector('[data-reset-hunt]')?.addEventListener('click', () => resetDialog.showModal());
    host.querySelector('#cancel-project-reset').onclick = () => resetDialog.close();
    host.querySelector('#confirm-project-reset').onclick = () => { resetDialog.close(); Object.assign(state, freshHunt()); onSave(); paint('#main'); scrollTo(0, 0); };
  }

  if (level && levelOpen(state, level)) { state.started = true; state.last = level.id; onSave(); }
  paint();
  return {dispose() { mini?.dispose(); mini = null; }, setReduced() {}};
}
