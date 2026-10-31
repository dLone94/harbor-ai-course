import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from '../course.js';
import {eli5, explainLevels, defaultExplainLevel} from '../eli5.js';
import {simpleTermMarkup, explanationFor} from '../simple-term-view.js';
import {freshState, loadState} from '../state.js';

const words = text => text.trim().split(/\s+/).length;

test('Every lesson has a short “Like I’m 5” explanation in short sentences', () => {
  assert.deepEqual(Object.keys(eli5).sort(), lessons.map(lesson => lesson.id).sort());
  for (const [id, text] of Object.entries(eli5)) {
    assert(words(text) <= 50, `${id} is too long for a five-year-old level`);
    const sentences = text.split(/(?<=[.!?”])\s+(?=[A-Z“])/);
    assert(sentences.every(sentence => words(sentence) <= 24), `${id} has a sentence that is too long`);
    assert(words(text) / sentences.length <= 16, `${id} sentences should be short on average`);
  }
});

// "Explain unfamiliar terms in plain language": one short sentence that says what the term is.
test('Plain-words explanations are one short sentence that names the term', () => {
  for (const lesson of lessons) {
    const text = explanationFor(lesson.id, 'plain');
    assert(words(text) <= 22, `${lesson.id} plain text has ${words(text)} words`);
    assert.equal(text.split(/(?<=[.!?])\s+(?=[A-Z“])/).length, 1, `${lesson.id} plain text should be one sentence`);
    assert.doesNotMatch(text, /\b(like a|just as|imagine|think of)\b/i, `${lesson.id} plain text should explain, not compare`);
    assert(words(text) < words(explanationFor(lesson.id, 'simple')), `${lesson.id} plain should be shorter than simple`);
  }
  assert.equal(explanationFor('api', 'plain'), 'An API is a way for programs to ask each other for things.');
});

test('Simple and detailed explanations stay within their reading lengths', () => {
  for (const lesson of lessons) {
    const simple = words(explanationFor(lesson.id, 'simple')), detail = words(explanationFor(lesson.id, 'detail'));
    assert(simple >= 25 && simple <= 70, `${lesson.id} simple text has ${simple} words`);
    assert(detail >= 50 && detail <= 120, `${lesson.id} detailed text has ${detail} words`);
    assert(detail > simple, `${lesson.id} detail should say more than simple`);
  }
});

test('The three explanation levels give different text and only the easiest hides comparisons', () => {
  assert.deepEqual(explainLevels.map(level => level.id), ['five', 'plain', 'simple', 'detail']);
  for (const lesson of lessons) {
    const texts = explainLevels.map(level => explanationFor(lesson.id, level.id));
    assert(texts.every(Boolean), lesson.id);
    assert.equal(new Set(texts).size, explainLevels.length, `${lesson.id} levels should differ`);
  }
  const easiest = simpleTermMarkup('api', {level: 'five'});
  assert.match(easiest, /How simple\?/);
  assert.match(easiest, /value="five" checked/);
  assert.match(easiest, /class="simple-term-comparisons" hidden/);
  assert.match(easiest, /class="simple-term-example" hidden/);
  assert(easiest.includes(eli5.api.replace(/’/g, '’')));
  assert.doesNotMatch(simpleTermMarkup('api', {level: 'detail'}), /simple-term-comparisons" hidden/);
  assert.doesNotMatch(simpleTermMarkup('api'), /How simple\?/, 'cards without a saved choice keep their simple wording');
});

test('The chosen level is saved, and unknown values fall back to the easiest level', () => {
  assert.equal(freshState().explainLevel, defaultExplainLevel);
  const storage = value => ({getItem: () => JSON.stringify({...freshState(), explainLevel: value})});
  assert.equal(loadState(storage('detail')).explainLevel, 'detail');
  assert.equal(loadState(storage('simple')).explainLevel, 'simple');
  assert.equal(loadState(storage('<script>')).explainLevel, defaultExplainLevel);
  assert.equal(loadState(storage(undefined)).explainLevel, defaultExplainLevel);
});
