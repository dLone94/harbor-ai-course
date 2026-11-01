// The learner's own task app inside the build studio. Its features follow what
// the pretend assistant has built so far; every action reports what happened so
// the studio can tick the matching checks.
import {appLimits} from './project-state.js';
import {t} from './i18n.js';

const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const UNTITLED = 'Untitled task', DEFAULT_NAME = 'My tasks';

export function appFeatures(state) {
  const m = state.missions;
  return {
    plan: m.idea.asked,
    interactive: m.screen.asked,
    persistent: m.save.asked,
    validation: m.save.asked,
    bug: state.app.bugArrived && !m.debug.asked,
    published: m.publish.asked
  };
}

export const appName = (app) => app.name || DEFAULT_NAME;
export const appSlug = (app) => (app.name || 'my-tasks').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my-tasks';

// User-typed names and task titles stay as typed in any interface language.
const keep = (value, fallback) => value === fallback ? esc(value) : `<span data-keep-text>${esc(value)}</span>`;

// readonly: a picture of the app (the overview), with controls shown but inactive.
export function appMarkup(state, {id = 'studio-app', framed = true, readonly = false} = {}) {
  const app = state.app, f = {...appFeatures(state)};
  if (readonly) f.interactive = false;
  const tasks = app.tasks.map((task) => `<li class="${task.done ? 'is-done' : ''}"><label><input type="checkbox" data-app-done="${task.id}" ${task.done ? 'checked' : ''} ${f.interactive ? '' : 'disabled'}><span class="studio-task-title">${keep(task.title, UNTITLED)}</span></label><button type="button" class="studio-task-delete" data-app-delete="${task.id}" aria-label="Delete ${esc(task.title)}">×</button></li>`).join('');
  const body = !f.plan
    ? `<p class="studio-app-empty">Your app will appear here once the assistant has a clear plan.</p>`
    : `<form class="studio-app-add" data-app-add><label class="sr-only" for="${id}-input">New task</label><input id="${id}-input" name="title" maxlength="${appLimits.title}" autocomplete="off" placeholder="Add a task…" ${f.interactive ? '' : 'disabled'}><button type="submit" ${f.interactive ? '' : 'disabled'}>Add</button></form>
      ${f.interactive || readonly ? '' : '<p class="studio-app-note">The Add button doesn’t work yet. That’s the next step.</p>'}
      <p class="studio-app-message" role="status" data-app-message></p>
      ${tasks ? `<ul class="studio-app-list">${tasks}</ul>` : `<p class="studio-app-empty">No tasks yet.</p>`}`;
  const bar = framed ? `<div class="studio-app-bar"><span class="studio-dots" aria-hidden="true"><i></i><i></i><i></i></span><b>Your app · preview</b>${f.interactive ? '<button type="button" class="studio-reopen" data-app-reopen>Reopen app</button>' : ''}</div>` : '';
  return `<div class="studio-app theme-${esc(app.color)}" data-app>${bar}<div class="studio-app-body"><h3 class="studio-app-title">${keep(appName(app), DEFAULT_NAME)}</h3>${body}</div></div>`;
}

// Apply one action to the app. Returns {events, message} so the caller can save,
// tick checks and show what happened in plain words.
export function appAction(state, action, value) {
  const app = state.app, f = appFeatures(state), events = [];
  let message = '';
  if (action === 'add' && f.interactive) {
    const title = String(value || '').replace(/\s+/g, ' ').trim().slice(0, appLimits.title);
    if (!title && f.validation) return {events: ['empty'], message: 'Please type a task name first.'};
    if (app.tasks.length >= appLimits.tasks) return {events, message: 'Your list is full. Delete a task first.'};
    const copies = f.bug ? 2 : 1;
    for (let i = 0; i < copies; i++) app.tasks.push({id: app.nextId++, title: title || UNTITLED, done: false});
    events.push('add');
    if (f.bug) { events.push('dupe'); message = 'Two tasks appeared, but you pressed Add once.'; }
    else if (state.missions.debug.asked) events.push('fixed');
  }
  if (action === 'done' && f.interactive) {
    const task = app.tasks.find((item) => item.id === Number(value));
    if (task) { task.done = !task.done; if (task.done) events.push('done'); }
  }
  if (action === 'delete') app.tasks = app.tasks.filter((item) => item.id !== Number(value));
  if (action === 'reopen' && f.interactive) {
    if (!f.persistent) {
      if (app.tasks.length) events.push('lost');
      app.tasks = [];
      message = 'The app reopened empty. Nothing was saved.';
    } else {
      if (app.tasks.length) events.push('kept');
      message = app.tasks.length ? 'Reopened. Your tasks are still here.' : 'Reopened. Add a task, then reopen again.';
    }
  }
  return {events, message};
}

// A complete single-file version of the learner's app to keep and open in any browser.
export function appFileHtml(state) {
  const app = state.app, name = appName(app);
  const colors = {amber: '#e8a33d', teal: '#2f9e8f', rose: '#d4576b', violet: '#7c63d8'};
  const words = {add: t('Add'), placeholder: t('Add a task…'), empty: t('No tasks yet.'), refuse: t('Please type a task name first.'), remove: t('Delete'), made: t('Made with Harbor’s build studio.')};
  const tasks = JSON.stringify(app.tasks.map(({title, done}) => ({title, done}))).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="${document.documentElement.lang || 'en-US'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)}</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; background: #f6f4ee; color: #1d211f; }
  main { max-width: 520px; margin: 40px auto; padding: 24px; background: #fff; border-radius: 16px; box-shadow: 0 10px 40px -20px rgba(0,0,0,.35); }
  h1 { margin: 0 0 18px; color: ${colors[app.color] || colors.amber}; }
  form { display: flex; gap: 8px; }
  input[type=text] { flex: 1; padding: 12px; font: inherit; border: 1px solid #ccc; border-radius: 10px; }
  button { padding: 0 16px; font: inherit; font-weight: 700; border: 0; border-radius: 10px; background: ${colors[app.color] || colors.amber}; color: #111; cursor: pointer; }
  ul { list-style: none; padding: 0; margin: 18px 0 0; }
  li { display: flex; align-items: center; gap: 10px; padding: 12px 4px; border-top: 1px solid #eee; }
  li.done span { text-decoration: line-through; color: #888; }
  li button { margin-left: auto; background: none; color: #888; font-size: 18px; }
  p { color: #666; }
  small { display: block; margin-top: 24px; color: #999; }
</style>
</head>
<body>
<main>
  <h1>${esc(name)}</h1>
  <form id="add"><input type="text" id="title" maxlength="${appLimits.title}" placeholder="${esc(words.placeholder)}" aria-label="${esc(words.placeholder)}"><button>${esc(words.add)}</button></form>
  <p id="message" role="status"></p>
  <ul id="list"></ul>
  <small>${esc(words.made)}</small>
</main>
<script>
  const key = ${JSON.stringify(`task-app-${appSlug(app)}`)};
  let tasks;
  try { tasks = JSON.parse(localStorage.getItem(key)) || ${tasks}; } catch { tasks = ${tasks}; }
  const save = () => { try { localStorage.setItem(key, JSON.stringify(tasks)); } catch {} };
  const list = document.getElementById('list'), message = document.getElementById('message');
  function draw() {
    list.replaceChildren(...tasks.map((task, i) => {
      const li = document.createElement('li'), box = document.createElement('input'), span = document.createElement('span'), remove = document.createElement('button');
      li.className = task.done ? 'done' : '';
      box.type = 'checkbox'; box.checked = task.done; box.onchange = () => { task.done = box.checked; save(); draw(); };
      span.textContent = task.title;
      remove.textContent = '×'; remove.setAttribute('aria-label', ${JSON.stringify(words.remove)} + ' ' + task.title);
      remove.onclick = () => { tasks.splice(i, 1); save(); draw(); };
      li.append(box, span, remove); return li;
    }));
    message.textContent = tasks.length ? '' : ${JSON.stringify(words.empty)};
  }
  document.getElementById('add').onsubmit = (event) => {
    event.preventDefault();
    const input = document.getElementById('title'), title = input.value.trim();
    if (!title) { message.textContent = ${JSON.stringify(words.refuse)}; return; }
    tasks.push({title, done: false}); input.value = ''; save(); draw();
  };
  draw();
</script>
</body>
</html>
`;
}

export function downloadApp(state) {
  const blob = new Blob([appFileHtml(state)], {type: 'text/html'});
  const link = Object.assign(document.createElement('a'), {href: URL.createObjectURL(blob), download: `${appSlug(state.app)}.html`});
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
