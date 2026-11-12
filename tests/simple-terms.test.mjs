import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from '../course.js';
import {simpleTerms} from '../simple-terms.js';
import {termScenes,expandStep,STAGE_W,STAGE_H} from '../term-scenes.js';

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

test('Every term has a picture of its own mechanism in three captioned steps',()=>{
 assert.deepEqual(Object.keys(termScenes).sort(),lessons.map(lesson=>lesson.id).sort());
 for(const [id,term] of Object.entries(simpleTerms)){
  assert.equal(term.steps.length,3,`${id} must caption each of the three stages`);
  assert.equal(new Set(term.steps).size,3,`${id} must describe three different stages`);
  assert(term.steps.every(step=>typeof step==='string'&&wordCount(step)>=3&&wordCount(step)<=16),`${id} captions must stay readable`);
  const steps=termScenes[id];
  assert.equal(steps.length,3,`${id} needs one picture per caption`);
  assert.equal(new Set(steps.map(step=>JSON.stringify(step))).size,3,`${id} must show something different in each step`);
  steps.forEach((step,k)=>{
   const {emitters,labels}=expandStep(step);
   assert(emitters.length>=1,`${id} step ${k+1} draws nothing`);
   // Broken numbers would silently send particles nowhere.
   for(const emitter of emitters)for(const [key,value] of Object.entries(emitter))if(typeof value==='number')assert(Number.isFinite(value),`${id} step ${k+1}: ${emitter.kind}.${key}`);
   assert(emitters.every(emitter=>emitter.weight>0),`${id} step ${k+1} has a mark with no particles`);
   for(const label of labels){
    assert(label.x>=0&&label.x<=STAGE_W&&label.y>=0&&label.y<=STAGE_H,`${id} step ${k+1}: "${label.text}" sits outside the board`);
    if(!label.code)assert(wordCount(label.text)<=7,`${id} step ${k+1}: "${label.text}" is too long for a picture label`);
   }
  });
 }
});
