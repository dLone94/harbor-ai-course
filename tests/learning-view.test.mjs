import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from '../course.js';
import {pipelineStages, pipelineMarkup, frameworkMarkup, connectionsMarkup} from '../learning-view.js';

test('The four-stage map covers every concept exactly once and reflects completion', () => {
  assert.equal(pipelineStages.length, 4);
  const ids = pipelineStages.flatMap(stage => [...stage.core, ...stage.supporting]);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(ids.slice().sort(), lessons.map(lesson => lesson.id).sort());
  const markup = pipelineMarkup(lessons, ['api', 'tokens', 'removed']);
  assert.equal((markup.match(/class="pipeline-stage"/g) || []).length, 4);
  assert.equal((markup.match(/data-completed="true"/g) || []).length, 2);
  assert.match(markup, /href="#lesson\/api" data-completed="true"/);
  assert.match(markup, /href="#lesson\/json" data-completed="false"/);
});

test('Every framework and prerequisite renders readable, escaped content and valid links', () => {
  for (const lesson of lessons) {
    const markup = frameworkMarkup(lesson);
    assert(markup.includes('02 / Why it matters'), lesson.id);
    assert(markup.includes('03 / See the difference'), lesson.id);
    assert(markup.includes('class="comparison-input"') && markup.includes('class="comparison-output"'));
    const connections = connectionsMarkup(lesson, lessons);
    for (const id of [...lesson.learning.comesAfter, ...lesson.learning.unlocks]) {
      assert(connections.includes(`href="#lesson/${id}"`), `${lesson.id} → ${id}`);
    }
    assert(!connections.includes('undefined'));
  }
  const malicious = {...lessons[0], learning:{...lessons[0].learning, whyItMatters:'<script>bad()</script>', comparison:{beforeLabel:'<img>', before:'<svg onload="bad()">', afterLabel:'Output', after:'safe', caption:'A & B'}}};
  const markup = frameworkMarkup(malicious);
  assert(!markup.includes('<script>'));
  assert(!markup.includes('<svg'));
  assert(markup.includes('&lt;script&gt;'));
  assert(markup.includes('A &amp; B'));
});
