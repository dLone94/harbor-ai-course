// Runs a learner's program for the Python course: once to the end, keeping every moment so the
// page can walk through it line by line (forward and back), and again to check an exercise.
import {compile, execute, PyError} from './runner.js';

const MAX_STEPS = 4000;
const info = (error) => error instanceof PyError
  ? {message: error.message, line: error.line ?? null, id: error.id ?? null, values: error.values || {}}
  : {message: String(error?.message || error), line: null, id: null, values: {}};

// Phone and Mac keyboards swap plain characters for prettier ones while you type: "straight" quotes
// become “curly” ones, two hyphens become a long dash, a space becomes one that does not break.
// To a person the code looks right, and to Python it is a mistake. So they are turned back.
const DOUBLE = '“”„‟«»″', SINGLE = '‘’‚‛′', DASH = '–—−', SPACE = '\u00a0\u202f\u2007\u2009\u3000', NOTHING = '\u200b\u200c\u200d\ufeff';
// Inside a text that was opened with a plain quote, such characters are part of the text and stay.
export function tidyTyping(source) {
  let out = '', quote = '', pretty = false, comment = false, escaped = false;
  const text = [...String(source ?? '')];
  // Does a plain quote close this text further along the line? If not, a curly one is its end.
  const closesLater = (from, mark) => { for (let k = from; k < text.length && text[k] !== '\n'; k++) { if (text[k] === '\\') k++; else if (text[k] === mark) return true; } return false; };
  for (const [i, c] of text.entries()) {
    if (c === '\n') { quote = ''; comment = escaped = false; out += c; }
    else if (NOTHING.includes(c)) continue;
    else if (SPACE.includes(c)) out += ' ';
    else if (comment) out += c;
    else if (quote) {
      const ends = !escaped && (c === quote || (pretty && (quote === '"' ? DOUBLE : SINGLE).includes(c)));
      escaped = !escaped && c === '\\';
      out += ends ? quote : c;
      if (ends) quote = '';
    }
    else if (c === '#') { comment = true; out += c; }
    else if (c === '"' || c === "'") { quote = c; pretty = !closesLater(i + 1, c); out += c; }
    else if (DOUBLE.includes(c)) { quote = '"'; pretty = true; out += '"'; }
    else if (SINGLE.includes(c)) { quote = "'"; pretty = true; out += "'"; }
    else out += DASH.includes(c) ? '-' : c;
  }
  return out;
}
// For comparing what two programs printed, the same look-alikes count as equal: It’s and It's are one answer.
// The editor also uses this for what was just typed, where a curly quote always stands for a plain one.
export const plainTyping = (line) => plain(line);
const plain = (line) => [...line].map((c) => DOUBLE.includes(c) ? '"' : SINGLE.includes(c) ? "'" : DASH.includes(c) ? '-' : SPACE.includes(c) ? ' ' : NOTHING.includes(c) ? '' : c).join('');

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
  // Python reads the whole program before it runs the first line. A mistake in how the code is written
  // is found then, so nothing has run yet: `before` lets the page say so.
  let program = null;
  try { program = compile(tidyTyping(source)); } catch (problem) { error = {...info(problem), before: true}; }
  if (program) try {
    const run = execute(program, {commands, maxSteps, inputs: inputs.map(String)});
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
  } catch (problem) { error = info(problem); }
  if (error) {
    close();
    if (error.line && (!current || current.line !== error.line)) { current = {line: error.line, events: [], vars: current?.vars ?? [], shown: output.length, depth: current?.depth || 0, fn: current?.fn || null}; moments.push(current); }
    if (current) current.error = error;
  }
  return {moments, output, error};
}

// Only what the program printed, as lines. Trailing spaces and empty lines at the end never matter.
export const printed = (output) => tidy(output.filter((row) => row.kind === 'out').flatMap((row) => row.text.split('\n')));
const tidy = (lines) => { const result = lines.map((line) => line.replace(/\s+$/, '')); while (result.length && !result.at(-1)) result.pop(); return result; };
const same = (a, b) => a.length === b.length && a.every((line, i) => plain(line) === plain(b[i]));
// Many people show a question with print() and then call input() with empty brackets. That is as right as
// putting the question inside input(), whose text is never compared. So a line printed directly before
// such an input() is not counted either.
const withoutQuestions = (output) => output.filter((row, i) => !(row.kind === 'out' && output[i + 1]?.kind === 'in' && !output[i + 1].prompt.trim()));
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
  if (piece === 'f"') return /\b[fF]["']/.test(source);
  if (/^\w+$/.test(piece)) return new RegExp(`\\b${piece}\\b`).test(bareCode(source));
  return bareCode(source).replace(/\s+/g, '').includes(piece.replace(/\s+/g, ''));
}

// The runs an exercise is checked with: each has the answers typed for input() (often none).
export const casesOf = (step) => step.cases?.length ? step.cases.map((item) => ({inputs: item.inputs || []})) : [{inputs: step.inputs || []}];
export const withTests = (source, step) => step.tests ? `${source.replace(/\s+$/, '')}\n\n${step.tests}` : source;

// Letters of the Cyrillic and Greek alphabets that look exactly like Latin ones. With the keyboard set to
// another language, a text can look right and still be different.
const TWINS = {а: 'a', е: 'e', о: 'o', р: 'p', с: 'c', х: 'x', у: 'y', і: 'i', ј: 'j', ѕ: 's', А: 'A', В: 'B', Е: 'E', К: 'K', М: 'M', Н: 'H', О: 'O', Р: 'P', С: 'C', Т: 'T', Х: 'X', У: 'Y', І: 'I', Ј: 'J', Ѕ: 'S', ο: 'o', Α: 'A', Β: 'B', Ε: 'E', Ζ: 'Z', Η: 'H', Ι: 'I', Κ: 'K', Μ: 'M', Ν: 'N', Ο: 'O', Ρ: 'P', Τ: 'T', Υ: 'Y', Χ: 'X'};
const latin = (line) => [...plain(line)].map((c) => TWINS[c] ?? c).join('');
// The lines a learner may have copied under their function from the task: the same calls the check adds itself.
const withoutCopiedTests = (source, step) => { const tests = new Set(step.tests.split('\n').map((line) => line.replace(/\s+/g, '')).filter(Boolean)); return source.split('\n').map((line) => tests.has(tidyTyping(line).replace(/\s+/g, '')) ? '' : line).join('\n'); };

// Line up what was printed with what should have been printed, so the page can say exactly which line
// is missing, which is too many and which is different, instead of only "not right".
// Returns rows: {state: 'same' | 'missing' | 'extra' | 'changed', got?, want?, gotLine?, wantLine?} (line numbers from 1).
export function lineUp(got, want) {
  const n = got.length, m = want.length, eq = (i, j) => plain(got[i]) === plain(want[j]);
  // The longest run of lines both have in common, in order (enough for outputs of this size).
  const table = Array.from({length: n + 1}, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) table[i][j] = eq(i, j) ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
  const rows = [];
  for (let i = 0, j = 0; i < n || j < m;) {
    if (i < n && j < m && eq(i, j)) rows.push({state: 'same', got: got[i], want: want[j], gotLine: ++i, wantLine: ++j});
    else if (j < m && (i >= n || table[i][j + 1] >= table[i + 1][j])) rows.push({state: 'missing', want: want[j], wantLine: ++j});
    else rows.push({state: 'extra', got: got[i], gotLine: ++i});
  }
  // Between two lines that fit, what is missing and what is too many are paired in order: such a pair is
  // one line that was printed differently. What is left over is really missing or really too many.
  const out = [];
  for (let k = 0; k < rows.length;) {
    if (rows[k].state === 'same') { out.push(rows[k++]); continue; }
    const gap = []; while (k < rows.length && rows[k].state !== 'same') gap.push(rows[k++]);
    const missing = gap.filter((row) => row.state === 'missing'), extra = gap.filter((row) => row.state === 'extra');
    for (let p = 0; p < Math.max(missing.length, extra.length); p++) out.push(missing[p] && extra[p] ? {state: 'changed', got: extra[p].got, gotLine: extra[p].gotLine, want: missing[p].want, wantLine: missing[p].wantLine} : missing[p] || extra[p]);
  }
  return out;
}

// Check an exercise: run the learner's code and the solution the same way and compare what they print.
// Returns {ok, kind, cases: [{inputs, got, want, same, error, firstDiff}], failed (index), piece?, rows?, first?}.
// For output that is not right, `rows` is lineUp(got, want) and `first` the first row that is not the same.
// kind: 'ok' | 'error' | 'no-function' | 'nothing' | 'case' | 'spaces' | 'letters' | 'own-prints' | 'missing' | 'extra' | 'different' | 'must-use'
// ('missing': every printed line is right but some are not there; 'extra': all are there, plus some that should not be.)
export function checkStep(step, source) {
  const ownLines = source.replace(/\s+$/, '').split('\n').length;
  const cases = casesOf(step).map(({inputs}) => {
    const want = printed(trace(withTests(step.solution, step), {inputs}).output);
    let mine = trace(withTests(source, step), {inputs});
    // Typing the test calls under the function is not a mistake: the copies are left out, so each runs once.
    if (step.tests && !mine.error && !same(printed(mine.output), want)) { const again = trace(withTests(withoutCopiedTests(source, step), step), {inputs}); if (!again.error && same(printed(again.output), want)) mine = again; }
    const all = printed(mine.output), fewer = printed(withoutQuestions(mine.output)), got = !same(all, want) && same(fewer, want) ? fewer : all;
    // A mistake that only shows in the checking lines (a function with the wrong name, say) has no line of the learner's own.
    const error = mine.error && {...mine.error, line: mine.error.line && mine.error.line <= ownLines ? mine.error.line : null, inTests: Boolean(mine.error.line && mine.error.line > ownLines)};
    let firstDiff = 0; while (firstDiff < got.length && firstDiff < want.length && plain(got[firstDiff]) === plain(want[firstDiff])) firstDiff++;
    return {inputs, got, want, error: error || null, same: !error && same(got, want), firstDiff};
  });
  const failed = cases.findIndex((item) => !item.same);
  if (failed < 0) {
    const piece = (step.mustUse || []).find((item) => !usesPiece(tidyTyping(source), item));
    return piece ? {ok: false, kind: 'must-use', piece, cases, failed: -1} : {ok: true, kind: 'ok', cases, failed: -1};
  }
  const {got, want, error} = cases[failed];
  // The checking lines call a function the learner has not written yet (or named differently).
  if (error?.inTests && /^unknown-name/.test(error.id || '') && error.values?.name) return {ok: false, kind: 'no-function', piece: error.values.name, cases, failed};
  const kind = error ? 'error' : !got.length ? 'nothing'
    : squash(got, (line) => line.toLowerCase()) === squash(want, (line) => line.toLowerCase()) ? 'case'
    : squash(got, (line) => line.replace(/\s+/g, '')) === squash(want, (line) => line.replace(/\s+/g, '')) ? 'spaces'
    : squash(got, latin) === squash(want, latin) ? 'letters'
    : step.tests && got.length > want.length && same(got.slice(-want.length), want) ? 'own-prints'
    : 'lines';
  if (kind !== 'lines' && (error || kind === 'nothing')) return {ok: false, kind, cases, failed};
  const rows = lineUp(got, want), wrong = rows.filter((row) => row.state !== 'same'), first = wrong[0];
  const count = {missing: wrong.filter((row) => row.state === 'missing').length, extra: wrong.filter((row) => row.state === 'extra').length};
  const lines = wrong.every((row) => row.state === 'missing') ? 'missing' : wrong.every((row) => row.state === 'extra') ? 'extra' : 'different';
  return {ok: false, kind: kind === 'lines' ? lines : kind, cases, failed, rows, first, count};
}
