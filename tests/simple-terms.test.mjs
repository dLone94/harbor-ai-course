import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from '../course.js';
import {simpleTerms} from '../simple-terms.js';

const wordCount=text=>text.trim().split(/\s+/).length;
const families=new Set(['request','code','screen','text','context','retrieve','cluster','weights','history','host','tool']);

test('Every course concept has a readable analogy and concrete example for the companion window',()=>{
 assert.deepEqual(Object.keys(simpleTerms).sort(),lessons.map(lesson=>lesson.id).sort());
 const meanings=new Set(),examples=new Set();
 for(const [id,term] of Object.entries(simpleTerms)){
  assert.equal(typeof term.meaning,'string',`${id} needs a meaning`);
  assert.equal(typeof term.example,'string',`${id} needs an example`);
  assert(wordCount(term.meaning)>=25&&wordCount(term.meaning)<=75,`${id} analogy needs a familiar comparison and a clear link to the term within75words`);
  assert(wordCount(term.example)>=8&&wordCount(term.example)<=30,`${id} example must stay within30words`);
  meanings.add(term.meaning);examples.add(term.example);
 }
 assert.equal(meanings.size,lessons.length,'Each concept needs its own explanation');
 assert.equal(examples.size,lessons.length,'Each concept needs its own example');
});

test('Every term distinguishes related concepts and links to existing lessons',()=>{
 const ids=new Set(lessons.map(lesson=>lesson.id));
 for(const [id,term] of Object.entries(simpleTerms)){
  assert(Array.isArray(term.comparisons)&&term.comparisons.length>=1&&term.comparisons.length<=3,`${id} needs one to three useful comparisons`);
  assert.equal(new Set(term.comparisons.map(item=>item.id)).size,term.comparisons.length,`${id} repeats a comparison`);
  for(const item of term.comparisons){
   assert(ids.has(item.id)&&item.id!==id,`${id} must compare with another existing lesson`);
   assert(typeof item.difference==='string'&&wordCount(item.difference)>=10&&wordCount(item.difference)<=50,`${id}/${item.id} needs a concise explanation of the difference`);
  }
 }
 assert(simpleTerms.api.comparisons.some(item=>item.id==='mcp'),'API must explain its relationship to MCP');
 assert(simpleTerms.mcp.comparisons.some(item=>item.id==='api'),'MCP must explain its relationship to API');
});

test('Every companion explanation matches the supported motion and caption contract',()=>{
 for(const [id,term] of Object.entries(simpleTerms)){
  assert(families.has(term.kind),`${id} uses an unsupported animation family`);
  assert(term.labels.length>=2&&term.labels.length<=3,`${id} needs two or three visible labels`);
  assert.equal(new Set(term.labels).size,term.labels.length,`${id} repeats a label`);
  assert(term.labels.every(label=>typeof label==='string'&&label.trim().length>0&&label.length<=12),`${id} labels must fit the small window`);
  assert.equal(term.steps.length,3,`${id} must caption each of the three animation stages`);
  assert.equal(new Set(term.steps).size,3,`${id} must describe three different stages`);
  assert(term.steps.every(step=>typeof step==='string'&&wordCount(step)>=3&&wordCount(step)<=16),`${id} captions must stay readable`);
 }
});
