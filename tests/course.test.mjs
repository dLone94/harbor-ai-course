import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons, chapters} from '../course.js';
import {sceneCatalog} from '../diagrams.js';
import {diagramLessonIds} from '../lesson-visuals.js';
import {freshState, loadState, saveState, score, KEY, QUIZ_REVISION, MCP_QUIZ_REVISION, freshReview, reviewProgress} from '../state.js';
import {conceptKinds,learningPaths,comparisonCards,reviewForPath,reviewLessons,reviewIdFromHash} from '../learning.js';
import {activityIds,activityMarkup,activityCases,compareModelChecks} from '../activities.js';

const requestedConcepts = [
  'javascript', 'nodejs', 'threejs', 'react', 'nextjs', 'typescript', 'python',
  'fastapi', 'pytorch', 'ollama', 'llm', 'api', 'sdk', 'tokens', 'context',
  'inference', 'rag', 'embeddings', 'vector-db', 'mcp', 'agents', 'finetuning',
  'prompt', 'system-prompts', 'api-keys', 'attention', 'pretraining', 'temperature', 'json',
  'git', 'github', 'npm', 'frontend', 'backend', 'server', 'database', 'cloud', 'frontier-model', 'multimodal', 'open-weights', 'parameters', 'hallucinations',
  'canvas', 'webgl', 'gpu', 'shaders', 'particles'
];

test('Model comparisons require the same nonempty task set and compare only shared evidence',()=>{
 for(const tested of [
  {earlier:{},newer:{}},
  {earlier:{plan:true},newer:{}},
  {earlier:{plan:true},newer:{check:true}},
  {earlier:{plan:true},newer:{plan:true,check:true}}
 ]){const comparison=compareModelChecks(tested);assert.equal(comparison.ready,false);assert(!comparison.leader.includes('leads'));}
 const shared=compareModelChecks({earlier:{plan:true,check:false},newer:{plan:true,check:true}});
 assert.equal(shared.ready,true);assert.deepEqual(shared.counts,{earlier:1,newer:2});assert.equal(shared.leader,'Newer sample leads checked tasks');
 const tie=compareModelChecks({earlier:{check:true},newer:{check:true}});assert.equal(tie.leader,'No lead on checked tasks');
});

test('Every requested concept has substantive teaching, practice, and an exam scenario', () => {
  assert.equal(lessons.length, 48); // Original course, seven complete-AI-literacy lessons, five graphics lessons.
  assert.equal(new Set(lessons.map(lesson => lesson.id)).size, lessons.length);
  for (const id of requestedConcepts) {
    assert(lessons.some(lesson => lesson.id === id), `Missing requested concept: ${id}`);
  }
  for (const lesson of lessons) {
    assert(lesson.definition.length > 80, `${lesson.title} needs a useful explanation of its purpose`);
    assert(Number.isInteger(lesson.chapter) && chapters[lesson.chapter]);
    assert.equal(lesson.steps.length, 3);
    assert.equal(lesson.labels.length, 3);
    assert(lesson.steps.every(step => step.length > 20));
    assert(lesson.labels.every(label => label.trim().length > 0));
    assert.equal(lesson.questions.length, 2);
    assert.equal(new URL(lesson.source).protocol, 'https:');
    const questions = [...lesson.questions, lesson.exam];
    assert.equal(new Set(questions.map(question => question.prompt)).size, 3);
    for (const question of questions) {
      assert(question.prompt.trim().length > 8);
      assert.equal(question.options.length, 3);
      assert.equal(new Set(question.options).size, 3, `${lesson.title} has repeated answer choices`);
      assert(question.options.every(option => option.trim().length > 0));
      assert(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 3);
      assert(question.explanation.length > 35);
    }
  }
});

test('Every lesson provides an AI coding bridge, explained words, and three specific actions to watch', () => {
  for (const lesson of lessons) {
    for (const field of ['analogy', 'whyItMatters', 'takeaway']) {
      assert.equal(typeof lesson[field], 'string', `${lesson.title} needs ${field}`);
      assert(lesson[field].trim().length > 0, `${lesson.title} has an empty ${field}`);
    }
    assert(Array.isArray(lesson.terms) && lesson.terms.length > 0, `${lesson.title} needs explained words`);
    const terms = new Set();
    for (const entry of lesson.terms) {
      assert.equal(typeof entry.term, 'string');
      assert.equal(typeof entry.meaning, 'string');
      assert(entry.term.trim().length > 0 && entry.meaning.trim().length > 0, `${lesson.title} has an unexplained word`);
      assert(!terms.has(entry.term.toLowerCase()), `${lesson.title} repeats a glossary entry`);
      terms.add(entry.term.toLowerCase());
    }
    assert.equal(lesson.visualGuide.length, lesson.steps.length, `${lesson.title} must guide every animation step`);
    assert(lesson.visualGuide.every(cue => typeof cue === 'string' && cue.trim().length > 0));
    assert.equal(new Set(lesson.visualGuide).size, 3, `${lesson.title} must explain what changes in each step`);
  }
});

test('Every lesson has an authored visual, with readable diagrams for 27 process concepts', () => {
  assert.deepEqual([...new Set([...Object.keys(sceneCatalog),...diagramLessonIds])].sort(), lessons.map(lesson => lesson.id).sort());
  assert.equal(diagramLessonIds.length,32);
  assert.equal(new Set(diagramLessonIds).size,32);
  assert(diagramLessonIds.every(id=>lessons.some(lesson=>lesson.id===id)));
  assert.equal(lessons.filter(lesson=>!diagramLessonIds.includes(lesson.id)).length,16);
  for (const lesson of lessons.filter(lesson=>sceneCatalog[lesson.id])) {
    const scene = sceneCatalog[lesson.id];
    assert(scene.title.trim().length > 0, `${lesson.title} needs a scene title`);
    assert(scene.description.length > 30, `${lesson.title} needs a meaningful scene description`);
  }
  assert.equal(new Set(Object.values(sceneCatalog).map(scene => scene.description)).size, Object.keys(sceneCatalog).length);
  for(const id of ['prompt','system-prompts','api-keys','attention','pretraining','temperature','json'])assert(diagramLessonIds.includes(id),`${id} needs its authored teaching diagram`);
});

test('Scoring distinguishes correct, incorrect, and unanswered responses', () => {
  const questions = lessons.map(lesson => lesson.exam);
  assert.equal(score(questions, {}), 0);
  assert.equal(score(questions, Object.fromEntries(questions.map((question, i) => [i, question.answer]))), lessons.length);
  assert.equal(score(questions, Object.fromEntries(questions.map((question, i) => [i, (question.answer + 1) % 3]))), 0);
  const mixed = Object.fromEntries(questions.map((question, i) => [i, i % 2 ? (question.answer + 1) % 3 : question.answer]));
  assert.equal(score(questions, mixed), Math.ceil(lessons.length/2));
  assert.equal(score(questions, {0: questions[0].answer, 25: questions[25].answer}), 2);
});

test('Saved lessons, checked practice, exam navigation, and motion preferences survive reload', () => {
  let stored = null;
  const storage = {
    getItem: key => { assert.equal(key, KEY); return stored; },
    setItem: (key, value) => { assert.equal(key, KEY); stored = value; }
  };
  const state = freshState();
  state.started = true;
  state.completed = ['javascript'];
  state.answers.javascript = {0: {choice: 0, checked: true}, 1: {choice: 2, checked: false}};
  state.exam.answers[0] = 2;
  state.exam.index = 9;
  state.lastLesson = 'mcp';
  state.reduced = true;
  assert(saveState(storage, state));
  assert.deepEqual(loadState(storage), state);
});

test('Submitted exam results require a complete valid answer set when restored', () => {
  const state = freshState();
  state.exam.submitted = true;
  state.exam.answers = Object.fromEntries(lessons.map((lesson, i) => [i, lesson.exam.answer]));
  assert.equal(loadState({getItem: () => JSON.stringify(state)}).exam.submitted, true);
  delete state.exam.answers[25];
  const restored = loadState({getItem: () => JSON.stringify(state)});
  assert.equal(restored.exam.submitted, false);
  assert.equal(Object.keys(restored.exam.answers).length, lessons.length-1);
});

test('Malformed saved choices are discarded without losing valid work', () => {
  const malformed = {
    ...freshState(),
    completed: ['javascript', 4, null],
    reduced: 'yes',
    answers: {javascript: {
      0: {choice: 1, checked: true},
      1: {choice: 6, checked: true},
      2: {choice: 0, checked: true}
    }},
    exam: {answers: {0: 2, 1: '1', 2: -1, [lessons.length]: 0}, submitted: true, index: 50}
  };
  const restored = loadState({getItem: () => JSON.stringify(malformed)});
  assert.deepEqual(restored.completed, ['javascript']);
  assert.deepEqual(restored.answers, {javascript: {0: {choice: 1, checked: true}}});
  assert.deepEqual(restored.exam, {answers: {0: 2}, submitted: false, index: 0});
  assert.equal(restored.reduced, false);
});

test('Corrupt, incompatible, or unavailable storage never prevents learning', () => {
  for (const value of ['{bad', 'null', JSON.stringify({version: 99})]) {
    assert.deepEqual(loadState({getItem: () => value}), freshState());
  }
  assert.deepEqual(loadState({getItem: () => { throw Error('Storage unavailable'); }}), freshState());
  assert.equal(saveState({setItem: () => { throw Error('Storage unavailable'); }}, freshState()), false);
  const first = freshState();
  first.exam.answers[0] = 1;
  first.completed.push('javascript');
  assert.deepEqual(freshState().exam.answers, {});
  assert.deepEqual(freshState().completed, []);
});

test('Revised quizzes retain lesson completion but do not reuse answers to different questions', () => {
  const previous={version:1,completed:['javascript','rag'],lastLesson:'rag',reduced:true,
    answers:{javascript:{0:{choice:0,checked:true}}},
    exam:{answers:{0:2},submitted:false,index:7}};
  const migrated=loadState({getItem:()=>JSON.stringify(previous)});
  assert.deepEqual(migrated.completed,['javascript','rag']);
  assert.equal(migrated.lastLesson,'rag');assert.equal(migrated.reduced,true);
  assert.deepEqual(migrated.answers,{});assert.deepEqual(migrated.exam,{answers:{},submitted:false,index:0});
  assert.equal(migrated.refreshedQuestions,true);
  migrated.learningPath='essentials';migrated.refreshedQuestions=false;
  migrated.answers.rag={0:{choice:1,checked:true}};
  assert.deepEqual(loadState({getItem:()=>JSON.stringify(migrated)}),migrated);
});

test('Learning paths cover every concept and comparisons link real lessons', () => {
  const ids=lessons.map(l=>l.id);
  assert.deepEqual(Object.keys(conceptKinds).sort(),[...ids].sort());
  assert(learningPaths.some(p=>p.id==='essentials'&&p.lessonIds.length===23));
  assert(learningPaths.some(p=>p.id==='build-app'&&p.lessonIds.length===25));
  assert.equal(new Set(learningPaths.slice(0,2).flatMap(path=>path.lessonIds)).size,lessons.length);
  assert.equal(learningPaths.slice(0,2).flatMap(path=>path.lessonIds).length,lessons.length);
  for(const path of learningPaths){assert(path.title&&path.description);assert.equal(new Set(path.lessonIds).size,path.lessonIds.length);assert(path.lessonIds.every(id=>ids.includes(id)));}
  assert.deepEqual(learningPaths.find(p=>p.id==='all').lessonIds.slice().sort(),ids.slice().sort());
  for(const c of comparisonCards){assert(c.title&&c.takeaway);assert(c.items.length>=2);assert(c.items.every(i=>ids.includes(i.lessonId)&&i.name&&i.description));}
  for(const l of lessons){assert(l.oneSentence.trim().length>15);assert(l.oneSentence.split(/\s+/).length<=35);}
});

test('Every lesson follows the four-part framework and links to real next concepts',()=>{
 const ids=new Set(lessons.map(lesson=>lesson.id));
 const hooks=new Set(),examples=new Set();
 for(const lesson of lessons){
  const learning=lesson.learning;
  assert(learning,`${lesson.id} needs the shared learning framework`);
  assert.equal(lesson.oneSentence,learning.hook);
  assert(learning.hook.trim().split(/\s+/).length<=35,`${lesson.id} hook must fit one plain sentence`);
  assert(learning.whyItMatters.length>40,`${lesson.id} needs a practical reason to learn it`);
  const comparison=learning.comparison;
  for(const field of ['beforeLabel','before','afterLabel','after','caption'])assert(typeof comparison[field]==='string'&&comparison[field].trim(),`${lesson.id} needs ${field}`);
  assert.notEqual(comparison.before,comparison.after,`${lesson.id} comparison must show a change`);
  for(const relation of ['comesAfter','unlocks']){
   assert(Array.isArray(learning[relation]),`${lesson.id} needs ${relation} links`);
   assert.equal(new Set(learning[relation]).size,learning[relation].length);
   for(const id of learning[relation])assert(ids.has(id)&&id!==lesson.id,`${lesson.id} has an invalid ${relation} link`);
  }
  assert(learning.comesAfter.length+learning.unlocks.length>0,`${lesson.id} must connect to the course`);
  hooks.add(learning.hook);examples.add(comparison.before+' → '+comparison.after);
 }
 assert.equal(hooks.size,lessons.length);
 assert.equal(examples.size,lessons.length);
 const api=lessons.find(lesson=>lesson.id==='api').learning;
 for(const id of ['llm','prompt'])assert(api.comesAfter.includes(id));
 for(const id of ['tokens','json','agents'])assert(api.unlocks.includes(id));
});

const legacyBasics=['llm','context','tokens','inference','agents','hallucinations','multimodal','frontier-model','api','mcp','rag','parameters','open-weights','ollama'];
const legacyBuilding=['frontend','backend','server','database','cloud','javascript','react','typescript','nodejs','nextjs','threejs','python','fastapi','sdk','embeddings','vector-db','pytorch','finetuning','npm','git','github','vercel'];
const legacyAnswers=ids=>Object.fromEntries(ids.map((id,index)=>[index,lessons.find(lesson=>lesson.id===id).exam.answer]));

test('Version 8.2 reviews migrate by lesson ID without assigning saved answers to different questions',()=>{
 const legacy={...freshState(),knownLessonCount:36,started:true,completed:['api','embeddings','mcp'],lastLesson:'api',learningPath:'essentials',reduced:true,
  answers:{api:{0:{choice:1,checked:true},1:{choice:2,checked:false}}},
  exam:{answers:legacyAnswers(lessons.slice(0,36).map(lesson=>lesson.id)),submitted:true,index:35},
  reviews:{
   essentials:{answers:legacyAnswers(legacyBasics),submitted:true,index:8},
   'build-app':{answers:legacyAnswers(legacyBuilding),submitted:true,index:15}
  }
 };
 delete legacy.reviewLessonIds;
 const restored=loadState({getItem:()=>JSON.stringify(legacy)});
 assert.deepEqual(restored.completed,legacy.completed);
 assert.deepEqual(restored.answers,legacy.answers);
 assert.equal(restored.lastLesson,'api');assert.equal(restored.learningPath,'essentials');assert.equal(restored.reduced,true);
 assert.equal(restored.expandedCourse,true);assert.equal(restored.refreshedQuestions,false);
 assert.deepEqual(restored.exam.answers,legacy.exam.answers);
 assert.equal(restored.exam.index,35);assert.equal(restored.exam.submitted,false);
 for(const [scope,oldIds] of [['essentials',legacyBasics],['build-app',legacyBuilding]]){
  const currentIds=reviewForPath(scope).lessonIds;
  for(const id of oldIds){
   const destination=currentIds.includes(id)?scope:'essentials';
   const newIndex=reviewForPath(destination).lessonIds.indexOf(id);
   assert.equal(reviewProgress(restored,destination).answers[newIndex],legacy.reviews[scope].answers[oldIds.indexOf(id)],`${id} answer follows its question`);
  }
 }
 assert.equal(restored.reviews.essentials.index,reviewForPath('essentials').lessonIds.indexOf('api'));
 assert.equal(restored.reviews['build-app'].index,reviewForPath('build-app').lessonIds.indexOf('vector-db'));
 assert.equal(Object.keys(restored.reviews.essentials.answers).length,16);
 assert.equal(restored.reviews.essentials.submitted,false);
 assert.equal(Object.keys(restored.reviews['build-app'].answers).length,20);
 assert.equal(restored.reviews['build-app'].submitted,false,'Five new graphics questions reopen the app-building review');
 assert.deepEqual(loadState({getItem:()=>JSON.stringify(restored)}),restored,'Migration is idempotent');
 restored.reviews.essentials=freshReview();
 assert.deepEqual(loadState({getItem:()=>JSON.stringify(restored)}).reviews.essentials,freshReview(),'A reset review does not regain moved answers');
});

test('Saved review order snapshots make later reordering safe and reject ambiguous indices',()=>{
 const state=freshState(),previous=[...reviewForPath('essentials').lessonIds].reverse();
 state.reviewLessonIds.essentials=previous;
 state.reviews.essentials={answers:{[previous.indexOf('api')]:1,[previous.indexOf('llm')]:2},submitted:false,index:previous.indexOf('api')};
 state.reviews['build-app'].answers[0]=1;
 const restored=loadState({getItem:()=>JSON.stringify(state)});
 const current=reviewForPath('essentials').lessonIds;
 assert.deepEqual(restored.reviews.essentials.answers,{[current.indexOf('api')]:1,[current.indexOf('llm')]:2});
 assert.equal(restored.reviews.essentials.index,current.indexOf('api'));
 assert.deepEqual(restored.reviews['build-app'].answers,{0:1});
 for(const malformed of [null,['llm','llm'],['llm',5],{}]){
  state.reviewLessonIds.essentials=malformed;
  const safe=loadState({getItem:()=>JSON.stringify(state)});
  assert.deepEqual(safe.reviews.essentials.answers,{});
  assert.equal(safe.reviews.essentials.submitted,false);
  assert.deepEqual(safe.reviews['build-app'].answers,{0:1});
 }
 state.reviewLessonIds.essentials=['removed-lesson','api'];
 state.reviews.essentials={answers:{0:0,1:2},submitted:true,index:1};
 const removed=loadState({getItem:()=>JSON.stringify(state)});
 assert.deepEqual(removed.reviews.essentials.answers,{[current.indexOf('api')]:2});
 assert.equal(removed.reviews.essentials.index,current.indexOf('api'));
 assert.equal(removed.reviews.essentials.submitted,false);
});

test('Path reviews contain only their taught concepts and the full review preserves legacy order',()=>{
 for(const [id,count] of [['essentials',23],['build-app',25]]){
  const path=learningPaths.find(item=>item.id===id),review=reviewForPath(id);
  assert.equal(review.id,id);assert(review.title&&review.description);
  assert.equal(review.href,`#exam/${id}`);
  assert.equal(review.lessonIds.length,count);
  assert.deepEqual(review.lessonIds,path.lessonIds);
  assert.deepEqual(reviewLessons(id).map(lesson=>lesson.id),path.lessonIds);
  assert.equal(score(reviewLessons(id).map(lesson=>lesson.exam),Object.fromEntries(reviewLessons(id).map((lesson,index)=>[index,lesson.exam.answer]))),count);
 }
 assert.equal(reviewForPath('essentials').nextPathId,'build-app');
 assert.equal(reviewForPath('build-app').nextPathId,null);
 assert.deepEqual(reviewForPath('all').lessonIds,lessons.map(lesson=>lesson.id));
 assert.deepEqual(reviewLessons('all'),lessons);
 assert.equal(reviewForPath('all').href,'#exam');
 assert.equal(reviewForPath('all').lessonIds[0],'javascript');
 assert.equal(reviewForPath('essentials').lessonIds[0],'llm');
 const detached=reviewForPath('essentials');detached.lessonIds.pop();
 assert.equal(reviewForPath('essentials').lessonIds.length,23);
 assert.equal(reviewForPath('missing'),undefined);
 assert.deepEqual(reviewLessons('missing'),[]);
});

test('Review routing distinguishes supported scopes and rejects unrelated or malformed hashes',()=>{
 for(const [hash,id] of [['#exam','all'],['#exam/','all'],['#exam/all','all'],['#exam/essentials','essentials'],['#exam/build-app','build-app']]){
  assert.equal(reviewIdFromHash(hash),id);
  assert.equal(reviewIdFromHash(hash.slice(1)),id);
  assert.equal(reviewIdFromHash(reviewForPath(id).href),id);
 }
 for(const hash of ['',null,42,'#reviews','#exam/unknown','#exam/essentials/extra','#lesson/llm','#exam/essentials?all=1'])assert.equal(reviewIdFromHash(hash),undefined);
});

test('Three review scopes save, resume and reset independently',()=>{
 const state=freshState();state.started=true;
 for(const [id,index,choice] of [['all',7,0],['essentials',3,1],['build-app',8,2]]){
  const progress=reviewProgress(state,id);
  progress.index=index;progress.answers[index]=choice;
 }
 assert.strictEqual(reviewProgress(state,'all'),state.exam);
 assert.equal(reviewProgress(state,'missing'),undefined);
 const restored=loadState({getItem:()=>JSON.stringify(state)});
 assert.deepEqual(restored,state);
 restored.reviews.essentials=freshReview();
 assert.deepEqual(restored.exam.answers,{7:0});
 assert.deepEqual(restored.reviews['build-app'].answers,{8:2});
 assert.deepEqual(restored.reviews.essentials.answers,{});
 assert.deepEqual(freshState().reviews.essentials.answers,{});
 const fresh=freshState();
 assert.notStrictEqual(fresh.reviews.essentials,fresh.reviews['build-app']);
});

test('A path result requires all answers within its own scope and validates navigation',()=>{
 const state=freshState();
 for(const id of ['essentials','build-app']){
  const progress=reviewProgress(state,id),review=reviewLessons(id);
  progress.answers=Object.fromEntries(review.map((lesson,index)=>[index,lesson.exam.answer]));
  progress.submitted=true;progress.index=review.length-1;
 }
 let restored=loadState({getItem:()=>JSON.stringify(state)});
 assert.equal(restored.reviews.essentials.submitted,true);
 assert.equal(restored.reviews['build-app'].submitted,true);
 assert.equal(restored.started,true);
 delete state.reviews.essentials.answers[13];
 state.reviews.essentials.answers[reviewLessons('essentials').length]=0;
 state.reviews.essentials.answers['013']=1;
 state.reviews.essentials.answers['-1']=1;
 state.reviews.essentials.answers['1.5']=2;
 state.reviews.essentials.index=reviewLessons('essentials').length;
 state.reviews['build-app'].answers[0]='1';
 state.reviews['build-app'].index=-1;
 state.reviews.unknown={answers:{0:0},submitted:true,index:0};
 restored=loadState({getItem:()=>JSON.stringify(state)});
 assert.equal(restored.reviews.essentials.submitted,false);
 assert.equal(Object.keys(restored.reviews.essentials.answers).length,reviewLessons('essentials').length-1);
 assert.equal(restored.reviews.essentials.index,0);
 assert.equal(restored.reviews['build-app'].submitted,false);
 assert.equal(Object.keys(restored.reviews['build-app'].answers).length,reviewLessons('build-app').length-1);
 assert.equal(restored.reviews['build-app'].index,0);
 assert.equal(restored.reviews.unknown,undefined);
 for(const reviews of [null,[],{essentials:{answers:[],submitted:true,index:0}},{essentials:{answers:{unknown:1,'00':2},submitted:true},unknown:{answers:{0:0}}}]){
  const invalid=loadState({getItem:()=>JSON.stringify({...freshState(),reviews})});
  assert.deepEqual(invalid.reviews.essentials.answers,{});
  assert.equal(invalid.reviews.essentials.submitted,false);
  assert.equal(invalid.started,false);
 }
});

test('The MCP pilot refresh clears only changed MCP answers, preserving other reviews and progress',()=>{
 assert.equal(MCP_QUIZ_REVISION,1);
 const old=freshState();delete old.mcpQuizRevision;
 old.completed=['mcp','llm'];old.lastLesson='mcp';old.learningPath='essentials';old.reduced=true;
 old.answers={mcp:{0:{choice:2,checked:true},1:{choice:2,checked:true}},llm:{0:{choice:2,checked:true}}};
 for(const id of ['all','essentials','build-app']){
  const progress=reviewProgress(old,id),review=reviewLessons(id);
  progress.answers=Object.fromEntries(review.map((lesson,index)=>[index,lesson.exam.answer]));
  progress.submitted=true;progress.index=review.length-1;
 }
 const restored=loadState({getItem:()=>JSON.stringify(old)});
 assert.equal(restored.quizRevision,4);assert.equal(restored.mcpQuizRevision,1);
 assert.deepEqual(restored.completed,old.completed);assert.equal(restored.lastLesson,'mcp');
 assert.equal(restored.reduced,true);assert.equal(restored.learningPath,'essentials');
 assert.equal(restored.started,true);assert.equal(restored.refreshedQuestions,true);
 assert.equal(restored.answers.mcp,undefined);assert.deepEqual(restored.answers.llm,old.answers.llm);
 for(const id of ['all','essentials']){
  const before=reviewProgress(old,id),after=reviewProgress(restored,id);
  const mcpIndex=reviewLessons(id).findIndex(lesson=>lesson.id==='mcp');
  const expected={...before.answers};delete expected[mcpIndex];
  assert.deepEqual(after.answers,expected);
  assert.equal(after.submitted,false);assert.equal(after.index,before.index);
 }
 assert.deepEqual(restored.reviews['build-app'],old.reviews['build-app']);
 assert.deepEqual(loadState({getItem:()=>JSON.stringify(restored)}),restored);
});

test('Older saved full exams gain empty path reviews without losing unrelated answers',()=>{
 const old={...freshState(),answers:{llm:{0:{choice:2,checked:true}}},exam:{answers:{0:1,7:2},submitted:false,index:7}};
 delete old.reviews;delete old.mcpQuizRevision;
 const restored=loadState({getItem:()=>JSON.stringify(old)});
 assert.deepEqual(restored.exam,old.exam);assert.deepEqual(restored.answers,old.answers);
 assert.deepEqual(restored.reviews,{essentials:freshReview(),'build-app':freshReview()});
 assert.equal(restored.refreshedQuestions,false);
 const stale={...freshState(),quizRevision:3,reviews:{essentials:{answers:{0:1},submitted:false,index:4}}};
 const migrated=loadState({getItem:()=>JSON.stringify(stale)});
 assert.deepEqual(migrated.reviews,{essentials:freshReview(),'build-app':freshReview()});
 assert.equal(migrated.started,true);assert.equal(migrated.refreshedQuestions,true);
});

test('Every lesson offers a scoped activity with a reset and meaningful tested outcomes', () => {
  assert.deepEqual(activityIds.slice().sort(),lessons.map(l=>l.id).sort());
  assert.deepEqual(activityCases.map(c=>c.id).sort(),activityIds.slice().sort());
  for(const l of lessons){const markup=activityMarkup(l);assert(markup.includes('data-activity="'+l.id+'"'));assert(markup.includes('Teaching simulation'));assert(markup.includes('role="status"'));assert(markup.includes('data-activity-action="reset"'));assert(!markup.includes('style='));}
  assert(activityCases.every(c=>c.steps.length>0&&c.steps.every(s=>s.selector&&s.action&&s.expect)));
});


test('Quiz revision 4 retains progress and preferences while clearing revision 2 or 3 answers',()=>{
 assert.equal(QUIZ_REVISION,4);
 for(const revision of [2,3]){
 const old={...freshState(),quizRevision:revision,knownLessonCount:revision===2?26:36,completed:['javascript','rag'],learningPath:'essentials',lastLesson:'rag',reduced:true,answers:{rag:{0:{choice:1,checked:true}}},exam:{answers:Object.fromEntries(lessons.slice(0,26).map((l,i)=>[i,l.exam.answer])),submitted:true,index:25}};
 const restored=loadState({getItem:()=>JSON.stringify(old)});
 assert.equal(restored.knownLessonCount,lessons.length);
 assert.deepEqual(restored.completed,old.completed);assert.deepEqual(restored.answers,{});
 assert.deepEqual(restored.exam,{answers:{},submitted:false,index:0});
 assert.equal(restored.refreshedQuestions,true);assert.equal(restored.reduced,true);assert.equal(restored.learningPath,'essentials');
 assert.equal(restored.lastLesson,'rag');assert.equal(restored.quizRevision,4);assert.equal(restored.started,true);
 restored.refreshedQuestions=false;restored.answers.rag={0:{choice:lessons.find(l=>l.id==='rag').questions[0].answer,checked:true}};
 restored.exam.answers=Object.fromEntries(lessons.map((l,i)=>[i,l.exam.answer]));restored.exam.submitted=true;restored.exam.index=lessons.length-1;
 assert.deepEqual(loadState({getItem:()=>JSON.stringify(restored)}),restored);
 }
});

test('Resume state distinguishes a fresh learner from explicit starts and valid saved progress',()=>{
 const restore=value=>loadState({getItem:()=>JSON.stringify(value)});
 assert.equal(freshState().started,false);
 assert.equal(restore(freshState()).started,false);
 assert.equal(freshState().lastLesson,'llm');
 assert.equal(restore({...freshState(),started:true}).started,true);
 for(const progress of [
  {completed:['frontend']},
  {answers:{llm:{0:{choice:2,checked:false}}}},
  {exam:{answers:{0:1},submitted:false,index:0}},
  {learningPath:'build-app'}
 ]) assert.equal(restore({...freshState(),...progress}).started,true);
 const old={...freshState(),quizRevision:3,answers:{llm:{0:{choice:2,checked:true}}}};
 const migrated=restore(old);
 assert.equal(migrated.started,true);assert.equal(migrated.refreshedQuestions,true);
 assert.deepEqual(migrated.answers,{});
 const readOnlyVisit=restore({...freshState(),quizRevision:3,lastLesson:'frontend'});
 assert.equal(readOnlyVisit.started,true);assert.equal(readOnlyVisit.lastLesson,'frontend');
 assert.equal(readOnlyVisit.refreshedQuestions,false);
});

test('Removed lesson ids and malformed saved indices cannot create progress or a submitted exam',()=>{
 const invalid={...freshState(),completed:['removed','llm','llm'],lastLesson:'removed',learningPath:'unknown',answers:{removed:{0:{choice:1,checked:true}},llm:{'00':{choice:1,checked:true},0:{choice:2,checked:true}}},exam:{answers:{'00':0,'01':1,'1.5':2,'-1':0},submitted:true,index:2}};
 const restored=loadState({getItem:()=>JSON.stringify(invalid)});
 assert.deepEqual(restored.completed,['llm']);assert.equal(restored.lastLesson,'llm');assert.equal(restored.learningPath,'');
 assert.deepEqual(restored.answers,{llm:{0:{choice:2,checked:true}}});
 assert.deepEqual(restored.exam.answers,{});assert.equal(restored.exam.submitted,false);
 const noProgress={...freshState(),completed:['removed'],answers:{removed:{0:{choice:1,checked:true}}},learningPath:'removed'};
 assert.equal(loadState({getItem:()=>JSON.stringify(noProgress)}).started,false);
});

test('Every lesson has a learning outcome, practical application, and choice-specific quiz feedback',()=>{
 const outcomes=new Set();
 const examples=new Set();
 let feedbackCount=0;
 for(const lesson of lessons){
  assert(lesson.learningOutcome.length>25,lesson.id+' needs an observable learning outcome');
  assert(lesson.aiExample.length>45,lesson.id+' needs a concrete coding application');
  outcomes.add(lesson.learningOutcome);examples.add(lesson.aiExample);
  for(const question of [...lesson.questions,lesson.exam]){
   assert.equal(question.optionFeedback.length,question.options.length,lesson.id+' must explain each choice');
   assert.equal(new Set(question.optionFeedback).size,3,lesson.id+' cannot reuse the same feedback for all choices');
   assert(question.optionFeedback.every(item=>typeof item==='string'&&item.length>45),lesson.id+' feedback must explain the chosen action');
   assert.equal(question.explanation,question.optionFeedback[question.answer],lesson.id+' correct-answer feedback must agree');
   feedbackCount+=question.optionFeedback.length;
  }
 }
 assert.equal(outcomes.size,lessons.length);assert.equal(examples.size,lessons.length);assert.equal(feedbackCount,lessons.length*9);
 const essentials=learningPaths.find(path=>path.id==='essentials').lessonIds;
 assert.equal(essentials[0],'llm');
 assert(essentials.indexOf('llm')<essentials.indexOf('agents'));
 assert(essentials.indexOf('context')<essentials.indexOf('rag'));
 const building=learningPaths.find(path=>path.id==='build-app').lessonIds;
 assert.equal(building[0],'frontend');
 assert(essentials.includes('embeddings'));
 assert(essentials.includes('finetuning'));
 assert(building.includes('vector-db'));
});

test('Expanded lessons retain legacy question order and clear model and tool boundaries',()=>{
 const ids=['javascript','nodejs','threejs','react','nextjs','typescript','python','fastapi','api','sdk','pytorch','ollama','llm','tokens','context','inference','rag','embeddings','vector-db','mcp','agents','finetuning','git','github','npm','vercel','frontend','backend','server','database','cloud','frontier-model','multimodal','open-weights','parameters','hallucinations'];
 assert.deepEqual(lessons.slice(0,36).map(l=>l.id),ids);
 assert.deepEqual(lessons.slice(36,43).map(l=>l.id),['prompt','system-prompts','api-keys','attention','pretraining','temperature','json']);
 assert.deepEqual(lessons.slice(43).map(l=>l.id),['canvas','webgl','gpu','shaders','particles']);
 const coding=/Codex|Claude Code|helper|coding|Notes|Save|app|model|project|classifier|SDK|API|record|note|test|file/i;
 for(const l of lessons){
  assert(l.aiPrompt.trim().length>35,l.id+' needs a usable example instruction');
  assert(l.aiPrompt.split(/\s+/).length<=55,l.id+' instruction should stay approachable');
  assert(/Codex|Claude/.test(l.aiUse),l.id+' needs an explicit realistic coding-helper connection');
  assert(l.oneSentence.split(/\s+/).length<=35,l.id+' core sentence must stay beginner-friendly');
  assert.equal(l.pictureGuide.length,3);assert(l.pictureCaption.length>20);
  assert(l.codingSources.length>=2);assert(l.codingSources.every(s=>new URL(s.url).protocol==='https:'));
  for(const question of [...l.questions,l.exam]){
   // The original app-building scenarios remain intact. New AI-literacy lessons
   // also use everyday situations, validated by their framework and feedback.
   if(ids.includes(l.id))assert(coding.test(question.prompt+' '+question.explanation),l.id+' needs a meaningful coding scenario');
   assert(question.options.every(o=>o.split(/\s+/).length>3),l.id+' has a bare name distractor');
  }
 }
 for(const id of ['pytorch','ollama','finetuning','open-weights','parameters']){
  const l=lessons.find(item=>item.id===id);assert(/separate|own|underlying/.test(l.aiUse),id+' must distinguish the app or experiment from the coding helper');
 }
 const properties=comparisonCards.find(c=>c.id==='model-properties');assert(/own model/.test(properties.takeaway));
});

test('AI quizzes have balanced answer positions and useful explanatory feedback',()=>{
 const count=questions=>questions.reduce((sum,q)=>(sum[q.answer]++,sum),[0,0,0]);
 for(const questions of [lessons.flatMap(l=>l.questions),lessons.map(l=>l.exam)]){
  const positions=count(questions);
  assert(Math.max(...positions)-Math.min(...positions)<=2,'Correct choices should not favor one answer position');
 }
 for(const l of lessons)for(const q of [...l.questions,l.exam]){
  assert(q.explanation.length>70,l.id+' feedback should explain the decision');
  assert(q.options.every(o=>o.split(/\s+/).length<=20),l.id+' choices should be readable');
 }
});

test('Activities explain their local behavior and assembled guides have clean punctuation',()=>{
 for(const lesson of lessons){
  const markup=activityMarkup(lesson);
  assert(markup.includes('Nothing is sent to an AI service or account.'));
  for(const line of [...lesson.steps,...lesson.visualGuide,...lesson.pictureGuide])assert(!/\ba actual\b|\.\./.test(line),lesson.id+' has an assembly grammar error');
 }
 const get=id=>activityMarkup(lessons.find(l=>l.id===id));
 assert(get('threejs').includes('hands-on-note-card'));
 assert(get('tokens').includes('Add a Save button.'));
 assert(get('fastapi').includes('Note title'));
 assert(get('sdk').includes('Add a Notes page and test it'));
 assert(get('rag').includes('docs/storage.md'));
 assert(get('parameters').includes('separate Bug-or-Feature'));
 assert(get('hallucinations').includes('Save test FAILED'));
});
