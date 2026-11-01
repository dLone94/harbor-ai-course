import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from '../course.js';
import {conceptKinds, learningPaths, comparisonCards} from '../learning.js';
import {explanations} from '../explanations.js';
import {explainLevels} from '../eli5.js';
import {missions} from '../project-data.js';
import {studioSteps, studioCopy} from '../studio-data.js';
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
  missions.forEach((mission) => [mission.title, mission.goal, mission.summary, mission.outcome].forEach((text) => assertBulgarian(text, mission.id)));
});

test('Every build studio message, request and check has a Bulgarian translation', () => {
  for (const [id, step] of Object.entries(studioSteps)) {
    const fields = [step.intro, step.claim, step.tip, ...step.requests.flatMap((request) => [request.text, request.reply, request.coach]),
      ...step.checks.map((check) => check.label), ...step.work.filter((line) => !/^git /.test(line))].filter(Boolean);
    for (const text of fields) assertBulgarian(text, `studio ${id}`);
  }
  for (const text of [studioCopy.vagueTip, ...Object.values(studioCopy.waitingFor)]) assertBulgarian(text, 'studio copy');
  assert.equal(t('You’ve completed 2 of 5.'), 'Завършил си 2 от 5.');
  assert.match(t('Go to Turn an idea into a clear request →'), /^Към „[А-Яа-я].*“ →$/);
  assert.equal(t('Delete Untitled task'), 'Изтрий „Задача без име“');
});

test('Assembled labels translate their numbers and titles', () => {
  assert.equal(t('Lesson 04 / 23'), 'Урок 04 / 23');
  assert.equal(t('Step 2 of 3'), 'Стъпка 2 от 3');
  assert.equal(t('STEP 2 OF 3'), 'СТЪПКА 2 ОТ 3');
  assert.equal(t('1 concepts match'), '1 понятие съвпада');
  assert.equal(t('12 concepts match'), '12 понятия съвпадат');
  assert.equal(t('Tokens · Harbor'), `${strings.Tokens} · Harbor`);
  assert.match(t('What are tokens?'), /^Какво представляват токени/);
  assert.match(t('Try it in mission 3: Keep a task after reopening →'), /^Опитай в мисия 3: .*[А-Яа-я].* →$/);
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
  const british = /\b(behaviour|organis(e|ed|er|ing|ation)|colour|licence|favour|centre|practis(e|ed|ing)|catalogue|neighbour|summaris|recognis)\w*/i;
  const text = lessons.flatMap((lesson) => [lesson.title, lesson.definition, lesson.learning.hook, lesson.learning.whyItMatters, lesson.misconception,
    ...lesson.questions.flatMap((q) => [q.prompt, ...q.options, q.explanation])]).concat(Object.values(explanations).flatMap(Object.values));
  const found = text.filter((value) => british.test(value));
  assert.deepEqual(found, [], 'British spellings found');
});
