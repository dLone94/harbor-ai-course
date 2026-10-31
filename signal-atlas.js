// The Signal Console: four stages of a request, each tied to layers of the
// neural field behind the page. A symbolic picture, not a trace of model internals.
const stages = [
  {name:'Prompt', layers:'L0–L1', short:'Stage 01 · Input', title:'It starts with your words.', copy:'A task, a little context, a hint of what done looks like. Watch it enter the first layer.', lesson:'prompt', label:'Explore prompts'},
  {name:'Context', layers:'L1–L2', short:'Stage 02 · Working space', title:'Everything shares one window.', copy:'Instructions, evidence and the reply-in-progress all sit in the model’s limited working space.', lesson:'context', label:'Explore context windows'},
  {name:'Model', layers:'L2–L4', short:'Stage 03 · Learned patterns', title:'Patterns become a possible answer.', copy:'Learned numbers weigh every piece against every other, then pick the next piece — one token at a time.', lesson:'llm', label:'Meet the language model'},
  {name:'Response', layers:'L5–L6', short:'Stage 04 · Your move', title:'An answer is a draft, not a verdict.', copy:'Read it, try it, check it against evidence. Fluent words can still be wrong.', lesson:'hallucinations', label:'Learn to check answers'}
];
export const consoleStages = stages;

export function signalAtlasMarkup() {
  return `<section class="signal-atlas signal-atlas-console" aria-label="Explore how an AI request becomes a response" data-active-stage="0" data-reduced="false">
    <div class="atlas-topline"><span><i aria-hidden="true"></i> SIGNAL CONSOLE</span><span>TRACE / 01</span></div>
    <div class="atlas-stages" role="group" aria-label="Choose a stage of the request">${stages.map((stage,i)=>`<button type="button" data-atlas-stage="${i}" aria-pressed="${i===0}" aria-controls="atlas-reading"><span class="atlas-stage-number">0${i+1}</span><span class="atlas-stage-name">${stage.name}</span><span class="atlas-stage-layers">${stage.layers}</span></button>`).join('')}</div>
    <div class="atlas-reading" id="atlas-reading" aria-live="polite" aria-atomic="true"><p class="atlas-reading-label" data-atlas-label>${stages[0].short}</p><h2 data-atlas-title>${stages[0].title}</h2><p data-atlas-copy>${stages[0].copy}</p><a data-atlas-lesson href="#lesson/${stages[0].lesson}">${stages[0].label} ↗</a></div>
  </section>`;
}

export function mountSignalAtlas(container, {reduced=()=>false, onStage=()=>{}}={}) {
  const root = container?.matches?.('.signal-atlas') ? container : container?.querySelector?.('.signal-atlas');
  if (!root) return {dispose(){},setReduced(){}};
  const controller = new AbortController();
  const buttons = [...root.querySelectorAll('[data-atlas-stage]')];
  let disposed = false;
  const setReduced = value => { if (!disposed) root.dataset.reduced=String(Boolean(value)); };
  const select = index => {
    if (disposed) return;
    const stage=stages[index];
    root.dataset.activeStage=String(index);
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    root.querySelector('[data-atlas-label]').textContent=stage.short;
    root.querySelector('[data-atlas-title]').textContent=stage.title;
    root.querySelector('[data-atlas-copy]').textContent=stage.copy;
    const link=root.querySelector('[data-atlas-lesson]');
    link.href=`#lesson/${stage.lesson}`;
    link.textContent=`${stage.label} ↗`;
    onStage(index);
  };
  buttons.forEach((button,index)=>{
    button.addEventListener('click',()=>select(index),{signal:controller.signal});
    button.addEventListener('keydown',event=>{
      let next;
      if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(index+1)%buttons.length;
      if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(index+buttons.length-1)%buttons.length;
      if(event.key==='Home')next=0;
      if(event.key==='End')next=buttons.length-1;
      if(next!==undefined){event.preventDefault();select(next);buttons[next].focus();}
    },{signal:controller.signal});
  });
  setReduced(reduced());
  return {setReduced,dispose(){disposed=true;controller.abort();}};
}
