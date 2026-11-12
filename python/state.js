import {lessons, totalSteps} from './lessons.js';

// Progress in the Python course: which steps are done, where the learner stopped in each lesson,
// and the code they wrote for each exercise. Nothing is locked, so any step can be done in any order.
export const PYTHON_KEY = 'harbor-python-v1';
const VERSION = 1, MAX_CODE = 4000;
const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
export const codeKey = (lesson, index) => `${lesson.id}:${index}`;

export function freshPython() {
  return {version: VERSION, started: false, last: lessons[0].id, pieces: true, at: {}, done: Object.fromEntries(lessons.map((lesson) => [lesson.id, []])), code: {}};
}

function normalize(raw) {
  const result = freshPython();
  if (!isRecord(raw) || raw.version !== VERSION) return result;
  result.started = raw.started === true;
  // The piece-by-piece box is shown unless the learner hid it.
  result.pieces = raw.pieces !== false;
  if (lessons.some((lesson) => lesson.id === raw.last)) result.last = raw.last;
  for (const lesson of lessons) {
    const count = lesson.steps.length, done = isRecord(raw.done) && Array.isArray(raw.done[lesson.id]) ? raw.done[lesson.id] : [];
    result.done[lesson.id] = [...new Set(done.filter((i) => Number.isInteger(i) && i >= 0 && i < count))].sort((a, b) => a - b);
    // `at` may be one past the last step: that is the lesson's summary card.
    const at = isRecord(raw.at) ? raw.at[lesson.id] : null;
    if (Number.isInteger(at) && at >= 0 && at <= count) result.at[lesson.id] = at;
    lesson.steps.forEach((step, i) => {
      const code = isRecord(raw.code) ? raw.code[codeKey(lesson, i)] : null;
      if (step.kind === 'write' && typeof code === 'string' && code.length <= MAX_CODE) result.code[codeKey(lesson, i)] = code;
    });
  }
  return result;
}

export const stepsDone = (state, lesson) => state.done[lesson.id].length;
export const lessonDone = (state, lesson) => stepsDone(state, lesson) === lesson.steps.length;
export const allDone = (state) => lessons.reduce((sum, lesson) => sum + stepsDone(state, lesson), 0);
export const lessonsDone = (state) => lessons.filter((lesson) => lessonDone(state, lesson)).length;
// Where to send "Continue": the lesson last opened if it still has steps, else the first unfinished one.
export function nextLesson(state) {
  const last = lessons.find((lesson) => lesson.id === state.last);
  return state.started && last && !lessonDone(state, last) ? last : lessons.find((lesson) => !lessonDone(state, lesson)) || lessons[0];
}
export function markDone(state, lesson, index) {
  if (state.done[lesson.id].includes(index)) return false;
  state.done[lesson.id] = [...state.done[lesson.id], index].sort((a, b) => a - b);
  return true;
}
export {totalSteps};

export function loadPython(storage) {
  try { return normalize(JSON.parse(storage.getItem(PYTHON_KEY))); } catch { return freshPython(); }
}
export function savePython(storage, state) {
  try { storage.setItem(PYTHON_KEY, JSON.stringify(normalize(state))); return true; } catch { return false; }
}
