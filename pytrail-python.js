// Python Trail: a small Python-subset interpreter for the beginner coding game.
// The site forbids eval / new Function / WebAssembly, so the source is tokenized, parsed into a
// tree and walked by a generator that the UI advances one step at a time.

// Every error text the module can produce. A thrown message is always one of these templates
// with its {placeholders} filled in, so translations can match them exactly.
export const MESSAGES = {
  'indent-unexpected': 'This line is pushed in too far. Line it up with the line above.',
  'indent-expected': 'The lines after a “:” belong inside it. Push this line in with 4 spaces.',
  'indent-mismatch': 'The spaces at the start of this line don’t line up with any line above it.',
  'missing-colon': 'This line needs a colon “:” at the end.',
  'unclosed-bracket': 'A bracket was opened but never closed. Check your ( ) and [ ].',
  'unclosed-string': 'A piece of text is missing its closing quote.',
  'bad-symbol': 'I don’t understand the symbol “{symbol}”.',
  'unexpected': 'I didn’t expect “{word}” here.',
  'incomplete': 'This line stops too early. Something is missing at the end.',
  'assign-in-check': 'To check if two things are equal, use “==”. One “=” stores a value.',
  'else-alone': '“{word}” needs an “if” just above it, lined up the same.',
  'return-outside': '“return” only works inside a function.',
  'loop-word-outside': '“{word}” only works inside a loop.',
  'for-form': 'A for loop looks like this: for i in range(3):',
  'def-form': 'A function starts like this: def name():',
  'same-line': 'Put the next command on its own line, pushed in with 4 spaces.',
  'division': 'Use “//” to divide here. It gives a whole number.',
  'needs-brackets': 'To run a command, add brackets: {name}()',
  'unknown-name': 'I don’t know the name “{name}”.',
  'unknown-name-hint': 'I don’t know the name “{name}”. Did you mean “{guess}”?',
  'not-a-command': '“{name}” is not a command, so it can’t be used with ( ).',
  'takes-nothing': '{name}() takes nothing inside its brackets.',
  'arg-count': '{name}() needs {expected} inside its brackets, but got {got}.',
  'type-add': 'You can’t add text and a number. Turn the number into text with str().',
  'type-op': 'You can’t use “{op}” with these two values.',
  'divide-zero': 'You can’t divide by zero.',
  'bad-index': 'This list has {length} items, so there is no item number {index}. Counting starts at 0.',
  'not-indexable': 'Only a list or text can be used with [ ].',
  'not-loopable': 'A for loop needs a list, text or range() to go through.',
  'too-long': 'Your program ran for too long. Check that every loop can stop.',
  'too-deep': 'A function kept calling itself too many times.',
  'whole-numbers': '{name}() needs whole numbers.',
  'bad-int': 'int() can’t turn “{value}” into a number.',
  'compare-mixed': 'You can’t compare text with a number using “{op}”.',
  'unknown-dot': 'I don’t know “.{name}” for this value.',
  'bad-value': '{name}() can’t use this value.',
  'text-fixed': 'Text can’t be changed one letter at a time. Make a new piece of text instead.',
};

export const KEYWORDS = ['if', 'elif', 'else', 'while', 'for', 'in', 'def', 'return', 'pass', 'break', 'continue',
  'and', 'or', 'not', 'True', 'False', 'None'];
export const BUILTINS = ['print', 'range', 'len', 'str', 'int', 'abs', 'min', 'max'];

// Words that can never be names: ours, plus real Python words this subset leaves out.
const RESERVED = [...KEYWORDS, 'import', 'from', 'class', 'global', 'lambda', 'try', 'except', 'with', 'as', 'is', 'del'];
const CONSTANTS = new Map([['True', true], ['False', false], ['None', null]]);
const ASSIGN = ['=', '+=', '-=', '*=', '//=', '%='];
const COMPARE = ['==', '!=', '<', '>', '<=', '>='];
const MAX_ITEMS = 10000;   // longest list or text a program may build
const MAX_DEPTH = 60;      // deepest chain of function calls

export class PyError extends Error {
  constructor(message, line = null, id = null) {
    super(message);
    this.name = 'PyError';
    this.line = line;   // 1-based, or null until the interpreter knows it
    this.id = id;       // key into MESSAGES (null for errors made by the host)
  }
}

function fail(id, line, values = {}) {
  throw new PyError(MESSAGES[id].replace(/\{(\w+)\}/g, (_, key) => values[key]), line, id);
}

// Edit distance where swapping two neighbouring letters counts as one slip ("pirnt" → "print").
function distance(a, b) {
  const d = Array.from({length: a.length + 1}, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

// Complain about a name nobody defined, suggesting the closest known one. Upper/lower case is
// free ("Print" → "print"); otherwise at most 2 slips, and fewer for short names so that
// unrelated words ("sum" / "str") are not offered.
function unknownName(name, line, known) {
  let guess = null, best = 3;
  for (const candidate of [...known, ...CONSTANTS.keys()]) {
    const slips = distance(name.toLowerCase(), candidate.toLowerCase());
    if (slips < best && slips * 3 <= name.length) { best = slips; guess = candidate; }
  }
  fail(guess ? 'unknown-name-hint' : 'unknown-name', line, {name, guess});
}

// ---------- Tokenizer ----------

// One token per match: space or comment, number, name, text, operator, a quote that never closes, anything else.
const TOKEN = /\s+|#.*|(\d+(?:\.\d+)?)|([\p{L}_][\p{L}\p{N}_]*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(==|!=|<=|>=|\/\/=?|[-+*%]=|[-+*\/%<>=()\[\],:.])|(["'])|(.)/uy;
const ESCAPES = {n: '\n', t: '\t', '"': '"', "'": "'", '\\': '\\'};

// Source text → flat token list. Indentation becomes 'indent' / 'dedent' tokens and each logical
// line ends with 'newline', so the parser never has to count spaces.
function tokenize(source) {
  const tokens = [], indents = [0], open = [];   // open: the line of every bracket not closed yet
  const lines = source.split('\n');
  lines.forEach((text, index) => {
    const line = index + 1;
    const push = (type, value, raw = value) => tokens.push({type, value, text: raw, line});
    if (!open.length) {   // inside brackets a statement simply continues on the next line
      if (/^\s*(#.*)?$/.test(text)) return;   // blank line or only a comment
      const width = /^[ \t]*/.exec(text)[0].replaceAll('\t', '    ').length;
      if (width > indents.at(-1)) { indents.push(width); push('indent'); }
      while (width < indents.at(-1)) { indents.pop(); push('dedent'); }
      if (width !== indents.at(-1)) fail('indent-mismatch', line);
    }
    TOKEN.lastIndex = 0;
    for (let match; (match = TOKEN.exec(text));) {
      const [raw, number, name, string, op, quote, other] = match;
      if (number) push('num', Number(number), raw);
      else if (name) push('name', name);
      else if (string) push('str', raw.slice(1, -1).replace(/\\(.)/g, (all, char) => ESCAPES[char] ?? all), raw);
      else if (op) {
        if ((op === '(' || op === '[') && open.push(line) > 100) fail('unexpected', line, {word: op});
        if (op === ')' || op === ']') open.pop();
        push('op', op);
      } else if (quote) fail('unclosed-string', line);
      else if (other) fail('bad-symbol', line, {symbol: other});
    }
    if (!open.length) push('newline');
  });
  if (open.length) fail('unclosed-bracket', open[0]);
  for (; indents.length > 1; indents.pop()) tokens.push({type: 'dedent', line: lines.length});
  tokens.push({type: 'end', line: lines.length});
  return tokens;
}

// ---------- Parser (recursive descent, tokens → tree) ----------

function parse(tokens, names) {
  let pos = 0, loops = 0, defs = 0;   // loops / defs: are we inside a loop or a function right now?
  const refs = [], variables = new Set(), functions = new Set();   // gathered for the name check at the end
  const tok = () => tokens[pos];
  const take = () => tokens[pos++];
  const isOp = (value) => tok().type === 'op' && tok().value === value;
  const isWord = (value) => tok().type === 'name' && tok().value === value;
  const lineEnds = () => tok().type === 'newline';
  // A name the learner may choose (not a reserved word), or null.
  const freeName = () => (tok().type === 'name' && !RESERVED.includes(tok().value) ? take().value : null);

  // The friendliest complaint about the token we are stuck on.
  function stuck() {
    const {type, text, line} = tok();
    if (type === 'indent') fail('indent-unexpected', line);
    if (type === 'newline' || type === 'dedent' || type === 'end') fail('incomplete', line);
    fail('unexpected', line, {word: text});
  }
  const expectOp = (value) => (isOp(value) ? take() : stuck());
  function colon() {
    if (lineEnds()) fail('missing-colon', tok().line);
    expectOp(':');
  }
  // The check of an if / elif / while, up to and including its colon.
  function condition() {
    const cond = expression();
    if (isOp('=')) fail('assign-in-check', tok().line);
    colon();
    return cond;
  }
  // The indented lines after a colon. `header` is the line of the statement that owns them.
  function block(header, kind) {
    if (!lineEnds()) fail('same-line', tok().line);
    take();
    if (tok().type !== 'indent') fail('indent-expected', tok().type === 'end' ? header : tok().line);
    take();
    const outer = [loops, defs], body = [];
    if (kind === 'loop') loops++;
    if (kind === 'def') { loops = 0; defs++; }   // a loop around a def does not reach into it
    while (tok().type !== 'dedent') body.push(statement());
    take();
    [loops, defs] = outer;
    return body;
  }
  // A one-line statement must be followed by the end of the line.
  function finish(node) {
    if (!lineEnds()) stuck();
    take();
    return node;
  }

  function statement() {
    const {type, value: word, line} = tok();
    if (type === 'indent') fail('indent-unexpected', line);
    if (type === 'name') {
      if (word === 'if') return ifStatement();
      if (word === 'elif' || word === 'else') fail('else-alone', line, {word});
      if (word === 'while') { take(); return {type: 'while', line, cond: condition(), body: block(line, 'loop')}; }
      if (word === 'for') return forStatement();
      if (word === 'def') return defStatement();
      if (word === 'pass') { take(); return finish({type: 'pass', line}); }
      if (word === 'break' || word === 'continue') {
        take();
        if (!loops) fail('loop-word-outside', line, {word});
        return finish({type: word, line});
      }
      if (word === 'return') {
        take();
        if (!defs) fail('return-outside', line);
        return finish({type: 'return', line, value: lineEnds() ? null : expression()});
      }
    }
    const target = expression();
    if (tok().type === 'op' && ASSIGN.includes(tok().value)) {
      if (target.type !== 'name' && target.type !== 'index') stuck();
      const op = take().value.slice(0, -1);   // '' for a plain "="
      if (target.type === 'name') {
        variables.add(target.name);
        if (!op) refs.pop();   // "x = 1" only stores into x; it is not a use of x
      }
      return finish({type: 'assign', line, target, op, value: expression()});
    }
    // print "hi" (a command followed by something, without brackets)
    if (target.type === 'name' && !lineEnds() && (BUILTINS.includes(target.name) || names?.includes(target.name))) {
      fail('needs-brackets', line, {name: target.name});
    }
    return finish({type: 'expr', line, value: target});
  }

  // Starts at "if" or "elif"; an elif becomes an if nested in the else branch.
  function ifStatement() {
    const {line} = take();
    const node = {type: 'if', line, cond: condition(), body: block(line), orelse: []};
    if (isWord('elif')) node.orelse = [ifStatement()];
    else if (isWord('else')) {
      const at = take().line;
      colon();
      node.orelse = block(at);
    }
    return node;
  }

  function forStatement() {
    const {line} = take(), name = freeName();
    if (!name || !isWord('in')) fail('for-form', line);
    take();
    if (lineEnds() || isOp(':')) fail('for-form', line);
    const iter = expression();
    if (!lineEnds() && !isOp(':')) fail('for-form', line);
    colon();
    variables.add(name);
    return {type: 'for', line, name, iter, body: block(line, 'loop')};
  }

  function defStatement() {
    const {line} = take(), name = freeName(), params = [];
    if (!name || !isOp('(')) fail('def-form', line);
    take();
    while (!isOp(')')) {
      const param = freeName();
      if (!param || !(isOp(',') || isOp(')'))) fail('def-form', line);
      params.push(param);
      variables.add(param);
      if (isOp(',')) take();
    }
    take();
    if (!lineEnds() && !isOp(':')) fail('def-form', line);
    colon();
    functions.add(name);
    return {type: 'def', line, name, params, body: block(line, 'def')};
  }

  // Expressions, loosest binding first: or, and, not, comparisons, + -, * // %, unary minus.
  const expression = () => logic('or');
  function logic(word) {
    const operand = () => (word === 'or' ? logic('and') : negation());
    let left = operand();
    while (isWord(word)) { take(); left = {type: word, left, right: operand()}; }
    return left;
  }
  function negation() {
    if (!isWord('not')) return comparison();
    take();
    return {type: 'not', value: negation()};
  }
  // Comparisons chain as in Python: 0 < x < 5 means 0 < x and x < 5.
  function comparison() {
    const first = sum(), rest = [];
    for (;;) {
      let op;
      if (tok().type === 'op' && COMPARE.includes(tok().value)) op = take().value;
      else if (isWord('in')) op = take().value;
      else if (isWord('not') && tokens[pos + 1].type === 'name' && tokens[pos + 1].value === 'in') { pos += 2; op = 'not in'; }
      else return rest.length ? {type: 'compare', first, rest} : first;
      rest.push([op, sum()]);
    }
  }
  const sum = () => chain(['+', '-'], term);
  const term = () => chain(['*', '//', '%'], unary);
  function chain(ops, operand) {
    let left = operand();
    for (;;) {
      if (isOp('/')) fail('division', tok().line);
      if (tok().type !== 'op' || !ops.includes(tok().value)) return left;
      left = {type: 'binary', op: take().value, left, right: operand()};
    }
  }
  function unary() {
    if (!isOp('-')) return postfix();
    take();
    return {type: 'binary', op: '-', left: {type: 'value', value: 0}, right: unary()};   // -x is 0 - x
  }
  // A value followed by any number of [index] or .append(item).
  function postfix() {
    let node = primary();
    for (;;) {
      if (isOp('[')) {
        take();
        node = {type: 'index', object: node, index: expression()};
        expectOp(']');
      } else if (isOp('.')) {
        const {line} = take(), name = tok().type === 'name' ? take().value : stuck();
        if (name !== 'append') fail('unknown-dot', line, {name});
        if (!isOp('(')) fail('needs-brackets', line, {name});
        take();
        const args = sequenceOf(')');
        if (args.length !== 1) fail('arg-count', line, {name, expected: 1, got: args.length});
        node = {type: 'append', object: node, item: args[0]};
      } else return node;
    }
  }
  function primary() {
    const {type, value, line} = tok();
    if (type === 'num' || type === 'str') { take(); return {type: 'value', value}; }
    if (isOp('(')) { take(); const inner = expression(); expectOp(')'); return inner; }
    if (isOp('[')) { take(); return {type: 'list', items: sequenceOf(']')}; }
    if (type !== 'name') stuck();
    if (CONSTANTS.has(value)) { take(); return {type: 'value', value: CONSTANTS.get(value)}; }
    if (RESERVED.includes(value)) stuck();
    take();
    const node = {type: isOp('(') ? 'call' : 'name', name: value, line};
    refs.push(node);
    if (node.type === 'call') { take(); node.args = sequenceOf(')'); }
    return node;
  }
  // Comma-separated values up to the closing bracket (the opening one is already taken).
  function sequenceOf(close) {
    const items = [];
    while (!isOp(close)) {
      items.push(expression());
      if (!isOp(close)) expectOp(',');
    }
    take();
    return items;
  }

  const body = [];
  while (tok().type !== 'end') body.push(statement());

  // Name check, so a typo is reported before the robot moves. A name that is assigned somewhere
  // is left to run time. Unknown names can only be judged when the host told us its commands.
  const known = new Set([...BUILTINS, ...(names ?? []), ...functions]);
  for (const {type, name, line} of refs) {
    if (variables.has(name)) continue;
    if (!known.has(name)) { if (names) unknownName(name, line, [...known, ...variables]); }
    else if (type === 'name') fail('needs-brackets', line, {name});
  }
  return {body};
}

// Check and parse a program. Pass the host command names to also catch misspelled names up front.
export function compile(source, {names} = {}) {
  return parse(tokenize(String(source)), Array.isArray(names) ? names : null);
}

// ---------- Values ----------

const isNum = (value) => typeof value === 'number' || typeof value === 'boolean';   // True and False count as 1 and 0
const isText = (value) => typeof value === 'string';
const truthy = (value) => !(value === null || value === false || value === 0 || value === '' || (Array.isArray(value) && !value.length));
// The items of a list, or the letters of a text (whole characters, so emoji stay in one piece); null for anything else.
const sequence = (value) => (Array.isArray(value) ? value : isText(value) ? Array.from(value) : null);
// Refuse to build giant lists or texts: a runaway loop would freeze the page.
const sized = (value) => (value.length > MAX_ITEMS ? fail('too-long') : value);

function quote(text) {
  const mark = text.includes("'") && !text.includes('"') ? '"' : "'";
  return mark + text.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replaceAll(mark, '\\' + mark) + mark;
}
// `inside` holds the lists being shown, so a list that contains itself still ends.
function show(value, inside) {
  if (value === true) return 'True';
  if (value === false) return 'False';
  if (value === null || value === undefined) return 'None';
  if (!Array.isArray(value)) return String(value);
  if (inside.includes(value)) return '[...]';
  return `[${value.map((item) => (isText(item) ? quote(item) : show(item, [...inside, value]))).join(', ')}]`;
}
// Text the way Python's print shows a value.
export function format(value) {
  return show(value, []);
}

function equal(a, b) {
  if (Array.isArray(a) && Array.isArray(b)) return a === b || (a.length === b.length && a.every((item, i) => equal(item, b[i])));
  return isNum(a) && isNum(b) ? Number(a) === Number(b) : a === b;
}

function compare(op, a, b) {
  if (op === '==' || op === '!=') return equal(a, b) === (op === '==');
  if (op === 'in' || op === 'not in') {
    if (!Array.isArray(b) && !(isText(a) && isText(b))) fail('type-op', null, {op});
    return (isText(b) ? b.includes(a) : b.some((item) => equal(a, item))) === (op === 'in');
  }
  if ((isText(a) && isNum(b)) || (isNum(a) && isText(b))) fail('compare-mixed', null, {op});
  if (!(isNum(a) && isNum(b)) && !(isText(a) && isText(b))) fail('type-op', null, {op});
  return op === '<' ? a < b : op === '>' ? a > b : op === '<=' ? a <= b : a >= b;
}

function binary(op, a, b) {
  if (isNum(a) && isNum(b)) {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '*') return a * b;
    if (Number(b) === 0) fail('divide-zero');
    const whole = Math.floor(a / b);
    return op === '//' ? whole : a - b * whole;   // like Python, % takes the sign of the divisor
  }
  if (op === '+') {
    if (isText(a) && isText(b)) return sized(a + b);
    if (Array.isArray(a) && Array.isArray(b)) return sized([...a, ...b]);
    if ((isText(a) && isNum(b)) || (isNum(a) && isText(b))) fail('type-add');
  }
  if (op === '*') {   // "ab" * 3 or [0] * 3, either way round
    const [items, times] = isNum(b) ? [a, Number(b)] : [b, isNum(a) ? Number(a) : NaN];
    if ((isText(items) || Array.isArray(items)) && Number.isInteger(times)) {
      if (items.length * times > MAX_ITEMS) fail('too-long');
      return isText(items) ? items.repeat(Math.max(0, times)) : Array.from({length: Math.max(0, times)}, () => items).flat();
    }
  }
  fail('type-op', null, {op});
}

// Where a [index] lands in a list (negative indexes count from the end).
function position(items, index) {
  const at = index < 0 ? index + items.length : index;
  if (typeof index !== 'number' || !Number.isInteger(at) || at < 0 || at >= items.length) {
    fail('bad-index', null, {length: items.length, index: format(index)});
  }
  return at;
}

// The smallest (op "<") or largest (op ">") of some values, or of the items of one list or text.
function extreme(name, op, args) {
  const items = args.length === 1 ? sequence(args[0]) : args;
  if (!items || !items.length) fail('bad-value', null, {name});
  return items.reduce((best, item) => (compare(op, item, best) ? item : best));
}

// Built-ins that need nothing from the running program (print is handled by the evaluator).
const PURE = {
  range(...args) {
    if (!args.every(Number.isInteger)) fail('whole-numbers', null, {name: 'range'});
    const [start, stop, step = 1] = args.length === 1 ? [0, args[0]] : args;
    if (step === 0) fail('bad-value', null, {name: 'range'});
    const length = Math.max(0, Math.ceil((stop - start) / step));
    if (length > MAX_ITEMS) fail('too-long');
    return Array.from({length}, (_, i) => start + i * step);
  },
  len: (value) => (sequence(value) ?? fail('bad-value', null, {name: 'len'})).length,
  str: (value) => format(value),
  int(value) {
    if (isNum(value)) return Math.trunc(value);
    if (!isText(value) || !/^\s*[-+]?\d+\s*$/.test(value)) fail('bad-int', null, {value: format(value)});
    return Number(value);
  },
  abs: (value) => (isNum(value) ? Math.abs(value) : fail('bad-value', null, {name: 'abs'})),
  min: (...args) => extreme('min', '<', args),
  max: (...args) => extreme('max', '>', args),
};
const ARITY = {range: [1, 3], len: [1, 1], str: [1, 1], int: [1, 1], abs: [1, 1], min: [1, Infinity], max: [1, Infinity]};
const arity = (name, expected, got) => fail(expected ? 'arg-count' : 'takes-nothing', null, {name, expected, got});

// ---------- Evaluator ----------

class Fn { constructor(node) { this.node = node; } }   // a function made by def
const BREAK = {}, CONTINUE = {};   // how a loop body reports break / continue; return reports {value}

// Run a compiled program one step at a time. Yields {line} before every statement, and
// {line, command, args, result} after every host command (and print). Throws PyError.
export function* execute(program, {commands = {}, maxSteps = 4000} = {}) {
  const globals = new Map();
  let steps = 0, depth = 0, line = null;   // line: the statement being run, for events and errors

  // Names are looked up in the function's own variables, then the globals, then host commands, then built-ins.
  const scopeOf = (name, scope) => (scope.has(name) ? scope : globals.has(name) ? globals : null);
  const isHost = (name) => name !== 'print' && Object.hasOwn(commands, name);
  const unknown = (name, scope) => unknownName(name, null, [...scope.keys(), ...globals.keys(), ...Object.keys(commands), ...BUILTINS]);

  function* step(node) {
    line = node.line;
    if (++steps > maxSteps) fail('too-long');
    yield {line};
  }
  // Run statements in order; stop early with a signal when one is a break, continue or return.
  function* run(body, scope) {
    for (const node of body) {
      const signal = yield* exec(node, scope);
      if (signal) return signal;
    }
  }

  function* exec(node, scope) {
    yield* step(node);
    switch (node.type) {
      case 'expr': yield* evaluate(node.value, scope); return;
      case 'assign': {
        const {target, op} = node;
        let list = null, at;
        if (target.type === 'index') {
          list = yield* evaluate(target.object, scope);
          if (isText(list)) fail('text-fixed');
          if (!Array.isArray(list)) fail('not-indexable');
          at = position(list, yield* evaluate(target.index, scope));
        }
        const old = !op ? null : list ? list[at] : yield* evaluate(target, scope);
        const value = yield* evaluate(node.value, scope);
        const result = op ? binary(op, old, value) : value;
        if (list) list[at] = result; else scope.set(target.name, result);   // inside a function this makes a local
        return;
      }
      case 'if': return yield* run(truthy(yield* evaluate(node.cond, scope)) ? node.body : node.orelse, scope);
      case 'while':
        while (truthy(yield* evaluate(node.cond, scope))) {
          const signal = yield* run(node.body, scope);
          if (signal === BREAK) break;
          if (signal && signal !== CONTINUE) return signal;
          yield* step(node);   // show the header again for the next check
        }
        return;
      case 'for': {
        const items = sequence(yield* evaluate(node.iter, scope)) ?? fail('not-loopable');
        for (let i = 0; i < items.length; i++) {
          if (i) yield* step(node);   // the first round was announced when the statement began
          scope.set(node.name, items[i]);
          const signal = yield* run(node.body, scope);
          if (signal === BREAK) break;
          if (signal && signal !== CONTINUE) return signal;
        }
        return;
      }
      case 'def': scope.set(node.name, new Fn(node)); return;
      case 'return': return {value: node.value ? yield* evaluate(node.value, scope) : null};
      case 'break': return BREAK;
      case 'continue': return CONTINUE;
      default: return;   // pass
    }
  }

  function* evaluateAll(nodes, scope) {
    const values = [];
    for (const node of nodes) values.push(yield* evaluate(node, scope));
    return values;
  }

  // Expressions are generators too, because a call inside one may run statements or host commands.
  function* evaluate(node, scope) {
    switch (node.type) {
      case 'value': return node.value;
      case 'name': {
        const {name} = node, owner = scopeOf(name, scope);
        if (owner ? owner.get(name) instanceof Fn : isHost(name) || BUILTINS.includes(name)) fail('needs-brackets', null, {name});
        return owner ? owner.get(name) : unknown(name, scope);
      }
      case 'list': return yield* evaluateAll(node.items, scope);
      case 'index': {
        const items = sequence(yield* evaluate(node.object, scope)) ?? fail('not-indexable');
        return items[position(items, yield* evaluate(node.index, scope))];
      }
      case 'append': {
        const list = yield* evaluate(node.object, scope);
        if (!Array.isArray(list)) fail('unknown-dot', null, {name: 'append'});
        list.push(yield* evaluate(node.item, scope));
        return null;
      }
      case 'not': return !truthy(yield* evaluate(node.value, scope));
      case 'and': case 'or': {   // short-circuit, and the answer is one of the operands as in Python
        const left = yield* evaluate(node.left, scope);
        return truthy(left) === (node.type === 'or') ? left : yield* evaluate(node.right, scope);
      }
      case 'binary': return binary(node.op, yield* evaluate(node.left, scope), yield* evaluate(node.right, scope));
      case 'compare': {
        let left = yield* evaluate(node.first, scope);
        for (const [op, operand] of node.rest) {
          const right = yield* evaluate(operand, scope);
          if (!compare(op, left, right)) return false;
          left = right;
        }
        return true;
      }
      default: return yield* call(node, scope);
    }
  }

  function* call({name, args: argNodes}, scope) {
    const owner = scopeOf(name, scope), fn = owner?.get(name);
    if (owner && !(fn instanceof Fn)) fail('not-a-command', null, {name});
    if (!owner && !isHost(name) && !BUILTINS.includes(name)) unknown(name, scope);   // before the arguments run
    const args = yield* evaluateAll(argNodes, scope);
    if (fn) {
      const {params, body} = fn.node, caller = line;
      if (args.length !== params.length) arity(name, params.length, args.length);
      if (++depth > MAX_DEPTH) fail('too-deep');
      const signal = yield* run(body, new Map(params.map((param, i) => [param, args[i]])));
      depth--;
      line = caller;   // back on the line that made the call
      return signal ? signal.value : null;
    }
    if (isHost(name)) {
      const result = commands[name](...args) ?? null;
      yield {line, command: name, args, result};
      return result;
    }
    if (name === 'print') {
      const text = args.map(format).join(' ');
      if (typeof commands.print === 'function') commands.print(text);
      yield {line, command: 'print', args: [text]};
      return null;
    }
    const [least, most] = ARITY[name];
    if (args.length < least || args.length > most) arity(name, args.length < least ? least : most, args.length);
    return PURE[name](...args);
  }

  try {
    yield* run(program.body, globals);
  } catch (error) {
    // Errors from the helpers above and from host commands do not know their line; it is the statement being run.
    if (error instanceof PyError && error.line === null) error.line = line;
    throw error;
  }
}
