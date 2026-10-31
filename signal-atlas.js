// A symbolic, local illustration of a request—not a trace of model internals.
const stages = [
  {name:'Prompt', short:'The starting point', title:'Everything starts with your words.', copy:'A question, a task, a little context. Tell the AI what you want to do.', lesson:'prompt', label:'Explore prompts'},
  {name:'Context', short:'The working space', title:'Give the idea room to work.', copy:'Instructions and useful information sit together in the model’s limited working space.', lesson:'context', label:'Explore context windows'},
  {name:'Model', short:'The learned patterns', title:'Patterns become a possible answer.', copy:'The model uses what it learned to generate a reply, one piece at a time.', lesson:'llm', label:'Meet the language model'},
  {name:'Response', short:'Your moment to check', title:'An answer is a beginning.', copy:'Read it, try it, and check it against evidence. Fluent words can still be wrong.', lesson:'hallucinations', label:'Learn how to check answers'}
];

// Parallel paths on a torus knot form the woven "signal" sculpture. It is art,
// not an architectural diagram or a claim about a real model's computation.
function point(t, strand) {
  const v = strand * Math.PI * 2;
  const r = 112 + 37 * Math.cos(3 * t) + 15 * Math.cos(v);
  const x = r * Math.cos(2 * t), y = r * Math.sin(2 * t), z = 45 * Math.sin(3 * t) + 15 * Math.sin(v);
  const tilt = 0.76, twist = -0.38;
  const py = y * Math.cos(tilt) - z * Math.sin(tilt);
  const pz = y * Math.sin(tilt) + z * Math.cos(tilt);
  const px = x * Math.cos(twist) - py * Math.sin(twist);
  const ry = x * Math.sin(twist) + py * Math.cos(twist);
  return {x:300 + px * 1.38, y:236 + ry * 1.38, z:pz};
}

const coordinates = p => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
function sculpture() {
  const paths = [];
  for (let strand=0; strand<40; strand++) {
    for (let part=0; part<4; part++) {
      const points = Array.from({length:49}, (_,i) => point((part + i/48) * Math.PI/2, strand/40));
      const depth = points.reduce((sum,p)=>sum+p.z,0)/points.length;
      paths.push({depth, markup:`<path class="atlas-filament" data-atlas-part="${part}" d="M ${points.map(coordinates).join(' L ')}"/>`});
    }
  }
  // Sort back to front for a spatial rather than flat line-drawing appearance.
  paths.sort((a,b)=>a.depth-b.depth);
  return paths.map(item=>item.markup).join('');
}

const arrowMarkup = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M 3 13 L 13 3 M 4 3 H 13 V 12" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';

const nodes = [
  {x:73,y:108,end:point(0.15,0.5),label:'INPUT',side:'left'},
  {x:497,y:106,end:point(2.05,0.5),label:'CONTEXT',side:'right'},
  {x:75,y:362,end:point(3.5,0.5),label:'MODEL',side:'left'},
  {x:494,y:362,end:point(5.3,0.5),label:'OUTPUT',side:'right'}
];

export function signalAtlasMarkup() {
  return `<section class="signal-atlas" aria-label="Explore how an AI request becomes a response" data-active-stage="0" data-reduced="false">
    <div class="atlas-topline"><span><i aria-hidden="true"></i> HOW ONE AI REQUEST WORKS</span><span>PRESS A STEP</span></div>
    <div class="atlas-artwork">
      <svg class="atlas-svg" viewBox="0 0 600 450" aria-hidden="true" focusable="false">
        <defs><radialGradient id="atlas-halo"><stop offset="0" stop-color="#a06c34" stop-opacity=".12"/><stop offset="1" stop-color="#101313" stop-opacity="0"/></radialGradient></defs>
        <ellipse cx="300" cy="236" rx="259" ry="202" fill="url(#atlas-halo)"/>
        <g class="atlas-registration"><path d="M 17 32 h 18 M 26 23 v 18 M 566 32 h 18 M 575 23 v 18 M 17 415 h 18 M 26 406 v 18 M 566 415 h 18 M 575 406 v 18"/><path class="atlas-axis" d="M 300 45 v 362 M 95 236 h 410"/><circle cx="300" cy="236" r="190" stroke-dasharray="2 9"/></g>
        <g class="atlas-sculpture">${sculpture()}</g>
        <g class="atlas-node-markers">${nodes.map((node,i)=>`<g class="atlas-node" data-atlas-node="${i}"><path d="M ${node.x} ${node.y} L ${node.x+(node.side==='left'?47:-47)} ${node.y} L ${coordinates(node.end)}"/><circle cx="${node.end.x}" cy="${node.end.y}" r="3"/><circle class="atlas-node-ring" cx="${node.x}" cy="${node.y}" r="13"/><text x="${node.x}" y="${node.y+3.5}" text-anchor="middle">${String(i+1).padStart(2,'0')}</text><text class="atlas-node-label" x="${node.x+(node.side==='left'?-13:13)}" y="${node.y-23}" text-anchor="${node.side==='left'?'start':'end'}">${node.label}</text></g>`).join('')}</g>
        <text class="atlas-art-note" x="300" y="429" text-anchor="middle">FROM YOUR QUESTION TO AN ANSWER</text>
      </svg>
    </div>
    <div class="atlas-stages" role="group" aria-label="Choose a part of the request"><span class="atlas-stage-line" aria-hidden="true"></span>${stages.map((stage,i)=>`<button type="button" data-atlas-stage="${i}" aria-pressed="${i===0}" aria-controls="atlas-reading"><span class="atlas-stage-number">0${i+1}</span><span>${stage.name}</span><span class="atlas-stage-dot" aria-hidden="true"></span></button>`).join('')}</div>
    <div class="atlas-reading" id="atlas-reading" aria-live="polite" aria-atomic="true"><p class="atlas-reading-label" data-atlas-label>${stages[0].short}</p><h2 data-atlas-title>${stages[0].title}</h2><p data-atlas-copy>${stages[0].copy}</p><a data-atlas-lesson href="#lesson/${stages[0].lesson}">${stages[0].label}${arrowMarkup}</a></div>
    <p class="atlas-footnote">A simple picture, not the exact inner workings.</p>
  </section>`;
}

export function mountSignalAtlas(container, {reduced=()=>false}={}) {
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
    link.replaceChildren(document.createTextNode(stage.label));
    link.insertAdjacentHTML('beforeend',arrowMarkup);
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
