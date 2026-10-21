import test from 'node:test';
import assert from 'node:assert/strict';
import {splitTeachingTokens, simulateApiRequest, temperatureCompletion, ragAnswer, companyFactSheet, sandboxMarkup} from '../micro-sandboxes.js';

test('Teaching splitter preserves arbitrary text and keeps whole emoji graphemes intact', () => {
  for (const text of ['', '  ', 'Hello, world!\n', 'unbelievable', '中文测验', 'café cafe\u0301', '👩🏽‍💻 ❤️ 👨‍👩‍👧‍👦', '<script>alert("x")</script>', 'tabs\t1234567']) {
    const result = splitTeachingTokens(text);
    assert.equal(result.tokens.join(''), text, `Splitter lost content: ${text}`);
    assert(result.tokens.every(token => token.length > 0));
  }
  assert.deepEqual(splitTeachingTokens('').tokens, []);
  assert.deepEqual(splitTeachingTokens('unbelievable').tokens, ['unbe', 'liev', 'able']);
  assert.deepEqual(splitTeachingTokens('Hello world.').tokens, ['Hell', 'o', ' worl', 'd', '.']);
  assert.equal(splitTeachingTokens('👩🏽‍💻').characterCount, 1);
  assert.equal(splitTeachingTokens('👩🏽‍💻').tokens.length, 1);
  assert.equal(splitTeachingTokens('cafe\u0301').characterCount, 4);
});

test('Mock API protects both presets with a key and reports consistent usage after success', () => {
  const summary = simulateApiRequest('summary', true), actions = simulateApiRequest('actions', true);
  assert.notEqual(summary.response.output_text, actions.response.output_text);
  assert.equal(actions.response.output_text.split('\n').length, 3);
  for (const preset of ['summary', 'actions']) {
    const accepted = simulateApiRequest(preset, true), denied = simulateApiRequest(preset, false);
    assert.equal(accepted.status, 200); assert.equal(denied.status, 401);
    assert(accepted.request.headers.Authorization.includes('not-a-real-secret'));
    assert.equal(denied.request.headers.Authorization, undefined);
    assert.equal(denied.response.output_text, undefined); assert.equal(denied.response.usage, undefined);
    assert.equal(denied.response.error.code, 'missing_api_key');
    assert.equal(accepted.response.usage.total_tokens, accepted.response.usage.input_tokens + accepted.response.usage.output_tokens);
    assert.equal(accepted.response.usage.input_tokens, splitTeachingTokens(accepted.request.body.input).tokens.length);
    assert.equal(accepted.response.usage.output_tokens, splitTeachingTokens(accepted.response.output_text).tokens.length);
    assert.deepEqual(accepted, simulateApiRequest(preset, true), 'Prepared examples must be repeatable');
  }
  assert.deepEqual(simulateApiRequest('missing', true), summary);
  assert.deepEqual(simulateApiRequest('toString', true), summary);
});

test('Temperature examples stay deterministic, cover endpoints, and clamp invalid values', () => {
  assert.equal(temperatureCompletion(0).text, 'Community Garden News');
  assert.match(temperatureCompletion(1).text, /Lettuce/);
  assert.equal(temperatureCompletion(-3).temperature, 0);
  assert.equal(temperatureCompletion(8).temperature, 1);
  assert.equal(temperatureCompletion('nope').temperature, 0);
  const examples = new Set();
  for (let i = 0; i <= 10; i++) {
    const value = i / 10, example = temperatureCompletion(value);
    assert.deepEqual(example, temperatureCompletion(value)); examples.add(example.text);
  }
  assert.equal(examples.size, 4);
});

test('RAG answer uses exact retrievable evidence and labels unsupported output as false', () => {
  const grounded = ragAnswer(true), fabricated = ragAnswer(false);
  assert.equal(grounded.evidence, companyFactSheet[0]);
  assert.equal(grounded.answer, grounded.evidence);
  assert.equal(grounded.grounded, true);
  assert.equal(fabricated.grounded, false); assert.equal(fabricated.evidence, null);
  assert.match(fabricated.label, /false/);
  assert(!companyFactSheet.some(fact => fact.includes('$100')));
});

test('Sandbox markup exposes labeled local controls and does not invent unsupported activities', () => {
  assert.equal(sandboxMarkup('llm'), '');
  for (const id of ['api', 'api-keys', 'tokens', 'temperature', 'rag', 'hallucinations']) {
    const html = sandboxMarkup(id);
    assert(html.includes(`data-micro-sandbox="${id}"`));
    assert(html.includes('No account, no paid AI calls, and nothing is sent.'));
    assert(!html.includes('<script'));
  }
  assert.match(sandboxMarkup('tokens'), /Approximate teaching splitter/);
  assert.match(sandboxMarkup('temperature'), /does not guarantee a true or identical answer/);
  assert.match(sandboxMarkup('rag'), /retrieval reduces risk but cannot guarantee truth/);
});
