import {lessons} from './course.js';
import {learningPaths} from './learning.js';
export const KEY='harbor-course-v1';
export const QUIZ_REVISION=4;
const lessonIds=new Set(lessons.map(lesson=>lesson.id));
const pathIds=new Set(learningPaths.map(path=>path.id));
const isRecord=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
export const freshState=()=>({version:1,quizRevision:QUIZ_REVISION,knownLessonCount:lessons.length,expandedCourse:false,refreshedQuestions:false,started:false,learningPath:'',answers:{},completed:[],exam:{answers:{},submitted:false,index:0},lastLesson:'llm',reduced:false});
export function loadState(storage){
 try{
  const s=JSON.parse(storage.getItem(KEY));
  if(!s||s.version!==1)return freshState();
  const result=freshState();
  result.completed=Array.isArray(s.completed)?[...new Set(s.completed.filter(x=>lessonIds.has(x)))]:[];
  result.lastLesson=lessonIds.has(s.lastLesson)?s.lastLesson:result.lastLesson;
  result.reduced=s.reduced===true;
  result.learningPath=pathIds.has(s.learningPath)?s.learningPath:'';
  result.refreshedQuestions=s.refreshedQuestions===true;
  // Validate even older answers before deciding whether the learner has progress.
  if(isRecord(s.answers))for(const [id,records] of Object.entries(s.answers)){
   if(!lessonIds.has(id)||!isRecord(records))continue;
   for(const [i,a] of Object.entries(records)){
    if(!['0','1'].includes(i)||!a||!Number.isInteger(a.choice)||a.choice<0||a.choice>2)continue;
    result.answers[id]??={};result.answers[id][i]={choice:a.choice,checked:a.checked===true};
   }
  }
  if(isRecord(s.exam?.answers)){
   for(const [i,a] of Object.entries(s.exam.answers))if(String(Number(i))===i&&Number.isInteger(Number(i))&&Number(i)>=0&&Number(i)<lessons.length&&Number.isInteger(a)&&a>=0&&a<3)result.exam.answers[i]=a;
   result.exam.index=Number.isInteger(s.exam.index)&&s.exam.index>=0&&s.exam.index<lessons.length?s.exam.index:0;
   result.exam.submitted=s.exam.submitted===true&&Object.keys(result.exam.answers).length===lessons.length;
  }
  const hasProgress=result.completed.length>0||Object.keys(result.answers).length>0||Object.keys(result.exam.answers).length>0;
  const visitedLegacyLesson=s.quizRevision!==QUIZ_REVISION&&lessonIds.has(s.lastLesson)&&s.lastLesson!=='javascript';
  result.started=s.started===true||hasProgress||result.learningPath!==''||visitedLegacyLesson;
  result.expandedCourse=s.expandedCourse===true||(s.quizRevision===QUIZ_REVISION&&s.knownLessonCount!==lessons.length&&hasProgress);
  // Revised questions cannot inherit old checked answers. Keep the learner's
  // completed lessons, selected path, place, and motion preference for resuming.
  if(s.quizRevision!==QUIZ_REVISION){
   result.expandedCourse=false;
   result.refreshedQuestions=hasProgress;
   result.answers={};
   result.exam={answers:{},submitted:false,index:0};
  }
  return result;
 }catch{return freshState()}
}
export function saveState(storage,state){try{storage.setItem(KEY,JSON.stringify(state));return true}catch{return false}}
export const score=(questions,answers)=>questions.reduce((n,q,i)=>n+(answers[i]===q.answer?1:0),0);
