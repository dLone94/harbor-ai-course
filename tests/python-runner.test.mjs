import test from 'node:test';
import assert from 'node:assert/strict';
import {PyError, compile, execute, format, repr, MESSAGES, KEYWORDS, BUILTINS} from '../python/runner.js';

// A yielded step without the memory snapshot every step carries.
const plain = ({vars, depth, fn, ...rest}) => rest;
// Compile and run to the end. `commands` are host functions; every call to one is recorded.
// `steps` are the lines and host commands, `events` say what each line did.
function run(source, commands = {}, options = {}) {
  const printed = [], calls = [], steps = [], events = [];
  const host = {print: (text) => { printed.push(text); }};
  for (const [name, command] of Object.entries(commands)) {
    host[name] = (...args) => { calls.push([name, ...args]); return command(...args); };
  }
  for (const step of execute(compile(source), {commands: host, ...options})) (step.event ? events : steps).push(plain(step));
  return {printed, steps, calls, events};
}
const out = (source, commands) => run(source, commands).printed;

// A thrown message must be exactly its template with the {placeholders} filled in.
function matchesTemplate(error) {
  const parts = MESSAGES[error.id].split(/\{\w+\}/).map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return new RegExp(`^${parts.join('.+')}$`, 's').test(error.message) && !/undefined|\{\w+\}/.test(error.message);
}
const asserted = new Set();   // every id checked by fails(), so the last test can prove none was forgotten
function fails(action, id, line, text) {
  asserted.add(id);
  assert.throws(typeof action === 'string' ? () => run(action) : action, (error) => {
    assert(error instanceof PyError, `expected a PyError, got ${error}`);
    assert.equal(error.id, id, error.message);
    assert.equal(error.line, line, `line of ${id}`);
    assert(matchesTemplate(error), `"${error.message}" is not built from the ${id} template`);
    if (text) assert.equal(error.message, text);
    return true;
  });
}
const robot = ['move', 'turn_left', 'collect', 'star_here', 'path_ahead'];

test('arithmetic and precedence', () => {
  assert.deepEqual(out('print(1 + 2 * 3)\nprint((1 + 2) * 3)\nprint(10 - 4 - 3)\nprint(2 * 3 % 4)'), ['7', '9', '3', '2']);
  assert.deepEqual(out('print(7 // 2, -7 // 2, 7 % 3, -7 % 3, 7 % -3)'), ['3 -4 1 2 -2']);
  assert.deepEqual(out('print(-3 + 5, - -2, -(2 + 3) * 2, 2 - -2)'), ['2 2 -10 4']);
  assert.deepEqual(out('print(1.5 + 1.5, 0.5 * 4, 2.5 * 2 + 0.25)'), ['3.0 2.0 5.25']);
  assert.deepEqual(out('print(abs(-4), abs(2.5), min(3, 1, 2), max(3, 1, 2), min([4, 2, 9]), max("bca"))'), ['4 2.5 1 3 2 c']);
  assert.deepEqual(out('print(int("42") + 1, int(" -7 "), int(3.9), int(-3.9), str(5) + "!", int(True))'), ['43 -7 3 -3 5! 1']);
});

test('comparisons, including chains and mixed kinds', () => {
  assert.deepEqual(out('print(1 < 2, 2 <= 2, 3 > 4, 4 >= 5, 1 == 1.0, 1 != 2)'), ['True True False False True True']);
  assert.deepEqual(out('x = 3\nprint(0 < x < 5, 0 < x < 2, 5 > x == 3)'), ['True False True']);
  assert.deepEqual(out('print("a" < "b", "apple" == "apple", "1" == 1, "1" != 1, None == None, True == 1)'), ['True True False True True True']);
});

test('strings: concat, repeat, index, len, in, escapes', () => {
  assert.deepEqual(out('s = "ab" + \'cd\'\nprint(s, s * 2, 3 * "x", "x" * 0, len(s))'), ['abcd abcdabcd xxx  4']);
  assert.deepEqual(out('s = "robot"\nprint(s[0], s[4], s[-1], s[-5])'), ['r t t r']);
  assert.deepEqual(out('print("bo" in "robot", "x" in "robot", "x" not in "robot", "" in "a")'), ['True False True True']);
  assert.deepEqual(out('print("a\\nb")\nprint("say \\"hi\\"", \'it\\\'s\', "back\\\\slash", "it\'s")'), ['a\nb', 'say "hi" it\'s back\\slash it\'s']);
  assert.deepEqual(out('print(len("🌟⭐"), "🌟⭐"[0])\nfor c in "🌟⭐":\n    print(c)'), ['2 🌟', '🌟', '⭐']);
  assert.deepEqual(out('print("# not a comment")  # a comment'), ['# not a comment']);
});

test('variables and augmented assignment', () => {
  assert.deepEqual(out('x = 5\nx += 3\nprint(x)\nx -= 2\nprint(x)\nx *= 4\nprint(x)\nx //= 5\nprint(x)\nx %= 3\nprint(x)'), ['8', '6', '24', '4', '1']);
  assert.deepEqual(out('name = "Py"\nname += "thon"\nprint(name)\nétoile = 2\n_x1 = étoile * 2\nprint(_x1)'), ['Python', '4']);
  assert.deepEqual(out('a = [1, 2]\na[0] += 10\na[-1] *= 3\na += [7]\nprint(a)'), ['[11, 6, 7]']);
});

test('if / elif / else', () => {
  const pick = (n) => out(`x = ${n}\nif x < 0:\n    print("neg")\nelif x == 0:\n    print("zero")\nelif x < 10:\n    print("small")\nelse:\n    print("big")\nprint("end")`);
  assert.deepEqual(pick(-1), ['neg', 'end']);
  assert.deepEqual(pick(0), ['zero', 'end']);
  assert.deepEqual(pick(5), ['small', 'end']);
  assert.deepEqual(pick(50), ['big', 'end']);
  assert.deepEqual(out('if 0:\n    print("no")\nif "":\n    print("no")\nif []:\n    print("no")\nif None:\n    print("no")\nif [0]:\n    print("yes")\nif "0":\n    print("yes")'), ['yes', 'yes']);
});

test('while with break and continue', () => {
  assert.deepEqual(out('n = 0\nwhile n < 3:\n    n += 1\nprint(n)'), ['3']);
  assert.deepEqual(out('n = 0\nwhile True:\n    n += 1\n    if n == 2:\n        continue\n    if n > 4:\n        break\n    print(n)\nprint("out")'), ['1', '3', '4', 'out']);
});

test('for over range (1, 2 and 3 arguments), list and text', () => {
  assert.deepEqual(out('for i in range(3):\n    print(i)'), ['0', '1', '2']);
  assert.deepEqual(out('for i in range(2, 5):\n    print(i)'), ['2', '3', '4']);
  assert.deepEqual(out('print(list(range(1, 10, 3)), list(range(5, 0, -2)), list(range(0)), list(range(3, 1)), list(range(-2)))'), ['[1, 4, 7] [5, 3, 1] [] [] []']);
  assert.deepEqual(out('for w in ["a", "b"]:\n    print(w)\nfor c in "hi":\n    print(c)\nfor n in []:\n    print("never")'), ['a', 'b', 'h', 'i']);
  assert.deepEqual(out('for i in range(10):\n    if i == 1:\n        continue\n    if i == 4:\n        break\n    print(i)\nprint(i)'), ['0', '2', '3', '4']);
});

test('nested loops', () => {
  assert.deepEqual(out('for a in range(2):\n    for b in range(2):\n        print(a, b)'), ['0 0', '0 1', '1 0', '1 1']);
  assert.deepEqual(out('for a in range(3):\n    b = 0\n    while True:\n        b += 1\n        if b > a:\n            break\n    print(a, b)'), ['0 1', '1 2', '2 3']);
});

test('functions: parameters, return values, recursion, scope', () => {
  assert.deepEqual(out('def add(a, b):\n    return a + b\nprint(add(2, 3), add("a", "b"))'), ['5 ab']);
  assert.deepEqual(out('def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\nprint(fact(5), fact(10))'), ['120 3628800']);
  assert.deepEqual(out('def nothing():\n    pass\ndef early(n):\n    if n:\n        return\n    print("late")\nprint(nothing(), early(1))\nearly(0)'), ['None None', 'late']);
  // Assignment inside a function makes a local; reading falls back to the globals.
  assert.deepEqual(out('x = 1\ny = 10\ndef f():\n    x = 5\n    return x + y\nprint(f(), x)'), ['15 1']);
  assert.deepEqual(out('def f(n):\n    n = n + 1\n    return n\nn = 1\nprint(f(n), n)'), ['2 1']);
  // return leaves the loops it is inside.
  assert.deepEqual(out('def first_big(items):\n    for item in items:\n        while True:\n            if item > 2:\n                return item\n            break\n    return -1\nprint(first_big([1, 5, 9]), first_big([1]))'), ['5 -1']);
  // A def may replace a host command or a built-in.
  assert.deepEqual(out('def move():\n    print("mine")\ndef len(x):\n    return 99\nmove()\nprint(len("a"))', {move: () => {}}), ['mine', '99']);
});

test('lists: index, negative index, assignment, append, len, equality, in', () => {
  assert.deepEqual(out('a = [1, 2, 3]\nprint(a[0], a[2], a[-1], a[-3], len(a), len([]))'), ['1 3 3 1 3 0']);
  assert.deepEqual(out('a = [1, 2, 3]\na[1] = "two"\na[-1] = [9]\nprint(a)\nprint(a[2][0])'), ["[1, 'two', [9]]", '9']);
  assert.deepEqual(out('a = []\nfor i in range(3):\n    a.append(i * i)\nprint(a, a.append(7), len(a))'), ['[0, 1, 4, 7] None 4']);
  assert.deepEqual(out('print([1, [2, "x"]] == [1, [2, "x"]], [1, 2] == [1, 3], [1] != [1], [1, 2] == [1], [1] == 1)'), ['True False False False False']);
  assert.deepEqual(out('a = [1, "b", [3]]\nprint(2 in a, "b" in a, [3] in a, 1 not in a, "x" not in a)'), ['False True True False True']);
  assert.deepEqual(out('print([1] + [2, 3], [0] * 3, [\n    1,\n    2,\n])'), ['[1, 2, 3] [0, 0, 0] [1, 2]']);
  assert.deepEqual(out('a = [1]\nb = a\nb.append(2)\nprint(a)'), ['[1, 2]']);   // one list, two names
});

test('format shows every kind of value the way print does', () => {
  assert.equal(format(true), 'True');
  assert.equal(format(false), 'False');
  assert.equal(format(null), 'None');
  assert.equal(format(undefined), 'None');
  assert.equal(format(7), '7');
  assert.equal(format(-3), '-3');
  assert.equal(format(7.0), '7');
  assert.equal(format(2.5), '2.5');
  assert.equal(format('hi there'), 'hi there');
  assert.equal(format(''), '');
  assert.equal(format([]), '[]');
  assert.equal(format([1, 'a', true]), "[1, 'a', True]");
  assert.equal(format([1, [2.5, ['x', null]], false]), "[1, [2.5, ['x', None]], False]");
  assert.equal(format(["it's", 'a\nb']), `["it's", 'a\\nb']`);
  assert.deepEqual([1, 'a'].map(format), ['1', 'a']);   // safe as a map callback
  assert.deepEqual(out('a = [1]\na.append(a)\nprint(a)\nprint()\nprint("a", 1, True, None, [2])'), ['[1, [...]]', '', 'a 1 True None [2]']);
});

test('and / or / not short-circuit and return their operands', () => {
  assert.deepEqual(out('print(1 and 2, 0 and 2, 0 or "x", 3 or 4, None or 0, not 0, not "a", not not [])'), ['2 0 x 3 0 True False False']);
  assert.deepEqual(out('print(True or False and False, not True or True, not 1 == 2)'), ['True True True']);
  const {printed, calls} = run('print(yes() or boom(), no() and boom(), no() or yes(), yes() and no())', {yes: () => true, no: () => false, boom: () => { throw new Error('must not run'); }});
  assert.deepEqual(printed, ['True False True False']);
  assert.deepEqual(calls.map(([name]) => name), ['yes', 'no', 'no', 'yes', 'yes', 'no']);
});

test('comments, blank lines, tabs and Windows line endings', () => {
  assert.deepEqual(out('# start\n\nx = 1  # one\n\n   \n    # a comment pushed in\nif x:\n    # inside\n\n    print("ok")\n# end\n'), ['ok']);
  assert.deepEqual(out('if True:\n\tprint("tab")\n    print("spaces")'), ['tab', 'spaces']);   // a tab counts as 4 spaces
  assert.deepEqual(out('x = 2\r\nif x:\r\n    print(x)\r\n'), ['2']);
  assert.deepEqual(run('').steps, []);
  assert.deepEqual(run('\n# nothing\n').steps, []);
});

test('host commands: arguments, results in conditions, events', () => {
  let stars = 2;
  const {printed, calls, steps} = run('move(2, "fast")\nwhile star_here():\n    collect()\nif not path_ahead():\n    turn_left()\nprint(count() + 1)', {
    move: () => {}, star_here: () => stars > 0, collect: () => { stars -= 1; }, path_ahead: () => false, turn_left: () => 'left', count: () => 41,
  });
  assert.deepEqual(calls, [['move', 2, 'fast'], ['star_here'], ['collect'], ['star_here'], ['collect'], ['star_here'], ['path_ahead'], ['turn_left'], ['count']]);
  assert.deepEqual(printed, ['42']);
  assert.deepEqual(steps[1], {line: 1, command: 'move', args: [2, 'fast'], result: null});
  assert.deepEqual(steps.find((step) => step.command === 'turn_left'), {line: 5, command: 'turn_left', args: [], result: 'left'});
  assert.deepEqual(steps.find((step) => step.command === 'star_here'), {line: 2, command: 'star_here', args: [], result: true});
});

test('a host PyError keeps its message and gets the line of the statement', () => {
  const wall = () => { throw new PyError('Ouch! There is a wall.'); };
  const caught = (source) => { try { run(source, {move: wall}); } catch (error) { return error; } return null; };
  let error = caught('x = 1\n\nif x:\n    move()');
  assert(error instanceof PyError);
  assert.deepEqual([error.message, error.line, error.id], ['Ouch! There is a wall.', 4, null]);
  error = caught('def go():\n    move()\nx = 1\ngo()');
  assert.equal(error.line, 2);
  // Other host exceptions pass through untouched.
  assert.throws(() => run('move()', {move: () => { throw new TypeError('host bug'); }}), TypeError);
});

test('print works without a host print and always yields an event', () => {
  const steps = [...execute(compile('print("a", 1)\nprint([1, "b"])'))].filter((step) => !step.event).map(plain);
  assert.deepEqual(steps, [{line: 1}, {line: 1, command: 'print', args: ['a 1']}, {line: 2}, {line: 2, command: 'print', args: ["[1, 'b']"]}]);
});

test('the yielded step sequence of a small program', () => {
  const {steps} = run('x = 2\nwhile x > 0:\n    move()\n    x -= 1\nprint("done")', {move: () => {}});
  const move = {line: 3, command: 'move', args: [], result: null};
  assert.deepEqual(steps, [
    {line: 1}, {line: 2}, {line: 3}, move, {line: 4}, {line: 2}, {line: 3}, move, {line: 4}, {line: 2},
    {line: 5}, {line: 5, command: 'print', args: ['done']},
  ]);
  // for shows its header once per round; if / elif show each check they make; def and pass are steps too.
  const lines = (source) => run(source).steps.filter((step) => !step.command).map((step) => step.line);
  assert.deepEqual(lines('for i in range(3):\n    pass\nx = 1'), [1, 2, 1, 2, 1, 2, 3]);
  assert.deepEqual(lines('for i in range(0):\n    pass\nx = 1'), [1, 3]);
  assert.deepEqual(lines('x = 2\nif x == 1:\n    pass\nelif x == 2:\n    pass\nelse:\n    pass'), [1, 2, 4, 5]);
  assert.deepEqual(lines('def hop():\n    return 1\n\nx = hop()\ny = 2'), [1, 4, 2, 5]);
  // The generator can be advanced one step at a time and returns normally at the end.
  const walk = execute(compile('x = 1\ny = 2'));
  const lineOnly = (result) => ({value: plain(result.value), done: result.done});
  assert.deepEqual(lineOnly(walk.next()), {value: {line: 1}, done: false});
  assert.equal(walk.next().value.event, 'assign');
  assert.deepEqual(lineOnly(walk.next()), {value: {line: 2}, done: false});
  assert.equal(walk.next().value.event, 'assign');
  const end = walk.next();
  assert.equal(end.done, true);
  assert.deepEqual(end.value.vars.map((item) => [item.name, item.value, item.kind, item.scope]), [['x', '1', 'number', 'global'], ['y', '2', 'number', 'global']]);
});

test('step limit and recursion limit', () => {
  fails('x = 0\nwhile True:\n    x += 1', 'too-long', 3);
  fails(() => run('a = 1\nb = 2\nc = 3', {}, {maxSteps: 2}), 'too-long', 3);
  assert.equal(run('a = 1\nb = 2\nc = 3', {}, {maxSteps: 3}).steps.length, 3);
  fails('def down(n):\n    down(n + 1)\ndown(0)', 'too-deep', 2);
  const nested = (depth) => `def down(n):\n    if n > 1:\n        down(n - 1)\ndown(${depth})`;
  assert.doesNotThrow(() => run(nested(60)));
  fails(nested(61), 'too-deep', 3);
  // Runaway data is stopped too, not only runaway loops.
  fails('print(range(10001))', 'too-long', 1);
  assert.equal(run('print(len(range(10000)))').printed[0], '10000');
  fails('s = "ab"\nfor i in range(40):\n    s = s + s', 'too-long', 3);
  fails('x = [0] * 20000', 'too-long', 1);
});

test('names are checked before the program runs when the host commands are given', () => {
  const check = (source) => () => compile(source, {names: robot});
  fails(check('move()\nmov()'), 'unknown-name-hint', 2, 'I don’t know the name “mov”. Did you mean “move”?');
  fails(check('turn_lef()'), 'unknown-name-hint', 1, 'I don’t know the name “turn_lef”. Did you mean “turn_left”?');
  fails(check('Print("x")'), 'unknown-name-hint', 1, 'I don’t know the name “Print”. Did you mean “print”?');
  fails(check('pirnt("x")'), 'unknown-name-hint', 1, 'I don’t know the name “pirnt”. Did you mean “print”?');
  fails(check('x = true'), 'unknown-name-hint', 1, 'I don’t know the name “true”. Did you mean “True”?');
  fails(check('x = 1\nwhile x != none:\n    pass'), 'unknown-name-hint', 2, 'I don’t know the name “none”. Did you mean “None”?');
  fails(check('steps = 3\nmove()\nprint(stesp)'), 'unknown-name-hint', 3, 'I don’t know the name “stesp”. Did you mean “steps”?');
  fails(check('def hop():\n    move()\nhopp()'), 'unknown-name-hint', 3, 'I don’t know the name “hopp”. Did you mean “hop”?');
  fails(check('move()\ndance()'), 'unknown-name', 2, 'I don’t know the name “dance”. If it is meant as text, put quotes around it. If it is a variable, give it a value on an earlier line.');
  fails(check('print(i)'), 'unknown-name', 1);   // short names get no far-fetched guess
  fails(check('move()\nmove'), 'needs-brackets', 2, 'To run a command, add brackets: move()');
  fails(check('while path_ahead:\n    move()'), 'needs-brackets', 1);
  fails(check('def hop():\n    move()\nhop'), 'needs-brackets', 3);
  fails(check('print "hello"'), 'needs-brackets', 1, 'To run a command, add brackets: print()');
  // Fine programs pass: names defined anywhere in the program count, and so do host commands.
  assert.doesNotThrow(check('def hop(n):\n    for i in range(n):\n        move()\n    return total\ntotal = 0\nhop(2)\nif star_here():\n    collect()'));
  assert.doesNotThrow(() => compile('print(len("x"))', {names: []}));
  // Without the host names nothing can be judged up front, so the same typo is found while running.
  assert.doesNotThrow(() => compile('move()\nmov()'));
  let moves = 0;
  fails(() => run('move()\nmov()', {move: () => { moves += 1; }}), 'unknown-name-hint', 2);
  assert.equal(moves, 1);
});

test('every friendly message: errors found before running', () => {
  fails('move()\n    move()', 'indent-unexpected', 2);
  fails('  x = 1', 'indent-unexpected', 1);
  fails('for i in range(3):\nprint(i)', 'indent-expected', 2);
  fails('x = 1\nif x:', 'indent-expected', 2);   // nothing follows: point at the header
  fails('if True:\n    x = 1\n  y = 2', 'indent-mismatch', 3);
  for (const header of ['if True', 'while True', 'for i in range(3)', 'def hop()']) fails(`x = 1\n${header}\n    pass`, 'missing-colon', 2);
  fails('if True:\n    pass\nelif False\n    pass', 'missing-colon', 3);
  fails('if True:\n    pass\nelse\n    pass', 'missing-colon', 3);
  fails('x = 1\nprint((x + 2)\ny = 2', 'unclosed-bracket', 2);
  fails('a = [1, 2\nprint(a)', 'unclosed-bracket', 1);
  fails('x = 1\nprint("hi)\ny = 2', 'unclosed-string', 2);
  fails("x = 'it", 'unclosed-string', 1);
  fails('x = 3 $ 4', 'bad-symbol', 1, 'I don’t understand the symbol “$”.');
  fails('x = 1\nx = 3 ! 4', 'bad-symbol', 2);
  fails('x = 1\n= 4', 'unexpected', 2, 'I didn’t expect “=” here.');
  fails('* 3', 'unexpected', 1);
  fails('import turtle', 'no-import', 1);
  fails('x = 1\nfrom math import pi', 'no-import', 2);
  fails(`x = 1\ny = ${'('.repeat(500)}1${')'.repeat(500)}`, 'unexpected', 2);   // absurd nesting is refused, not crashed on
  fails('x = 3 +', 'incomplete', 1);
  fails('x = 1\nx =', 'incomplete', 2);
  fails('x = 1\nif x = 1:\n    pass', 'assign-in-check', 2);
  fails('x = 1\nwhile x = 1:\n    pass', 'assign-in-check', 2);
  fails('x = 1\nelse:\n    pass', 'else-alone', 2, '“else” needs an “if” just above it, lined up the same.');
  fails('if True:\n    pass\n    elif False:\n        pass', 'else-alone', 3, '“elif” needs an “if” just above it, lined up the same.');
  fails('x = 1\nreturn x', 'return-outside', 2);
  fails('for i in range(2):\n    return', 'return-outside', 2);
  fails('x = 1\nbreak', 'loop-word-outside', 2, '“break” only works inside a loop.');
  fails('if True:\n    continue', 'loop-word-outside', 2, '“continue” only works inside a loop.');
  fails('while True:\n    def f():\n        break', 'loop-word-outside', 3);
  for (const header of ['for i range(3):', 'for in range(3):', 'for i in:', 'for i = 0:', 'for 3 in x:']) fails(`x = 1\n${header}\n    pass`, 'for-form', 2);
  for (const header of ['def hop:', 'def (a):', 'def hop(a b):', 'def hop(1):', 'def hop', 'def hop() x:']) fails(`x = 1\n${header}\n    pass`, 'def-form', 2);
  // Only what Python itself refuses after a colon: a statement with a block of its own.
  fails('if True: if True: pass', 'same-line', 1);
  for (const inner of ['while x: pass', 'for i in range(2): pass', 'def f(): pass']) fails(`x = 1\nif x: ${inner}`, 'same-line', 2);
  fails('a = []\nprint(a.length)', 'unknown-dot', 2, 'I don’t know “.length” for this value.');
  fails('a = "x"\nprint(a.shout())', 'unknown-dot', 2);
  fails('a = []\na.append', 'needs-brackets', 2, 'To run a command, add brackets: append()');
  fails('a = []\na.append(1, 2)', 'arg-count', 2, 'append() needs 1 inside its brackets, but got 2.');
  fails('print\nx = 1', 'needs-brackets', 1);
  assert.deepEqual(run('x = 1\nx\n"just text"\n3').steps.length, 4);   // a bare value is allowed
});

test('common slips say what is missing and where', () => {
  // A missing comma inside brackets (the learner's own case comes first).
  fails('print("Total:" 5 + 7)', 'missing-comma', 1, 'Something is missing between "Total:" and 5. Inside brackets, two things need a comma between them, like this: "Total:", 5');
  fails('name = "Ana"\nage = 9\nprint(name "is" age)', 'missing-comma', 3, 'Something is missing between name and "is". Inside brackets, two things need a comma between them, like this: name, "is"');
  fails('x = [1 2]', 'missing-comma', 1);
  fails('d = {"a": 1 "b": 2}', 'missing-comma', 1);
  fails('def greet(name, n):\n    pass\ngreet("Ana" 5)', 'missing-comma', 3);
  fails('print(len("abc") (1))', 'missing-comma', 1);
  fails('print("a very long text that goes on" 5)', 'missing-comma', 1, 'Something is missing between "a very long text th… and 5. Inside brackets, two things need a comma between them, like this: "a very long text th…, 5');
  // Two values in a row outside brackets.
  fails('x = 3 4', 'two-values', 1, 'Python does not know what to do with 4 right after 3. A sign such as + or a comma may be missing between them.');
  fails('price = 2\namount = 3\ntotal = price amount', 'two-values', 3, 'Python does not know what to do with amount right after price. A sign such as + or a comma may be missing between them.');
  fails('x = 3 "hi"', 'two-values', 1);
  fails('x = 2\nprint(2x)', 'two-values', 2);
  // Two instructions on one line.
  fails('print("a") print("b")', 'own-line', 1, 'Each instruction needs its own line. Start a new line before print.');
  fails('x = 1 y = 2', 'own-line', 1, 'Each instruction needs its own line. Start a new line before y.');
  fails('x = 9\nif x > 5 print(x)', 'own-line', 2);
  // Names.
  fails('my name = "Ana"', 'name-space', 1, 'A name cannot have a space in it. Join the words with an underscore: my_name');
  fails('x = 1\ntotal price now = 5', 'name-space', 2, 'A name cannot have a space in it. Join the words with an underscore: total_price_now');
  fails('1x = 5', 'number-name', 1, 'A name cannot start with a digit. Put a letter first, for example: x1');
  fails('x = 1\n2nd_place = "Bo"', 'number-name', 2, 'A name cannot start with a digit. Put a letter first, for example: place_2');
  fails('x = 1\n5 = x', 'value-on-left', 2, 'The name goes on the left of the = sign and the value on the right. Try it the other way round.');
  fails('"Ana" = name', 'value-on-left', 1);
  fails('x = 1\nx + 1 = y', 'value-on-left', 2);
  // Brackets and quotes.
  fails('x = 1\nprint("a"))', 'extra-bracket', 2, 'There is one closing bracket “)” too many here, or its opening bracket is missing.');
  fails('x = 5)', 'extra-bracket', 1);
  fails(']', 'extra-bracket', 1, 'There is one closing bracket “]” too many here, or its opening bracket is missing.');
  fails("x = 1\nprint('It's fine')", 'quote-inside', 2, 'This text has the same quote mark inside it as around it, so it ends too early. Put the other kind of quote marks around it.');
  fails("name = 'O'Brien'", 'quote-inside', 1);
  fails("print('It's Bob's')", 'quote-inside', 1);
  fails('print("He said "hi" to me")', 'quote-inside', 1);
  assert.deepEqual(out(`print("It's fine", 'say "hi"')`), [`It's fine say "hi"`]);
  // Python words.
  fails('x = 9\nif x < 5:\n    pass\nelse if x > 5:\n    pass', 'else-if', 4, 'Python writes “else if” as one word: elif');
  fails('x = 1\nwhlie x < 5:\n    x += 1', 'word-typo', 2, 'I don’t know the word “whlie”. Did you mean “while”?');
  fails('fro i in range(3):\n    print(i)', 'word-typo', 1, 'I don’t know the word “fro”. Did you mean “for”?');
  fails('if True:\n    pass\nesle:\n    pass', 'word-typo', 3, 'I don’t know the word “esle”. Did you mean “else”?');
  for (const word of ['elfi', 'eilf']) fails(`x = 1\nif x > 5:\n    pass\n${word} x:\n    pass`, 'word-typo', 4, `I don’t know the word “${word}”. Did you mean “elif”?`);
  fails('def f(x):\n    retrun x', 'word-typo', 2, 'I don’t know the word “retrun”. Did you mean “return”?');
  fails('dfe f():\n    pass', 'word-typo', 1, 'I don’t know the word “dfe”. Did you mean “def”?');
  fails('x = 3\nfi x > 2:\n    pass', 'word-typo', 2, 'I don’t know the word “fi”. Did you mean “if”?');
  fails('improt math', 'word-typo', 1, 'I don’t know the word “improt”. Did you mean “import”?');
  fails('while True:\n    brek', 'word-typo', 2, 'I don’t know the word “brek”. Did you mean “break”?');
  // Names the program knows are never taken for a misspelled word, and the rare leftovers still say where.
  assert.deepEqual(out('fo = 3\nfo\nprint(fo)'), ['3']);
  assert.doesNotThrow(() => compile('weeks: int = 8\nname: str\nfo: float = 1.5\nprint(weeks, fo)', {names: []}));   // a note about the kind is not a slip
  fails('x = 5 +* 3', 'unexpected-after', 1, 'I did not expect * right after +. Check what is missing between them.');
  fails('x = 1\nprint(,)', 'unexpected-after', 2, 'I did not expect , right after (. Check what is missing between them.');
});

test('every friendly message: errors found while running', () => {
  const host = (source, id, line, text) => fails(() => run(source, {move: () => {}}), id, line, text);
  host('x = 1\nmove', 'needs-brackets', 2, 'To run a command, add brackets: move()');
  host('def hop():\n    move()\nif hop:\n    pass', 'needs-brackets', 3);
  host('x = 1\nprint(zzz)', 'unknown-name', 2, 'I don’t know the name “zzz”. If it is meant as text, put quotes around it. If it is a variable, give it a value on an earlier line.');
  host('x = 1\ny += 1', 'unknown-name', 2);
  host('mov()', 'unknown-name-hint', 1, 'I don’t know the name “mov”. Did you mean “move”?');
  host('MOVE()', 'unknown-name-hint', 1);
  host('def hop():\n    counter = 1\nhop()\nprint(counter)', 'unknown-name', 4);   // locals end with their function
  host('x = 3\nx()', 'not-a-command', 2, '“x” is not a command, so it can’t be used with ( ).');
  host('def hop():\n    pass\nhop(1)', 'takes-nothing', 3, 'hop() takes nothing inside its brackets.');
  host('def hop(a, b):\n    pass\nhop(1)', 'arg-count', 3, 'hop() needs 2 inside its brackets, but got 1.');
  host('x = len()', 'arg-count', 1, 'len() needs 1 inside its brackets, but got 0.');
  host('x = range(1, 2, 3, 4)', 'arg-count', 1, 'range() needs 3 inside its brackets, but got 4.');
  host('x = 1\nprint("a" + x)', 'type-add', 2);
  host('print(1 + "a")', 'type-add', 1);
  host('x = [1] - 1', 'type-op', 1, 'You can’t use “-” with these two values.');
  host('x = "a" * "b"', 'type-op', 1);
  host('x = "a" * 1.5', 'type-op', 1);
  host('x = -"a"', 'type-op', 1);
  host('x = 3 in 5', 'type-op', 1, 'You can’t use “in” with these two values.');
  host('x = 0\nprint(5 // x)', 'divide-zero', 2);
  host('print(5 % 0)', 'divide-zero', 1);
  host('a = [1, 2, 3]\nprint(a[3])', 'bad-index', 2, 'There is no item number 3. This list or text has only 3, and counting starts at 0.');
  host('a = [1, 2, 3]\na[-4] = 0', 'bad-index', 2, 'There is no item number -4. This list or text has only 3, and counting starts at 0.');
  host('print("abc"[1.5])', 'bad-index', 1);
  host('x = 5\nprint(x[0])', 'not-indexable', 2);
  host('x = None\nx[0] = 1', 'not-indexable', 2);
  host('s = "abc"\ns[0] = "x"', 'text-fixed', 2);
  host('x = 1\nfor i in 5:\n    pass', 'not-loopable', 2);
  host('x = range(1.5)', 'whole-numbers', 1, 'range() needs whole numbers.');
  host('x = range("3")', 'whole-numbers', 1);
  host('x = 1\ny = int("abc")', 'bad-int', 2, 'int() can’t turn “abc” into a number.');
  host('y = int("3.5")', 'bad-int', 1);
  host('y = int([1])', 'bad-int', 1, 'int() can’t turn “[1]” into a number.');
  host('x = 1\nif "a" < x:\n    pass', 'compare-mixed', 2, 'You can’t compare text with a number using “<”.');
  host('print(max(1, "a"))', 'compare-mixed', 1);
  host('x = 5\nx.append(1)', 'unknown-dot', 2, 'I don’t know “.append” for this value.');
  host('x = len(5)', 'bad-value', 1, 'len() can’t use this value.');
  host('x = abs("a")', 'bad-value', 1);
  host('x = min([])', 'bad-value', 1);
  host('x = range(1, 5, 0)', 'bad-value', 1);
  // An error inside a function reports the line inside it; after the call, the caller's line again.
  host('def bad():\n    return 1 // 0\nx = 1\nbad()', 'divide-zero', 2);
  host('def one():\n    return 1\n\nx = one() + "a"', 'type-add', 4);
  // The command before the mistake has already run: errors while running stop the robot mid-way.
  let moves = 0;
  fails(() => run('move()\nmove()\nx = 1 // 0\nmove()', {move: () => { moves += 1; }}), 'divide-zero', 3);
  assert.equal(moves, 2);
  // A misspelled command is noticed before its arguments are worked out.
  fails(() => run('mov(move())', {move: () => { moves += 1; }}), 'unknown-name-hint', 1);
  assert.equal(moves, 2);
});

// ---- Everyday Python for the course: every expected line below is what Python 3 prints ----
test('decimal numbers and true division print the way Python prints them', () => {
  assert.deepEqual(out('print(7 / 2, 6 / 2, 3.0, 2 + 1.5, 2 * 3.0, 7 // 2, 7.0 // 2, 10 % 3, 2 ** 3, -2 ** 2, 0.1 + 0.2)'), ['3.5 3.0 3.0 3.5 6.0 3 3.0 1 8 -4 0.30000000000000004']);
  assert.deepEqual(out('print(int(3.9), int("42"), float("2.5"), float(3), round(3.14159, 2), round(2.5), round(3.5), round(7.0), True + 1)'), ['3 42 2.5 3.0 3.14 2 4 7 2']);
  assert.deepEqual(out('print(10 / 3, round(10 / 3, 2), 2.5 * 2, round(7.8), 2 ** 0.5, 2 ** -1, 1e3)'), ['3.3333333333333335 3.33 5.0 8 1.4142135623730951 0.5 1000.0']);
  assert.deepEqual(out('x = 7\nx /= 2\nprint(x)\nx **= 2\nprint(x)\nprint(2 ** 3 ** 2, 15 / 3 * 2, 1 / 3 + 1 / 3)'), ['3.5', '12.25', '512 10.0 0.6666666666666666']);
  assert.deepEqual(out('print(3 == 3.0, 5 if 2 > 1 else 6, bool(0), bool(""), bool("a"), bool([]), abs(-2.5))'), ['True 5 False False True False 2.5']);
  fails('print(1 / 0)', 'divide-zero', 1);
  fails('x = 1\nprint(x // 0)', 'divide-zero', 2);
  fails('print(5 % 0)', 'divide-zero', 1);
  fails('float("abc")', 'bad-float', 1, 'float() can’t turn “abc” into a number.');
  fails('x = 10.0 ** 200\nprint(x * x)', 'too-big', 2);
});

test('f-strings fill in values and formats', () => {
  const source = 'name = "Ana"\nage = 9\nprice = 3.5\n';
  assert.deepEqual(out(source + 'print(f"Hello {name}, next year you are {age + 1}")'), ['Hello Ana, next year you are 10']);
  assert.deepEqual(out(source + 'print(f"{price:.2f} {1234567:,} [{name:>6}] [{name:<6}] [{name:^7}] {age:3d} {{x}}")'), ['3.50 1,234,567 [   Ana] [Ana   ] [  Ana  ]   9 {x}']);
  assert.deepEqual(out(source + `print(f'{name.upper()} has {len(name)} letters')\nprint(f"{price * 2:.1f}", f"{2 / 3:.3f}", f"{7:.2f}")`), ['ANA has 3 letters', '7.0 0.667 7.00']);
  assert.deepEqual(out('items = ["a", "b"]\nd = {"k": 5}\nprint(f"{items[0]} {d[\'k\']} {len(items)}")'), ['a 5 2']);
  fails('print(f"{")', 'bad-fstring', 1);
  fails('x = 1\nprint(f"{}")', 'bad-fstring', 2);
  fails(`print(f"{'a':.2f}")`, 'bad-format', 1);
});

test('text tools: methods, slices and comparing', () => {
  assert.deepEqual(out('s = "  Hello World  "\nprint(s.strip().upper(), s.lower().strip(), "ab cd".title(), "hello".capitalize(), "a-b".replace("-", "+"))'), ['HELLO WORLD hello world Ab Cd Hello a+b']);
  assert.deepEqual(out('print("a b c".split(), "a,b".split(","), "-".join(["x", "y"]), "hello".startswith("he"), "hello".endswith("lo"), "hello".find("l"), "hello".find("z"), "hello".count("l"), "12".isdigit(), "1a".isdigit())'), ["['a', 'b', 'c'] ['a', 'b'] x-y True True 2 -1 2 True False"]);
  assert.deepEqual(out('w = "python"\nprint(w[1:4], w[:3], w[2:], w[-2:], w[::2], w[::-1], w[0], w[-1], "y" in w, "z" not in w, "a" < "b", "apple" > "banana", "ab" * 2, len(w))'), ['yth pyt thon on pto nohtyp p n True True True False abab 6']);
  assert.deepEqual(out('for letter in "hi":\n    print(letter)'), ['h', 'i']);
  fails('print("a" + 1)', 'type-add', 1);
  fails('w = "abc"\nprint(w[5])', 'bad-index', 2, 'There is no item number 5. This list or text has only 3, and counting starts at 0.');
  fails('print("abc"[::0])', 'bad-slice', 1);
  fails('x = None\nx.upper()', 'none-dot', 2, 'This value is None (nothing), so it has no “.upper”.');
});

test('list tools: methods, built-ins, slices, del', () => {
  assert.deepEqual(out('a = [3, 1, 2]\na.append(5)\nx = a.pop()\na.insert(0, 9)\na.remove(1)\na.sort()\nprint(a, x, a.index(3), a.count(9), sum(a), sorted([3, 1], reverse=True), min(a), max(a), list("ab"), list(range(3)))'), ["[2, 3, 9] 5 1 1 14 [3, 1] 2 9 ['a', 'b'] [0, 1, 2]"]);
  assert.deepEqual(out('a = [2, 3, 9]\na.sort(reverse=True)\nprint(a)\na.reverse()\nprint(a, a + [1], [0] * 3, a[1:], a[-1], a[:2], a.pop(0), a)\ndel a[0]\nprint(a, sorted("cab"), sum([0.5, 0.25]), 3 in a, 9 not in a)'), ['[9, 3, 2]', '[3, 9] [2, 3, 9, 1] [0, 0, 0] [3, 9] 9 [2, 3] 2 [3, 9]', "[9] ['a', 'b', 'c'] 0.75 False False"]);
  assert.deepEqual(out('for i, v in enumerate(["x", "y"]):\n    print(i, v)\nfor p, q in zip([1, 2], ["a", "b"]):\n    print(p, q)\nprint(list(reversed([1, 2, 3])), list(enumerate(["a"], 1)), list(range(2, 8, 2)))'), ['0 x', '1 y', '1 a', '2 b', "[3, 2, 1] [(1, 'a')] [2, 4, 6]"]);
  assert.deepEqual(out('rows = [[1, 2], [3, 4]]\nrows[1][0] = 7\nprint(rows, rows[1][0], len(rows))'), ['[[1, 2], [7, 4]] 7 2']);
  assert.deepEqual(out('r = range(5)\nprint(r, range(2, 8, 2), list(r), len(r), r[1], 3 in r, sum(range(1, 4)))'), ['range(0, 5) range(2, 8, 2) [0, 1, 2, 3, 4] 5 1 True 6']);
  fails('a = [1]\na.remove(5)', 'not-in-list', 2);
  fails('a = []\na.pop()', 'empty-pop', 2, 'This list is empty, so there is nothing to take out.');
  fails('a = [1]\nprint(a.index(2))', 'not-in-list', 2);
  fails('a = [1]\na.apend(2)', 'unknown-dot', 2);
});

test('tuples: unpacking, swapping, returning two values', () => {
  assert.deepEqual(out('x, y = 1, 2\nx, y = y, x\nt = (1, 2)\nprint(x, y, t, (1,), t[0], len(t))\ndef low_high(a):\n    return min(a), max(a)\nlo, hi = low_high([4, 2, 8])\nprint(lo, hi, low_high([1, 5]))'), ['2 1 (1, 2) (1,) 1 2', '2 8 (1, 5)']);
  assert.deepEqual(out('print((1, 2) + (3,), (0,) * 2, 2 * (1, 2), () * 3)'), ['(1, 2, 3) (0, 0) (1, 2, 1, 2) ()']);
  fails('a, b = [1, 2, 3]', 'unpack-count', 1, 'There are 2 names on the left, but 3 values to put in them.');
  fails('t = (1, 2)\nt[0] = 5', 'tuple-fixed', 2);
});

test('dictionaries: reading, changing, looping, printing', () => {
  assert.deepEqual(out('d = {"ana": 3, "ben": 5}\nd["cy"] = 1\nd["ana"] += 1\nprint(d, len(d), "ana" in d, "zz" not in d, d.get("zz"), d.get("zz", 0), list(d.keys()), list(d.values()))'), ["{'ana': 4, 'ben': 5, 'cy': 1} 3 True True None 0 ['ana', 'ben', 'cy'] [4, 5, 1]"]);
  assert.deepEqual(out('d = {"a": 1, "b": 2}\nfor k, v in d.items():\n    print(k, v)\nfor k in d:\n    print(k, d[k])\nprint(d.pop("a"), d, {}, {1: "x", (1, 2): True}, sum(d.values()), sorted(d))\ndel d["b"]\nprint(d)'), ['a 1', 'b 2', 'a 1', 'b 2', "1 {'b': 2} {} {1: 'x', (1, 2): True} 2 ['b']", '{}']);
  assert.deepEqual(out('counts = {}\nfor word in "a b a".split():\n    counts[word] = counts.get(word, 0) + 1\nprint(counts)'), ["{'a': 2, 'b': 1}"]);
  fails('d = {"a": 1}\nprint(d["b"])', 'missing-key', 2, 'This dictionary has no key “b”.');
  fails('d = {}\nd[[1]] = 2', 'bad-key', 2);
});

test('functions: default values, named arguments, None, print options', () => {
  assert.deepEqual(out('def greet(name, greeting="Hello"):\n    return greeting + ", " + name\nprint(greet("Ana"), greet("Ana", greeting="Hi"), greet(greeting="Yo", name="Bo"))\ndef nothing():\n    pass\nprint(nothing())'), ['Hello, Ana Hi, Ana Yo, Bo', 'None']);
  assert.deepEqual(out('print("a", "b", sep="-", end="")\nprint("c")\nprint("x", end="!\\n")\nprint()\nprint("no newline", end="")'), ['a-bc', 'x!', '', 'no newline']);
  assert.deepEqual(out('x = None\nprint(x is None, x is not None, x == None, [] is [], 1 is 1)'), ['True False True False True']);
  fails('def f(a):\n    return a\nf(1, b=2)', 'unknown-keyword', 3, 'f() can’t be given “b=”.');
  fails('def f(a):\n    return a\nf()', 'arg-count', 3);
});

test('input() takes the prepared answers in order and reports each one', () => {
  const said = [];
  const steps = [...execute(compile('name = input("Name? ")\nn = int(input())\nprint(name * n)'), {commands: {print: (text) => said.push(text), input: (prompt, answer) => said.push([prompt, answer])}, inputs: ['ab', '2']})];
  assert.deepEqual(said, [['Name? ', 'ab'], ['', '2'], 'abab']);
  assert.deepEqual(steps.filter((step) => step.event).map(({vars, depth, fn, ...rest}) => rest), [
    {line: 1, event: 'input', prompt: 'Name? ', answer: 'ab'}, {line: 1, event: 'assign', name: 'name', value: "'ab'", before: null},
    {line: 2, event: 'input', prompt: '', answer: '2'}, {line: 2, event: 'assign', name: 'n', value: '2', before: null},
    {line: 3, event: 'print', text: 'abab'},
  ]);
  let error = null;
  try { run('a = input("First? ")\nb = input("Second? ")', {}, {inputs: ['x']}); } catch (problem) { error = problem; }
  asserted.add('no-input');
  assert.deepEqual([error.id, error.line, error.values], ['no-input', 2, {prompt: 'Second? '}]);
  assert.equal(error.message, MESSAGES['no-input']);
});

test('every line reports what it did, with the memory after it', () => {
  const {events} = run('total = 0\nfor n in [4, 5]:\n    total += n\nif total > 8:\n    print("big")\nelse:\n    print("small")\nwhile total > 9:\n    total = 0\n    break');
  assert.deepEqual(events, [
    {line: 1, event: 'assign', name: 'total', value: '0', before: null},
    {line: 2, event: 'loop', name: 'n', value: '4'}, {line: 3, event: 'assign', name: 'total', value: '4', before: '0'},
    {line: 2, event: 'loop', name: 'n', value: '5'}, {line: 3, event: 'assign', name: 'total', value: '9', before: '4'},
    {line: 2, event: 'loop-end'},
    {line: 4, event: 'branch', keyword: 'if', result: true}, {line: 5, event: 'print', text: 'big'},
    {line: 8, event: 'branch', keyword: 'while', result: false},
  ]);
  assert.deepEqual(run('x = 1\nif x > 5:\n    pass\nelif x > 0:\n    pass\nif x > 5:\n    pass\nelse:\n    x = 2').events.map((event) => [event.line, event.event, event.keyword ?? event.name ?? '', event.result ?? '']),
    [[1, 'assign', 'x', ''], [2, 'branch', 'if', false], [4, 'branch', 'elif', true], [6, 'branch', 'if', false], [8, 'else', '', ''], [9, 'assign', 'x', '']]);
  assert.deepEqual(run('n = 0\nwhile True:\n    n += 1\n    if n < 2:\n        continue\n    break').events.map((event) => event.event), ['assign', 'branch', 'assign', 'branch', 'continue', 'branch', 'assign', 'branch', 'break']);
  assert.deepEqual(run('a = [1, 2]\na[0] = 9\nd = {}\nd["k"] = a\nx, y = 1, "b"\nfor i, v in enumerate(["p"]):\n    pass').events.map(({line, event, ...rest}) => [event, rest]), [
    ['assign', {name: 'a', value: '[1, 2]', before: null}], ['store', {name: 'a', key: '0', value: '9'}], ['assign', {name: 'd', value: '{}', before: null}], ['store', {name: 'd', key: "'k'", value: '[9, 2]'}],
    ['assign', {name: 'x', value: '1', before: null}], ['assign', {name: 'y', value: "'b'", before: null}], ['loop', {name: 'i, v', value: "(0, 'p')"}], ['loop-end', {}],
  ]);
  // Inside a function the snapshot lists its own names first, marked local.
  const steps = [...execute(compile('def area(w, h=2):\n    size = w * h\n    return size\nbig = area(3)\nprint(big)'))];
  const shape = steps.filter((step) => step.event).map((step) => [step.line, step.event, step.depth, step.fn, step.vars.map((item) => `${item.scope}:${item.name}=${item.value}:${item.kind}`).join(' ')]);
  assert.deepEqual(shape, [
    [1, 'call', 1, 'area', 'local:w=3:number local:h=2:number global:area=function:function'],
    [2, 'assign', 1, 'area', 'local:w=3:number local:h=2:number local:size=6:number global:area=function:function'],
    [3, 'return', 1, 'area', 'local:w=3:number local:h=2:number local:size=6:number global:area=function:function'],
    [4, 'assign', 0, null, 'global:area=function:function global:big=6:number'],
    [5, 'print', 0, null, 'global:area=function:function global:big=6:number'],
  ]);
  assert.deepEqual(steps.find((step) => step.event === 'call').args, [{name: 'w', value: '3'}, {name: 'h', value: '2'}]);
  assert.deepEqual([steps.find((step) => step.event === 'return').name, steps.find((step) => step.event === 'return').value], ['area', '6']);
  const kinds = [...execute(compile('a = "t"\nb = 1.5\nc = True\nd = None\ne = [1]\nf = {"k": 1}\ng = (1, 2)'))].at(-1).vars.map((item) => [item.value, item.kind]);
  assert.deepEqual(kinds, [["'t'", 'text'], ['1.5', 'number'], ['True', 'bool'], ['None', 'none'], ['[1]', 'list'], ["{'k': 1}", 'dict'], ['(1, 2)', 'tuple']]);
  assert.deepEqual([repr('it’s'), repr([1, 'a']), repr(true), repr(null), format('a'), format(['a'])], ["'it’s'", "[1, 'a']", 'True', 'None', 'a', "['a']"]);
});

test('whole beginner programs print exactly what Python prints', () => {
  assert.deepEqual(out(`prices = {"apple": 0.5, "bread": 2.25, "milk": 1.2}
cart = ["apple", "apple", "milk"]
total = 0
for item in cart:
    total += prices[item]
    print(f"{item:<6} {prices[item]:.2f}")
print(f"Total: {total:.2f}")
if total > 2:
    print("Free bag!")`), ['apple  0.50', 'apple  0.50', 'milk   1.20', 'Total: 2.20', 'Free bag!']);
  assert.deepEqual(out(`sentence = "the cat and the hat and the bat"
counts = {}
for word in sentence.split():
    counts[word] = counts.get(word, 0) + 1
for word, count in counts.items():
    if count > 1:
        print(word, count)
print(len(counts), "different words")`), ['the 3', 'and 2', '5 different words']);
  assert.deepEqual(run(`secret = 7
tries = 0
while True:
    guess = int(input("Guess: "))
    tries += 1
    if guess < secret:
        print("Too low")
    elif guess > secret:
        print("Too high")
    else:
        break
print(f"Got it in {tries} tries")`, {}, {inputs: ['3', '9', '7']}).printed, ['Too low', 'Too high', 'Got it in 3 tries']);
  assert.deepEqual(out(`for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)`), ['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz']);
  assert.deepEqual(out(`def largest(numbers):
    best = numbers[0]
    for n in numbers:
        if n > best:
            best = n
    return best

def average(numbers):
    return sum(numbers) / len(numbers)

marks = [72, 95, 58, 88]
print("Largest:", largest(marks))
print("Average:", average(marks))
print("Sorted:", sorted(marks))
names = ["cy", "Ana", "ben"]
tidy = []
for name in names:
    tidy.append(name.capitalize())
print(", ".join(tidy))`), ['Largest: 95', 'Average: 78.25', 'Sorted: [58, 72, 88, 95]', 'Cy, Ana, Ben']);
});

// ---- More of real Python: every expected line below was printed by Python 3 ----
// What the program printed, one entry per line on the screen (a text may hold several lines).
const lines = (source) => out(source).flatMap((text) => text.split('\n'));

test("several statements on one line, one value in several names, blocks on the line of their colon", () => {
  assert.deepEqual(lines("x = 1; y = 2; print(x + y)\nz = 3;\nprint(z)"), ["3", "3"]);
  assert.deepEqual(lines("a = b = 0\nx = y = []\nx.append(1)\nb += 2\nprint(a, b, x, y, x is y)\ni = j = k = \"s\"; print(i + j + k)\np, q = r = 1, 2\nprint(p, q, r)"), ["0 2 [1] [1] True", "sss", "1 2 (1, 2)"]);
  assert.deepEqual(lines("x = 3\nif x > 2: print(\"big\")\nelse: print(\"small\")\nif x > 5: print(\"huge\")\nelif x > 2: print(\"medium\")\nelse: print(\"tiny\")"), ["big", "medium"]);
  assert.deepEqual(lines("for i in range(3): print(i)\nn = 3\nwhile n: n -= 1; print(n)\ndef double(n): return n * 2\nprint(double(4))"), ["0", "1", "2", "2", "1", "0", "8"]);
  assert.deepEqual(lines(`for i in range(4):
    if i == 1: continue
    if i == 3: break
    print(i)
def sign(n):
    if n < 0: return "minus"
    return "plus"
print(sign(-1), sign(1))`), ["0", "2", "minus plus"]);
});

test("texts side by side, texts in triple quotes and docstrings", () => {
  assert.deepEqual(lines("print(\"Good \" \"morning\")\nn = 3\nprint(\"a\" f\"{n}\" 'b', f\"{n}\" f\"{n + 1}\", \"x\" \"y\" \"z\")"), ["Good morning", "a3b 34 xyz"]);
  assert.deepEqual(lines(`"""A program
with a docstring."""
def area(w, h):
    """Return the area.

    Two lines of it.
    """
    return w * h
def hello():
    '''One line.'''
    print("hi")
hello()
print(area(2, 3))`), ["hi", "6"]);
  assert.deepEqual(lines(`text = """Line one
  line "two"
# not a comment
last"""
print(text)
print(len(text), text.count("\\n"))
name = "Ana"
print(f"""Hi {name},
you are {len(name)}""", '''it's''', """one""" + '''two''')`), ["Line one", "  line \"two\"", "# not a comment", "last", "42 3", "Hi Ana,", "you are 3 it's onetwo"]);
});

test("more ways to write a line: brackets around loop names, +5, 1_000, a backslash, a note about the kind", () => {
  assert.deepEqual(lines("laps = {\"Mia\": 4, \"Leo\": 2}\nfor (name, count) in laps.items():\n    print(name, count)\nfor (i, word) in enumerate([\"a\"]): print(i, word)"), ["Mia 4", "Leo 2", "0 a"]);
  assert.deepEqual(lines(`print(+5, -+3, +2.5, 1_000 + 1, 1_000_000, 1_0.5)
total = 1 + \\
    2 + \\
    3
print(total)
if total > 2 and \\
   total < 9:
    print("ok")
weeks: int = 8
name: str
print(weeks)`), ["5 -3 2.5 1001 1000000 10.5", "6", "ok", "8"]);
});

test("\"...\".format() fills its places", () => {
  assert.deepEqual(lines("print(\"{} is {} years\".format(\"Ana\", 9), \"{1} {0} {1}\".format(\"a\", \"b\"), \"{name} has {n:.2f}\".format(name=\"Bo\", n=3.14159))"), ["Ana is 9 years b a b Bo has 3.14"]);
  assert.deepEqual(lines("print(\"{:>6}|{:<6}|{:^6}|{:,}|{:05d}|{{}}|{!r}|{:.0%}\".format(\"ab\", \"cd\", \"ef\", 1234567, 42, \"q\", 0.5), \"{0}{0}\".format([1]), \"no places\".format(1))"), ["    ab|cd    |  ef  |1,234,567|00042|{}|'q'|50% [1][1] no places"]);
  assert.deepEqual(lines("row = \"{a}-{b}\"\nprint(row.format(a=1, b=2), \"{:8.2f}|\".format(3.14159), \"{:10s}|{:5d}|\".format(\"item\", 5), \"{0:.1f} {1}\".format(2.55, None))"), ["1-2     3.14| item      |    5| 2.5 None"]);
});

test("% puts values into a text", () => {
  assert.deepEqual(lines(`name = "Ana"
age = 9
print("%s is %d years" % (name, age), "%.2f" % 3.14159, "%s" % name, "%d%%" % 50, "%5d|%-5d|%05d" % (42, 42, 42), "%i" % 7.9, "%f" % 2.5)`), ["Ana is 9 years 3.14 Ana 50%    42|42   |00042 7 2.500000"]);
  assert.deepEqual(lines(`print("%-10s|%8.2f|" % ("apple", 0.5), "%10s|" % "right", "%s and %s" % ("a", [1, 2]), "%s" % 3.5, "%d items" % True, "100%%" % (), "%5.1f%%" % 12.345, "%s" % (1,))
s = "%d-%d"
s %= (1, 2)
print(s, 7 % 3)`), ["apple     |    0.50|      right| a and [1, 2] 3.5 1 items 100%  12.3% 1", "1-2 1"]);
});

test("* hands every item of a list to a call", () => {
  assert.deepEqual(lines("items = [\"a\", \"b\", \"c\"]\nprint(*items)\nprint(*items, sep=\", \")\nprint(\"x\", *items, \"y\")\nprint(*\"hi\", *[1, 2], sep=\"-\")\nprint(*[])"), ["a b c", "a, b, c", "x a b c y", "h-i-1-2", ""]);
  assert.deepEqual(lines("def add(a, b, c=0): return a + b + c\nargs = (1, 2)\nprint(add(*args), add(*[1, 2, 3]), max(*[3, 9, 4]), add(1, *[2]))"), ["3 6 9 3"]);
});

test("else after a loop runs when the loop was not left with break", () => {
  assert.deepEqual(lines(`for n in [1, 2, 3]:
    if n == 5: break
else:
    print("no five")
for n in [1, 5]:
    if n == 5: break
else:
    print("never")
for n in []:
    pass
else: print("empty")`), ["no five", "empty"]);
  assert.deepEqual(lines(`i = 0
while i < 2:
    i += 1
else:
    print("done", i)
while True:
    break
else:
    print("never")
for a in range(2):
    for b in range(2):
        if b: break
    else:
        print("inner")
else:
    print("outer")`), ["done 2", "outer"]);
  assert.deepEqual(lines(`def find(items, want):
    for item in items:
        if item == want:
            return "found"
    else:
        return "missing"
print(find([1, 2], 2), find([1, 2], 3))`), ["found missing"]);
});

test("global lets a function change a name of the whole program", () => {
  assert.deepEqual(lines(`count = 0
def bump():
    global count
    count += 1
def reset():
    global count, extra
    count = 0
    extra = "new"
bump(); bump(); print(count)
reset(); print(count, extra)
def local():
    count = 99
    return count
print(local(), count)`), ["2", "0 new", "99 0"]);
  assert.deepEqual(lines("def setup():\n    global best\n    for best in [3, 7]: pass\n    def helper(): return 1\n    return helper()\nprint(setup(), best)"), ["1 7"]);
});

test("more built-ins", () => {
  assert.deepEqual(lines(`print(pow(2, 10), pow(2, -1), pow(2.0, 3), divmod(17, 5), divmod(-7, 2), divmod(7.5, 2))
print(format(3.14159, ".2f"), format(1234567, ","), format(42), format("hi", ">5"), format(0.256, ".1%"))
print(any([0, "", 3]), any([]), all([1, "a"]), all([1, 0]), all([]), any("ab"))`), ["1024 0.5 8.0 (3, 2) (-4, 1) (3.0, 1.5)", "3.14 1,234,567 42    hi 25.6%", "True False True False True True"]);
  assert.deepEqual(lines(`print(dict(), dict(Mia=4, Leo=2), dict([("a", 1), ("b", 2)]), dict({"x": 1}, y=2), dict(zip("ab", [1, 2])), tuple([1, 2]), tuple("ab"), tuple())
print(ord("a"), ord("A"), chr(97), chr(8364), repr("hi"), repr(5), repr([1, "a"]), round(3.14159, ndigits=2), round(2.5), round(7))`), ["{} {'Mia': 4, 'Leo': 2} {'a': 1, 'b': 2} {'x': 1, 'y': 2} {'a': 1, 'b': 2} (1, 2) ('a', 'b') ()", "97 65 a € 'hi' 5 [1, 'a'] 3.14 2 7"]);
  assert.deepEqual(lines(`words = ["b", "a", "b", "c", "a"]
print(len(set(words)), "a" in set(words), "z" in set(words), len(set()), sorted(set(words)), len(set("hello")), set(), type(set()))
seen = set()
for w in words:
    if w not in seen:
        seen.add(w)
seen.discard("zz"); seen.remove("c")
print(len(seen), sorted(seen), set([7]))`), ["3 True False 0 ['a', 'b', 'c'] 4 set() <class 'set'>", "2 ['a', 'b'] {7}"]);
});

test("more methods of lists, texts and dictionaries", () => {
  assert.deepEqual(lines("a = [1, 2]\na.extend([3, 4]); a.extend(\"ab\"); b = a.copy(); b.append(9); print(a, b)\na.clear(); print(a, len(a))"), ["[1, 2, 3, 4, 'a', 'b'] [1, 2, 3, 4, 'a', 'b', 9]", "[] 0"]);
  assert.deepEqual(lines(`s = "  Hello World  "
print([s.lstrip(), s.rstrip(), s.strip(), "xxhixx".strip("x"), "xxhixx".lstrip("x"), "xxhixx".rstrip("x"), "hello.\\n".rstrip("\\n."), "abcab".strip("ab")])
print("abc".isalpha(), "ab1".isalpha(), "".isalpha(), "ABC".isupper(), "AbC".isupper(), "A1".isupper(), "123".isupper(), "abc".islower(), "a b!".islower(), "ab1".isalnum(), "a b".isalnum(), "  ".isspace(), "".isspace(), " a".isspace())`), ["['Hello World  ', '  Hello World', 'Hello World', 'hi', 'hixx', 'xxhi', 'hello', 'c']", "True False False True False True False True True True False True False False"]);
  assert.deepEqual(lines(`print("hello".index("l"), "hello".rfind("l"), "hello".rfind("z"), "hello".find("lo"), "7".zfill(3), "-7".zfill(4), "+7".zfill(4), "abc".zfill(2), "12345".zfill(3))
print(["ab".center(5), "abc".center(6), "ab".center(6, "*"), "a".center(4, "*"), "ab".ljust(5) + "|", "ab".rjust(5), "ab".ljust(5, "."), "ab".rjust(5, "0"), "abc".center(2), "Hello World".swapcase()])`), ["2 3 -1 3 007 -007 +007 abc 12345", "['  ab ', ' abc  ', '**ab**', '*a**', 'ab   |', '   ab', 'ab...', '000ab', 'abc', 'hELLO wORLD']"]);
  assert.deepEqual(lines(`d = {"a": 1}
d.update({"b": 2, "a": 5}); print(d, d.setdefault("c", 0), d.setdefault("a", 9), d)
e = d.copy(); e["z"] = 1; print(d, e, d.popitem(), d); d.clear(); print(d, len(d))
d = {"ann": 3, "bo": 7}
print(d.keys(), d.values(), d.items(), list(d.keys()), sorted(d.values()), len(d.items()), "ann" in d.keys())`), ["{'a': 5, 'b': 2, 'c': 0} 0 5 {'a': 5, 'b': 2, 'c': 0}", "{'a': 5, 'b': 2} {'a': 5, 'b': 2, 'c': 0, 'z': 1} ('c', 0) {'a': 5, 'b': 2}", "{} 0", "dict_keys(['ann', 'bo']) dict_values([3, 7]) dict_items([('ann', 3), ('bo', 7)]) ['ann', 'bo'] [3, 7] 2 True"]);
});

test("more f-string and format pieces", () => {
  assert.deepEqual(lines(`name = "Ana"; x = 0.5; n = 5
print(f"{name!r} {x:.0%} {n:+} {-n:+} {x:e} {1234.5678:.2e} {x:+.1f} {n:+05d} {0.256:.1%} {name!s:>5} {name!r:>7} {12345.678:,.1f} {x:%} {3:02d} {n != 4}")
print(f"{0.000123:e} {123456789:e} {0:e} {n:e} {name:s} {name:6s}| {True:5}|")`), ["'Ana' 50% +5 -5 5.000000e-01 1.23e+03 +0.5 +0005 25.6%   Ana   'Ana' 12,345.7 50.000000% 03 True", "1.230000e-04 1.234568e+08 0.000000e+00 5.000000e+00 Ana Ana   |     1|"]);
});

test("key= tells sorted, sort, min and max what to go by", () => {
  assert.deepEqual(lines(`words = ["pear", "Fig", "apple", "kiwi", "Banana"]
print(sorted(words, key=len), sorted(words, key=str.lower), sorted(words, key=len, reverse=True), sorted([3, -5, 1], key=abs))
print(min(words, key=len), max(words, key=len), max("aa", "b", "ccc", key=len), min([3, -1, 2], key=abs), max(words, key=str.lower))`), ["['Fig', 'pear', 'kiwi', 'apple', 'Banana'] ['apple', 'Banana', 'Fig', 'kiwi', 'pear'] ['Banana', 'apple', 'pear', 'kiwi', 'Fig'] [1, 3, -5]", "Fig Banana ccc -1 pear"]);
  assert.deepEqual(lines(`words = ["pear", "Fig", "apple", "kiwi", "Banana"]
def last(word):
    return word[-1]
print(sorted(words, key=last), max(words, key=last))
words.sort(key=len); print(words)
words.sort(key=str.lower, reverse=True); print(words)
d = {"ann": 3, "bo": 7, "cy": 5}
print(max(d, key=d.get), min(d, key=d.get), sorted(d, key=d.get, reverse=True), sorted(d.items(), key=last))`), ["['Banana', 'apple', 'Fig', 'kiwi', 'pear'] pear", "['Fig', 'pear', 'kiwi', 'apple', 'Banana']", "['pear', 'kiwi', 'Fig', 'Banana', 'apple']", "bo ann ['bo', 'cy', 'ann'] [('ann', 3), ('cy', 5), ('bo', 7)]"]);
  assert.deepEqual(lines(`pairs = [(1, "b"), (2, "a")]
def second(p): return p[1]
print(sorted(pairs, key=second), sorted("ba", key=None), sorted([[3, 1], [2]], key=sum), sorted([[3, 1], [2]], key=min), sorted(["b", "A"], key=str.upper))
def apply(f, v): return f(v)
print(apply(len, "abc"), apply(second, "abc"), apply(str.upper, "abc"), str.upper("abc"))`), ["[(2, 'a'), (1, 'b')] ['a', 'b'] [[2], [3, 1]] [[3, 1], [2]] ['A', 'b']", "3 b ABC ABC"]);
});

test("type() and isinstance() name the kind of a value", () => {
  assert.deepEqual(lines(`def f(): pass
print(type(3), type("a"), type(2.5), type(True), type([1]), type({}), type((1, 2)), type(None), type(range(3)), type(int), type(len), type(f))
x = 3
print(type(x) == int, type(x) == str, type(x) is int, type("a") == str, type(x) in (int, float), type(2.0) != float, int, str)`), ["<class 'int'> <class 'str'> <class 'float'> <class 'bool'> <class 'list'> <class 'dict'> <class 'tuple'> <class 'NoneType'> <class 'range'> <class 'type'> <class 'builtin_function_or_method'> <class 'function'>", "True False True True True False <class 'int'> <class 'str'>"]);
  assert.deepEqual(lines(`x = 3
print(isinstance(x, int), isinstance(x, str), isinstance(2.5, (int, float)), isinstance(True, int), isinstance("a", (int, float)), isinstance([], list), isinstance({}, dict), isinstance((1,), tuple), isinstance(None, int))
if type(x) == int: print("whole")
t = type(x)
print(t, t == int, t("5"))`), ["True False True True False True True True False", "whole", "<class 'int'> True 5"]);
});

test("programs a beginner from another tutorial would write", () => {
  assert.deepEqual(lines(`# A receipt with .format
items = [("Tea", 2, 1.5), ("Cake", 1, 3.25), ("Milk", 3, 0.99)]
total = 0
print("{:<8}{:>4}{:>8}".format("Item", "Qty", "Price"))
print("-" * 20)
for name, qty, price in items:
    cost = qty * price
    total += cost
    print("{:<8}{:>4}{:>8.2f}".format(name, qty, cost))
print("-" * 20)
print("{:<12}{:>8.2f}".format("Total", total))
print("Thank you, {}! You bought {} things.".format("Ana", len(items)))`), ["Item     Qty   Price", "--------------------", "Tea        2    3.00", "Cake       1    3.25", "Milk       3    2.97", "--------------------", "Total           9.22", "Thank you, Ana! You bought 3 things."]);
  assert.deepEqual(lines(`# One-line if / else chains
def grade(score):
    if score >= 90: return "A"
    elif score >= 80: return "B"
    elif score >= 70: return "C"
    else: return "F"
scores = [95, 83, 71, 40]; best = worst = scores[0]
for s in scores:
    if s > best: best = s
    if s < worst: worst = s
    print(s, grade(s))
print("best", best, "worst", worst)`), ["95 A", "83 B", "71 C", "40 F", "best 95 worst 40"]);
  assert.deepEqual(lines(`# A table with % formatting
print("%-8s%6s%8s" % ("City", "Temp", "Rain"))
for city, temp, rain in [("Oslo", 4.5, 80), ("Cairo", 28.25, 2), ("Lima", 19, 15)]:
    print("%-8s%6.1f%7d%%" % (city, temp, rain))
print("%d cities, average %.2f degrees" % (3, (4.5 + 28.25 + 19) / 3))`), ["City      Temp    Rain", "Oslo       4.5     80%", "Cairo     28.2      2%", "Lima      19.0     15%", "3 cities, average 17.25 degrees"]);
  assert.deepEqual(lines(`# A function with a docstring
def describe(pets):
    """Say how many pets there are,
    and name the one with the longest name."""
    if not pets:
        return "no pets"
    longest = max(pets, key=len)
    kinds = sorted(set(pets), key=str.lower)
    return "%d pets, %d kinds, longest: %s, sorted: %s" % (len(pets), len(kinds), longest, ", ".join(kinds))

print(describe([]))
print(describe(["cat", "Hamster", "dog", "cat"]))
print(type(describe([])) == str, isinstance(len("ab"), int))`), ["no pets", "4 pets, 3 kinds, longest: Hamster, sorted: cat, dog, Hamster", "True True"]);
});

test("whole numbers keep every digit, however big they get", () => {
  assert.deepEqual(lines(`def fact(n):
    if n <= 1: return 1
    return n * fact(n - 1)
print(fact(25), 2 ** 64, 2 ** 100, 10 ** 30 + 1, 9007199254740993, 9007199254740992 + 1)`), ["15511210043330985984000000 18446744073709551616 1267650600228229401496703205376 1000000000000000000000000000001 9007199254740993 9007199254740993"]);
  assert.deepEqual(lines(`big = 2 ** 70
print(big - 2 ** 70, big - 1, big // 3, big % 7, -big // 3, -big % 7, big // -3, big % -7, big * big, big / 3, big > 2 ** 69, big == 2 ** 70, big + 1 == big)
print(-big, +big, abs(-big), int("123456789012345678901234567890"), int(" -99999999999999999999 "), int("+7"), str(big), float(big), big + 0.5, round(big), bool(big))`), ["0 1180591620717411303423 393530540239137101141 2 -393530540239137101142 5 -393530540239137101142 -5 1393796574908163946345982392040522594123776 3.935305402391371e+20 True True False", "-1180591620717411303424 1180591620717411303424 1180591620717411303424 123456789012345678901234567890 -99999999999999999999 7 1180591620717411303424 1.1805916207174113e+21 1.1805916207174113e+21 1180591620717411303424 True"]);
  assert.deepEqual(lines(`big = 2 ** 70
print(f"{big:,} {big:d} {big:>25}|", "%d" % big, "{}".format(big), sum([big, big]), max(big, 5), min(big, 5), sorted([big, 1, -big]), divmod(big, 1000), pow(3, 50))
d = {big: "x"}
print(d[2 ** 70], big in d, type(big), isinstance(big, int), 5 - 2 ** 60 + 2 ** 60, 10 ** 400 // 10 ** 399, 0 * big, big ** 0, 2 ** 53 + 1, -7 // 2, 7 % -3)`), ["1,180,591,620,717,411,303,424 1180591620717411303424    1180591620717411303424| 1180591620717411303424 1180591620717411303424 2361183241434822606848 1180591620717411303424 5 [-1180591620717411303424, 1, 1180591620717411303424] (1180591620717411303, 424) 717897987691852588770249", "x True <class 'int'> True 5 10 0 1 9007199254740993 -4 -2"]);
  fails('print(10 ** 5000)', 'too-big', 1);
  fails('x = 2\nfor i in range(20):\n    x = x * x', 'too-big', 3);
  fails('print(len(range(2 ** 70)))', 'too-long', 1);
});

test('real Python that the course leaves out says so, on the right line', () => {
  const text = (word) => `“${word}” is real Python, but the small Python in this course does not have it. Solve it with what the lessons have shown.`;
  fails('x = 1\ntry:\n    x = 2\nexcept:\n    pass', 'not-here', 2, text('try'));
  fails('x = 1\nclass Dog:\n    pass', 'not-here', 2, text('class'));
  fails('with open("f") as f:\n    pass', 'not-here', 1, text('with'));
  fails('x = 1\ndouble = lambda n: n * 2', 'not-here', 2, text('lambda'));
  fails('a = [3, 1]\nprint(sorted(a, key=lambda n: -n))', 'not-here', 2, text('lambda'));
  fails('def numbers():\n    yield 1', 'not-here', 2, text('yield'));
  fails('x = 1\nassert x > 0', 'not-here', 2, text('assert'));
  fails('raise ValueError("no")', 'not-here', 1, text('raise'));
  fails('def f():\n    x = 1\n    def g():\n        nonlocal x', 'not-here', 4, text('nonlocal'));
  fails('async def f():\n    pass', 'not-here', 1, text('async'));
  fails('def f():\n    return 1\nx = await f()', 'not-here', 3, text('await'));
  for (const word of ['except', 'finally']) fails(`x = 1\n${word}:\n    pass`, 'not-here', 2, text(word));
  fails('x = 2\nmatch x:\n    case 1:\n        pass', 'not-here', 2, text('match'));
  assert.deepEqual(out('match = 5\nprint(match)'), ['5']);   // "match" is still a fine name
  fails('a = [1, 2]\nb = [x * 2 for x in a]', 'not-here', 2, text('[... for ...]'));
  fails('d = {k: 1 for k in "ab"}', 'not-here', 1, text('{... for ...}'));
  fails('s = {k for k in "ab"}', 'not-here', 1, text('{... for ...}'));
  fails('x = 1\nprint(sum(n for n in [1, 2]))', 'not-here', 2, text('(... for ...)'));
  fails('x = 1\ns = {1, 2}', 'not-here', 2, text('{1, 2}'));
  fails('s = {"a"}', 'not-here', 1);
  fails('def f():\n    pass\n@f\ndef g():\n    pass', 'not-here', 3, text('@'));
  fails('import math', 'no-import', 1);   // import keeps its own message
});

test('a letter from another alphabet inside a word is pointed out; whole names in another alphabet work', () => {
  const text = (name) => `“${name}” looks right, but it has a letter from another alphabet in it. Switch your keyboard to English letters and type the word again.`;
  fails('рrint("hi")', 'mixed-letters', 1, text('рrint'));   // Cyrillic р
  fails('x = 1\nprіnt(x)', 'mixed-letters', 2, text('prіnt'));
  fails('n = lеn("abc")', 'mixed-letters', 1, text('lеn'));
  fails('x = 3\nіf x > 2:\n    print(x)', 'mixed-letters', 2, text('іf'));
  fails('fоr i in range(3):\n    pass', 'mixed-letters', 1, text('fоr'));
  fails('x = Тrue', 'mixed-letters', 1, text('Тrue'));
  fails('x = 1\nprint(х)', 'mixed-letters', 2, text('х'));   // Cyrillic х where the Latin x was defined
  fails('a = []\na.аppend(1)', 'mixed-letters', 2, text('аppend'));
  fails(() => compile('move()\nmоve()', {names: robot}), 'mixed-letters', 2, text('mоve'));
  assert.deepEqual(out('име = "Ана"\nгодини = 9\nprint(име, години + 1)\ngröße = 3\nprint(größe)\nс = 2\nc = 5\nprint(с + c)'), ['Ана 10', '3', '7']);
});

test('x++ and x-- get their own message', () => {
  fails('x = 5\nx++', 'no-plus-plus', 2, 'Python has no “++”. Write “x += 1” instead.');
  fails('i = 3\nwhile i > 0:\n    i--', 'no-plus-plus', 3, 'Python has no “--”. Write “i -= 1” instead.');
  fails('x = 1; x++; print(x)', 'no-plus-plus', 1);
  assert.deepEqual(out('x = 5\ny = 2\nprint(x ++ y, x -- y, x - -y)'), ['7 7 7']);   // as in Python, the second sign belongs to y
});

test('.format() and % say when the text and the values do not fit', () => {
  fails('x = 1\nprint("{} {}".format(x))', 'bad-places', 2, 'format() can’t fill this text. Every “{ }” in it needs a value inside the brackets of format().');
  fails('name = "Ana"\nprint("Hello {name}".format(name))', 'bad-places', 2);
  fails('print("{2}".format(1, 2))', 'bad-places', 1);
  fails('print("{".format(1))', 'bad-places', 1);
  fails('print("{:.2f}".format("a"))', 'bad-format', 1, 'The format “:.2f” does not work with this value.');
  fails('print("{:zz}".format(1))', 'bad-format', 1);
  fails('print(format("a", "+"))', 'bad-format', 1);
  fails('x = 1\nprint(f"{x:s}")', 'bad-format', 2);
  fails('age = "nine"\nprint("%d years" % age)', 'bad-percent', 2, 'The values after “%” don’t fit the text. Each “%s”, “%d” or “%f” in it needs one value, and “%d” and “%f” need a number.');
  fails('print("%s and %s" % "a")', 'bad-percent', 1);
  fails('print("%s" % ("a", "b"))', 'bad-percent', 1);
  fails('print("%.2f" % "a")', 'bad-percent', 1);
  fails('print("hello" % 5)', 'bad-percent', 1);
  fails('print("%x" % 5)', 'bad-percent', 1);
  fails('print("100%" % 5)', 'bad-percent', 1);
});

test('a command without brackets is a value only where it is handed over', () => {
  const host = (source, line, text) => fails(() => run(source, {move: () => {}}), 'needs-brackets', line, text);
  host('def hop():\n    return 1\nhop', 3, 'To run a command, add brackets: hop()');
  host('def hop():\n    return 1\nif hop:\n    pass', 3);
  host('x = len', 1, 'To run a command, add brackets: len()');
  host('while len:\n    pass', 1);
  host('x = 1\nif x == len:\n    pass', 2);
  host('int', 1, 'To run a command, add brackets: int()');
  host('x = 1\nif str:\n    pass', 2);
  host('for i in range:\n    pass', 1, 'To run a command, add brackets: range()');
  // Handed to a built-in that has no use for it, a command is still a forgotten ().
  host('x = int(input)', 1, 'To run a command, add brackets: input()');
  host('def hop():\n    return 1\nprint(hop)', 3, 'To run a command, add brackets: hop()');
  host('a = [1]\nprint(a.pop)', 2, 'To run a command, add brackets: pop()');
  host('a = [1]\na.pop', 2);
  host('a = [3, 1]\nprint(sorted(a, key=move))', 2, 'To run a command, add brackets: move()');
  fails('a = [3, 1]\nprint(sorted(a, key=5))', 'bad-value', 2, 'sorted() can’t use this value.');
  fails('a = ["b", 1]\nprint(max(a, key=len))', 'bad-value', 2, 'len() can’t use this value.');
  fails('print(isinstance(1, 5))', 'bad-value', 1);
  fails('print(*5)', 'bad-value', 1, 'print() can’t use this value.');
  fails('print(sorted([1], size=2))', 'unknown-keyword', 1, 'sorted() can’t be given “size=”.');
  // The learner's own key function is walked through like any other call, once per item.
  const {events} = run('def last(word):\n    return word[-1]\nprint(sorted(["ab", "ca"], key=last))');
  assert.deepEqual(events.map((event) => [event.line, event.event, event.name ?? event.text]), [[1, 'call', 'last'], [2, 'return', 'last'], [1, 'call', 'last'], [2, 'return', 'last'], [3, 'print', "['ca', 'ab']"]]);
});

test('what the new statements report while they run', () => {
  const stepped = (source) => run(source).steps.filter((step) => !step.command).map((step) => step.line);
  assert.deepEqual(stepped('x = 1; y = 2\nif x: y = 3\nelse: y = 4'), [1, 1, 2, 2]);
  assert.deepEqual(stepped('for i in range(2): pass\nelse:\n    x = 1'), [1, 1, 1, 1, 3]);
  assert.deepEqual(stepped('"""About\nthis program."""\nx = 1'), [1, 3]);
  assert.deepEqual(stepped('n = 0\ndef bump():\n    global n\n    n += 1\nbump()'), [1, 2, 5, 3, 4]);
  assert.deepEqual(run('a = b = 0\nif a: pass\nelse: b = 1\nfor i in []: pass\nelse: b = 2').events.map((event) => [event.line, event.event, event.name ?? '', event.value ?? '']), [
    [1, 'assign', 'a', '0'], [1, 'assign', 'b', '0'], [2, 'branch', '', ''], [3, 'else', '', ''], [3, 'assign', 'b', '1'], [4, 'loop-end', '', ''], [5, 'assign', 'b', '2'],
  ]);
  // A value changed through "global" is reported with the value it had before, and stays global.
  const steps = [...execute(compile('n = 1\ndef bump():\n    global n\n    n += 1\nbump()'))];
  assert.deepEqual(plain(steps.findLast((step) => step.event === 'assign')), {line: 4, event: 'assign', name: 'n', value: '2', before: '1'});
  assert.deepEqual(steps.at(-1).vars.map((item) => [item.name, item.value, item.scope]).filter(([name]) => name === 'n'), [['n', '2', 'global']]);
  const kinds = [...execute(compile('t = type(1)\ns = set([1])\nk = {"a": 1}.keys()'))].at(-1).vars.map((item) => [item.value, item.kind]);
  assert.deepEqual(kinds, [["<class 'int'>", 'function'], ['{1}', 'list'], ["dict_keys(['a'])", 'list']]);
  fails('x = """never closed\nprint(x)', 'unclosed-string', 1);
  fails('x = 1 + \\', 'incomplete', 1);
  fails('x = 1\nfor (a, b in [(1, 2)]:\n    pass', 'unclosed-bracket', 2);
  fails('x = 1\nfor (a, b in [(1, 2)]):\n    pass', 'for-form', 2);
});

test('random token soup only ever gets a friendly message', () => {
  let seed = 20261113;
  const random = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pieces = ['x', 'y', 'items', 'f', 'print', 'len', 'range', 'sorted', 'max', 'int', 'str', 'type', 'isinstance', 'dict', 'set', 'format', 'if', 'elif', 'else', 'while', 'for', 'in', 'def', 'return', 'pass',
    'break', 'continue', 'and', 'or', 'not', 'is', 'del', 'global', 'True', 'None', 'lambda', 'class', 'match', 'import', '0', '1', '2', '3.5', '1_000', '"a"', "'b'", 'f"{x}"', 'f"{x!r:>5}"', '"%s %d"', '"{} {a}"',
    '"', "'", '"""', '()', '(x)', '(1, 2)', '[1, 2]', '[0]', '{"a": 1}', '(', ')', '[', ']', '{', '}', ',', ':', '.', ';', '=', '==', '<', '>=', '+', '-', '*', '/', '//', '%', '**', '+=', '%=', '@', '$', '\\', '#', '!',
    '.append', '.sort', '.format', '.get', '.keys', '.upper', '.join', '.pop', '.center', 'key=', 'reverse=', 'sep=', '*items', 'х', 'рrint', 'x = 1\n', 'items = [3, 1, 2]\n', 'def f(a, b=2):\n    return a\n', 'for x in items:',
    'if x:', 'print(x)', 'f(1)', '\n', '\n', '\n', '\n    ', '\n    ', '\n        ', ' ', ' ', ''];
  const seen = new Set();
  for (let n = 0; n < 6000; n++) {
    let source = '';
    for (let i = 0, length = 1 + Math.floor(random() * 25); i < length; i++) source += pieces[Math.floor(random() * pieces.length)] + (random() < 0.6 ? ' ' : '');
    try {
      for (const step of execute(compile(source, n % 3 ? {} : {names: ['f']}), {maxSteps: 300, inputs: ['1', 'a'], commands: {f: () => 1}})) assert.equal(typeof step.line, 'number');
    } catch (error) {
      assert(error instanceof PyError && Object.hasOwn(MESSAGES, error.id ?? '') && Number.isInteger(error.line), `${JSON.stringify(source)} threw ${error?.stack}`);
      assert(!/undefined|NaN/.test(error.message), `${JSON.stringify(source)}: “${error.message}”`);
      seen.add(error.id);
    }
  }
  assert(seen.size > 25, `the soup reached only ${seen.size} different messages`);
});

test('the message catalog is complete and child-friendly', () => {
  for (const [id, template] of Object.entries(MESSAGES)) {
    assert(!/syntax|token|identifier|exception|operand|iterable/i.test(template), `${id} uses jargon`);
    assert(!/["']/.test(template), `${id} must use curly quotes`);
    assert(/[.?:)]$|: [^.?]+$/.test(template), `${id} should end like a sentence, or with the code it shows after a colon`);
  }
  // The tests above (they run first, in file order) reached every single message.
  assert.deepEqual(Object.keys(MESSAGES).filter((id) => !asserted.has(id)), []);
  for (const name of ['if', 'elif', 'else', 'while', 'for', 'in', 'def', 'return', 'pass', 'break', 'continue', 'and', 'or', 'not', 'True', 'False', 'None']) assert(KEYWORDS.includes(name), name);
  for (const name of ['abs', 'bool', 'enumerate', 'float', 'input', 'int', 'len', 'list', 'max', 'min', 'print', 'range', 'reversed', 'round', 'sorted', 'str', 'sum', 'zip']) assert(BUILTINS.includes(name), name);
  for (const name of BUILTINS) assert.doesNotThrow(() => compile(`${name}()`, {names: []}), name);   // each one is known by its name
  const error = new PyError('Ouch!');
  assert(error instanceof Error);
  assert.deepEqual([error.message, error.line, error.id], ['Ouch!', null, null]);
});
