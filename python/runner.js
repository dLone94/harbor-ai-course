// A small Python-subset interpreter for the beginner Python course.
// The site forbids eval / new Function / WebAssembly, so the source is tokenized, parsed into a
// tree and walked by a generator that the UI advances one step at a time.

// Every error text the module can produce. A thrown message is always one of these templates
// with its {placeholders} filled in, so translations can match them exactly.
export const MESSAGES = {
  'indent-unexpected': 'This line is pushed in too far. Line it up with the line above.',
  'indent-expected': 'The lines after a “:” belong inside it. Push this line in with 4 spaces.',
  'indent-mismatch': 'The spaces at the start of this line don’t line up with any line above it.',
  'missing-colon': 'This line needs a colon “:” at the end.',
  'unclosed-bracket': 'A bracket was opened but never closed. Check your ( ), [ ] and { }.',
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
  'no-import': 'This course’s Python has no extra modules, so “import” is not available here.',
  'bad-fstring': 'Inside an f-string, every “{” needs a matching “}” with a value between them.',
  'bad-format': 'The format “:{spec}” does not work with this value.',
  'needs-brackets': 'To run a command, add brackets: {name}()',
  'unknown-name': 'I don’t know the name “{name}”. If it is meant as text, put quotes around it. If it is a variable, give it a value on an earlier line.',
  'unknown-name-hint': 'I don’t know the name “{name}”. Did you mean “{guess}”?',
  'not-a-command': '“{name}” is not a command, so it can’t be used with ( ).',
  'takes-nothing': '{name}() takes nothing inside its brackets.',
  'arg-count': '{name}() needs {expected} inside its brackets, but got {got}.',
  'unknown-keyword': '{name}() can’t be given “{word}=”.',
  'type-add': 'You can’t add text and a number. Turn the number into text with str().',
  'type-op': 'You can’t use “{op}” with these two values.',
  'divide-zero': 'You can’t divide by zero.',
  'too-big': 'This number got too big to work with.',
  'bad-index': 'There is no item number {index}. This list or text has only {length}, and counting starts at 0.',
  'bad-slice': 'A slice like [1:3] needs whole numbers, and its step can’t be 0.',
  'not-indexable': 'Only a list, text or dictionary can be used with [ ].',
  'missing-key': 'This dictionary has no key “{key}”.',
  'bad-key': 'A list or a dictionary can’t be a key. Use text, a number or a tuple.',
  'not-in-list': 'There is no “{value}” in this list.',
  'empty-pop': 'This list is empty, so there is nothing to take out.',
  'unpack-count': 'There are {expected} names on the left, but {got} values to put in them.',
  'not-loopable': 'A for loop needs a list, text or range() to go through.',
  'too-long': 'Your program ran for too long. Check that every loop can stop.',
  'too-deep': 'A function kept calling itself too many times.',
  'no-input': 'The program asked for more input than it was given.',
  'whole-numbers': '{name}() needs whole numbers.',
  'bad-int': 'int() can’t turn “{value}” into a number.',
  'bad-float': 'float() can’t turn “{value}” into a number.',
  'compare-mixed': 'You can’t compare text with a number using “{op}”.',
  'unknown-dot': 'I don’t know “.{name}” for this value.',
  'none-dot': 'This value is None (nothing), so it has no “.{name}”.',
  'bad-value': '{name}() can’t use this value.',
  'text-fixed': 'Text can’t be changed one letter at a time. Make a new piece of text instead.',
  'tuple-fixed': 'A tuple can’t be changed. Use a list when the items need to change.',
};

export const KEYWORDS = ['if', 'elif', 'else', 'while', 'for', 'in', 'def', 'return', 'pass', 'break', 'continue',
  'and', 'or', 'not', 'is', 'del', 'True', 'False', 'None'];
export const BUILTINS = ['print', 'input', 'range', 'len', 'str', 'int', 'float', 'bool', 'abs', 'round', 'min', 'max',
  'sum', 'sorted', 'list', 'enumerate', 'zip', 'reversed'];

// Words that can never be names: ours, plus real Python words this subset leaves out.
const RESERVED = [...KEYWORDS, 'import', 'from', 'class', 'global', 'nonlocal', 'lambda', 'try', 'except', 'finally',
  'raise', 'with', 'as', 'yield', 'assert'];
const CONSTANTS = new Map([['True', true], ['False', false], ['None', null]]);
const ASSIGN = ['=', '+=', '-=', '*=', '/=', '//=', '%=', '**='];
const COMPARE = ['==', '!=', '<', '>', '<=', '>='];
const MAX_ITEMS = 10000;   // longest list or text a program may build
const MAX_DEPTH = 60;      // deepest chain of function calls, and deepest list inside a list

export class PyError extends Error {
  constructor(message, line = null, id = null) {
    super(message);
    this.name = 'PyError';
    this.line = line;   // 1-based, or null until the interpreter knows it
    this.id = id;       // key into MESSAGES (null for errors made by the host)
    this.values = {};   // what filled the {placeholders}, so a UI can fill a translated template
  }
}

function fail(id, line, values = {}) {
  const error = new PyError(MESSAGES[id].replace(/\{(\w+)\}/g, (_, key) => values[key]), line, id);
  error.values = values;
  throw error;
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
// unrelated words ("sun" / "sum") are not offered.
function unknownName(name, line, known) {
  let guess = null, best = 3;
  for (const candidate of [...known, ...CONSTANTS.keys()]) {
    const slips = distance(name.toLowerCase(), candidate.toLowerCase());
    if (slips < best && slips * 3 <= name.length) { best = slips; guess = candidate; }
  }
  fail(guess ? 'unknown-name-hint' : 'unknown-name', line, guess ? {name, guess} : {name});
}

// ---------- Tokenizer ----------

// One token per match: space or comment, number, text (maybe an f-string), name, operator, a quote that never closes, anything else.
const TOKEN = /\s+|#.*|((?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)|([fF]?(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'))|([\p{L}_][\p{L}\p{N}_]*)|(==|!=|<=|>=|\*\*=?|\/\/=?|[-+*\/%]=|[-+*\/%<>=()\[\]{},:.])|(["'])|(.)/uy;
const ESCAPES = {n: '\n', t: '\t', '"': '"', "'": "'", '\\': '\\'};
const unescape = (text) => text.replace(/\\(.)/g, (all, char) => ESCAPES[char] ?? all);

// The tokens of one line (or of one {value} inside an f-string). `open` holds the line of every
// bracket not closed yet.
function scan(text, line, tokens = [], open = []) {
  const push = (type, value, raw = value) => tokens.push({type, value, text: raw, line});
  TOKEN.lastIndex = 0;
  for (let match; (match = TOKEN.exec(text));) {
    const [raw, number, string, name, op, quote, other] = match;
    if (number) push('num', /[.eE]/.test(number) ? new Float(Number(number)) : Number(number), raw);
    else if (string) {
      // An f-string keeps its inside as written; the parser takes it apart.
      if (/^[fF]/.test(string)) push('fstr', string.slice(2, -1), raw);
      else push('str', unescape(string.slice(1, -1)), raw);
    } else if (name) push('name', name);
    else if (op) {
      if ('([{'.includes(op) && open.push(line) > 100) fail('unexpected', line, {word: op});
      if (')]}'.includes(op)) open.pop();
      push('op', op);
    } else if (quote) fail('unclosed-string', line);
    else if (other) fail('bad-symbol', line, {symbol: other});
  }
  return tokens;
}

// Source text → flat token list. Indentation becomes 'indent' / 'dedent' tokens and each logical
// line ends with 'newline', so the parser never has to count spaces.
function tokenize(source) {
  const tokens = [], indents = [0], open = [];
  const lines = source.split('\n');
  lines.forEach((text, index) => {
    const line = index + 1;
    if (!open.length) {   // inside brackets a statement simply continues on the next line
      if (/^\s*(#.*)?$/.test(text)) return;   // blank line or only a comment
      const width = /^[ \t]*/.exec(text)[0].replaceAll('\t', '    ').length;
      if (width > indents.at(-1)) { indents.push(width); tokens.push({type: 'indent', line}); }
      while (width < indents.at(-1)) { indents.pop(); tokens.push({type: 'dedent', line}); }
      if (width !== indents.at(-1)) fail('indent-mismatch', line);
    }
    scan(text, line, tokens, open);
    if (!open.length) tokens.push({type: 'newline', line});
  });
  if (open.length) fail('unclosed-bracket', open[0]);
  for (; indents.length > 1; indents.pop()) tokens.push({type: 'dedent', line: lines.length});
  tokens.push({type: 'end', line: lines.length});
  return tokens;
}

// ---------- Parser (recursive descent, tokens → tree) ----------

// The part after ":" inside an f-string's braces: [fill][< > ^][0][width][,][.2f or d]
const SPEC = /^(?:(.)?([<>^]))?(0)?(\d+)?(,)?(\.\d{1,2}f|[df])?$/u;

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
    if (type === 'fend') fail('bad-fstring', line);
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
      if (word === 'import' || word === 'from') fail('no-import', line);
      if (word === 'pass') { take(); return finish({type: 'pass', line}); }
      if (word === 'break' || word === 'continue') {
        take();
        if (!loops) fail('loop-word-outside', line, {word});
        return finish({type: word, line});
      }
      if (word === 'return') {
        take();
        if (!defs) fail('return-outside', line);
        return finish({type: 'return', line, value: lineEnds() ? null : expressionList()});
      }
      if (word === 'del') {   // only "del items[i]" and "del prices[key]"
        take();
        const target = expression();
        if (target.type !== 'index') stuck();
        return finish({type: 'del', line, target});
      }
    }
    const target = expressionList();
    if (tok().type === 'op' && ASSIGN.includes(tok().value)) {
      const op = tok().value.slice(0, -1);   // '' for a plain "="
      const targets = target.type === 'tuple' && !op ? target.items : [target];   // x, y = ... fills several places
      if (!targets.length || !targets.every((item) => item.type === 'name' || item.type === 'index')) stuck();
      take();
      for (const item of targets) if (item.type === 'name') variables.add(item.name);
      return finish({type: 'assign', line, target, op, value: expressionList()});
    }
    // print "hi" (a command followed by something, without brackets)
    if (target.type === 'name' && !lineEnds() && (BUILTINS.includes(target.name) || names?.includes(target.name))) {
      fail('needs-brackets', line, {name: target.name});
    }
    return finish({type: 'expr', line, value: target});
  }

  // Starts at "if" or "elif"; an elif becomes an if nested in the else branch.
  function ifStatement() {
    const {line, value: keyword} = take();
    const node = {type: 'if', line, keyword, cond: condition(), body: block(line), orelse: [], elseLine: null};
    if (isWord('elif')) node.orelse = [ifStatement()];
    else if (isWord('else')) {
      node.elseLine = take().line;
      colon();
      node.orelse = block(node.elseLine);
    }
    return node;
  }

  function forStatement() {
    const {line} = take(), targets = [];   // several names unpack each item: for i, item in enumerate(items):
    do targets.push(freeName()); while (isOp(',') && take());
    if (targets.includes(null) || !isWord('in')) fail('for-form', line);
    take();
    if (lineEnds() || isOp(':')) fail('for-form', line);
    const iter = expression();
    if (!lineEnds() && !isOp(':')) fail('for-form', line);
    colon();
    for (const name of targets) variables.add(name);
    return {type: 'for', line, targets, iter, body: block(line, 'loop')};
  }

  function defStatement() {
    const {line} = take(), name = freeName(), params = [], defaults = [];   // defaults[i] is null when params[i] has none
    if (!name || !isOp('(')) fail('def-form', line);
    take();
    while (!isOp(')')) {
      const param = freeName();
      const fallback = param && isOp('=') ? (take(), expression()) : null;
      // After a parameter with a default, the others need one too.
      if (!param || params.includes(param) || (!fallback && defaults.some(Boolean)) || !(isOp(',') || isOp(')'))) fail('def-form', line);
      params.push(param);
      defaults.push(fallback);
      variables.add(param);
      if (isOp(',')) take();
    }
    take();
    if (!lineEnds() && !isOp(':')) fail('def-form', line);
    colon();
    functions.add(name);
    return {type: 'def', line, name, params, defaults, body: block(line, 'def')};
  }

  // One value, or several with commas between them: a tuple without brackets, as in "x, y = 1, 2".
  function expressionList() {
    const first = expression();
    if (!isOp(',')) return first;
    const items = [first];
    while (isOp(',')) { take(); items.push(expression()); }
    return {type: 'tuple', items};
  }
  // Expressions, loosest binding first: a if b else c, or, and, not, comparisons, + -, * / // %, unary minus, **.
  function expression() {
    const value = logic('or');
    if (!isWord('if')) return value;
    take();
    const cond = logic('or');
    if (!isWord('else')) stuck();
    take();
    return {type: 'ternary', cond, value, otherwise: expression()};
  }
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
      else if (isWord('is')) { take(); op = isWord('not') ? `is ${take().value}` : 'is'; }
      else return rest.length ? {type: 'compare', first, rest} : first;
      rest.push([op, sum()]);
    }
  }
  const sum = () => chain(['+', '-'], term);
  const term = () => chain(['*', '/', '//', '%'], unary);
  function chain(ops, operand) {
    let left = operand();
    while (tok().type === 'op' && ops.includes(tok().value)) left = {type: 'binary', op: take().value, left, right: operand()};
    return left;
  }
  function unary() {
    if (isOp('-')) { take(); return {type: 'minus', value: unary()}; }
    const base = postfix();
    if (!isOp('**')) return base;
    take();
    return {type: 'binary', op: '**', left: base, right: unary()};   // right to left, so -2 ** 2 is -(2 ** 2)
  }
  // A value followed by any number of [index], [from:to] or .method(values).
  function postfix() {
    let node = primary();
    for (;;) {
      if (isOp('[')) {
        take();
        if (isOp(']')) stuck();
        const bounds = [];   // one value is an index; up to three with colons between them are a slice
        do bounds.push(isOp(':') || isOp(']') ? null : expression()); while (bounds.length < 3 && isOp(':') && take());
        expectOp(']');
        node = bounds.length === 1 ? {type: 'index', object: node, index: bounds[0]} : {type: 'slice', object: node, bounds};
      } else if (isOp('.')) {
        const {line} = take(), name = tok().type === 'name' ? take().value : stuck();
        if (!METHODS.has(name)) fail('unknown-dot', line, {name});
        if (!isOp('(')) fail('needs-brackets', line, {name});
        take();
        node = {type: 'method', object: node, name, ...argumentsOf()};
      } else return node;
    }
  }
  function primary() {
    const {type, value, line} = tok();
    if (type === 'num' || type === 'str') { take(); return {type: 'value', value}; }
    if (type === 'fstr') { take(); return fstring(value, line); }
    if (isOp('(')) {   // (value) just groups; a comma makes a tuple: (), (1,), (1, 2)
      take();
      if (isOp(')')) { take(); return {type: 'tuple', items: []}; }
      const first = expression();
      if (isOp(')')) { take(); return first; }
      expectOp(',');
      return {type: 'tuple', items: [first, ...sequenceOf(')')]};
    }
    if (isOp('[')) { take(); return {type: 'list', items: sequenceOf(']')}; }
    if (isOp('{')) {
      take();
      const pairs = [];
      while (!isOp('}')) {
        const key = expression();
        expectOp(':');
        pairs.push([key, expression()]);
        if (!isOp('}')) expectOp(',');
      }
      take();
      return {type: 'dict', pairs};
    }
    if (type !== 'name') stuck();
    if (CONSTANTS.has(value)) { take(); return {type: 'value', value: CONSTANTS.get(value)}; }
    if (RESERVED.includes(value)) stuck();
    take();
    const node = {type: isOp('(') ? 'call' : 'name', name: value, line};
    refs.push(node);
    if (node.type === 'call') { take(); Object.assign(node, argumentsOf()); }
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
  // The values inside the brackets of a call. The name=value ones are kept apart and must come last.
  function argumentsOf() {
    const args = [], kwargs = [];
    while (!isOp(')')) {
      if (tok().type === 'name' && tokens[pos + 1].type === 'op' && tokens[pos + 1].value === '=') {
        const word = take().value;
        take();
        kwargs.push([word, expression()]);
      } else if (kwargs.length) stuck();
      else args.push(expression());
      if (!isOp(')')) expectOp(',');
    }
    take();
    return {args, kwargs};
  }
  // f"Hi {name}!" → the plain pieces and the {values} between them. Each value is parsed like any
  // other expression, by pointing the parser at its tokens for a moment.
  function fstring(raw, line) {
    const parts = [];
    let text = '';
    for (let i = 0; i < raw.length; i++) {
      const char = raw[i];
      if (char !== '{' && char !== '}') text += char;
      else if (raw[i + 1] === char) { text += char; i++; }   // {{ and }} are plain braces
      else if (char === '}') fail('bad-fstring', line);
      else {
        // Find the closing brace, and the first colon that is not inside brackets or quotes.
        let end = i + 1, split = -1, depth = 0, quote = null;
        for (; end < raw.length && (quote || depth || raw[end] !== '}'); end++) {
          const inner = raw[end];
          if (quote) quote = inner === quote ? null : quote;
          else if (inner === '"' || inner === "'") quote = inner;
          else if ('([{'.includes(inner)) depth++;
          else if (')]}'.includes(inner)) depth--;
          else if (inner === ':' && !depth && split < 0) split = end;
        }
        if (end === raw.length) fail('bad-fstring', line);
        const spec = split < 0 ? '' : raw.slice(split + 1, end);
        if (!SPEC.test(spec)) fail('bad-format', line, {spec});
        const outer = [tokens, pos];
        tokens = [...scan(raw.slice(i + 1, split < 0 ? end : split), line), {type: 'fend', line}];
        pos = 0;
        const value = expressionList();
        if (tok().type !== 'fend') stuck();
        [tokens, pos] = outer;
        parts.push(unescape(text), {value, spec});
        text = '';
        i = end;
      }
    }
    parts.push(unescape(text));
    return {type: 'fstring', parts};
  }

  const body = [];
  while (tok().type !== 'end') body.push(statement());

  // Name check, so a typo is reported before the program starts. A name that is assigned somewhere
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

// Python values as JavaScript ones: text → string, whole number → number, True / False → boolean,
// None → null, list → Array. Decimals, tuples, dictionaries and functions get a small class each.
class Float { constructor(n) { this.n = n; } }   // 3.0 has to stay different from 3
class Tuple { constructor(items) { this.items = items; } }
class Fn { constructor(node, defaults) { this.node = node; this.defaults = defaults; } }   // made by def; defaults: name → value
class Dict {
  constructor() { this.map = new Map(); }   // hash(key) → [key, value], in the order the keys were added
  pairs() { return [...this.map.values()]; }
  has(key) { return this.map.has(hash(key)); }
  get(key) { return (this.map.get(hash(key)) ?? fail('missing-key', null, {key: format(key)}))[1]; }
  set(key, value) {
    const id = hash(key);
    this.map.set(id, [this.map.has(id) ? this.map.get(id)[0] : key, value]);   // like Python, the first key stays
  }
  delete(key) {
    const value = this.get(key);
    this.map.delete(hash(key));
    return value;
  }
}

const isText = (value) => typeof value === 'string';
const isNum = (value) => typeof value === 'number' || typeof value === 'boolean' || value instanceof Float;   // True and False count as 1 and 0
const isFloat = (value) => value instanceof Float || (typeof value === 'number' && !Number.isInteger(value));   // a host command may hand over a bare 2.5
const isWhole = (value) => Number.isInteger(value) || typeof value === 'boolean';
const num = (value) => (value instanceof Float ? value.n : Number(value));
const make = (n, float) => (float ? new Float(n) : n);
// The items of a list or tuple, or the letters of a text (whole characters, so emoji stay in one piece); null for anything else.
const sequence = (value) => (Array.isArray(value) ? value : value instanceof Tuple ? value.items : isText(value) ? Array.from(value) : null);
// Everything a for loop can go through: the same, and the keys of a dictionary.
const iterate = (value) => (value instanceof Dict ? value.pairs().map(([key]) => key) : sequence(value));
const truthy = (value) => !(value === null || value === false || (isNum(value) && num(value) === 0) || iterate(value)?.length === 0);
// Refuse to build giant lists or texts: a runaway loop would freeze the page.
const sized = (value) => (value.length > MAX_ITEMS ? fail('too-long') : value);
// How built-ins and methods turn down a value they can't work with.
const need = (name, ok) => ok || fail('bad-value', null, {name});
const textFor = (name, value) => (isText(value) ? value : fail('bad-value', null, {name}));
const itemsFor = (name, value) => iterate(value) ?? fail('bad-value', null, {name});

// The text a dictionary finds a key by. Equal keys (1, 1.0 and True) share one.
function hash(key) {
  if (isText(key)) return JSON.stringify(key);
  if (isNum(key)) return String(num(key));
  if (key === null) return 'None';
  if (key instanceof Tuple) return `(${key.items.map(hash).join(',')})`;
  return fail('bad-key');
}

// A decimal the way Python writes it: the shortest text that reads back as the same number,
// always with a "." or an exponent (3.0, 0.1, 1e+16, 1e-05).
function floatText(n) {
  if (!Number.isFinite(n)) return Number.isNaN(n) ? 'nan' : n < 0 ? '-inf' : 'inf';
  const size = Math.abs(n);
  if (size >= 1e16 || (size < 1e-4 && size > 0)) return n.toExponential().replace(/e([-+])(\d)$/, (all, sign, digit) => `e${sign}0${digit}`);
  const text = Object.is(n, -0) ? '-0' : String(n);
  return text.includes('.') ? text : `${text}.0`;
}
// A number with exactly `digits` decimals. toFixed rounds an exact half up; Python picks the even
// neighbour (2.5 → 2, 0.125 → 0.12). A half is exact only when n * 2^(digits + 1) is an odd whole number.
function fixed(n, digits) {
  const size = Math.abs(n), halves = size * 2 ** (digits + 1);
  let text = size.toFixed(digits);
  if (Number.isInteger(halves) && halves % 2 === 1 && Number(text.at(-1)) % 2 === 1) text = size.toFixed(digits + 1).slice(0, digits ? -1 : -2);
  return (n < 0 || Object.is(n, -0) ? '-' : '') + text;
}

function quote(text) {
  const mark = text.includes("'") && !text.includes('"') ? '"' : "'";
  return mark + text.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\t/g, '\\t').replaceAll(mark, '\\' + mark) + mark;
}
let budget = 0;   // how many more values show() may visit: a list holding itself twice, many times over, has no end
// `plain` is how print shows a text (no quotes). `inside` holds the lists being shown, so a list
// that contains itself still ends.
function show(value, plain, inside) {
  if (--budget < 0 || inside.length > MAX_DEPTH) fail('too-long');
  if (isText(value)) return plain ? value : quote(value);
  if (value === true) return 'True';
  if (value === false) return 'False';
  if (value === null || value === undefined) return 'None';
  if (value instanceof Float) return floatText(value.n);
  if (typeof value === 'number') return !Number.isInteger(value) ? floatText(value) : Number.isSafeInteger(value) ? String(value) : BigInt(value).toString();
  if (value instanceof Fn) return 'function';
  if (Array.isArray(value) && value.range) return `range(${value.range.join(', ')})`;
  const [open, items, close] = Array.isArray(value) ? ['[', value, ']'] : value instanceof Tuple ? ['(', value.items, ')']
    : value instanceof Dict ? ['{', value.pairs(), '}'] : [];
  if (!items) return String(value);
  if (inside.includes(value)) return `${open}...${close}`;
  const deeper = [...inside, value];
  const texts = items.map((item) => (value instanceof Dict ? `${show(item[0], false, deeper)}: ${show(item[1], false, deeper)}` : show(item, false, deeper)));
  return open + texts.join(', ') + (value instanceof Tuple && items.length === 1 ? ',' : '') + close;
}
// Text the way Python's print shows a value.
export function format(value) {
  budget = MAX_ITEMS * 2;
  return show(value, true, []);
}
// Text the way Python's repr shows a value: the same, but a text keeps its quotes.
export function repr(value) {
  budget = MAX_ITEMS * 2;
  return show(value, false, []);
}
// Which kind of value a variable holds, for the memory box.
function kindOf(value) {
  if (isText(value)) return 'text';
  if (typeof value === 'boolean') return 'bool';
  if (isNum(value)) return 'number';
  if (Array.isArray(value)) return 'list';
  if (value instanceof Dict) return 'dict';
  if (value instanceof Tuple) return 'tuple';
  return value instanceof Fn ? 'function' : 'none';
}

// The part after ":" in an f-string's braces, applied: decimals, thousands commas, padding.
function formatted(value, spec) {
  if (!spec) return format(value);
  const [, fill = ' ', side, zero, width = 0, comma, type] = SPEC.exec(spec);
  const number = isNum(value);
  if (!(number || isText(value)) || ((comma || type) && !number) || (type === 'd' && isFloat(value))) fail('bad-format', null, {spec});
  let text = !number ? value : type?.endsWith('f') ? fixed(num(value), Number(type.slice(1, -1) || 6)) : format(isFloat(value) ? value : num(value));
  if (comma) text = text.replace(/\d+/, (whole) => whole.replace(/\B(?=(\d{3})+$)/g, ','));
  const gap = Math.max(0, Number(width) - Array.from(text).length);
  if (gap > MAX_ITEMS) fail('too-long');
  if (zero && number && !side) return text.replace(/^-?/, (sign) => sign + '0'.repeat(gap));   // 007, -07
  const left = (side ?? (number ? '>' : '<')) === '<' ? 0 : side === '^' ? Math.floor(gap / 2) : gap;   // numbers go right, text left
  return fill.repeat(left) + text + fill.repeat(gap - left);
}

// `depth` stops two lists that each contain themselves from being compared for ever.
function equal(a, b, depth = 0) {
  if (a === b) return true;
  if (isNum(a) && isNum(b)) return num(a) === num(b);
  if (depth > MAX_DEPTH) fail('too-long');
  if (a instanceof Dict && b instanceof Dict) {
    return a.map.size === b.map.size && a.pairs().every(([key, value]) => b.has(key) && equal(value, b.get(key), depth + 1));
  }
  const [x, y] = Array.isArray(a) && Array.isArray(b) ? [a, b] : a instanceof Tuple && b instanceof Tuple ? [a.items, b.items] : [];
  return Boolean(x) && x.length === y.length && x.every((item, i) => equal(item, y[i], depth + 1));
}

// Does a come before b? Numbers go by size, text by the alphabet, lists and tuples by their first different item.
function before(op, a, b, depth = 0) {
  if (isNum(a) && isNum(b)) return num(a) < num(b);
  if (isText(a) && isText(b)) return a < b;
  if ((isText(a) && isNum(b)) || (isNum(a) && isText(b))) fail('compare-mixed', null, {op});
  const [x, y] = Array.isArray(a) && Array.isArray(b) ? [a, b] : a instanceof Tuple && b instanceof Tuple ? [a.items, b.items] : [];
  if (!x) fail('type-op', null, {op});
  if (depth > MAX_DEPTH) fail('too-long');
  const at = x.findIndex((item, i) => i >= y.length || !equal(item, y[i]));
  return at < 0 ? x.length < y.length : at < y.length && before(op, x[at], y[at], depth + 1);
}

function compare(op, a, b) {
  if (op === '==' || op === '!=') return equal(a, b) === (op === '==');
  if (op === 'is' || op === 'is not') {   // the very same list or dictionary; for other kinds, the same value
    const same = a === b || (kindOf(a) === kindOf(b) && !Array.isArray(a) && !(a instanceof Dict) && equal(a, b));
    return same === (op === 'is');
  }
  if (op === 'in' || op === 'not in') {
    const found = b instanceof Dict ? b.has(a) : isText(b) ? (isText(a) ? b.includes(a) : fail('type-op', null, {op}))
      : (sequence(b) ?? fail('type-op', null, {op})).some((item) => equal(a, item));
    return found === (op === 'in');
  }
  return op === '<' ? before(op, a, b) : op === '>' ? before(op, b, a) : op === '<=' ? !before(op, b, a) : !before(op, a, b);
}

function binary(op, a, b) {
  if (isNum(a) && isNum(b)) {
    const x = num(a), y = num(b);
    let float = isFloat(a) || isFloat(b), result;
    if (op === '+') result = x + y;
    else if (op === '-') result = x - y;
    else if (op === '*') result = x * y;
    else if (op === '**') {
      if (x === 0 && y < 0) fail('divide-zero');
      result = x ** y;
      float ||= y < 0;   // 2 ** -1 is 0.5
    } else {
      if (y === 0) fail('divide-zero');
      // Like Python, // rounds down and % takes the sign of the divisor.
      let rest = x % y, whole = (x - rest) / y;
      if (rest !== 0 && (rest < 0) !== (y < 0)) { rest += y; whole -= 1; }
      result = op === '/' ? x / y : op === '//' ? Math.round(whole) : rest + 0;   // + 0 turns -0 into 0
      float ||= op === '/';
    }
    if (Number.isNaN(result)) fail('type-op', null, {op});   // (-8) ** 0.5 has no ordinary answer
    if (!Number.isFinite(result)) fail('too-big');
    return make(result, float);
  }
  if (op === '+') {
    if (isText(a) && isText(b)) return sized(a + b);
    if (Array.isArray(a) && Array.isArray(b)) return sized([...a, ...b]);
    if ((isText(a) && isNum(b)) || (isNum(a) && isText(b))) fail('type-add');
  }
  if (op === '*') {   // "ab" * 3 or [0] * 3, either way round
    const [items, times] = isWhole(b) ? [a, Number(b)] : [b, isWhole(a) ? Number(a) : NaN];
    if ((isText(items) || Array.isArray(items)) && Number.isInteger(times)) {
      if (items.length * times > MAX_ITEMS) fail('too-long');
      return isText(items) ? items.repeat(Math.max(0, times)) : Array.from({length: Math.max(0, times)}, () => items).flat();
    }
  }
  return fail('type-op', null, {op});
}

// Where a [index] lands in a list or text (negative indexes count from the end).
function position(items, index) {
  const at = index < 0 ? index + items.length : index;
  if (typeof index !== 'number' || !Number.isInteger(at) || at < 0 || at >= items.length) {
    fail('bad-index', null, {length: items.length, index: format(index)});
  }
  return at;
}

// The items picked by [start:stop:step], with Python's rules for missing and out-of-range ends.
function slice(items, [start, stop, step]) {
  step ??= 1;
  if (step === 0 || ![start, stop, step].every((bound) => bound === null || bound === undefined || Number.isInteger(bound))) fail('bad-slice');
  const count = items.length, [low, high] = step > 0 ? [0, count] : [-1, count - 1], picked = [];
  const clamp = (bound, missing) => (bound === null || bound === undefined ? missing : Math.min(Math.max(bound < 0 ? bound + count : bound, low), high));
  const from = clamp(start, step > 0 ? low : high), to = clamp(stop, step > 0 ? high : low);
  for (let i = from; step > 0 ? i < to : i > to; i += step) picked.push(items[i]);
  return picked;
}

// Where the first item equal to `item` sits in a list.
function find(list, item) {
  const at = list.findIndex((other) => equal(item, other));
  return at < 0 ? fail('not-in-list', null, {value: format(item)}) : at;
}

// Sort a list in place the way Python does: equal items keep their order, also when reversed.
function sort(list, reverse) {
  const order = (a, b) => (compare('<', a, b) ? -1 : compare('<', b, a) ? 1 : 0);
  return list.sort(truthy(reverse) ? (a, b) => order(b, a) : order);
}

// The smallest (op "<") or largest (op ">") of some values, or of the items of one list or text.
function extreme(name, op, args) {
  const items = args.length === 1 ? iterate(args[0]) : args;
  need(name, items?.length);
  return items.reduce((best, item) => (compare(op, item, best) ? item : best));
}

// Built-ins that need nothing from the running program (print and input are handled by the
// evaluator). Each entry: the fewest and the most values it takes, then what it does.
const BUILT = {
  range: [1, 3, (...args) => {
    if (!args.every(Number.isInteger)) fail('whole-numbers', null, {name: 'range'});
    const [start, stop, step = 1] = args.length === 1 ? [0, args[0]] : args;
    need('range', step !== 0);
    const length = Math.max(0, Math.ceil((stop - start) / step));
    if (length > MAX_ITEMS) fail('too-long');
    // The numbers are kept as a list; the mark lets print() show it the way Python does: range(0, 5).
    return Object.defineProperty(Array.from({length}, (_, i) => start + i * step), 'range', {value: step === 1 ? [start, stop] : [start, stop, step]});
  }],
  len: [1, 1, (value) => itemsFor('len', value).length],
  str: [1, 1, (value) => format(value)],
  int: [1, 1, (value) => {
    if (isNum(value)) return Math.trunc(num(value));
    if (!isText(value) || !/^\s*[-+]?\d+\s*$/.test(value)) fail('bad-int', null, {value: format(value)});
    return Number(value);
  }],
  float: [1, 1, (value) => {
    if (isNum(value)) return new Float(num(value));
    if (!isText(value) || !/^\s*[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?\s*$/i.test(value)) fail('bad-float', null, {value: format(value)});
    return new Float(Number(value));
  }],
  bool: [1, 1, truthy],
  abs: [1, 1, (value) => need('abs', isNum(value)) && make(Math.abs(num(value)), isFloat(value))],
  // round(x) gives a whole number, round(x, 2) keeps the kind of x; a negative count rounds to tens, hundreds, ...
  round: [1, 2, (value, digits = null) => {
    need('round', isNum(value) && (digits === null || isWhole(digits)));
    const places = Number(digits ?? 0), unit = 10 ** Math.max(0, -places);
    return make(Number(fixed(num(value) / unit, Math.min(Math.max(places, 0), 99))) * unit, digits !== null && isFloat(value));
  }],
  min: [1, Infinity, (...args) => extreme('min', '<', args)],
  max: [1, Infinity, (...args) => extreme('max', '>', args)],
  sum: [1, 2, (items, start = 0) => itemsFor('sum', items).reduce((total, item) => binary('+', total, item), start)],
  sorted: [1, 1, (items, reverse = false) => sort([...itemsFor('sorted', items)], reverse)],
  list: [0, 1, (items = []) => [...itemsFor('list', items)]],
  enumerate: [1, 2, (items, start = 0) => need('enumerate', Number.isInteger(start)) && itemsFor('enumerate', items).map((item, i) => new Tuple([start + i, item]))],
  zip: [1, Infinity, (...args) => {
    const lists = args.map((arg) => itemsFor('zip', arg));
    return Array.from({length: Math.min(...lists.map((list) => list.length))}, (_, i) => new Tuple(lists.map((list) => list[i])));
  }],
  reversed: [1, 1, (items) => [...itemsFor('reversed', items)].reverse()],
};

// Methods, in the same shape; the value before the dot comes first.
const TEXT = {
  upper: [0, 0, (text) => text.toUpperCase()],
  lower: [0, 0, (text) => text.toLowerCase()],
  strip: [0, 0, (text) => text.trim()],
  title: [0, 0, (text) => text.toLowerCase().replace(/(^|\P{L})(\p{L})/gu, (all, gap, letter) => gap + letter.toUpperCase())],
  capitalize: [0, 0, (text) => text.slice(0, 1).toUpperCase() + text.slice(1).toLowerCase()],
  replace: [2, 2, (text, old, fresh) => sized(text.replaceAll(textFor('replace', old), textFor('replace', fresh)))],
  split: [0, 1, (text, sep = null) => (sep === null ? text.trim().split(/\s+/).filter(Boolean) : text.split(need('split', textFor('split', sep))))],
  join: [1, 1, (text, items) => sized(itemsFor('join', items).map((item) => textFor('join', item)).join(text))],
  startswith: [1, 1, (text, start) => text.startsWith(textFor('startswith', start))],
  endswith: [1, 1, (text, end) => text.endsWith(textFor('endswith', end))],
  find: [1, 1, (text, part) => {
    const at = text.indexOf(textFor('find', part));
    return at < 0 ? at : Array.from(text.slice(0, at)).length;   // counted in whole characters
  }],
  count: [1, 1, (text, part) => (textFor('count', part) ? text.split(part).length - 1 : Array.from(text).length + 1)],
  isdigit: [0, 0, (text) => /^\p{Nd}+$/u.test(text)],
};
const LIST = {
  append: [1, 1, (list, item) => void list.push(item)],
  pop: [0, 1, (list, index = -1) => { if (!list.length) fail('empty-pop'); return list.splice(position(list, index), 1)[0]; }],
  insert: [2, 2, (list, index, item) => void list.splice(need('insert', Number.isInteger(index)) && index, 0, item)],
  remove: [1, 1, (list, item) => void list.splice(find(list, item), 1)],
  sort: [0, 0, (list, reverse = false) => void sort(list, reverse)],
  reverse: [0, 0, (list) => void list.reverse()],
  index: [1, 1, find],
  count: [1, 1, (list, item) => list.filter((other) => equal(item, other)).length],
};
const DICT = {
  get: [1, 2, (dict, key, fallback = null) => (dict.has(key) ? dict.get(key) : fallback)],
  keys: [0, 0, (dict) => iterate(dict)],
  values: [0, 0, (dict) => dict.pairs().map(([, value]) => value)],
  items: [0, 0, (dict) => dict.pairs().map((pair) => new Tuple(pair))],
  pop: [1, 2, (dict, key, fallback) => (fallback !== undefined && !dict.has(key) ? fallback : dict.delete(key))],
};
const METHODS = new Set([TEXT, LIST, DICT].flatMap(Object.keys));
// The one name=value setting some of them take, and the place it fills: sorted(x, reverse=True).
const SETTINGS = {sorted: ['reverse', 1], sort: ['reverse', 0], enumerate: ['start', 1]};
const arity = (name, expected, got) => fail(expected ? 'arg-count' : 'takes-nothing', null, {name, expected, got});

// Call a built-in or a method: check how many values it got, then put a name=value setting in its place.
function invoke(name, [least, most, action], args, kwargs) {
  if (args.length < least || args.length > most) arity(name, args.length < least ? least : most, args.length);
  for (const [word, value] of kwargs) {
    const [setting, place] = Object.hasOwn(SETTINGS, name) ? SETTINGS[name] : [];
    if (word !== setting) fail('unknown-keyword', null, {name, word});
    args[place] = value;
  }
  return action(...args) ?? null;
}

// ---------- Evaluator ----------

const BREAK = {}, CONTINUE = {};   // how a loop body reports break / continue; return reports {value}

// Run a compiled program one step at a time. Yields {line} before every statement,
// {line, command, args, result} after every host command (and print), and {line, event, ...} to
// tell what a statement just did. Each of them also carries the variables (vars), how many
// function calls deep we are (depth) and the function being run (fn). `inputs` are the answers
// input() gets, in order. Returns {vars} at the end. Throws PyError.
export function* execute(program, {commands = {}, maxSteps = 4000, inputs = []} = {}) {
  const globals = new Map(), frames = [], answers = [...inputs];   // frames: {name, scope} of every function being run, innermost last
  let steps = 0, line = null, pending = '';   // line: the statement being run; pending: printed text whose line is not finished

  // Names are looked up in the function's own variables, then the globals, then host commands, then built-ins.
  const scopeOf = (name, scope) => (scope.has(name) ? scope : globals.has(name) ? globals : null);
  const isHost = (name) => name !== 'print' && name !== 'input' && Object.hasOwn(commands, name);
  const unknown = (name, scope) => unknownName(name, null, [...scope.keys(), ...globals.keys(), ...Object.keys(commands), ...BUILTINS]);
  const say = (text) => { if (typeof commands.print === 'function') commands.print(text); };

  // The variables in sight, oldest first: the running function's own, then the globals it does not hide.
  function variables() {
    const local = frames.at(-1)?.scope, vars = [];
    for (const scope of local ? [local, globals] : [globals]) {
      for (const [name, value] of scope) {
        if (scope === globals && local?.has(name)) continue;
        vars.push({name, value: repr(value), kind: kindOf(value), scope: scope === globals ? 'global' : 'local'});
      }
    }
    return vars;
  }
  // Everything that is yielded goes through here, so it always says where we are.
  const snap = (fields) => ({line, ...fields, vars: variables(), depth: frames.length, fn: frames.at(-1)?.name ?? null});
  const event = (type, details) => snap({event: type, ...details});

  function* step(node) {
    line = node.line;
    if (++steps > maxSteps) fail('too-long');
    yield snap();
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
        if (op) {   // x += 1: read the old value, work out the new one, put it back in the same place
          const place = target.type === 'index' ? yield* slot(target, scope) : null;
          const old = !place ? yield* evaluate(target, scope) : place.box instanceof Dict ? place.box.get(place.key) : place.box[place.key];
          yield* store(target, binary(op, old, yield* evaluate(node.value, scope)), scope, place);
          return;
        }
        const value = yield* evaluate(node.value, scope);
        if (target.type !== 'tuple') { yield* store(target, value, scope); return; }
        const values = unpack(value, target.items.length);
        for (const [i, item] of target.items.entries()) yield* store(item, values[i], scope);
        return;
      }
      case 'del': {
        const {box, key} = yield* slot(node.target, scope);
        if (box instanceof Dict) box.delete(key); else box.splice(key, 1);
        yield event('delete', {name: nameOf(node.target), key: repr(key)});
        return;
      }
      case 'if': {
        const result = truthy(yield* evaluate(node.cond, scope));
        yield event('branch', {keyword: node.keyword, result});
        if (!result && node.elseLine) yield event('else', {line: node.elseLine});
        return yield* run(result ? node.body : node.orelse, scope);
      }
      case 'while':
        for (;;) {
          const result = truthy(yield* evaluate(node.cond, scope));
          yield event('branch', {keyword: 'while', result});
          if (!result) return;
          const signal = yield* run(node.body, scope);
          if (signal === BREAK) return;
          if (signal && signal !== CONTINUE) return signal;
          yield* step(node);   // show the header again for the next check
        }
      case 'for': {
        const items = iterate(yield* evaluate(node.iter, scope)) ?? fail('not-loopable'), {targets} = node;
        for (let i = 0; i < items.length; i++) {
          if (i) yield* step(node);   // the first round was announced when the statement began
          const values = targets.length === 1 ? [items[i]] : unpack(items[i], targets.length);
          targets.forEach((name, at) => scope.set(name, values[at]));
          yield event('loop', {name: targets.join(', '), value: repr(items[i])});
          const signal = yield* run(node.body, scope);
          if (signal === BREAK) return;
          if (signal && signal !== CONTINUE) return signal;
        }
        line = node.line;
        yield event('loop-end');
        return;
      }
      case 'def': {
        const defaults = new Map();   // worked out once, when the def line runs
        for (const [i, fallback] of node.defaults.entries()) if (fallback) defaults.set(node.params[i], yield* evaluate(fallback, scope));
        scope.set(node.name, new Fn(node, defaults));
        return;
      }
      case 'return': return {value: node.value ? yield* evaluate(node.value, scope) : null};
      case 'break': yield event('break'); return BREAK;
      case 'continue': yield event('continue'); return CONTINUE;
      default: return;   // pass
    }
  }

  // The name in front of the [ ] of a target like scores[0], when it is a plain name.
  const nameOf = (target) => (target.object.type === 'name' ? target.object.name : null);
  // The values for several names at once: x, y = point
  function unpack(value, count) {
    const items = iterate(value);
    if (items?.length !== count) fail('unpack-count', null, {expected: count, got: items ? items.length : 1});
    return items;
  }
  // Where a target like items[i] or prices[key] points: the list or dictionary, and the checked position or key.
  function* slot(target, scope) {
    const box = yield* evaluate(target.object, scope), key = yield* evaluate(target.index, scope);
    if (isText(box)) fail('text-fixed');
    if (box instanceof Tuple) fail('tuple-fixed');
    if (box instanceof Dict) return {box, key};
    if (!Array.isArray(box)) fail('not-indexable');
    return {box, key: position(box, key)};
  }
  // Put a value into a name (inside a function this makes a local) or into a list or dictionary, and say so.
  function* store(target, value, scope, place) {
    if (target.type === 'name') {
      const before = scope.has(target.name) ? repr(scope.get(target.name)) : null;
      scope.set(target.name, value);
      yield event('assign', {name: target.name, value: repr(value), before});
      return;
    }
    const {box, key} = place ?? (yield* slot(target, scope));
    if (box instanceof Dict) box.set(key, value); else box[key] = value;
    yield event('store', {name: nameOf(target), key: repr(key), value: repr(value)});
  }

  function* evaluateAll(nodes, scope) {
    const values = [];
    for (const node of nodes) values.push(node ? yield* evaluate(node, scope) : null);   // a slice may leave places empty
    return values;
  }
  function* evaluateArgs({args, kwargs}, scope) {
    const values = yield* evaluateAll(args, scope), named = [];
    for (const [word, node] of kwargs) named.push([word, yield* evaluate(node, scope)]);
    return [values, named];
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
      case 'fstring': {
        let text = '';
        for (const part of node.parts) text += isText(part) ? part : formatted(yield* evaluate(part.value, scope), part.spec);
        return sized(text);
      }
      case 'list': return yield* evaluateAll(node.items, scope);
      case 'tuple': return new Tuple(yield* evaluateAll(node.items, scope));
      case 'dict': {
        const dict = new Dict();
        for (const [key, value] of node.pairs) dict.set(yield* evaluate(key, scope), yield* evaluate(value, scope));
        return dict;
      }
      case 'index': {
        const box = yield* evaluate(node.object, scope), key = yield* evaluate(node.index, scope);
        if (box instanceof Dict) return box.get(key);
        const items = sequence(box) ?? fail('not-indexable');
        return items[position(items, key)];
      }
      case 'slice': {
        const box = yield* evaluate(node.object, scope), items = sequence(box) ?? fail('not-indexable');
        const picked = slice(items, yield* evaluateAll(node.bounds, scope));
        return isText(box) ? picked.join('') : box instanceof Tuple ? new Tuple(picked) : picked;
      }
      case 'method': {
        const self = yield* evaluate(node.object, scope), {name} = node;
        if (self === null) fail('none-dot', null, {name});
        const table = isText(self) ? TEXT : Array.isArray(self) ? LIST : self instanceof Dict ? DICT : {};
        const [least, most, action] = Object.hasOwn(table, name) ? table[name] : fail('unknown-dot', null, {name});
        const [args, kwargs] = yield* evaluateArgs(node, scope);
        return invoke(name, [least, most, (...rest) => action(self, ...rest)], args, kwargs);
      }
      case 'not': return !truthy(yield* evaluate(node.value, scope));
      case 'minus': {
        const value = yield* evaluate(node.value, scope);
        return isNum(value) ? make(-num(value), isFloat(value)) : fail('type-op', null, {op: '-'});
      }
      case 'and': case 'or': {   // short-circuit, and the answer is one of the operands as in Python
        const left = yield* evaluate(node.left, scope);
        return truthy(left) === (node.type === 'or') ? left : yield* evaluate(node.right, scope);
      }
      case 'ternary': return yield* evaluate(truthy(yield* evaluate(node.cond, scope)) ? node.value : node.otherwise, scope);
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

  function* call(node, scope) {
    const {name} = node, owner = scopeOf(name, scope), fn = owner?.get(name);
    if (owner && !(fn instanceof Fn)) fail('not-a-command', null, {name});
    if (!owner && !isHost(name) && !BUILTINS.includes(name)) unknown(name, scope);   // before the arguments run
    const [args, kwargs] = yield* evaluateArgs(node, scope);
    if (fn) return yield* enter(name, fn, args, kwargs);
    if (isHost(name)) {
      if (kwargs.length) fail('unknown-keyword', null, {name, word: kwargs[0][0]});
      const plain = args.map((arg) => (arg instanceof Float ? arg.n : arg));   // the host gets ordinary numbers
      const result = commands[name](...plain) ?? null;
      yield snap({command: name, args: plain, result});
      return result;
    }
    if (name === 'print') {
      const options = {sep: ' ', end: '\n'};
      for (const [word, value] of kwargs) {
        if (!Object.hasOwn(options, word)) fail('unknown-keyword', null, {name, word});
        if (value !== null) options[word] = textFor(name, value);   // sep=None means the usual one
      }
      const text = args.map(format).join(options.sep), output = pending + text + options.end;
      // The host gets whole lines: text printed with end="" waits until its line is finished.
      if (output.endsWith('\n')) { pending = ''; say(output.slice(0, -1)); } else pending = sized(output);
      yield snap({command: 'print', args: [text]});
      yield event('print', {text});
      return null;
    }
    if (name === 'input') {
      if (kwargs.length) fail('unknown-keyword', null, {name, word: kwargs[0][0]});
      if (args.length > 1) arity(name, 1, args.length);
      const prompt = args.length ? format(args[0]) : '';
      if (!answers.length) fail('no-input', null, {prompt});
      const answer = String(answers.shift());
      commands.input?.(pending + prompt, answer);   // the answer finishes the line the prompt is on
      pending = '';
      yield event('input', {prompt, answer});
      return answer;
    }
    return invoke(name, BUILT[name], args, kwargs);
  }

  // Run a function made by def: match the values to its parameters, then run its body.
  function* enter(name, fn, args, kwargs) {
    const {params, body} = fn.node, caller = line;
    if (args.length > params.length) arity(name, params.length, args.length);
    const given = new Map(args.map((arg, i) => [params[i], arg]));
    for (const [word, value] of kwargs) {
      if (given.has(word) || !params.includes(word)) fail('unknown-keyword', null, {name, word});
      given.set(word, value);
    }
    const required = params.filter((param) => !fn.defaults.has(param)), filled = required.filter((param) => given.has(param));
    if (filled.length < required.length) arity(name, required.length, filled.length);
    if (frames.length >= MAX_DEPTH) fail('too-deep');
    const scope = new Map(params.map((param) => [param, given.has(param) ? given.get(param) : fn.defaults.get(param)]));
    frames.push({name, scope});
    yield event('call', {line: fn.node.line, name, args: params.map((param) => ({name: param, value: repr(scope.get(param))}))});
    const signal = yield* run(body, scope);
    const value = signal ? signal.value : null;
    yield event('return', {name, value: repr(value)});
    frames.pop();
    line = caller;   // back on the line that made the call
    return value;
  }

  try {
    yield* run(program.body, globals);
  } catch (error) {
    // Errors from the helpers above and from host commands do not know their line; it is the statement being run.
    if (error instanceof PyError && error.line === null) error.line = line;
    throw error;
  } finally {
    if (pending) say(pending);   // a last line that never got its end
  }
  return {vars: variables()};
}
