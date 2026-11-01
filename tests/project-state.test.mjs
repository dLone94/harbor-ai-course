import test from 'node:test';
import assert from 'node:assert/strict';
import {missions, projectReview} from '../project-data.js';
import {studioSteps} from '../studio-data.js';
import {PROJECT_KEY, freshProject, loadProject, saveProject, projectCompleted, stepComplete, appLimits} from '../project-state.js';

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  const reads = [], writes = [];
  return {
    values, reads, writes,
    getItem(key) { reads.push(key); return values.get(key) ?? null; },
    setItem(key, value) { writes.push(key); values.set(key, value); }
  };
}
const restore = (raw) => loadProject(memoryStorage({[PROJECT_KEY]: JSON.stringify(raw)}));
const goodRequest = (id) => studioSteps[id].requests.findIndex((request) => request.good);
const finishedStep = (mission) => ({
  tries: [0, goodRequest(mission.id)], asked: true,
  checks: Object.fromEntries(studioSteps[mission.id].checks.map((check) => [check.id, true])),
  answer: mission.question.answer, checked: true, completed: true
});
function completedProject() {
  const state = freshProject();
  state.started = true;
  state.lastMission = 'publish';
  for (const mission of missions) state.missions[mission.id] = finishedStep(mission);
  return state;
}

test('A fresh project has five steps, an empty app and no earned progress', () => {
  const state = freshProject();
  assert.equal(state.version, 2);
  assert.deepEqual(Object.keys(state.missions), missions.map((mission) => mission.id));
  assert.deepEqual(state.app, {name: '', color: 'amber', tasks: [], nextId: 1, bugArrived: false});
  for (const mission of missions) assert.deepEqual(state.missions[mission.id], {tries: [], asked: false, checks: {}, answer: null, checked: false, completed: false});
  assert.equal(projectCompleted(state), 0);
});

test('Every studio step offers vague requests and exactly one clear one, with checks to prove', () => {
  for (const mission of missions) {
    const step = studioSteps[mission.id];
    assert(step, `${mission.id} has a studio step`);
    assert.equal(step.requests.filter((request) => request.good).length, 1, mission.id);
    assert(step.requests.some((request) => !request.good), `${mission.id} needs a vague request to compare`);
    assert(step.requests.every((request) => request.text && request.reply), mission.id);
    assert(step.work.length >= 2 && step.claim && step.intro, mission.id);
    assert(step.checks.length >= 2, mission.id);
    if (step.gate) assert(step.checks.some((check) => check.id === step.gate), `${mission.id} gate is one of its checks`);
  }
});

test('Unavailable, corrupt, absent and unsupported storage loads a fresh project', () => {
  for (const value of [null, '{', '[]', JSON.stringify({version: 9}), JSON.stringify('text')]) {
    assert.deepEqual(loadProject(memoryStorage(value === null ? {} : {[PROJECT_KEY]: value})), freshProject());
  }
  assert.deepEqual(loadProject({getItem() { throw new Error('blocked'); }}), freshProject());
});

test('A step completes only with the clear request, every check and a correct answer', () => {
  const state = completedProject();
  assert.equal(projectCompleted(restore(state)), 5);
  for (const mission of missions) {
    for (const forge of [
      (r) => { r.tries = [0]; },
      (r) => { r.asked = false; },
      (r) => { delete r.checks[studioSteps[mission.id].checks[0].id]; },
      (r) => { r.answer = (mission.question.answer + 1) % 3; },
      (r) => { r.checked = false; }
    ]) {
      const raw = completedProject();
      forge(raw.missions[mission.id]);
      const restored = restore(raw);
      assert.equal(restored.missions[mission.id].completed, false, `${mission.id} cannot be completed with missing evidence`);
      assert.equal(stepComplete(mission, restored.missions[mission.id]), false);
    }
  }
});

test('Unknown requests, checks and choices are dropped when restoring', () => {
  const raw = freshProject();
  raw.missions.idea = {tries: [0, 99, -1, 'x', 2], asked: true, checks: {plan: true, name: 'yes', made: true}, answer: 7, checked: true, completed: true};
  const record = restore(raw).missions.idea;
  assert.deepEqual(record.tries, [0, 2]);
  assert.equal(record.asked, true);
  assert.deepEqual(record.checks, {plan: true});
  assert.equal(record.answer, null);
  assert.equal(record.checked, false);
  assert.equal(record.completed, false);
});

test('The app keeps safe, bounded data: names, colors, task titles and ids', () => {
  const raw = freshProject();
  raw.app = {name: 'x'.repeat(200), color: 'neon', bugArrived: 'yes', nextId: 2,
    tasks: [{id: 3, title: '  Book\u0000dentist  ', done: true}, {id: 3, title: 'duplicate id'}, {id: -1, title: 'bad id'}, {id: 4, title: ''}, 'junk',
      ...Array.from({length: 80}, (_, i) => ({id: 100 + i, title: `Task ${i}`}))]};
  const app = restore(raw).app;
  assert.equal(app.name.length, appLimits.name);
  assert.equal(app.color, 'amber');
  assert.equal(app.bugArrived, false);
  assert.deepEqual(app.tasks[0], {id: 3, title: 'Book dentist', done: true});
  assert.equal(app.tasks[1].title, 'Untitled task');
  assert(app.tasks.length <= appLimits.tasks);
  assert(app.nextId > Math.max(...app.tasks.map((task) => task.id)), 'New tasks never reuse an id');
});

test('A version 1 project keeps its earned missions as finished steps', () => {
  const v1 = {version: 1, started: true, lastMission: 'save', missions: {}, review: {answers: {0: 1}, submitted: false}};
  for (const mission of missions) v1.missions[mission.id] = {watched: true, labDone: true, checked: true, answer: mission.question.answer, completed: mission.id !== 'debug'};
  const state = restore(v1);
  assert.equal(state.version, 2);
  assert.equal(state.lastMission, 'save');
  assert.equal(projectCompleted(state), 4);
  assert.equal(state.missions.debug.completed, false);
  assert.equal(state.missions.idea.asked, true);
  assert.deepEqual(state.review.answers, {0: 1});
});

test('Review answers are range-checked and submission requires all five steps', () => {
  const raw = completedProject();
  raw.review = {answers: Object.fromEntries(projectReview.map((question, index) => [index, question.answer])), submitted: true};
  assert.equal(restore(raw).review.submitted, true);
  raw.missions.publish.checked = false;
  assert.equal(restore(raw).review.submitted, false, 'An unfinished step cannot keep a submitted review');
  raw.review.answers = {0: 5, 1: 1, x: 1, 9: 0};
  assert.deepEqual(restore(raw).review.answers, {1: 1});
});

test('Project storage round-trips, normalizes on save and never touches the lesson key', () => {
  const storage = memoryStorage();
  const state = completedProject();
  state.app = {name: 'My list', color: 'teal', tasks: [{id: 1, title: 'Call mom', done: false}], nextId: 2, bugArrived: true};
  assert.equal(saveProject(storage, state), true);
  assert.deepEqual(loadProject(storage), state);
  assert.deepEqual(storage.writes, [PROJECT_KEY]);
  assert(!storage.reads.includes('harbor-course-v1'));
  assert.equal(saveProject({setItem() { throw new Error('full'); }}, state), false);
});
