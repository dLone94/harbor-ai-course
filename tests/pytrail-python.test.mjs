import test from 'node:test';
import assert from 'node:assert/strict';
import {PyError, compile, execute, format, MESSAGES, KEYWORDS, BUILTINS} from '../pytrail-python.js';

// Compile and run to the end. `commands` are host functions; every call to one is recorded.
function run(source, commands = {}, options = {}) {
  const printed = [], calls = [], steps = [];
  const host = {print: (text) => { printed.push(text); }};
  for (const [name, command] of Object.entries(commands)) {
    host[name] = (...args) => { calls.push([name, ...args]); return command(...args); };
  }
  for (const step of execute(compile(source), {commands: host, ...options})) steps.push(step);
  return {printed, steps, calls};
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
  assert.deepEqual(out('print(1.5 + 1.5, 0.5 * 4, 2.5 * 2 + 0.25)'), ['3 2 5.25']);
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
  assert.deepEqual(out('print(range(1, 10, 3), range(5, 0, -2), range(0), range(3, 1), range(-2))'), ['[1, 4, 7] [5, 3, 1] [] [] []']);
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
  const steps = [...execute(compile('print("a", 1)\nprint([1, "b"])'))];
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
  assert.deepEqual(walk.next(), {value: {line: 1}, done: false});
  assert.deepEqual(walk.next(), {value: {line: 2}, done: false});
  assert.deepEqual(walk.next(), {value: undefined, done: true});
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
  fails(check('move()\ndance()'), 'unknown-name', 2, 'I don’t know the name “dance”.');
  fails(check('print(i)'), 'unknown-name', 1);   // short names get no far-fetched guess
  fails(check('x = input()'), 'unknown-name', 1);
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
  fails('x = 3 4', 'unexpected', 1, 'I didn’t expect “4” here.');
  fails('x = 1\nprint(1))', 'unexpected', 2, 'I didn’t expect “)” here.');
  fails('x = [1 2]', 'unexpected', 1);
  fails('import turtle', 'unexpected', 1, 'I didn’t expect “import” here.');
  fails('x = 3 "hi"', 'unexpected', 1, 'I didn’t expect “"hi"” here.');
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
  fails('if True: print(1)', 'same-line', 1);
  fails('x = 1\nwhile x: x -= 1', 'same-line', 2);
  fails('x = 6 / 2', 'division', 1);
  fails('x = 6\nx /= 2', 'division', 2);
  fails('a = []\nprint(a.length)', 'unknown-dot', 2, 'I don’t know “.length” for this value.');
  fails('a = "x"\nprint(a.upper())', 'unknown-dot', 2);
  fails('a = []\na.append', 'needs-brackets', 2, 'To run a command, add brackets: append()');
  fails('a = []\na.append(1, 2)', 'arg-count', 2, 'append() needs 1 inside its brackets, but got 2.');
  fails('print\nx = 1', 'needs-brackets', 1);
  assert.deepEqual(run('x = 1\nx\n"just text"\n3').steps.length, 4);   // a bare value is allowed
});

test('every friendly message: errors found while running', () => {
  const host = (source, id, line, text) => fails(() => run(source, {move: () => {}}), id, line, text);
  host('x = 1\nmove', 'needs-brackets', 2, 'To run a command, add brackets: move()');
  host('def hop():\n    move()\nif hop:\n    pass', 'needs-brackets', 3);
  host('x = 1\nprint(zzz)', 'unknown-name', 2, 'I don’t know the name “zzz”.');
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
  host('x = [1] < [2]', 'type-op', 1);
  host('x = 0\nprint(5 // x)', 'divide-zero', 2);
  host('print(5 % 0)', 'divide-zero', 1);
  host('a = [1, 2, 3]\nprint(a[3])', 'bad-index', 2, 'This list has 3 items, so there is no item number 3. Counting starts at 0.');
  host('a = [1, 2, 3]\na[-4] = 0', 'bad-index', 2, 'This list has 3 items, so there is no item number -4. Counting starts at 0.');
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

test('the message catalog is complete and child-friendly', () => {
  for (const [id, template] of Object.entries(MESSAGES)) {
    assert(!/syntax|token|identifier/i.test(template), `${id} uses jargon`);
    assert(!/["']/.test(template), `${id} must use curly quotes`);
    assert(/[.?:)]$/.test(template), `${id} should end like a sentence`);
  }
  assert.equal(Object.keys(MESSAGES).length, 37);
  // The tests above (they run first, in file order) reached every single message.
  assert.deepEqual(Object.keys(MESSAGES).filter((id) => !asserted.has(id)), []);
  for (const name of ['if', 'elif', 'else', 'while', 'for', 'in', 'def', 'return', 'pass', 'break', 'continue', 'and', 'or', 'not', 'True', 'False', 'None']) assert(KEYWORDS.includes(name), name);
  assert.deepEqual([...BUILTINS].sort(), ['abs', 'int', 'len', 'max', 'min', 'print', 'range', 'str']);
  const error = new PyError('Ouch!');
  assert(error instanceof Error);
  assert.deepEqual([error.message, error.line, error.id], ['Ouch!', null, null]);
});
