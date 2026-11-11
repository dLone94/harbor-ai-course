// Python Trail's world: a robot on a small grid with rocks, stars, gates and a flag.
// The learner's Python calls the commands below; the same code runs the game and its tests.
import {compile, execute, PyError} from './pytrail-python.js';

// Directions the robot can face, clockwise from east.
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const FACING = {'>': 0, v: 1, '<': 2, '^': 3};
export const COMMAND_NAMES = ['move', 'turn_left', 'turn_right', 'collect', 'path_ahead', 'star_here', 'at_flag'];
export const WORLD_MESSAGES = {
  wall: 'Bonk! There is a wall in the way.',
  gateClosed: 'The gate is closed. It opens when the robot prints the right answer.',
  noStar: 'There is no star here to collect.',
  takesNothing: '{name}() takes nothing inside its brackets.',
  notOnFlag: 'The program ended, but the robot is not on the flag yet.',
  starsLeft: 'The robot reached the flag, but some stars are still on the map.',
  gateShut: 'The gate stays shut. That was not the answer it wanted.',
  gateOpen: 'The gate opens!'
};
const key = (x, y) => `${x},${y}`;

// What a gate wants to hear: a fixed answer, the number of stars collected, or a word that depends on that number.
function gateAnswer(expect, world) {
  if (expect && typeof expect === 'object') return 'atLeast' in expect ? (world.collected >= expect.atLeast ? expect.yes : expect.no) : String(world.collected);
  return String(expect);
}

// Maps are rows of characters: # rock, . floor, * star, F flag, G gate, and > v < ^ for the robot's start.
export function makeWorld(level, mapIndex = 0) {
  const rows = (level.maps || [level.map])[mapIndex], expects = level.gates || [];
  const world = {cols: Math.max(...rows.map((row) => row.length)), rows: rows.length, walls: new Set(), stars: new Set(), gates: [], flag: null,
    robot: {x: 0, y: 0, dir: 0}, collected: 0, totalStars: 0, said: [], notes: [], bumped: false};
  rows.forEach((row, y) => [...row].forEach((cell, x) => {
    if (cell === '#') world.walls.add(key(x, y));
    else if (cell === '*') world.stars.add(key(x, y));
    else if (cell === 'F') world.flag = {x, y};
    else if (cell === 'G') world.gates.push({x, y, open: false, expect: expects[world.gates.length]});
    else if (cell in FACING) world.robot = {x, y, dir: FACING[cell]};
  }));
  world.totalStars = world.stars.size;
  return world;
}

const ahead = (world) => ({x: world.robot.x + DIRS[world.robot.dir][0], y: world.robot.y + DIRS[world.robot.dir][1]});
const gateAt = (world, x, y) => world.gates.find((gate) => gate.x === x && gate.y === y);
function blocked(world, {x, y}) {
  if (x < 0 || y < 0 || x >= world.cols || y >= world.rows || world.walls.has(key(x, y))) return 'wall';
  const gate = gateAt(world, x, y);
  return gate && !gate.open ? 'gate' : '';
}

// The commands Python can call. They change `world` and throw a friendly PyError when the robot can't do it.
export function worldCommands(world) {
  const plain = (name, run) => (...args) => {
    if (args.length) throw new PyError(WORLD_MESSAGES.takesNothing.replace('{name}', name));
    return run();
  };
  return {
    move: plain('move', () => {
      const next = ahead(world), stop = blocked(world, next);
      if (stop) { world.bumped = true; throw new PyError(stop === 'gate' ? WORLD_MESSAGES.gateClosed : WORLD_MESSAGES.wall); }
      world.robot.x = next.x; world.robot.y = next.y;
    }),
    turn_left: plain('turn_left', () => { world.robot.dir = (world.robot.dir + 3) % 4; }),
    turn_right: plain('turn_right', () => { world.robot.dir = (world.robot.dir + 1) % 4; }),
    collect: plain('collect', () => {
      const here = key(world.robot.x, world.robot.y);
      if (!world.stars.has(here)) throw new PyError(WORLD_MESSAGES.noStar);
      world.stars.delete(here); world.collected += 1;
    }),
    path_ahead: plain('path_ahead', () => !blocked(world, ahead(world))),
    star_here: plain('star_here', () => world.stars.has(key(world.robot.x, world.robot.y))),
    at_flag: plain('at_flag', () => Boolean(world.flag) && world.robot.x === world.flag.x && world.robot.y === world.flag.y),
    // The robot says whatever is printed; a closed gate right ahead listens.
    print: (text) => {
      world.said.push(text);
      const next = ahead(world), gate = gateAt(world, next.x, next.y);
      if (!gate || gate.open) return;
      if (String(text) === gateAnswer(gate.expect, world)) { gate.open = true; world.notes.push(WORLD_MESSAGES.gateOpen); }
      else world.notes.push(WORLD_MESSAGES.gateShut);
    }
  };
}

// After the program ends: is the level solved on this map?
export function goalStatus(world) {
  const onFlag = world.flag && world.robot.x === world.flag.x && world.robot.y === world.flag.y;
  if (!onFlag) return {done: false, reason: WORLD_MESSAGES.notOnFlag};
  if (world.stars.size) return {done: false, reason: WORLD_MESSAGES.starsLeft};
  return {done: true, reason: ''};
}

// Lines that count toward the score: not blank, not only a comment.
export const countLines = (source) => String(source).split('\n').filter((line) => line.trim() && !line.trim().startsWith('#')).length;
export const mapCount = (level) => (level.maps || [level.map]).length;
// Three stars for a solution within par, two within a little more, one for any solution.
export const starsFor = (level, lines) => lines <= level.par ? 3 : lines <= level.par + 3 ? 2 : 1;

// Run a program on every map of a level without drawing anything. Used by tests and to check solutions.
export function solve(level, source) {
  let program;
  try { program = compile(source, {names: COMMAND_NAMES}); } catch (error) { return {ok: false, error, message: error.message, line: error.line ?? null}; }
  const lines = countLines(source);
  for (let mapIndex = 0; mapIndex < mapCount(level); mapIndex++) {
    const world = makeWorld(level, mapIndex);
    try { for (const step of execute(program, {commands: worldCommands(world)})) void step; }
    catch (error) { return {ok: false, error, message: error.message, line: error.line ?? null, mapIndex, world}; }
    const status = goalStatus(world);
    if (!status.done) return {ok: false, message: status.reason, line: null, mapIndex, world};
  }
  return {ok: true, lines, stars: starsFor(level, lines)};
}
