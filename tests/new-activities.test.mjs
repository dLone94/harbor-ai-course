import test from 'node:test';
import assert from 'node:assert/strict';
import {checkStructuredTask} from '../activities.js';

test('Structured task validation distinguishes JSON notation from field types',()=>{
  assert.equal(checkStructuredTask('{"title":"Send draft","done":false}').ok,true);
  assert.equal(checkStructuredTask('{"title":"Send draft","done":true}').ok,true);
  assert.match(checkStructuredTask('Send the draft.').reason,/Invalid JSON/);
  for(const value of [null,[],{},true,3,{title:2,done:false},{title:' ',done:false},{title:'Send draft',done:'false'},{title:'Send draft'}]) {
    const result=checkStructuredTask(JSON.stringify(value));
    assert.equal(result.ok,false,JSON.stringify(value));
    assert.match(result.reason,/Wrong shape/);
  }
});

test('A valid structured shape does not claim factual correctness',()=>{
  const result=checkStructuredTask('{"title":"The moon is made of cheese","done":false}');
  assert.equal(result.ok,true);
  assert.equal(result.reason,'Shape passes: title is text and done is a true/false value.');
});
