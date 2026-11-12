// Optional design regression. Build first. Set HARBOR_PLAYWRIGHT_MODULE to an external
// Playwright module if it is not installed in this checkout; no production dependency.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {lessons} from '../course.js';
import {missions} from '../project-data.js';
import {reviewForPath} from '../learning.js';
const {chromium}=await import(process.env.HARBOR_PLAYWRIGHT_MODULE?pathToFileURL(process.env.HARBOR_PLAYWRIGHT_MODULE).href:'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const port=Number(process.env.HARBOR_DESIGN_PORT||4179),origin=`http://127.0.0.1:${port}`;
const screenshots=process.env.HARBOR_DESIGN_SCREENSHOTS||'/tmp/harbor-design-final';
const server=spawn(process.execPath,['scripts/serve.mjs'],{cwd:root,env:{...process.env,PORT:String(port)},stdio:'pipe'});
let serverOutput='',browser;server.stdout.on('data',chunk=>serverOutput+=chunk);server.stderr.on('data',chunk=>serverOutput+=chunk);
const groups=[],errors=[],externalRequests=[],contrastReport=[];
const group=async(name,run)=>{await run();groups.push(name);console.log(`PASS ${name}`)};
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
  const id=hash.split('/')[1],title=hash.startsWith('#lesson/')?lessons.find(lesson=>lesson.id===id)?.title:hash.startsWith('#build/')?missions.find(mission=>mission.id===id)?.title:hash==='#reviews'?'See what you remember.':hash.startsWith('#exam/')?reviewForPath(id).title:null;
  const selector=hash==='#home'?'.home':hash==='#map'?'.map-page':hash==='#build'?'.project-page':hash.startsWith('#build/')?'.project-shell':hash==='#reviews'||hash.startsWith('#exam/')?'.exam-page':'.lesson-shell';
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
  const tour=hero.locator('[data-voyage-tour]');await tour.click();assert.equal(await tour.getAttribute('aria-pressed'),'true');
  await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>document.querySelector('.voyage')?.dataset.reduced==='true');
  assert.equal(await tour.getAttribute('aria-pressed'),'false','Reduced motion stops the tour');assert.equal(await tour.isVisible(),false);
  await hero.locator('.voyage-dot[data-voyage-go="1"]').click();await page.waitForFunction(()=>document.querySelector('.voyage')?.dataset.step==='1');
  await hero.locator('[data-voyage-beat="1"] a.voyage-link').click();await page.waitForURL('**/#lesson/tokens');
  assert.equal(await page.evaluate(()=>document.body.classList.contains('has-voyage')),false,'Leaving home removes the header overlay');
  await go('#home');await page.evaluate(()=>{window.__oldVoyage=document.querySelector('.voyage');location.hash='map'});await page.locator('.pipeline-stage').first().waitFor();
  const before=await page.evaluate(()=>scrollY);
  await page.evaluate(()=>window.__oldVoyage.querySelector('.voyage-dot[data-voyage-go="3"]').click());
  assert.equal(await page.evaluate(()=>scrollY),before,'Disposed voyage buttons must not scroll another page');
  await page.evaluate(()=>delete window.__oldVoyage);await page.emulateMedia({reducedMotion:'no-preference'});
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
 await group('all major screens and project phases fit phone, tablet and desktop widths',async()=>{
  for(const width of [320,390,768,1440]){
   await page.setViewportSize({width,height:width>1000?1000:844});
   for(const [name,hash] of [['home','#home'],['api','#lesson/api'],['tokens','#lesson/tokens'],['mcp','#lesson/mcp'],['map','#map'],['build','#build'],['reviews','#reviews'],['exam','#exam/essentials']]){
    await go(hash);await bounds(`${width}: ${hash}`);if(width===390||width===1440){await page.mouse.move(0,0);if(['home','api','map'].includes(name))await page.screenshot({path:`${screenshots}/${name}-${width}-viewport.png`});await page.screenshot({path:`${screenshots}/${name}-${width}.png`,fullPage:true});}
    if(width===1440)await scanContrast(name);
   }
   for(const mission of missions){await go(`#build/${mission.id}`);for(const phase of ['goal','watch','try','check']){await page.locator(`[data-phase="${phase}"]`).click();await bounds(`${width}: project ${mission.id}/${phase}`);if(width===1440)await scanContrast(`project-${mission.id}-${phase}`)}}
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
  await go('#build/idea');await page.locator('[data-project-term]').first().click();assert.equal(await page.locator('#project-term-dialog').isVisible(),true);await scanContrast('project-term-dialog');await page.locator('#close-project-term').click();
 });
 await group('a queued animation frame cannot rewind a replay below its first project step',async()=>{
  await go('#build/idea');await page.locator('[data-phase="goal"]').click();
  await page.evaluate(()=>{
   const clock={request:window.requestAnimationFrame,cancel:window.cancelAnimationFrame,callbacks:new Map(),id:0};
   window.__watchClock=clock;
   window.requestAnimationFrame=callback=>{const id=++clock.id;clock.callbacks.set(id,callback);return id};
   window.cancelAnimationFrame=id=>clock.callbacks.delete(id);
  });
  try{
   await page.locator('[data-phase="watch"]').click();
   await page.evaluate(()=>{const clock=window.__watchClock;clock.queuedAt=performance.now();document.querySelector('#project-replay').click()});
   await page.evaluate(()=>{const clock=window.__watchClock,[id,callback]=[...clock.callbacks][0];clock.callbacks.delete(id);callback(clock.queuedAt-1)});
   assert.equal(await page.locator('#project-step-title').innerText(),missions[0].steps[0].title);
   assert.equal(await page.locator('#project-watch-scene').getAttribute('data-progress'),'0.000');
   await page.locator('[data-watch-step="2"]').click();assert.equal(await page.locator('#project-step-title').innerText(),missions[0].steps[2].title);
   await page.locator('[data-phase="goal"]').click();
  }finally{await page.evaluate(()=>{const clock=window.__watchClock;window.requestAnimationFrame=clock.request;window.cancelAnimationFrame=clock.cancel;delete window.__watchClock})}
 });
 const preview=await context.newPage();await preview.goto(`${origin}/#home`);await preview.evaluate(()=>localStorage.clear());await preview.reload();await preview.locator('.voyage').waitFor();await preview.evaluate(()=>document.fonts.ready);
 await preview.emulateMedia({reducedMotion:'reduce'});await preview.waitForFunction(()=>document.querySelector('.voyage')?.dataset.reduced==='true');
 for(const [name,width,height] of [['desktop',1440,1000],['mobile',390,1250]]){await preview.setViewportSize({width,height});await preview.screenshot({path:`${screenshots}/preview-${name}.png`})}await preview.close();
 await writeFile(`${screenshots}/contrast-report.json`,JSON.stringify(contrastReport,null,2));
 await writeFile(`${screenshots}/runtime-report.json`,JSON.stringify({errors,externalRequests},null,2));
 assert.deepEqual(errors,[],'No browser/runtime errors');assert.deepEqual(externalRequests,[],'No remote calls/assets');
 const contrastFailures=contrastReport.flatMap(report=>report.failures.map(failure=>({...failure,route:report.label})));
 console.log(`Contrast findings: ${contrastFailures.length}; report ${screenshots}/contrast-report.json`);
 assert.equal(contrastFailures.length,0,'Visible interface text must meet WCAG AA contrast; inspect report for exact selectors');
 console.log(`Passed ${groups.length} design groups. Screenshots: ${screenshots}`);
}finally{await browser?.close();server.kill('SIGTERM')}
