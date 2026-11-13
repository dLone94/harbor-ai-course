// Optional design regression. Build first. Set HARBOR_PLAYWRIGHT_MODULE to an external
// Playwright module if it is not installed in this checkout; no production dependency.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {lessons} from '../course.js';
import {levels} from '../bughunt-data.js';
import {lessons as pythonLessons} from '../python/lessons.js';
import {reviewForPath} from '../learning.js';
const {chromium}=await import(process.env.HARBOR_PLAYWRIGHT_MODULE?pathToFileURL(process.env.HARBOR_PLAYWRIGHT_MODULE).href:'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const port=Number(process.env.HARBOR_DESIGN_PORT||4179),origin=`http://127.0.0.1:${port}`;
const screenshots=process.env.HARBOR_DESIGN_SCREENSHOTS||'/tmp/harbor-design-final';
const server=spawn(process.execPath,['scripts/serve.mjs'],{cwd:root,env:{...process.env,PORT:String(port)},stdio:'pipe'});
let serverOutput='',browser;server.stdout.on('data',chunk=>serverOutput+=chunk);server.stderr.on('data',chunk=>serverOutput+=chunk);
const groups=[],errors=[],externalRequests=[],contrastReport=[];
// HARBOR_DESIGN_ONLY=<part of a group name> runs just the matching groups while working on one screen.
const only=process.env.HARBOR_DESIGN_ONLY;
const group=async(name,run)=>{if(only&&!name.includes(only))return;await run();groups.push(name);console.log(`PASS ${name}`)};
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
try{
 for(let i=0;i<80;i++){if(server.exitCode!==null)throw Error(serverOutput);try{if((await fetch(origin)).ok)break}catch{}if(i===79)throw Error('Server not ready');await delay(100)}
 browser=await chromium.launch({executablePath:process.env.HARBOR_CHROMIUM||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const context=await browser.newContext({viewport:{width:1440,height:1000}});
 await context.route('**/*',route=>{if(new URL(route.request().url()).origin!==origin){externalRequests.push(route.request().url());return route.abort()}return route.continue()});
 const page=await context.newPage();page.setDefaultTimeout(8000);
 page.on('pageerror',error=>errors.push(`${page.url()}: ${error.stack||error.message}`));page.on('response',response=>{if(response.status()>=400)errors.push(`HTTP ${response.status()} ${response.url()}`)});
 const go=async hash=>{
  await page.goto(`${origin}/${hash}`);
  const id=hash.split('/')[1],title=hash.startsWith('#lesson/')?lessons.find(lesson=>lesson.id===id)?.title:hash.startsWith('#build/')?levels.find(level=>level.id===id)?.title:hash.startsWith('#python/')?pythonLessons.find(lesson=>lesson.id===id)?.title:hash==='#reviews'?'See what stuck.':hash.startsWith('#exam/')?reviewForPath(id).title:null;
  const selector=hash==='#home'?'.home':hash==='#map'?'.map-page':hash==='#build'?'.bh-map':hash.startsWith('#build/')?'.bh-page':hash==='#python'?'.py-home':hash.startsWith('#python/')?'.py-page':hash==='#reviews'||hash.startsWith('#exam/')?'.exam-page':'.lesson-shell';
  await page.waitForFunction(({hash,selector,title})=>location.hash===hash&&document.querySelector(`#main${selector}`)&&(!title||document.querySelector('#main h1')?.textContent.trim()===title),{hash,selector,title});
  await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('#main').count(),1,'Exactly one rendered route');
  assert.equal(await page.locator('.topbar').count(),1,'Exactly one global header');
 };
 const bounds=async label=>{const result=await page.evaluate(()=>({page:document.documentElement.scrollWidth,screen:innerWidth}));assert(result.page<=result.screen+1,`${label}: ${result.page}px exceeds ${result.screen}px`)};
 const scanContrast=async label=>{
  const failures=await page.evaluate(()=>{
   const rgba=value=>{const match=value.match(/[\d.]+/g);return match?[+match[0],+match[1],+match[2],match[3]===undefined?1:+match[3]]:[0,0,0,0]};
   const blend=(a,b)=>{const alpha=a[3]+b[3]*(1-a[3]);return alpha?[...a.slice(0,3).map((c,i)=>(c*a[3]+b[i]*b[3]*(1-a[3]))/alpha),alpha]:[0,0,0,0]};
   const light=c=>c.slice(0,3).map(n=>{n/=255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);
   const visible=node=>{const r=node.getBoundingClientRect(),style=getComputedStyle(node);return r.width>0&&r.height>0&&style.visibility!=='hidden'&&style.display!=='none'&&!node.closest('[hidden],[aria-hidden="true"],svg,canvas,button:disabled,input:disabled,select:disabled,dialog:not([open])')};
   const out=[];
   for(const node of document.querySelectorAll('p,h1,h2,h3,h4,span,strong,small,label,button,a,summary,legend,dt,dd,input,select,textarea')){
    if(!visible(node)||node.matches('input[type=radio],input[type=checkbox],input[type=range],input[type=hidden]'))continue;
    const text=[...node.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE).map(n=>n.textContent).join('').trim()||(['INPUT','TEXTAREA','SELECT'].includes(node.tagName)?node.value:'');
    if(!text||node.classList.contains('sr-only'))continue;
    let background=[0,0,0,0],opacity=1,gradient=false;
    for(let ancestor=node;ancestor;ancestor=ancestor.parentElement){const style=getComputedStyle(ancestor);opacity*=Number(style.opacity);if(style.backgroundImage!=='none')gradient=true;background=blend(background,rgba(style.backgroundColor));}
    if(opacity<.99||gradient)continue;
    if(background[3]<1)background=blend(background,[255,255,255,1]);
    const style=getComputedStyle(node),color=blend(rgba(style.color),background),l1=light(color),l2=light(background),ratio=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
    const large=parseFloat(style.fontSize)>=24||(parseFloat(style.fontSize)>=18.66&&parseFloat(style.fontWeight)>=700),minimum=large?3:4.5;
    if(ratio+.02<minimum)out.push({tag:node.tagName,class:node.className,text:text.slice(0,95),ratio:Math.round(ratio*100)/100,minimum,color:style.color,background:background.map(Math.round)});
   }
   return out;
  });
  contrastReport.push({label,failures});
 };
 await mkdir(screenshots,{recursive:true});
 await group('homepage voyage walks four steps, respects reduced motion and disposes cleanly',async()=>{
  await go('#home');
  const hero=page.locator('.voyage');assert.equal(await hero.count(),1);
  await page.waitForFunction(()=>document.querySelectorAll('.voyage .voyage-lab').length>0||document.querySelector('.voyage--static'));
  assert.equal(await hero.evaluate(node=>node.classList.contains('voyage--static')),false,'WebGL voyage should start in the test browser');
  assert.equal(await hero.locator('.voyage-dot').count(),4);
  assert.equal(await page.locator('#main h1').count(),1,'Home keeps a single h1');
  assert.equal(await page.evaluate(()=>document.body.classList.contains('has-voyage')),true);
  const titles=[];
  for(let i=0;i<4;i++){
   const button=hero.locator(`.voyage-dot[data-voyage-go="${i}"]`);await button.focus();await page.keyboard.press('Enter');
   await page.waitForFunction(step=>document.querySelector('.voyage')?.dataset.step===step,String(i));
   assert.equal(await button.getAttribute('aria-current'),'step');
   titles.push(await hero.locator(`[data-voyage-beat="${i}"] .voyage-title`).textContent());
  }
  assert.equal(new Set(titles).size,4);
  const lessonLinks=await hero.locator('a[href^="#lesson/"]').evaluateAll(nodes=>nodes.map(node=>node.hash));
  assert(lessonLinks.length>lessons.length,'Voyage links the opening lesson, two step lessons and every lesson in the space');
  for(const href of lessonLinks)assert(lessons.some(lesson=>href===`#lesson/${lesson.id}`),href);
  // A typed question replaces the example: its pieces become the tiles, and the example comes back on request.
  await hero.locator('.voyage-dot[data-voyage-go="0"]').click();await page.waitForFunction(()=>document.querySelector('.voyage')?.dataset.step==='0');
  assert.equal(await hero.getAttribute('data-question'),'example');
  await hero.locator('#voyage-question').fill('Why is <b>sky</b> blue?');await hero.locator('#voyage-question').press('Enter');
  await page.waitForFunction(()=>document.querySelector('.voyage')?.dataset.question==='typed',null,{timeout:30000});
  assert.equal((await hero.locator('.voyage-tile-word').allTextContents()).join(''),'Whyis<b>sky</b>blue?','Typed text is shown as text, never as markup');
  assert.equal(await hero.locator('.voyage-labels b').count(),0);
  assert.equal(await page.locator('#main h1').count(),1);
  await hero.locator('[data-voyage-reset]').click();
  await page.waitForFunction(()=>document.querySelector('.voyage')?.dataset.question==='example',null,{timeout:30000});
  assert.equal((await hero.locator('.voyage-tile-word').allTextContents()).join(' '),'How does AI actually work ?');
  const tour=hero.locator('[data-voyage-tour]');await tour.click();assert.equal(await tour.getAttribute('aria-pressed'),'true');
  await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>document.querySelector('.voyage')?.dataset.reduced==='true');
  assert.equal(await tour.getAttribute('aria-pressed'),'false','Reduced motion stops the tour');assert.equal(await tour.isVisible(),false);
  await hero.locator('.voyage-dot[data-voyage-go="1"]').click();await page.waitForFunction(()=>document.querySelector('.voyage')?.dataset.step==='1');
  await hero.locator('[data-voyage-beat="1"] a.voyage-link').click();await page.waitForURL('**/#lesson/tokens');
  await page.waitForFunction(()=>!document.body.classList.contains('has-voyage'),null,{timeout:5000}).catch(()=>assert.fail('Leaving home removes the header overlay'));
  await go('#home');await page.evaluate(()=>{window.__oldVoyage=document.querySelector('.voyage');location.hash='map'});await page.locator('.pipeline-stage').first().waitFor();
  const before=await page.evaluate(()=>scrollY);
  await page.evaluate(()=>window.__oldVoyage.querySelector('.voyage-dot[data-voyage-go="3"]').click());
  assert.equal(await page.evaluate(()=>scrollY),before,'Disposed voyage buttons must not scroll another page');
  await page.evaluate(()=>delete window.__oldVoyage);await page.emulateMedia({reducedMotion:'no-preference'});
 });
 await group('page titles form from particles, stay readable, follow new headings and respect reduced motion',async()=>{
  await go('#lesson/tokens');
  const title=page.locator('#main h1');await page.locator('.spark-canvas').waitFor({state:'attached'});
  assert.equal(await title.textContent(),'Tokens','The real heading keeps its text');
  await page.waitForFunction(()=>{const h=document.querySelector('#main h1');return h.classList.contains('spark-title')&&!h.classList.contains('is-forming')},null,{timeout:30000});
  assert.equal(await page.locator('.spark-canvas').count(),1);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'The particle layer never widens the page');
  await go('#build/double-add');await page.locator('.spark-canvas').waitFor({state:'attached'});
  assert.equal(await page.locator('.spark-canvas').count(),1,'Leaving a page removes its particle layer');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await go('#home');assert.equal(await page.locator('.spark-canvas').count(),0,'Home has the voyage instead');
  await page.emulateMedia({reducedMotion:'reduce'});await go('#map');await page.locator('#main h1').waitFor();
  assert.equal(await page.locator('.spark-canvas').count(),0);assert.equal(await page.locator('#main h1.is-forming').count(),0);
  await page.emulateMedia({reducedMotion:'no-preference'});
 });
 await group('live layer: blocks rise in, the mouse draws an unbroken ribbon, cards lean, presses spark without blocking clicks, and reduced motion turns it off',async()=>{
  await go('#reviews');
  const layer=page.locator('#live-layer');assert.equal(await layer.count(),1);assert.equal(await layer.getAttribute('aria-hidden'),'true');
  assert.equal(await layer.evaluate(node=>getComputedStyle(node).pointerEvents),'none','The layer never takes clicks');
  await page.waitForFunction(()=>document.querySelectorAll('#main .live-rise').length>0,null,{timeout:15000});
  await page.locator('.topbar nav a[href="#map"]').click();await page.waitForURL('**/#map');
  await page.waitForFunction(()=>document.querySelectorAll('#main .live-rise').length>0,null,{timeout:15000});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  // The mouse ribbon: the drawing surface stays small on any screen, and the light is one unbroken
  // line even when the mouse jumps 60 pixels between two reports.
  assert(await layer.evaluate(node=>node.width*node.height<=2.6e6&&node.width<=innerWidth*1.5+1),'The layer keeps a modest drawing surface');
  await go('#reviews');
  const gaps=await layer.evaluate(async node=>{
   const move=x=>window.dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',clientX:x,clientY:6,bubbles:true}));
   [300,360,420,480].forEach(move);await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
   const scale=node.width/innerWidth,pen=node.getContext('2d'),y=Math.round(6*scale);let dark=0;
   for(let x=Math.round(310*scale);x<Math.round(470*scale);x++){const column=pen.getImageData(x,Math.max(0,y-3),1,7).data;let on=false;for(let i=3;i<column.length;i+=4)if(column[i]>10)on=true;if(!on)dark++;}
   return dark;
  });
  assert.equal(gaps,0,'The ribbon has no gaps between two reports of a fast mouse');
  await page.mouse.move(700,5);
  const card=page.locator('#main .review-card').first();
  if(await card.count()){const box=await card.boundingBox();await page.mouse.move(box.x+box.width*.3,box.y+box.height*.4);await page.waitForFunction(()=>document.querySelector('#main .review-card').classList.contains('is-leaning'),null,{timeout:5000});
   assert.equal(await card.evaluate(node=>getComputedStyle(node).transitionProperty.includes('transform')),false,'The lean is eased frame by frame, not by a restarted transition');
   await page.mouse.move(5,5);await page.waitForFunction(()=>!document.querySelector('#main .review-card').classList.contains('is-leaning'),null,{timeout:8000});}
  await go('#map');
  await page.emulateMedia({reducedMotion:'reduce'});await go('#reviews');await page.locator('#main h1').waitFor();
  assert.equal(await page.locator('#main .live-rise').count(),0,'Nothing rises with reduced motion');
  assert.equal(await layer.evaluate(node=>getComputedStyle(node).display),'none');
  await page.emulateMedia({reducedMotion:'no-preference'});
 });
 await group('Build with AI, How it fits and Reviews have their own backdrop; lessons and Home keep the neural field',async()=>{
  for(const hash of ['#build','#map','#reviews']){await go(hash);assert.equal(await page.evaluate(()=>document.body.hasAttribute('data-backdrop')),true,`${hash} shows a backdrop`);assert.equal(await page.locator('.backdrop-canvas').evaluate(node=>getComputedStyle(node).pointerEvents),'none');}
  assert.equal(await page.locator('#neural-field .backdrop-canvas').count(),1);
  for(const hash of ['#lesson/tokens','#home']){await go(hash);assert.equal(await page.evaluate(()=>document.body.hasAttribute('data-backdrop')),false,`${hash} keeps the neural field`);}
 });
 await group('homepage navigation, featured links, catalog search and chapter filters remain useful',async()=>{
  await go('#home');
  assert.equal(await page.locator('.topbar nav a').count(),4);
  assert.equal(await page.locator('.lesson-link').count(),lessons.length);
  const featureLinks=await page.locator('.home a[href^="#lesson/"]').evaluateAll(nodes=>nodes.map(node=>node.hash.split('?')[0]));
  assert(featureLinks.length>lessons.length,'Home should expose intentional entry points beyond the catalog');
  for(const href of featureLinks)assert(lessons.some(lesson=>href===`#lesson/${lesson.id}`),href);
  await page.locator('#search').fill('tokenization');assert.equal(await page.locator('.lesson-link[href="#lesson/tokens"]').count(),1);
  await page.locator('#search').fill('');await page.locator('[data-topic="2"]').click();
  const selected=await page.locator('.lesson-link').evaluateAll(nodes=>nodes.map(node=>node.hash.split('/')[1]));
  assert.deepEqual(selected.sort(),lessons.filter(lesson=>lesson.chapter===2).map(lesson=>lesson.id).sort());
  await page.locator('[data-topic="-1"]').click();assert.equal(await page.locator('.lesson-link').count(),lessons.length);
 });
 await group('all major screens and Bug Hunt levels fit phone, tablet and desktop widths',async()=>{
  await page.evaluate(ids=>localStorage.setItem('harbor-bughunt-v1',JSON.stringify({version:1,started:true,last:ids[0],stars:Object.fromEntries(ids.map(id=>[id,3]))})),levels.map(level=>level.id));await page.reload();
  for(const width of [320,390,768,1440]){
   await page.setViewportSize({width,height:width>1000?1000:844});
   for(const [name,hash] of [['home','#home'],['api','#lesson/api'],['tokens','#lesson/tokens'],['mcp','#lesson/mcp'],['map','#map'],['build','#build'],['reviews','#reviews'],['exam','#exam/essentials']]){
    await go(hash);await bounds(`${width}: ${hash}`);if(width===390||width===1440){await page.mouse.move(0,0);if(['home','api','map'].includes(name))await page.screenshot({path:`${screenshots}/${name}-${width}-viewport.png`});await page.screenshot({path:`${screenshots}/${name}-${width}.png`,fullPage:true});}
    if(width===1440)await scanContrast(name);
   }
   for(const level of levels){await go(`#build/${level.id}`);await bounds(`${width}: level ${level.id}`);if(width===1440)await scanContrast(`level-${level.id}`)}
   await go('#lesson/api');await page.locator('.lesson-more > summary').click();await bounds(`${width}: expanded explanation`);
   if(width===1440)await scanContrast('expanded-api');
   await page.getByRole('tab',{name:'Try & check'}).click();await bounds(`${width}: practice`);
  }
 });
 await group('answers, feedback and dialogs remain operable and readable in the new palette',async()=>{
  await page.setViewportSize({width:1440,height:1000});await go('#lesson/api');await page.getByRole('tab',{name:'Try & check'}).click();
  const lesson=lessons.find(item=>item.id==='api');await page.locator(`[name="practice-0"][value="${(lesson.questions[0].answer+1)%3}"]`).check();await page.locator('[data-check="0"]').click();await scanContrast('incorrect-feedback');
  await page.locator('[data-retry="0"]').click();await page.locator(`[name="practice-0"][value="${lesson.questions[0].answer}"]`).check();await page.locator('[data-check="0"]').click();await scanContrast('correct-feedback');
  await page.locator('#reset-all').click();assert.equal(await page.locator('#reset-dialog').isVisible(),true);await scanContrast('reset-dialog');await page.locator('#cancel-reset').click();assert.equal(await page.locator('#reset-dialog').isVisible(),false);
  await go('#build/double-add');await page.locator('[data-project-term]').first().click();assert.equal(await page.locator('#project-term-dialog').isVisible(),true);await scanContrast('project-term-dialog');await page.locator('#close-project-term').click();
 });
 await group('Bug Hunt: find the bug, a weak report costs a star, a partial fix must be caught, and stars are saved',async()=>{
  await page.setViewportSize({width:1440,height:1000});
  await page.evaluate(()=>localStorage.removeItem('harbor-bughunt-v1'));await page.reload();
  await go('#build');
  assert.equal(await page.locator('.bh-tile.is-open').count(),1,'Only the first level is open');
  await go('#build/empty-add');
  assert.match(await page.locator('.bh-locked').innerText(),/Finish the level before this one/);
  await bounds('locked level');await scanContrast('bughunt-locked-level');
  const add=async title=>{await page.locator('#bh-app-host [data-act-form="add"] [name="value"]').fill(title);await page.locator('#bh-app-host [data-act-form="add"] button').click()};
  const stars=()=>page.locator('.bh-hud .bh-stars').getAttribute('aria-label');
  await go('#build/double-add');
  await add('Buy milk');
  await page.locator('.bh-msg-found').waitFor();
  assert.equal(await page.locator('#bh-app-host .bh-list li').count(),2,'The bug shows two tasks');
  // The pointer is still on Add: let its hover fade out so the scan never lands mid-transition.
  await page.mouse.move(0,0);await page.waitForTimeout(400);
  await scanContrast('bughunt-report');
  const first=levels[0],weak=first.reports.findIndex(report=>!report.good),good=first.reports.findIndex(report=>report.good);
  await page.locator(`[data-report="${weak}"]`).click();
  assert.equal(await stars(),'2 of 3 stars','A report the AI cannot use costs a star');
  assert.equal(await page.locator(`[data-report="${weak}"]`).isDisabled(),true);
  await page.locator(`[data-report="${good}"]`).click();
  assert.equal(await page.locator('[data-ship]').isDisabled(),true,'Test before deciding');
  await add('Buy milk');
  assert.equal(await page.locator('#bh-app-host .bh-list li').count(),1,'The fixed app adds one task');
  await page.locator('[data-ship]').click();
  await page.locator('.bh-done').waitFor();
  await scanContrast('bughunt-done');
  assert.equal((await page.evaluate(()=>JSON.parse(localStorage.getItem('harbor-bughunt-v1')))).stars['double-add'],2);
  await go('#build/empty-add');
  await add('');
  await page.locator('.bh-msg-found').waitFor();
  await page.locator(`[data-report="${levels[1].reports.findIndex(report=>report.good)}"]`).click();
  await add('   ');
  assert.match(await page.locator('#bh-app-host .bh-list').innerText(),/\(no name\)/,'The first fix still lets a blank task through');
  await page.locator('[data-ship]').click();
  assert.match(await page.locator('.bh-log').innerText(),/only spaces/,'Shipping a partial fix brings the user back');
  await add('');await page.locator('[data-ship]').click();
  await page.locator('.bh-done').waitFor();
  assert.equal(await page.locator('.bh-done .bh-stars').getAttribute('aria-label'),'2 of 3 stars');
  await go('#build');
  assert.match(await page.locator('.bh-score').innerText(),/4 \/ 36/);
 });
 await group('Learn Python: an idea is stepped through line by line, a guess is checked, written code is run and compared, and progress is saved',async()=>{
  await go('#home');
  await page.evaluate(()=>localStorage.removeItem('harbor-python-v1'));await page.reload();
  for(const width of [320,390,1440]){
   await page.setViewportSize({width,height:width>1000?1000:844});
   await go('#python');await bounds(`${width}: python lessons`);
   await go('#python/print');await bounds(`${width}: python learn step`);
  }
  await scanContrast('python-learn');
  // Piece by piece: the box explains every part of a line, and follows the line that is tapped.
  assert.deepEqual(await page.locator('.py-piece-list dt').allInnerTexts(),['print','( )','"Hello!"']);
  assert.match(await page.locator('.py-piece-list dd').first().innerText(),/instruction for showing something/);
  await page.locator('.py-listing li[data-line="2"]').click();
  assert.match(await page.locator('.py-pieces .py-label').innerText(),/Line 2, piece by piece/i);
  assert.match(await page.locator('.py-piece-list dt').last().innerText(),/I am learning Python/);
  // Step through the example: each press runs one line, says what it did and shows the output so far.
  await page.locator('.py-lab [data-step]').click();
  await page.locator('[data-next]').click();
  assert.equal(await page.locator('.py-listing .is-active .py-num').innerText(),'1');
  assert.match(await page.locator('.py-pieces .py-label').innerText(),/Line 1, piece by piece/i,'While stepping, the pieces of the line that just ran are shown');
  assert.match(await page.locator('.py-told').first().innerText(),/Shows\s+Hello!\s+in the output/);
  assert.equal(await page.locator('.py-output span').count(),1);
  await scanContrast('python-stepping');
  await page.locator('[data-next]').click();
  assert.match(await page.locator('.py-live').innerText(),/The program is finished/i);
  await page.locator('[data-prev]').click();
  assert.equal(await page.locator('.py-output span').count(),1,'Back one line takes the output back too');
  // A "what does it print" question: a wrong answer asks to read again, the right one explains why.
  await page.locator('.py-nav [data-go]').last().click();
  await page.locator('.py-options').waitFor();
  assert.equal(await page.locator('.py-lab [data-step]').count(),0,'The code cannot be run before answering');
  await page.locator('[data-option="1"]').click();
  assert.match(await page.locator('.py-miss').innerText(),/Not that one/i);
  await page.locator('[data-option="0"]').click();
  assert.match(await page.locator('.py-feedback').innerText(),/Correct/i);
  assert.equal(await page.locator('.py-lab [data-step]').count(),1,'After answering, the code can be run to check');
  await scanContrast('python-predict');
  // An exercise: nothing printed, a small slip, a mistake with its line, then the right answer.
  await page.locator('.py-nav [data-go]').last().click();
  await page.locator('#py-code').waitFor();
  // The particle title redraws itself a moment after the window changes size.
  const resized=async width=>{await page.setViewportSize({width,height:844});await page.waitForTimeout(500)};
  for(const width of [320,1440]){await resized(width);await bounds(`${width}: python write step`)}
  await page.locator('[data-check]').click();
  assert.match(await page.locator('.py-verdict').innerText(),/printed nothing/i);
  await page.locator('#py-code').fill('print("Good morning")\nprint("time to code")');
  await page.locator('[data-check]').click();
  assert.match(await page.locator('.py-verdict').innerText(),/capital and small letters/i);
  // While typing, the box explains the line the cursor is on.
  assert.match(await page.locator('.py-pieces .py-label').innerText(),/Line 2, piece by piece/i);
  assert.deepEqual(await page.locator('.py-piece-list dt').allInnerTexts(),['print','( )','"time to code"']);
  assert.equal(await page.locator('.py-rows .py-cell.is-changed').count(),2,'The line that differs is marked on both sides');
  assert.match(await page.locator('.py-rows .is-changed mark').first().innerText(),/^t$/,'and the letter that differs inside it');
  // A line that was not printed is named, with its number.
  await page.locator('#py-code').fill('print("Time to code")');
  await page.locator('[data-check]').click();
  assert.match(await page.locator('.py-verdict').innerText(),/One line is missing from your output\. Line\s+1\s+should be:\s+Good morning/);
  assert.equal(await page.locator('.py-rows .py-cell.is-empty').count(),1);
  assert.match(await page.locator('.py-sample-box figcaption').innerText(),/must print exactly these 2 lines/);
  await page.locator('#py-code').fill('print("Good morning")\nprint("time to code")');
  await page.locator('[data-check]').click();
  await bounds('python compare');await scanContrast('python-compare');
  await page.locator('#py-code').fill('print("Good morning")\nprnt("Time to code")');
  await page.locator('[data-check]').click();
  assert.match(await page.locator('.py-error').innerText(),/Python stopped on line 2[\s\S]*Did you mean “print”/i);
  assert.equal(await page.locator('.py-gutter .is-error').innerText(),'2');
  await scanContrast('python-error');
  // A mistake in how the code is written is found before anything runs, and the page says so.
  await page.locator('#py-code').fill('print("Good morning")\nprint("Time to code"');
  await page.locator('[data-check]').click();
  assert.match(await page.locator('.py-error').innerText(),/no line has run yet/i);
  await page.locator('[data-hint]').click();
  assert.equal(await page.locator('.py-hints li').count(),1);
  assert.equal(await page.locator('[data-solution]').count(),1,'After two failed tries a solution is offered');
  // The code typed is kept across a reload, even right after typing.
  // Curly quotes, as phone and Mac keyboards type them, are turned into the plain ones Python reads.
  await page.locator('#py-code').fill('print(“Good morning”)\nprint(‘Time to code’)');
  assert.equal(await page.locator('#py-code').inputValue(),'print("Good morning")\nprint(\'Time to code\')');
  await page.locator('#py-code').fill('');await page.locator('#py-code').pressSequentially('print(“Good morning”)');
  await page.locator('#py-code').press('Enter');await page.locator('#py-code').pressSequentially('print("Time to code")');
  assert.equal(await page.locator('#py-code').inputValue(),'print("Good morning")\nprint("Time to code")');
  await page.reload();await page.locator('#py-code').waitFor();
  assert.equal(await page.locator('#py-code').inputValue(),'print("Good morning")\nprint("Time to code")');
  await page.locator('[data-check]').click();
  assert.match(await page.locator('.py-verdict.is-good').innerText(),/Correct/i);
  await scanContrast('python-correct');
  assert.deepEqual((await page.evaluate(()=>JSON.parse(localStorage.getItem('harbor-python-v1')))).done.print,[0,1,2]);
  // A program with variables shows its memory; one that asks a question lets the learner type the answer.
  await go('#home');
  await page.evaluate(()=>localStorage.removeItem('harbor-python-v1'));
  await go('#python/input');
  await page.locator('.py-lab [data-run]').click();
  await page.locator('#py-answer').fill('Mira');await page.locator('.py-ask button').click();
  assert.match(await page.locator('.py-output').innerText(),/Mira/);
  assert.match(await page.locator('.py-memory').innerText(),/'Mira'[\s\S]*text/);
  for(const width of [320,1440]){await resized(width);await bounds(`${width}: python memory`)}
  await scanContrast('python-memory');
  // Every lesson ends with a practice set: short programs typed from scratch, with no button that fills in the answer.
  await go('#python/print');
  assert.equal(await page.locator('.py-steps .py-dot.is-practice').count(),5);
  await page.locator('.py-steps .py-dot.is-practice').first().click();
  assert.match(await page.locator('.py-kind').innerText(),/Practice/i);
  for(const width of [320,1440]){await resized(width);await bounds(`${width}: python practice step`)}
  await page.locator('[data-check]').click();await page.locator('[data-check]').click();
  await page.locator('[data-solution]').click();
  assert.equal(await page.locator('.py-solution').count(),1);
  assert.equal(await page.locator('[data-use-solution]').count(),0,'A practice step is typed by the learner');
  await scanContrast('python-practice');
  // The piece-by-piece box can be hidden, and stays hidden.
  await page.locator('.py-pieces [data-pieces]').click();
  assert.equal(await page.locator('.py-piece-list').count(),0);
  await page.reload();await page.locator('.py-lab').waitFor();
  assert.equal(await page.locator('.py-piece-list').count(),0);
  await page.locator('.py-pieces [data-pieces]').click();
  assert.equal(await page.locator('.py-piece-list').count(),1);
  // Math help: a step with numbers works its sums out in small steps. A question keeps them back until it is answered.
  await go('#python/numbers');
  await page.locator('.py-steps [data-go="4"]').click();
  assert.match(await page.locator('.py-math').innerText(),/Math help/i);
  assert(await page.locator('.py-math-steps li').count()>=3,'The sums of the exercise are worked out');
  assert.match(await page.locator('.py-math-steps').innerText(),/2 × 60 = 120/);
  await page.locator('.py-math-idea summary').first().click();
  for(const width of [320,1440]){await resized(width);await bounds(`${width}: python math help`)}
  await scanContrast('python-math');
  await page.locator('.py-steps [data-go="1"]').click();
  assert.equal(await page.locator('.py-math-steps').count(),0,'The worked sums would give the answer away');
  assert(await page.locator('.py-math-idea').count()>=1);
  await page.locator('[data-option="0"]').click();
  assert(await page.locator('.py-math-steps li').count()>=2,'After answering, the sums are shown');
  // The summary lists what the lesson taught and which steps are still open.
  await page.locator('.py-steps [data-go]').last().click();
  assert.match(await page.locator('.py-summary').innerText(),/What this lesson taught/i);
  await bounds('python summary');await scanContrast('python-summary');
 });
 const preview=await context.newPage();await preview.goto(`${origin}/#home`);await preview.evaluate(()=>localStorage.clear());await preview.reload();await preview.locator('.voyage').waitFor();await preview.evaluate(()=>document.fonts.ready);
 await preview.emulateMedia({reducedMotion:'reduce'});await preview.waitForFunction(()=>document.querySelector('.voyage')?.dataset.reduced==='true',null,{timeout:30000});
 for(const [name,width,height] of [['desktop',1440,1000],['mobile',390,1250]]){await preview.setViewportSize({width,height});await preview.screenshot({path:`${screenshots}/preview-${name}.png`})}await preview.close();
 await writeFile(`${screenshots}/contrast-report.json`,JSON.stringify(contrastReport,null,2));
 await writeFile(`${screenshots}/runtime-report.json`,JSON.stringify({errors,externalRequests},null,2));
 assert.deepEqual(errors,[],'No browser/runtime errors');assert.deepEqual(externalRequests,[],'No remote calls/assets');
 const contrastFailures=contrastReport.flatMap(report=>report.failures.map(failure=>({...failure,route:report.label})));
 console.log(`Contrast findings: ${contrastFailures.length}; report ${screenshots}/contrast-report.json`);
 assert.equal(contrastFailures.length,0,'Visible interface text must meet WCAG AA contrast; inspect report for exact selectors');
 console.log(`Passed ${groups.length} design groups. Screenshots: ${screenshots}`);
}finally{await browser?.close();server.kill('SIGTERM')}
