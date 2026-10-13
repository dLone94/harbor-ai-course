import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from '../course.js';
import {missions,projectReview,missionForLesson} from '../project-data.js';

const missionIds=['idea','screen','save','debug','publish'];

test('The guided project has five complete missions with links to existing concepts',()=>{
 assert.deepEqual(missions.map(mission=>mission.id),missionIds);
 const lessonIds=new Set(lessons.map(lesson=>lesson.id));
 for(const mission of missions){
  for(const field of ['title','goal','summary','prompt','outcome']){
   assert.equal(typeof mission[field],'string',`${mission.id} needs ${field}`);
   assert(mission[field].trim().length>15,`${mission.id} has an incomplete ${field}`);
  }
  assert(mission.prompt.split(/\s+/).length<=100,`${mission.id} prompt should stay approachable`);
  assert(mission.terms.length>0&&mission.terms.length<=4,`${mission.id} should introduce a focused set of concepts`);
  assert.equal(new Set(mission.terms).size,mission.terms.length);
  assert(mission.terms.every(id=>lessonIds.has(id)),`${mission.id} contains a broken lesson link`);
  assert.equal(mission.steps.length,3);
  assert.equal(new Set(mission.steps.map(step=>step.title)).size,3);
  for(const step of mission.steps){assert(step.title.length>5);assert(step.text.length>45);}
 }
});

test('Mission checks and the five-mission review provide valid choices with specific feedback',()=>{
 assert.equal(projectReview.length,5);
 assert.deepEqual(projectReview.map(question=>question.missionId),missionIds);
 const groups=[missions.map(mission=>mission.question),projectReview];
 for(const group of groups){
  const positions=[0,0,0];
  for(const question of group){
   assert(question.prompt.length>30);
   assert.equal(question.options.length,3);
   assert.equal(new Set(question.options).size,3);
   assert(question.options.every(option=>option.length>20&&option.split(/\s+/).length<=24));
   assert(Number.isInteger(question.answer)&&question.answer>=0&&question.answer<3);
   assert.equal(question.optionFeedback.length,3);
   assert.equal(new Set(question.optionFeedback).size,3);
   assert(question.optionFeedback.every(feedback=>feedback.length>45));
   positions[question.answer]++;
  }
  assert(Math.max(...positions)-Math.min(...positions)<=1,'Correct answers should be distributed across positions');
 }
 assert.equal(new Set(groups.flat().map(question=>question.prompt)).size,10,'The final review should use new questions');
});

test('A lesson can link to its first relevant mission without claiming unrelated coverage',()=>{
 assert.equal(missionForLesson('llm')?.id,'idea');
 assert.equal(missionForLesson('frontend')?.id,'screen');
 assert.equal(missionForLesson('database')?.id,'save');
 assert.equal(missionForLesson('agents')?.id,'debug');
 assert.equal(missionForLesson('github')?.id,'publish');
 // JavaScript appears in Screen and Debug; learners enter at the first use.
 assert.equal(missionForLesson('javascript')?.id,'screen');
 assert.equal(missionForLesson('pytorch'),undefined);
 assert.equal(missionForLesson('unknown'),undefined);
 assert.equal(missionForLesson(undefined),undefined);
});
