import {missions, projectReview} from './project-data.js';
import {studioSteps} from './studio-data.js';

export const PROJECT_KEY = 'harbor-build-v1';
// Version 2: the build studio. Each step stores the requests sent to the pretend
// assistant, the checks proven in the app preview, and its quick question.
const VERSION = 2;
const MAX_TASKS = 50, MAX_TITLE = 80, MAX_NAME = 40;
const COLORS = ['amber', 'teal', 'rose', 'violet'];

const missionIds = new Set(missions.map(mission => mission.id));
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const isChoice = value => Number.isInteger(value) && value >= 0 && value < 3;
const text = (value, max) => typeof value === 'string' ? value.replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max) : '';

const freshMission = () => ({tries: [], asked: false, checks: {}, answer: null, checked: false, completed: false});
export const freshApp = () => ({name: '', color: 'amber', tasks: [], nextId: 1, bugArrived: false});

export function freshProject() {
  return {
    version: VERSION,
    started: false,
    lastMission: 'idea',
    missions: Object.fromEntries(missions.map(mission => [mission.id, freshMission()])),
    app: freshApp(),
    review: {answers: {}, submitted: false}
  };
}

// A step is complete when the clear request was sent, every check was proven,
// and the quick question was answered correctly.
export function stepComplete(mission, record) {
  const step = studioSteps[mission.id];
  return record.asked === true && step.checks.every(check => record.checks[check.id] === true) &&
    record.checked === true && record.answer === mission.question.answer;
}

function normalizeApp(raw) {
  const app = freshApp();
  if (!isRecord(raw)) return app;
  app.name = text(raw.name, MAX_NAME);
  app.color = COLORS.includes(raw.color) ? raw.color : app.color;
  app.bugArrived = raw.bugArrived === true;
  if (Array.isArray(raw.tasks)) {
    const ids = new Set();
    for (const task of raw.tasks.slice(0, MAX_TASKS)) {
      if (!isRecord(task) || !Number.isInteger(task.id) || task.id < 1 || ids.has(task.id)) continue;
      ids.add(task.id);
      app.tasks.push({id: task.id, title: text(task.title, MAX_TITLE) || 'Untitled task', done: task.done === true});
    }
  }
  const highest = Math.max(0, ...app.tasks.map(task => task.id));
  app.nextId = Number.isInteger(raw.nextId) && raw.nextId > highest ? raw.nextId : highest + 1;
  return app;
}

function normalizeMission(mission, saved) {
  const record = freshMission(), step = studioSteps[mission.id];
  if (!isRecord(saved)) return record;
  record.tries = Array.isArray(saved.tries) ? saved.tries.filter(i => Number.isInteger(i) && i >= 0 && i < step.requests.length).slice(0, 20) : [];
  // The feature is built only by the clear request, so it must appear in the history.
  record.asked = saved.asked === true && record.tries.some(i => step.requests[i].good);
  if (isRecord(saved.checks)) for (const check of step.checks) if (saved.checks[check.id] === true) record.checks[check.id] = true;
  record.answer = isChoice(saved.answer) ? saved.answer : null;
  record.checked = saved.checked === true && record.answer !== null;
  record.completed = saved.completed === true && stepComplete(mission, record);
  return record;
}

// Version 1 (watch / try / check missions): keep earned completions as finished steps.
function migrateV1(raw) {
  const result = freshProject();
  result.started = raw.started === true;
  result.lastMission = missionIds.has(raw.lastMission) ? raw.lastMission : result.lastMission;
  for (const mission of missions) {
    const old = isRecord(raw.missions) ? raw.missions[mission.id] : null;
    const earned = isRecord(old) && old.completed === true && old.watched === true && old.labDone === true &&
      old.checked === true && old.answer === mission.question.answer;
    if (!earned) continue;
    const step = studioSteps[mission.id];
    result.missions[mission.id] = {tries: [step.requests.findIndex(request => request.good)], asked: true,
      checks: Object.fromEntries(step.checks.map(check => [check.id, true])), answer: mission.question.answer, checked: true, completed: true};
  }
  return result;
}

function normalizeProject(raw) {
  if (!isRecord(raw)) return freshProject();
  const result = raw.version === 1 ? migrateV1(raw) : raw.version === VERSION ? freshProject() : null;
  if (!result) return freshProject();
  if (raw.version === VERSION) {
    result.started = raw.started === true;
    result.lastMission = missionIds.has(raw.lastMission) ? raw.lastMission : result.lastMission;
    for (const mission of missions) result.missions[mission.id] = normalizeMission(mission, raw.missions?.[mission.id]);
    result.app = normalizeApp(raw.app);
  }
  if (isRecord(raw.review)) {
    if (isRecord(raw.review.answers)) for (const [key, value] of Object.entries(raw.review.answers)) {
      const index = Number(key);
      if (String(index) === key && index >= 0 && index < projectReview.length && isChoice(value)) result.review.answers[index] = value;
    }
    result.review.submitted = raw.review.submitted === true && projectCompleted(result) === missions.length &&
      Object.keys(result.review.answers).length === projectReview.length;
  }
  return result;
}

// Counts only completions backed by every supporting fact.
export function projectCompleted(state) {
  return missions.filter(mission => {
    const record = state?.missions?.[mission.id];
    return isRecord(record) && record.completed === true && isRecord(record.checks) && Array.isArray(record.tries) && stepComplete(mission, record);
  }).length;
}

export function loadProject(storage) {
  try { return normalizeProject(JSON.parse(storage.getItem(PROJECT_KEY))); } catch { return freshProject(); }
}

export function saveProject(storage, state) {
  try { storage.setItem(PROJECT_KEY, JSON.stringify(normalizeProject(state))); return true; } catch { return false; }
}

export const appColors = COLORS;
export const appLimits = {tasks: MAX_TASKS, title: MAX_TITLE, name: MAX_NAME};
