import {levels} from './pytrail-data.js';

// Python Trail progress: best stars per level (0 = not solved yet) and the code the learner last wrote.
// Levels unlock in order, so stars are kept only when every earlier level is solved.
export const TRAIL_KEY = 'harbor-pytrail-v1';
const VERSION = 1, MAX_CODE = 3000;
const levelIds = new Set(levels.map((level) => level.id));
const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

export function freshTrail() {
  return {version: VERSION, started: false, last: levels[0].id, stars: Object.fromEntries(levels.map((level) => [level.id, 0])), code: {}};
}

function normalizeTrail(raw) {
  const result = freshTrail();
  if (!isRecord(raw) || raw.version !== VERSION) return result;
  result.started = raw.started === true;
  result.last = levelIds.has(raw.last) ? raw.last : result.last;
  let open = true;
  for (const level of levels) {
    const stars = isRecord(raw.stars) ? raw.stars[level.id] : 0;
    result.stars[level.id] = open && Number.isInteger(stars) && stars >= 1 && stars <= 3 ? stars : 0;
    open = result.stars[level.id] > 0;
    const code = isRecord(raw.code) ? raw.code[level.id] : null;
    if (typeof code === 'string' && code.length <= MAX_CODE) result.code[level.id] = code;
  }
  return result;
}

export const trailDone = (state, level) => state.stars[level.id] > 0;
export const trailOpen = (state, level) => { const i = levels.indexOf(level); return i === 0 || trailDone(state, levels[i - 1]); };
export const trailStars = (state) => levels.reduce((sum, level) => sum + state.stars[level.id], 0);
export const trailLevelsDone = (state) => levels.filter((level) => trailDone(state, level)).length;
export const trailMaxStars = levels.length * 3;
export const trailNext = (state) => levels.find((level) => trailOpen(state, level) && !trailDone(state, level)) || levels[levels.length - 1];

export function loadTrail(storage) {
  try { return normalizeTrail(JSON.parse(storage.getItem(TRAIL_KEY))); } catch { return freshTrail(); }
}

export function saveTrail(storage, state) {
  try { storage.setItem(TRAIL_KEY, JSON.stringify(normalizeTrail(state))); return true; } catch { return false; }
}
