// Optional design regression. Build first. Set HARBOR_PLAYWRIGHT_MODULE to an external
// Playwright module if it is not installed in this checkout; no production dependency.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {lessons} from '../course.js';
import {levels} from '../bughunt-data.js';
import {levels as trailLevels} from '../pytrail-data.js';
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
  const id=hash.split('/')[1],title=hash.startsWith('#lesson/')?lessons.find(lesson=>lesson.id===id)?.title:hash.startsWith('#build/')?levels.find(level=>level.id===id)?.title:hash.startsWith('#python/')?trailLevels.find(level=>level.id===id)?.title:hash==='#reviews'?'See what stuck.':hash.startsWith('#exam/')?reviewForPath(id).title:null;
  const selector=hash==='#home'?'.home':hash==='#map'?'.map-page':hash==='#build'?'.bh-map':hash.startsWith('#build/')?'.bh-page':hash==='#python'?'.pt-map-page':hash.startsWith('#python/')?'.bh-page':hash==='#reviews'||hash.startsWith('#exam/')?'.exam-page':'.lesson-shell';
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
 await group('custom signal atlas supports keyboard exploration, reduced motion and disposal',async()=>{
  await go('#home');
  const hero=page.locator('.signal-atlas');assert.equal(await hero.count(),1);
  assert.equal(await hero.locator('[data-atlas-stage]').count(),4);
  const titles=[];
  for(let i=0;i<4;i++){
   const button=hero.locator(`[data-atlas-stage="${i}"]`);await button.focus();await page.keyboard.press('Space');
   assert.equal(await button.getAttribute('aria-pressed'),'true');
   assert.equal(await hero.getAttribute('data-active-stage'),String(i));
   titles.push(await hero.locator('[data-atlas-title]').innerText());
   const href=await hero.locator('[data-atlas-lesson]').getAttribute('href');assert(lessons.some(lesson=>href===`#lesson/${lesson.id}`),href);
  }
  assert.equal(new Set(titles).size,4);
  await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>document.querySelector('.signal-atlas')?.dataset.reduced==='true',null,{timeout:30000});assert.equal(await hero.getAttribute('data-reduced'),'true');
  await hero.locator('[data-atlas-stage="1"]').click();assert.equal(await hero.getAttribute('data-active-stage'),'1');
  const href=await hero.locator('[data-atlas-lesson]').getAttribute('href');await hero.locator('[data-atlas-lesson]').click();await page.waitForURL('**/'+href);
  await go('#home');await page.evaluate(()=>{window.__oldAtlas=document.querySelector('.signal-atlas');location.hash='map'});await page.locator('.pipeline-stage').first().waitFor();
  const before=await page.evaluate(()=>window.__oldAtlas.dataset.activeStage);
  await page.evaluate(()=>window.__oldAtlas.querySelector('[data-atlas-stage="3"]').click());
  assert.equal(await page.evaluate(()=>window.__oldAtlas.dataset.activeStage),before,'Disposed hero buttons must not modify detached content');
  await page.evaluate(()=>delete window.__oldAtlas);await page.emulateMedia({reducedMotion:'no-preference'});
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
 await group('Python Trail: tapped and typed code runs line by line, mistakes get plain words, and stars are saved',async()=>{
  await page.evaluate(()=>localStorage.removeItem('harbor-pytrail-v1'));await page.reload();
  for(const width of [320,390,1440]){
   await page.setViewportSize({width,height:width>1000?1000:844});
   await go('#python');await bounds(`${width}: python map`);
   await go('#python/first-steps');await bounds(`${width}: tapped level`);
  }
  await scanContrast('pytrail-level');
  await go('#python/turn-the-corner');
  assert.match(await page.locator('.bh-locked').innerText(),/Finish the level before this one/);
  await go('#python/first-steps');
  await page.locator('[data-speed]').click();
  // Two steps are not enough: the program ends before the flag.
  await page.locator('[data-block="move()"]').click();await page.locator('[data-block="move()"]').click();
  await page.locator('[data-run]').click();
  await page.locator('.pt-message.is-bad').waitFor();
  assert.match(await page.locator('.pt-message').innerText(),/not on the flag yet/);
  await scanContrast('pytrail-failed');
  await page.locator('[data-edit]').click();
  await page.locator('[data-block="move()"]').click();
  assert.equal(await page.locator('.pt-program .pt-line').count(),3);
  await page.locator('[data-run]').click();
  await page.locator('.pt-done').waitFor();
  assert.equal(await page.locator('.pt-done .bh-stars').getAttribute('aria-label'),'3 of 3 stars');
  await scanContrast('pytrail-done');
  assert.equal((await page.evaluate(()=>JSON.parse(localStorage.getItem('harbor-pytrail-v1')))).stars['first-steps'],3);
  // A typed level: a missing colon is explained with its line, then the fixed code works on both maps.
  // Leave the level first: an open level saves the learner's code when the page goes away.
  await go('#home');
  await page.evaluate(ids=>localStorage.setItem('harbor-pytrail-v1',JSON.stringify({version:1,started:true,last:ids[0],stars:Object.fromEntries(ids.map(id=>[id,1])),code:{}})),trailLevels.map(level=>level.id));await page.reload();
  for(const width of [320,1440]){await page.setViewportSize({width,height:844});await go('#python/many-or-few');await bounds(`${width}: typed level`)}
  await go('#python/only-if');
  const typed=trailLevels.find(level=>level.id==='only-if');
  await page.locator('#pt-code').fill('for i in range(8)\n    move()');
  await page.locator('[data-run]').click();
  assert.match(await page.locator('.pt-message').innerText(),/^Line 1: This line needs a colon/);
  assert.equal(await page.locator('.pt-line.is-error').count(),1);
  await page.locator('[data-edit]').click();
  await page.locator('#pt-code').fill(typed.solution);
  await page.locator('[data-step]').click();await page.locator('[data-step]').click();
  assert.equal(await page.locator('.pt-line.is-active .pt-num').innerText(),'2','Step shows the line about to run');
  await page.locator('[data-speed]').click();
  await page.locator('[data-run]').click();
  await page.locator('.pt-done').waitFor({timeout:30000});
  assert.match(await page.locator('.bh-version').innerText(),/Map 2 of 2/i,'The program was checked on the second map too');
  assert.equal((await page.evaluate(()=>JSON.parse(localStorage.getItem('harbor-pytrail-v1')))).stars['only-if'],3);
 });
 const preview=await context.newPage();await preview.goto(`${origin}/#home`);await preview.evaluate(()=>localStorage.clear());await preview.reload();await preview.locator('.signal-atlas').waitFor();await preview.evaluate(()=>document.fonts.ready);
 await preview.emulateMedia({reducedMotion:'reduce'});await preview.waitForFunction(()=>document.querySelector('.signal-atlas')?.dataset.reduced==='true',null,{timeout:30000});
 for(const [name,width,height] of [['desktop',1440,1000],['mobile',390,1250]]){await preview.setViewportSize({width,height});await preview.screenshot({path:`${screenshots}/preview-${name}.png`})}await preview.close();
 await writeFile(`${screenshots}/contrast-report.json`,JSON.stringify(contrastReport,null,2));
 await writeFile(`${screenshots}/runtime-report.json`,JSON.stringify({errors,externalRequests},null,2));
 assert.deepEqual(errors,[],'No browser/runtime errors');assert.deepEqual(externalRequests,[],'No remote calls/assets');
 const contrastFailures=contrastReport.flatMap(report=>report.failures.map(failure=>({...failure,route:report.label})));
 console.log(`Contrast findings: ${contrastFailures.length}; report ${screenshots}/contrast-report.json`);
 assert.equal(contrastFailures.length,0,'Visible interface text must meet WCAG AA contrast; inspect report for exact selectors');
 console.log(`Passed ${groups.length} design groups. Screenshots: ${screenshots}`);
}finally{await browser?.close();server.kill('SIGTERM')}
