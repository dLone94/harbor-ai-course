import {mcpPilot} from './mcp-content.js';

const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=n=>Math.max(0,Math.min(1,n));
const ease=n=>{n=clamp(n);return n*n*(3-2*n)};
const colors={ink:'#173b35',muted:'#566e66',source:'#087f70',sourceSoft:'#e3f2eb',connection:'#7353ae',connectionSoft:'#f1eafa',tool:'#b47723',toolSoft:'#fff1d7',line:'#c4d6ca'};
const svgText=(x,y,value,size=16,color=colors.ink,anchor='middle',weight=600)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${esc(value)}</text>`;
const circle=(x,y,r,fill,stroke='none',width=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const path=(d,color,width=2,extra='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const rect=(x,y,w,h,fill,stroke='none',r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
const fade=(opacity,body)=>`<g opacity="${clamp(opacity)}">${body}</g>`;

function deviceIcon(type,x,y,color,active=false){
 const box=(dx,dy,w,h,r=3)=>rect(x+dx,y+dy,w,h,'none',color,r);
 if(type==='laptop')return box(-26,-17,52,33,5)+path(`M ${x-34} ${y+22} h 68 l -6 5 h -56 z`,color)+path(`M ${x-18} ${y+9} h 36`,color,2);
 if(type==='assistant')return circle(x,y,26,'#fff',color,1.5)+path(`M ${x} ${y-17} Q ${x+3} ${y-3} ${x+17} ${y} Q ${x+3} ${y+3} ${x} ${y+17} Q ${x-3} ${y+3} ${x-17} ${y} Q ${x-3} ${y-3} ${x} ${y-17}`,color,2.5);
 if(type==='monitor')return rect(x-22,y-16,44,29,active?'#dff6e8':'none',color,4)+path(`M ${x} ${y+13} v 8 M ${x-11} ${y+22} h 22`,color);
 if(type==='drive')return box(-21,-15,42,31,5)+path(`M ${x-12} ${y+7} h 17`,color)+circle(x+12,y+7,2.5,color);
 if(type==='charger')return box(-14,-10,28,28,5)+path(`M ${x-7} ${y-10} v -9 M ${x+7} ${y-10} v -9 M ${x-3} ${y-2} l -4 8 h 9 l -4 8`,color);
 if(type==='notes')return path(`M ${x-18} ${y-18} h 25 l 11 11 v 28 h -36 z M ${x+7} ${y-18} v 11 h 11 M ${x-10} ${y-1} h 20 M ${x-10} ${y+7} h 14`,color);
 if(type==='calendar')return box(-21,-17,42,37,5)+path(`M ${x-21} ${y-6} h 42 M ${x-10} ${y-22} v 10 M ${x+10} ${y-22} v 10 M ${x-11} ${y+4} h 4 M ${x+7} ${y+4} h 4 M ${x-11} ${y+12} h 4`,color,2.2);
 return box(-21,-19,42,39,5)+path(`M ${x-13} ${y-8} l 3 3 5 -6 M ${x+2} ${y-7} h 11 M ${x-13} ${y+7} l 3 3 5 -6 M ${x+2} ${y+8} h 11`,color,2);
}

function layout(narrow){
 return narrow?{w:320,h:430,source:{x:160,y:65},hub:{x:160,y:207},tools:[{x:54,y:352},{x:160,y:352},{x:266,y:352}],sourceLabel:131,hubLabel:261,toolLabel:413,sourceEnd:{x:160,y:142},hubStart:{x:160,y:174},hubEnd:{x:160,y:274},toolEnds:[{x:54,y:307},{x:160,y:307},{x:266,y:307}]}:
 {w:760,h:342,source:{x:118,y:167},hub:{x:359,y:167},tools:[{x:637,y:61},{x:637,y:167},{x:637,y:273}],sourceLabel:248,hubLabel:228,toolLabel:0,sourceEnd:{x:186,y:167},hubStart:{x:325,y:167},hubEnd:{x:393,y:167},toolEnds:[{x:585,y:61},{x:585,y:167},{x:585,y:273}]};
}
const route=(a,b,narrow)=>narrow?`M ${a.x} ${a.y} C ${a.x} ${(a.y+b.y)/2} ${b.x} ${(a.y+b.y)/2} ${b.x} ${b.y}`:`M ${a.x} ${a.y} C ${(a.x+b.x)/2} ${a.y} ${(a.x+b.x)/2} ${b.y} ${b.x} ${b.y}`;
function pointBetween(a,b,p,narrow){
 const q=1-p,mx=narrow?a.x:(a.x+b.x)/2,my=narrow?(a.y+b.y)/2:a.y,nx=narrow?b.x:(a.x+b.x)/2,ny=narrow?(a.y+b.y)/2:b.y;
 return{x:q*q*q*a.x+3*q*q*p*mx+3*q*p*p*nx+p*p*p*b.x,y:q*q*q*a.y+3*q*q*p*my+3*q*p*p*ny+p*p*p*b.y};
}
function packet(a,b,p,narrow,color){const at=pointBetween(a,b,clamp(p),narrow);return circle(at.x,at.y,10,color,'#fff',2)+circle(at.x,at.y,3,'#fff')}

function scene(step,p,narrow){
 const l=layout(narrow),ai=step===0?0:step===1?ease(p*2.5):1,physical=1-ai;
 const main=route(l.sourceEnd,l.hubStart,narrow),branches=l.toolEnds.map(to=>route(l.hubEnd,to,narrow));
 const wire=step===0?ease(p*3):1,branch=step===0?ease((p-.25)*2):1;
 let drawing=`<defs><pattern id="mcp-pilot-grid" width="24" height="24" patternUnits="userSpaceOnUse">${circle(12,12,1,'#cddbd0')}</pattern></defs><rect width="${l.w}" height="${l.h}" fill="url(#mcp-pilot-grid)" opacity=".42"/>`;
 drawing+=path(main,colors.line,6)+branches.map(d=>path(d,colors.line,5)).join('');
 drawing+=path(main,colors.connection,5,`pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100-wire*100}"`);
 drawing+=branches.map((d,i)=>path(d,colors.connection,i===0?4:3,`opacity="${i===0?1:.48}" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100-branch*100}"`)).join('');
 drawing+=circle(l.source.x,l.source.y,narrow?46:57,colors.sourceSoft,colors.source,1.5)+fade(physical,deviceIcon('laptop',l.source.x,l.source.y,colors.source))+fade(ai,deviceIcon('assistant',l.source.x,l.source.y,colors.source));
 drawing+=fade(physical,svgText(l.source.x,l.sourceLabel,'Your laptop',narrow?17:18))+fade(ai,svgText(l.source.x,l.sourceLabel,'AI assistant',narrow?17:18));
 drawing+=circle(l.hub.x,l.hub.y,33,colors.connectionSoft,colors.connection,1.5);
 drawing+=fade(physical,rect(l.hub.x-23,l.hub.y-11,46,22,'#fff',colors.connection,11)+rect(l.hub.x-13,l.hub.y-3,26,6,colors.connection,'none',3))+fade(ai,svgText(l.hub.x,l.hub.y+6,'MCP',19,colors.connection));
 drawing+=fade(physical,svgText(l.hub.x,l.hubLabel,'USB-C',narrow?17:18,colors.connection))+fade(ai,svgText(l.hub.x,l.hubLabel,'Shared connection',narrow?14:16,colors.connection));
 const devices=['Monitor','Drive','Charger'],tools=['Notes','Calendar','Tasks'],icons=['monitor','drive','charger'],toolIcons=['notes','calendar','tasks'];
 for(let i=0;i<3;i++){
  const at=l.tools[i],active=(step===0&&branch>.8)||(step===2&&i===0);
  drawing+=rect(at.x-(narrow?42:46),at.y-(narrow?39:40),narrow?84:92,narrow?78:80,active?'#fff2cd':'#fffaf0',colors.tool,narrow?17:18);
  drawing+=fade(physical,deviceIcon(icons[i],at.x,at.y-5,colors.tool,active))+fade(ai,deviceIcon(toolIcons[i],at.x,at.y-5,colors.tool));
  const y=narrow?l.toolLabel:at.y+34;
  drawing+=fade(physical,svgText(at.x,y,devices[i],narrow?15:14,colors.ink))+fade(ai,svgText(at.x,y,tools[i],narrow?15:14,colors.ink));
 }
 if(step===0){
  const start=p<.45?p/.45:1;drawing+=packet(l.sourceEnd,l.hubStart,start,narrow,colors.connection);
  if(p>.4)drawing+=packet(l.hubEnd,l.toolEnds[0],(p-.4)/.6,narrow,colors.connection);
 }
 if(step===1){
  for(let i=0;i<3;i++)drawing+=packet(l.hubEnd,l.toolEnds[i],(p*1.6+i*.28)%1,narrow,colors.connection);
 }
 if(step===2){
  const q=p*4;
  if(q<1)drawing+=packet(l.sourceEnd,l.hubStart,q,narrow,colors.source);
  else if(q<2)drawing+=packet(l.hubEnd,l.toolEnds[0],q-1,narrow,colors.source);
  else if(q<3)drawing+=packet(l.toolEnds[0],l.hubEnd,q-2,narrow,colors.tool);
  else drawing+=packet(l.hubStart,l.sourceEnd,q-3,narrow,colors.tool);
  const label=p<.5?'Read my notes':'Notes returned',x=narrow?244:405,y=narrow?150:70;
  drawing+=rect(x-(narrow?62:76),y-16,narrow?124:152,32,p<.5?colors.sourceSoft:colors.toolSoft,p<.5?colors.source:colors.tool,16)+svgText(x,y+5,label,narrow?12:14,p<.5?colors.source:colors.tool);
  drawing+=rect(narrow?18:282,narrow?266:269,narrow?142:157,28,'#e5f2e6','#9bbba0',14)+svgText(narrow?89:360,narrow?285:288,'✓ Access allowed',narrow?12:13,colors.source);
 }
 return drawing;
}

function distinctionMarkup(item){
 return `<span class="mcp-compare-name">${esc(item.title)}</span><h3>${esc(item.analogy)}</h3><p>${esc(item.meaning)}</p>`;
}

export function mcpLessonMarkup(){
 const legend=[{everyday:'Laptop',ai:'AI assistant'},{everyday:'USB-C',ai:'MCP'},{everyday:'Devices',ai:'Tools'}];
 const first=mcpPilot.steps[0],comparison=mcpPilot.distinctions.find(item=>item.id==='mcp')||mcpPilot.distinctions[0];
 return `<section class="mcp-pilot" data-mcp-pilot aria-label="Understand MCP"><div class="mcp-introduction" id="mcp-idea"><p class="mcp-kicker">01 / Picture it</p><h2>One plug. Different jobs.</h2><p class="mcp-analogy">${esc(mcpPilot.analogy)}</p></div><div class="mcp-walkthrough" id="mcp-example"><div class="mcp-scene-bar"><span data-mcp-world>Everyday example</span><span data-mcp-count>1 / 3</span></div><div class="mcp-canvas"><svg viewBox="0 0 320 430" role="img" aria-labelledby="mcp-diagram-title mcp-diagram-desc"><title id="mcp-diagram-title">${esc(first.title)}</title><desc id="mcp-diagram-desc">${esc(first.text)}</desc><g data-mcp-drawing aria-hidden="true">${scene(0,1,true)}</g></svg></div><div class="mcp-player-controls"><button type="button" data-mcp-action="play" aria-pressed="false">Play animation</button><button type="button" data-mcp-action="replay">Replay</button><button type="button" data-mcp-action="next">Next step <span aria-hidden="true">→</span></button></div><div class="mcp-mapping" aria-label="How the everyday example maps to AI">${legend.map((item,i)=>`<div class="mcp-map-${i}"><span class="mcp-role-dot" aria-hidden="true"></span><span>${esc(item.everyday)}<b aria-hidden="true"> → </b><span class="mcp-map-equals"> works like </span><strong>${esc(item.ai)}</strong></span></div>`).join('')}</div><div class="mcp-caption"><span class="mcp-kicker" data-mcp-caption-count>Step 1</span><h3 data-mcp-caption-title>${esc(first.title)}</h3><p data-mcp-caption-text>${esc(first.text)}</p></div><div class="mcp-step-picker" role="group" aria-label="Choose an animation step">${['A familiar plug','The AI connection','A tool in use'].map((label,i)=>`<button type="button" data-mcp-step-button="${i}" aria-pressed="${i===0}"><span>0${i+1}</span>${label}</button>`).join('')}</div><p class="mcp-boundary">${esc(mcpPilot.boundary)}</p><details class="mcp-text-version"><summary>Read the animation as text</summary><ol>${mcpPilot.steps.map(step=>`<li><strong>${esc(step.title)}</strong><p>${esc(step.text)}</p></li>`).join('')}</ol></details></div><section class="mcp-distinction" id="mcp-compare" aria-label="Tell API, MCP and SDK apart"><div class="mcp-section-heading"><p class="mcp-kicker">02 / Tell them apart</p><h2>Three terms. Different jobs.</h2><p>Choose a term to see its job. You’ll stay in this lesson.</p></div><div class="mcp-compare-picker" role="tablist" aria-label="Compare API, MCP and SDK">${mcpPilot.distinctions.map(item=>`<button id="mcp-compare-${esc(item.id)}" type="button" role="tab" data-mcp-compare="${esc(item.id)}" aria-controls="mcp-compare-panel" aria-selected="${item.id===comparison.id}" tabindex="${item.id===comparison.id?'0':'-1'}">${esc(item.title)}</button>`).join('')}</div><div class="mcp-compare-panel" id="mcp-compare-panel" role="tabpanel" tabindex="0" aria-labelledby="mcp-compare-${esc(comparison.id)}" data-mcp-comparison>${distinctionMarkup(comparison)}</div><p class="mcp-takeaway"><span aria-hidden="true">↳</span><span>${esc(mcpPilot.takeaway)}</span></p></section><span class="mcp-announcement" role="status" aria-live="polite"></span></section>`;
}

export function mountMcpLesson(container,{reduced=()=>false}={}){
 if(!container)return {dispose(){},setReduced(){}};
 let root=container.matches('[data-mcp-pilot]')?container:container.querySelector('[data-mcp-pilot]');
 if(!root){container.innerHTML=mcpLessonMarkup();root=container.querySelector('[data-mcp-pilot]')}
 const svg=root.querySelector('svg'),drawing=root.querySelector('[data-mcp-drawing]'),canvas=root.querySelector('.mcp-canvas'),playButton=root.querySelector('[data-mcp-action="play"]'),announcement=root.querySelector('.mcp-announcement');
 let motionReduced=Boolean(reduced()),playing=!motionReduced,userPaused=false,completeFrame=motionReduced,visible=true,disposed=false,raf=0,last=0,lastPaint=0,t=0,previous=-1,narrow=true;
 const stepButtons=[...root.querySelectorAll('[data-mcp-step-button]')],compareButtons=[...root.querySelectorAll('[data-mcp-compare]')];
 function paint(){
  if(disposed)return;const step=Math.min(2,Math.floor(t*3)),p=completeFrame?1:t*3-step;
  drawing.innerHTML=scene(step,p,narrow);root.dataset.mcpStep=String(step);root.dataset.mcpAnimation=playing?'playing':'paused';
  playButton.textContent=playing?'Pause animation':'Play animation';playButton.setAttribute('aria-pressed',String(playing));
  if(step!==previous){
   previous=step;const copy=mcpPilot.steps[step];root.querySelector('[data-mcp-world]').textContent=step===0?'Everyday example':step===1?'The same idea, with AI':'Now use a connected tool';root.querySelector('[data-mcp-count]').textContent=`${step+1} / 3`;root.querySelector('[data-mcp-caption-count]').textContent=`Step ${step+1}`;root.querySelector('[data-mcp-caption-title]').textContent=copy.title;root.querySelector('[data-mcp-caption-text]').textContent=copy.text;root.querySelector('#mcp-diagram-title').textContent=copy.title;root.querySelector('#mcp-diagram-desc').textContent=copy.text;stepButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===step)));
  }
 }
 const stop=()=>{cancelAnimationFrame(raf);raf=0;last=0};
 const schedule=()=>{if(!disposed&&!raf&&playing&&visible&&!document.hidden)raf=requestAnimationFrame(tick)};
 function tick(now){raf=0;if(disposed)return;if(playing&&visible&&!document.hidden){if(last)t=(t+Math.min(150,now-last)/24000)%1;last=now;if(now-lastPaint>=40){lastPaint=now;paint()}schedule()}else last=0}
 function chooseStep(step){stop();t=(step+.01)/3;playing=false;userPaused=true;completeFrame=true;paint();announcement.textContent=`Step ${step+1}. ${mcpPilot.steps[step].title}. ${mcpPilot.steps[step].text}`}
 function chooseComparison(id,focus=false){
  const item=mcpPilot.distinctions.find(entry=>entry.id===id);if(!item)return;
  compareButtons.forEach(button=>{const selected=button.dataset.mcpCompare===id;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1});
  const panel=root.querySelector('[data-mcp-comparison]');panel.innerHTML=distinctionMarkup(item);panel.setAttribute('aria-labelledby',`mcp-compare-${id}`);if(focus)root.querySelector(`[data-mcp-compare="${id}"]`).focus();
 }
 function click(event){
  const stepButton=event.target.closest('[data-mcp-step-button]');if(stepButton&&root.contains(stepButton)){chooseStep(Number(stepButton.dataset.mcpStepButton));return}
  const comparison=event.target.closest('[data-mcp-compare]');if(comparison&&root.contains(comparison)){chooseComparison(comparison.dataset.mcpCompare);return}
  const button=event.target.closest('[data-mcp-action]');if(!button||!root.contains(button))return;stop();
  if(button.dataset.mcpAction==='play'){playing=!playing;userPaused=!playing;if(playing)completeFrame=false}
  if(button.dataset.mcpAction==='replay'){t=0;previous=-1;playing=!motionReduced;userPaused=false;completeFrame=motionReduced;announcement.textContent='Animation restarted.'}
  if(button.dataset.mcpAction==='next'){chooseStep((Math.floor(t*3)+1)%3);return}
  paint();schedule();
 }
 function keydown(event){const at=compareButtons.indexOf(event.target);if(at<0)return;let next;if(event.key==='ArrowRight')next=(at+1)%compareButtons.length;if(event.key==='ArrowLeft')next=(at+compareButtons.length-1)%compareButtons.length;if(event.key==='Home')next=0;if(event.key==='End')next=compareButtons.length-1;if(next!==undefined){event.preventDefault();chooseComparison(compareButtons[next].dataset.mcpCompare,true)}}
 function resize(){const next=canvas.getBoundingClientRect().width<580;if(next!==narrow||!svg.dataset.sized){narrow=next;const l=layout(narrow);svg.setAttribute('viewBox',`0 0 ${l.w} ${l.h}`);svg.dataset.sized='true';paint()}}
 const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas);
 const observer=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting!==false;stop();schedule()},{rootMargin:'40px'});observer.observe(canvas);
 const visibility=()=>{stop();schedule()};document.addEventListener('visibilitychange',visibility);root.addEventListener('click',click);root.addEventListener('keydown',keydown);resize();paint();schedule();
 return {setReduced(value){motionReduced=Boolean(value);stop();if(motionReduced){playing=false;completeFrame=true}else if(!userPaused){playing=true;completeFrame=false}paint();schedule()},dispose(){if(disposed)return;disposed=true;stop();observer.disconnect();resizeObserver.disconnect();document.removeEventListener('visibilitychange',visibility);root.removeEventListener('click',click);root.removeEventListener('keydown',keydown)}};
}
