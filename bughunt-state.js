import {levels} from './bughunt-data.js';

// Bug Hunt progress: the best stars per level (0 = not finished yet).
// Levels unlock in order, so stars are kept only when every earlier level is finished.
export const HUNT_KEY = 'harbor-bughunt-v1';
const VERSION = 1;
const levelIds = new Set(levels.map((level) => level.id));
const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

export function freshHunt() {
  return {version: VERSION, started: false, last: levels[0].id, stars: Object.fromEntries(levels.map((level) => [level.id, 0]))};
}

function normalizeHunt(raw) {
  const result = freshHunt();
  if (!isRecord(raw) || raw.version !== VERSION) return result;
  result.started = raw.started === true;
  result.last = levelIds.has(raw.last) ? raw.last : result.last;
  let open = true;
  for (const level of levels) {
    const stars = isRecord(raw.stars) ? raw.stars[level.id] : 0;
    result.stars[level.id] = open && Number.isInteger(stars) && stars >= 1 && stars <= 3 ? stars : 0;
    open = result.stars[level.id] > 0;
  }
  return result;
}

export const levelDone = (state, level) => state.stars[level.id] > 0;
export const levelOpen = (state, level) => { const i = levels.indexOf(level); return i === 0 || levelDone(state, levels[i - 1]); };
export const totalStars = (state) => levels.reduce((sum, level) => sum + state.stars[level.id], 0);
export const levelsDone = (state) => levels.filter((level) => levelDone(state, level)).length;
export const maxStars = levels.length * 3;
// Where "Continue" goes: the first open level not yet finished, or the last one.
export const nextLevel = (state) => levels.find((level) => levelOpen(state, level) && !levelDone(state, level)) || levels[levels.length - 1];

export function loadHunt(storage) {
  try { return normalizeHunt(JSON.parse(storage.getItem(HUNT_KEY))); } catch { return freshHunt(); }
}

export function saveHunt(storage, state) {
  try { storage.setItem(HUNT_KEY, JSON.stringify(normalizeHunt(state))); return true; } catch { return false; }
}
