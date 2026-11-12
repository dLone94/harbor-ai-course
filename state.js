import {lessons} from './course.js';
import {learningPaths,reviewForPath} from './learning.js';
import {explainLevels,defaultExplainLevel} from './eli5.js';
export const KEY='harbor-course-v1';
export const QUIZ_REVISION=4;
export const MCP_QUIZ_REVISION=1;
const lessonIds=new Set(lessons.map(lesson=>lesson.id));
const pathIds=new Set(learningPaths.map(path=>path.id));
const reviewIds=['essentials','build-app'];
// Before review order snapshots were saved, version 8.2 used these exact
// numeric positions. Never infer that old order from a newly rearranged path.
const legacyReviewOrder={
 all:['javascript','nodejs','threejs','react','nextjs','typescript','python','fastapi','api','sdk','pytorch','ollama','llm','tokens','context','inference','rag','embeddings','vector-db','mcp','agents','finetuning','git','github','npm','vercel','frontend','backend','server','database','cloud','frontier-model','multimodal','open-weights','parameters','hallucinations'],
 essentials:['llm','context','tokens','inference','agents','hallucinations','multimodal','frontier-model','api','mcp','rag','parameters','open-weights','ollama'],
 'build-app':['frontend','backend','server','database','cloud','javascript','react','typescript','nodejs','nextjs','threejs','python','fastapi','sdk','embeddings','vector-db','pytorch','finetuning','npm','git','github','vercel']
};
const currentReviewOrder=()=>Object.fromEntries(['all',...reviewIds].map(id=>[id,reviewForPath(id).lessonIds]));
const isRecord=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const hasOwn=(object,key)=>Object.prototype.hasOwnProperty.call(object,key);
export const freshReview=()=>({answers:{},submitted:false,index:0});
const freshPathReviews=()=>Object.fromEntries(reviewIds.map(id=>[id,freshReview()]));
export const freshState=()=>({version:1,quizRevision:QUIZ_REVISION,mcpQuizRevision:MCP_QUIZ_REVISION,knownLessonCount:lessons.length,reviewLessonIds:currentReviewOrder(),expandedCourse:false,refreshedQuestions:false,started:false,learningPath:'',answers:{},completed:[],exam:freshReview(),reviews:freshPathReviews(),lastLesson:'llm',reduced:false,explainLevel:defaultExplainLevel,language:''});
export function reviewProgress(state,reviewId='all'){
 if(!reviewForPath(reviewId))return undefined;
 return reviewId==='all'?state?.exam:state?.reviews?.[reviewId];
}
function savedReviewOrder(saved,id){
 if(!hasOwn(saved,'reviewLessonIds'))return legacyReviewOrder[id];
 const order=saved.reviewLessonIds?.[id];
 // A malformed snapshot cannot safely identify which question an answer belongs
 // to. Unknown (removed) string IDs stay in place so later indices never shift.
 return Array.isArray(order)&&order.every(item=>typeof item==='string'&&item.length>0)&&new Set(order).size===order.length?order:[];
}
function indexedAnswers(saved,order){
 const answers=new Map();
 if(isRecord(saved?.answers))for(const [i,a] of Object.entries(saved.answers)){
  if(String(Number(i))===i&&Number.isInteger(Number(i))&&Number(i)>=0&&Number(i)<order.length&&Number.isInteger(a)&&a>=0&&a<3)answers.set(order[i],a);
 }
 return answers;
}
function restoredReview(saved,previousOrder,currentOrder,relocated=new Map()){
 const result=freshReview();
 const answers=indexedAnswers(saved,previousOrder);
 for(const [index,id] of currentOrder.entries()){
  if(answers.has(id))result.answers[index]=answers.get(id);
  else if(!previousOrder.includes(id)&&relocated.has(id))result.answers[index]=relocated.get(id);
 }
 const previousIndex=Number.isInteger(saved?.index)&&saved.index>=0&&saved.index<previousOrder.length?saved.index:-1;
 const newIndex=previousIndex>=0?currentOrder.indexOf(previousOrder[previousIndex]):-1;
 result.index=newIndex>=0?newIndex:0;
 result.submitted=saved?.submitted===true&&Object.keys(result.answers).length===currentOrder.length;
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
  result.explainLevel=explainLevels.some(level=>level.id===s.explainLevel)?s.explainLevel:defaultExplainLevel;
  result.language=['en','bg'].includes(s.language)?s.language:'';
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
  result.exam=restoredReview(s.exam,savedReviewOrder(s,'all'),result.reviewLessonIds.all);
  for(const id of reviewIds){
   const previousOrder=savedReviewOrder(s,id);
   const otherId=reviewIds.find(other=>other!==id);
   const otherOrder=savedReviewOrder(s,otherId);
   // Preserve answers to concepts moved into this path, once, during a path
   // change. Answers to a concept already in this path remain scope-specific.
   const relocated=indexedAnswers(s.reviews?.[otherId],otherOrder);
   result.reviews[id]=restoredReview(s.reviews?.[id],previousOrder,result.reviewLessonIds[id],relocated);
  }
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
