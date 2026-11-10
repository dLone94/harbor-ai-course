// The small apps of Bug Hunt. Each runs in one of three modes:
//   'bug'     the level's bug is present
//   'partial' the AI's first, incomplete fix (only for levels with `partial`)
//   'fixed'   everything works
// act() changes the app and reports {bug: true} when the current mode's bug
// visibly happened, so the game knows the player found it.

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const TITLE_MAX = 60;

export const products = [
  {id: 'lemon', name: 'Lemon cake', price: 4},
  {id: 'brownie', name: 'Brownie', price: 3},
  {id: 'cheesecake', name: 'Cheesecake', price: 12},
  {id: 'cookie', name: 'Cookie', price: 2}
];
const product = (id) => products.find((p) => p.id === id);
export const sampleNotes = ['Buy Milk', 'Call Mom', 'Pay rent', 'Book dentist'];
const appTitles = {tasks: 'My tasks', shop: 'Sweet Corner cakes', notes: 'Notes', weather: 'Weather'};

export const money = (n) => `${n < 0 ? '−' : ''}$${Math.abs(n).toFixed(2)}`;
const cents = (n) => Math.round(n * 100) / 100;
function cartTotal(app) {
  const sum = Object.entries(app.cart).reduce((total, [id, qty]) => total + product(id).price * qty, 0);
  return cents(sum * (1 - app.discount));
}

export function startApp(level) {
  const start = level.start || {};
  if (level.app === 'tasks') {
    const tasks = (start.tasks || []).map((title, i) => ({id: i + 1, title, done: false, typed: false}));
    return {kind: 'tasks', tasks, nextId: tasks.length + 1, message: ''};
  }
  if (level.app === 'shop') {
    const app = {kind: 'shop', order: products.map((p) => p.id), cart: {...(start.cart || {})}, discount: 0, codeUses: 0, message: ''};
    app.shown = cartTotal(app);
    return app;
  }
  if (level.app === 'notes') return {kind: 'notes', notes: [...sampleNotes], query: '', results: null, phone: false, dark: false, message: ''};
  return {kind: 'weather', wifi: true, status: 'ok', stuck: false, celsius: false, source: false, message: ''};
}

// text(): how a stored note reads on screen (translated in Bulgarian), so search matches what people see.
export function act(app, level, mode, action, value, {text = (s) => s} = {}) {
  const is = (id) => mode === 'bug' && level.id === id;
  const half = (id) => mode === 'partial' && level.id === id;
  let bug = false, message = '';

  if (app.kind === 'tasks') {
    if (action === 'add') {
      const raw = String(value ?? ''), title = raw.replace(/\s+/g, ' ').trim().slice(0, TITLE_MAX);
      if (!title && (is('empty-add') || (half('empty-add') && raw !== ''))) {
        app.tasks.push({id: app.nextId++, title: '', done: false, typed: true});
        bug = true;
      } else if (!title) message = 'Please type a task name first.';
      else {
        const copies = is('double-add') ? 2 : 1;
        for (let i = 0; i < copies; i++) app.tasks.push({id: app.nextId++, title, done: false, typed: true});
        bug = copies > 1;
      }
    } else if (action === 'toggle') {
      const task = app.tasks.find((item) => item.id === Number(value));
      if (task) task.done = !task.done;
    } else if (action === 'delete') {
      const i = app.tasks.findIndex((item) => item.id === Number(value));
      if (i >= 0 && is('wrong-delete') && i + 1 < app.tasks.length) { app.tasks.splice(i + 1, 1); bug = true; }
      else if (i >= 0) app.tasks.splice(i, 1);
    } else if (action === 'reopen') {
      if (is('lost-reopen')) { bug = app.tasks.length > 0; app.tasks = []; }
      else if (half('lost-reopen')) { bug = app.tasks.some((task) => task.done); app.tasks.forEach((task) => { task.done = false; }); }
      message = 'The app was closed and opened again.';
    }
  }

  if (app.kind === 'shop') {
    const id = product(value) ? value : null;
    const update = () => { app.shown = cartTotal(app); };
    if ((action === 'add' || action === 'inc') && id) { app.cart[id] = (app.cart[id] || 0) + 1; update(); }
    else if (action === 'dec' && id && id in app.cart) {
      app.cart[id] -= 1;
      if (is('negative-qty')) bug = app.cart[id] < 0;
      else if (app.cart[id] <= 0) delete app.cart[id];
      if (is('total-stale') || half('total-stale')) bug = cartTotal(app) !== app.shown;
      else update();
    } else if (action === 'remove' && id && id in app.cart) {
      delete app.cart[id];
      if (is('total-stale')) bug = cartTotal(app) !== app.shown;
      else update();
    } else if (action === 'code') {
      if (is('double-discount')) {
        app.codeUses += 1; app.discount = Math.min(0.9, 0.1 * app.codeUses);
        bug = app.codeUses > 1;
        message = `SWEET10 applied: ${Math.round(app.discount * 100)}% off.`;
      } else if (app.codeUses) message = 'This code was already used.';
      else { app.codeUses = 1; app.discount = 0.1; message = 'SWEET10 applied: 10% off.'; }
      update();
    } else if (action === 'sort') {
      const order = [...products];
      if (is('sort-text')) order.sort((a, b) => String(a.price).localeCompare(String(b.price)));
      else if (half('sort-text')) order.sort((a, b) => b.price - a.price);
      else order.sort((a, b) => a.price - b.price);
      app.order = order.map((p) => p.id);
      bug = is('sort-text') || half('sort-text');
    }
  }

  if (app.kind === 'notes') {
    if (action === 'search') {
      const query = String(value ?? '').trim().slice(0, TITLE_MAX);
      app.query = query;
      if (!query) app.results = null;
      else {
        const shown = (note) => sampleNotes.includes(note) ? text(note) : note;
        const match = (note) => is('case-search') ? shown(note).includes(query) : half('case-search') ? shown(note).toLowerCase().includes(query) : shown(note).toLowerCase().includes(query.toLowerCase());
        app.results = app.notes.filter(match);
        // A note that plainly contains the words was missed.
        bug = app.results.length < app.notes.filter((note) => shown(note).toLowerCase().includes(query.toLowerCase())).length;
      }
    } else if (action === 'save') {
      const note = String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, TITLE_MAX);
      if (saveHidden(app, level, mode)) return {bug: false, message: ''};
      if (!note) message = 'Write something first.';
      else { app.notes.push(note); message = 'Note saved.'; }
    } else if (action === 'phone' || action === 'dark') {
      app[action] = !app[action];
      bug = (is('phone-layout') && app.phone) || (half('phone-layout') && app.phone && app.dark);
    }
  }

  if (app.kind === 'weather') {
    if (action === 'refresh' && !app.stuck) {
      if (app.wifi) app.status = 'ok';
      else if (is('spinner-forever')) { app.status = 'loading'; app.stuck = true; bug = true; }
      else { app.status = 'error'; app.stuck = half('spinner-forever'); }
    } else if (action === 'wifi') {
      app.wifi = !app.wifi;
      bug = half('spinner-forever') && app.wifi && app.stuck;
    } else if (action === 'unit') app.celsius = !app.celsius;
    else if (action === 'source') {
      app.source = !app.source;
      bug = app.source && (is('leaked-key') || half('leaked-key'));
    }
  }

  app.message = message;
  return {bug, message};
}

// In phone view the bugged layout pushes Save off the screen; the partial fix hides it in dark mode.
const saveOffscreen = (app, level, mode) => mode === 'bug' && level.id === 'phone-layout' && app.phone;
const saveGhost = (app, level, mode) => mode === 'partial' && level.id === 'phone-layout' && app.phone && app.dark;
const saveHidden = (app, level, mode) => saveOffscreen(app, level, mode) || saveGhost(app, level, mode);

function sourceCode(level, mode) {
  if (level.id === 'leaked-key' && mode === 'bug') return 'const API_KEY = "sk-demo-NOT-REAL-7Hq2";\nfetch("https://weather.example/v1?city=Sofia&key=" + API_KEY);';
  if (level.id === 'leaked-key' && mode === 'partial') return 'const k = "sk-demo-NOT-REAL-7Hq2"; // renamed\nfetch("https://weather.example/v1?city=Sofia&key=" + k);';
  return '// The key stays on the server.\nfetch("/api/weather?city=Sofia");';
}

const pressed = (on) => `aria-pressed="${on ? 'true' : 'false'}"`;

function tasksBody(app, id) {
  const items = app.tasks.map((task) => {
    const name = task.title ? (task.typed ? `<span data-keep-text>${esc(task.title)}</span>` : esc(task.title)) : '<span class="bh-blank">(no name)</span>';
    return `<li class="${task.done ? 'is-done' : ''}"><label><input type="checkbox" data-act="toggle" data-value="${task.id}" ${task.done ? 'checked' : ''}><span class="bh-task-title">${name}</span></label><button type="button" class="bh-x" data-act="delete" data-value="${task.id}" aria-label="Delete ${esc(task.title || '(no name)')}">×</button></li>`;
  }).join('');
  return `<form class="bh-row" data-act-form="add"><label class="sr-only" for="${id}-task">New task</label><input id="${id}-task" name="value" maxlength="${TITLE_MAX}" autocomplete="off" placeholder="Add a task…"><button type="submit">Add</button></form>
    ${items ? `<ul class="bh-list">${items}</ul>` : '<p class="bh-empty">No tasks yet.</p>'}
    <button type="button" class="bh-secondary" data-act="reopen">Reopen app</button>`;
}

function shopBody(app) {
  const list = app.order.map((pid) => { const p = product(pid); return `<li><span>${esc(p.name)}</span><b>${money(p.price)}</b><button type="button" data-act="add" data-value="${p.id}" aria-label="Add ${esc(p.name)}">+ Add</button></li>`; }).join('');
  const cart = Object.entries(app.cart).map(([pid, qty]) => { const p = product(pid); return `<li><span>${esc(p.name)}</span><span class="bh-qty"><button type="button" data-act="dec" data-value="${pid}" aria-label="One less ${esc(p.name)}">−</button><b>${qty < 0 ? `−${Math.abs(qty)}` : qty}</b><button type="button" data-act="inc" data-value="${pid}" aria-label="One more ${esc(p.name)}">+</button></span><button type="button" class="bh-x" data-act="remove" data-value="${pid}" aria-label="Remove ${esc(p.name)}">×</button></li>`; }).join('');
  return `<div class="bh-shop-head"><span>Cakes</span><button type="button" class="bh-secondary" data-act="sort">Lowest price first</button></div>
    <ul class="bh-products">${list}</ul>
    <p class="bh-label">Your cart</p>
    ${cart ? `<ul class="bh-cart">${cart}</ul>` : '<p class="bh-empty">Your cart is empty.</p>'}
    <div class="bh-shop-foot"><button type="button" class="bh-secondary" data-act="code">Apply code SWEET10</button><p class="bh-total">Total <b>${money(app.shown)}</b></p></div>`;
}

function notesBody(app, level, mode, id) {
  const shown = app.results ?? app.notes;
  const off = saveOffscreen(app, level, mode), ghost = saveGhost(app, level, mode), hidden = off || ghost;
  const note = (n) => sampleNotes.includes(n) ? esc(n) : `<span data-keep-text>${esc(n)}</span>`;
  return `<div class="bh-toolbar"><button type="button" data-act="phone" ${pressed(app.phone)}>📱 Phone view</button><button type="button" data-act="dark" ${pressed(app.dark)}>🌙 Dark mode</button></div>
    <div class="bh-screen">
      <form class="bh-row" data-act-form="search"><label class="sr-only" for="${id}-search">Search notes</label><input id="${id}-search" name="value" maxlength="${TITLE_MAX}" autocomplete="off" placeholder="Search notes…" value="${esc(app.query)}" data-keep-text><button type="submit">Search</button></form>
      ${shown.length ? `<ul class="bh-notes">${shown.map((n) => `<li>${note(n)}</li>`).join('')}</ul>` : '<p class="bh-empty">No notes found.</p>'}
      <form class="bh-editor" data-act-form="save"><label for="${id}-note">New note</label><div class="bh-editor-row${off ? ' is-broken' : ''}"><input id="${id}-note" name="value" maxlength="${TITLE_MAX}" autocomplete="off" placeholder="Write a note…"><button type="submit" class="bh-save${off ? ' is-off' : ''}${ghost ? ' is-ghost' : ''}" ${hidden ? 'disabled tabindex="-1" aria-hidden="true"' : ''}>Save</button></div></form>
    </div>`;
}

function weatherBody(app, level, mode) {
  const temp = app.celsius ? '18°C' : '64°F';
  const status = app.status === 'loading' ? '<span class="bh-spinner" aria-hidden="true"></span>Loading…'
    : app.status === 'error' ? 'Can’t reach the weather service. Check your connection and try again.' : 'Sunny · updated just now';
  return `<div class="bh-toolbar"><button type="button" data-act="wifi">${app.wifi ? '📶 Wi-Fi: on' : '🚫 Wi-Fi: off'}</button><button type="button" data-act="unit">°F / °C</button><button type="button" data-act="source" ${pressed(app.source)}>View page source</button></div>
    <div class="bh-weather"><p class="bh-city">Sofia</p><p class="bh-temp">${app.status === 'ok' ? temp : '—'}</p><p class="bh-status is-${app.status}">${status}</p><button type="button" data-act="refresh" ${app.stuck ? 'disabled' : ''}>Refresh</button></div>
    ${app.source ? `<pre class="bh-source" data-no-translate><code>${esc(sourceCode(level, mode))}</code></pre>` : ''}`;
}

export function appMarkup(app, level, mode, {id = 'bh-app'} = {}) {
  const body = app.kind === 'tasks' ? tasksBody(app, id) : app.kind === 'shop' ? shopBody(app) : app.kind === 'notes' ? notesBody(app, level, mode, id) : weatherBody(app, level, mode);
  const classes = ['bh-app', `bh-app-${app.kind}`, app.phone ? 'is-phone' : '', app.dark ? 'is-dark' : ''].filter(Boolean).join(' ');
  return `<div class="${classes}" id="${id}"><div class="bh-app-bar"><span class="bh-dots" aria-hidden="true"><i></i><i></i><i></i></span><b>${appTitles[app.kind]}</b></div><div class="bh-app-body">${body}</div><p class="bh-app-message">${esc(app.message)}</p></div>`;
}
