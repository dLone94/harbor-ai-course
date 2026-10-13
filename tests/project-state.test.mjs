import test from 'node:test';
import assert from 'node:assert/strict';
import {missions, projectReview} from '../project-data.js';
import {sanitizedLabState} from '../project-lab.js';
import {PROJECT_KEY, freshProject, loadProject, saveProject, projectCompleted} from '../project-state.js';

const lessonKey = 'harbor-course-v1';
const completedLabs = {
  idea: {choice: 'specific'},
  screen: {label: 'clear', appearance: 'clear'},
  save: {title: 'Plan my week', mode: 'success', status: 'success', savedTitle: 'Plan my week', successSeen: true, failureSeen: true},
  debug: {testedBroken: true, inspected: true, fixed: true, retested: true},
  publish: {reviewed: true, versioned: true, previewed: true, verified: true}
};

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  const reads = [], writes = [];
  return {
    values, reads, writes,
    getItem(key) { reads.push(key); return values.get(key) ?? null; },
    setItem(key, value) { writes.push(key); values.set(key, value); }
  };
}

function restore(raw) {
  return loadProject(memoryStorage({[PROJECT_KEY]: JSON.stringify(raw)}));
}

function completedProject() {
  const state = freshProject();
  state.started = true;
  state.lastMission = 'publish';
  for (const mission of missions) {
    Object.assign(state.missions[mission.id], {
      phase: 'check', watchStep: 2, watched: true,
      lab: completedLabs[mission.id], answer: mission.question.answer,
      checked: true, completed: true
    });
  }
  return state;
}

test('A fresh project has five independent missions and no earned progress', () => {
  const state = freshProject();
  assert.equal(PROJECT_KEY, 'harbor-build-v1');
  assert.notEqual(PROJECT_KEY, lessonKey);
  assert.deepEqual(Object.keys(state.missions), ['idea', 'screen', 'save', 'debug', 'publish']);
  assert.equal(state.version, 1);
  assert.equal(state.started, false);
  assert.equal(state.lastMission, 'idea');
  assert.deepEqual(state.review, {answers: {}, submitted: false});
  assert.equal(projectCompleted(state), 0);
  for (const mission of missions) {
    assert.deepEqual(state.missions[mission.id], {
      phase: 'goal', watchStep: 0, watched: false,
      lab: sanitizedLabState(mission.id, {}), labDone: false,
      answer: null, checked: false, completed: false
    });
  }
  state.missions.idea.phase = 'watch';
  state.missions.idea.lab.choice = 'specific';
  assert.equal(state.missions.screen.phase, 'goal');
  assert.deepEqual(freshProject().missions.idea.lab, sanitizedLabState('idea', {}));
});

test('Unavailable, corrupt, absent, and unsupported storage loads fresh progress', () => {
  for (const value of [null, undefined, '{', 'null', 'false', '[]', '4', '{}', '{"version":2}', '{"version":"1"}']) {
    const storage = value === undefined ? undefined : {getItem: () => value};
    assert.deepEqual(loadProject(storage), freshProject());
  }
  assert.deepEqual(loadProject({getItem() { throw new Error('blocked'); }}), freshProject());
});

test('Restoration accepts known fields and rejects invalid choices and truthy flags', () => {
  const raw = freshProject();
  raw.started = 'true';
  raw.lastMission = '__proto__';
  raw.missions.idea = {
    phase: 'unknown', watchStep: 99, watched: 1, lab: {choice: 'specific', complete: true, extra: 'ignore'},
    labDone: 'true', answer: '0', checked: 'true', completed: 1, unknown: 'ignore'
  };
  raw.missions.screen = [];
  raw.missions.unlisted = {completed: true};
  const state = restore(raw);
  assert.equal(state.started, false);
  assert.equal(state.lastMission, 'idea');
  assert.equal(state.missions.idea.phase, 'goal');
  assert.equal(state.missions.idea.watchStep, 0);
  assert.equal(state.missions.idea.watched, false);
  assert.equal(state.missions.idea.answer, null);
  assert.equal(state.missions.idea.checked, false);
  assert.equal(state.missions.idea.completed, false);
  assert.equal(state.missions.idea.labDone, true, 'valid lab evidence can earn the lab flag');
  assert(!Object.hasOwn(state.missions.idea.lab, 'extra'));
  assert(!Object.hasOwn(state.missions.idea, 'unknown'));
  assert.deepEqual(state.missions.screen, freshProject().missions.screen);
  assert.deepEqual(Object.keys(state.missions), missions.map(mission => mission.id));
});

test('Mission choices and watch steps require integers within their authored bounds', () => {
  for (const invalid of [-1, 3, 0.5, '1', true, null]) {
    const raw = freshProject();
    Object.assign(raw.missions.idea, {watchStep: invalid, answer: invalid, checked: true});
    const state = restore(raw);
    assert.equal(state.missions.idea.watchStep, 0);
    assert.equal(state.missions.idea.answer, null);
    assert.equal(state.missions.idea.checked, false);
  }
  for (const value of [0, 1, 2]) {
    const raw = freshProject();
    Object.assign(raw.missions.idea, {phase: 'watch', watchStep: value, answer: value, checked: true});
    const state = restore(raw);
    assert.equal(state.missions.idea.watchStep, value);
    assert.equal(state.missions.idea.answer, value);
    assert.equal(state.missions.idea.checked, true);
  }
});

test('Mission completion requires the stored completion claim and every supporting fact', () => {
  const complete = restore(completedProject());
  assert.equal(projectCompleted(complete), 5);
  assert(missions.every(mission => complete.missions[mission.id].labDone));
  for (const missing of ['watched', 'labDone', 'checked', 'answer', 'completed']) {
    const state = completedProject();
    const first = state.missions.idea;
    if (missing === 'answer') first.answer = (missions[0].question.answer + 1) % 3;
    else first[missing] = false;
    if (missing === 'labDone') first.lab = sanitizedLabState('idea', {});
    const loaded = restore(state);
    assert.equal(loaded.missions.idea.completed, false, `missing ${missing} invalidates completion`);
    assert.equal(projectCompleted(loaded), 4);
  }
});

test('A forged raw lab.complete cannot earn completion without validated evidence', () => {
  for (const mission of missions) {
    const state = completedProject();
    state.missions[mission.id].lab = {complete: true};
    state.missions[mission.id].labDone = false;
    const loaded = restore(state);
    assert.equal(loaded.missions[mission.id].labDone, false, mission.id);
    assert.equal(loaded.missions[mission.id].completed, false, mission.id);
    assert.equal(projectCompleted(state), 4, mission.id);
  }
});

test('Earned lab progress survives experiment reset, while a mission reset clears completion', () => {
  const storage = memoryStorage();
  const state = restore(completedProject());
  state.missions.save.lab = sanitizedLabState('save', {});
  assert.equal(saveProject(storage, state), true);
  const resumed = loadProject(storage);
  assert.equal(resumed.missions.save.lab.complete, false);
  assert.equal(resumed.missions.save.labDone, true);
  assert.equal(resumed.missions.save.completed, true);
  assert.equal(projectCompleted(resumed), 5);
  resumed.missions.save = freshProject().missions.save;
  assert.equal(saveProject(storage, resumed), true);
  const reset = loadProject(storage);
  assert.equal(reset.missions.save.labDone, false);
  assert.equal(reset.missions.save.completed, false);
  assert.equal(projectCompleted(reset), 4);
});

test('Review answers are range-checked and submission requires all five completed missions', () => {
  const state = completedProject();
  state.review = {answers: {0: 0, 1: 1, 2: 2, 3: 0, 4: 1, 5: 2, '01': 1, '-1': 0}, submitted: true};
  const loaded = restore(state);
  assert.deepEqual(loaded.review.answers, {0: 0, 1: 1, 2: 2, 3: 0, 4: 1});
  assert.equal(loaded.review.submitted, true, 'submission does not require a perfect review score');
  state.missions.publish.completed = false;
  const gated = restore(state);
  assert.equal(gated.review.submitted, false);
  assert.equal(Object.keys(gated.review.answers).length, 5);
  state.missions.publish.completed = true;
  for (const value of [-1, 3, 0.5, '1', false, null]) {
    state.review.answers[2] = value;
    const invalid = restore(state);
    assert.equal(Object.keys(invalid.review.answers).length, 4);
    assert.equal(invalid.review.submitted, false);
  }
  assert.equal(projectReview.length, 5);
});

test('Partially completed work and a checked wrong answer restore for continuing the mission', () => {
  const raw = freshProject();
  raw.started = true;
  raw.lastMission = 'debug';
  Object.assign(raw.missions.debug, {
    phase: 'check', watchStep: 1, watched: true,
    lab: {testedBroken: true, inspected: true, fixed: false, retested: false},
    answer: (missions.find(mission => mission.id === 'debug').question.answer + 1) % 3,
    checked: true, completed: false
  });
  const storage = memoryStorage();
  assert.equal(saveProject(storage, raw), true);
  const loaded = loadProject(storage);
  assert.equal(loaded.started, true);
  assert.equal(loaded.lastMission, 'debug');
  assert.equal(loaded.missions.debug.phase, 'check');
  assert.equal(loaded.missions.debug.watchStep, 1);
  assert.equal(loaded.missions.debug.checked, true);
  assert.equal(loaded.missions.debug.answer, raw.missions.debug.answer);
  assert.equal(loaded.missions.debug.lab.inspected, true);
  assert.equal(loaded.missions.debug.completed, false);
});

test('Project storage round-trips without mutation and never accesses the lesson key', () => {
  const lessonValue = '{"version":1,"completed":["llm"],"answers":{"llm":{"0":{"choice":0,"checked":true}}}}';
  const storage = memoryStorage({[lessonKey]: lessonValue});
  assert.deepEqual(loadProject(storage), freshProject());
  const state = freshProject();
  const before = structuredClone(state);
  assert.equal(saveProject(storage, state), true);
  assert.deepEqual(loadProject(storage), state);
  assert.deepEqual(state, before);
  assert.equal(storage.values.get(lessonKey), lessonValue);
  assert(storage.reads.every(key => key === PROJECT_KEY));
  assert(storage.writes.every(key => key === PROJECT_KEY));
});

test('Storage write failures return false without requiring browser storage', () => {
  for (const storage of [undefined, null, {}, {setItem() { throw new Error('quota or access'); }}]) {
    assert.equal(saveProject(storage, freshProject()), false);
  }
  assert.equal(projectCompleted(null), 0);
  assert.equal(projectCompleted({version: 2, missions: completedProject().missions}), 0);
});
