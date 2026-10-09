import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons,chapters} from '../course.js';
import {diagramFrame} from '../diagrams.js';
import {freshState,loadState,saveState,score} from '../state.js';
test('Every requested concept has substantive teaching, two practice questions and an exam scenario',()=>{
 const ids=['javascript','nodejs','threejs','react','nextjs','typescript','python','fastapi','pytorch','ollama','llm','api','sdk','tokens','context','inference','rag','embeddings','vector-db','mcp','agents','finetuning','git','github','npm'];
 assert.equal(lessons.length,26); // 25 requested terms plus a practical Vercel deployment lesson
 assert.equal(new Set(lessons.map(l=>l.id)).size,26);
 for(const id of ids)assert(lessons.some(l=>l.id===id));
 for(const l of lessons){assert(l.definition.length>140);assert.equal(l.steps.length,3);assert.equal(l.labels.length,3);assert.equal(l.questions.length,2);assert(chapters[l.chapter]);for(const q of [...l.questions,l.exam]){assert.equal(q.options.length,3);assert(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<3);assert(q.explanation.length>35)}}
});
test('All diagrams generate real changing SVG geometry or visual data',()=>{
 for(const l of lessons){const a=diagramFrame(l,.1),b=diagramFrame(l,.5);assert(a.includes('<svg'));assert.notEqual(a,b,`${l.title} must have changing content`);assert(a.includes('role="img"'))}
});
test('Scoring distinguishes correct, incorrect and unanswered responses',()=>{
 const qs=lessons.map(l=>l.exam);assert.equal(score(qs,{}),0);assert.equal(score(qs,Object.fromEntries(qs.map((q,i)=>[i,q.answer]))),26);assert.equal(score(qs,Object.fromEntries(qs.map((q,i)=>[i,(q.answer+1)%3]))),0);
});
test('Saved lessons, exam answers and motion preferences survive reload',()=>{
 let value=null;const storage={getItem:()=>value,setItem:(k,v)=>{value=v}};let s=freshState();s.completed=['javascript'];s.answers.javascript={0:{choice:0,checked:true}};s.exam.answers[0]=2;s.reduced=true;assert(saveState(storage,s));assert.deepEqual(loadState(storage),s);
});
test('Corrupt or unavailable storage never prevents learning',()=>{
 assert.deepEqual(loadState({getItem:()=>'{bad'}),freshState());assert.deepEqual(loadState({getItem:()=>{throw Error()}}),freshState());assert.equal(saveState({setItem:()=>{throw Error()}},freshState()),false);
});
