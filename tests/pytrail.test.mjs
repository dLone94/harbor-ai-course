import test from 'node:test';
import assert from 'node:assert/strict';
import {levels, worlds} from '../pytrail-data.js';
import {makeWorld, solve, countLines, starsFor, mapCount, WORLD_MESSAGES} from '../pytrail-world.js';
import {TRAIL_KEY, freshTrail, loadTrail, saveTrail, trailOpen, trailStars, trailNext, trailMaxStars} from '../pytrail-state.js';

const byId = (id) => levels.find((level) => level.id === id);

test('Eighteen levels in six worlds: tapped lines first, typing later', () => {
  assert.equal(levels.length, 18);
  assert.equal(new Set(levels.map((level) => level.id)).size, 18);
  for (const world of worlds) assert.equal(levels.filter((level) => level.world === world.id).length, 3, world.id);
  const modes = levels.map((level) => level.mode);
  assert.deepEqual(modes.slice(0, 6), Array(6).fill('blocks'));
  assert(modes.slice(6).every((mode) => mode === 'type'), 'Typing starts in world 3 and stays');
  for (const level of levels) {
    for (const field of ['title', 'goal']) assert(level[field]?.length > 5, `${level.id} needs ${field}`);
    assert(level.idea.title && level.idea.text.length > 30 && level.idea.code, `${level.id} teaches one idea with an example`);
    assert.equal(level.hints.length, 2, `${level.id} has two hints`);
    assert(Number.isInteger(level.par) && level.par >= 2, level.id);
    if (level.mode === 'blocks') assert(level.blocks.length >= 1, level.id);
    else assert(level.starter.length && level.chips.length, `${level.id} gives typing learners a start and tappable pieces`);
  }
});

test('Every map has one robot and one flag, and an answer for each gate', () => {
  for (const level of levels) for (let i = 0; i < mapCount(level); i++) {
    const rows = (level.maps || [level.map])[i], text = rows.join('');
    assert.equal([...text].filter((cell) => '><^v'.includes(cell)).length, 1, `${level.id} map ${i + 1}: one robot`);
    assert.equal([...text].filter((cell) => cell === 'F').length, 1, `${level.id} map ${i + 1}: one flag`);
    assert(/^[#.*FG><^v]+$/.test(text), `${level.id} map ${i + 1} uses only known squares`);
    assert.equal(makeWorld(level, i).gates.length, (level.gates || []).length, `${level.id} map ${i + 1}: gates and answers match`);
  }
});

test('Each level’s solution earns three stars, and the example idea is valid Python', () => {
  for (const level of levels) {
    const result = solve(level, level.solution);
    assert.equal(result.ok, true, `${level.id}: ${result.message}${result.line ? ` (line ${result.line})` : ''}`);
    assert.equal(result.stars, 3, `${level.id} solution should fit par (${result.lines} lines, par ${level.par})`);
    assert(countLines(level.solution) <= level.par);
    // The idea's example must at least be code the runner accepts (it may fail the goal).
    const example = solve(level, level.idea.code);
    assert(!example.error || example.error.line === null || !/^(indent|missing|unclosed|bad-symbol|unexpected|incomplete|for-form|def-form|same-line)/.test(example.error.id || ''), `${level.id} idea example has a writing mistake: ${example.message}`);
  }
});

test('Tapped levels can be solved with their lines; typed levels are not solved by the starter', () => {
  for (const level of levels) {
    if (level.mode === 'blocks') {
      for (const line of level.solution.split('\n')) assert(level.blocks.includes(line.trim()), `${level.id} is missing the line ${line.trim()}`);
    } else {
      assert.equal(solve(level, level.starter.join('\n')).ok, false, `${level.id} starter already solves the level`);
      for (const chip of level.chips) assert.equal(chip, chip.trim(), `${level.id} chips carry no indentation`);
    }
  }
});

test('The world answers mistakes in plain words and points at the line', () => {
  const first = byId('first-steps');
  assert.deepEqual({ok: solve(first, '').ok, message: solve(first, '').message}, {ok: false, message: WORLD_MESSAGES.notOnFlag});
  let result = solve(first, 'move()\nmove()\nmove()\nmove()');
  assert.deepEqual([result.ok, result.message, result.line], [false, WORLD_MESSAGES.wall, 4]);
  result = solve(byId('grab-the-stars'), 'collect()');
  assert.deepEqual([result.message, result.line], [WORLD_MESSAGES.noStar, 1]);
  result = solve(byId('grab-the-stars'), 'move()\nmove()\nmove()\nmove()');
  assert.equal(result.message, WORLD_MESSAGES.starsLeft);
  result = solve(byId('say-the-word'), 'move()\nprint("please")\nmove()');
  assert.deepEqual([result.message, result.line], [WORLD_MESSAGES.gateClosed, 3]);
  assert.deepEqual(result.world.notes, [WORLD_MESSAGES.gateShut]);
  result = solve(first, 'move(3)');
  assert.equal(result.message, 'move() takes nothing inside its brackets.');
  result = solve(first, 'mov()');
  assert.equal(result.ok, false);
  assert.match(result.message, /Did you mean “move”\?/);
  assert.equal(result.line, 1);
});

test('Gates listen only when the robot faces them, and count gates use the stars collected', () => {
  const word = byId('say-the-word');
  assert.equal(solve(word, 'print("open")\nmove()\nmove()').message, WORLD_MESSAGES.gateClosed, 'Printing too early does not open the gate');
  const count = byId('count-the-stars');
  assert.equal(solve(count, count.solution.replace('print(count)', 'print(2)')).message, WORLD_MESSAGES.gateClosed);
  assert.equal(solve(count, count.solution.replace('print(count)', 'print(3)')).ok, true, 'The right number works however it is found');
  const many = byId('many-or-few');
  assert.equal(solve(many, many.solution.replace('print("few")', 'print("many")')).mapIndex, 1, 'The second map needs the other word');
});

test('Levels with two maps need code that works on both', () => {
  const level = byId('only-if');
  const fixed = 'move()\nmove()\ncollect()\nmove()\nmove()\nmove()\ncollect()\nmove()\nmove()\ncollect()\nmove()';
  const result = solve(level, fixed);
  assert.deepEqual([result.ok, result.mapIndex], [false, 1], 'Steps written for map 1 fail on map 2');
  assert.equal(solve(byId('as-far-as-it-goes'), 'for i in range(7):\n    move()').mapIndex, 1);
});

test('Stars reward short programs, and comments and blank lines are free', () => {
  const level = byId('long-road');
  assert.equal(countLines('# a note\n\nmove()\n   \nmove()  # two'), 2);
  assert.equal(starsFor(level, 2), 3);
  assert.equal(starsFor(level, 5), 2);
  assert.equal(starsFor(level, 8), 1);
  assert.equal(solve(level, Array(8).fill('move()').join('\n')).stars, 1);
});

test('A program that never stops is halted with a friendly message', () => {
  const result = solve(byId('first-steps'), 'while True:\n    turn_left()');
  assert.equal(result.ok, false);
  assert.match(result.message, /ran for too long/);
});

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {values, getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value)};
}

test('Progress keeps best stars and code, unlocks in order and survives bad storage', () => {
  for (const raw of [null, '{', '[]', JSON.stringify({version: 9})]) assert.deepEqual(loadTrail(memoryStorage(raw === null ? {} : {[TRAIL_KEY]: raw})), freshTrail());
  assert.deepEqual(loadTrail({getItem() { throw new Error('blocked'); }}), freshTrail());
  const state = freshTrail();
  assert(trailOpen(state, levels[0]) && !trailOpen(state, levels[1]));
  state.stars[levels[0].id] = 3; state.stars[levels[2].id] = 3; state.stars.unknown = 2;
  state.code[levels[0].id] = 'move()'; state.code[levels[1].id] = 'x'.repeat(5000); state.code.unknown = 'move()';
  const storage = memoryStorage();
  assert.equal(saveTrail(storage, state), true);
  const loaded = loadTrail(storage);
  assert.equal(trailStars(loaded), 3, 'A level solved out of order does not count');
  assert.equal(trailNext(loaded).id, levels[1].id);
  assert.deepEqual(loaded.code, {[levels[0].id]: 'move()'});
  assert.equal(trailMaxStars, 54);
  assert.equal(saveTrail({setItem() { throw new Error('full'); }}, state), false);
});
