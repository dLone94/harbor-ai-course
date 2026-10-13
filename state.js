import {lessons} from './course.js';
import {learningPaths,reviewForPath} from './learning.js';
export const KEY='harbor-course-v1';
export const QUIZ_REVISION=4;
export const MCP_QUIZ_REVISION=1;
const lessonIds=new Set(lessons.map(lesson=>lesson.id));
const pathIds=new Set(learningPaths.map(path=>path.id));
const reviewIds=['essentials','build-app'];
const isRecord=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const hasOwn=(object,key)=>Object.prototype.hasOwnProperty.call(object,key);
export const freshReview=()=>({answers:{},submitted:false,index:0});
const freshPathReviews=()=>Object.fromEntries(reviewIds.map(id=>[id,freshReview()]));
export const freshState=()=>({version:1,quizRevision:QUIZ_REVISION,mcpQuizRevision:MCP_QUIZ_REVISION,knownLessonCount:lessons.length,expandedCourse:false,refreshedQuestions:false,started:false,learningPath:'',answers:{},completed:[],exam:freshReview(),reviews:freshPathReviews(),lastLesson:'llm',reduced:false});
export function reviewProgress(state,reviewId='all'){
 if(!reviewForPath(reviewId))return undefined;
 return reviewId==='all'?state?.exam:state?.reviews?.[reviewId];
}
function restoredReview(saved,count){
 const result=freshReview();
 if(!isRecord(saved))return result;
 if(isRecord(saved.answers))for(const [i,a] of Object.entries(saved.answers)){
  if(String(Number(i))===i&&Number.isInteger(Number(i))&&Number(i)>=0&&Number(i)<count&&Number.isInteger(a)&&a>=0&&a<3)result.answers[i]=a;
 }
 result.index=Number.isInteger(saved.index)&&saved.index>=0&&saved.index<count?saved.index:0;
 result.submitted=saved.submitted===true&&Object.keys(result.answers).length===count;
 return result;
}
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
  result.exam=restoredReview(s.exam,lessons.length);
  if(isRecord(s.reviews))for(const id of reviewIds)result.reviews[id]=restoredReview(s.reviews[id],reviewForPath(id).lessonIds.length);
  const hasProgress=result.completed.length>0||Object.keys(result.answers).length>0||Object.keys(result.exam.answers).length>0||reviewIds.some(id=>Object.keys(result.reviews[id].answers).length>0);
  const visitedLegacyLesson=s.quizRevision!==QUIZ_REVISION&&lessonIds.has(s.lastLesson)&&s.lastLesson!=='javascript';
  result.started=s.started===true||hasProgress||result.learningPath!==''||visitedLegacyLesson;
  result.expandedCourse=s.expandedCourse===true||(s.quizRevision===QUIZ_REVISION&&s.knownLessonCount!==lessons.length&&hasProgress);
  // Revised questions cannot inherit old checked answers. Keep the learner's
  // completed lessons, selected path, place, and motion preference for resuming.
  if(s.quizRevision!==QUIZ_REVISION){
   result.expandedCourse=false;
   result.refreshedQuestions=hasProgress;
   result.answers={};
   result.exam=freshReview();
   result.reviews=freshPathReviews();
  }else if(s.mcpQuizRevision!==MCP_QUIZ_REVISION){
   // Only the MCP pilot questions changed. Retain every other answer, including
   // full-course exam indices, and let learners answer the new MCP questions.
   let removed=hasOwn(result.answers,'mcp');
   delete result.answers.mcp;
   for(const id of ['all',...reviewIds]){
    const index=reviewForPath(id).lessonIds.indexOf('mcp');
    const progress=reviewProgress(result,id);
    if(index>=0&&hasOwn(progress.answers,index)){
     delete progress.answers[index];
     progress.submitted=false;
     removed=true;
    }
   }
   if(removed)result.refreshedQuestions=true;
  }
  return result;
 }catch{return freshState()}
}
export function saveState(storage,state){try{storage.setItem(KEY,JSON.stringify(state));return true}catch{return false}}
export const score=(questions,answers)=>questions.reduce((n,q,i)=>n+(answers[i]===q.answer?1:0),0);
