// Runs a learner's program for the Python course: once to the end, keeping every moment so the
// page can walk through it line by line (forward and back), and again to check an exercise.
import {compile, execute, PyError} from './runner.js';

const MAX_STEPS = 4000;
const info = (error) => error instanceof PyError
  ? {message: error.message, line: error.line ?? null, id: error.id ?? null, values: error.values || {}}
  : {message: String(error?.message || error), line: null, id: null, values: {}};

// Everything a program did. `moments` is one entry per line that ran:
//   {line, events, vars, shown, depth, fn, error?}
// `events` say what the line did (see runner.js), `vars` is memory after it, and `shown` is how
// many `output` rows existed by then. `output` rows are {kind: 'out', text} for print and
// {kind: 'in', prompt, answer} for input.
export function trace(source, {inputs = [], maxSteps = MAX_STEPS} = {}) {
  const output = [], moments = [];
  const commands = {print: (text) => { output.push({kind: 'out', text: String(text)}); }, input: (prompt, answer) => { output.push({kind: 'in', prompt: String(prompt ?? ''), answer: String(answer ?? '')}); }};
  let current = null, error = null;
  const close = (vars) => { if (current) { current.vars = vars ?? current.vars; current.shown = output.length; } };
  const open = (step, before) => { close(before); current = {line: step.line, events: [], vars: before ?? [], shown: output.length, depth: step.depth || 0, fn: step.fn || null}; moments.push(current); };
  try {
    const run = execute(compile(source), {commands, maxSteps, inputs: inputs.map(String)});
    for (let next = run.next(); ; next = run.next()) {
      if (next.done) { close(next.value?.vars); break; }
      const step = next.value;
      if (step.command) continue;                      // the echo of a print: already in `output`
      if (!step.event) open(step, step.vars);          // a new line is about to run
      else {
        // What a line did. A loop coming back to its first line, or a call handing its answer back,
        // reports under a line that is not the one running: that is a moment of its own.
        // Entering a function is reported from inside it, but it is the calling line that did it.
        if (!current || (step.line !== current.line && step.event !== 'call')) open(step, current?.vars);
        current.events.push(step); current.vars = step.vars ?? current.vars;
        if (step.event !== 'call') { current.depth = step.depth ?? current.depth; current.fn = step.fn ?? current.fn; }
      }
    }
  } catch (problem) {
    error = info(problem);
    close();
    if (error.line && (!current || current.line !== error.line)) { current = {line: error.line, events: [], vars: current?.vars ?? [], shown: output.length, depth: current?.depth || 0, fn: current?.fn || null}; moments.push(current); }
    if (current) current.error = error;
  }
  return {moments, output, error};
}

// Only what the program printed, as lines. Trailing spaces and empty lines at the end never matter.
export const printed = (output) => tidy(output.filter((row) => row.kind === 'out').flatMap((row) => row.text.split('\n')));
const tidy = (lines) => { const result = lines.map((line) => line.replace(/\s+$/, '')); while (result.length && !result.at(-1)) result.pop(); return result; };
const same = (a, b) => a.length === b.length && a.every((line, i) => line === b[i]);
const squash = (lines, change) => lines.map(change).join('\n');

// Code with comments removed and the insides of texts blanked, so a word inside a text is not counted as code.
// What stands inside the { } of an f-string is code, so it is kept.
export function bareCode(source) {
  let result = '', quote = '', formatted = false;
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (quote) {
      if (c === '\\') { i++; continue; }
      if (c === quote || c === '\n') { quote = ''; result += c; }
      else if (formatted && c === '{' && source[i + 1] !== '{') { const end = source.indexOf('}', i); if (end > i && !source.slice(i, end).includes('\n')) { result += ` ${source.slice(i + 1, end).split(':')[0]} `; i = end; } }
      else if (formatted && c === '{') i++;
      continue;
    }
    if (c === '"' || c === "'") { quote = c; formatted = /[fF]/.test(source[i - 1] || ''); result += c; continue; }
    if (c === '#') { while (i < source.length && source[i] !== '\n') i++; result += '\n'; continue; }
    result += c;
  }
  return result;
}
// Does the code use this piece of Python? Words must stand alone; f" also matches f'.
export function usesPiece(source, piece) {
  if (piece === 'f"') return /\bf["']/.test(source);
  if (/^\w+$/.test(piece)) return new RegExp(`\\b${piece}\\b`).test(bareCode(source));
  return bareCode(source).replace(/\s+/g, '').includes(piece.replace(/\s+/g, ''));
}

// The runs an exercise is checked with: each has the answers typed for input() (often none).
export const casesOf = (step) => step.cases?.length ? step.cases.map((item) => ({inputs: item.inputs || []})) : [{inputs: step.inputs || []}];
export const withTests = (source, step) => step.tests ? `${source.replace(/\s+$/, '')}\n\n${step.tests}` : source;

// Check an exercise: run the learner's code and the solution the same way and compare what they print.
// Returns {ok, kind, cases: [{inputs, got, want, same, error, firstDiff}], failed (index), piece?}.
// kind: 'ok' | 'error' | 'no-function' | 'nothing' | 'case' | 'spaces' | 'fewer' | 'more' | 'different' | 'must-use'
export function checkStep(step, source) {
  const ownLines = source.replace(/\s+$/, '').split('\n').length;
  const cases = casesOf(step).map(({inputs}) => {
    const mine = trace(withTests(source, step), {inputs}), want = printed(trace(withTests(step.solution, step), {inputs}).output), got = printed(mine.output);
    // A mistake that only shows in the checking lines (a function with the wrong name, say) has no line of the learner's own.
    const error = mine.error && {...mine.error, line: mine.error.line && mine.error.line <= ownLines ? mine.error.line : null, inTests: Boolean(mine.error.line && mine.error.line > ownLines)};
    let firstDiff = 0; while (firstDiff < got.length && firstDiff < want.length && got[firstDiff] === want[firstDiff]) firstDiff++;
    return {inputs, got, want, error: error || null, same: !error && same(got, want), firstDiff};
  });
  const failed = cases.findIndex((item) => !item.same);
  if (failed < 0) {
    const piece = (step.mustUse || []).find((item) => !usesPiece(source, item));
    return piece ? {ok: false, kind: 'must-use', piece, cases, failed: -1} : {ok: true, kind: 'ok', cases, failed: -1};
  }
  const {got, want, error} = cases[failed];
  // The checking lines call a function the learner has not written yet (or named differently).
  if (error?.inTests && /^unknown-name/.test(error.id || '') && error.values?.name) return {ok: false, kind: 'no-function', piece: error.values.name, cases, failed};
  const kind = error ? 'error' : !got.length ? 'nothing'
    : squash(got, (line) => line.toLowerCase()) === squash(want, (line) => line.toLowerCase()) ? 'case'
    : squash(got, (line) => line.replace(/\s+/g, '')) === squash(want, (line) => line.replace(/\s+/g, '')) ? 'spaces'
    : got.length < want.length && same(got, want.slice(0, got.length)) ? 'fewer'
    : got.length > want.length && same(want, got.slice(0, want.length)) ? 'more' : 'different';
  return {ok: false, kind, cases, failed};
}
