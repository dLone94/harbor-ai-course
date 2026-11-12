import {arrowUpRight} from './ui-icons.js';
import {simpleTerms} from './simple-terms.js';
import {lessons} from './course.js';
import {explainLevels} from './eli5.js';
import {explanations} from './explanations.js';
import {mountTermStage} from './term-stage.js';
const titles=Object.fromEntries(lessons.map(lesson=>[lesson.id,lesson.title]));
const levelById=Object.fromEntries(explainLevels.map(level=>[level.id,level]));
// The learner chooses how simple the explanation is; without a choice the card uses the simple level.
export const explanationFor=(id,level)=>explanations[id]?.[levelById[level]?level:'simple'];
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// The picture shows the term's own mechanism in three steps, drawn with particles of light (term-stage.js).

const questionTitle=id=>{
 if(['tokens','context','embeddings','vector-db','agents','open-weights','parameters','hallucinations','prompt','system-prompts'].includes(id))return `What are ${titles[id].toLowerCase()}?`;
 if(id==='api-keys')return 'What are API keys?';
 if(id==='pretraining')return 'What are pre-training and inference?';
 if(id==='multimodal')return 'What does multimodal mean?';
 const name={api:'an API',sdk:'an SDK',llm:'an LLM',frontend:'a frontend',backend:'a backend',server:'a server',database:'a database',cloud:'the cloud','frontier-model':'a frontier model',inference:'inference',finetuning:'fine-tuning'}[id]||titles[id];
 return `What is ${name}?`;
};
const defaultLessonHref=id=>`#lesson/${id}`;
function comparisonMarkup(id,comparisons,lessonHref,hidden=false){
 if(!comparisons?.length)return '';
 return `<section class="simple-term-comparisons"${hidden?' hidden':''} aria-label="${esc(titles[id])} and similar terms"><h4>Easy to mix up</h4><ul>${comparisons.map(item=>`<li><a href="${esc(lessonHref(item.id))}" data-simple-compare="${esc(item.id)}" aria-label="${esc(titles[id])} versus ${esc(titles[item.id])}: open the ${esc(titles[item.id])} lesson"><span>${esc(titles[id])} <span class="simple-comparison-vs">vs</span> ${esc(titles[item.id])}</span><span aria-hidden="true">${arrowUpRight}</span></a><p>${esc(item.difference)}</p></li>`).join('')}</ul></section>`;
}
function levelPicker(id,level){
 return `<fieldset class="explain-level"><legend>How simple?</legend><div class="explain-level-options">${explainLevels.map(item=>`<label><input type="radio" name="explain-level-${esc(id)}" value="${item.id}" ${item.id===level?'checked':''}><span>${esc(item.label)}</span></label>`).join('')}</div></fieldset>`;
}
export function simpleTermMarkup(id,{lessonHref=defaultLessonHref,level}={}){
 const term=simpleTerms[id];if(!term)return '';
 const chosen=levelById[level]?level:null;
 return `<aside class="simple-term-card" data-simple-term="${esc(id)}" aria-label="${esc(titles[id])} explained simply"><p class="simple-term-kicker">${esc(chosen?levelById[chosen].kicker:'In simple words')}</p><h3>${esc(questionTitle(id))}</h3>${chosen?levelPicker(id,chosen):''}<p class="simple-term-meaning" aria-live="polite">${esc(explanationFor(id,chosen))}</p>${comparisonMarkup(id,term.comparisons,lessonHref,chosen==='five')}<p class="simple-term-example"${chosen==='five'?' hidden':''}><strong>In an app</strong>${esc(term.example)}</p><div class="simple-term-window"><div class="simple-window-top"><span>Watch it happen</span><span class="simple-step-count">1 / 3</span></div><div class="term-stage" role="img" aria-label="${esc(term.steps.join(' '))}" data-step="0"><canvas aria-hidden="true"></canvas><div class="term-stage-labels" aria-hidden="true" data-no-translate></div></div><p class="simple-term-caption" aria-live="off">${esc(term.steps[0])}</p></div><div class="simple-term-actions"><button type="button" data-simple-action="play" aria-pressed="false">Play</button><button type="button" data-simple-action="replay">Replay</button><button type="button" data-simple-action="next">Next step</button></div><span class="simple-term-announcement" role="status" aria-live="polite"></span></aside>`;
}

export function mountSimpleTerm(container,id,{reduced=()=>false,lessonHref=defaultLessonHref,level,onLevel=()=>{}}={}){
 if(!simpleTerms[id]||!container)return {dispose(){},setReduced(){},repaint(){}};
 const term=simpleTerms[id];let disposed=false,motionReduced=Boolean(reduced()),playing=!motionReduced,userPaused=false,completeFrame=motionReduced,visible=true,raf=0,last=0,lastPaint=0,t=0,stage=-1;
 const content=document.createElement('div');content.innerHTML=simpleTermMarkup(id,{lessonHref,level:level?.()});container.classList.add('simple-term-card');container.dataset.simpleTerm=id;container.replaceChildren(...content.firstElementChild.childNodes);
 let stageView=mountTermStage(container.querySelector('.term-stage'),id);
 const caption=container.querySelector('.simple-term-caption'),count=container.querySelector('.simple-step-count'),play=container.querySelector('[data-simple-action="play"]'),announcement=container.querySelector('.simple-term-announcement');
 const paint=()=>{
  if(disposed)return;const current=Math.min(2,Math.floor(t*3)),p=completeFrame?1:t*3-current;
  stageView.set(current,p,playing&&!completeFrame);container.dataset.simpleStage=String(current);container.dataset.simpleAnimation=playing?'playing':'paused';
  if(current!==stage){stage=current;caption.textContent=term.steps[stage];count.textContent=`${stage+1} / 3`}
  play.textContent=playing?'Pause':'Play';play.setAttribute('aria-pressed',String(playing));
 };
 const stop=()=>{cancelAnimationFrame(raf);raf=0;last=0};
 const schedule=()=>{if(!disposed&&!raf&&playing&&visible&&document.visibilityState==='visible')raf=requestAnimationFrame(tick)};
 const tick=now=>{
  raf=0;if(disposed)return;
  if(playing&&visible&&document.visibilityState==='visible'){
   if(last)t=(t+Math.min(160,now-last)/18000)%1;last=now;if(now-lastPaint>=40){lastPaint=now;paint()}schedule();
  }else last=0;
 };
 const click=event=>{
  const target=event.target.closest('[data-simple-action]');if(!target||!container.contains(target))return;
  const action=target.dataset.simpleAction;stop();
  if(action==='play'){playing=!playing;userPaused=!playing;if(playing)completeFrame=false}
  if(action==='replay'){t=0;stage=-1;playing=!motionReduced;userPaused=false;completeFrame=motionReduced}
  if(action==='next'){t=((Math.min(2,Math.floor(t*3))+1)%3+.12)/3;playing=false;userPaused=true;completeFrame=true}
  paint();if(action!=='play')announcement.textContent=`Step ${stage+1}. ${term.steps[stage]}`;schedule();
 };
 const changeLevel=event=>{
  const chosen=event.target.closest('.explain-level input');if(!chosen||!levelById[chosen.value])return;
  container.querySelector('.simple-term-kicker').textContent=levelById[chosen.value].kicker;
  container.querySelector('.simple-term-meaning').textContent=explanationFor(id,chosen.value);
  // The easiest level carries its own everyday example, so the grown-up extras step aside.
  container.querySelectorAll('.simple-term-comparisons,.simple-term-example').forEach(extra=>extra.hidden=chosen.value==='five');
  onLevel(chosen.value);
 };
 const visibility=()=>{stop();if(document.visibilityState==='visible')schedule()};
 const observer=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting!==false;stop();schedule()},{rootMargin:'30px'});observer.observe(container);
 document.addEventListener('visibilitychange',visibility);container.addEventListener('click',click);container.addEventListener('change',changeLevel);paint();schedule();
 return {
  // The picture's words follow the interface language, so it is built again after a language switch.
  repaint(){if(disposed)return;const host=container.querySelector('.term-stage'),old=host.querySelector('canvas');stageView.dispose();old.replaceWith(old.cloneNode());stageView=mountTermStage(host,id);stage=-1;paint()},
  setReduced(value){motionReduced=Boolean(value);stop();if(motionReduced){playing=false;completeFrame=true}else if(!userPaused){playing=true;completeFrame=false}paint();schedule()},
  dispose(){if(disposed)return;disposed=true;stop();stageView.dispose();observer.disconnect();document.removeEventListener('visibilitychange',visibility);container.removeEventListener('click',click);container.removeEventListener('change',changeLevel)}
 };
}
