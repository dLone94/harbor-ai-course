import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from '../course.js';
import {simpleTerms} from '../simple-terms.js';
import {scenes,drawScene} from '../scenes/index.js';

const wordCount=text=>text.trim().split(/\s+/).length;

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

test('Every term has an everyday picture with three captions',()=>{
 assert.deepEqual(Object.keys(scenes).sort(),lessons.map(lesson=>lesson.id).sort());
 for(const [id,term] of Object.entries(simpleTerms)){
  assert.equal(term.steps.length,3,`${id} must caption each of the three stages`);
  assert.equal(new Set(term.steps).size,3,`${id} must describe three different stages`);
  assert(term.steps.every(step=>typeof step==='string'&&wordCount(step)>=3&&wordCount(step)<=16),`${id} captions must stay readable`);
  const stills=[0,1,2].map(stage=>drawScene(id,stage,1));
  assert.equal(new Set(stills).size,3,`${id} must show something different at the end of each stage`);
  for(const stage of [0,1,2])for(const progress of [0,.37,.74,1]){
   const markup=drawScene(id,stage,progress,{lang:'en'});
   assert.equal(markup,drawScene(id,stage,progress,{lang:'en'}),`${id} must draw the same picture for the same moment`);
   // A scene may open on an empty frame, but must have drawn something by a third of the way in.
   if(progress>0)assert(markup.length>300,`${id} stage ${stage+1} draws too little`);
   // The site forbids inline styles; broken numbers would silently hide shapes.
   assert.doesNotMatch(markup,/style=|<style|<foreignObject|<image|NaN|undefined|Infinity/,`${id} stage ${stage+1} at ${progress}`);
   const labels=[...markup.matchAll(/<text[^>]*font-size="([\d.]+)"[^>]*>([^<]*)</g)];
   assert(labels.every(([,size])=>Number(size)>=11),`${id} has text too small to read`);
   const words=labels.filter(([tag])=>!tag.includes('data-no-translate')).map(([,,value])=>value);
   assert(new Set(words).size<=4,`${id} uses too many words in its picture: ${[...new Set(words)].join(', ')}`);
   assert(words.every(value=>wordCount(value)<=3),`${id} labels must be short`);
  }
 }
});
