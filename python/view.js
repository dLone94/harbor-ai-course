// Build with AI → Learn Python. A lesson list (#python) and one page per lesson (#python/<id>).
// A lesson is a row of small steps: read an idea, guess what code prints, write code. Next to
// every step sits the same panel: the code, and what happens when it runs, line by line.
import {lessons, totalSteps, KIND_LABEL, kindOf} from './lessons.js';
import {trace, checkStep, casesOf, withTests, tidyTyping, plainTyping, printed} from './check.js';
import {narrate} from './narrate.js';
import {explainLine, firstCodeLine} from './explain.js';
import {mathOf} from './math-help.js';
import {freshPython, codeKey, stepsDone, lessonDone, allDone, lessonsDone, nextLesson, markDone} from './state.js';
import {gameSwitch} from '../bughunt.js';
import {t} from '../i18n.js';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const pad = (n) => String(n).padStart(2, '0');
// Lesson text marks code with `backticks`. The whole sentence is translated first, then the code is set apart.
const rich = (text) => t(text).split('`').map((part, i) => i % 2 ? `<code>${esc(part)}</code>` : esc(part)).join('');
// A paragraph that is only code is a line of sample output.
const isSample = (text) => /^`[^`]+`$/.test(text);
// `expected` (for an exercise) is what the solution prints, per check. A block that shows that whole output
// says so and numbers its lines: every one of them must be printed, a first line that looks like a title too.
const sampleBox = (lines) => `<figure class="py-sample-box" data-no-translate><figcaption>${esc(lines.length === 1 ? t('Your program must print exactly this line:') : t('Your program must print exactly these {count} lines:').replace('{count}', lines.length))}</figcaption><pre class="py-sample">${lines.map((line, k) => `<span><span class="py-num" aria-hidden="true">${k + 1}</span><code>${esc(line) || ' '}</code></span>`).join('')}</pre></figure>`;
const sameLines = (a, b) => a.length === b.length && a.every((line, k) => line === b[k]);
function paragraphs(list = [], expected = []) {
  let out = '', shown = false;
  for (let i = 0; i < list.length; i++) {
    if (!isSample(list[i])) { out += `<p data-no-translate>${rich(list[i])}</p>`; continue; }
    const lines = []; while (i < list.length && isSample(list[i])) lines.push(list[i++].slice(1, -1)); i--;
    const whole = expected.some((output) => sameLines(output, lines));
    shown ||= whole;
    out += whole ? sampleBox(lines) : `<pre class="py-sample" data-no-translate><code>${esc(lines.join('\n'))}</code></pre>`;
  }
  // A task that describes its output only in words, or shows only part of it, gets the whole output at the end.
  if (expected.length === 1 && expected[0].length && !shown) out += sampleBox(expected[0]);
  return out;
}
// A sentence template with {pieces} of code in it.
const fill = (template, values = {}) => t(template).split(/(\{\w+\})/).map((part) => { const key = /^\{(\w+)\}$/.exec(part)?.[1]; return key ? `<code>${esc(values[key])}</code>` : esc(part); }).join('');
// Comment lines are for people, so they are shown in the learner's language. The code itself never changes.
const localCode = (code) => String(code).split('\n').map((line) => line.replace(/^(\s*)# (.+)$/, (m, space, text) => `${space}# ${t(text)}`)).join('\n');

// Light colouring so code is easier to read: comments, text, numbers, Python's own words, calls.
const TOKEN = /(#.*$)|((?:\b[fF])?(?:"(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?))|\b(\d+(?:\.\d+)?)\b|\b(def|return|if|elif|else|for|while|in|and|or|not|is|True|False|None|break|continue|pass|del)\b|\b([A-Za-z_]\w*)(?=\()/g;
function colour(line) {
  let out = '', last = 0;
  for (const m of line.matchAll(TOKEN)) {
    out += esc(line.slice(last, m.index)) + `<span class="py-${m[1] ? 'c' : m[2] ? 's' : m[3] ? 'n' : m[4] ? 'k' : 'f'}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(line.slice(last));
}
const block = (code) => `<pre class="py-block" data-no-translate><code>${String(code).split('\n').map(colour).join('\n')}</code></pre>`;
const kindLabel = (item) => item.kind === 'number' ? (/[.e]|inf|nan/.test(item.value) ? 'decimal number' : 'whole number')
  : ({text: 'text', bool: 'True or False', none: 'nothing', list: 'list', dict: 'dictionary', tuple: 'pair', function: 'function'})[item.kind] || '';

// ---- The lesson list ----
function homePage(state) {
  const done = allDone(state), finished = lessonsDone(state), next = nextLesson(state), n = lessons.indexOf(next) + 1;
  const cta = finished === lessons.length ? 'Start again from lesson 1' : state.started ? `Continue with lesson ${n}` : 'Start with lesson 1';
  const card = (lesson, i) => {
    const count = stepsDone(state, lesson), all = lesson.steps.length, status = count === all ? 'done' : count || state.at[lesson.id] ? 'going' : 'new';
    return `<li><a class="py-lesson is-${status}" href="#python/${lesson.id}"><span class="py-lesson-num">${pad(i + 1)}</span>
      <span class="py-lesson-text"><strong>${esc(lesson.title)}</strong><span>${esc(lesson.goal)}</span></span>
      <span class="py-lesson-state"><span class="py-lesson-count">${count} / ${all}</span><span class="py-lesson-go">${status === 'done' ? '✓ Done' : status === 'going' ? 'Continue →' : 'Start →'}</span></span></a></li>`;
  };
  return `<main id="main" class="page bh-map py-home" tabindex="-1">${gameSwitch('python')}
    <header class="bh-hero"><div><p class="eyebrow">Build with AI · Learn Python</p><h1>Learn Python.<br><em>One small step at a time.</em></h1>
      <p>Start from zero. Each step explains one idea in plain words, shows the code running line by line, and then lets you read and write a little code yourself. It is real Python, and it runs right here on the page.</p>
      <p class="bh-score"><span class="count">${done} / ${totalSteps}</span> <span>steps done</span> · <span class="count">${finished} / ${lessons.length}</span> <span>lessons</span></p>
      <progress class="glow-progress" value="${done}" max="${totalSteps}" aria-label="Steps done in the Python course"></progress>
      <div class="actions"><a class="primary" href="#python/${finished === lessons.length ? lessons[0].id : next.id}">${cta} →</a></div></div>
      <ol class="bh-howto">
        <li><b>1</b><span><strong>Read the idea</strong>A few short sentences. You need no earlier knowledge.</span></li>
        <li><b>2</b><span><strong>Watch it run</strong>Step through the code. See what each line does and what the computer remembers.</span></li>
        <li><b>3</b><span><strong>Try it yourself</strong>Guess what code prints, then write your own. Every lesson ends with five short programs to type yourself.</span></li>
      </ol></header>
    <section aria-labelledby="py-lessons-title"><h2 id="py-lessons-title" class="py-list-title">The lessons</h2><p class="py-list-note">They build on each other, so going in order is easiest. Nothing is locked.</p>
      <ol class="py-lessons">${lessons.map(card).join('')}</ol></section>
    <p class="bh-foot"><span>Real Python · runs in your browser · nothing is sent</span><span><a class="text-link" href="#lesson/python">What is Python? →</a> <button type="button" class="text-button" data-reset-python>Reset the Python course</button></span></p>
  </main>`;
}
const dialogs = `<dialog id="python-reset-dialog" aria-labelledby="python-reset-title"><h2 id="python-reset-title">Reset the Python course?</h2><p>This clears the steps you finished and the code you wrote in every lesson. Your lessons, reviews and Bug Hunt stars are kept.</p><div class="actions"><button class="quiet" id="cancel-python-reset">Keep my progress</button><button class="primary" id="confirm-python-reset">Reset</button></div></dialog>`;

export function mountPythonCourse(host, {state, route = '', onSave}) {
  const lesson = lessons.find((item) => item.id === route) || null, steps = lesson?.steps || [];
  let disposed = false, saveTimer = 0, edited = false;
  // Where we are in the lesson (steps.length is the summary card), and what is on screen for this step.
  let index = 0, step = null, ui = null, lab = null;

  const starterOf = (item) => localCode(item.starter);
  const key = () => codeKey(lesson, index);
  // The learner's code is kept once they change it: shortly after typing, and before the page goes away.
  const keep = () => { clearTimeout(saveTimer); if (edited && step?.kind === 'write') { state.code[key()] = lab.source.slice(0, 4000); onSave(); edited = false; } };
  const remember = () => { if (step.kind !== 'write') return; edited = true; state.code[key()] = lab.source.slice(0, 4000); clearTimeout(saveTimer); saveTimer = setTimeout(() => { onSave(); edited = false; }, 400); };

  function open(i) {
    if (lab) keep();
    index = Math.max(0, Math.min(steps.length, i)); step = steps[index] || null;
    state.at[lesson.id] = index;
    const done = step && state.done[lesson.id].includes(index), write = step?.kind === 'write';
    ui = {wrong: [], solved: Boolean(done), revealed: false, hints: 0, fails: 0, solution: false};
    lab = step && {source: write ? state.code[key()] ?? starterOf(step) : localCode(step.code), editable: write, mode: 'idle', run: null, at: -1, inputs: [], ask: null, verdict: null, focus: 1};
    if (lab) lab.focus = firstCodeLine(lab.source);
    onSave();
  }
  const finish = (i = index) => { if (markDone(state, lesson, i)) onSave(); };

  // ---- Running ----
  const programOf = () => step.kind === 'write' ? withTests(lab.source, step) : lab.source;
  function runTrace() {
    lab.run = trace(programOf(), {inputs: lab.inputs});
    // A program that wants more typed answers than it was given is not broken: we ask the learner.
    lab.ask = lab.run.error?.id === 'no-input' ? {prompt: lab.run.error.values?.prompt || ''} : null;
  }
  const lastMoment = () => lab.run.moments.length - 1;
  function start(mode) {
    lab.inputs = step.ask ? [] : [...casesOf(step)[0].inputs]; lab.verdict = null;
    runTrace(); lab.mode = mode; lab.at = mode === 'step' ? -1 : lastMoment();
  }
  function check() {
    const verdict = checkStep(step, lab.source), shown = Math.max(0, verdict.failed);
    lab.inputs = [...verdict.cases[shown].inputs]; runTrace();
    lab.verdict = verdict; lab.mode = 'ran'; lab.at = lastMoment(); lab.ask = null;
    if (verdict.ok) { ui.solved = true; finish(); } else ui.fails += 1;
  }
  // The run is over when the last line has been shown and the program is not waiting for an answer.
  const atEnd = () => lab.at >= lastMoment();
  const waiting = () => Boolean(lab.ask) && atEnd();

  // ---- Markup: the code ----
  function listing() {
    const lines = programOf().split('\n'), moment = lab.mode === 'step' ? lab.run.moments[lab.at] : null, bad = lab.mode !== 'idle' && !waiting() && lab.run.error && (lab.mode === 'ran' || atEnd()) ? lab.run.error.line : 0;
    return `<ol class="py-listing" aria-label="The code">${lines.map((line, i) => {
      const flag = bad === i + 1 && (!moment || moment.error) ? 'is-error' : moment?.line === i + 1 ? 'is-active' : lab.mode !== 'step' && state.pieces && lab.focus === i + 1 ? 'is-focus' : '';
      return `<li class="${flag}" data-line="${i + 1}"><span class="py-num" aria-hidden="true">${i + 1}</span><code>${colour(line) || ' '}</code></li>`;
    }).join('')}</ol>`;
  }
  const gutter = () => { const bad = lab.mode === 'ran' && lab.run.error && !lab.ask ? lab.run.error.line : 0; return lab.source.split('\n').map((line, i) => `<span${bad === i + 1 ? ' class="is-error"' : ''}>${i + 1}</span>`).join(''); };
  function codeMarkup() {
    if (!lab.editable || lab.mode === 'step') return listing();
    const rows = Math.max(5, lab.source.split('\n').length + 1);
    return `<label class="py-label" for="py-code">${step.kind === 'write' ? 'Your code' : 'The code (you can change it)'}</label>
      <div class="py-editor"><div class="py-gutter" aria-hidden="true">${gutter()}</div><textarea id="py-code" class="py-area" rows="${rows}" wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" data-no-translate>${esc(lab.source)}</textarea></div>
      <div class="py-keys" role="group" aria-label="Code keys">${[['in', '⇥', 'Push the line in'], ['out', '⇤', 'Pull the line out'], ['""', '" "', ''], ['()', '( )', ''], [':', ':', ''], ['=', '=', ''], [',', ',', ''], ['+', '+', ''], ['[]', '[ ]', ''], ['{}', '{ }', ''], ['_', '_', ''], ['#', '#', '']].map(([key, show, label]) => `<button type="button" class="quiet" data-key="${esc(key)}"${label ? ` aria-label="${label}"` : ' data-no-translate'}>${esc(show)}</button>`).join('')}</div>`;
  }
  function controlsMarkup() {
    if (step.kind === 'predict' && !ui.solved) return '<p class="py-quiet">Choose your answer first. Then you can run the code and check.</p>';
    if (lab.mode === 'step') {
      const end = atEnd();
      return `${end && !waiting() ? '<button type="button" class="primary" data-step>↺ From the start</button>' : `<button type="button" class="primary" data-next ${waiting() ? 'disabled' : ''}>Next line ›</button>`}
        <button type="button" class="quiet" data-prev ${lab.at < 0 ? 'disabled' : ''}>‹ Back one line</button>
        ${end ? '' : '<button type="button" class="quiet" data-end>Run to the end</button>'}
        <button type="button" class="quiet" data-stop>${lab.editable ? '✎ Back to the code' : 'Close'}</button>`;
    }
    if (step.kind === 'write') {
      const changed = lab.source !== starterOf(step);
      return `<button type="button" class="primary" data-check>▶ Run and check</button><button type="button" class="quiet" data-step>Step through it</button>
        <button type="button" class="quiet" data-hint ${ui.hints >= step.hints.length ? 'disabled' : ''}><span aria-hidden="true">💡</span> Hint</button>
        ${changed ? '<button type="button" class="quiet" data-restore>↺ Start over</button>' : ''}`;
    }
    return `<button type="button" class="primary" data-step>▶ Step through it</button><button type="button" class="quiet" data-run>Run it all</button>
      ${lab.editable ? '<button type="button" class="quiet" data-restore>↺ Back to the example</button>' : '<button type="button" class="quiet" data-edit>✎ Change the code</button>'}`;
  }

  // ---- Markup: what happened ----
  const errorMarkup = (error) => `<div class="py-error" tabindex="-1"><p class="py-error-where">${error.inTests ? 'Python stopped in the checking lines' : error.line ? `Python stopped on line ${error.line}` : 'Python could not run this'}</p><p>${esc(error.message)}</p>${error.before ? '<p class="py-error-tip">Python reads the whole program before it runs the first line. It found this while reading, so no line has run yet and nothing was printed.</p>' : ''}<p class="py-error-tip">Read the message, look at that line and change one thing. Then run it again.</p></div>`;
  const askMarkup = () => `<form class="py-ask" data-ask><label for="py-answer">${lab.ask.prompt.trim() ? `<span>The program asks:</span> <code>${esc(lab.ask.prompt.trim())}</code>` : '<span>The program is waiting for you to type something.</span>'}</label>
    <div class="py-ask-row"><input id="py-answer" type="text" maxlength="60" autocomplete="off" autocapitalize="off" spellcheck="false" data-no-translate><button type="submit" class="primary">Enter ↵</button></div></form>`;
  function verdictMarkup() {
    const v = lab.verdict, shown = v.cases[Math.max(0, v.failed)], typed = shown.inputs.length ? `<p class="py-typed"><span>Typed answers in this check:</span> ${shown.inputs.map((item) => `<code>${esc(item)}</code>`).join(' ')}</p>` : '';
    if (v.ok) {
      const last = index === steps.length - 1;
      return `<div class="py-verdict is-good" tabindex="-1"><p class="py-verdict-title">✓ Correct!</p>${step.after ? `<p data-no-translate>${rich(step.after)}</p>` : ''}<div class="actions"><button type="button" class="primary" data-go="${index + 1}">${last ? 'Finish the lesson →' : 'Next step →'}</button></div></div>`;
    }
    if (v.kind === 'no-function') return `<div class="py-verdict is-bad" tabindex="-1"><p class="py-verdict-title">Not yet</p><p>The check uses a function named <code>${esc(v.piece)}</code>, but your code does not have one yet. Start it with <code>def ${esc(v.piece)}(</code> and check the spelling of the name.</p></div>`;
    if (v.kind === 'error') return typed + errorMarkup(shown.error);
    if (v.kind === 'must-use') return `<div class="py-verdict is-close" tabindex="-1"><p class="py-verdict-title">Almost there</p><p>The output is right. One more thing: this exercise asks you to use <code>${esc(v.piece === 'f"' ? 'f"..."' : v.piece)}</code> in your code.</p></div>`;
    // What is wrong with the output, as exactly as it can be said: which line, and what it should be.
    const first = v.first, shownLine = (text) => text === '' ? t('an empty line') : text;
    const said = v.kind === 'nothing' ? esc(t('Your program ran, but it printed nothing. Use print() to show the result.'))
      : v.kind === 'case' ? fill('So close! Only capital and small letters are different. Look at line {n}.', {n: first.wantLine})
      : v.kind === 'spaces' ? fill('So close! Only the spaces are different, in line {n}. Below, every space is shown as a dot.', {n: first.wantLine})
      : v.kind === 'letters' ? esc(t('The lines look the same, but some letters in your text come from another alphabet. Switch the keyboard to English and type the text again.'))
      : v.kind === 'own-prints' ? esc(t('Your function gives the right answers, but your code also prints lines of its own. Write only the function. The page adds the test lines itself.'))
      : v.kind === 'missing' ? (v.count.missing === 1 ? fill('One line is missing from your output. Line {n} should be: {line}', {n: first.wantLine, line: shownLine(first.want)}) : fill('{count} lines are missing from your output. The first one is line {n}: {line}', {count: v.count.missing, n: first.wantLine, line: shownLine(first.want)}))
      : v.kind === 'extra' ? (v.count.extra === 1 ? fill('Your program prints one line too many: {line}', {line: shownLine(first.got)}) : fill('Your program prints {count} lines too many. The first one is: {line}', {count: v.count.extra, line: shownLine(first.got)}))
      : first.state === 'changed' ? fill('Line {n} is not right yet. Your program printed {got}, and it should be {want}.', {n: first.wantLine, got: shownLine(first.got), want: shownLine(first.want)})
      : first.state === 'missing' ? fill('Line {n} of the output is missing: {line}. Compare the two sides below, line by line.', {n: first.wantLine, line: shownLine(first.want)})
      : fill('Your program prints a line that should not be there: {line}. Compare the two sides below, line by line.', {line: shownLine(first.got)});
    // The two outputs side by side, line against line. In a line that differs, the part that differs is marked.
    const dots = v.kind === 'spaces', visible = (text) => esc(dots ? text.replace(/ /g, '·') : text) || ' ';
    const marked = (text, other) => {
      if (other === undefined || text === other) return visible(text);
      let a = 0; while (a < text.length && a < other.length && text[a] === other[a]) a++;
      let z = 0; while (z < text.length - a && z < other.length - a && text[text.length - 1 - z] === other[other.length - 1 - z]) z++;
      return `${visible(text.slice(0, a))}<mark>${visible(text.slice(a, text.length - z)) || ''}</mark>${text.length - z > a || z ? visible(text.slice(text.length - z)) : ''}`;
    };
    const cell = (text, line, other, state) => text === undefined ? `<div class="py-cell is-empty is-${state}"><span>no line here</span></div>` : `<div class="py-cell is-${state}"><span class="py-num" aria-hidden="true">${line}</span><code>${marked(text, other)}</code></div>`;
    const rows = v.rows ? `<div class="py-rows"><p class="py-label">Your program printed</p><p class="py-label">It should print</p>${v.rows.map((row) => cell(row.got, row.gotLine, row.want, row.state) + cell(row.want, row.wantLine, row.got, row.state)).join('')}</div>` : '';
    return `<div class="py-verdict is-bad" tabindex="-1"><p class="py-verdict-title">Not yet</p><p data-no-translate>${said}</p>${typed}${rows}</div>`;
  }
  function liveMarkup() {
    if (lab.mode === 'idle') return '';
    if (lab.verdict) return verdictMarkup();
    const {moments, error} = lab.run;
    if (lab.mode === 'ran') return waiting() ? askMarkup() : error ? errorMarkup(error) : '<p class="py-told is-end">✓ The program ran to the end.</p>';
    if (!moments.length) return error ? errorMarkup(error) : '<p class="py-told">There is no code to run yet.</p>';
    if (lab.at < 0) return `<p class="py-told">Ready. Press “Next line” and Python runs the first line.</p>`;
    const moment = moments[lab.at], lines = programOf().split('\n');
    if (moment.error && waiting()) return askMarkup();
    if (moment.error) return errorMarkup(moment.error);
    const told = narrate(moment, lines[moment.line - 1], moments[lab.at - 1]?.vars || []);
    return `<div class="py-told" data-no-translate><span class="py-told-line">${esc(t('Line'))} ${moment.line}</span><p>${told.map((item) => fill(item.text, item.values)).join(' ')}</p></div>
      ${atEnd() && !error ? '<p class="py-told is-end">✓ That was the last line. The program is finished.</p>' : ''}`;
  }
  function ioMarkup() {
    if (step.kind === 'predict' && !ui.solved) return '';
    const run = lab.mode === 'idle' ? null : lab.run, moment = run && lab.mode === 'step' ? run.moments[lab.at] : null, before = run && lab.mode === 'step' ? run.moments[lab.at - 1] : null;
    const count = !run ? 0 : lab.mode === 'step' ? (moment ? moment.shown : 0) : run.output.length, fresh = lab.mode === 'step' ? (before ? before.shown : 0) : count;
    const rows = run ? run.output.slice(0, count) : [];
    const out = rows.map((row, i) => `<span class="${i >= fresh ? 'is-new' : ''}">${row.kind === 'in' ? `${esc(row.prompt)}<b>${esc(row.answer)}</b>` : esc(row.text) || ' '}</span>`).join('');
    const vars = !run ? [] : lab.mode === 'step' ? (moment ? moment.vars : []) : (run.moments.at(-1)?.vars || []);
    const old = new Map((before?.vars || []).map((item) => [`${item.scope}:${item.name}`, item.value]));
    const row = (item) => { const id = `${item.scope}:${item.name}`, changed = lab.mode === 'step' && lab.at >= 0 && (!old.has(id) || old.get(id) !== item.value);
      return `<tr class="${changed ? 'is-new' : ''}"><th scope="row"><code>${esc(item.name)}</code></th><td data-no-translate>${item.kind === 'function' ? '<code>def</code>' : `<code>${esc(item.value)}</code>`}</td><td class="py-kind-cell">${kindLabel(item)}</td></tr>`; };
    const local = vars.filter((item) => item.scope === 'local'), global = vars.filter((item) => item.scope !== 'local');
    const table = (list) => `<table class="py-memory"><tbody>${list.map(row).join('')}</tbody></table>`;
    // The memory box appears once a program saves something, so the first lessons stay simple.
    const usesMemory = run?.moments.some((item) => item.vars?.length);
    // A failed check already shows what was printed, next to what was expected.
    const compared = lab.verdict && !lab.verdict.ok && !['error', 'must-use', 'no-function'].includes(lab.verdict.kind);
    return `${compared ? '' : `<div class="py-box"><p class="py-label">Output</p>${rows.length ? `<pre class="py-output" data-no-translate>${out}</pre>` : `<p class="py-quiet">${run ? 'Nothing printed yet.' : 'What the code prints appears here.'}</p>`}</div>`}
      ${usesMemory ? `<div class="py-box"><p class="py-label">Memory</p>${vars.length ? `${local.length ? `<p class="py-scope"><span>Inside the function</span> <code>${esc(moment?.fn || '')}</code></p>${table(local)}<p class="py-scope"><span>The main program</span></p>` : ''}${table(global)}` : '<p class="py-quiet">Nothing saved yet.</p>'}</div>` : ''}`;
  }

  // ---- Markup: one line, piece by piece ----
  // Which line is explained: the one that just ran while stepping, otherwise the one the learner clicked or is typing.
  function piecesMarkup() {
    if (!state.pieces) return '<button type="button" class="text-button" data-pieces>Explain each piece of a line</button>';
    const lines = programOf().split('\n'), stepping = lab.mode === 'step';
    const number = stepping ? (lab.run.moments[lab.at]?.line || 0) : Math.min(lines.length, Math.max(1, lab.focus));
    const text = number ? lines[number - 1] ?? '' : '', pieces = number ? explainLine(text) : [];
    const move = stepping ? '' : `<span class="py-pieces-move"><button type="button" class="quiet" data-piece-line="-1" aria-label="Explain the line above" ${number <= 1 ? 'disabled' : ''}>↑</button><button type="button" class="quiet" data-piece-line="1" aria-label="Explain the line below" ${number >= lines.length ? 'disabled' : ''}>↓</button></span>`;
    const body = !number ? '<p class="py-quiet">Press “Next line”. Every piece of the line that runs is explained here.</p>'
      : !pieces.length ? '<p class="py-quiet">This line is empty.</p>'
      : `<pre class="py-block" data-no-translate><code>${colour(text.trim())}</code></pre><dl class="py-piece-list">${pieces.map((piece) => `<div><dt>${piece.codes.map((code) => `<code>${esc(code)}</code>`).join(' ')}</dt><dd data-no-translate>${fill(piece.text, piece.values)}</dd></div>`).join('')}</dl>`;
    return `<div class="py-pieces-head"><p class="py-label">${number ? `Line ${number}, piece by piece` : 'Piece by piece'}</p>${move}<button type="button" class="text-button" data-pieces>Hide</button></div>${body}
      ${stepping || lab.editable ? '' : '<p class="py-quiet py-pieces-tip">Tap another line of the code to see its pieces.</p>'}`;
  }

  // ---- Markup: math help ----
  // For a step that needs a calculation: the sums of this very task worked out in small steps, and each
  // math idea behind them explained in plain words. `worked` is false while a question is still open,
  // because the worked sums would give its answer away.
  function mathMarkup(worked = true, open = false) {
    const help = mathOf(step); if (!help) return '';
    const sums = worked ? help.steps : [];
    if (!help.ideas.length && !sums.length) return '';
    return `<aside class="py-math" aria-label="Math help"><p class="py-math-title"><span aria-hidden="true">＋−×÷</span> <span>Math help</span></p>
      <p class="py-quiet">You do not need to be good at math here. Every sum is worked out for you.</p>
      ${sums.length ? `<p class="py-label">The math of this step, one small step at a time</p><ol class="py-math-steps">${sums.map((line) => `<li data-no-translate>${rich(line)}</li>`).join('')}</ol>` : ''}
      ${help.ideas.map((idea, i) => `<details class="py-math-idea"${open || (!sums.length && i === 0) ? ' open' : ''}><summary data-no-translate>${esc(t(idea.title))}</summary>${idea.text.map((line) => `<p data-no-translate>${rich(line)}</p>`).join('')}<ul>${idea.example.map((line) => `<li data-no-translate>${rich(line)}</li>`).join('')}</ul></details>`).join('')}
    </aside>`;
  }

  // ---- Markup: the step ----
  function talkMarkup() {
    const kind = kindOf(step), head = `<p class="py-kind is-${kind}"><span>${KIND_LABEL[kind]}</span> <span class="py-kind-count">Step ${index + 1} of ${steps.length}</span></p><h2 id="py-step-title" tabindex="-1">${esc(step.title)}</h2>`;
    if (step.kind === 'learn') return `${head}${paragraphs(step.text)}${mathMarkup(true, true)}${step.tryIt ? `<p class="py-try" data-no-translate><strong>${esc(t('Try it.'))}</strong> ${rich(step.tryIt)}</p>` : ''}`;
    if (step.kind === 'predict') {
      const shut = ui.solved;
      return `${head}${paragraphs(step.text)}${mathMarkup(shut)}<p class="py-ask-line">What does this code print? Choose one.</p>
        <div class="py-options" role="group" aria-label="Possible outputs">${step.options.map((option, i) => {
          const right = shut && i === step.answer, wrong = ui.wrong.includes(i);
          return `<button type="button" class="py-option${right ? ' is-right' : wrong ? ' is-wrong' : ''}" data-option="${i}" ${shut || wrong ? 'disabled' : ''}><span class="py-option-letter" aria-hidden="true">${'ABCD'[i]}</span><pre data-no-translate><code>${esc(option)}</code></pre>${right ? '<span class="py-option-mark">✓</span>' : wrong ? '<span class="py-option-mark">✕</span>' : ''}</button>`; }).join('')}</div>
        <div class="py-feedback" role="status">${shut ? `<div class="py-verdict is-good" tabindex="-1"><p class="py-verdict-title">${ui.revealed ? `The answer is ${'ABCD'[step.answer]}` : '✓ Correct!'}</p><p data-no-translate>${rich(step.why)}</p><p class="py-quiet">Step through the code on this page to watch it happen.</p></div>`
          : ui.wrong.length ? '<p class="py-miss" tabindex="-1">Not that one. Read the code again, one line at a time, and try another answer.</p>' : ''}</div>`;
    }
    const cases = casesOf(step).filter((item) => item.inputs.length);
    ui.expected ??= casesOf(step).map((item) => printed(trace(withTests(step.solution, step), {inputs: item.inputs}).output));
    return `${head}${paragraphs(step.task, ui.expected)}${mathMarkup()}
      ${cases.length ? `<p class="py-typed"><span>${cases.length > 1 ? 'Your program is checked more than once. When it asks for input, the check types:' : 'When your program asks for input, the check types:'}</span> ${cases.map((item) => item.inputs.map((value) => `<code>${esc(value)}</code>`).join(' ')).join(' <span class="py-then">then</span> ')}</p>` : ''}
      ${step.tests ? `<p class="py-typed"><span>To check your code, these lines are added after it:</span></p>${block(step.tests)}` : ''}
      ${ui.hints ? `<ul class="py-hints">${step.hints.slice(0, ui.hints).map((hint) => `<li data-no-translate><span aria-hidden="true">💡</span> ${rich(hint)}</li>`).join('')}</ul>` : ''}
      ${ui.solution ? `<div class="py-solution" tabindex="-1"><p class="py-label">One way to solve it</p>${block(step.solution)}${step.practice ? '<p class="py-quiet">Read it, then type it yourself without copying. Practice steps are for your own typing.</p>' : '<p class="py-quiet">Compare it with your code. Typing it yourself helps you remember it.</p><button type="button" class="quiet" data-use-solution>Put this in the editor</button>'}</div>`
        : ui.fails >= 2 || ui.hints >= step.hints.length ? '<button type="button" class="text-button py-show-solution" data-solution>Stuck? Show a solution</button>' : ''}`;
  }
  function dots() {
    const item = (i) => { const done = state.done[lesson.id].includes(i), kind = kindOf(steps[i]);
      return `<li><button type="button" class="py-dot is-${kind}${done ? ' is-done' : ''}" data-go="${i}" ${i === index ? 'aria-current="step"' : ''} aria-label="Step ${i + 1}: ${esc(steps[i].title)}${done ? ' (done)' : ''}">${done ? '✓' : i + 1}</button></li>`; };
    const firstPractice = steps.findIndex((s) => s.practice);
    return `<nav class="py-steps" aria-label="Steps of this lesson"><ol>${steps.map((s, i) => `${i === firstPractice ? '<li class="py-dots-gap" aria-hidden="true">Practice</li>' : ''}${item(i)}`).join('')}<li><button type="button" class="py-dot is-summary" data-go="${steps.length}" ${index === steps.length ? 'aria-current="step"' : ''}>Summary</button></li></ol></nav>`;
  }
  function summaryMarkup() {
    const open = steps.map((s, i) => i).filter((i) => !state.done[lesson.id].includes(i)), next = lessons[lessons.indexOf(lesson) + 1];
    return `<section class="bh-panel py-summary" aria-labelledby="py-step-title"><p class="py-kind is-learn"><span>${open.length ? 'Lesson summary' : 'Lesson complete'}</span></p><h2 id="py-step-title" tabindex="-1">What this lesson taught</h2>
      <ul class="py-recap">${lesson.recap.map((line) => `<li data-no-translate>${rich(line)}</li>`).join('')}</ul>
      ${open.length ? `<p class="py-open"><span>Steps you have not finished yet:</span> ${open.map((i) => `<button type="button" class="py-dot is-${kindOf(steps[i])}" data-go="${i}" aria-label="Step ${i + 1}: ${esc(steps[i].title)}">${i + 1}</button>`).join(' ')}</p>` : '<p class="py-all-done">✓ You finished every step of this lesson.</p>'}
      <div class="actions">${next ? `<a class="primary" href="#python/${next.id}">Next lesson: ${esc(next.title)} →</a>` : '<a class="primary" href="#python">Back to all lessons →</a>'}<button type="button" class="quiet" data-go="0">Go through the lesson again</button></div></section>`;
  }
  function lessonPage() {
    const n = lessons.indexOf(lesson) + 1, last = index === steps.length - 1;
    const body = !step ? summaryMarkup() : `<div class="py-step">
        <section class="bh-panel py-talk" aria-labelledby="py-step-title">${talkMarkup()}</section>
        <section class="bh-panel py-lab" aria-label="Code and output"><div class="py-code">${codeMarkup()}</div><div class="py-controls">${controlsMarkup()}</div><div class="py-live" role="status">${liveMarkup()}</div><div class="py-pieces">${piecesMarkup()}</div><div class="py-io">${ioMarkup()}</div></section>
      </div>
      <nav class="py-nav" aria-label="Move between steps"><button type="button" class="quiet" data-go="${index - 1}" ${index ? '' : 'disabled'}>← Back</button>
        <button type="button" class="${ui.solved || step.kind === 'learn' ? 'primary' : 'quiet'}" data-go="${index + 1}">${ui.solved || step.kind === 'learn' ? (last ? 'Finish the lesson →' : 'Next step →') : 'Skip for now →'}</button></nav>`;
    return `<main id="main" class="page bh-page py-page" tabindex="-1"><header class="bh-head"><p class="eyebrow"><a href="#python">Learn Python</a> · Lesson ${n} of ${lessons.length}</p><h1>${esc(lesson.title)}</h1></header>
      ${dots()}${body}<a class="text-link" href="#python">← All lessons</a></main>`;
  }

  // ---- Drawing ----
  function paint(focus) {
    host.innerHTML = (lesson ? lessonPage() : homePage(state)) + dialogs;
    bind();
    if (focus) host.querySelector(focus)?.focus({preventScroll: true});
  }
  // Redraw only the code panel, so the page stays still while a program runs.
  function refresh(focus, {code = true} = {}) {
    const labBox = host.querySelector('.py-lab'); if (!labBox) return;
    if (code) labBox.querySelector('.py-code').innerHTML = codeMarkup();
    else { const side = labBox.querySelector('.py-gutter'); if (side) side.innerHTML = gutter(); }
    labBox.querySelector('.py-controls').innerHTML = controlsMarkup();
    labBox.querySelector('.py-live').innerHTML = liveMarkup();
    labBox.querySelector('.py-pieces').innerHTML = piecesMarkup();
    labBox.querySelector('.py-io').innerHTML = ioMarkup();
    const list = labBox.querySelector('.py-listing'), active = list?.querySelector('.is-active, .is-error');
    if (active && list.scrollHeight > list.clientHeight) list.scrollTop = active.offsetTop - list.clientHeight / 2;
    bindLab();
    if (focus) host.querySelector(focus)?.focus({preventScroll: true});
  }
  const go = (i) => { if (step?.kind === 'learn') finish(); open(i); paint('#py-step-title'); scrollTo(0, 0); };

  // ---- Typing ----
  function onKey(event) {
    const area = event.target, {selectionStart: at, selectionEnd: end, value} = area;
    if (event.key === 'Tab' && !event.shiftKey) { event.preventDefault(); area.setRangeText('    ', at, end, 'end'); }
    else if (event.key === 'Backspace' && at === end && /(^|\n) {4}$/.test(value.slice(Math.max(0, at - 5), at)) && !value.slice(value.lastIndexOf('\n', at - 1) + 1, at).trim()) {
      event.preventDefault(); area.setRangeText('', at - 4, at, 'end');
    } else return;
    area.dispatchEvent(new Event('input', {bubbles: true}));
  }

  // A new line starts lined up with the one before it, and 4 spaces further in after a colon.
  // This listens to the browser's "a line break is about to be typed", which phone keyboards send too.
  function onBefore(event) {
    if (event.inputType !== 'insertLineBreak' && event.inputType !== 'insertParagraph') return;
    const area = event.target, {selectionStart: at, selectionEnd: end, value} = area;
    const lineStart = value.lastIndexOf('\n', at - 1) + 1, current = value.slice(lineStart, at), space = current.match(/^\s*/)[0];
    event.preventDefault(); area.setRangeText(`\n${space}${current.trimEnd().endsWith(':') ? '    ' : ''}`, at, end, 'end');
    area.dispatchEvent(new Event('input', {bubbles: true}));
  }
  // The code keys under the editor (shown on touch screens): signs that are slow to reach on a phone keyboard.
  function pressKey(area, key) {
    const {selectionStart: at, selectionEnd: end, value} = area, lineStart = value.lastIndexOf('\n', at - 1) + 1;
    if (key === 'in') { area.setRangeText('    ', lineStart, lineStart, 'end'); area.selectionStart = area.selectionEnd = at + 4; }
    else if (key === 'out') { const cut = Math.min(4, value.slice(lineStart).match(/^ */)[0].length); area.setRangeText('', lineStart, lineStart + cut, 'end'); area.selectionStart = area.selectionEnd = Math.max(lineStart, at - cut); }
    else if (key.length === 2 && at === end) { area.setRangeText(key, at, end, 'end'); area.selectionStart = area.selectionEnd = at + 1; }   // a pair: the cursor goes between
    else area.setRangeText(key, at, end, 'end');
    area.focus(); area.dispatchEvent(new Event('input', {bubbles: true}));
  }

  // ---- Wiring ----
  function bindLab() {
    const on = (selector, handler) => host.querySelectorAll(`.py-lab ${selector}`).forEach((button) => button.onclick = handler);
    const area = host.querySelector('#py-code');
    // Only the piece-by-piece box is drawn again, so typing is never interrupted.
    const showPieces = () => { const box = host.querySelector('.py-pieces'); box.innerHTML = piecesMarkup(); bindPieces(); host.querySelectorAll('.py-listing li').forEach((item) => item.classList.toggle('is-focus', lab.mode !== 'step' && state.pieces && Number(item.dataset.line) === lab.focus && !item.classList.contains('is-error'))); };
    const lineAtCursor = () => area.value.slice(0, area.selectionStart).split('\n').length;
    const bindPieces = () => {
      on('[data-pieces]', () => { state.pieces = !state.pieces; onSave(); showPieces(); host.querySelector('.py-pieces [data-pieces]')?.focus({preventScroll: true}); });
      on('[data-piece-line]', (event) => { const by = Number(event.currentTarget.dataset.pieceLine), count = programOf().split('\n').length; lab.focus = Math.min(count, Math.max(1, lab.focus + by)); showPieces(); (host.querySelector(`.py-pieces [data-piece-line="${by}"]:not(:disabled)`) || host.querySelector('.py-pieces [data-piece-line]:not(:disabled)'))?.focus({preventScroll: true}); });
    };
    bindPieces();
    host.querySelectorAll('.py-lab .py-listing li').forEach((item) => item.onclick = () => { if (lab.mode === 'step') return; lab.focus = Number(item.dataset.line); showPieces(); });
    if (area) {
      area.onkeydown = onKey; area.addEventListener('beforeinput', onBefore);
      host.querySelectorAll('.py-keys [data-key]').forEach((button) => button.onclick = () => pressKey(area, button.dataset.key));
      area.onkeyup = area.onclick = () => { const at = lineAtCursor(); if (at !== lab.focus) { lab.focus = at; showPieces(); } };
      area.oninput = (event) => {
        // Curly quotes and long dashes from a phone or Mac keyboard are turned back into the plain ones Python reads:
        // what was just typed character by character, and pasted code as a whole.
        const at = area.selectionStart, data = typeof event?.data === 'string' ? event.data : '', fixed = plainTyping(data);
        if (data && fixed !== data && area.value.slice(at - data.length, at) === data) { area.setRangeText(fixed, at - data.length, at, 'end'); }
        else { const typed = tidyTyping(area.value); if (typed !== area.value) { area.value = typed; area.selectionStart = area.selectionEnd = Math.min(at, typed.length); } }
        lab.source = area.value; remember();
        lab.focus = lineAtCursor(); showPieces();
        area.rows = Math.max(5, lab.source.split('\n').length + 1);
        // The marked line belongs to the code as it was: typing clears it.
        if (lab.mode === 'ran' && lab.run.error) { lab.mode = 'idle'; lab.verdict = null; host.querySelector('.py-live').innerHTML = ''; }
        host.querySelector('.py-gutter').innerHTML = gutter();
        const restore = host.querySelector('[data-restore]'); if (!restore && step.kind === 'write') { host.querySelector('.py-controls').innerHTML = controlsMarkup(); bindLab(); }
      };
    }
    const done = () => { if (step.kind === 'learn' && atEnd() && !waiting() && !lab.run.error) finish(); };
    // After an action, focus goes to what the learner needs next: a question to answer, a message to read, or the next button.
    const settle = (...wanted) => { for (const selector of [...wanted, '.py-controls .primary', '.py-controls button']) { const target = host.querySelector(`.py-lab ${selector}`); if (target && !target.disabled) return target.focus({preventScroll: true}); } };
    on('[data-step]', () => { start('step'); refresh(); settle('.py-error', '[data-next]'); });
    on('[data-run]', () => { start('ran'); done(); refresh(null, {code: !lab.editable}); settle('#py-answer', '.py-error', '[data-run]'); });
    on('[data-check]', () => { check(); refresh(null, {code: false}); if (lab.verdict.ok || ui.fails === 2) repaintTalk(); settle('.py-error', '.py-verdict'); });
    on('[data-next]', () => { lab.at = Math.min(lastMoment(), lab.at + 1); done(); refresh(); settle('#py-answer', '.py-error', '[data-next]', '[data-step]'); });
    on('[data-prev]', () => { lab.at = Math.max(-1, lab.at - 1); refresh(); settle('[data-prev]', '[data-next]'); });
    on('[data-end]', () => { lab.at = lastMoment(); done(); refresh(); settle('#py-answer', '.py-error', '[data-step]'); });
    on('[data-stop]', () => { lab.mode = 'idle'; lab.verdict = null; refresh(); settle('#py-code', '[data-step]'); });
    on('[data-edit]', () => { lab.editable = true; lab.mode = 'idle'; refresh('#py-code'); });
    on('[data-restore]', () => { lab.source = step.kind === 'write' ? starterOf(step) : localCode(step.code); lab.focus = firstCodeLine(lab.source); lab.editable = step.kind === 'write'; lab.mode = 'idle'; lab.verdict = null; remember(); refresh(step.kind === 'write' ? '#py-code' : '[data-step]'); });
    on('[data-hint]', () => { ui.hints = Math.min(step.hints.length, ui.hints + 1); repaintTalk('.py-hints li:last-child'); host.querySelector('.py-controls').innerHTML = controlsMarkup(); bindLab(); });
    on('[data-go]', (event) => go(Number(event.currentTarget.dataset.go)));
    const form = host.querySelector('[data-ask]');
    if (form) form.onsubmit = (event) => {
      event.preventDefault();
      const mode = lab.mode, at = lab.at;
      lab.inputs.push(host.querySelector('#py-answer').value); runTrace();
      lab.at = mode === 'step' ? Math.min(at, lastMoment()) : lastMoment();
      done(); refresh(null, {code: !lab.editable || mode === 'step'}); settle('#py-answer', '.py-error', '[data-next]', '[data-step]', '[data-run]');
    };
  }
  // The left card changes when an answer is chosen, a hint is asked for or a solution is shown.
  function repaintTalk(focus) {
    host.querySelector('.py-talk').innerHTML = talkMarkup();
    const next = host.querySelector('.py-nav [data-go]:last-child');
    if (next && ui.solved) { next.className = 'primary'; next.textContent = index === steps.length - 1 ? 'Finish the lesson →' : 'Next step →'; }
    const dot = host.querySelector(`.py-steps [data-go="${index}"]`); if (dot && ui.solved) { dot.classList.add('is-done'); dot.textContent = '✓'; }
    bindTalk();
    if (focus) host.querySelector(focus)?.focus({preventScroll: true});
  }
  function bindTalk() {
    host.querySelectorAll('[data-option]').forEach((button) => button.onclick = () => {
      const i = Number(button.dataset.option);
      if (i === step.answer) ui.solved = true;
      else { ui.wrong.push(i); if (ui.wrong.length >= 2) { ui.solved = true; ui.revealed = true; } }
      if (ui.solved) finish();
      repaintTalk(ui.solved ? '.py-verdict' : '.py-miss');
      if (ui.solved) refresh();
    });
    const solution = host.querySelector('[data-solution]'); if (solution) solution.onclick = () => { ui.solution = true; repaintTalk('.py-solution'); };
    const use = host.querySelector('[data-use-solution]'); if (use) use.onclick = () => { lab.source = step.solution; lab.mode = 'idle'; lab.verdict = null; remember(); refresh('[data-check]'); };
  }
  function bind() {
    if (lesson) {
      host.querySelectorAll('.py-steps [data-go], .py-nav [data-go], .py-summary [data-go]').forEach((button) => button.onclick = () => go(Number(button.dataset.go)));
      if (step) { bindLab(); bindTalk(); }
    }
    const dialog = host.querySelector('#python-reset-dialog');
    host.querySelector('[data-reset-python]')?.addEventListener('click', () => dialog.showModal());
    host.querySelector('#cancel-python-reset').onclick = () => dialog.close();
    host.querySelector('#confirm-python-reset').onclick = () => { dialog.close(); Object.assign(state, freshPython()); onSave(); paint('#main'); scrollTo(0, 0); };
  }

  if (lesson) {
    state.started = true; state.last = lesson.id;
    // Come back to where the learner stopped; a finished lesson opens at its first step again.
    const saved = state.at[lesson.id], firstOpen = steps.findIndex((s, i) => !state.done[lesson.id].includes(i));
    open(Number.isInteger(saved) && !(saved === steps.length && lessonDone(state, lesson)) ? saved : Math.max(0, firstOpen));
    addEventListener('pagehide', keep);
  }
  paint();
  return {
    dispose() { disposed = true; removeEventListener('pagehide', keep); if (lab) keep(); },
    // The interface language changed: sentences built here are written again in the new language.
    repaint() { if (!disposed) paint(); },
    setReduced() {}
  };
}
