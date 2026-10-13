import {missions, projectReview} from './project-data.js';
import {sanitizedLabState} from './project-lab.js';

export const PROJECT_KEY = 'harbor-build-v1';

const phases = new Set(['goal', 'watch', 'try', 'check']);
const missionIds = new Set(missions.map(mission => mission.id));
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const isChoice = value => Number.isInteger(value) && value >= 0 && value < 3;

const freshMission = id => ({
  phase: 'goal',
  watchStep: 0,
  watched: false,
  lab: sanitizedLabState(id, {}),
  labDone: false,
  answer: null,
  checked: false,
  completed: false
});

export function freshProject() {
  return {
    version: 1,
    started: false,
    lastMission: 'idea',
    missions: Object.fromEntries(missions.map(mission => [mission.id, freshMission(mission.id)])),
    review: {answers: {}, submitted: false}
  };
}

function completedRecord(mission, record) {
  return record.completed === true && record.watched === true &&
    record.labDone === true && record.checked === true &&
    record.answer === mission.question.answer;
}

function normalizeProject(raw) {
  const result = freshProject();
  if (!isRecord(raw) || raw.version !== 1) return result;

  result.started = raw.started === true;
  result.lastMission = missionIds.has(raw.lastMission) ? raw.lastMission : result.lastMission;

  if (isRecord(raw.missions)) {
    for (const mission of missions) {
      const saved = raw.missions[mission.id];
      if (!isRecord(saved)) continue;
      const record = result.missions[mission.id];
      record.phase = phases.has(saved.phase) ? saved.phase : record.phase;
      record.watchStep = Number.isInteger(saved.watchStep) && saved.watchStep >= 0 && saved.watchStep < mission.steps.length ? saved.watchStep : 0;
      record.watched = saved.watched === true;
      record.lab = sanitizedLabState(mission.id, isRecord(saved.lab) ? saved.lab : {});
      // This earned flag survives an experiment reset. A full mission reset
      // clears it along with the other completion evidence.
      record.labDone = saved.labDone === true || record.lab.complete === true;
      record.answer = isChoice(saved.answer) ? saved.answer : null;
      record.checked = saved.checked === true && record.answer !== null;
      record.completed = completedRecord(mission, {...record, completed: saved.completed === true});
    }
  }

  if (isRecord(raw.review) && isRecord(raw.review.answers)) {
    for (let index = 0; index < projectReview.length; index++) {
      const answer = raw.review.answers[index];
      if (isChoice(answer)) result.review.answers[index] = answer;
    }
    result.review.submitted = raw.review.submitted === true &&
      Object.keys(result.review.answers).length === projectReview.length &&
      missions.every(mission => completedRecord(mission, result.missions[mission.id]));
  }
  return result;
}

export function loadProject(storage) {
  try {
    return normalizeProject(JSON.parse(storage.getItem(PROJECT_KEY)));
  } catch {
    return freshProject();
  }
}

export function saveProject(storage, state) {
  try {
    storage.setItem(PROJECT_KEY, JSON.stringify(normalizeProject(state)));
    return true;
  } catch {
    return false;
  }
}

export function projectCompleted(state) {
  const clean = normalizeProject(state);
  return missions.reduce((count, mission) => count + (completedRecord(mission, clean.missions[mission.id]) ? 1 : 0), 0);
}
