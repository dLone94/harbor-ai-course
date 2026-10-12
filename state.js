import {lessons} from './course.js';
export const KEY='harbor-course-v1';
export const QUIZ_REVISION=3;
export const freshState=()=>({version:1,quizRevision:QUIZ_REVISION,knownLessonCount:lessons.length,expandedCourse:false,refreshedQuestions:false,learningPath:'',answers:{},completed:[],exam:{answers:{},submitted:false,index:0},lastLesson:'javascript',reduced:false});
export function loadState(storage){
 try{
  const s=JSON.parse(storage.getItem(KEY));
  if(!s||s.version!==1)return freshState();
  const result=freshState();
  result.completed=Array.isArray(s.completed)?[...new Set(s.completed.filter(x=>typeof x==='string'))]:[];
  result.lastLesson=typeof s.lastLesson==='string'?s.lastLesson:'javascript';
  result.reduced=s.reduced===true;
  result.learningPath=typeof s.learningPath==='string'?s.learningPath:'';
  result.refreshedQuestions=s.refreshedQuestions===true;
  result.expandedCourse=s.expandedCourse===true||(s.quizRevision===QUIZ_REVISION&&s.knownLessonCount!==lessons.length&&(result.completed.length>0||Object.keys(s.answers||{}).length>0||Object.keys(s.exam?.answers||{}).length>0));
  // A changed question must not inherit a checked answer from the older quiz.
  // Keep lesson completion and motion preferences while offering the new checks.
  if(s.quizRevision!==QUIZ_REVISION){
   result.expandedCourse=false;
   result.refreshedQuestions=result.completed.length>0||Object.keys(s.answers||{}).length>0||Object.keys(s.exam?.answers||{}).length>0;
   return result;
  }
  if(s.answers&&typeof s.answers==='object')for(const [id,records] of Object.entries(s.answers)){
   if(!records||typeof records!=='object')continue;
   for(const [i,a] of Object.entries(records)){
    if(!['0','1'].includes(i)||!a||!Number.isInteger(a.choice)||a.choice<0||a.choice>2)continue;
    result.answers[id]??={};result.answers[id][i]={choice:a.choice,checked:a.checked===true};
   }
  }
  if(s.exam?.answers&&typeof s.exam.answers==='object'){
   for(const [i,a] of Object.entries(s.exam.answers))if(/^\d+$/.test(i)&&Number(i)<lessons.length&&Number.isInteger(a)&&a>=0&&a<3)result.exam.answers[i]=a;
   result.exam.index=Number.isInteger(s.exam.index)&&s.exam.index>=0&&s.exam.index<lessons.length?s.exam.index:0;
   result.exam.submitted=s.exam.submitted===true&&Object.keys(result.exam.answers).length===lessons.length;
  }
  return result;
 }catch{return freshState()}
}
export function saveState(storage,state){try{storage.setItem(KEY,JSON.stringify(state));return true}catch{return false}}
export const score=(questions,answers)=>questions.reduce((n,q,i)=>n+(answers[i]===q.answer?1:0),0);
