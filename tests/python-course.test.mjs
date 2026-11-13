import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons, totalSteps, kindOf, KIND_LABEL} from '../python/lessons.js';
import {trace, printed, checkStep, casesOf, usesPiece, bareCode, withTests, tidyTyping, lineUp} from '../python/check.js';
import {narrate, SAY} from '../python/narrate.js';
import {explainLine, firstCodeLine, PIECES} from '../python/explain.js';
import {MATH, mathOf, sumsIn} from '../python/math-help.js';
import {PYTHON_KEY, freshPython, loadPython, savePython, codeKey, markDone, stepsDone, lessonDone, allDone, lessonsDone, nextLesson} from '../python/state.js';

const each = (kind) => lessons.flatMap((lesson) => lesson.steps.map((step, i) => ({lesson, step, i, where: `${lesson.id} step ${i + 1}`})).filter((item) => !kind || item.step.kind === kind));
const balanced = (text) => (text.match(/`/g) || []).length % 2 === 0;
const texts = (step) => [step.title, ...(step.text || []), ...(step.task || []), ...(step.hints || []), step.why, step.after, step.tryIt].filter((text) => text !== undefined);

test('Lessons are complete: every one has a goal, a summary and a mix of reading and writing', () => {
  assert(lessons.length >= 2);
  assert.equal(new Set(lessons.map((lesson) => lesson.id)).size, lessons.length);
  assert.equal(totalSteps, lessons.reduce((sum, lesson) => sum + lesson.steps.length, 0));
  for (const lesson of lessons) {
    assert.match(lesson.id, /^[a-z][a-z-]*$/, lesson.id);
    assert(lesson.title.length > 4 && lesson.goal.length > 15, `${lesson.id} needs a title and a goal`);
    assert(lesson.recap.length >= 3 && lesson.recap.length <= 6, `${lesson.id} summary has 3 to 6 lines`);
    const main = lesson.steps.filter((step) => !step.practice), practice = lesson.steps.filter((step) => step.practice);
    assert(main.length >= 6 && main.length <= 10, `${lesson.id} has 6 to 10 lesson steps`);
    // Every lesson ends with a practice set: five short programs written from an almost empty editor.
    assert.equal(practice.length, 5, `${lesson.id} has five practice steps`);
    assert(lesson.steps.slice(main.length).every((step) => step.practice), `${lesson.id}: practice comes last`);
    for (const step of practice) { assert.equal(kindOf(step), 'practice'); assert(step.kind === 'write' && !step.fix, `${lesson.id}: practice is for writing`); assert(step.solution.split('\n').filter((line) => line.trim() && !line.trim().startsWith('#')).length <= 12, `${lesson.id}: “${step.title}” is a short program`); }
    assert.equal(new Set(lesson.steps.map((step) => step.title)).size, lesson.steps.length, `${lesson.id}: step titles differ`);
    assert.equal(lesson.steps[0].kind, 'learn', `${lesson.id} starts by explaining`);
    for (const kind of ['learn', 'predict', 'write']) assert(lesson.steps.some((step) => step.kind === kind), `${lesson.id} needs a ${kind} step`);
    for (const line of lesson.recap) assert(balanced(line), `${lesson.id} summary: unbalanced backticks`);
  }
});

test('Every step has its parts, short code lines and balanced code marks', () => {
  for (const {step, where} of each()) {
    assert(['learn', 'predict', 'write'].includes(step.kind), where);
    assert(KIND_LABEL[kindOf(step)], where);
    assert(step.title.length > 3 && step.title.length <= 60, `${where}: title`);
    for (const text of texts(step)) { assert.equal(typeof text, 'string', where); assert(balanced(text), `${where}: unbalanced backticks in “${text.slice(0, 40)}”`); assert(!/\s$|^\s/.test(text), `${where}: stray space around “${text.slice(0, 40)}”`); }
    for (const code of [step.code, step.starter, step.solution, step.tests].filter((item) => item !== undefined)) {
      for (const line of code.split('\n')) { assert(line.length <= 62, `${where}: code line too long for a phone: ${line}`); assert(!/\t/.test(line), `${where}: tab in code`); assert(!/\S\s+#(?![^"']*["'])/.test(bareCode(line)) || /^\s*#/.test(line), `${where}: comments go on their own line: ${line}`); }
    }
    if (step.kind === 'learn') { assert(step.text.length >= 1 && step.text.length <= 4, `${where}: 1 to 4 short paragraphs`); assert(step.code, `${where}: an example to run`); }
    if (step.kind === 'write') { assert(step.task.length >= 1, where); assert.equal(step.hints.length, 2, `${where}: two hints`); assert(step.after?.length > 20, `${where}: says what was learned`); assert.equal(typeof step.starter, 'string', where); }
    if (step.kind === 'predict') { assert(step.options.length >= 3 && step.options.length <= 4, where); assert.equal(new Set(step.options).size, step.options.length, `${where}: options differ`); assert(step.why.length > 30, where); }
  }
});

test('Every example runs without an error', () => {
  for (const {step, where} of [...each('learn'), ...each('predict')]) {
    const run = trace(step.code, {inputs: step.inputs || []});
    assert.equal(run.error, null, `${where}: ${run.error?.message} (line ${run.error?.line})`);
    assert(run.moments.length > 0, where);
    for (const [i, moment] of run.moments.entries()) assert(narrate(moment, step.code.split('\n')[moment.line - 1], run.moments[i - 1]?.vars || []).length > 0, where);
  }
});

test('The right answer of every “what does it print” question is what the code really prints', () => {
  for (const {step, where} of each('predict')) {
    const real = printed(trace(step.code, {inputs: step.inputs || []}).output).join('\n');
    assert.equal(step.options[step.answer], real, `${where}: marked answer is not the real output`);
  }
});

test('Every exercise: the solution passes, the starter does not, and required pieces are in the solution', () => {
  for (const {step, where} of each('write')) {
    const solved = checkStep(step, step.solution);
    assert.equal(solved.ok, true, `${where}: solution fails (${solved.kind}) ${solved.cases[Math.max(0, solved.failed)].error?.message || ''}`);
    for (const item of solved.cases) assert(item.want.length > 0, `${where}: the solution must print something`);
    assert.equal(checkStep(step, step.starter).ok, false, `${where}: the starter already passes`);
    assert.equal(checkStep(step, '').ok, false, `${where}: empty code passes`);
    for (const piece of step.mustUse || []) assert(usesPiece(step.solution, piece), `${where}: solution lacks ${piece}`);
    if (step.fix) assert(step.starter.trim().length > 0 && step.starter !== step.solution, `${where}: a fix step starts from broken code`);
    // An exercise with input() must be checked with typed answers, and more than once if it decides something.
    if (/\binput\(/.test(bareCode(step.solution))) for (const item of casesOf(step)) assert(item.inputs.length > 0, `${where}: needs typed answers`);
  }
});

test('Math help: every idea is explained, every step with numbers is worked out, and every sum in it is true', () => {
  // The course runner does the arithmetic, so the help can never disagree with what the code prints.
  const value = (sum) => Number(printed(trace(`print(${sum.replace(/×/g, '*').replace(/÷/g, '/')})`).output)[0]);
  const proven = (text, where) => { for (const {sum, result} of sumsIn(text)) assert(Math.abs(value(sum) - result) < 1e-9, `${where}: ${sum} = ${result} is wrong, it is ${value(sum)}`); return sumsIn(text).length; };
  assert.deepEqual(sumsIn('First 3 × 4 = 12, then 2 + 12 = 14.'), [{sum: '3 × 4', result: 12}, {sum: '2 + 12', result: 14}]);
  assert.deepEqual(sumsIn('2 ** 3 = 2 × 2 × 2 = 8 and `17 % 5` = 2'), [{sum: '2 × 2 × 2', result: 8}, {sum: '17 % 5', result: 2}]);
  let sums = 0;
  for (const [id, idea] of Object.entries(MATH)) {
    assert(idea.title.length > 5 && idea.text.length >= 1 && idea.text.length <= 3 && idea.example.length >= 2 && idea.example.length <= 5, `math idea ${id} is complete`);
    for (const line of [...idea.text, ...idea.example]) { assert(balanced(line), `math idea ${id}: unbalanced backticks`); sums += proven(line, `math idea ${id}`); }
  }
  let helped = 0;
  for (const {lesson, step, where} of each()) {
    if (!step.math) { assert.equal(mathOf(step), null); continue; }
    helped++;
    const {ideas = [], steps = []} = step.math;
    assert(ideas.length + steps.length > 0 && ideas.length <= 3 && steps.length <= 7, `${where}: math help has up to 3 ideas and 7 small steps`);
    for (const id of ideas) assert(MATH[id], `${where}: unknown math idea ${id}`);
    for (const line of steps) { assert(typeof line === 'string' && balanced(line) && !/\s$|^\s/.test(line) && line.length <= 170, `${where}: math step “${String(line).slice(0, 40)}”`); sums += proven(line, where); }
    assert.deepEqual(mathOf(step).ideas.map((idea) => idea.id), ideas);
  }
  // The lesson about numbers is all arithmetic: every one of its steps is helped. So are most exercises with sums elsewhere.
  const numbers = lessons.find((lesson) => lesson.id === 'numbers');
  assert(numbers.steps.every((step) => step.math?.steps?.length), 'every step of the numbers lesson has its sums worked out');
  assert(helped >= 60, `${helped} steps have math help`);
  assert(sums >= 150, `${sums} sums were recomputed`);
});

test('Every line of the course can be explained piece by piece', () => {
  // No line of any example, starter or solution leaves a piece without a sentence.
  let lines = 0;
  for (const {step, where} of each()) for (const code of [step.code, step.starter, step.solution, step.tests].filter(Boolean)) for (const line of code.split('\n')) {
    const pieces = explainLine(line);
    if (line.trim()) { lines++; assert(pieces.length > 0, `${where}: nothing to say about: ${line}`); }
    for (const piece of pieces) { assert(piece.text && PIECES[piece.id] === piece.text, `${where}: piece ${piece.id} of “${line}” has no sentence`); assert(piece.codes.length >= 1 && piece.codes[0] === piece.code); }
  }
  assert(lines > 800, 'the whole course was read');
  const ids = (line) => explainLine(line).map((piece) => piece.id);
  const codes = (line) => explainLine(line).map((piece) => piece.codes.join(' '));
  assert.deepEqual(ids('print("Hello!")'), ['b-print', 'callBrackets', 'text']);
  assert.deepEqual(codes('print("Total:", 5 + 7)'), ['print', '( )', '"Total:"', ',', '5 7', '+'], 'Pieces of one kind share a sentence');
  assert.deepEqual(ids('print("Total:", 5 + 7)'), ['b-print', 'callBrackets', 'text', 'commaPrint', 'numberInt', 'plus']);
  assert.deepEqual(ids('age = int(input("How old are you? "))'), ['assignName', 'assign', 'b-int', 'callBrackets', 'b-input', 'text']);
  assert.deepEqual(ids('    total += price'), ['indent', 'useName', 'addTo']);
  assert.deepEqual(ids('for name in names:'), ['w-for', 'loopName', 'forIn', 'useName', 'blockColon']);
  assert.deepEqual(ids('if "kiwi" not in fruits and count >= 2:'), ['w-if', 'text', 'notIn', 'useName', 'w-and', 'largerEqual', 'numberInt', 'blockColon']);
  assert.deepEqual(ids('def greet(name, greeting="Hello"):'), ['w-def', 'defName', 'defBrackets', 'param', 'commaParams', 'paramDefault', 'text', 'blockColon']);
  assert.deepEqual(ids('prices = {"tea": 2.2}'), ['assignName', 'assign', 'dictBraces', 'text', 'dictColon', 'numberFloat']);
  assert.deepEqual(ids('print(fruits[0], word[1:3], prices["tea"])'), ['b-print', 'callBrackets', 'useName', 'indexBrackets', 'numberInt', 'commaPrint', 'sliceBrackets', 'keyBrackets', 'text']);
  assert.deepEqual(ids('names.append(name.title())'), ['useName', 'dot', 'm-append', 'callBrackets', 'm-title', 'callEmpty']);
  assert.deepEqual(explainLine('print(f"Total: {total:.2f}")').map((piece) => [piece.id, piece.values.n ?? '']), [['b-print', ''], ['callBrackets', ''], ['fstring', ''], ['decimals', '2']]);
  assert.deepEqual(ids('print("a", "b", sep="-")'), ['b-print', 'callBrackets', 'text', 'commaPrint', 'setting']);
  assert.deepEqual(ids('big = area((2 + 3) * 4)'), ['assignName', 'assign', 'callOwn', 'callBrackets', 'groupBrackets', 'numberInt', 'plus', 'times']);
  assert.deepEqual(ids('# a note'), ['comment']);
  assert.deepEqual([ids(''), ids('   ')], [[], []]);
  // Half-typed lines never break it: the box follows the learner while they type.
  for (const line of ['print(', 'print("Hel', 'x = ', 'for i in', 'if x >', 'd = {"a":', 'f"{', 'name.', 'print(a[', ')))', '= = =', 'def (', 'x +=']) assert(Array.isArray(explainLine(line)), line);
  assert.deepEqual([firstCodeLine('# note\n\nprint(1)'), firstCodeLine(''), firstCodeLine('x = 1')], [3, 1, 1]);
});

test('Output that is not right is lined up, so the page can name the line that is missing, too many or different', () => {
  // The report that led to this: a title line the learner did not print.
  const note = {kind: 'write', solution: 'print("Shopping note")\nprint(6, "eggs")\nprint(2, "lemons")'};
  const missed = checkStep(note, 'print(6, "eggs")\nprint(2, "lemons")');
  assert.deepEqual([missed.kind, missed.count, missed.first], ['missing', {missing: 1, extra: 0}, {state: 'missing', want: 'Shopping note', wantLine: 1}]);
  assert.deepEqual(missed.rows.map((row) => [row.state, row.gotLine ?? 0, row.wantLine ?? 0]), [['missing', 0, 1], ['same', 1, 2], ['same', 2, 3]]);
  const middle = checkStep(note, 'print("Shopping note")\nprint(2, "lemons")');
  assert.deepEqual([middle.kind, middle.first.want, middle.first.wantLine], ['missing', '6 eggs', 2]);
  const more = checkStep(note, 'print("My note")\nprint("Shopping note")\nprint(6, "eggs")\nprint(2, "lemons")\nprint("Bye")');
  assert.deepEqual([more.kind, more.count, more.first.got, more.first.gotLine], ['extra', {missing: 0, extra: 2}, 'My note', 1]);
  const changed = checkStep(note, 'print("Shopping note")\nprint(6, "egg")\nprint(2, "lemons")');
  assert.deepEqual([changed.kind, changed.first], ['different', {state: 'changed', got: '6 egg', gotLine: 2, want: '6 eggs', wantLine: 2}]);
  const mixed = checkStep(note, 'print("Shopping list")\nprint(2, "lemons")\nprint("Done")');
  assert.equal(mixed.kind, 'different');
  assert.deepEqual(mixed.rows.map((row) => row.state), ['changed', 'missing', 'same', 'extra']);
  assert.deepEqual(lineUp([], ['a']).map((row) => row.state), ['missing']);
  assert.deepEqual(lineUp(['a', 'b'], ['a', 'b']).map((row) => row.state), ['same', 'same']);
  assert.deepEqual(lineUp(['It’s'], ["It's"]).map((row) => row.state), ['same'], 'Look-alike quotes count as the same line');
  // The other verdicts carry the rows too, so the page can always show the two outputs side by side.
  assert.deepEqual(checkStep(note, 'print("shopping note")\nprint(6, "eggs")\nprint(2, "lemons")').rows.map((row) => row.state), ['changed', 'same', 'same']);
});

test('The checker explains what is wrong in a useful way', () => {
  const step = {kind: 'write', solution: 'print("Good morning")\nprint("Time to code")', mustUse: ['print']};
  const kind = (source, extra = {}) => checkStep({...step, ...extra}, source).kind;
  assert.equal(kind('print("Good morning")\nprint("Time to code")'), 'ok');
  assert.equal(kind('# nothing yet'), 'nothing');
  assert.equal(kind('print("good morning")\nprint("Time to code")'), 'case');
  assert.equal(kind('print("Good  morning")\nprint("Time to code")'), 'spaces');
  assert.equal(kind('print("Good morning")'), 'missing');
  assert.equal(kind('print("Good morning")\nprint("Time to code")\nprint("!")'), 'extra');
  assert.equal(kind('print("Hello")\nprint("Time to code")'), 'different');
  assert.equal(kind('print("Good morning")\nprint("Time to code")   \n\n'), 'ok', 'Spaces at line ends and empty last lines never matter');
  const broken = checkStep(step, 'print("Good morning")\nprnt("Time to code")');
  assert.deepEqual([broken.kind, broken.cases[0].error.line], ['error', 2]);
  assert.match(broken.cases[0].error.message, /Did you mean “print”\?/);
  assert.equal(kind('print("7")', {solution: 'print(3 + 4)', mustUse: ['+']}), 'must-use');
  assert.equal(kind('# 3 + 4\nprint("3 + 4"[0:0] + "7")', {solution: 'print(3 + 4)', mustUse: ['-']}), 'must-use', 'Pieces inside comments do not count');
  assert.equal(usesPiece('print("for")', 'for'), false, 'A word inside a text is not code');
  assert.equal(usesPiece('for i in range(3):\n    print(i)', 'for'), true);
  assert.equal(usesPiece("print(f'{x}')", 'f"'), true);
  assert.equal(usesPiece('print(f"Initials: {first[0]}{last[0]}")', '[0]'), true, 'Code inside the curly brackets of an f-string counts');
  assert.equal(usesPiece('print(f"{total:.2f} for {{x}}")', 'total'), true);
  assert.equal(usesPiece('print(f"{total:.2f} for {{x}}")', 'x'), false);
  assert.equal(usesPiece('print("{name}")', 'name'), false, 'Without the f it is plain text');
  const fn = {kind: 'write', solution: 'def double(n):\n    return n * 2', tests: 'print(double(4))'};
  assert.deepEqual([checkStep(fn, '# nothing yet').kind, checkStep(fn, '# nothing yet').piece], ['no-function', 'double'], 'A missing function is named, not reported as a strange mistake in lines the learner did not write');
  assert.equal(checkStep(fn, 'def duble(n):\n    return n * 2').kind, 'no-function');
  assert.equal(checkStep(fn, 'def double(n):\n    return n + 2').kind, 'different');
  assert.equal(checkStep(fn, 'def double(n):\n    return n * 2').ok, true);
  assert.equal(withTests('def f():\n    return 1\n', {tests: 'print(f())'}), 'def f():\n    return 1\n\nprint(f())');
});

test('Right code is not rejected for what a keyboard did to it, or for showing a question with print()', () => {
  // Phone and Mac keyboards turn plain quotes into curly ones and two hyphens into a dash.
  assert.equal(tidyTyping('print(“Total:”, 5 + 7)'), 'print("Total:", 5 + 7)');
  assert.equal(tidyTyping('name = ‘Ana’'), "name = 'Ana'");
  assert.equal(tidyTyping('x = 5 — 2\u00a0# don’t — touch'), 'x = 5 - 2 # don’t — touch', 'Comments are left as written');
  assert.equal(tidyTyping('print("He said “hi” – twice")'), 'print("He said “hi” – twice")', 'Inside a text opened with a plain quote they are part of the text');
  assert.equal(tidyTyping('a = 1\u200b\nb = „two“'), 'a = 1\nb = "two"');
  const receipt = {kind: 'write', solution: 'print("Shop receipt")\nprint("Total:", 5 + 7)', mustUse: ['+']};
  assert.equal(checkStep(receipt, 'print(“Shop receipt”)\nprint(‘Total:’, 5 + 7)').ok, true);
  assert.deepEqual(printed(trace('print(“It’s fine”)').output), ['It’s fine']);
  assert.equal(checkStep({kind: 'write', solution: 'print("It\'s fine")'}, 'print(“It’s fine”)').ok, true, 'A curly apostrophe in the output equals a plain one');
  // The question may be shown with print() before a bare input(): only the lines after it are compared.
  const greet = {kind: 'write', solution: 'name = input("Name? ")\nprint("Hello,", name)', cases: [{inputs: ['Ana']}, {inputs: ['Bo']}]};
  assert.equal(checkStep(greet, 'print("What is your name?")\nname = input()\nprint("Hello,", name)').ok, true);
  assert.equal(checkStep(greet, 'name = input()\nprint("Hello,", name)').ok, true);
  assert.equal(checkStep(greet, 'print("Hi!")\nname = input("Name? ")\nprint("Hello,", name)').kind, 'extra', 'An extra line that is not a question still counts');
  assert.equal(checkStep(greet, 'print("Name?")\nname = input()\nprint("Hello", name)').ok, false);
  // A function exercise: copying the test calls under the function is fine, each still runs once.
  const adult = {kind: 'write', solution: 'def is_adult(age):\n    return age >= 18', tests: 'print(is_adult(18))\nprint(is_adult(12))', mustUse: ['def', 'return']};
  assert.equal(checkStep(adult, 'def is_adult(age):\n    return age >= 18\n\nprint(is_adult(18))\nprint( is_adult(12) )').ok, true);
  assert.equal(checkStep(adult, 'def is_adult(age):\n    return age >= 18\n\nprint(is_adult(30))').kind, 'own-prints', 'Other prints of the learner are named for what they are');
  assert.equal(checkStep(adult, 'def is_adult(age):\n    return age > 18\nprint(is_adult(18))').kind, 'different');
  assert.equal(usesPiece('print(F"{x}")', 'f"'), true);
  // The same letters from another alphabet: Cyrillic о and а inside Total look right and are not.
  assert.equal(checkStep({kind: 'write', solution: 'print("Total:", 12)'}, 'print("Tоtаl:", 12)').kind, 'letters');
  // A mistake in how the code is written is found before the first line runs, and the page is told so.
  const comma = trace('print("one")\nprint("Total:" 5 + 7)');
  assert.deepEqual([comma.error.before, comma.error.line, comma.output.length, comma.moments.length], [true, 2, 0, 1]);
  assert.equal(trace('print("one")\nprint(two)').error.before, undefined, 'A mistake met while running is not marked');
});

test('A run is kept line by line, with what each line did, the output so far and the memory', () => {
  const run = trace('name = "Ana"\nprint("Hi", name)\ncount = 2\ncount = count + 1');
  assert.equal(run.error, null);
  assert.deepEqual(run.moments.map((moment) => moment.line), [1, 2, 3, 4]);
  assert.deepEqual(run.moments.map((moment) => moment.shown), [0, 1, 1, 1]);
  assert.deepEqual(run.moments[0].vars.map((item) => [item.name, item.value, item.kind]), [['name', "'Ana'", 'text']]);
  assert.deepEqual(run.moments[3].vars.map((item) => [item.name, item.value]), [['name', "'Ana'"], ['count', '3']]);
  const said = run.moments.map((moment, i) => narrate(moment, '', run.moments[i - 1]?.vars || []).map((item) => item.id));
  assert.deepEqual(said, [['assignNew'], ['print'], ['assignNew'], ['assignChange']]);
  for (const id of said.flat()) assert(SAY[id]);
  // A mistake stops the run on its line and keeps what happened before it.
  const bad = trace('print("one")\nprint(two)');
  assert.deepEqual([bad.error.line, bad.moments.at(-1).line, Boolean(bad.moments.at(-1).error), printed(bad.output)], [2, 2, true, ['one']]);
  // A loop that never ends is stopped.
  assert.match(trace('while True:\n    pass').error.message, /too long/);
});

test('input() takes prepared answers, and a program that wants more says so instead of failing', () => {
  const source = 'name = input("Your name? ")\nage = int(input("Your age? "))\nprint(name, age + 1)';
  const full = trace(source, {inputs: ['Ana', '9']});
  assert.equal(full.error, null);
  assert.deepEqual(full.output, [{kind: 'in', prompt: 'Your name? ', answer: 'Ana'}, {kind: 'in', prompt: 'Your age? ', answer: '9'}, {kind: 'out', text: 'Ana 10'}]);
  assert.deepEqual(printed(full.output), ['Ana 10'], 'Questions are not part of what is checked');
  const short = trace(source, {inputs: ['Ana']});
  assert.deepEqual([short.error.id, short.error.line, short.error.values.prompt, short.moments.at(-1).line], ['no-input', 2, 'Your age? ', 2]);
});

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {values, getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value)};
}

test('Progress keeps finished steps, the place in each lesson and exercise code, and survives bad storage', () => {
  assert.equal(freshPython().pieces, true, 'The piece-by-piece box starts switched on');
  for (const raw of [null, '{', '[]', JSON.stringify({version: 9})]) assert.deepEqual(loadPython(memoryStorage(raw === null ? {} : {[PYTHON_KEY]: raw})), freshPython());
  assert.deepEqual(loadPython({getItem() { throw new Error('blocked'); }}), freshPython());
  const state = freshPython(), [first, second] = lessons, write = first.steps.findIndex((step) => step.kind === 'write'), learn = first.steps.findIndex((step) => step.kind === 'learn');
  assert.equal(nextLesson(state), first);
  assert.equal(markDone(state, first, 2), true); assert.equal(markDone(state, first, 2), false); markDone(state, first, 0);
  assert.deepEqual(state.done[first.id], [0, 2]);
  state.done[first.id].push(99, -1, 2); state.done.unknown = [0];
  state.at[first.id] = first.steps.length; state.at[second.id] = 999; state.started = true; state.last = second.id; state.pieces = false;
  state.code[codeKey(first, write)] = 'print(1)'; state.code[codeKey(first, learn)] = 'print(2)'; state.code['unknown:0'] = 'x'; state.code[codeKey(second, second.steps.findIndex((step) => step.kind === 'write'))] = 'x'.repeat(5000);
  const storage = memoryStorage();
  assert.equal(savePython(storage, state), true);
  const loaded = loadPython(storage);
  assert.deepEqual(loaded.done[first.id], [0, 2]);
  assert.equal(loaded.pieces, false, 'Hiding the piece-by-piece box is remembered');
  assert.deepEqual(loaded.at, {[first.id]: first.steps.length});
  assert.deepEqual(loaded.code, {[codeKey(first, write)]: 'print(1)'}, 'Only exercise code of a sensible size is kept');
  assert.deepEqual([stepsDone(loaded, first), lessonDone(loaded, first), allDone(loaded), lessonsDone(loaded)], [2, false, 2, 0]);
  assert.equal(nextLesson(loaded), second, 'Continue goes to the lesson opened last');
  first.steps.forEach((step, i) => markDone(loaded, first, i)); loaded.last = first.id;
  assert.equal(nextLesson(loaded), second, 'A finished lesson sends you on to the next open one');
  assert.equal(savePython({setItem() { throw new Error('full'); }}, state), false);
});
