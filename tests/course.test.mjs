import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons, chapters} from '../course.js';
import {sceneCatalog} from '../diagrams.js';
import {freshState, loadState, saveState, score, KEY, QUIZ_REVISION} from '../state.js';
import {conceptKinds,learningPaths,comparisonCards} from '../learning.js';
import {activityIds,activityMarkup,activityCases,compareModelChecks} from '../activities.js';

const requestedConcepts = [
  'javascript', 'nodejs', 'threejs', 'react', 'nextjs', 'typescript', 'python',
  'fastapi', 'pytorch', 'ollama', 'llm', 'api', 'sdk', 'tokens', 'context',
  'inference', 'rag', 'embeddings', 'vector-db', 'mcp', 'agents', 'finetuning',
  'git', 'github', 'npm', 'frontend', 'backend', 'server', 'database', 'cloud', 'frontier-model', 'multimodal', 'open-weights', 'parameters', 'hallucinations'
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
  assert.equal(lessons.length, 36); // Original course plus ten requested foundation concepts.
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

test('Every lesson has an authored 3D visual metaphor rather than an unknown-scene fallback', () => {
  assert.deepEqual(Object.keys(sceneCatalog).sort(), lessons.map(lesson => lesson.id).sort());
  for (const lesson of lessons) {
    const scene = sceneCatalog[lesson.id];
    assert(scene.title.trim().length > 0, `${lesson.title} needs a scene title`);
    assert(scene.description.length > 30, `${lesson.title} needs a meaningful scene description`);
  }
  assert.equal(new Set(Object.values(sceneCatalog).map(scene => scene.description)).size, lessons.length);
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
  assert(learningPaths.some(p=>p.id==='essentials'&&p.lessonIds.length===14));
  assert(learningPaths.some(p=>p.id==='build-app'&&p.lessonIds.length===22));
  for(const path of learningPaths){assert(path.title&&path.description);assert.equal(new Set(path.lessonIds).size,path.lessonIds.length);assert(path.lessonIds.every(id=>ids.includes(id)));}
  assert.deepEqual(learningPaths.find(p=>p.id==='all').lessonIds.slice().sort(),ids.slice().sort());
  for(const c of comparisonCards){assert(c.title&&c.takeaway);assert(c.items.length>=2);assert(c.items.every(i=>ids.includes(i.lessonId)&&i.name&&i.description));}
  for(const l of lessons){assert(l.oneSentence.trim().length>15);assert(l.oneSentence.split(/\s+/).length<=35);}
});

test('Every lesson offers a scoped activity with a reset and meaningful tested outcomes', () => {
  assert.deepEqual(activityIds.slice().sort(),lessons.map(l=>l.id).sort());
  assert.deepEqual(activityCases.map(c=>c.id).sort(),activityIds.slice().sort());
  for(const l of lessons){const markup=activityMarkup(l);assert(markup.includes('data-activity="'+l.id+'"'));assert(markup.includes('Teaching simulation'));assert(markup.includes('role="status"'));assert(markup.includes('data-activity-action="reset"'));assert(!markup.includes('style='));}
  assert(activityCases.every(c=>c.steps.length>0&&c.steps.every(s=>s.selector&&s.action&&s.expect)));
});


test('AI coding quiz revision 3 keeps completion but clears old revision 2 checked answers',()=>{
 assert.equal(QUIZ_REVISION,3);
 const old={...freshState(),quizRevision:2,knownLessonCount:26,completed:['javascript','rag'],learningPath:'essentials',lastLesson:'rag',reduced:true,answers:{rag:{0:{choice:1,checked:true}}},exam:{answers:Object.fromEntries(lessons.slice(0,26).map((l,i)=>[i,l.exam.answer])),submitted:true,index:25}};
 const restored=loadState({getItem:()=>JSON.stringify(old)});
 assert.equal(restored.knownLessonCount,lessons.length);
 assert.deepEqual(restored.completed,old.completed);assert.deepEqual(restored.answers,{});
 assert.deepEqual(restored.exam,{answers:{},submitted:false,index:0});
 assert.equal(restored.refreshedQuestions,true);assert.equal(restored.reduced,true);assert.equal(restored.learningPath,'essentials');
 assert.equal(restored.lastLesson,'rag');assert.equal(restored.quizRevision,3);
 restored.refreshedQuestions=false;restored.answers.rag={0:{choice:lessons.find(l=>l.id==='rag').questions[0].answer,checked:true}};
 restored.exam.answers=Object.fromEntries(lessons.map((l,i)=>[i,l.exam.answer]));restored.exam.submitted=true;restored.exam.index=lessons.length-1;
 assert.deepEqual(loadState({getItem:()=>JSON.stringify(restored)}),restored);
});

test('All 36 lessons teach realistic AI coding tasks with clear model and tool boundaries',()=>{
 const ids=['javascript','nodejs','threejs','react','nextjs','typescript','python','fastapi','api','sdk','pytorch','ollama','llm','tokens','context','inference','rag','embeddings','vector-db','mcp','agents','finetuning','git','github','npm','vercel','frontend','backend','server','database','cloud','frontier-model','multimodal','open-weights','parameters','hallucinations'];
 assert.deepEqual(lessons.map(l=>l.id),ids);
 const obsolete=/\b(?:marine|ships?|pumps?|soup|apples?|cookbooks?|recipes?|caf[eé]|doorbell|bookcase)\b/i;
 const coding=/Codex|Claude Code|helper|coding|Notes|Save|app|model|project|classifier|SDK|API|record|note|test|file/i;
 for(const l of lessons){
  assert(l.aiPrompt.trim().length>35,l.id+' needs a usable example instruction');
  assert(l.aiPrompt.split(/\s+/).length<=55,l.id+' instruction should stay approachable');
  assert(/Codex|Claude/.test(l.aiUse),l.id+' needs an explicit realistic coding-helper connection');
  assert(l.oneSentence.split(/\s+/).length<=14,l.id+' core sentence must be concise');
  assert.equal(l.pictureGuide.length,3);assert(l.pictureCaption.length>20);
  assert(l.codingSources.length>=2);assert(l.codingSources.every(s=>new URL(s.url).protocol==='https:'));
  assert(!obsolete.test(JSON.stringify({...l,source:'',codingSources:[]})),l.id+' retains an obsolete metaphor');
  for(const question of [...l.questions,l.exam]){assert(coding.test(question.prompt+' '+question.explanation),l.id+' needs a meaningful coding scenario');assert(question.options.every(o=>o.split(/\s+/).length>3),l.id+' has a bare name distractor');}
 }
 for(const id of ['pytorch','ollama','finetuning','open-weights','parameters']){
  const l=lessons.find(item=>item.id===id);assert(/separate|own|underlying/.test(l.aiUse),id+' must distinguish the app or experiment from the coding helper');
 }
 const properties=comparisonCards.find(c=>c.id==='model-properties');assert(/own model/.test(properties.takeaway));
 const text=JSON.stringify({conceptKinds,learningPaths,comparisonCards});assert(!obsolete.test(text));
});

test('AI coding quizzes have balanced answer positions and useful explanatory feedback',()=>{
 const count=questions=>questions.reduce((sum,q)=>(sum[q.answer]++,sum),[0,0,0]);
 assert.deepEqual(count(lessons.flatMap(l=>l.questions)),[24,24,24]);
 assert.deepEqual(count(lessons.map(l=>l.exam)),[12,12,12]);
 for(const l of lessons)for(const q of [...l.questions,l.exam]){
  assert(q.explanation.length>70,l.id+' feedback should explain the decision');
  assert(q.options.every(o=>o.split(/\s+/).length<=20),l.id+' choices should be readable');
 }
});

test('Activity explanations match literal AI coding props and assembled guides have clean punctuation',()=>{
 for(const lesson of lessons){
  const markup=activityMarkup(lesson);
  assert(!/shared plug|screenshot or audio|hands-on-avatar|\b(?:soup|cookbook|doorbell|recipe)\b/i.test(markup),lesson.id+' activity retains an obsolete teaching prop');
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
