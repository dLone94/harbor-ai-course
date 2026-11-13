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
  'unexpected-after': 'I did not expect {word} right after {before}. Check what is missing between them.',
  'missing-comma': 'Something is missing between {before} and {word}. Inside brackets, two things need a comma between them, like this: {before}, {word}',
  'two-values': 'Python does not know what to do with {word} right after {before}. A sign such as + or a comma may be missing between them.',
  'own-line': 'Each instruction needs its own line. Start a new line before {word}.',
  'name-space': 'A name cannot have a space in it. Join the words with an underscore: {joined}',
  'number-name': 'A name cannot start with a digit. Put a letter first, for example: {example}',
  'value-on-left': 'The name goes on the left of the = sign and the value on the right. Try it the other way round.',
  'extra-bracket': 'There is one closing bracket “{bracket}” too many here, or its opening bracket is missing.',
  'quote-inside': 'This text has the same quote mark inside it as around it, so it ends too early. Put the other kind of quote marks around it.',
  'else-if': 'Python writes “else if” as one word: elif',
  'word-typo': 'I don’t know the word “{name}”. Did you mean “{guess}”?',
  'incomplete': 'This line stops too early. Something is missing at the end.',
  'assign-in-check': 'To check if two things are equal, use “==”. One “=” stores a value.',
  'else-alone': '“{word}” needs an “if” just above it, lined up the same.',
  'return-outside': '“return” only works inside a function.',
  'loop-word-outside': '“{word}” only works inside a loop.',
  'for-form': 'A for loop looks like this: for i in range(3):',
  'def-form': 'A function starts like this: def name():',
  'same-line': 'Put the next command on its own line, pushed in with 4 spaces.',
  'not-here': '“{word}” is real Python, but the small Python in this course does not have it. Solve it with what the lessons have shown.',
  'mixed-letters': '“{name}” looks right, but it has a letter from another alphabet in it. Switch your keyboard to English letters and type the word again.',
  'no-plus-plus': 'Python has no “{op}”. Write “{name} {short} 1” instead.',
  'no-import': 'This course’s Python has no extra modules, so “import” is not available here.',
  'bad-fstring': 'Inside an f-string, every “{” needs a matching “}” with a value between them.',
  'bad-format': 'The format “:{spec}” does not work with this value.',
  'bad-places': 'format() can’t fill this text. Every “{ }” in it needs a value inside the brackets of format().',
  'bad-percent': 'The values after “%” don’t fit the text. Each “%s”, “%d” or “%f” in it needs one value, and “%d” and “%f” need a number.',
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
  'and', 'or', 'not', 'is', 'del', 'global', 'True', 'False', 'None'];
export const BUILTINS = ['print', 'input', 'range', 'len', 'str', 'int', 'float', 'bool', 'abs', 'round', 'min', 'max',
  'sum', 'sorted', 'list', 'enumerate', 'zip', 'reversed', 'dict', 'set', 'tuple', 'pow', 'divmod', 'any', 'all', 'ord',
  'chr', 'repr', 'format', 'type', 'isinstance'];
// What Python calls the kinds of value (what type() answers). A program may write the first nine
// without brackets, as in type(x) == int; the others only come out of type().
const KINDS = ['int', 'float', 'str', 'bool', 'list', 'dict', 'tuple', 'set', 'type', 'range', 'NoneType', 'function', 'builtin_function_or_method'];
const NAMED_KINDS = KINDS.slice(0, 9);

// Real Python words that this small Python leaves out, and says so.
const NOT_HERE = ['class', 'nonlocal', 'lambda', 'try', 'except', 'finally', 'raise', 'with', 'yield', 'assert', 'async', 'await'];
// Words that can never be names: ours, plus the ones left out.
const RESERVED = [...KEYWORDS, ...NOT_HERE, 'import', 'from', 'as'];
const CONSTANTS = new Map([['True', true], ['False', false], ['None', null]]);
// The words a line can start with, for telling a slip in one of them ("whlie") from a name.
const OPENERS = RESERVED.filter((word) => !['in', 'and', 'or', 'not', 'is', 'as', ...CONSTANTS.keys()].includes(word));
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

// The candidate closest to a misspelled word, or null. Upper/lower case is free ("Print" →
// "print"); otherwise at most 2 slips, and fewer for short words so that unrelated ones ("sun" /
// "sum") are not offered. `room` is the length the word is judged by.
function closest(name, candidates, room = name.length) {
  let guess = null, best = 3;
  for (const candidate of candidates) {
    const slips = distance(name.toLowerCase(), candidate.toLowerCase());
    if (slips < best && slips * 3 <= room) { best = slips; guess = candidate; }
  }
  return guess;
}

// Letters of the Cyrillic alphabet that look just like Latin ones. A keyboard left on another
// language types them: the word looks right, but is a different word to Python.
const TWINS = new Map(Array.from('аеорсхуіјѕАВЕКМНОРСТХУІЈЅ', (letter, i) => [letter, 'aeopcxyijsABEKMHOPCTXYIJS'[i]]));
const latin = (name) => name.replace(/[^\x00-\x7f]/gu, (letter) => TWINS.get(letter) ?? letter);

// Complain about a name nobody defined, suggesting the closest known one.
function unknownName(name, line, known) {
  if (latin(name) !== name && [...known, ...CONSTANTS.keys()].includes(latin(name))) fail('mixed-letters', line, {name});
  const guess = closest(name, [...known, ...CONSTANTS.keys()]);
  fail(guess ? 'unknown-name-hint' : 'unknown-name', line, guess ? {name, guess} : {name});
}

// A piece of the learner's code for a message, as written; a long one is cut short.
const clip = (text) => (Array.from(text).length > 20 ? `${Array.from(text).slice(0, 20).join('')}…` : text);

// ---------- Tokenizer ----------

// One token per match: space or comment, number (1_000 may have underscores), text (maybe an
// f-string, maybe in triple quotes), a quote that never closes, name, operator, anything else.
const TOKEN = /\s+|#.*|((?:\d[\d_]*\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)|([fF]?(?:"""(?:[^\\]|\\[^])*?"""|'''(?:[^\\]|\\[^])*?'''|"(?!"")(?:[^"\\\n]|\\.)*"|'(?!'')(?:[^'\\\n]|\\.)*'))|([fF]?(?:"""|''')|["'])|([\p{L}_][\p{L}\p{N}_]*)|(==|!=|<=|>=|\*\*=?|\/\/=?|[-+*\/%]=|[-+*\/%<>=()\[\]{},:.;])|(.)/uy;
const ESCAPES = {n: '\n', t: '\t', '"': '"', "'": "'", '\\': '\\', '\n': ''};   // a backslash at the end of a line joins it to the next
const unescape = (text) => text.replace(/\\([^])/g, (all, char) => ESCAPES[char] ?? all);

// The tokens of one line (or of one {value} inside an f-string). `open` holds the line of every
// bracket not closed yet. Each token knows how many brackets it sits inside (depth) and whether
// it touches the token before it (glued), which is what the friendlier messages go by. `more`
// hands over the next line of the program, for a """text""" that goes on.
function scan(text, line, tokens = [], open = [], more = () => null) {
  let end = -1;   // where the token before this one stopped
  TOKEN.lastIndex = 0;
  for (let match; (match = TOKEN.exec(text));) {
    const [raw, number, string, quote, name, op, other] = match;
    const push = (type, value) => {
      tokens.push({type, value, text: raw, line, depth: open.length, glued: match.index === end});
      end = TOKEN.lastIndex;
    };
    const digits = number?.replaceAll('_', '');   // 1_000 is 1000
    if (number) push('num', /[.eE]/.test(number) ? new Float(Number(digits)) : fit(BigInt(digits)));
    else if (string) {
      const [, f, mark] = /^([fF]?)("""|'''|.)/.exec(string), inside = string.slice(f.length + mark.length, -mark.length);
      push(f ? 'fstr' : 'str', f ? inside : unescape(inside));   // an f-string keeps its inside as written; the parser takes it apart
      line += raw.split('\n').length - 1;   // a """text""" may end some lines further down
    } else if (name) {
      if (latin(name) !== name && RESERVED.includes(latin(name))) fail('mixed-letters', line, {name});   // a Python word with a foreign letter
      push('name', name);
    } else if (op) {
      if (')]}'.includes(op) && open.pop() === undefined) fail('extra-bracket', line, {bracket: op});
      push('op', op);
      if ('([{'.includes(op) && open.push(line) > 100) fail('unexpected', line, {word: op});
    } else if (quote) {
      const next = quote.length > 1 ? more() : null;   // triple quotes: the text may go on
      if (next !== null) { text += `\n${next}`; TOKEN.lastIndex = match.index; continue; }   // read the text again, now a line longer
      // 'It's fine': the text ended at its second quote, the next word touches it, and a quote is left over.
      const early = tokens.some((token, i) => token.line === line && token.text?.endsWith(quote) && tokens[i + 1]?.type === 'name' && tokens[i + 1].glued);
      fail(early ? 'quote-inside' : 'unclosed-string', line);
    } else if (other === '@') fail('not-here', line, {word: other});   // a decorator
    else if (other) fail('bad-symbol', line, {symbol: other});
  }
  return tokens;
}

// Source text → flat token list. Indentation becomes 'indent' / 'dedent' tokens and each logical
// line ends with 'newline', so the parser never has to count spaces.
function tokenize(source) {
  const tokens = [], indents = [0], open = [];
  const lines = source.split(/\r?\n/);
  let carried = false;   // did the line before end with a backslash? Then this one continues it
  for (let index = 0; index < lines.length; index++) {
    const text = lines[index], line = index + 1;
    if (!open.length && !carried) {   // inside brackets a statement simply continues on the next line
      if (/^\s*(#.*)?$/.test(text)) continue;   // blank line or only a comment
      const width = /^[ \t]*/.exec(text)[0].replaceAll('\t', '    ').length;
      if (width > indents.at(-1)) { indents.push(width); tokens.push({type: 'indent', line}); }
      while (width < indents.at(-1)) { indents.pop(); tokens.push({type: 'dedent', line}); }
      if (width !== indents.at(-1)) fail('indent-mismatch', line);
    }
    carried = text.endsWith('\\');
    // A """text""" that is still open takes the lines after it, whatever is on them.
    scan(carried ? text.slice(0, -1) : text, line, tokens, open, () => (index + 1 < lines.length ? lines[++index] : null));
    if (!open.length && !carried) tokens.push({type: 'newline', line: index + 1});
  }
  if (open.length) fail('unclosed-bracket', open[0]);
  if (carried) fail('incomplete', lines.length);
  for (; indents.length > 1; indents.pop()) tokens.push({type: 'dedent', line: lines.length});
  tokens.push({type: 'end', line: lines.length});
  return tokens;
}

// ---------- Parser (recursive descent, tokens → tree) ----------

// The part after ":" inside an f-string's braces: [fill][< > ^][+][0][width][,][.2f, .0%, .3e, d or s]
const SPEC = /^(?:(.)?([<>^]))?(\+)?(0)?(\d+)?(,)?(\.\d{1,2}[fe%]|[dfes%])?$/u;

function parse(tokens, names) {
  // loops: are we inside a loop right now? shared: the names the function we are in calls "global" (null outside a function)
  let pos = 0, loops = 0, shared = null;
  const refs = [], variables = new Set(), functions = new Set();   // gathered for the name check at the end
  const tok = () => tokens[pos];
  const take = () => tokens[pos++];
  const isOp = (value) => tok().type === 'op' && tok().value === value;
  const isWord = (value) => tok().type === 'name' && tok().value === value;
  const lineEnds = () => tok().type === 'newline';
  // A name the learner may choose (not a reserved word), or null.
  const freeName = () => (tok().type === 'name' && !RESERVED.includes(tok().value) ? take().value : null);

  // Can this token end a value (text, number, name, closing bracket) or, with the opening brackets, start one?
  const isValue = ({type, value}, brackets) => ['str', 'fstr', 'num'].includes(type)
    || (type === 'name' ? !RESERVED.includes(value) || CONSTANTS.has(value) : brackets.includes(value));
  // Is this the first token of a new statement: a word such as "for", a call or an assignment?
  const opensStatement = (at) => tokens[at].type === 'name' && (OPENERS.includes(tokens[at].value)
    || (!RESERVED.includes(tokens[at].value) && tokens[at + 1].type === 'op' && ['(', ...ASSIGN].includes(tokens[at + 1].value)));

  // The friendliest complaint about the token we are stuck on: what is missing, and where.
  function stuck() {
    const here = tok(), {type, line} = here, last = tokens[pos - 1], word = clip(here.text ?? '');
    if (type === 'indent') fail('indent-unexpected', line);
    if (type === 'fend') fail('bad-fstring', line);
    if (type === 'newline' || type === 'dedent' || type === 'end') fail('incomplete', line);
    if (!last?.text) fail('unexpected', line, {word});   // nothing comes before it on its line
    const before = clip(last.text);
    if (isValue(last, ')]}')) {
      // 'It's fine': the text ended at its second quote, and the next word touches it.
      if (type === 'name' && here.glued && (last.type === 'str' || last.type === 'fstr')) fail('quote-inside', line);
      if (!here.depth && opensStatement(pos)) fail('own-line', line, {word});
      const joined = here.glued && last.type === 'num';   // 2x: a sign is missing, not a comma
      if (isValue(here, '([{')) fail(here.depth && !joined ? 'missing-comma' : 'two-values', line, {before, word});
    }
    fail('unexpected-after', line, {word, before});
  }
  const expectOp = (value) => (isOp(value) ? take() : stuck());
  function colon() {
    if (lineEnds()) fail('missing-colon', tok().line);
    expectOp(':');
  }
  // The check of an if / elif / while, up to and including its colon.
  function condition() {
    const cond = expression();
    if (cond.type === 'name') cond.alone = true;
    if (isOp('=')) fail('assign-in-check', tok().line);
    colon();
    return cond;
  }
  // What belongs to the statement on line `header`: the pushed-in lines after its colon, or simple
  // statements on the same line, as in "if x > 2: print(x)".
  function block(header, loop) {
    const outer = loops, body = [];
    if (loop) loops++;
    if (!lineEnds()) {
      // Python itself wants a statement with a block of its own on a new line.
      if (tok().type === 'name' && ['if', 'while', 'for', 'def'].includes(tok().value)) fail('same-line', tok().line);
      body.push(...simpleLine());
    } else {
      take();
      if (tok().type !== 'indent') fail('indent-expected', tok().type === 'end' ? header : tok().line);
      take();
      while (tok().type !== 'dedent') body.push(...statement());
      take();
    }
    loops = outer;
    return body;
  }

  // One line of the program, as a list: a statement with a block of its own, or the simple ones on the line.
  function statement() {
    const {type, value: word, line} = tok();
    if (type === 'indent') fail('indent-unexpected', line);
    if (type === 'name') {
      if (word === 'if') return [ifStatement()];
      if (word === 'elif' || word === 'else') fail('else-alone', line, {word});
      if (word === 'while') { take(); return [orElse({type: 'while', line, cond: condition(), body: block(line, true)})]; }
      if (word === 'for') return [forStatement()];
      if (word === 'def') return [defStatement()];
    }
    return simpleLine();
  }
  // Simple statements up to the end of the line, with ";" between them: x = 1; y = 2
  function simpleLine() {
    const nodes = [];
    do nodes.push(simple()); while (isOp(';') && take() && !lineEnds());
    if (!lineEnds()) stuck();
    take();
    return nodes;
  }
  const ends = () => lineEnds() || isOp(';');   // is this where a simple statement stops?

  function simple() {
    const {type, value: word, line} = tok();
    if (type === 'name') {
      if (word === 'import' || word === 'from') fail('no-import', line);
      if (word === 'pass') { take(); return {type: 'pass', line}; }
      if (word === 'break' || word === 'continue') {
        take();
        if (!loops) fail('loop-word-outside', line, {word});
        return {type: word, line};
      }
      if (word === 'return') {
        take();
        if (!shared) fail('return-outside', line);
        return {type: 'return', line, value: ends() ? null : expressionList()};
      }
      if (word === 'global') {   // these names stay the program's own, also when the function gives them a value
        take();
        do shared?.add(freeName() ?? stuck()); while (isOp(',') && take());
        return {type: 'global', line};
      }
      // "match" is a Python word only at the start of a "match value:" line.
      if (word === 'match' && ['name', 'num', 'str', 'fstr'].includes(tokens[pos + 1].type)) fail('not-here', line, {word});
      if (word === 'del') {   // only "del items[i]" and "del prices[key]"
        take();
        const target = expression();
        if (target.type !== 'index') stuck();
        return {type: 'del', line, target};
      }
    }
    slips();
    let value = expressionList();
    if (value.type === 'name' && isOp(':')) {   // weeks: int = 8 says what kind of value is meant; Python does not check it
      const count = refs.length;
      take();
      expression();
      refs.length = count;
      if (ends()) { variables.add(value.name); return {type: 'pass', line}; }   // "name: str" alone only announces the name
    }
    if (tok().type === 'op' && ASSIGN.includes(tok().value)) {
      const op = tok().value.slice(0, -1), targets = [];   // op: '' for a plain "="
      do {   // a = b = 0 puts one value in several places
        const places = value.type === 'tuple' && !op ? value.items : [value];   // x, y = ... fills several places
        if (!places.length || !places.every((item) => item.type === 'name' || item.type === 'index')) fail('value-on-left', line);
        take();
        for (const item of places) if (item.type === 'name') variables.add(item.name);
        targets.push(value);
        value = expressionList();
      } while (isOp('=') && !op);
      return {type: 'assign', line, targets, op, value};
    }
    // print "hi" (a command followed by something, without brackets)
    if (value.type === 'name' && !ends() && (BUILTINS.includes(value.name) || names?.includes(value.name))) {
      fail('needs-brackets', line, {name: value.name});
    }
    if (value.type === 'name') value.alone = true;
    return {type: 'expr', line, value};
  }

  // Slips at the start of a line that have a message of their own.
  function slips() {
    const {type, value: name, text, line} = tok(), next = tokens[pos + 1];
    const assigns = (at) => tokens[at].type === 'op' && ASSIGN.includes(tokens[at].value);
    const [sign, twin, after] = tokens.slice(pos + 1, pos + 4).map((token) => token.text);
    if (type === 'name' && (sign === '+' || sign === '-') && twin === sign && (after === undefined || after === ';')) {   // x++ is from other languages
      fail('no-plus-plus', line, {op: sign + sign, name, short: `${sign}=`});
    }
    if (type === 'num' && /^\d+$/.test(text) && next.type === 'name' && next.glued && assigns(pos + 2)) {   // 2nd_place = "Bo"
      const rest = next.value.replace(/^(st|nd|rd|th)_/, '');
      fail('number-name', line, {example: rest.length > 1 ? `${rest}_${text}` : rest + text});
    }
    if (type !== 'name' || RESERVED.includes(name)) return;
    let end = pos;   // my name = "Ana"
    while (tokens[end].type === 'name' && !RESERVED.includes(tokens[end].value)) end++;
    if (end - pos > 1 && assigns(end)) fail('name-space', line, {joined: tokens.slice(pos, end).map((token) => token.value).join('_')});
    // whlie x < 5: a word nobody defined, close to a Python word, on a line shaped like a statement:
    // a value follows it, or nothing does, or the line has a colon of its own.
    if (variables.has(name) || functions.has(name) || BUILTINS.includes(name) || names?.includes(name) || assigns(pos + 1)) return;
    if (next.text === ':' && tokens[pos + 2].type !== 'newline') return;   // weeks: int = 8
    let header = false;
    for (let at = pos; tokens[at].type !== 'newline'; at++) header ||= tokens[at].depth === 0 && tokens[at].text === ':';
    if (!header && next.type !== 'newline' && !['name', 'num', 'str', 'fstr'].includes(next.type)) return;
    const guess = closest(name, OPENERS, name.length === 2 ? 3 : name.length);   // "fi" may be one slip away from "if"
    if (guess) fail('word-typo', line, {name, guess});
  }

  // Starts at "if" or "elif"; an elif becomes an if nested in the else branch.
  function ifStatement() {
    const {line, value: keyword} = take();
    const node = {type: 'if', line, keyword, cond: condition(), body: block(line)};
    return isWord('elif') ? Object.assign(node, {orelse: [ifStatement()], elseLine: null}) : orElse(node);
  }
  // The "else:" that may close an if or a loop, with its lines.
  function orElse(node) {
    const elseLine = isWord('else') ? take().line : null;
    if (elseLine && isWord('if')) fail('else-if', elseLine);
    if (elseLine) colon();
    return Object.assign(node, {elseLine, orelse: elseLine ? block(elseLine) : []});
  }

  function forStatement() {
    const {line} = take(), targets = [];   // several names unpack each item: for i, item in enumerate(items):
    const bracket = isOp('(') && take();   // the names may sit in brackets: for (name, count) in laps.items():
    do targets.push(freeName()); while (isOp(',') && take());
    if (bracket && !(isOp(')') && take())) fail('for-form', line);
    if (targets.includes(null) || !isWord('in')) fail('for-form', line);
    take();
    if (lineEnds() || isOp(':')) fail('for-form', line);
    const iter = expression();
    if (!lineEnds() && !isOp(':')) fail('for-form', line);
    colon();
    for (const name of targets) variables.add(name);
    return orElse({type: 'for', line, targets, iter, body: block(line, true)});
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
    const node = {type: 'def', line, name, params, defaults, shared: new Set()}, outer = [loops, shared];
    [loops, shared] = [0, node.shared];   // a loop around a def does not reach into it
    node.body = block(line);
    [loops, shared] = outer;
    return node;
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
    if (isOp('-') || isOp('+')) return {type: 'sign', op: take().value, value: unary()};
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
        if (!METHODS.has(name)) fail(METHODS.has(latin(name)) ? 'mixed-letters' : 'unknown-dot', line, {name});
        if (isOp('(')) { take(); node = {type: 'method', object: node, name, ...argumentsOf()}; }
        else refs.push(node = {type: 'attr', object: node, name, line});   // the method itself, to hand over: key=d.get
      } else return node;
    }
  }
  function primary() {
    const {type, value, line} = tok();
    if (type === 'num') { take(); return {type: 'value', value}; }
    if (type === 'str' || type === 'fstr') {   // texts side by side are one text: "Good " "morning"
      const parts = [];
      for (; tok().type === 'str' || tok().type === 'fstr'; take()) parts.push(...(tok().type === 'str' ? [tok().value] : fstring(tok().value, tok().line)));
      return parts.every(isText) ? {type: 'value', value: parts.join('')} : {type: 'fstring', parts};
    }
    if (isOp('(')) {   // (value) just groups; a comma makes a tuple: (), (1,), (1, 2)
      take();
      if (isOp(')')) { take(); return {type: 'tuple', items: []}; }
      const first = expression();
      if (isOp(')')) { take(); return first; }
      between('()');
      return {type: 'tuple', items: [first, ...sequenceOf('()')]};
    }
    if (isOp('[')) { take(); return {type: 'list', items: sequenceOf('[]')}; }
    if (isOp('{')) {
      take();
      const pairs = [];
      while (!isOp('}')) {
        const key = expression();
        if (isOp(',') || isOp('}')) fail('not-here', line, {word: '{1, 2}'});   // a set
        if (!isOp(':')) between('{}');
        expectOp(':');
        pairs.push([key, expression()]);
        between('{}');
      }
      take();
      return {type: 'dict', pairs};
    }
    if (type !== 'name') stuck();
    if (CONSTANTS.has(value)) { take(); return {type: 'value', value: CONSTANTS.get(value)}; }
    if (NOT_HERE.includes(value)) fail('not-here', line, {word: value});
    if (RESERVED.includes(value)) stuck();
    take();
    const node = {type: isOp('(') ? 'call' : 'name', name: value, line};
    refs.push(node);
    if (node.type === 'call') { take(); Object.assign(node, argumentsOf()); }
    return node;
  }
  // After an item inside brackets comes the closing bracket or a comma. A "for" there makes a
  // comprehension, as in [n * 2 for n in numbers]: real Python that the course leaves out.
  function between([open, close]) {
    if (isOp(close)) return;
    if (isWord('for')) fail('not-here', tok().line, {word: `${open}... for ...${close}`});
    expectOp(',');
  }
  // Comma-separated values up to the closing bracket (the opening one is already taken).
  function sequenceOf(pair) {
    const items = [];
    while (!isOp(pair[1])) {
      items.push(expression());
      between(pair);
    }
    take();
    return items;
  }
  // The values inside the brackets of a call. The name=value ones are kept apart and must come last.
  function argumentsOf() {
    const args = [], kwargs = [];
    // A command may be handed over without its brackets, as in key=len or key=d.get: here it is a value.
    const handed = (node) => (node.type === 'name' || node.type === 'attr' ? Object.assign(node, {handed: true}) : node);
    while (!isOp(')')) {
      if (tok().type === 'name' && tokens[pos + 1].type === 'op' && tokens[pos + 1].value === '=') {
        const word = take().value;
        take();
        kwargs.push([word, handed(expression())]);
      } else if (kwargs.length) stuck();
      else if (isOp('*')) { take(); args.push({type: 'spread', value: expression()}); }   // print(*items) hands over every item
      else args.push(handed(expression()));
      between('()');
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
        const [, code, flag] = /^(.*?)(?:!([rs]))?$/s.exec(raw.slice(i + 1, split < 0 ? end : split));   // {name!r}
        const outer = [tokens, pos];
        tokens = [...scan(code, line), {type: 'fend', line}];
        pos = 0;
        const value = expressionList();
        if (tok().type !== 'fend') stuck();
        [tokens, pos] = outer;
        parts.push(unescape(text), {value, spec, flag});
        text = '';
        i = end;
      }
    }
    parts.push(unescape(text));
    return parts;
  }

  const body = [];
  while (tok().type !== 'end') body.push(...statement());

  // Name check, so a typo is reported before the program starts. A name that is assigned somewhere
  // is left to run time. Unknown names can only be judged when the host told us its commands.
  // A command without its brackets is fine where it is handed over (key=len), and so is a kind of
  // value such as int next to something (type(x) == int). Anywhere else it is nearly always a forgotten ().
  const known = new Set([...BUILTINS, ...(names ?? []), ...functions]);
  for (const {type, name, line, handed, alone} of refs) {
    if (type === 'attr') { if (!handed) fail('needs-brackets', line, {name}); continue; }
    if (variables.has(name)) continue;
    if (!known.has(name)) { if (names) unknownName(name, line, [...known, ...variables]); }
    else if (type === 'name' && !handed && (alone || !NAMED_KINDS.includes(name))) fail('needs-brackets', line, {name});
  }
  return {body};
}

// Check and parse a program. Pass the host command names to also catch misspelled names up front.
export function compile(source, {names} = {}) {
  return parse(tokenize(String(source)), Array.isArray(names) ? names : null);
}

// ---------- Values ----------

// Python values as JavaScript ones: text → string, whole number → number (a BigInt once it is too
// big to stay exact), True / False → boolean, None → null, list → Array (a set is a marked one).
// Decimals, tuples, dictionaries, functions and built-ins used as values get a small class each.
class Float { constructor(n) { this.n = n; } }   // 3.0 has to stay different from 3
class Tuple { constructor(items) { this.items = items; } }
class Fn { constructor(node, defaults) { this.node = node; this.name = node.name; this.defaults = defaults; } }   // made by def; defaults: name → value
// A built-in used as a value: handed over as in key=len or key=d.get, or a kind of value such as
// int, which is what type() answers. `entry` is what calling it does, in the shape of BUILT below.
class Native { constructor(name, entry, kind = false) { this.name = name; this.entry = entry; this.kind = kind; } }
class Dict {
  constructor(pairs = []) {
    this.map = new Map();   // hash(key) → [key, value], in the order the keys were added
    for (const [key, value] of pairs) this.set(key, value);
  }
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
// A whole number is a plain number while JavaScript can hold it exactly; a bigger one is a BigInt, so that it keeps every digit as in Python.
const isBig = (value) => typeof value === 'bigint';
const fit = (big) => (big >= Number.MIN_SAFE_INTEGER && big <= Number.MAX_SAFE_INTEGER ? Number(big) : big);
const isNum = (value) => typeof value === 'number' || typeof value === 'boolean' || isBig(value) || value instanceof Float;   // True and False count as 1 and 0
const isFloat = (value) => value instanceof Float || (typeof value === 'number' && !Number.isInteger(value));   // a host command may hand over a bare 2.5
const isWhole = (value) => Number.isInteger(value) || typeof value === 'boolean' || isBig(value);
const num = (value) => (value instanceof Float ? value.n : Number(value));   // for a very big whole number this is only close
const make = (n, float) => (float ? new Float(n) : n);
const negate = (value) => (isBig(value) ? fit(-value) : make(-num(value), isFloat(value)));
// Two numbers compared: below 0 when a is the smaller one, 0 when they are equal. Two whole numbers are compared exactly.
const gap = (a, b) => (isWhole(a) && isWhole(b) && (isBig(a) || isBig(b)) ? Number(BigInt(a) - BigInt(b)) : num(a) - num(b));
// The items of a list or tuple, or the letters of a text (whole characters, so emoji stay in one piece); null for anything else.
const sequence = (value) => (Array.isArray(value) ? value : value instanceof Tuple ? value.items : isText(value) ? Array.from(value) : null);
// Everything a for loop can go through: the same, and the keys of a dictionary.
const iterate = (value) => (value instanceof Dict ? value.pairs().map(([key]) => key) : sequence(value));
const truthy = (value) => !(value === null || value === false || (isNum(value) && num(value) === 0) || iterate(value)?.length === 0);
const isCommand = (value) => value instanceof Fn || (value instanceof Native && !value.kind);
// Refuse to build giant lists or texts: a runaway loop would freeze the page.
const sized = (value) => (value.length > MAX_ITEMS ? fail('too-long') : value);
// How built-ins and methods turn down a value they can't work with.
const need = (name, ok) => ok || fail('bad-value', null, {name});
const textFor = (name, value) => (isText(value) ? value : fail('bad-value', null, {name}));
const itemsFor = (name, value) => iterate(value) ?? fail('bad-value', null, {name});

// The text a dictionary finds a key by. Equal keys (1, 1.0 and True) share one.
function hash(key) {
  if (isText(key)) return JSON.stringify(key);
  if (isNum(key)) return String(isBig(key) ? key : num(key));
  if (key === null) return 'None';
  if (key instanceof Tuple) return `(${key.items.map(hash).join(',')})`;
  return fail('bad-key');
}

// A set, kept simple: a list without doubles, marked so that print() shows it in { }. Its items
// stay in the order they came in (Python promises no order at all).
const group = (items) => Object.defineProperty([...new Dict(items.map((item) => [item, item])).map.values()].map(([item]) => item), 'set', {value: true});
// What d.keys(), d.values() and d.items() give: a list that print() shows with its Python name.
const view = (name, items) => Object.defineProperty(items, 'view', {value: name});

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
  if (isBig(value)) return String(value);
  if (typeof value === 'number') return !Number.isInteger(value) ? floatText(value) : Number.isSafeInteger(value) ? String(value) : BigInt(value).toString();
  if (value instanceof Fn) return 'function';
  if (value instanceof Native) return value.kind ? `<class '${value.name}'>` : `<built-in function ${value.name}>`;
  if (Array.isArray(value) && value.range) return `range(${value.range.join(', ')})`;
  const [open, items, close] = Array.isArray(value) ? (value.set ? ['{', value, '}'] : ['[', value, ']'])
    : value instanceof Tuple ? ['(', value.items, ')'] : value instanceof Dict ? ['{', value.pairs(), '}'] : [];
  if (!items) return String(value);
  if (inside.includes(value)) return `${open}...${close}`;
  const deeper = [...inside, value];
  const texts = items.map((item) => (value instanceof Dict ? `${show(item[0], false, deeper)}: ${show(item[1], false, deeper)}` : show(item, false, deeper)));
  const text = open + texts.join(', ') + (value instanceof Tuple && items.length === 1 ? ',' : '') + close;
  return value.view ? `${value.view}(${text})` : Array.isArray(value) && value.set && !items.length ? 'set()' : text;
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
  return value instanceof Fn || value instanceof Native ? 'function' : 'none';
}
// What Python calls the kind of a value: type(3) prints <class 'int'>.
function typeName(value) {
  if (isText(value)) return 'str';
  if (typeof value === 'boolean') return 'bool';
  if (isNum(value)) return isFloat(value) ? 'float' : 'int';
  if (Array.isArray(value)) return value.range ? 'range' : value.set ? 'set' : 'list';
  if (value instanceof Native) return value.kind ? 'type' : 'builtin_function_or_method';
  return value instanceof Dict ? 'dict' : value instanceof Tuple ? 'tuple' : value instanceof Fn ? 'function' : 'NoneType';
}

// The part after ":" in an f-string's braces, applied: decimals, percent, thousands commas, a plus
// sign, padding. `flag` is the letter after "!": {name!r} shows a text with its quotes.
function formatted(value, spec, flag) {
  if (flag) value = flag === 'r' ? repr(value) : format(value);
  if (!spec) return format(value);
  const [, fill = ' ', side, plus, zero, width = 0, comma, type = ''] = SPEC.exec(spec) ?? fail('bad-format', null, {spec});
  const number = isNum(value), kind = type.at(-1), digits = Number(type.slice(1, -1) || 6), n = number && num(value);
  if (!(number || isText(value)) || (kind === 's' ? number : (plus || comma || type) && !number) || (kind === 'd' && isFloat(value))) fail('bad-format', null, {spec});
  let text = !number ? value : kind === 'f' ? fixed(n, digits) : kind === '%' ? `${fixed(n * 100, digits)}%`
    : kind === 'e' ? n.toExponential(digits).replace(/e([-+])(\d)$/, 'e$10$2') : format(isFloat(value) || isBig(value) ? value : n);
  if (plus && !text.startsWith('-')) text = `+${text}`;
  if (comma) text = text.replace(/\d+/, (whole) => whole.replace(/\B(?=(\d{3})+$)/g, ','));
  const gap = Math.max(0, Number(width) - Array.from(text).length);
  if (gap > MAX_ITEMS) fail('too-long');
  if (zero && number && !side) return text.replace(/^[-+]?/, (sign) => sign + '0'.repeat(gap));   // 007, -07
  const left = (side ?? (number ? '>' : '<')) === '<' ? 0 : side === '^' ? Math.floor(gap / 2) : gap;   // numbers go right, text left
  return fill.repeat(left) + text + fill.repeat(gap - left);
}

// "{} is {age}".format(name, age=9): every {place} filled with one of the values handed to format().
function fillPlaces(text, args, named) {
  let auto = 0;   // which value the next empty {} takes
  return sized(text.replace(/\{\{|\}\}|\{([^{}!:]*)(?:!([rs]))?(?::([^{}]*))?\}|[{}]/gu, (all, field, flag, spec = '') => {
    if (field === undefined) return all.length === 2 ? all[0] : fail('bad-places');   // {{ and }} are plain braces; one alone is a slip
    const index = field === '' ? auto++ : /^\d+$/.test(field) ? Number(field) : -1;
    const found = index < 0 ? named.find(([word]) => word === field) : index < args.length ? [field, args[index]] : null;
    return formatted((found ?? fail('bad-places'))[1], spec, flag);
  }));
}

// "%s is %d" % (name, age): the older way to put values into a text. Each %s, %d or %f takes the
// next value; "-" and a width pad it, as in %-10s and %5.2f.
function percent(text, value) {
  const values = value instanceof Tuple ? [...value.items] : [value];
  const filled = text.replace(/%([-0]*)(\d*)(\.\d{1,2})?([^])?/gu, (all, flags, width, digits, kind) => {
    if (all === '%%') return '%';
    const side = flags.includes('-') ? '<' : flags.includes('0') ? '0' : '', item = values.shift();
    if (item === undefined || !kind || !'sdif'.includes(kind) || (digits && kind !== 'f')) fail('bad-percent');
    if (kind === 's') return formatted(format(item), (side === '<' ? '<' : '>') + width);
    if (!isNum(item)) fail('bad-percent');
    return kind === 'f' ? formatted(item, `${side}${width}${digits ?? '.6'}f`) : formatted(BUILT.int[2](item), `${side}${width}d`);
  });
  if (values.length) fail('bad-percent');
  return sized(filled);
}

// `depth` stops two lists that each contain themselves from being compared for ever.
function equal(a, b, depth = 0) {
  if (a === b) return true;
  if (isNum(a) && isNum(b)) return gap(a, b) === 0;
  if (depth > MAX_DEPTH) fail('too-long');
  if (a instanceof Dict && b instanceof Dict) {
    return a.map.size === b.map.size && a.pairs().every(([key, value]) => b.has(key) && equal(value, b.get(key), depth + 1));
  }
  const [x, y] = Array.isArray(a) && Array.isArray(b) ? [a, b] : a instanceof Tuple && b instanceof Tuple ? [a.items, b.items] : [];
  return Boolean(x) && x.length === y.length && x.every((item, i) => equal(item, y[i], depth + 1));
}

// Does a come before b? Numbers go by size, text by the alphabet, lists and tuples by their first different item.
function before(op, a, b, depth = 0) {
  if (isNum(a) && isNum(b)) return gap(a, b) < 0;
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

// Whole numbers too big for JavaScript's own numbers, worked out exactly the way Python does it.
// The answer may have as many digits as Python agrees to print (4300).
function exact(op, x, y) {
  if (op === '**' && Number(y) * Math.log10(Math.abs(Number(x)) || 1) > 4300) fail('too-big');
  let rest = '//%'.includes(op) ? x % y : 0n;
  if (rest !== 0n && (rest < 0n) !== (y < 0n)) rest += y;   // like Python, // rounds down and % takes the sign of the divisor
  const result = op === '+' ? x + y : op === '-' ? x - y : op === '*' ? x * y : op === '**' ? x ** y : op === '%' ? rest : (x - rest) / y;
  if (String(result).length > 4300) fail('too-big');
  return fit(result);
}

function binary(op, a, b) {
  if (op === '%' && isText(a)) return percent(a, b);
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
    if (!float && (isBig(a) || isBig(b) || !Number.isSafeInteger(result))) return exact(op, BigInt(a), BigInt(b));
    if (Number.isNaN(result)) fail('type-op', null, {op});   // (-8) ** 0.5 has no ordinary answer
    if (!Number.isFinite(result)) fail('too-big');
    return make(result, float);
  }
  if (op === '+') {
    if (isText(a) && isText(b)) return sized(a + b);
    if (Array.isArray(a) && Array.isArray(b)) return sized([...a, ...b]);
    if (a instanceof Tuple && b instanceof Tuple) return new Tuple(sized([...a.items, ...b.items]));
    if ((isText(a) && isNum(b)) || (isNum(a) && isText(b))) fail('type-add');
  }
  if (op === '*') {   // "ab" * 3, [0] * 3 or (0,) * 3, either way round
    const [value, times] = isWhole(b) ? [a, Number(b)] : [b, isWhole(a) ? Number(a) : NaN], items = value instanceof Tuple ? value.items : value;
    if ((isText(items) || Array.isArray(items)) && Number.isInteger(times)) {
      if (items.length * times > MAX_ITEMS) fail('too-long');
      if (isText(items)) return items.repeat(Math.max(0, times));
      const repeated = Array.from({length: Math.max(0, times)}, () => items).flat();
      return value instanceof Tuple ? new Tuple(repeated) : repeated;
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
// `keys` are what to go by when key= was given, one per item; otherwise the items themselves.
function sort(list, reverse, keys) {
  const order = (a, b) => (compare('<', a, b) ? -1 : compare('<', b, a) ? 1 : 0), by = keys ?? list;
  const places = list.map((item, i) => i).sort(truthy(reverse) ? (a, b) => order(by[b], by[a]) : (a, b) => order(by[a], by[b]));
  return Object.assign(list, places.map((i) => list[i]));
}

// The first smallest (op "<") or largest (op ">") of some values, or of the items of one list or
// text. `keys` as for sort.
function extreme(name, op, args, keys) {
  const items = args.length === 1 ? iterate(args[0]) : args, by = keys ?? items;
  need(name, items?.length);
  return items[by.reduce((best, key, i) => (compare(op, key, by[best]) ? i : best), 0)];
}

const natives = new Map();
// The one object that stands for a built-in used as a value, so that type(3) == int holds.
function native(name) {
  if (!natives.has(name)) natives.set(name, new Native(name, Object.hasOwn(BUILT, name) ? BUILT[name] : null, KINDS.includes(name)));
  return natives.get(name);
}

// Built-ins that need nothing from the running program (print and input are handled by the
// evaluator). Each entry: the fewest and the most values it takes, then what it does.
const BUILT = {
  range: [1, 3, (...args) => {
    if (!args.every(Number.isInteger)) fail(args.every(isWhole) ? 'too-long' : 'whole-numbers', null, {name: 'range'});   // a BigInt is whole, but far too many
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
    if (isNum(value)) return isBig(value) ? value : Math.trunc(num(value));
    if (!isText(value) || !/^\s*[-+]?\d+\s*$/.test(value)) fail('bad-int', null, {value: format(value)});
    return fit(BigInt(value.replace('+', '')));
  }],
  float: [1, 1, (value) => {
    if (isNum(value)) return new Float(num(value));
    if (!isText(value) || !/^\s*[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?\s*$/i.test(value)) fail('bad-float', null, {value: format(value)});
    return new Float(Number(value));
  }],
  bool: [1, 1, truthy],
  abs: [1, 1, (value) => need('abs', isNum(value)) && (isBig(value) ? fit(value < 0n ? -value : value) : make(Math.abs(num(value)), isFloat(value)))],
  // round(x) gives a whole number, round(x, 2) keeps the kind of x; a negative count rounds to tens, hundreds, ...
  round: [1, 2, (value, digits = null) => {
    need('round', isNum(value) && (digits === null || isWhole(digits)));
    if (isBig(value)) return value;
    const places = Number(digits ?? 0), unit = 10 ** Math.max(0, -places);
    return make(Number(fixed(num(value) / unit, Math.min(Math.max(places, 0), 99))) * unit, digits !== null && isFloat(value));
  }],
  min: [1, Infinity, (args, keys) => extreme('min', '<', args, keys)],
  max: [1, Infinity, (args, keys) => extreme('max', '>', args, keys)],
  sum: [1, 2, (items, start = 0) => itemsFor('sum', items).reduce((total, item) => binary('+', total, item), start)],
  sorted: [1, 1, (items, reverse = false, keys) => sort([...itemsFor('sorted', items)], reverse, keys)],
  list: [0, 1, (items = []) => [...itemsFor('list', items)]],
  enumerate: [1, 2, (items, start = 0) => need('enumerate', Number.isInteger(start)) && itemsFor('enumerate', items).map((item, i) => new Tuple([start + i, item]))],
  zip: [1, Infinity, (args) => {
    const lists = args.map((arg) => itemsFor('zip', arg));
    return Array.from({length: Math.min(...lists.map((list) => list.length))}, (_, i) => new Tuple(lists.map((list) => list[i])));
  }],
  reversed: [1, 1, (items) => [...itemsFor('reversed', items)].reverse()],
  // dict() takes a dictionary, a list of pairs, and name=value: dict(Mia=4, Leo=2)
  dict: [0, 1, (pairs = [], named = []) => new Dict([...(pairs instanceof Dict ? pairs.pairs() : itemsFor('dict', pairs).map((pair) => need('dict', sequence(pair)?.length === 2) && sequence(pair))), ...named])],
  set: [0, 1, (items = []) => group(itemsFor('set', items))],
  tuple: [0, 1, (items = []) => new Tuple([...itemsFor('tuple', items)])],
  type: [1, 1, (value) => native(typeName(value))],
  // isinstance(x, int) or isinstance(x, (int, float)); as in Python, True and False also count as int.
  isinstance: [2, 2, (value, kinds) => (kinds instanceof Tuple ? kinds.items : [kinds]).some((kind) => need('isinstance', kind instanceof Native && kind.kind)
    && (kind.name === typeName(value) || (kind.name === 'int' && typeof value === 'boolean')))],
  pow: [2, 2, (base, power) => binary('**', base, power)],
  divmod: [2, 2, (a, b) => new Tuple([binary('//', a, b), binary('%', a, b)])],
  any: [1, 1, (items) => itemsFor('any', items).some((item) => truthy(item))],
  all: [1, 1, (items) => itemsFor('all', items).every((item) => truthy(item))],
  ord: [1, 1, (text) => need('ord', isText(text) && Array.from(text).length === 1) && text.codePointAt(0)],
  chr: [1, 1, (code) => need('chr', Number.isInteger(code) && code >= 0 && code <= 0x10ffff) && String.fromCodePoint(code)],
  repr: [1, 1, (value) => repr(value)],
  format: [1, 2, (value, spec = '') => formatted(value, textFor('format', spec))],
};

// Where a part of a text starts, counted in whole characters (-1 when it is not there).
const countedAt = (text, at) => (at < 0 ? at : Array.from(text.slice(0, at)).length);
// strip, lstrip and rstrip: cut spaces (or the given letters) off the start and/or the end of a text.
function strip(name, text, chars, start, end) {
  const letters = Array.from(text), drop = (letter) => (chars === null ? /\s/.test(letter) : textFor(name, chars).includes(letter));
  let from = 0, to = letters.length;
  while (start && from < to && drop(letters[from])) from++;
  while (end && to > from && drop(letters[to - 1])) to--;
  return letters.slice(from, to).join('');
}
// ljust, rjust, center and zfill: fill a text up to a width. `front` says how much of the gap goes before it.
function pad(name, text, width, fill, front) {
  need(name, Number.isInteger(width) && isText(fill) && Array.from(fill).length === 1);
  const gap = Math.max(0, width - Array.from(text).length), before = front(gap);
  if (gap > MAX_ITEMS) fail('too-long');
  return fill.repeat(before) + text + fill.repeat(gap - before);
}

// Methods, in the same shape; the value before the dot comes first.
const TEXT = {
  upper: [0, 0, (text) => text.toUpperCase()],
  lower: [0, 0, (text) => text.toLowerCase()],
  strip: [0, 1, (text, chars = null) => strip('strip', text, chars, true, true)],
  lstrip: [0, 1, (text, chars = null) => strip('lstrip', text, chars, true, false)],
  rstrip: [0, 1, (text, chars = null) => strip('rstrip', text, chars, false, true)],
  swapcase: [0, 0, (text) => Array.from(text, (letter) => (letter === letter.toUpperCase() ? letter.toLowerCase() : letter.toUpperCase())).join('')],
  ljust: [1, 2, (text, width, fill = ' ') => pad('ljust', text, width, fill, () => 0)],
  rjust: [1, 2, (text, width, fill = ' ') => pad('rjust', text, width, fill, (gap) => gap)],
  // Like Python, an odd gap puts the extra space in front when the width is odd too.
  center: [1, 2, (text, width, fill = ' ') => pad('center', text, width, fill, (gap) => Math.floor(gap / 2) + (gap & width & 1))],
  zfill: [1, 1, (text, width) => {   // the zeros go after a sign: -007
    const sign = /^[-+]?/.exec(text)[0];
    return sign + pad('zfill', text.slice(sign.length), need('zfill', Number.isInteger(width)) && width - sign.length, '0', (gap) => gap);
  }],
  title: [0, 0, (text) => text.toLowerCase().replace(/(^|\P{L})(\p{L})/gu, (all, gap, letter) => gap + letter.toUpperCase())],
  capitalize: [0, 0, (text) => text.slice(0, 1).toUpperCase() + text.slice(1).toLowerCase()],
  replace: [2, 2, (text, old, fresh) => sized(text.replaceAll(textFor('replace', old), textFor('replace', fresh)))],
  split: [0, 1, (text, sep = null) => (sep === null ? text.trim().split(/\s+/).filter(Boolean) : text.split(need('split', textFor('split', sep))))],
  join: [1, 1, (text, items) => sized(itemsFor('join', items).map((item) => textFor('join', item)).join(text))],
  startswith: [1, 1, (text, start) => text.startsWith(textFor('startswith', start))],
  endswith: [1, 1, (text, end) => text.endsWith(textFor('endswith', end))],
  find: [1, 1, (text, part) => countedAt(text, text.indexOf(textFor('find', part)))],
  rfind: [1, 1, (text, part) => countedAt(text, text.lastIndexOf(textFor('rfind', part)))],
  index: [1, 1, (text, part) => need('index', text.includes(textFor('index', part))) && countedAt(text, text.indexOf(part))],
  count: [1, 1, (text, part) => (textFor('count', part) ? text.split(part).length - 1 : Array.from(text).length + 1)],
  format: [0, Infinity, fillPlaces],
  isdigit: [0, 0, (text) => /^\p{Nd}+$/u.test(text)],
  isalpha: [0, 0, (text) => /^\p{L}+$/u.test(text)],
  isalnum: [0, 0, (text) => /^[\p{L}\p{Nd}]+$/u.test(text)],
  isspace: [0, 0, (text) => /^\s+$/.test(text)],
  // All its letters are capitals (or small ones), and it has at least one letter.
  isupper: [0, 0, (text) => text === text.toUpperCase() && text !== text.toLowerCase()],
  islower: [0, 0, (text) => text === text.toLowerCase() && text !== text.toUpperCase()],
};
const LIST = {
  append: [1, 1, (list, item) => void list.push(item)],
  pop: [0, 1, (list, index = -1) => { if (!list.length) fail('empty-pop'); return list.splice(position(list, index), 1)[0]; }],
  insert: [2, 2, (list, index, item) => void list.splice(need('insert', Number.isInteger(index)) && index, 0, item)],
  remove: [1, 1, (list, item) => void list.splice(find(list, item), 1)],
  sort: [0, 0, (list, reverse = false, keys) => void sort(list, reverse, keys)],
  reverse: [0, 0, (list) => void list.reverse()],
  index: [1, 1, find],
  count: [1, 1, (list, item) => list.filter((other) => equal(item, other)).length],
  extend: [1, 1, (list, items) => void list.push(...itemsFor('extend', items))],
  copy: [0, 0, (list) => [...list]],
  clear: [0, 0, (list) => void list.splice(0)],
};
// What a set can do (see group above).
const GROUP = {
  add: [1, 1, (set, item) => void (set.some((other) => equal(item, other)) || set.push(item))],
  discard: [1, 1, (set, item) => void (set.some((other) => equal(item, other)) && LIST.remove[2](set, item))],
  remove: LIST.remove,
  clear: LIST.clear,
};
const DICT = {
  get: [1, 2, (dict, key, fallback = null) => (dict.has(key) ? dict.get(key) : fallback)],
  keys: [0, 0, (dict) => view('dict_keys', iterate(dict))],
  values: [0, 0, (dict) => view('dict_values', dict.pairs().map(([, value]) => value))],
  items: [0, 0, (dict) => view('dict_items', dict.pairs().map((pair) => new Tuple(pair)))],
  pop: [1, 2, (dict, key, fallback) => (fallback !== undefined && !dict.has(key) ? fallback : dict.delete(key))],
  popitem: [0, 0, (dict) => {
    const last = need('popitem', dict.pairs().at(-1));
    dict.delete(last[0]);
    return new Tuple(last);
  }],
  update: [1, 1, (dict, other) => { for (const [key, value] of BUILT.dict[2](other).pairs()) dict.set(key, value); }],
  setdefault: [1, 2, (dict, key, fallback = null) => (dict.has(key) ? dict : (dict.set(key, fallback), dict)).get(key)],
  copy: [0, 0, (dict) => new Dict(dict.pairs())],
  clear: [0, 0, (dict) => void dict.map.clear()],
};
const METHODS = new Set([TEXT, LIST, GROUP, DICT].flatMap(Object.keys));
// The name=value settings some of them take, and the place each one fills: sorted(x, reverse=True).
// key= arrives as the finished keys, one per item (the evaluator works them out). dict() and
// "...".format() take any name=value: they get them all, as a list of pairs, after their values.
const ANY = 'any';
const SETTINGS = {sorted: {reverse: 1, key: 2}, sort: {reverse: 0, key: 1}, min: {key: 1}, max: {key: 1}, enumerate: {start: 1}, round: {ndigits: 1}, dict: ANY, format: ANY};
const arity = (name, expected, got) => fail(expected ? 'arg-count' : 'takes-nothing', null, {name, expected, got});

// Call a built-in or a method: check how many values it got, then put a name=value setting in its place.
function invoke(name, [least, most, action], args, kwargs) {
  if (args.length < least || args.length > most) arity(name, args.length < least ? least : most, args.length);
  const values = most === Infinity ? [args] : [...args];   // one that takes any number of values gets them as one list
  const places = Object.hasOwn(SETTINGS, name) ? SETTINGS[name] : {};
  if (places === ANY) values[most === Infinity ? 1 : most] = kwargs;
  else {
    for (const [word, value] of kwargs) {
      if (!Object.hasOwn(places, word)) fail('unknown-keyword', null, {name, word});
      values[places[word]] = value;
    }
  }
  return action(...values) ?? null;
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
  // Where a new value for a name goes: the function's own variables, unless it said "global name".
  const home = (name, scope) => (frames.at(-1)?.shared.has(name) ? globals : scope);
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
        const {targets, op} = node;
        if (op) {   // x += 1: read the old value, work out the new one, put it back in the same place
          const [target] = targets, place = target.type === 'index' ? yield* slot(target, scope) : null;
          const old = !place ? yield* evaluate(target, scope) : place.box instanceof Dict ? place.box.get(place.key) : place.box[place.key];
          yield* store(target, binary(op, old, yield* evaluate(node.value, scope)), scope, place);
          return;
        }
        const value = yield* evaluate(node.value, scope);
        for (const target of targets) {
          if (target.type !== 'tuple') { yield* store(target, value, scope); continue; }
          const values = unpack(value, target.items.length);
          for (const [i, item] of target.items.entries()) yield* store(item, values[i], scope);
        }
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
          if (!result) return yield* run(node.orelse, scope);   // the loop ended by itself: its else: runs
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
          targets.forEach((name, at) => home(name, scope).set(name, values[at]));
          yield event('loop', {name: targets.join(', '), value: repr(items[i])});
          const signal = yield* run(node.body, scope);
          if (signal === BREAK) return;
          if (signal && signal !== CONTINUE) return signal;
        }
        line = node.line;
        yield event('loop-end');
        return yield* run(node.orelse, scope);
      }
      case 'def': {
        const defaults = new Map();   // worked out once, when the def line runs
        for (const [i, fallback] of node.defaults.entries()) if (fallback) defaults.set(node.params[i], yield* evaluate(fallback, scope));
        home(node.name, scope).set(node.name, new Fn(node, defaults));
        return;
      }
      case 'return': return {value: node.value ? yield* evaluate(node.value, scope) : null};
      case 'break': yield event('break'); return BREAK;
      case 'continue': yield event('continue'); return CONTINUE;
      default: return;   // pass, global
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
      const owner = home(target.name, scope), before = owner.has(target.name) ? repr(owner.get(target.name)) : null;
      owner.set(target.name, value);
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
  function* evaluateArgs({name, args, kwargs}, scope) {
    const values = [], named = [];
    for (const node of args) {
      if (node.type === 'spread') values.push(...itemsFor(name, yield* evaluate(node.value, scope)));   // print(*items)
      else values.push(yield* evaluate(node, scope));
    }
    for (const [word, node] of kwargs) named.push([word, yield* evaluate(node, scope)]);
    return [values, named];
  }

  // Expressions are generators too, because a call inside one may run statements or host commands.
  function* evaluate(node, scope) {
    switch (node.type) {
      case 'value': return node.value;
      case 'name': {
        const {name} = node, owner = scopeOf(name, scope);
        if (!owner && isHost(name)) fail('needs-brackets', null, {name});
        const value = owner ? owner.get(name) : BUILTINS.includes(name) ? native(name) : unknown(name, scope);
        // The same rule as before the program ran (see parse): only a command that is handed over, or a kind of value, goes without brackets.
        if (!node.handed && (isCommand(value) || (value instanceof Native && node.alone))) fail('needs-brackets', null, {name});
        return value;
      }
      case 'attr': return new Native(node.name, methodOf(yield* evaluate(node.object, scope), node.name));
      case 'fstring': {
        let text = '';
        for (const part of node.parts) text += isText(part) ? part : formatted(yield* evaluate(part.value, scope), part.spec, part.flag);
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
        const self = yield* evaluate(node.object, scope), entry = methodOf(self, node.name);
        const [args, kwargs] = yield* evaluateArgs(node, scope);
        return yield* builtin(node.name, entry, self, args, kwargs);
      }
      case 'not': return !truthy(yield* evaluate(node.value, scope));
      case 'sign': {   // -x and +x
        const value = yield* evaluate(node.value, scope);
        const flipped = isNum(value) ? negate(value) : fail('type-op', null, {op: node.op});
        return node.op === '-' ? flipped : negate(flipped);   // +True is 1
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

  // The method `name` of a value, ready to be called with what is in its brackets. str.lower, on the
  // kind itself, is the method for any text: the text then comes first.
  function methodOf(self, name) {
    if (self === null) fail('none-dot', null, {name});
    const loose = self === native('str') && Object.hasOwn(TEXT, name);
    const table = isText(self) || loose ? TEXT : Array.isArray(self) ? (self.set ? GROUP : LIST) : self instanceof Dict ? DICT : {};
    const [least, most, action] = Object.hasOwn(table, name) ? table[name] : fail('unknown-dot', null, {name});
    return loose ? [least + 1, most + 1, (text, ...rest) => action(textFor(name, text), ...rest)] : [least, most, (...rest) => action(self, ...rest)];
  }
  // Only the learner's own functions, type() and isinstance() take a command as a plain value. Handed
  // to anything else it is nearly always a forgotten (): int(input), print(hop)
  function noStray(args) {
    const stray = args.find(isCommand);
    if (stray) fail('needs-brackets', null, {name: stray.name});
  }
  // Run a command that was handed over as a value. `name` is the built-in it was handed to.
  function* apply(name, command, args) {
    if (command instanceof Fn) return yield* enter(command.name, command, args, []);
    return invoke(command.name, need(name, command instanceof Native && command.entry), args, []);
  }
  // Call a built-in or a method. key=len tells sorted(), sort(), min() and max() what to go by. The
  // key may be the learner's own function, so it is run here, once per item and before anything is
  // compared; the built-in gets the finished keys in its place. `self` is the list of a .sort().
  function* builtin(name, entry, self, args, kwargs) {
    if (name !== 'type' && name !== 'isinstance') noStray(args);
    const named = [];
    for (const [word, value] of kwargs) {
      const keys = word === 'key' && value !== null && Object.hasOwn(SETTINGS, name) && Object.hasOwn(SETTINGS[name], 'key') ? [] : null;
      if (keys) for (const item of (Array.isArray(self) ? self : args.length === 1 ? iterate(args[0]) : args) ?? []) keys.push(yield* apply(name, value, [item]));
      named.push([word, keys ?? value]);
    }
    return invoke(name, entry, args, named);
  }

  function* call(node, scope) {
    const {name} = node, owner = scopeOf(name, scope), fn = owner?.get(name);
    if (owner && !(fn instanceof Fn || fn instanceof Native)) fail('not-a-command', null, {name});
    if (!owner && !isHost(name) && !BUILTINS.includes(name)) unknown(name, scope);   // before the arguments run
    const [args, kwargs] = yield* evaluateArgs(node, scope);
    if (fn instanceof Fn) return yield* enter(name, fn, args, kwargs);
    if (fn) return yield* builtin(fn.name, fn.entry ?? fail('not-a-command', null, {name}), null, args, kwargs);   // a built-in under another name
    if (isHost(name) || name === 'print' || name === 'input') noStray(args);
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
    return yield* builtin(name, BUILT[name], null, args, kwargs);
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
    frames.push({name, scope, shared: fn.node.shared});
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
