// What each lesson's "Watch it happen" window shows: the term's own mechanism in three steps.
// A step is a list of simple marks on a 320 × 195 board: boxes for programs, tiles for tokens
// and data, glowing nodes, streams that flow from one place to another, clusters, networks.
// term-stage.js draws every mark with particles of light. The captions for the three steps
// live in simple-terms.js (`steps`). Colours: 0 ice, 1 violet, 2 cyan, 3 lime, 4 pink, 5 gold, 6 blue.
export const STAGE_W = 320, STAGE_H = 195;

// Marks. Text in tiles and `code` labels is shown as written (tokens, code, numbers); `lab`,
// box titles and node names are ordinary words and follow the interface language.
const tileWidth = text => Math.max(16, [...String(text)].length * 5.3 + 12);
const tile = (text, x, y, c = 1, w) => ['tile', String(text), x, y, c, w || tileWidth(text)];
const box = (x, y, w, h, c = 6, title) => ['box', x, y, w, h, c, title];
const node = (x, y, r = 5, c = 2, name) => ['node', x, y, r, c, name];
const ring = (x, y, r, c = 2) => ['ring', x, y, r, c];
const flow = (x1, y1, x2, y2, c = 2, speed = 1) => ['flow', x1, y1, x2, y2, c, speed];
const line = (x1, y1, x2, y2, c = 6) => ['line', x1, y1, x2, y2, c];
const blob = (x, y, rx, ry, c = 6, n = 1) => ['blob', x, y, rx, ry, c, n];
const lab = (text, x, y, c = 0) => ['lab', text, x, y, c];
const code = (text, x, y, c = 0) => ['code', text, x, y, c];
const word = (text, x, y, size = 20, c = 0) => ['word', text, x, y, size, c];
const net = (x, y, w, h, layers = [3, 5, 5, 3], c = 6) => ['net', x, y, w, h, layers, c];
const grid = (x, y, w, h, cols, rows, c = 6) => ['grid', x, y, w, h, cols, rows, c];
const bar = (x, y, w, h, c = 2) => ['bar', x, y, w, h, c]; // x = left edge, y = baseline, grows upward
const row = (words, y, colors = [1], x = 160, gap = 4) => { const widths = words.map(tileWidth), total = widths.reduce((a, b) => a + b, 0) + gap * (words.length - 1); let at = x - total / 2; return words.map((text, i) => { const mark = tile(text, at + widths[i] / 2, y, colors[i % colors.length], widths[i]); at += widths[i] + gap; return mark; }); };
const column = (lines, x, y, c = 0, step = 11) => lines.map((text, i) => code(text, x, y + i * step, c));
const commits = (x1, x2, y, count, c = 2) => [line(x1, y, x2, y, c), ...Array.from({length: count}, (_, i) => node(x1 + (x2 - x1) * i / (count - 1), y, 3.4, c))];
const cube = (x, y, s, turn, c = 2) => { // the twelve edges of a cube, seen from an angle
  const corner = (i, j, k) => { const X = i * Math.cos(turn) - k * Math.sin(turn), Z = i * Math.sin(turn) + k * Math.cos(turn), d = 3.4 / (3.4 - Z * .45); return [x + X * s * d, y + (j - Z * .28) * s * d]; };
  const edges = []; for (const a of [-1, 1]) for (const b of [-1, 1]) { edges.push([corner(-1, a, b), corner(1, a, b)], [corner(a, -1, b), corner(a, 1, b)], [corner(a, b, -1), corner(a, b, 1)]); }
  return edges.map(([p, q]) => line(p[0], p[1], q[0], q[1], c));
};

const scenes = {};
{ // javascript
  const base = [box(84, 97, 132, 112, 6, 'Code'), ...column(['button.onclick = addTask', 'function addTask() { … }'], 84, 86), box(246, 97, 104, 112, 1, 'Page'), tile('Buy milk', 246, 78, 0), tile('Add', 246, 138, 2)];
  scenes.javascript = [base, [...base, ring(246, 138, 13, 5), flow(228, 132, 150, 100, 5), lab('Click', 246, 160, 5)], [...base, flow(150, 96, 208, 98, 3), tile('Call Ana', 246, 98, 3)]];
}
{ // nodejs
  const script = column(['readFile("tasks.txt")', 'server.listen(3000)'], 0, 0);
  const at = (x, y) => script.map((m, i) => code(m[1], x, y + i * 11));
  scenes.nodejs = [[box(160, 97, 150, 104, 1, 'Browser'), ...at(160, 92), lab('JavaScript', 160, 124, 1)],
    [box(84, 97, 120, 96, 1, 'Browser'), box(236, 97, 124, 104, 3, 'Node.js'), ...at(236, 92), flow(146, 97, 172, 97, 3), lab('Your computer', 236, 160, 3)],
    [box(160, 97, 124, 96, 3, 'Node.js'), ...at(160, 92), node(40, 50, 6, 5, 'Files'), node(40, 150, 6, 2, 'Requests'), node(282, 97, 6, 4, 'Database'), flow(48, 54, 98, 80, 5), flow(48, 146, 98, 116, 2), flow(222, 97, 274, 97, 4)]];
}
scenes.threejs = [[box(160, 97, 170, 110, 6, 'Page'), tile('Shop', 122, 80, 0), tile('Buy', 122, 112, 1), box(204, 97, 56, 56, 0)],
  [box(160, 97, 210, 124, 6, 'Scene'), ...cube(160, 102, 26, .55, 2), node(92, 58, 5, 5, 'Light'), flow(97, 62, 138, 88, 5, .7), node(238, 146, 5, 4, 'Camera'), line(232, 142, 190, 116, 4)],
  [box(160, 97, 210, 124, 6, 'Scene'), ...cube(160, 102, 26, 1.25, 2), node(92, 58, 5, 5, 'Light'), flow(97, 62, 138, 88, 5, .7), node(84, 146, 5, 4, 'Camera'), line(90, 142, 132, 116, 4), ring(160, 102, 52, 1)]];
{ // react
  const parts = [box(160, 44, 196, 26, 1, 'Header'), box(104, 106, 84, 74, 2, 'List'), box(216, 88, 84, 38, 5, 'Item'), box(216, 132, 84, 38, 5, 'Item')];
  scenes.react = [[box(160, 97, 210, 140, 6, 'Screen'), tile('Tasks', 110, 60, 0), tile('Buy milk', 150, 96, 0), tile('Call Ana', 150, 122, 0)], parts, [...parts, ring(216, 132, 30, 3), flow(40, 170, 180, 138, 3), lab('New data', 58, 180, 3)]];
}
scenes.nextjs = [[box(110, 80, 70, 34, 1, 'Header'), box(110, 124, 70, 34, 2, 'List'), box(204, 102, 70, 34, 5, 'Item'), lab('React', 160, 166, 1)],
  [box(160, 97, 250, 150, 3, 'Next.js'), node(160, 62, 5, 0), code('/', 160, 50), node(100, 118, 5, 2), code('/tasks', 100, 132), node(160, 118, 5, 2), code('/about', 160, 132), node(220, 118, 5, 2), code('/login', 220, 132), line(160, 66, 100, 114), line(160, 66, 160, 114), line(160, 66, 220, 114)],
  [box(78, 97, 104, 100, 3, 'Server'), tile('Tasks', 78, 84, 0), tile('Buy milk', 78, 106, 0), box(246, 97, 104, 100, 1, 'Browser'), flow(132, 97, 192, 97, 3), tile('Tasks', 246, 84, 0), tile('Buy milk', 246, 106, 0)]];
{ // typescript
  const lines = ['let price: number', 'price = "ten"', 'total = price * 2'];
  scenes.typescript = [[box(160, 97, 190, 96, 6, 'Code'), ...column(lines, 160, 86)],
    [box(160, 97, 190, 96, 6, 'Code'), ...column(lines, 160, 86), box(160, 97, 176, 13, 4), lab('A number is expected here', 160, 160, 4), flow(40, 97, 68, 97, 4)],
    [box(84, 97, 124, 96, 3, 'TypeScript'), ...column(['let price: number', 'price = 10'], 84, 92), flow(148, 97, 176, 97, 3), box(240, 97, 116, 96, 5, 'JavaScript'), ...column(['let price', 'price = 10'], 240, 92)]];
}
{ // frontend
  const screen = [box(100, 97, 116, 140, 1, 'Frontend'), tile('Search…', 100, 70, 0, 84), tile('Ana', 100, 96, 0, 84), tile('Send', 100, 138, 2)];
  scenes.frontend = [screen, [...screen, ring(100, 138, 14, 5), lab('Tap', 100, 162, 5)], [...screen, box(252, 97, 96, 96, 6, 'Backend'), flow(160, 86, 202, 86, 2), flow(202, 108, 160, 108, 3)]];
}
scenes.python = [[box(160, 97, 200, 104, 6, 'Code'), ...column(['for task in tasks:', '    print(task)'], 160, 92)],
  [box(160, 97, 200, 104, 6, 'Code'), ...column(['for task in tasks:', '    print(task)'], 160, 92), flow(64, 92, 64, 104, 3, .5), box(160, 103, 186, 13, 3)],
  [box(160, 44, 120, 44, 6, 'Python'), node(60, 140, 6, 2, 'Data'), node(160, 148, 6, 1, 'Models'), node(260, 140, 6, 5, 'Web'), flow(130, 66, 66, 134, 2), flow(160, 66, 160, 140, 1), flow(190, 66, 254, 134, 5)]];
scenes.fastapi = [[box(160, 97, 180, 80, 6, 'Python'), ...column(['def list_tasks():', '    return tasks'], 160, 94)],
  [box(210, 97, 150, 80, 6, 'Python'), ...column(['def list_tasks():', '    return tasks'], 210, 94), tile('GET /tasks', 64, 97, 2), flow(100, 97, 134, 97, 2), lab('Address', 64, 116, 2)],
  [box(210, 97, 150, 80, 6, 'FastAPI'), ...column(['def list_tasks():', '    return tasks'], 210, 94), tile('GET /tasks', 64, 72, 2), flow(100, 72, 134, 84, 2), ring(134, 86, 7, 3), tile('[ "Buy milk" ]', 62, 126, 3), flow(134, 112, 104, 124, 3)]];
{ // api
  const sides = [box(66, 97, 96, 100, 1, 'App'), box(254, 97, 96, 100, 6, 'Service')];
  scenes.api = [[...sides, line(160, 40, 160, 154, 4), lab('No way in', 160, 170, 4)], [...sides, ring(160, 97, 16, 2), flow(114, 90, 206, 90, 2), tile('GET /weather', 160, 60, 2), lab('API', 160, 126, 2)], [...sides, ring(160, 97, 16, 2), flow(206, 104, 114, 104, 3), tile('{ "temp": 21 }', 160, 138, 3), lab('API', 160, 72, 2)]];
}
scenes.sdk = [[box(66, 97, 96, 110, 1, 'App'), ...row(['URL', 'headers'], 78, [0], 190), ...row(['key', 'body'], 100, [0], 190), ...row(['errors', 'retries'], 122, [0], 190), lab('By hand', 190, 146, 4)],
  [box(66, 97, 96, 110, 1, 'App'), box(190, 97, 110, 70, 3, 'SDK'), code('client.ask("Hi")', 190, 100, 3)],
  [box(56, 97, 84, 100, 1, 'App'), box(160, 97, 96, 60, 3, 'SDK'), code('client.ask("Hi")', 160, 100, 3), flow(98, 97, 112, 97, 3), flow(208, 97, 232, 97, 2), box(270, 97, 70, 100, 6, 'Service'), lab('API', 220, 84, 2)]];
scenes.pytorch = [[grid(160, 97, 150, 96, 6, 4, 6), ...row(['0.2', '1.4', '-0.7'], 70, [0], 160, 22), ...row(['0.9', '0.1', '2.3'], 124, [0], 160, 22), lab('Numbers', 160, 160, 6)],
  [net(160, 92, 220, 110, [4, 6, 6, 3], 1), lab('Layers', 160, 166, 1)],
  [net(160, 92, 220, 110, [4, 6, 6, 3], 1), flow(266, 60, 60, 60, 4, .8), flow(266, 124, 60, 124, 4, .8), lab('Error flows back, numbers are nudged', 160, 170, 4)]];
scenes.backend = [[box(60, 97, 88, 100, 1, 'Frontend'), flow(104, 97, 150, 97, 2), tile('Save task', 128, 76, 2)],
  [box(60, 97, 88, 100, 1, 'Frontend'), box(196, 97, 108, 110, 6, 'Backend'), ring(196, 92, 14, 5), lab('Rules', 196, 122, 5), flow(104, 97, 142, 97, 2)],
  [box(52, 97, 76, 96, 1, 'Frontend'), box(162, 97, 96, 110, 6, 'Backend'), node(274, 62, 7, 4, 'Database'), node(274, 136, 7, 5, 'Service'), flow(210, 84, 266, 66, 4), flow(210, 110, 266, 132, 5), flow(114, 106, 90, 106, 3)]];
{ // server
  const people = [[38, 44], [38, 97], [38, 150], [282, 44], [282, 97], [282, 150]];
  scenes.server = [[box(160, 97, 90, 80, 6, 'Server'), ring(160, 100, 16, 3), ring(160, 100, 26, 3), lab('Always on', 160, 156, 3)],
    [box(160, 97, 90, 80, 6, 'Server'), ...people.map(([x, y]) => node(x, y, 5, 1)), ...people.map(([x, y]) => flow(x + (x < 160 ? 7 : -7), y, x < 160 ? 115 : 205, 97, 2))],
    [box(160, 97, 90, 80, 6, 'Server'), ...people.map(([x, y]) => node(x, y, 5, 1)), ...people.map(([x, y]) => flow(x < 160 ? 115 : 205, 97, x + (x < 160 ? 7 : -7), y, 3))]];
}
scenes.database = [[tile('Ana', 70, 60, 0), tile('Buy milk', 214, 52, 0), tile('done', 120, 132, 3), tile('Boris', 250, 128, 0), tile('Call Ana', 150, 92, 0), tile('open', 60, 118, 5)],
  [grid(160, 97, 216, 100, 3, 4, 6), ...row(['who', 'task', 'state'], 60, [1], 160, 30), ...row(['Ana', 'Buy milk', 'open'], 85, [0], 160, 16), ...row(['Boris', 'Call Ana', 'done'], 110, [0], 160, 12), ...row(['Ana', 'Pay rent', 'open'], 135, [0], 160, 18)],
  [grid(128, 97, 176, 100, 3, 4, 6), box(128, 85, 170, 22, 3), box(128, 135, 170, 22, 3), code('state = open', 128, 34, 3), flow(218, 85, 262, 85, 3), flow(218, 135, 262, 135, 3), tile('2 rows', 286, 110, 3)]];
{ // api-keys
  const ends = [box(52, 97, 76, 90, 1, 'App'), box(266, 97, 84, 90, 6, 'Service')];
  scenes['api-keys'] = [[...ends, flow(92, 97, 150, 97, 2), ring(170, 97, 14, 4), lab('Who is asking?', 170, 126, 4)], [...ends, tile('sk-••••7f2a', 118, 70, 5), flow(92, 97, 150, 97, 5), ring(170, 97, 14, 5), lab('Key', 118, 54, 5)], [...ends, tile('sk-••••7f2a', 118, 70, 5), flow(92, 97, 222, 97, 3), ring(170, 97, 14, 3), lab('Usage counted', 170, 126, 3)]];
}
scenes.json = [[word('Ana, 31, Sofia', 160, 97, 24, 0)],
  [word('{', 60, 97, 60, 1), word('}', 262, 97, 60, 1), ...row(['"name"', '"Ana"'], 70, [2, 0], 160, 10), ...row(['"age"', '31'], 97, [2, 0], 160, 10), ...row(['"city"', '"Sofia"'], 124, [2, 0], 160, 10)],
  [box(52, 97, 76, 90, 1, 'App'), box(268, 97, 76, 90, 6, 'Service'), tile('{ "name": "Ana" }', 160, 76, 2), flow(92, 97, 228, 97, 2), flow(228, 112, 92, 112, 3)]];
scenes.ollama = [[box(56, 110, 84, 70, 1, 'Your laptop'), blob(244, 70, 44, 22, 6, 1), net(244, 72, 64, 40, [3, 4, 3], 2), flow(100, 100, 196, 78, 2), lab('Far away', 244, 116, 6)],
  [box(70, 104, 112, 86, 1, 'Your laptop'), blob(250, 60, 40, 20, 6, 1), flow(214, 70, 132, 96, 3), flow(214, 80, 132, 106, 3), lab('Download', 180, 70, 3)],
  [box(160, 100, 170, 112, 1, 'Your laptop'), net(160, 104, 110, 62, [3, 5, 5, 3], 2), ring(160, 104, 74, 3), lab('Nothing leaves', 160, 172, 3)]];
scenes.llm = [[...row(['The', 'sky', 'is'], 97, [1, 2, 5]), lab('Tokens in', 160, 124, 0)],
  [...row(['The', 'sky', 'is'], 40, [1, 2, 5]), net(160, 110, 210, 96, [3, 6, 6, 3], 1), flow(160, 50, 160, 66, 2)],
  [bar(70, 150, 30, 78, 2), bar(146, 150, 30, 20, 1), bar(222, 150, 30, 8, 6), tile('blue', 85, 164, 2), tile('clear', 161, 164, 1), tile('falling', 237, 164, 6), code('82%', 85, 62, 2), code('11%', 161, 120, 1), code('3%', 237, 132, 6)]];
scenes.tokens = [[word('unbelievable!', 160, 97, 30, 0)],
  [...row(['un', 'believ', 'able', '!'], 97, [1, 2, 3, 5], 160, 8), lab('Pieces', 160, 128, 0)],
  [...row(['348', '9120', '481', '0'], 97, [1, 2, 3, 5], 160, 8), lab('Numbers', 160, 128, 0), ...row(['un', 'believ', 'able', '!'], 60, [0], 160, 8)]];
{ // context
  const words = ['Hi', 'I', 'need', 'help', 'with', 'my', 'trip', 'to', 'Rome'];
  scenes.context = [row(words, 97, [0]), [...row(words, 97, [0]), box(212, 97, 132, 30, 2), lab('Context window', 212, 124, 2)],
    [...row([...words.slice(2), 'in', 'May'], 97, [0]), box(212, 97, 132, 30, 2), box(64, 97, 56, 30, 4), lab('Out of view', 64, 124, 4), lab('Context window', 212, 124, 2), flow(300, 70, 286, 90, 3)]];
}
scenes.inference = [[net(160, 92, 200, 104, [3, 6, 6, 3], 6), lab('Numbers fixed', 160, 166, 6)],
  [net(190, 92, 180, 104, [3, 6, 6, 3], 6), tile('Why', 40, 70, 1), tile('is', 40, 92, 2), tile('it', 40, 114, 5), flow(58, 92, 96, 92, 2)],
  [net(130, 92, 180, 104, [3, 6, 6, 3], 6), flow(224, 92, 252, 92, 3), tile('Because', 284, 70, 3), tile('light', 284, 92, 3), tile('scatters', 284, 114, 3)]];
scenes['frontier-model'] = [[net(160, 97, 90, 50, [2, 3, 2], 6), lab('Small', 160, 140, 6)],
  [net(160, 97, 170, 90, [3, 5, 5, 3], 1), lab('Large', 160, 160, 1)],
  [net(160, 86, 250, 116, [4, 7, 8, 7, 4], 2), lab('Frontier', 160, 166, 2), node(40, 170, 4, 5, 'Text'), node(280, 170, 4, 4, 'Images')]];
scenes.multimodal = [[tile('A cat', 50, 97, 1), flow(76, 97, 116, 97, 1), net(196, 97, 140, 90, [3, 5, 5, 3], 6), lab('Text', 50, 116, 1)],
  [tile('A cat', 50, 50, 1), grid(50, 97, 34, 28, 4, 3, 5), lab('Image', 50, 120, 5), flow(30, 150, 70, 150, 4, 1.4), flow(30, 156, 70, 144, 4, 1.4), lab('Sound', 50, 172, 4), flow(76, 52, 124, 84, 1), flow(72, 97, 124, 97, 5), flow(76, 148, 124, 110, 4), net(206, 97, 130, 90, [3, 5, 5, 3], 6)],
  [...row(['0.3', '1.2', '0.8', '2.1', '0.5'], 44, [1, 1, 5, 5, 4], 160, 6), lab('Numbers', 160, 62, 0), flow(160, 68, 160, 84, 2), net(160, 128, 210, 70, [4, 6, 6, 3], 6)]];
scenes['open-weights'] = [[box(210, 97, 130, 104, 4, 'Locked'), net(210, 100, 96, 60, [3, 4, 3], 6), box(48, 97, 64, 60, 1, 'You'), flow(84, 97, 140, 97, 2), lab('Requests only', 110, 78, 2)],
  [box(230, 80, 110, 90, 3, 'Open'), grid(230, 84, 80, 50, 5, 3, 3), flow(180, 110, 100, 140, 3), flow(190, 118, 110, 148, 3), box(64, 150, 96, 44, 1, 'You'), lab('Download', 140, 108, 3)],
  [box(160, 97, 200, 124, 1, 'Your computer'), net(160, 100, 140, 70, [3, 5, 5, 3], 3), node(40, 40, 4, 5, 'Study'), node(280, 40, 4, 2, 'Adapt')]];
scenes.parameters = [[net(160, 92, 200, 104, [3, 5, 5, 3], 6)],
  [node(70, 60, 7, 1), node(70, 134, 7, 1), node(250, 97, 7, 2), flow(78, 62, 242, 94, 0, .6), flow(78, 132, 242, 100, 0, .6), tile('0.82', 160, 62, 5), tile('-0.31', 160, 132, 5), lab('One number per connection', 160, 172, 5)],
  [blob(160, 92, 110, 50, 6, 3), blob(160, 92, 60, 28, 1, 2), word('7B', 160, 92, 34, 0), lab('Seven billion numbers', 160, 168, 0)]];
scenes.prompt = [[tile('write about dogs', 80, 97, 0), flow(134, 97, 176, 97, 6), blob(240, 97, 50, 34, 6, 1.4), word('?', 240, 97, 30, 4)],
  [...row(['task', 'reader', 'length', 'example'], 60, [1, 2, 5, 3], 160, 6), box(160, 110, 240, 46, 6, 'Prompt'), code('5 tips for new dog owners, friendly, short', 160, 114)],
  [box(70, 97, 110, 60, 6, 'Prompt'), flow(128, 97, 168, 97, 3), box(240, 97, 116, 104, 3, 'Answer'), ...column(['1. Walk daily', '2. Train early', '3. Vet first'], 240, 82, 3)]];
{ // system-prompts
  const top = [box(160, 40, 250, 34, 5, 'System prompt'), code('Be brief. Answer in Bulgarian.', 160, 44, 5)];
  scenes['system-prompts'] = [[tile('How do I reset it?', 80, 110, 1), flow(140, 110, 190, 110, 1), net(250, 110, 90, 60, [3, 4, 3], 6), lab('Your message', 80, 130, 1)],
    [...top, tile('How do I reset it?', 80, 110, 1), net(250, 110, 90, 60, [3, 4, 3], 6), flow(160, 58, 230, 86, 5), lab('Always first', 160, 74, 5)],
    [...top, tile('How do I reset it?', 62, 110, 1), flow(160, 58, 180, 92, 5), flow(120, 110, 150, 110, 1), net(190, 112, 70, 50, [3, 4, 3], 6), flow(230, 112, 250, 112, 3), tile('Задръжте 5 сек.', 280, 134, 3, 74)]];
}
{ // attention
  const words = ['The', 'cat', 'slept', 'because', 'it', 'was', 'tired'], marks = row(words, 130, [0]), xs = marks.map(m => m[2]);
  scenes.attention = [marks, [...marks.map((m, i) => (i === 4 ? tile(m[1], m[2], m[3], 5, m[5]) : i === 1 ? tile(m[1], m[2], m[3], 2, m[5]) : m)), ...[0, 2, 3, 5, 6].map(i => line(xs[4], 120, xs[i], 120 - 26, 6)), flow(xs[4], 120, xs[1], 60, 2, .8), flow(xs[4] - 2, 120, xs[1] - 2, 60, 2, .8), lab('Leans on “cat”', (xs[1] + xs[4]) / 2, 48, 2)],
    [...marks, ...xs.flatMap((a, i) => xs.filter((_, j) => j > i && (i + j) % 2 === 1).map(b => ring((a + b) / 2, 120, Math.abs(b - a) / 2, (i % 3 === 0 ? 1 : i % 3 === 1 ? 2 : 6)))), lab('Every token looks at every other', 160, 172, 0)]];
}
scenes.pretraining = [[blob(64, 97, 44, 60, 0, 2), lab('A vast amount of text', 64, 172, 0), flow(110, 80, 150, 90, 0), flow(110, 114, 150, 104, 0), net(220, 97, 130, 96, [3, 5, 5, 3], 6)],
  [net(160, 92, 200, 104, [3, 6, 6, 3], 3), lab('Learned once, over weeks', 160, 168, 3)],
  [net(160, 92, 150, 90, [3, 5, 5, 3], 3), tile('Hi', 40, 92, 1), flow(56, 92, 84, 92, 1), flow(236, 92, 262, 92, 2), tile('Hello!', 290, 92, 2), lab('Inference: seconds, nothing new is learned', 160, 168, 0)]];
{ // temperature
  const names = [tile('blue', 62, 164, 2), tile('clear', 128, 164, 1), tile('grey', 194, 164, 6), tile('falling', 260, 164, 4)];
  scenes.temperature = [[...names, bar(47, 150, 30, 82, 2), bar(113, 150, 30, 34, 1), bar(179, 150, 30, 18, 6), bar(245, 150, 30, 8, 4), lab('Scores', 160, 30, 0)],
    [...names, bar(47, 150, 30, 108, 2), bar(113, 150, 30, 6, 1), bar(179, 150, 30, 3, 6), bar(245, 150, 30, 2, 4), ring(62, 164, 20, 3), code('T = 0.1', 250, 34, 3), lab('Low', 250, 48, 3)],
    [...names, bar(47, 150, 30, 46, 2), bar(113, 150, 30, 38, 1), bar(179, 150, 30, 32, 6), bar(245, 150, 30, 26, 4), ring(194, 164, 20, 5), code('T = 1.2', 250, 34, 5), lab('High', 250, 48, 5)]];
}
scenes.rag = [[tile('Refund policy?', 60, 97, 1), flow(110, 97, 140, 97, 1), net(190, 97, 80, 60, [3, 4, 3], 6), flow(232, 97, 256, 97, 6), blob(286, 97, 22, 18, 4, 1), lab('From memory', 286, 126, 4)],
  [tile('Refund policy?', 60, 60, 1), flow(60, 72, 60, 104, 1), box(60, 138, 96, 52, 5, 'Documents'), flow(110, 138, 160, 138, 5), tile('policy.md §2', 210, 138, 5), lab('Search', 34, 90, 1)],
  [tile('Refund policy?', 56, 70, 1), tile('policy.md §2', 56, 124, 5), flow(96, 76, 136, 92, 1), flow(96, 120, 136, 104, 5), net(176, 97, 70, 56, [3, 4, 3], 6), flow(214, 97, 236, 97, 3), box(276, 97, 76, 70, 3, 'Answer'), code('30 days', 276, 96, 3), code('§2', 276, 114, 5)]];
{ // embeddings
  const names = ['cat', 'dog', 'car', 'truck'];
  scenes.embeddings = [row(names, 97, [0], 160, 16),
    [...row(names, 60, [0], 160, 16), ...['0.9  0.1', '0.8  0.2', '0.1  0.9', '0.2  0.8'].map((text, i) => code(text, 58 + i * 68, 110, [2, 2, 5, 5][i])), ...[0, 1, 2, 3].map(i => flow(58 + i * 68, 70, 58 + i * 68, 100, [2, 2, 5, 5][i])), lab('Each word becomes numbers', 160, 150, 0)],
    [line(40, 160, 290, 160, 6), line(40, 160, 40, 30, 6), node(100, 62, 5, 2), node(124, 78, 5, 2), node(226, 126, 5, 5), node(250, 112, 5, 5), tile('cat', 82, 48, 2), tile('dog', 142, 92, 2), tile('car', 208, 140, 5), tile('truck', 272, 98, 5), ring(112, 70, 24, 2), ring(238, 119, 24, 5)]];
}
{ // vector-db
  const clouds = [blob(80, 70, 30, 22, 2, 1.2), blob(230, 60, 34, 20, 5, 1.2), blob(170, 140, 40, 20, 1, 1.2)];
  scenes['vector-db'] = [[...clouds, lab('One point per text', 160, 180, 0)], [...clouds, node(104, 96, 5, 4), ring(104, 96, 10, 4), tile('Question', 44, 126, 4), line(74, 120, 100, 100, 4)],
    [...clouds, node(104, 96, 5, 4), node(88, 76, 4, 3), node(70, 86, 4, 3), node(96, 64, 4, 3), line(104, 96, 88, 76, 3), line(104, 96, 70, 86, 3), line(104, 96, 96, 64, 3), ring(92, 80, 30, 3), lab('Nearest', 92, 40, 3)]];
}
{ // mcp
  const tools = [node(268, 44, 6, 5, 'Calendar'), node(268, 97, 6, 2, 'Files'), node(268, 150, 6, 4, 'Database')];
  scenes.mcp = [[box(52, 97, 76, 70, 1, 'AI app'), ...tools, line(90, 80, 262, 44, 4), line(90, 97, 180, 120, 4), line(180, 120, 262, 97, 4), line(90, 114, 140, 60, 4), line(140, 60, 262, 150, 4), lab('A custom link each', 170, 180, 4)],
    [box(52, 97, 76, 70, 1, 'AI app'), ...tools, box(160, 97, 26, 130, 3), lab('MCP', 160, 172, 3), lab('One standard', 160, 20, 3)],
    [box(52, 97, 76, 70, 1, 'AI app'), ...tools, box(160, 97, 26, 130, 3), lab('MCP', 160, 172, 3), flow(90, 97, 146, 97, 3), flow(174, 70, 262, 46, 5), flow(174, 97, 262, 97, 2), flow(174, 124, 262, 148, 4)]];
}
{ // agents
  const loop = [node(160, 40, 7, 1, 'Think'), node(232, 130, 7, 2, 'Act'), node(88, 130, 7, 5, 'Observe')];
  scenes.agents = [[tile('Question', 60, 97, 1), flow(92, 97, 130, 97, 1), net(170, 97, 60, 50, [2, 3, 2], 6), flow(204, 97, 236, 97, 3), tile('Answer', 268, 97, 3)],
    [...loop, flow(166, 46, 226, 124, 1), flow(224, 130, 96, 130, 2), flow(94, 124, 154, 46, 5), ring(160, 104, 62, 6)],
    [...loop, flow(166, 46, 226, 124, 1), flow(224, 130, 96, 130, 2), flow(94, 124, 154, 46, 5), ring(160, 104, 62, 3), flow(240, 124, 280, 64, 3), node(286, 56, 7, 3, 'Done')]];
}
scenes.finetuning = [[net(160, 92, 200, 104, [3, 5, 5, 3], 6), lab('Knows a bit of everything', 160, 168, 6)],
  [tile('your example', 52, 60, 3), tile('your example', 52, 97, 3), tile('your example', 52, 134, 3), flow(92, 97, 122, 97, 3), net(210, 97, 150, 96, [3, 5, 5, 3], 6)],
  [net(160, 92, 200, 104, [3, 5, 5, 3], 3), ring(160, 92, 40, 3), lab('Same model, your style', 160, 168, 3)]];
scenes.hallucinations = [[tile('When was it built?', 70, 97, 1), flow(128, 97, 160, 97, 1), net(220, 97, 110, 80, [3, 5, 5, 3], 6)],
  [net(70, 97, 100, 80, [3, 5, 5, 3], 6), flow(124, 97, 150, 97, 6), ...row(['It', 'was', 'built', 'in'], 84, [0], 226, 4), tile('1887', 226, 112, 4), lab('Fluent, confident, wrong', 226, 138, 4)],
  [tile('1887', 80, 80, 4), box(236, 97, 110, 80, 5, 'Source'), code('built in 1902', 236, 100, 5), flow(180, 97, 104, 86, 5), ring(80, 80, 18, 4), lab('Check', 80, 116, 4)]];
scenes.git = [[...commits(50, 270, 97, 5, 2), lab('Each dot is a saved snapshot', 160, 130, 2)],
  [...commits(50, 270, 120, 5, 2), line(160, 120, 190, 70, 1), ...commits(190, 270, 70, 3, 1), lab('Branch', 230, 50, 1), lab('Main', 60, 140, 2)],
  [...commits(40, 240, 120, 5, 2), line(140, 120, 165, 70, 1), ...commits(165, 225, 70, 3, 1), flow(225, 70, 272, 118, 3), node(278, 120, 5, 3), line(240, 120, 278, 120, 2), lab('Merge', 284, 100, 3)]];
scenes.github = [[box(80, 97, 130, 90, 1, 'Your computer'), ...commits(40, 120, 104, 4, 2)],
  [box(64, 110, 108, 80, 1, 'Your computer'), ...commits(30, 98, 116, 4, 2), box(244, 70, 120, 80, 6, 'GitHub'), ...commits(204, 284, 76, 4, 2), flow(118, 100, 184, 80, 3), lab('Push', 150, 76, 3)],
  [box(160, 60, 130, 70, 6, 'GitHub'), ...commits(116, 204, 66, 4, 2), node(60, 150, 6, 1, 'You'), node(160, 160, 6, 5, 'Team'), node(260, 150, 6, 4, 'Team'), flow(64, 144, 120, 96, 1), flow(160, 96, 160, 152, 5), flow(200, 96, 256, 144, 4)]];
scenes.npm = [[box(160, 97, 180, 110, 1, 'Project'), box(116, 100, 60, 26, 4), box(204, 100, 60, 26, 4), lab('Missing', 160, 134, 4)],
  [blob(64, 97, 40, 50, 5, 1.6), lab('Registry', 64, 168, 5), flow(108, 86, 170, 92, 5), flow(108, 108, 170, 102, 5), box(238, 97, 124, 100, 1, 'Project'), code('npm install', 238, 60, 5)],
  [box(160, 80, 200, 90, 1, 'Project'), tile('dates', 116, 82, 5), tile('charts', 204, 82, 5), line(116, 92, 96, 150, 5), line(116, 92, 136, 150, 5), line(204, 92, 204, 150, 5), node(96, 152, 3.5, 6), node(136, 152, 3.5, 6), node(204, 152, 3.5, 6), lab('And what they need', 160, 176, 6)]];
{ // vercel
  const world = [ring(230, 97, 46, 6), ring(230, 97, 30, 6)], places = [[196, 70], [262, 76], [248, 128], [204, 122]];
  scenes.vercel = [[box(160, 97, 150, 90, 1, 'Your computer'), ...column(['<h1>My site</h1>'], 160, 100), lab('Only you can open it', 160, 160, 4)],
    [box(56, 97, 84, 70, 1, 'Code'), flow(100, 97, 132, 97, 3), ring(170, 97, 26, 3), ring(170, 97, 16, 3), lab('Build', 170, 138, 3), flow(206, 97, 240, 97, 3), lab('Push', 116, 78, 3)],
    [tile('my-site.vercel.app', 76, 50, 3), ...world, ...places.map(([x, y]) => node(x, y, 4, 3)), node(52, 110, 5, 1, 'Visitors'), node(60, 150, 5, 1), flow(58, 110, 190, 74, 2), flow(66, 148, 198, 124, 2), lab('Live', 230, 160, 3)]];
}
{ // cloud
  const racks = (lit, c) => Array.from({length: 12}, (_, i) => node(150 + (i % 4) * 36, 60 + Math.floor(i / 4) * 36, 6, i < lit ? c : 6));
  scenes.cloud = [[box(160, 97, 90, 70, 1, 'Your computer'), lab('One machine, yours to look after', 160, 156, 4)],
    [box(52, 97, 76, 60, 1, 'You'), flow(92, 97, 130, 97, 2), box(204, 96, 150, 116, 6, 'Cloud'), ...racks(3, 2), lab('Rented', 204, 172, 2)],
    [box(52, 97, 76, 60, 1, 'You'), flow(92, 90, 130, 90, 3), flow(92, 104, 130, 104, 3), box(204, 96, 150, 116, 6, 'Cloud'), ...racks(10, 3), lab('More when busy, less when quiet', 190, 172, 3)]];
}
// Graphics terms: how the moving pictures themselves are made.
{ const dots = (c, r) => [0, 1, 2, 3, 4, 5].flatMap(i => { const x = 60 + i * 40, y = 62 + (i % 2) * 44; return r ? [node(x, y, 4, c), ring(x, y, r, c)] : [node(x, y, 4, c)]; });
  scenes.canvas = [[box(160, 97, 230, 130, 6, 'Page'), tile('Title', 100, 50, 0), box(160, 112, 190, 80, 0, 'Canvas')],
    [box(160, 97, 230, 130, 6, 'Page'), box(160, 112, 190, 80, 0, 'Canvas'), node(100, 114, 6, 2), ring(100, 114, 10, 2), code('arc(x, 75, 12)', 196, 96, 2)],
    [box(160, 97, 230, 130, 6, 'Page'), box(160, 112, 190, 80, 0, 'Canvas'), ring(100, 114, 10, 6), flow(114, 114, 206, 114, 2, 1.2), node(220, 114, 6, 2), ring(220, 114, 10, 2), lab('Clear, paint again', 160, 140, 2)]];
  scenes.webgl = [[grid(78, 92, 100, 80, 8, 6, 2), lab('Points', 78, 150, 2), box(238, 92, 96, 70, 5, 'Graphics chip')],
    [grid(78, 92, 100, 80, 8, 6, 2), flow(132, 92, 186, 92, 2, 1.3), box(238, 92, 96, 70, 5, 'Graphics chip'), grid(238, 96, 70, 40, 7, 4, 5)],
    [box(78, 92, 110, 84, 0, 'Canvas'), blob(78, 96, 40, 26, 2, 1.4), flow(190, 92, 136, 92, 5, 1.3), box(238, 92, 96, 70, 5, 'Graphics chip'), lab('60 frames a second', 160, 162, 0)]];
  scenes.gpu = [[grid(110, 88, 150, 90, 10, 6, 6), node(236, 88, 7, 5, 'Processor'), flow(226, 88, 188, 88, 5, .5), lab('One at a time', 160, 164, 5)],
    [grid(110, 88, 150, 90, 10, 6, 2), box(244, 88, 70, 70, 2, 'GPU'), grid(244, 92, 48, 44, 5, 5, 2), flow(207, 66, 188, 66, 2, 1.4), flow(207, 88, 188, 88, 2, 1.4), flow(207, 110, 188, 110, 2, 1.4), lab('All at once', 160, 164, 2)],
    [net(110, 88, 160, 100, [4, 6, 6, 3], 1), box(244, 88, 70, 70, 2, 'GPU'), grid(244, 92, 48, 44, 5, 5, 2), flow(207, 88, 192, 88, 2, 1.4), lab('Same chip, model arithmetic', 160, 166, 1)]];
  scenes.shaders = [[...dots(1), lab('Where does each point go?', 160, 142, 1), lab('For every point', 160, 166, 0)],
    [...dots(2, 9), lab('What color is each pixel?', 160, 142, 2), lab('For every pixel', 160, 166, 0)],
    [...dots(4, 14), code('glow = 0.4 → 0.9', 160, 142, 4), lab('One number, every dot', 160, 166, 0)]];
  scenes.particles = [[blob(160, 88, 130, 66, 6, 2.2), lab('Scattered dots', 160, 176, 6)],
    [blob(160, 88, 130, 66, 6, 1), word('HI', 160, 88, 46, 1), lab('Each dot gets a target', 160, 176, 1)],
    [word('HI', 160, 88, 62, 2), ring(160, 88, 76, 6), lab('All together: a word', 160, 176, 2)]];
}
export const termScenes = Object.freeze(scenes);

// Turns one step into what the stage needs: places for particles (emitters, each with a weight
// that decides its share of the particles) and the words that sit on top.
export function expandStep(marks) {
  const emitters = [], labels = [];
  const seg = (x1, y1, x2, y2, c, k = 1) => emitters.push({kind: 'seg', x1, y1, x2, y2, c, weight: Math.hypot(x2 - x1, y2 - y1) * k});
  const outline = (x, y, w, h, c, k = 1) => { const l = x - w / 2, r = x + w / 2, top = y - h / 2, bottom = y + h / 2; seg(l, top, r, top, c, k); seg(r, top, r, bottom, c, k); seg(r, bottom, l, bottom, c, k); seg(l, bottom, l, top, c, k); };
  const stream = (x1, y1, x2, y2, c, speed = 1) => { const length = Math.max(1, Math.hypot(x2 - x1, y2 - y1)); emitters.push({kind: 'flow', x1, y1, x2, y2, c, speed: speed * 26 / length, weight: length * 1.1}); seg(x1, y1, x2, y2, c, .25); };
  const disc = (x, y, r, c) => { emitters.push({kind: 'disc', x, y, r, c, weight: r * r * 1.1 + 8}); emitters.push({kind: 'ring', x, y, r: r + 2.2, c, weight: (r + 2.2) * 3}); };
  for (const [kind, ...v] of marks) {
    if (kind === 'tile') { const [text, x, y, c, w] = v; outline(x, y, w, 15, c, 1.25); emitters.push({kind: 'fill', x: x - w / 2, y: y - 7.5, w, h: 15, c, weight: w * 15 * .035, size2: .8}); labels.push({kind: 'tile', text, x, y, c, code: true}); }
    else if (kind === 'box') { const [x, y, w, h, c, title] = v; outline(x, y, w, h, c); if (title) labels.push({kind: 'box', text: title, x: x - w / 2 + 5, y: y - h / 2 + 7, c}); }
    else if (kind === 'node') { const [x, y, r, c, name] = v; disc(x, y, r, c); if (name) labels.push({kind: 'name', text: name, x, y: y + r + 8, c}); }
    else if (kind === 'ring') { const [x, y, r, c] = v; emitters.push({kind: 'ring', x, y, r, c, weight: r * 6.3}); }
    else if (kind === 'flow') stream(...v);
    else if (kind === 'line') { const [x1, y1, x2, y2, c] = v; seg(x1, y1, x2, y2, c); }
    else if (kind === 'blob') { const [x, y, rx, ry, c, n] = v; emitters.push({kind: 'blob', x, y, rx, ry, c, weight: rx * ry * .13 * n}); }
    else if (kind === 'bar') { const [x, y, w, h, c] = v; emitters.push({kind: 'fill', x, y: y - h, w, h, c, weight: w * h * .2 + 6}); }
    else if (kind === 'grid') { const [x, y, w, h, cols, rows, c] = v, l = x - w / 2, top = y - h / 2; for (let i = 0; i <= cols; i++) seg(l + w * i / cols, top, l + w * i / cols, top + h, c, .8); for (let j = 0; j <= rows; j++) seg(l, top + h * j / rows, l + w, top + h * j / rows, c, .8); }
    else if (kind === 'net') { const [x, y, w, h, layers, c] = v, places = layers.map((count, layer) => Array.from({length: count}, (_, n) => [x - w / 2 + w * layer / (layers.length - 1), y + (n - (count - 1) / 2) * Math.min(h / Math.max(count - 1, 1), h / 3)])); places.flat().forEach(([px, py]) => disc(px, py, 2.6, c)); for (let layer = 0; layer < places.length - 1; layer++) for (const a of places[layer]) for (const b of places[layer + 1]) { const length = Math.hypot(b[0] - a[0], b[1] - a[1]); emitters.push({kind: 'flow', x1: a[0], y1: a[1], x2: b[0], y2: b[1], c: 0, speed: 16 / length, weight: length * .22}); } }
    else if (kind === 'word') { const [text, x, y, size, c] = v; emitters.push({kind: 'text', text, x, y, size, c, weight: 1}); }
    else if (kind === 'lab' || kind === 'code') { const [text, x, y, c] = v; labels.push({kind, text, x, y, c, code: kind === 'code'}); }
    else throw Error(`Unknown mark: ${kind}`);
  }
  return {emitters, labels};
}
