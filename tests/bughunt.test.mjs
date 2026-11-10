import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from '../course.js';
import {levels, worlds, levelForLesson} from '../bughunt-data.js';
import {startApp, act, appMarkup, money} from '../bughunt-apps.js';
import {HUNT_KEY, freshHunt, loadHunt, saveHunt, levelOpen, totalStars, nextLevel, maxStars} from '../bughunt-state.js';

// Play moves in one mode; return the index of the first move that showed a bug, or -1.
function play(level, mode, moves) {
  const app = startApp(level);
  let first = -1;
  moves.forEach(([action, value], i) => { if (act(app, level, mode, action, value).bug && first < 0) first = i; });
  return {app, first};
}

test('Twelve levels in three worlds, each with a clear report, two weak ones and real lesson links', () => {
  assert.equal(levels.length, 12);
  assert.equal(new Set(levels.map((level) => level.id)).size, 12);
  const lessonIds = new Set(lessons.map((lesson) => lesson.id));
  const goodAt = [0, 0, 0];
  for (const level of levels) {
    assert(worlds.some((world) => world.id === level.world), level.id);
    for (const field of ['title', 'hint', 'found', 'fix', 'lesson']) assert(level[field]?.length > 5, `${level.id} needs ${field}`);
    assert(level.complaint.who && level.complaint.text, level.id);
    assert.equal(level.reports.length, 3, level.id);
    assert.equal(level.reports.filter((report) => report.good).length, 1, `${level.id} has one clear report`);
    assert(level.reports.every((report) => report.good || report.reply?.length > 20), `${level.id}: weak reports explain why`);
    goodAt[level.reports.findIndex((report) => report.good)]++;
    assert(level.terms.length && level.terms.every((id) => lessonIds.has(id)), `${level.id} links real lessons`);
    if (level.partial) for (const field of ['claim', 'reveal', 'refix']) assert(level.partial[field]?.length > 10, `${level.id} partial ${field}`);
  }
  assert.deepEqual(goodAt, [4, 4, 4], 'The clear report is spread across positions');
  assert.equal(levels.filter((level) => level.partial).length, 8, 'Several AI fixes need a second look');
  for (const world of worlds) assert.equal(levels.filter((level) => level.world === world.id).length, 4);
});

test('Every bug can be found within par, and only on the last move of the solution', () => {
  for (const level of levels) {
    assert(level.solve.length <= level.par, `${level.id} solution fits par`);
    assert.equal(play(level, 'bug', level.solve).first, level.solve.length - 1, `${level.id} shows its bug`);
  }
});

test('The real fix removes the bug, and a partial fix still fails its own case', () => {
  for (const level of levels) {
    assert.equal(play(level, 'fixed', level.solve).first, -1, `${level.id}: fixed app has no bug`);
    if (!level.partial) continue;
    assert(level.partialSolve, `${level.id} shows how the partial fix fails`);
    assert.equal(play(level, 'partial', level.partialSolve).first, level.partialSolve.length - 1, `${level.id}: partial fix fails`);
    assert.equal(play(level, 'fixed', level.partialSolve).first, -1, `${level.id}: real fix passes the same test`);
  }
});

test('The apps behave like real ones when fixed', () => {
  const byId = (id) => levels.find((level) => level.id === id);
  let r = play(byId('double-add'), 'fixed', [['add', '  Buy   milk '], ['add', ''], ['add', '   ']]);
  assert.deepEqual(r.app.tasks.map((task) => task.title), ['Buy milk']);
  r = play(byId('lost-reopen'), 'fixed', [['add', 'A'], ['toggle', 1], ['reopen']]);
  assert.deepEqual(r.app.tasks.map((task) => [task.title, task.done]), [['A', true]]);
  r = play(byId('total-stale'), 'fixed', [['dec', 'brownie'], ['remove', 'lemon'], ['code'], ['code']]);
  assert.equal(r.app.shown, 2.7);
  assert.equal(money(r.app.shown), '$2.70');
  assert.equal(money(-2), '−$2.00');
  r = play(byId('sort-text'), 'fixed', [['sort']]);
  assert.deepEqual(r.app.order, ['cookie', 'brownie', 'lemon', 'cheesecake']);
  r = play(byId('case-search'), 'fixed', [['search', 'MILK']]);
  assert.deepEqual(r.app.results, ['Buy Milk']);
  r = play(byId('spinner-forever'), 'fixed', [['wifi'], ['refresh'], ['wifi'], ['refresh']]);
  assert.equal(r.app.status, 'ok');
  // Search compares with the text people see, so it works in any interface language.
  const app = startApp(byId('case-search'));
  act(app, byId('case-search'), 'fixed', 'search', 'мляко', {text: (note) => note === 'Buy Milk' ? 'Купи Мляко' : note});
  assert.deepEqual(app.results, ['Buy Milk']);
});

test('Level stories match what the apps do', () => {
  const byId = (id) => levels.find((level) => level.id === id);
  // Version 1 of the cart leaves the total stale for × and for −; the partial fix repairs only ×.
  assert.equal(play(byId('total-stale'), 'bug', [['dec', 'brownie']]).first, 0);
  assert.equal(play(byId('total-stale'), 'partial', [['remove', 'lemon']]).first, -1);
  // The paid hint for the search level names a search that really shows the bug.
  assert.match(byId('case-search').hint, /“milk”/);
  assert.equal(play(byId('case-search'), 'bug', [['search', 'milk']]).first, 0);
  assert.equal(play(byId('case-search'), 'bug', [['search', 'rent']]).first, -1, 'a word already in small letters is found');
  // Notes the player typed are shown as typed, so search must not translate them.
  const level = byId('case-search'), app = startApp(level), text = (note) => ({Save: 'Запази', 'Buy Milk': 'Купи Мляко'}[note] || note);
  act(app, level, 'fixed', 'save', 'Save', {text});
  assert.equal(act(app, level, 'fixed', 'search', 'save', {text}).bug, false);
  assert.deepEqual(app.results, ['Save']);
});

test('App markup escapes typed text and keeps it untranslated', () => {
  const level = levels[0], app = startApp(level);
  act(app, level, 'fixed', 'add', '<img src=x onerror=alert(1)>');
  const html = appMarkup(app, level, 'fixed');
  assert(!html.includes('<img'));
  assert.match(html, /data-keep-text>&lt;img/);
  const phone = levels.find((item) => item.id === 'phone-layout'), notes = startApp(phone);
  act(notes, phone, 'bug', 'phone');
  assert.match(appMarkup(notes, phone, 'bug'), /bh-save is-off" disabled/);
  assert.match(appMarkup(notes, phone, 'fixed'), /class="bh-save"\s*>Save/);
});

test('Lessons link to the first level that uses them', () => {
  assert.equal(levelForLesson('prompt')?.id, 'double-add');
  assert.equal(levelForLesson('database')?.id, 'lost-reopen');
  assert.equal(levelForLesson('api-keys')?.id, 'leaked-key');
  assert.equal(levelForLesson('pytorch'), undefined);
  assert.equal(levelForLesson(undefined), undefined);
});

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {values, getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value)};
}

test('Progress keeps best stars, unlocks levels in order and survives bad storage', () => {
  for (const raw of [null, '{', '[]', JSON.stringify({version: 9}), JSON.stringify('x')]) {
    assert.deepEqual(loadHunt(memoryStorage(raw === null ? {} : {[HUNT_KEY]: raw})), freshHunt());
  }
  assert.deepEqual(loadHunt({getItem() { throw new Error('blocked'); }}), freshHunt());
  const state = freshHunt();
  assert(levelOpen(state, levels[0]) && !levelOpen(state, levels[1]));
  state.stars[levels[0].id] = 3; state.stars[levels[1].id] = 2;
  state.stars[levels[3].id] = 3; // skipped level 3: not earned in order
  state.stars.unknown = 3;
  const storage = memoryStorage();
  assert.equal(saveHunt(storage, state), true);
  const loaded = loadHunt(storage);
  assert.equal(totalStars(loaded), 5);
  assert.equal(loaded.stars[levels[3].id], 0);
  assert(!('unknown' in loaded.stars));
  assert.equal(nextLevel(loaded).id, levels[2].id);
  for (const bad of [4, -1, 1.5, '3']) {
    const raw = freshHunt(); raw.stars[levels[0].id] = bad;
    assert.equal(loadHunt(memoryStorage({[HUNT_KEY]: JSON.stringify(raw)})).stars[levels[0].id], 0);
  }
  assert.equal(maxStars, 36);
  assert.equal(saveHunt({setItem() { throw new Error('full'); }}, state), false);
});
