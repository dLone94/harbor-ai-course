import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from '../course.js';
import {conceptKinds, learningPaths, comparisonCards} from '../learning.js';
import {explanations} from '../explanations.js';
import {explainLevels} from '../eli5.js';
import {levels, worlds} from '../bughunt-data.js';
import {simpleTerms} from '../simple-terms.js';
import {lessons as pythonLessons, KIND_LABEL} from '../python/lessons.js';
import {MESSAGES} from '../python/runner.js';
import {SAY} from '../python/narrate.js';
import {PIECES} from '../python/explain.js';
import {MATH} from '../python/math-help.js';
import {termScenes, expandStep} from '../term-scenes.js';
import {strings, patterns} from '../locales/bg.js';
import {freshState, loadState} from '../state.js';

const cyrillic = /[А-Яа-яЁё]/;
// The same lookup the interface uses, without the DOM: exact entry, then a pattern.
const t = (text) => {
  if (text in strings) return strings[text];
  for (const [pattern, replace] of patterns) {
    const match = pattern.exec(text);
    if (match) return replace(match, t);
  }
  return text;
};
const assertBulgarian = (text, label) => {
  const translated = strings[text];
  assert(translated, `${label}: missing Bulgarian for ${JSON.stringify(text.slice(0, 60))}`);
  assert(cyrillic.test(translated), `${label}: translation has no Cyrillic`);
};

test('Every lesson, quiz and explanation level has a Bulgarian translation', () => {
  for (const lesson of lessons) {
    const fields = [lesson.title, lesson.learning.hook, lesson.learning.whyItMatters, lesson.definition, lesson.misconception,
      ...lesson.steps, ...lesson.terms.flatMap((term) => [term.meaning]), conceptKinds[lesson.id].label, conceptKinds[lesson.id].description];
    for (const question of [...lesson.questions, lesson.exam]) fields.push(question.prompt, ...question.options, question.explanation);
    for (const level of explainLevels) fields.push(explanations[lesson.id][level.id]);
    // Single-word names such as "API", "Git" or "npm" stay as written.
    fields.filter((text) => text && /\s/.test(text)).forEach((text) => assertBulgarian(text, lesson.id));
  }
  explainLevels.forEach((level) => { assertBulgarian(level.label, 'level'); assertBulgarian(level.kicker, 'level'); });
  learningPaths.forEach((path) => assertBulgarian(path.title, path.id));
  comparisonCards.forEach((card) => { assertBulgarian(card.takeaway, card.id); card.items.forEach((item) => assertBulgarian(item.description, card.id)); });
});

test('Every Bug Hunt level, report and reply has a Bulgarian translation', () => {
  for (const level of levels) {
    const fields = [level.title, level.complaint.who, level.complaint.text, level.hint, level.found, level.fix, level.lesson,
      ...level.reports.flatMap((report) => [report.text, report.reply]), ...Object.values(level.partial || {})].filter(Boolean);
    for (const text of fields) assertBulgarian(text, `level ${level.id}`);
  }
  worlds.forEach((world) => { assertBulgarian(world.title, world.id); assertBulgarian(world.blurb, world.id); });
  assert.match(t('Level 4 of 12 · Cake shop'), /^Ниво 4 от 12 · [А-Яа-я]/);
  assert.match(t('Try it in Bug Hunt level 3: Wrong target →'), /^Опитай в „Лов на бъгове“, ниво 3: .*[А-Яа-я].* →$/);
  assert.equal(t('2 of 3 stars'), '2 от 3 звезди');
  assert.equal(t('SWEET10 applied: 20% off.'), 'SWEET10 е приложен: 20% отстъпка.');
  assert.match(t('Next level: Below zero →'), /^Следващо ниво: [А-Яа-я].* →$/);
  for (const sample of ['World 2', 'World 1: Task app', '/ par 3', 'That’s more than 2 moves.', 'Find it within 2 moves to keep every star.', '3 / 12 levels', '5 / 36 STARS · SAVED HERE', 'Go to level 2: Two for one →', 'Delete Buy milk', 'Delete (no name)', 'One less Cookie', 'Remove Brownie', 'Add Lemon cake'])
    assert(cyrillic.test(t(sample)), sample);
});

const productNames = new Set(['JavaScript', 'Node.js', 'React', 'Next.js', 'TypeScript', 'Python', 'FastAPI', 'API', 'SDK', 'MCP', 'GitHub', 'Canvas', 'WebGL', 'GPU']);
test('Every picture caption and picture label has a Bulgarian translation', () => {
  for (const [id, term] of Object.entries(simpleTerms)) {
    for (const caption of term.steps) assertBulgarian(caption, `caption ${id}`);
    // Code, tokens and numbers in a picture are shown as written; so are the names of products.
    for (const step of termScenes[id]) for (const label of expandStep(step).labels)
      if (!label.code && !productNames.has(label.text)) assertBulgarian(label.text, `picture ${id}`);
  }
});

test('The Python course has Bulgarian for every lesson text, hint, sentence about a line and error message', () => {
  // Code marked with `backticks` must be the same code in both languages.
  const bits = (text) => text.split('`').filter((part, i) => i % 2).sort();
  const pieces = (text) => (text.match(/\{\w+\}/g) || []).sort();
  const check = (text, where) => { assertBulgarian(text, where); assert.deepEqual(bits(t(text)), bits(text), `${where}: the code inside \`…\` changed in “${text.slice(0, 50)}”`); };
  const sample = (text) => /^`[^`]+`$/.test(text);
  for (const lesson of pythonLessons) {
    for (const text of [lesson.title, lesson.goal, ...lesson.recap]) check(text, `python ${lesson.id}`);
    lesson.steps.forEach((step, i) => {
      const where = `python ${lesson.id} step ${i + 1}`;
      for (const text of [step.title, ...(step.text || []), ...(step.task || []), ...(step.hints || []), step.why, step.after, step.tryIt, ...(step.math?.steps || [])].filter((item) => item !== undefined && !sample(item))) check(text, where);
      // Comment lines are shown in the learner's language (python/view.js localCode).
      for (const code of [step.code, step.starter].filter(Boolean)) for (const line of code.split('\n')) { const comment = /^\s*# (.+)$/.exec(line); if (comment) assertBulgarian(comment[1], `${where} comment`); }
    });
  }
  for (const label of Object.values(KIND_LABEL)) assertBulgarian(label, 'python step kind');
  // Math help: every line with words in it is translated; a line that is only a sum is the same in both languages.
  for (const [id, idea] of Object.entries(MATH)) for (const text of [idea.title, ...idea.text, ...idea.example]) if (/[A-Za-z]{2}/.test(text.replace(/`[^`]*`/g, ''))) check(text, `python math idea ${id}`);
  for (const [id, text] of Object.entries(SAY)) { assertBulgarian(text, `python sentence ${id}`); assert.deepEqual(pieces(t(text)), pieces(text), `python sentence ${id}: the {pieces} changed`); }
  for (const [id, text] of Object.entries(PIECES)) { assertBulgarian(text, `python piece ${id}`); assert.deepEqual(pieces(t(text)), pieces(text), `python piece ${id}: the {pieces} changed`); }
  for (const [id, text] of Object.entries(MESSAGES)) {
    const filled = text.replace(/\{(\w+)\}/g, (whole, name) => ({expected: '2', got: '3', length: '3', index: '5', count: '2'}[name] || 'walk'));
    assert(cyrillic.test(t(filled)), `no Bulgarian for message ${id}: ${text}`);
    assert(t(filled).includes('walk') === filled.includes('walk'), `message ${id}: the learner’s own word must be kept`);
  }
  assert.equal(t('I don’t know the name “prnt”. Did you mean “print”?'), 'Не познавам името „prnt“. Може би имаше предвид „print“?');
  assert.equal(t('Python stopped on line 3'), 'Python спря на ред 3');
  assert.equal(t('Lesson 2 of 12'), 'Урок 2 от 12');
  assert.equal(t('Step 3: Write two lines yourself (done)'), `Стъпка 3: ${t('Write two lines yourself')} (готово)`);
  assert.equal(t('Continue with lesson 4'), 'Продължи с урок 4');
  assert.equal(t('Line 3, piece by piece'), 'Ред 3, част по част');
});

test('Assembled labels translate their numbers and titles', () => {
  assert.equal(t('Lesson 04 / 23'), 'Урок 04 / 23');
  assert.equal(t('Step 2 of 3'), 'Стъпка 2 от 3');
  assert.equal(t('STEP 2 OF 3'), 'СТЪПКА 2 ОТ 3');
  assert.equal(t('1 concept matches'), '1 понятие съвпада');
  assert.equal(t('1 question left to answer'), 'Остава 1 въпрос');
  assert.equal(t('0.4, A little variety'), '0.4, Малко разнообразие');
  assert.equal(t('12 concepts match'), '12 понятия съвпадат');
  assert.equal(t('Tokens · Harbor'), `${strings.Tokens} · Harbor`);
  assert.match(t('What are tokens?'), /^Какво представляват токени/);
  for (const sample of ['Mission 2 of 5', '3 notes', '1 commits', 'Question 4 / 23', '7 / 23 correct', 'Notes added: 2'])
    assert(cyrillic.test(t(sample)), sample);
});

test('The saved language is validated and empty by default, so the browser language decides', () => {
  assert.equal(freshState().language, '');
  const storage = (language) => ({getItem: () => JSON.stringify({...freshState(), language})});
  assert.equal(loadState(storage('bg')).language, 'bg');
  assert.equal(loadState(storage('en')).language, 'en');
  assert.equal(loadState(storage('fr')).language, '');
});

test('English text uses American spelling', () => {
  const british = /\b(behaviour|organis(e|ed|er|ing|ation)|colour|licence|favour|centre|practis(e|ed|ing)|catalogue|neighbour|summaris|recognis|labelled|labelling|trainers?\b|gran\b|mum\b|noticeboard|shopfront|full stop|tick(s|ed|ing)?\b|whilst|maths\b|learnt)\w*/i;
  const text = lessons.flatMap((lesson) => [lesson.title, lesson.definition, lesson.learning.hook, lesson.learning.whyItMatters, lesson.misconception,
    ...lesson.questions.flatMap((q) => [q.prompt, ...q.options, q.explanation])]).concat(Object.values(explanations).flatMap(Object.values));
  const found = text.filter((value) => british.test(value));
  assert.deepEqual(found, [], 'British spellings found');
});
