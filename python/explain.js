// "Piece by piece": for one line of Python, what every part of it is and why it is written there.
// The page shows this beside the code: for the line being run, the line the learner clicked, or
// the line they are typing. Every sentence is a template so it can be translated.
const BUILTINS = {
  print: 'The instruction for showing something in the output.',
  input: 'Shows a question, waits until the person types an answer, and gives that answer back. The answer is always text.',
  int: 'Turns what stands in its brackets into a whole number.',
  float: 'Turns what stands in its brackets into a decimal number.',
  str: 'Turns what stands in its brackets into text.',
  bool: 'Turns what stands in its brackets into True or False.',
  len: 'Counts: the characters of a text, or the items of a list or dictionary.',
  round: 'Rounds a number. A second value says how many digits to keep after the point.',
  range: 'Makes a row of whole numbers to go through. It starts at 0 unless you give a start, and it stops just before the end.',
  sum: 'Adds up all the numbers of a list.',
  min: 'Finds the smallest value.',
  max: 'Finds the largest value.',
  sorted: 'Gives a sorted copy of a list. The list itself stays as it was.',
  abs: 'Gives a number without its minus sign.',
  list: 'Makes a list out of what stands in its brackets.',
  enumerate: 'Goes through a list and hands out each item together with its position number.',
  zip: 'Goes through two lists side by side, one pair of items at a time.',
  reversed: 'Goes through a list from the last item to the first.'
};
const METHODS = {
  append: 'Adds an item to the end of the list.',
  remove: 'Takes the first item with this value out of the list.',
  pop: 'Takes the last item out of the list and gives it back. With a key, it takes that pair out of a dictionary.',
  insert: 'Puts an item into the list at the position you give.',
  sort: 'Sorts the list itself, from small to large.',
  reverse: 'Turns the order of the list around.',
  index: 'Finds the position of a value.',
  count: 'Counts how often a value appears.',
  upper: 'Gives a copy of the text in capital letters.',
  lower: 'Gives a copy of the text in small letters.',
  title: 'Gives a copy of the text where every word starts with a capital letter.',
  capitalize: 'Gives a copy of the text that starts with a capital letter.',
  strip: 'Gives a copy of the text without the spaces at its start and end.',
  replace: 'Gives a copy of the text with one piece swapped for another.',
  split: 'Cuts the text into a list of pieces, at every space unless you say otherwise.',
  join: 'Glues the items of a list into one text, with the text before the dot between them.',
  startswith: 'Asks: does the text start with this? The answer is True or False.',
  endswith: 'Asks: does the text end with this? The answer is True or False.',
  find: 'Finds the position where a piece of text starts, or gives -1 when it is not there.',
  isdigit: 'Asks: does the text contain only digits?',
  get: 'Looks up a key in the dictionary. If the key is not there, it gives the second value instead of stopping.',
  keys: 'Gives all the keys of the dictionary.',
  values: 'Gives all the values of the dictionary.',
  items: 'Gives all the pairs of the dictionary: each key together with its value.'
};
const WORDS = {
  if: 'Starts a decision. The lines pushed in under it run only when the condition after it is True.',
  elif: 'Checks one more condition, but only when everything above it was False.',
  else: 'Means “otherwise”: the lines under it run when nothing above was True.',
  for: 'Starts a loop that runs once for each item.',
  while: 'Starts a loop that repeats as long as the condition after it is True.',
  def: 'Starts the recipe for a new function. Its lines do not run now. They run when the function is called.',
  return: 'Hands the value after it back to the line that called the function, and ends the function.',
  break: 'Leaves the loop at once.',
  continue: 'Skips the rest of this turn and goes on with the next turn of the loop.',
  pass: 'Does nothing. It fills a place where Python expects a line.',
  and: 'Joins two conditions. The result is True only when both sides are True.',
  or: 'Joins two conditions. The result is True when at least one side is True.',
  not: 'Turns True into False and False into True.',
  True: 'The answer “yes” of a yes-or-no question. Written with a capital T and without quotes.',
  False: 'The answer “no” of a yes-or-no question. Written with a capital F and without quotes.',
  None: 'Means “nothing”: no value at all.',
  del: 'Removes an item from a list or a pair from a dictionary.'
};
const SIGNS = {
  '+': ['plus', 'Adds two numbers, or joins two texts into one.'],
  '-': ['minus', 'Subtracts. In front of a single number it makes that number negative.'],
  '*': ['times', 'Multiplies two numbers. With a text and a number, it repeats the text.'],
  '/': ['divide', 'Divides. The result always has a decimal point.'],
  '//': ['wholeDivide', 'Divides and keeps only the whole part of the result.'],
  '%': ['remainder', 'Gives what is left over after dividing.'],
  '**': ['power', 'Means “to the power of”.'],
  '==': ['equal', 'Asks: are the two sides equal? The answer is True or False. One = saves, two == compare.'],
  '!=': ['different', 'Asks: are the two sides different? The answer is True or False.'],
  '<': ['smaller', 'Asks: is the left side smaller than the right side?'],
  '>': ['larger', 'Asks: is the left side larger than the right side?'],
  '<=': ['smallerEqual', 'Asks: is the left side smaller than or equal to the right side?'],
  '>=': ['largerEqual', 'Asks: is the left side larger than or equal to the right side?'],
  '+=': ['addTo', 'Adds the value on its right to the variable on its left and saves the result under the same name.'],
  '-=': ['takeFrom', 'Subtracts the value on its right from the variable on its left and saves the result under the same name.']
};
const CHANGE = new Set(['*=', '/=', '//=', '%=', '**=']);
const OTHER = {
  indent: 'The spaces at the start push the line in. That is how Python knows it belongs to the line above that ends with a colon.',
  comment: 'A note for people who read the code. Python skips everything after the # sign.',
  text: 'Text. The quotes mark where it starts and where it ends. The quotes themselves are not shown.',
  fstring: 'An f-string: text with the letter f before the first quote. Every pair of curly brackets inside is replaced by the value of what stands in it.',
  numberInt: 'A whole number. It has no quotes, so Python can calculate with it.',
  numberFloat: 'A decimal number. The decimal point is written as a dot.',
  decimals: 'Inside the curly brackets of an f-string, this shows the number with {n} digits after the point.',
  callBrackets: 'Brackets right after a name mean: do it now. What stands between them is what it works with.',
  callEmpty: 'Empty brackets right after a name mean: do it now. It needs nothing to work with.',
  defBrackets: 'In a def line, the brackets hold the names of the values the function will be given.',
  groupBrackets: 'Brackets around a calculation mean: work this part out first.',
  listBrackets: 'Square brackets make a list: several values kept in order.',
  indexBrackets: 'Square brackets right after a name pick one item out of it: by its position in a list or text, where counting starts at 0, or by its key in a dictionary.',
  keyBrackets: 'Square brackets right after a dictionary look up the value that belongs to the key inside.',
  sliceBrackets: 'Square brackets with a colon cut out a part: from the first position up to, but not including, the second.',
  dictBraces: 'Curly brackets make a dictionary: pairs of a key and the value that belongs to it.',
  dictColon: 'Inside a dictionary, the colon joins a key to its value.',
  blockColon: 'The colon ends this line and announces a block: the lines that belong to it follow, pushed in by 4 spaces.',
  commaPrint: 'The comma separates the things to show. print puts one space between them.',
  commaArgs: 'The comma separates the values that are handed over.',
  commaParams: 'The comma separates the parameters.',
  commaItems: 'The comma separates the items.',
  commaNames: 'The comma separates names or values that are handled together.',
  assign: 'Saves the value on its right under the name on its left. It does not mean “is equal to”.',
  changeAssign: 'Does the calculation with the variable on its left and the value on its right, and saves the result under the same name.',
  assignName: 'A name you choose. The value is saved under it. This is called a variable.',
  useName: 'A name from your program. Python uses the value that is saved under it.',
  loopName: 'The loop variable: a name you choose. On each turn of the loop it holds the next item.',
  forIn: 'Tells the loop where its items come from: the list, text or range after it.',
  inTest: 'Asks: is the value on the left inside the list, text or dictionary on the right?',
  notIn: 'Asks: is the value on the left missing from the list, text or dictionary on the right?',
  is: 'Asks: is it exactly this? It is mostly used with None.',
  isNot: 'Asks: is it something other than this? It is mostly used with None.',
  defName: 'The name you give your function. You use this name to call it.',
  param: 'A parameter: a name for a value the function is given when it is called.',
  paramDefault: 'A parameter with a default value, which is used when the call gives none.',
  callOwn: 'Calls a function from your program: the lines of that function run now.',
  setting: 'A setting with a name: the value after the = is used for {name}.',
  dot: 'The dot means: use a command that belongs to the value in front of it.',
  methodOther: 'A command that belongs to the value in front of the dot.'
};
// Every sentence, by id (the ids are what tests and translations go through).
export const PIECES = {
  ...OTHER,
  ...Object.fromEntries(Object.entries(BUILTINS).map(([name, text]) => [`b-${name}`, text])),
  ...Object.fromEntries(Object.entries(METHODS).map(([name, text]) => [`m-${name}`, text])),
  ...Object.fromEntries(Object.entries(WORDS).map(([name, text]) => [`w-${name}`, text])),
  ...Object.fromEntries(Object.values(SIGNS))
};

const TOKEN = /#.*$|[fF]?(?:"(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?)|\d+\.\d*|\.\d+|\d+|[A-Za-z_]\w*|\*\*=|\/\/=|\*\*|\/\/|[=!<>+\-*/%]=|[-+*/%<>=()[\]{}:,.]|\S/g;
const isName = (token) => /^[A-Za-z_]\w*$/.test(token || '') && !(token in WORDS) && !['in', 'is'].includes(token);
const isText = (token) => /^[fF]?["']/.test(token || '');
const ASSIGNS = new Set(['=', '+=', '-=', ...CHANGE]);
const SHARED = new Set(['text', 'numberInt', 'numberFloat', 'useName', 'assignName', 'loopName', 'param']);

// The pieces of one line, in reading order: [{code, codes, id, text, values}]. A piece that repeats is listed once.
export function explainLine(line) {
  const out = [], seen = new Set();
  // Pieces of the same kind (two numbers, three names) share one sentence: `codes` lists them all.
  const add = (code, id, values = {}) => {
    const key = `${id}\u0000${code}`; if (seen.has(key)) return; seen.add(key);
    const same = SHARED.has(id) && out.find((piece) => piece.id === id);
    if (same) same.codes.push(code); else out.push({code, codes: [code], id, text: PIECES[id], values});
  };
  const source = String(line ?? '');
  if (!source.trim()) return out;
  if (/^\s/.test(source) && !source.trim().startsWith('#')) add('····', 'indent');
  const tokens = source.trim().match(TOKEN) || [];
  // Where this line saves something: the first = (or +=, ...) outside all brackets, with only names before it.
  let depth = 0, saveAt = -1;
  for (let i = 0; i < tokens.length && saveAt < 0; i++) { if ('([{'.includes(tokens[i])) depth++; else if (')]}'.includes(tokens[i])) depth--; else if (!depth && ASSIGNS.has(tokens[i])) saveAt = i; }
  const plainTarget = saveAt > 0 && tokens[saveAt] === '=' && tokens.slice(0, saveAt).every((token) => isName(token) || token === ',');
  const stack = [];
  let loopNames = false, skip = false;
  tokens.forEach((token, i) => {
    const prev = tokens[i - 1], next = tokens[i + 1], top = stack.at(-1);
    if (skip) { skip = false; return; }
    if (token.startsWith('#')) return add('#', 'comment');
    if (isText(token)) {
      const formatted = /^[fF]/.test(token), digits = formatted && /\{[^{}]*:\.(\d)f\}/.exec(token);
      add(token.length > 26 ? `${token.slice(0, 24)}…` : token, formatted ? 'fstring' : 'text');
      if (digits) add(`:.${digits[1]}f`, 'decimals', {n: digits[1]});
      return;
    }
    if (/^\d|^\.\d/.test(token)) return add(token, token.includes('.') ? 'numberFloat' : 'numberInt');
    if (/^[A-Za-z_]/.test(token)) {
      if (prev === '.') { if (next === '(') { add('.', 'dot'); add(`.${token}()`, token in METHODS ? `m-${token}` : 'methodOther'); } return; }
      if (token === 'in') { add('in', loopNames ? 'forIn' : 'inTest'); loopNames = false; return; }
      if (token === 'not' && next === 'in') { skip = true; return add('not in', 'notIn'); }
      if (token === 'is') { if (next === 'not') { skip = true; return add('is not', 'isNot'); } return add('is', 'is'); }
      if (token in WORDS) { if (token === 'for') loopNames = true; return add(token, `w-${token}`); }
      if (prev === 'def') return add(token, 'defName');
      if (loopNames) return add(token, 'loopName');
      if (top?.kind === 'def') return add(token, next === '=' ? 'paramDefault' : 'param');
      if (next === '(') return add(token, token in BUILTINS ? `b-${token}` : 'callOwn');
      if (next === '=' && top?.kind === 'call') return add(`${token}=`, 'setting', {name: token});
      if (plainTarget && i < saveAt) return add(token, 'assignName');
      return add(token, 'useName');
    }
    switch (token) {
      case '(': {
        const kind = tokens[i - 2] === 'def' ? 'def' : isName(prev) || prev === ')' || prev === ']' ? 'call' : 'group';
        stack.push({kind, name: prev});
        if (kind === 'group') return add('( )', 'groupBrackets');
        return next === ')' ? add('()', 'callEmpty') : add('( )', kind === 'def' ? 'defBrackets' : 'callBrackets');
      }
      case '[': {
        const picks = isName(prev) || prev === ')' || prev === ']' || isText(prev);
        stack.push({kind: picks ? 'index' : 'list'});
        if (!picks) return add('[ ]', 'listBrackets');
        // Look ahead to the matching ] for a colon, which makes it a cut-out instead of a single item.
        let level = 0, cut = false;
        for (let k = i + 1; k < tokens.length; k++) { if ('([{'.includes(tokens[k])) level++; else if (')]}'.includes(tokens[k])) { if (!level) break; level--; } else if (!level && tokens[k] === ':') cut = true; }
        return add('[ ]', cut ? 'sliceBrackets' : isText(next) ? 'keyBrackets' : 'indexBrackets');
      }
      case '{': stack.push({kind: 'dict'}); return add('{ }', 'dictBraces');
      case ')': case ']': case '}': stack.pop(); return;
      case ':': if (!top) return add(':', 'blockColon'); if (top.kind === 'dict') add(':', 'dictColon'); return;
      case ',': return add(',', !top ? 'commaNames' : top.kind === 'def' ? 'commaParams' : top.kind === 'call' ? (top.name === 'print' ? 'commaPrint' : 'commaArgs') : 'commaItems');
      case '=': if (!top) add('=', 'assign'); return;
      default:
        if (CHANGE.has(token)) return add(token, 'changeAssign');
        if (SIGNS[token]) return add(token, SIGNS[token][0]);
    }
  });
  return out;
}

// The first line worth explaining: not empty and not only a comment (1-based; 1 when there is none).
export const firstCodeLine = (source) => Math.max(0, String(source).split('\n').findIndex((line) => line.trim() && !line.trim().startsWith('#'))) + 1;
