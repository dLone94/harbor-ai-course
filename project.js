// Build with AI: a studio where the learner grows one task app in five steps with
// a pretend AI coding assistant, tests it in a live preview and keeps the result.
import {missions, projectReview} from './project-data.js';
import {studioSteps, studioCopy} from './studio-data.js';
import {freshProject, projectCompleted, stepComplete, appColors, appLimits} from './project-state.js';
import {appFeatures, appMarkup, appAction, appName, appSlug, downloadApp} from './studio-app.js';
import {lessons} from './course.js';
import {simpleTermMarkup, mountSimpleTerm} from './simple-term-view.js';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const shortNames = {idea: 'Plan', screen: 'Screen', save: 'Save', debug: 'Debug', publish: 'Publish'};
// Which step each app event proves, and what must already be built for it to count.
const eventChecks = {
  name: ['idea', 'name'], add: ['screen', 'add'], done: ['screen', 'done'], lost: ['save', 'lost'],
  kept: ['save', 'kept'], empty: ['save', 'empty'], dupe: ['debug', 'dupe'], fixed: ['debug', 'fixed'],
  opened: ['publish', 'opened'], download: ['publish', 'download']
};
const available = (state, mission) => {
  const i = missions.indexOf(mission);
  return i === 0 || state.missions[missions[i - 1].id].completed;
};
const gateOpen = (state, id) => {
  const gate = studioSteps[id].gate;
  return !gate || state.missions[id].checks[gate] === true;
};

function stepStatus(state, mission) {
  const record = state.missions[mission.id];
  return record.completed ? 'done' : available(state, mission) ? 'open' : 'locked';
}

function stepsNav(state, current) {
  return `<nav class="studio-steps" aria-label="Steps of your app">${missions.map((m, i) => {
    const status = stepStatus(state, m), label = `${i + 1}`;
    return `<a href="#build/${m.id}" class="studio-step is-${status}" ${m.id === current ? 'aria-current="step"' : ''}><span class="studio-step-number">${status === 'done' ? '✓' : label}</span><span>${shortNames[m.id]}</span>${status === 'locked' ? '<span class="sr-only">(locked)</span>' : ''}</a>`;
  }).join('')}</nav>`;
}

// The conversation is rebuilt from the requests the learner sent, so it survives reloads.
function chatMarkup(state, mission, animateFrom = Infinity) {
  const step = studioSteps[mission.id], record = state.missions[mission.id], items = [];
  items.push(['ai', esc(step.intro)]);
  record.tries.forEach((index) => {
    const request = step.requests[index];
    items.push(['you', esc(request.text)]);
    items.push(['ai', esc(request.reply)]);
    if (request.good) {
      items.push(['work', `<ul>${step.work.map((line) => `<li>${esc(line)}</li>`).join('')}</ul>`]);
      items.push(['ai', esc(step.claim)]);
      if (step.tip) items.push(['coach', esc(step.tip)]);
    } else if (request.coach) items.push(['coach', esc(request.coach)]);
  });
  const last = record.tries.at(-1);
  if (last !== undefined && !step.requests[last].good && !step.requests[last].coach) items.push(['coach', esc(studioCopy.vagueTip)]);
  const who = {ai: 'Assistant', you: 'You', work: 'Assistant is working', coach: 'Tip'};
  return items.map(([kind, html], i) => `<li class="msg msg-${kind}${i >= animateFrom ? ` is-new delay-${Math.min(6, i - animateFrom)}` : ''}"><span class="sr-only">${who[kind]}: </span>${html}</li>`).join('');
}

function askMarkup(state, mission) {
  const step = studioSteps[mission.id], record = state.missions[mission.id];
  if (record.asked) return '';
  if (!gateOpen(state, mission.id)) return `<p class="studio-wait">${esc(studioCopy.waitingFor[step.gate])}</p>`;
  return `<div class="studio-ask" role="group" aria-labelledby="studio-ask-title"><p id="studio-ask-title" class="studio-ask-title">What do you ask?</p>${step.requests.map((request, i) => `<button type="button" class="studio-request ${record.tries.includes(i) ? 'is-tried' : ''}" data-request="${i}">${esc(request.text)}</button>`).join('')}</div>`;
}

function checksMarkup(state, mission) {
  const record = state.missions[mission.id];
  return `<section class="studio-checks" aria-labelledby="studio-checks-title"><h3 id="studio-checks-title">Your checks</h3><p class="small">They tick themselves when you do them in your app.</p><ul>${studioSteps[mission.id].checks.map((check) => `<li class="${record.checks[check.id] ? 'is-done' : ''}"><span class="studio-check-mark" aria-hidden="true">${record.checks[check.id] ? '✓' : '○'}</span>${esc(check.label)}${record.checks[check.id] ? '<span class="sr-only"> (done)</span>' : ''}</li>`).join('')}</ul></section>`;
}

function extrasMarkup(state, mission) {
  const record = state.missions[mission.id], app = state.app;
  if (mission.id === 'idea' && record.asked) {
    return `<form class="studio-name" data-app-name><label for="studio-app-name">Name your app</label><div><input id="studio-app-name" name="name" maxlength="${appLimits.name}" value="${esc(app.name)}" placeholder="My tasks" data-keep-text><button type="submit" class="quiet">Save name</button></div><fieldset class="studio-colors"><legend>Pick a color</legend>${appColors.map((color) => `<label class="swatch swatch-${color}"><input type="radio" name="color" value="${color}" ${app.color === color ? 'checked' : ''}><span class="sr-only">${colorNames[color]}</span></label>`).join('')}</fieldset></form>`;
  }
  if (mission.id === 'publish' && record.asked) {
    return `<div class="studio-publish"><p class="eyebrow">Your link (pretend)</p><p class="studio-link" data-keep-text>https://${esc(appSlug(app))}.example.app</p><div class="actions"><button type="button" class="primary" data-open-phone>Open on a phone</button><button type="button" class="quiet" data-download>Download your app</button></div><p class="small">The download is a real file: open it in any browser and your app works, saving tasks on that device.</p></div>`;
  }
  return '';
}

function questionMarkup(state, mission) {
  const record = state.missions[mission.id], q = mission.question, checksDone = studioSteps[mission.id].checks.every((c) => record.checks[c.id]);
  if (!record.asked || !checksDone) return '';
  const right = record.answer === q.answer;
  return `<section class="question-card project-question studio-question"><p class="eyebrow">Last: one quick question</p><fieldset><legend>${esc(q.prompt)}</legend><div class="answer-options">${q.options.map((o, j) => `<label class="answer-option ${record.checked && j === q.answer ? 'correct' : ''} ${record.checked && j === record.answer && !right ? 'incorrect' : ''}"><input type="radio" name="mission-answer" value="${j}" ${record.answer === j ? 'checked' : ''} ${record.checked ? 'disabled' : ''}><span>${esc(o)}</span></label>`).join('')}</div></fieldset>${record.checked ? `<div class="feedback ${right ? 'success' : 'error'}" role="status"><strong>${right ? 'That’s right.' : 'A useful distinction.'}</strong><p>${esc(q.optionFeedback?.[record.answer] || q.explanation)}</p></div>${right ? '' : '<button class="quiet" id="retry-mission-question">Try this question again</button>'}` : `<button class="primary" id="check-mission-answer" ${record.answer === null ? 'disabled' : ''}>Check answer</button>`}</section>`;
}

function nextMarkup(state, mission) {
  const i = missions.indexOf(mission), record = state.missions[mission.id];
  if (!record.completed) return '';
  const next = missions[i + 1];
  return `<div class="studio-complete" role="status"><strong>✓ Step complete.</strong>${next ? `<a class="primary" href="#build/${next.id}">Next: ${esc(next.title)} →</a>` : `<a class="primary" href="#build/review">Project review · 5 questions →</a>`}</div>`;
}

function studioPage(state, mission, animateFrom) {
  const i = missions.indexOf(mission), record = state.missions[mission.id];
  const head = `<header class="studio-head"><p class="eyebrow"><a href="#build">Build studio</a> · Step ${i + 1} of ${missions.length}</p><h1>${esc(mission.title)}</h1><p>${esc(mission.goal)}</p></header>`;
  if (!available(state, mission)) {
    const previous = missions[i - 1];
    return `<main id="main" class="page studio-page" tabindex="-1">${head}${stepsNav(state, mission.id)}<div class="studio-locked"><p>Finish the step before this one first: your app needs it.</p><a class="primary" href="#build/${previous.id}">Go to ${esc(previous.title)} →</a></div></main>`;
  }
  return `<main id="main" class="page studio-page" tabindex="-1">${head}${stepsNav(state, mission.id)}
    <div class="studio-workspace">
      <section class="studio-chat" aria-labelledby="studio-chat-title"><div class="studio-chat-head"><span class="studio-avatar" aria-hidden="true">AI</span><div><h2 id="studio-chat-title">AI assistant</h2><span>Pretend · prepared replies · nothing is sent</span></div></div><ol class="studio-chat-log" aria-live="polite">${chatMarkup(state, mission, animateFrom)}</ol>${askMarkup(state, mission)}</section>
      <div class="studio-side"><div id="studio-app-host">${appMarkup(state)}</div>${extrasMarkup(state, mission)}${checksMarkup(state, mission)}</div>
    </div>
    ${questionMarkup(state, mission)}${nextMarkup(state, mission)}
    <details class="studio-real"><summary>Use this in a real project</summary><p>Paste this into Codex or Claude Code in a project you control, then check the result yourself.</p><label class="sr-only" for="project-prompt-text">Prompt to copy</label><textarea id="project-prompt-text" readonly rows="4">${esc(mission.prompt)}</textarea><div class="actions"><button class="quiet" id="copy-project-prompt">Copy prompt</button><span id="project-copy-status" class="small" role="status"></span></div></details>
    <div class="project-terms"><span>Words in this step</span>${mission.terms.map((id) => `<button type="button" class="connection-pill" data-project-term="${id}">${esc(lessons.find((l) => l.id === id)?.title)}</button>`).join('')}</div>
    <div class="panel-next"><a class="text-link" href="#build">← Build studio</a>${record.tries.length || Object.keys(record.checks).length ? '<button class="text-button" data-reset-mission>Restart this step</button>' : ''}</div>
  </main>`;
}

function overview(state) {
  const done = projectCompleted(state), current = missions.find((m) => !state.missions[m.id].completed && available(state, m)) || missions.at(-1);
  return `<main id="main" class="page project-page studio-overview" tabindex="-1"><header class="project-hero"><div><p class="eyebrow">Build studio · Project / 001</p><h1>Ship a task organizer<br><em>with an AI pair.</em></h1><p>Build your own task app in five steps. You tell a pretend AI assistant what to make, watch your app change, test it yourself, fix a real bug, and download the finished app.</p><p class="small project-progress"><span class="count">${done} / 5 missions</span> · Simulated · no real repo is touched</p><progress class="glow-progress" value="${done}" max="5" aria-label="Guided project completion"></progress><div class="actions"><a class="primary" href="${done === 5 ? '#build/review' : `#build/${current.id}`}">${done === 5 ? 'Review what you learned' : state.started ? 'Continue building' : 'Start building'} →</a></div></div><div class="studio-hero-app" aria-label="Your app so far">${appMarkup(state, {id: 'overview-app', readonly: true})}</div></header>
    <ol class="studio-overview-steps">${missions.map((m, i) => {
      const status = stepStatus(state, m);
      return `<li class="is-${status}"><a href="#build/${m.id}"><span class="studio-step-number">${status === 'done' ? '✓' : i + 1}</span><span><span class="mission-card-short">Step ${i + 1} · ${shortNames[m.id]}</span><strong>${esc(m.title)}</strong><span class="small">${esc(m.goal)}</span></span><span class="path-arrow" aria-hidden="true">${status === 'locked' ? '' : '→'}</span></a></li>`;
    }).join('')}</ol>
    <div class="panel-next"><a class="text-link" href="#build/review">Project review · 5 questions →</a>${state.started ? '<button class="text-button" data-reset-project>Restart the project</button>' : ''}</div></main>`;
}

function reviewPage(state) {
  const done = projectCompleted(state);
  if (done < 5) return `<main id="main" class="page project-review" tabindex="-1"><p class="eyebrow">Your project review</p><h1>Five steps.<br>Then connect the dots.</h1><p>Finish all five steps of your app first. You’ve completed ${done} of 5.</p><div class="review-remaining">${missions.filter((m) => !state.missions[m.id].completed).map((m) => `<a href="#build/${m.id}">${esc(m.title)} →</a>`).join('')}</div><a class="text-link" href="#build">← Build studio</a></main>`;
  const points = projectReview.reduce((n, q, i) => n + (state.review.answers[i] === q.answer ? 1 : 0), 0);
  return `<main id="main" class="page project-review" tabindex="-1"><header class="page-heading"><p class="eyebrow">Your task organizer / Project review</p><h1>${state.review.submitted ? 'Look at what you can now explain.' : 'Connect the five discoveries.'}</h1><p>${state.review.submitted ? `${points} of 5 correct. Use the feedback to revisit any part of the project.` : 'Five decisions from your project. No timer, and you can revisit any mission. This review is separate from the full course exam.'}</p>${state.review.submitted ? `<div class="project-score">${points}<span>/ 5</span></div>` : ''}</header>${projectReview.map((q, i) => {
    const a = state.review.answers[i], right = a === q.answer;
    return `<fieldset class="question-card project-review-question" data-review-question="${i}"><legend><span class="question-number">0${i + 1}</span>${esc(q.prompt)}</legend><div class="answer-options">${q.options.map((o, j) => `<label class="answer-option ${state.review.submitted && j === q.answer ? 'correct' : ''} ${state.review.submitted && j === a && !right ? 'incorrect' : ''}"><input type="radio" name="project-review-${i}" value="${j}" ${a === j ? 'checked' : ''} ${state.review.submitted ? 'disabled' : ''}><span>${esc(o)}</span></label>`).join('')}</div>${state.review.submitted ? `<div class="feedback ${right ? 'success' : 'error'}"><strong>${right ? 'Correct.' : 'Worth revisiting.'}</strong><p>${esc(q.optionFeedback[a])}</p>${!right ? `<p><strong>Better choice:</strong> ${esc(q.options[q.answer])}</p>` : ''}</div>` : ''}</fieldset>`;
  }).join('')}${state.review.submitted ? '<div class="actions"><button class="quiet" id="retry-project-review">Try the project review again</button><a class="text-link" href="#build">← Build studio</a></div>' : `<div class="panel-next"><a class="text-link" href="#build">← Build studio</a><button class="primary" id="submit-project-review" ${Object.keys(state.review.answers).length === 5 ? '' : 'disabled'}>See my result →</button></div>`}</main>`;
}

const colorNames = {amber: 'Amber', teal: 'Teal', rose: 'Rose', violet: 'Violet'};
const dialogs = `<dialog id="project-term-dialog" aria-labelledby="project-term-title"><button class="quiet term-close" id="close-project-term" autofocus>Close explanation</button><p class="eyebrow">A useful word</p><h2 id="project-term-title"></h2><div id="project-term-simple"></div><a class="primary" id="project-term-link">Read the full lesson →</a><p class="small">Your app and your place are saved. Use “Back to your mission” in the lesson to return.</p></dialog><dialog id="project-reset-dialog" aria-labelledby="project-reset-title"><h2 id="project-reset-title">Reset this project?</h2><p id="project-reset-message"></p><div class="actions"><button class="quiet" id="cancel-project-reset">Keep progress</button><button class="primary" id="confirm-project-reset">Reset</button></div></dialog><dialog id="studio-phone-dialog" class="studio-phone-dialog" aria-labelledby="studio-phone-title"><h2 id="studio-phone-title">Your published app</h2><p class="small">A phone-sized screen. Try it like a visitor would.</p><div class="studio-phone" id="studio-phone-host"></div><button class="quiet" id="close-studio-phone">Close</button></dialog>`;

export function mountProject(host, {state, route = '', onSave, reduced}) {
  const mission = missions.find((m) => m.id === route);
  let mini = null, returnFocus = null, disposed = false;

  // A step is earned only with the clear request, all checks and a correct answer.
  function persist() {
    for (const m of missions) {
      const record = state.missions[m.id];
      record.completed = stepComplete(m, record);
      if (!record.completed) state.review.submitted = false;
    }
    onSave();
  }
  function paint({animateFrom = Infinity, focus} = {}) {
    mini?.dispose(); mini = null;
    host.innerHTML = (mission ? studioPage(state, mission, animateFrom) : route === 'review' ? reviewPage(state) : overview(state)) + dialogs;
    bind();
    if (focus) host.querySelector(focus)?.focus({preventScroll: true});
  }
  function record(events) {
    let changed = false;
    for (const event of events) {
      const [id, check] = eventChecks[event] || [];
      if (!id) continue;
      const r = state.missions[id];
      // Proof counts once the feature it checks has been built (or, for a gate, before).
      const relevant = check === 'lost' || check === 'dupe' || check === 'name' ? true : r.asked;
      if (relevant && !r.checks[check]) { r.checks[check] = true; changed = true; }
    }
    return changed;
  }
  // Re-render after an app action, keeping focus in the app so typing can continue.
  function afterApp(result, focusSelector) {
    const before = mission && studioSteps[mission.id].gate && gateOpen(state, mission.id);
    const progressed = record(result.events);
    persist();
    if (progressed || (mission && gateOpen(state, mission.id) !== before)) paint({focus: focusSelector});
    else host.querySelectorAll('#studio-app-host, #studio-phone-host').forEach((box) => { if (box.childElementCount) box.innerHTML = appMarkup(state, {id: box.id, framed: box.id !== 'studio-phone-host'}); });
    if (!progressed) host.querySelector(focusSelector)?.focus({preventScroll: true});
    host.querySelectorAll('[data-app-message]').forEach((el) => el.textContent = result.message);
  }
  function showReset(scope) {
    const dialog = host.querySelector('#project-reset-dialog');
    host.querySelector('#project-reset-title').textContent = scope === 'mission' ? 'Restart this step?' : scope === 'review' ? 'Try the project review again?' : 'Restart the project?';
    host.querySelector('#project-reset-message').textContent = scope === 'review' ? 'This clears the five review answers and score. Your app and its steps stay saved.' : scope === 'mission' ? 'This clears this step’s chat, checks and answer. Your app and other steps are kept.' : 'This clears your app, all five steps and the project review. Your concept lessons and course reviews are kept.';
    host.querySelector('#confirm-project-reset').onclick = () => {
      dialog.close();
      if (scope === 'review') state.review = {answers: {}, submitted: false};
      else if (scope === 'mission') { state.missions[mission.id] = freshProject().missions[mission.id]; if (mission.id === 'debug') state.app.bugArrived = true; }
      else Object.assign(state, freshProject());
      persist(); paint({focus: '#main'}); scrollTo(0, 0);
    };
    dialog.showModal();
  }
  function bindApp(box) {
    if (!box) return;
    box.addEventListener('submit', (event) => {
      const form = event.target.closest('[data-app-add]');
      if (!form) return;
      event.preventDefault();
      afterApp(appAction(state, 'add', form.elements.title.value), `#${box.id} [name="title"]`);
    });
    box.addEventListener('change', (event) => {
      const done = event.target.closest('[data-app-done]');
      if (done) afterApp(appAction(state, 'done', done.dataset.appDone), `#${box.id} [data-app-done="${done.dataset.appDone}"]`);
    });
    box.addEventListener('click', (event) => {
      const remove = event.target.closest('[data-app-delete]'), reopen = event.target.closest('[data-app-reopen]');
      if (remove) afterApp(appAction(state, 'delete', remove.dataset.appDelete), `#${box.id} [name="title"]`);
      if (reopen) afterApp(appAction(state, 'reopen'), `#${box.id} [data-app-reopen]`);
    });
  }
  function bind() {
    host.querySelectorAll('[data-project-term]').forEach((button) => button.onclick = () => {
      returnFocus = button;
      const l = lessons.find((item) => item.id === button.dataset.projectTerm), href = (id) => `#lesson/${id}?mission=${mission.id}`;
      host.querySelector('#project-term-title').textContent = l.title;
      mini?.dispose();
      host.querySelector('#project-term-simple').innerHTML = simpleTermMarkup(l.id, {lessonHref: href});
      host.querySelector('#project-term-link').href = href(l.id);
      host.querySelector('#project-term-dialog').showModal();
      mini = mountSimpleTerm(host.querySelector('#project-term-simple .simple-term-card'), l.id, {reduced, lessonHref: href});
    });
    const termDialog = host.querySelector('#project-term-dialog');
    host.querySelector('#close-project-term').onclick = () => termDialog.close();
    termDialog.onclose = () => { mini?.dispose(); mini = null; returnFocus?.focus({preventScroll: true}); };
    host.querySelector('#cancel-project-reset').onclick = () => host.querySelector('#project-reset-dialog').close();
    host.querySelector('[data-reset-project]')?.addEventListener('click', () => showReset('project'));
    host.querySelector('[data-reset-mission]')?.addEventListener('click', () => showReset('mission'));
    host.querySelector('#retry-project-review')?.addEventListener('click', () => showReset('review'));
    host.querySelectorAll('[name^="project-review-"]').forEach((input) => input.onchange = () => {
      state.review.answers[Number(input.closest('[data-review-question]').dataset.reviewQuestion)] = Number(input.value);
      persist();
      host.querySelector('#submit-project-review').disabled = Object.keys(state.review.answers).length !== 5;
    });
    host.querySelector('#submit-project-review')?.addEventListener('click', () => {
      if (projectCompleted(state) === 5 && Object.keys(state.review.answers).length === 5) { state.review.submitted = true; persist(); paint({focus: '#main'}); scrollTo(0, 0); }
    });
    // A locked step shows only a link back, so it has no studio controls to bind.
    if (!mission || !available(state, mission)) return;
    const r = state.missions[mission.id];
    bindApp(host.querySelector('#studio-app-host'));
    host.querySelectorAll('[data-request]').forEach((button) => button.onclick = () => {
      const index = Number(button.dataset.request), request = studioSteps[mission.id].requests[index];
      const from = host.querySelectorAll('.studio-chat-log > li').length;
      r.tries.push(index);
      if (request.good) { r.asked = true; if (mission.id === 'idea') r.checks.plan = true; }
      persist();
      paint({animateFrom: reduced() ? Infinity : from, focus: '.studio-chat-log'});
      host.querySelector('.studio-chat-log').tabIndex = -1;
    });
    host.querySelector('[data-app-name]')?.addEventListener('submit', (event) => {
      event.preventDefault();
      const form = event.target;
      state.app.name = form.elements.name.value.replace(/\s+/g, ' ').trim().slice(0, appLimits.name);
      state.app.color = form.elements.color.value || state.app.color;
      record(['name']); persist(); paint({focus: '#studio-app-name'});
    });
    host.querySelectorAll('[name="color"]').forEach((input) => input.onchange = () => {
      state.app.color = input.value; persist();
      host.querySelector('#studio-app-host').innerHTML = appMarkup(state);
    });
    const phone = host.querySelector('#studio-phone-dialog');
    host.querySelector('[data-open-phone]')?.addEventListener('click', () => {
      const box = host.querySelector('#studio-phone-host');
      box.innerHTML = appMarkup(state, {id: 'studio-phone-host', framed: false});
      if (!box.dataset.bound) { bindApp(box); box.dataset.bound = 'true'; }
      phone.showModal();
      if (record(['opened'])) persist();
    });
    host.querySelector('#close-studio-phone').onclick = () => phone.close();
    phone.onclose = () => { if (!disposed) paint({focus: '[data-open-phone]'}); };
    host.querySelector('[data-download]')?.addEventListener('click', () => {
      downloadApp(state);
      if (record(['download'])) { persist(); paint({focus: '[data-download]'}); }
    });
    host.querySelectorAll('[name="mission-answer"]').forEach((input) => input.onchange = () => {
      r.answer = Number(input.value); r.checked = false; persist();
      host.querySelector('#check-mission-answer').disabled = false;
    });
    host.querySelector('#check-mission-answer')?.addEventListener('click', () => {
      r.checked = true; persist(); paint({focus: '.studio-question .feedback'});
      host.querySelector('.studio-question .feedback').tabIndex = -1;
    });
    host.querySelector('#retry-mission-question')?.addEventListener('click', () => {
      r.answer = null; r.checked = false; persist(); paint({focus: '[name="mission-answer"]'});
    });
    host.querySelector('#copy-project-prompt').onclick = async () => {
      const input = host.querySelector('#project-prompt-text');
      try { await navigator.clipboard.writeText(input.value); host.querySelector('#project-copy-status').textContent = 'Prompt copied.'; }
      catch { input.focus(); input.select(); host.querySelector('#project-copy-status').textContent = 'Copy the selected text using your device’s copy command.'; }
    };
  }

  if (mission) {
    state.started = true;
    if (available(state, mission)) state.lastMission = mission.id;
    // The debug step begins with the assistant's untested "tidy-up", which brings the bug.
    if (mission.id === 'debug' && available(state, mission) && !state.missions.debug.asked) state.app.bugArrived = true;
  }
  // Before saving is built, tasks live only for this visit, like a real app without storage.
  if (!appFeatures(state).persistent) state.app.tasks = [];
  persist();
  paint();
  return {dispose() { disposed = true; mini?.dispose(); }, setReduced() {}};
}

export {appName};
