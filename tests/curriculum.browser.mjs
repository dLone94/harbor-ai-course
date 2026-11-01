// Optional browser regression. Build first; then run with Playwright available:
// HARBOR_PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs node tests/curriculum.browser.mjs
// Uses installed Chromium by default; set HARBOR_CHROMIUM to another executable.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir} from 'node:fs/promises';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {lessons} from '../course.js';
import {learningPaths} from '../learning.js';
import {missions, projectReview} from '../project-data.js';
import {loadProject} from '../project-state.js';

const moduleName = process.env.HARBOR_PLAYWRIGHT_MODULE;
const {chromium} = await import(moduleName ? pathToFileURL(moduleName).href : 'playwright');
const root = fileURLToPath(new URL('../', import.meta.url));
const port = Number(process.env.HARBOR_TEST_PORT || 4177);
const origin = `http://127.0.0.1:${port}`;
const screenshots = process.env.HARBOR_SCREENSHOTS || '/tmp/harbor-curriculum-browser';
const legacyEssentials = ['llm','context','tokens','inference','agents','hallucinations','multimodal','frontier-model','api','mcp','rag','parameters','open-weights','ollama'];
const legacyBuilding = ['frontend','backend','server','database','cloud','javascript','react','typescript','nodejs','nextjs','threejs','python','fastapi','sdk','embeddings','vector-db','pytorch','finetuning','npm','git','github','vercel'];
const byId = id => lessons.find(lesson => lesson.id === id);
const pathIds = id => learningPaths.find(path => path.id === id).lessonIds;
const answersFor = ids => Object.fromEntries(ids.map((id,index) => [index,byId(id).exam.answer]));
const completeReview = ids => ({answers:answersFor(ids),submitted:true,index:ids.length-1});
const savedLessonAnswer = {0:{choice:byId('llm').questions[0].answer,checked:true}};
const legacy = {
  version:1,quizRevision:4,mcpQuizRevision:1,knownLessonCount:36,
  started:true,learningPath:'essentials',lastLesson:'llm',reduced:false,
  completed:['llm'],answers:{llm:savedLessonAnswer},
  exam:completeReview(lessons.slice(0,36).map(lesson => lesson.id)),
  reviews:{essentials:completeReview(legacyEssentials),'build-app':completeReview(legacyBuilding)}
};
// A version 1 save (watch / try / check missions) whose earned completions must survive migration.
const project = {version:1, started:true, lastMission:'publish', missions:Object.fromEntries(missions.map(mission=>[mission.id,{
  watched:true,watchStep:2,phase:'check',labDone:true,
  answer:mission.question.answer,checked:true,completed:true
}])), review:{answers:Object.fromEntries(projectReview.map((question,index)=>[index,question.answer])),submitted:true}};
const normalizedProject = loadProject({getItem:()=>JSON.stringify(project)});
const server = spawn(process.execPath,['scripts/serve.mjs'],{cwd:root,env:{...process.env,PORT:String(port)},stdio:['ignore','pipe','pipe']});
let serverOutput = '', browser;
server.stdout.on('data',chunk=>serverOutput+=chunk);
server.stderr.on('data',chunk=>serverOutput+=chunk);
const errors = [], externalRequests = [], groups = [];
const delay = ms => new Promise(resolve=>setTimeout(resolve,ms));
const group = async (name,run) => {await run();groups.push(name);console.log(`PASS ${name}`);};

try {
  for (let attempt=0;attempt<100;attempt++) {
    if (server.exitCode !== null) throw new Error(`Test server exited: ${serverOutput}`);
    try {if ((await fetch(origin)).ok) break;} catch {}
    if(attempt===99) throw new Error(`Test server did not start: ${serverOutput}`);
    await delay(100);
  }
  browser = await chromium.launch({executablePath:process.env.HARBOR_CHROMIUM || '/usr/bin/chromium',headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const context = await browser.newContext({viewport:{width:1440,height:1000}});
  await context.route('**/*',route=>{
    if(new URL(route.request().url()).origin!==origin) {
      externalRequests.push(route.request().url());
      return route.abort();
    }
    return route.continue();
  });
  const page = await context.newPage();
  page.on('pageerror',error=>errors.push(error.message));
  page.on('response',response=>{if(response.status()>=400)errors.push(`HTTP ${response.status()} ${response.url()}`);});
  page.setDefaultTimeout(8000);
  const go = async hash => {
    await page.goto(`${origin}/${hash}`);
    // Same-document hash changes render on hashchange; wait for that render, not the old #main.
    await page.waitForFunction(hash=>document.querySelector('#app')?.dataset.route===hash,hash);
    await page.locator('#main').waitFor();
  };
  const stored = key => page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
  const noOverflow = async label => {
    const widths = await page.evaluate(()=>({page:document.documentElement.scrollWidth,screen:innerWidth}));
    assert(widths.page<=widths.screen+1,`${label}: ${widths.page}px exceeds ${widths.screen}px viewport`);
  };
  await go('#home');
  await page.evaluate(({legacy,project})=>{
    localStorage.setItem('harbor-course-v1',JSON.stringify(legacy));
    localStorage.setItem('harbor-build-v1',JSON.stringify(project));
  },{legacy,project:normalizedProject});
  await page.reload();

  await group('v8.2 answers migrate by lesson, and guided project progress survives',async()=>{
    const state = await stored('harbor-course-v1');
    assert.deepEqual(state.completed,['llm']);
    assert.deepEqual(state.answers.llm,savedLessonAnswer);
    assert.equal(state.knownLessonCount,lessons.length);
    assert.deepEqual(state.exam.answers,legacy.exam.answers);
    assert.equal(state.exam.submitted,false);
    for(const id of ['essentials','build-app']) {
      const available = new Set(id==='essentials'?[...legacyEssentials,'embeddings','finetuning']:legacyBuilding);
      const expected = Object.fromEntries(pathIds(id).flatMap((lessonId,index)=>available.has(lessonId)?[[index,byId(lessonId).exam.answer]]:[]));
      assert.deepEqual(state.reviews[id].answers,expected,`${id} answers changed meaning during migration`);
      assert.deepEqual(state.reviewLessonIds[id],pathIds(id));
    }
    assert.equal(state.reviews.essentials.submitted,false);
    assert.equal(state.reviews['build-app'].submitted,true);
    const afterMigration = JSON.stringify(state);
    await page.reload();
    assert.equal(JSON.stringify(await stored('harbor-course-v1')),afterMigration,'A second load must not remigrate answers');
    await go('#build');
    assert.match(await page.locator('.project-progress').innerText(),/5 \/ 5 missions/i);
    await go('#build/review');
    assert.match(await page.locator('.project-score').innerText(),/5\s*\/\s*5/);
    assert.deepEqual(await stored('harbor-build-v1'),normalizedProject);
  });

  await group('every lesson renders the four learning parts and valid connections',async()=>{
    for(const lesson of lessons) {
      await go(`#lesson/${lesson.id}`);
      assert.equal(await page.locator('.lesson-heading h1').innerText(),lesson.title);
      assert.equal((await page.locator('.lesson-summary').innerText()).trim(),lesson.learning.hook);
      assert(await page.locator('.learning-framework').count(),`${lesson.id}: missing framework`);
      assert(await page.locator('.learning-comparison').count(),`${lesson.id}: missing comparison`);
      assert.match(await page.locator('.learning-framework').innerText(),/Why it matters/i);
      const links = await page.locator('.lesson-connections a').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href').split('?')[0]));
      for(const id of [...lesson.learning.comesAfter,...lesson.learning.unlocks]) assert(links.includes(`#lesson/${id}`),`${lesson.id}: missing link to ${id}`);
      if(await page.locator('.lesson-more').count()) {
        await page.locator('.lesson-more > summary').focus();
        await page.keyboard.press('Space');
        assert.notEqual(await page.locator('.lesson-more').getAttribute('open'),null,`${lesson.id}: keyboard opens deeper material`);
        assert.equal(await page.locator('.lesson-more .lesson-more-content').isVisible(),true);
        assert.equal(await page.locator('#panel-understand > .useful-words').isVisible(),true,`${lesson.id}: useful words stay in view`);
        if(lesson.id==='api') {
          await page.locator('[data-simple-action="replay"]').click();
          await page.locator('[data-simple-action="next"]').click();
          assert.equal(await page.locator('.simple-step-count').innerText(),'2 / 3');
        }
      }
      await page.waitForFunction(()=>[...document.images].every(image=>image.complete));
      assert.equal(await page.locator('img').evaluateAll(nodes=>nodes.filter(node=>node.naturalWidth===0).length),0,`${lesson.id}: broken picture`);
      await noOverflow(lesson.id);
    }
    await go('#home');
    assert.equal(await page.locator('.lesson-link').count(),lessons.length);
    await page.locator('#search').fill('temperature');
    assert.equal(await page.locator('.lesson-link').count(),1);
    assert.equal(await page.locator('.lesson-link').getAttribute('href'),'#lesson/temperature');
    for(const [query,id] of [['tokenization','tokens'],['weights','parameters'],['transformers','attention'],['tool calling','agents'],['open-book AI','rag'],['API keys','api-keys'],['structured output','json']]) {
      await page.locator('#search').fill(query);
      assert.equal(await page.locator(`.lesson-link[href="#lesson/${id}"]`).count(),1,`Search '${query}' should find ${id}`);
    }
  });

  await group('map shows four stages, all lessons, stored completion and keyboard links',async()=>{
    await go('#map');
    assert.equal(await page.locator('.pipeline-stage').count(),4);
    const links = await page.locator('.pipeline-node').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href')));
    assert.deepEqual([...new Set(links)].sort(),lessons.map(lesson=>`#lesson/${lesson.id}`).sort());
    const completed = page.locator('.pipeline-node[href="#lesson/llm"]');
    assert.equal(await completed.getAttribute('data-completed'),'true');
    assert.match(await completed.innerText(),/✓/);
    const stage=page.locator('[data-stage="2"]');
    await stage.focus();
    await page.keyboard.press('Space');
    assert.equal(await stage.getAttribute('aria-pressed'),'true');
    assert.equal(await page.locator('#pipeline-detail h2').innerText(),'Grounding & Memory');
    const api = page.locator('.pipeline-node[href="#lesson/api"]');
    await api.focus();
    await page.keyboard.press('Enter');
    await page.waitForURL('**/#lesson/api');
    assert.equal(await page.locator('.lesson-heading h1').innerText(),byId('api').title);
  });

  await group('API simulator returns 401 and 200, animates locally, and disposes pending work',async()=>{
    await go('#lesson/api');
    const key=page.locator('[data-api-key]');
    await key.focus();
    await page.keyboard.press('Space');
    assert.equal(await key.isChecked(),false);
    await page.locator('[data-api-send]').click();
    assert.equal(await page.locator('[data-api-send]').isDisabled(),true);
    await page.waitForFunction(()=>document.querySelector('[data-api-status]').textContent==='401 Unauthorized');
    assert.equal(JSON.parse(await page.locator('[data-api-response]').innerText()).error.code,'missing_api_key');
    assert.match(await page.locator('[data-api-explanation]').innerText(),/protect access/i);
    await key.check();
    await page.locator('[data-api-preset]').selectOption('actions');
    await page.locator('[data-api-send]').click();
    await page.waitForFunction(()=>document.querySelector('[data-api-status]').textContent==='200 OK');
    const response=JSON.parse(await page.locator('[data-api-response]').innerText());
    assert.match(response.output_text,/Maya.*\n.*Noah.*\n.*Priya/);
    assert.equal(response.usage.total_tokens,response.usage.input_tokens+response.usage.output_tokens);
    assert(response.usage.input_tokens>0&&response.usage.output_tokens>0);
    await page.evaluate(()=>{
      window.__detachedApi=document.querySelector('[data-micro-sandbox="api"]');
      document.querySelector('[data-api-send]').click();
      location.hash='lesson/tokens';
    });
    await page.locator('[data-token-input]').waitFor();
    await delay(1000);
    assert.match(await page.evaluate(()=>window.__detachedApi.querySelector('[data-api-status]').textContent),/Sending/,'Disposed request must not finish against detached content');
    await page.evaluate(()=>{delete window.__detachedApi;});
    await page.emulateMedia({reducedMotion:'reduce'});
    await go('#lesson/api-keys');
    assert.match(await page.locator('[data-micro-sandbox="api-keys"]').getAttribute('class'),/sandbox-reduced/);
    await page.locator('[data-api-send]').click();
    assert.equal(await page.locator('[data-api-status]').innerText(),'200 OK');
    const animation=await page.locator('.sandbox-packet').evaluate(node=>getComputedStyle(node).animationName);
    assert.equal(animation,'none');
    await page.emulateMedia({reducedMotion:'no-preference'});
  });

  await group('token splitter handles typed text, Unicode, empty input and markup safely',async()=>{
    await go('#lesson/tokens');
    const text='<img src=x onerror="window.badTokenInput=true"> café 👩‍💻';
    await page.locator('[data-token-input]').fill(text);
    const characterCount=Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(text)).length;
    assert.equal(Number(await page.locator('[data-character-count]').innerText()),characterCount);
    const pieces=page.locator('[data-token-pills] .sandbox-token');
    assert.equal(Number(await page.locator('[data-token-count]').innerText()),await pieces.count());
    const original=await pieces.evaluateAll(nodes=>nodes.map(node=>JSON.parse(node.title.replace(/^Piece \d+: /,''))).join(''));
    assert.equal(original,text,'Every typed character must survive splitting');
    assert.equal(await page.locator('[data-token-pills] img').count(),0);
    assert.equal(await page.evaluate(()=>Boolean(window.badTokenInput)),false);
    await page.locator('[data-token-input]').fill('');
    assert.equal(await page.locator('[data-character-count]').innerText(),'0');
    assert.equal(await page.locator('[data-token-count]').innerText(),'0');
    assert.equal(await pieces.count(),0);
  });

  await group('temperature and RAG examples respond to keyboard controls with honest evidence',async()=>{
    await go('#lesson/temperature');
    const slider=page.locator('[data-temperature-slider]');
    await slider.focus();
    await page.keyboard.press('End');
    assert.equal(await page.locator('[data-temperature-value]').innerText(),'1.0');
    assert.equal(await page.locator('[data-temperature-text]').innerText(),'Lettuce Tell You: Dispatches from the Dirt');
    await page.keyboard.press('Home');
    assert.equal(await page.locator('[data-temperature-value]').innerText(),'0.0');
    assert.equal(await page.locator('[data-temperature-text]').innerText(),'Community Garden News');
    for(const id of ['rag','hallucinations']) {
      await go(`#lesson/${id}`);
      assert.match(await page.locator('[data-rag-label]').innerText(),/Fabricated.*false/);
      assert.match(await page.locator('[data-rag-answer]').innerText(),/\$100/);
      await page.locator('[data-rag-toggle]').focus();
      await page.keyboard.press('Space');
      assert.equal(await page.locator('[data-rag-answer]').innerText(),await page.locator('[data-rag-evidence]').innerText());
      assert.match(await page.locator('[data-rag-evidence]').getAttribute('class'),/is-retrieved/);
      assert.match(await page.locator('[data-rag-answer]').innerText(),/\$40/);
      await page.keyboard.press('Space');
      assert.match(await page.locator('[data-rag-label]').innerText(),/Fabricated/);
    }
  });

  await group('lesson checks persist, retry works, and completion updates the map',async()=>{
    for(const id of ['api','prompt','system-prompts','api-keys','attention','pretraining','temperature','json','mcp']) {
      await go(`#lesson/${id}`);
      if(id!=='mcp') await page.getByRole('tab',{name:'Try & check'}).click();
      const lesson = byId(id);
      if(id==='api') {
        const wrong = (lesson.questions[0].answer+1)%3;
        await page.locator(`[name="practice-0"][value="${wrong}"]`).check();
        await page.locator('[data-check="0"]').click();
        assert.match(await page.locator('[data-question="0"] .feedback').innerText(),/useful distinction/i);
        assert(!(await stored('harbor-course-v1')).completed.includes(id));
        await page.locator('[data-retry="0"]').click();
      }
      for(let index=0;index<2;index++) {
        await page.locator(`[name="practice-${index}"][value="${lesson.questions[index].answer}"]`).check();
        await page.locator(`[data-check="${index}"]`).click();
      }
      assert.match(await page.locator('#mastery').innerText(),/Quick check complete/);
      await page.reload();
      if(id!=='mcp') await page.getByRole('tab',{name:'Try & check'}).click();
      assert.match(await page.locator('#mastery').innerText(),/Quick check complete/);
      const state=await stored('harbor-course-v1');
      assert(state.completed.includes(id));
      assert(lesson.questions.every((question,index)=>state.answers[id][index].choice===question.answer&&state.answers[id][index].checked));
    }
    await go('#map');
    assert.equal(await page.locator('.pipeline-node[href="#lesson/api"]').getAttribute('data-completed'),'true');
  });

  await group('expanded reviews submit correct scores and keep separate stored results',async()=>{
    for(const id of ['all','essentials']) {
      await go(id==='all'?'#exam':'#exam/essentials');
      const ids=id==='all'?lessons.map(lesson=>lesson.id):pathIds(id);
      for(let index=0;index<ids.length;index++) {
        await page.locator(`[data-exam-jump="${index}"]`).click();
        await page.locator(`[name="exam-answer"][value="${byId(ids[index]).exam.answer}"]`).check();
      }
      await page.locator('#submit-exam').click();
      assert.match(await page.locator('.exam-result').innerText(),new RegExp(`${ids.length} / ${ids.length} correct`));
      await page.reload();
      assert.equal(await page.locator('.review-card').count(),ids.length);
    }
    await go('#exam/build-app');
    assert.equal(await page.locator('.review-card').count(),pathIds('build-app').length);
    await page.locator('#reset-exam').click();
    await page.locator('#confirm-reset').click();
    const state=await stored('harbor-course-v1');
    assert.deepEqual(state.reviews['build-app'].answers,{});
    assert.equal(state.exam.submitted,true);
    assert.equal(state.reviews.essentials.submitted,true);
    assert.deepEqual(await stored('harbor-build-v1'),normalizedProject);
  });

  await group('mobile layouts keep lesson, map, review and project controls in bounds',async()=>{
    for(const width of [320,390]) {
      await page.setViewportSize({width,height:850});
      for(const hash of ['#home','#map','#reviews','#lesson/api','#lesson/tokens','#lesson/temperature','#lesson/rag','#lesson/hallucinations','#lesson/json','#lesson/mcp','#build','#build/idea','#build/review','#exam/build-app']) {
        await go(hash);
        await noOverflow(`${width}: ${hash}`);
      }
      await go('#lesson/api');
      await page.locator('.lesson-more > summary').focus();
      await page.keyboard.press('Space');
      await noOverflow(`${width}: expanded explanation`);
      await page.getByRole('tab',{name:'Understand'}).focus();
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.getByRole('tab',{name:'Watch it work'}).getAttribute('aria-selected'),'true');
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.getByRole('tab',{name:'Try & check'}).getAttribute('aria-selected'),'true');
      await noOverflow(`${width}: practice`);
    }
  });

  await mkdir(screenshots,{recursive:true});
  await page.setViewportSize({width:1440,height:1000});
  await go('#lesson/api');
  await page.getByRole('tab',{name:'Understand'}).click();
  await page.screenshot({path:`${screenshots}/api-desktop.png`,fullPage:true});
  await go('#map');
  await page.screenshot({path:`${screenshots}/map-desktop.png`,fullPage:true});
  await page.setViewportSize({width:390,height:850});
  await go('#lesson/api');
  await page.screenshot({path:`${screenshots}/api-mobile.png`,fullPage:true});
  await group('Bulgarian translates the interface, survives reload and switches back to English',async()=>{
    await page.setViewportSize({width:1280,height:900});
    await go('#lesson/tokens');
    const heading=()=>page.locator('.lesson-heading h1').innerText();
    assert.equal(await heading(),'Tokens');
    await page.locator('[data-lang="bg"]').click();
    await page.waitForFunction(()=>document.documentElement.lang==='bg');
    assert.match(await heading(),/[А-Яа-я]/);
    assert.match(await page.locator('#tab-understand').innerText(),/Разбери/);
    assert.match(await page.title(),/[А-Яа-я].* · Harbor$/);
    assert.equal((await stored('harbor-course-v1')).language,'bg');
    await page.reload();await page.waitForFunction(()=>document.documentElement.lang==='bg');
    assert.match(await heading(),/[А-Яа-я]/);
    assert.equal(await page.locator('[data-lang="bg"]').getAttribute('aria-pressed'),'true');
    await page.locator('[data-lang="en"]').click();
    await page.waitForFunction(()=>document.documentElement.lang==='en-US');
    assert.equal(await heading(),'Tokens');
    assert.match(await page.locator('#tab-understand').innerText(),/Understand/);
  });
  assert.deepEqual(errors,[],'Browser runtime and HTTP errors');
  assert.deepEqual(externalRequests,[],'Simulations must make no external calls');
  console.log(`Passed ${groups.length} browser groups; no runtime/HTTP errors or external requests. Screenshots: ${screenshots}`);
} finally {
  await browser?.close();
  server.kill('SIGTERM');
}
