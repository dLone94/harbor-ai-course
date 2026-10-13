import {simpleTerms} from './simple-terms.js';
import {lessons} from './course.js';
const titles=Object.fromEntries(lessons.map(lesson=>[lesson.id,lesson.title]));
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ink='#173b35',teal='#087f70',lime='#d8ef80',muted='#547169',red='#a43e32';
const clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>{n=clamp(n);return n*n*(3-2*n)},mix=(a,b,p)=>a+(b-a)*ease(p);
const text=(x,y,value,size=16,color=ink,anchor='middle')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}">${esc(value)}</text>`;
const rect=(x,y,w,h,fill='#fff',stroke='#b9cec0',radius=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" stroke="${stroke}"/>`;
const circle=(x,y,r,fill=teal)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const line=(x1,y1,x2,y2,color=teal,width=2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
const path=(d,color=teal,width=2)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const fade=(p,markup)=>`<g opacity="${clamp(p)}">${markup}</g>`;
const progress=(s,p,n)=>s>n?1:s===n?ease(p):0;
const chip=(x,y,w,title,fill=lime)=>rect(x,y,w,32,fill,teal,8)+text(x+w/2,y+22,title,15);
const block=(x,y,w,title,sub='',fill='#fff')=>rect(x,y,w,57,fill)+text(x+w/2,y+24,title,17)+text(x+w/2,y+44,sub,12,muted);
const arrow=(x1,y,x2,color=teal)=>line(x1,y,x2,y,color)+`<path d="M ${x2} ${y} l ${x2>x1?-7:7} -5 v 10 z" fill="${color}"/>`;
const smallNote=(x,y,title,w=134)=>rect(x,y,w,37,'#fff',teal,7)+circle(x+15,y+18,4,teal)+text(x+28,y+24,title,14,ink,'start');
const footer=value=>text(160,180,value,12,muted);

function request(id,s,p){
 const data={api:['App','Service','Request','Handle it','Reply'],backend:['Screen','Backend','Task title','Check + save','Saved'],server:['Browser','Server','/page','Find page','Page'],fastapi:['App','Python','Task title','Title OK','Saved'],sdk:['Your code','SDK','One call','Add details','Result']}[id];
 const [left,right,outgoing,work,incoming]=data;
 return block(12,20,118,left,'Send and receive')+block(190,20,118,right,s===1?work:'Ready',s===1?lime:'#fff')+
  arrow(38,105,282,'#adc5b8')+arrow(282,148,38,'#adc5b8')+
  (s===0?chip(mix(15,220,p),88,85,outgoing):s===2?chip(mix(220,15,p),131,85,incoming):rect(204,69,90*ease(p),4,teal,teal,2))+
  footer(id==='sdk'?'A helper library handles the details.':id==='server'?'The server waits, then responds.':'A request goes out. A result returns.');
}
function editor(label,lines,s,p){
 const n=s===0?Math.ceil(p*lines.length):lines.length;
 return rect(20,18,280,119)+rect(20,18,280,28,'#e4eee4','#b9cec0',9)+text(35,37,label,13,teal,'start')+lines.slice(0,n).map((value,i)=>text(36,70+i*26,value,16,ink,'start')).join('');
}
function code(id,s,p){
 if(id==='javascript'){
  return block(20,17,280,'Task app','Instructions make the button respond')+chip(25,90,90,'Add task',s===0&&p>.6?'#b6d673':lime)+
   (s===0?path(`M ${mix(165,97,p)} ${mix(134,111,p)} l 0 19 6 -4 4 8 5 -3 -4 -7 7 -2 z`,ink):'')+
   fade(progress(s,p,1),text(206,110,'Run instructions',14,teal))+
   fade(progress(s,p,2),smallNote(mix(318,83,progress(s,p,2)),137,'Book dentist',155));
 }
 if(id==='nodejs')return chip(mix(10,38,progress(s,p,0)),23,102,'app.js')+block(176,18,129,'Node.js','Outside browser',s===1?lime:'#fff')+arrow(143,48,172)+
  (s===1?rect(190,66,100*ease(p),4,teal,teal,1):'')+fade(progress(s,p,2),block(31,mix(180,101,progress(s,p,2)),258,'Terminal result','Task service is running'))+footer('JavaScript can run without a web page.');
 if(id==='typescript')return text(160,25,'Expected: true or false',17)+block(39,48,242,s===2&&p>.35?'done: true':'done: “yes”',s===0?'Check the value':s===1?'Wrong kind of value':p>.35?'Type check passes':'Fix the value',s===1?'#ffe9de':s===2?lime:'#fff')+
  (s===0?line(53,96,mix(53,265,p),96):s===1?text(mix(290,160,p),141,'✕ needs true / false',18,red):fade(ease(p),text(160,146,'✓ Correct kind',19,teal)))+footer('Catch a type mistake before running it.');
 if(id==='python'){
  const filtered=progress(s,p,1),written=progress(s,p,2);
  return text(82,24,'Input rows',16)+text(238,24,'Clean result',16)+fade(progress(s,p,0),smallNote(15,42,'Task A',129)+fade(1-filtered,rect(15,87,129,30,'#fff0e5')+text(79,108,'blank',14,red))+smallNote(15,mix(128,91,filtered),'Task B',129))+arrow(150,93,178)+fade(written,smallNote(mix(310,180,written),42,'Task A',125)+smallNote(mix(310,180,written),91,'Task B',125))+footer(s===0?'Python reads the rows.':s===1?'Skip a blank title.':'Two valid records are written.');
 }
 const installed=progress(s,p,1),built=progress(s,p,2);
 return block(20,16,280,'package.json','Packages + project commands')+[0,1,2].map(i=>fade(progress(s,p,0),chip(19+i*101,mix(77,92,installed),82,['three','react','tools'][i],installed>i*.25?lime:'#fff'))).join('')+fade(built,chip(mix(323,63,built),141,194,'Build → app files'));
}
function screen(id,s,p){
 if(id==='threejs'){
  const rotation=s===2?Math.cos(p*Math.PI*2):1,w=55+30*Math.abs(rotation),x=160-w/2;
  return text(160,23,['Create a shape','Choose a camera','Draw new frames'][s],17)+
   fade(progress(s,p,0),`<path d="M ${x} 65 l 18 -14 h ${w} v 67 l -18 14 h -${w} z" fill="#d8ef80" stroke="#087f70"/><path d="M ${x} 65 h ${w} v 67 h -${w} z" fill="#fff" stroke="#087f70"/>`)+
   (s===1?rect(mix(18,40,p),89,38,30,'#173b35',teal,5)+`<path d="M ${mix(56,78,p)} 96 l 17 -7 v 29 l -17 -7 z" fill="#087f70"/>`+path(`M 95 91 L ${x-6} 65 M 95 116 L ${x-6} 138`,'#9cbba8'):'')+footer('The picture moves when new frames are drawn.');
 }
 if(id==='react')return chip(91,15,138,'Reusable card')+line(160,49,160,64)+text(160,82,s===0?'2 notes':`Notes data: ${s===1&&p<.45?2:3}`,16)+fade(progress(s,p,0),smallNote(mix(91,18,progress(s,p,0)),mix(49,98,progress(s,p,0)),'Task A',135)+smallNote(mix(91,168,progress(s,p,0)),mix(49,98,progress(s,p,0)),'Task B',134))+fade(progress(s,p,2),smallNote(84,mix(188,143,progress(s,p,2)),'New task',152));
 if(id==='nextjs')return chip(19,20,125,'/notes',s===0?'#fff':lime)+chip(176,20,125,'/settings',s>0?lime:'#fff')+
  (s===0?line(31,65,mix(31,288,p),65):s===1?circle(mix(81,238,p),71,6):'')+block(32,92,256,s===2&&p>.25?'Settings':'Notes',s===2&&p>.25?'Appearance / options':'Your note list')+footer('The address selects which page appears.');
 const controls=progress(s,p,0),added=progress(s,p,2);
 return rect(22,10,276,166)+text(42,36,'My tasks',18,ink,'start')+fade(controls,rect(38,47,244,35,'#f5f8f1')+text(51,70,'Book dentist',15,muted,'start')+chip(38,91,107,'Add task',s===1&&p>.6?'#b6d673':lime))+
  (s===1?path(`M ${mix(238,130,p)} ${mix(140,110,p)} l 0 18 6 -4 5 8 5 -3 -5 -8 7 -1 z`,ink):'')+
  fade(added,smallNote(mix(315,38,added),135,'Book dentist',244));
}
function textScene(id,s,p){
 if(id==='tokens'){
  const separation=progress(s,p,1),words=['Add','a','task','.'],widths=[70,41,89,34];let x=28;
  return text(160,28,s===0?'Text for the model':'Smaller text pieces',18)+words.map((word,i)=>{const at=x+i*separation*10;x+=widths[i];return fade(s===0?ease(p*4-i*.7):1,rect(at,mix(65,81,separation),widths[i],44,s>0?'#fff':'#f1f5e8',s>0?teal:'#f1f5e8',7)+text(at+widths[i]/2,mix(94,110,separation),word,21))+(s===2?fade(ease(p*4-i*.65),text(at+widths[i]/2,148,101+i,16,teal)):'')}).join('')+footer('Sample pieces and IDs; models differ.');
 }
 if(id==='multimodal')return fade(progress(s,p,0),block(15,17,136,'Your words','“Save is missing”')+rect(170,17,135,58)+rect(184,29,107,12,'#dce7d8')+rect(184,51,70,12,'#ffe7d8',red))+
  (s===1?line(mix(183,287,p),24,mix(183,287,p),79,teal,3):'')+fade(progress(s,p,2),block(32,mix(190,106,progress(s,p,2)),256,'Use both inputs','The button is absent'))+footer('The image adds information beyond the words.');
 if(id==='hallucinations')return block(30,13,260,'“All tests passed”','A confident generated claim',s===0?'#fff':'#f6f1e4')+
  (s===0?line(45,65,mix(45,274,p),65):'')+fade(progress(s,p,1),block(30,80,260,'Actual test: FAIL','The evidence contradicts the claim','#ffece4'))+fade(progress(s,p,2),chip(mix(322,51,progress(s,p,2)),146,218,'Report the failure honestly'));
 if(id==='inference')return chip(mix(-160,53,progress(s,p,0)),13,214,'A new request')+block(30,57,260,'Already-trained model','0.42     −0.17     0.81',s===1?lime:'#fff')+(s===1?circle(mix(48,271,p),106,4):'')+fade(progress(s,p,2),chip(74,mix(188,126,progress(s,p,2)),172,'A new response'))+footer('Learned numbers stay fixed during use.');
 const letters='Here is a proposed change.',typed=s===1?letters.slice(0,Math.floor(p*letters.length)):letters;
 return fade(progress(s,p,0),chip(23,15,274,'“Add a task button”'))+rect(23,65,274,71)+text(40,95,s===0?'Your request gives direction.':typed,16,ink,'start')+
  fade(progress(s,p,2),chip(63,mix(187,145,progress(s,p,2)),194,'Draft → check it'));
}
function contextScene(s,p){
 return text(160,23,'Limited working space',18)+rect(20,36,280,138,'#fff',teal)+fade(progress(s,p,0),chip(mix(-145,31,progress(s,p,0)),47,258,'Your task','#e4eee1'))+
  fade(progress(s,p,1),chip(mix(322,31,progress(s,p,1)),89,123,'Relevant file')+chip(mix(322,165,progress(s,p,1)),89,124,'Test result'))+
  rect(31,131,258,32,s===2?lime:'#f2f5df','#a6bd84',7)+text(160,153,s===2?'Reply uses this space':'Leave room for the reply',15)+
  (s===2?rect(32,165,255*ease(p),5,teal,teal,2):'');
}
function retrieve(id,s,p){
 if(id==='rag')return chip(32,8,256,'“How are tasks saved?”')+
  [0,1,2].map(i=>rect(22+i*101,57,75,49,i===1&&s>0?lime:'#fff')+text(59+i*101,85,['UI','Storage','Tests'][i],14)).join('')+
  (s===0?line(mix(27,289,p),50,mix(27,289,p),110,teal,3):'')+
  fade(progress(s,p,1),chip(21,mix(65,120,progress(s,p,1)),278,'Relevant source passage','#e3efdf'))+
  fade(progress(s,p,2),text(160,179,'Answer + source',18,teal));
 if(id==='database')return text(160,23,'A record stays saved',18)+rect(20,36,280,60)+text(38,59,'ID',12,muted,'start')+text(103,59,'TITLE',12,muted,'start')+
  fade(progress(s,p,0),text(38,83,'task-1',15,ink,'start')+text(mix(323,103,progress(s,p,0)),83,'Book dentist',17,ink,'start'))+
  fade(progress(s,p,1),chip(55,mix(177,110,progress(s,p,1)),210,'Reopen → find task-1'))+fade(progress(s,p,2),smallNote(mix(322,55,progress(s,p,2)),151,'Book dentist',210));
 const filtered=progress(s,p,1),found=progress(s,p,2);
 return fade(progress(s,p,0),smallNote(19,15,'Task A · Bug',282)+fade(1-filtered*.83,smallNote(19,61,'Task B · Feature',282)))+
  fade(filtered,chip(mix(322,19,filtered),109,282,'Search meaning + filter Bug'))+
  fade(found,text(mix(320,160,found),174,'Task A + its source ID',17,teal));
}
function cluster(s,p){
 const represented=progress(s,p,1),match=progress(s,p,2),qx=mix(275,117,match),qy=mix(135,105,match);
 return text(160,22,s===0?'Text can become numbers':'A sketch of related meaning',17)+
  fade(progress(s,p,0),text(74,55,'Login problem',15)+text(256,55,'New layout',15,muted))+
  fade(represented,circle(74,mix(143,81,represented),8)+circle(256,mix(143,81,represented),8,muted)+text(74,113,'.42 −.17 .81',12,teal))+
  (s===2?circle(qx,qy,8,lime)+text(qx,qy+29,'cannot sign in',15,teal)+line(82,86,qx-8,qy,'#adbe90'):'')+footer('Nearby means related; distances are illustrative.');
}
function weights(id,s,p){
 if(id==='frontier-model')return text(160,22,'Same tasks. Checked results.',17)+text(189,48,'A',15)+text(268,48,'B',15)+['Save bug','Migration','Page fix'].map((t,i)=>text(24,76+i*34,t,14,ink,'start')+fade(progress(s,p,1),text(189,76+i*34,i===0?'✓':'✕',19,i===0?teal:red))+fade(progress(s,p,2),text(268,76+i*34,i<2?'✓':'✕',19,i<2?teal:red))).join('')+(s===0?line(mix(20,299,p),53,mix(20,299,p),154,'#a0baaa'):'')+footer('Invented results; leading ability can change.');
 if(id==='ollama'||id==='open-weights')return block(20,13,280,id==='ollama'?'A supported model':'Published model files',s===0?'Download the model':s===1?(id==='ollama'?'Run it on your computer':'Check licence + requirements'):'A separate usable model')+
  (s===0?rect(36,60,246*ease(p),5,teal,teal,2):s===1?fade(ease(p),text(160,103,'✓ Ready for suitable software',15,teal)):'')+
  fade(progress(s,p,2),block(29,mix(190,115,progress(s,p,2)),262,'Local request → reply','The coding assistant is separate'));
 if(id==='pytorch')return fade(progress(s,p,0),block(20,13,280,'Prediction: Feature','Input: “Fix Save”'))+fade(progress(s,p,1),chip(34,85,252,'Correct answer: Bug','#ffe9de'))+
  fade(progress(s,p,2),block(20,mix(190,128,progress(s,p,2)),280,'Training: 0.42 → 0.48','Learn from the measured mistake',lime));
 if(id==='finetuning')return fade(progress(s,p,0),block(20,10,280,'Reviewed examples','Input → desired response'))+fade(progress(s,p,1),chip(48,83,224,s===1?`Training: ${mix(.42,.48,p).toFixed(2)}`:'Updated model numbers'))+fade(progress(s,p,2),block(20,mix(190,133,progress(s,p,2)),280,'Try an unseen example','Check whether it generalises'));
 return text(160,23,'Learned numerical settings',17)+['0.42','−0.17','0.81'].map((n,i)=>fade(s===0?ease(p*3-i*.6):1,chip(17+i*102,47,82,s===2?mix([.42,-.17,.81][i],[.48,-.12,.86][i],p).toFixed(2):n,s===2?lime:'#fff'))).join('')+
  (s===1?circle(mix(27,289,p),99,5):'')+text(160,133,s===0?'Numbers learned during training':s===1?'Prediction uses the fixed numbers':'Training changes the numbers',16,teal)+footer('A separate small model, with sample values.');
}
function history(id,s,p){
 if(id==='git')return fade(progress(s,p,0),block(20,10,280,'Review the change','− old handler     + fixed handler'))+line(36,111,280,111,'#a4bcad')+circle(36,111,8)+fade(progress(s,p,1),circle(mix(36,154,progress(s,p,1)),111,9)+text(154,139,'Checkpoint',14,teal))+
  fade(progress(s,p,2),path(`M 154 111 Q 183 111 208 80 H ${mix(208,282,progress(s,p,2))}`)+circle(mix(154,282,progress(s,p,2)),mix(111,80,progress(s,p,2)),9,lime)+text(268,59,'Branch',14,teal))+footer('Save history before trying a new direction.');
 return block(17,17,127,'Local code','A saved commit')+block(179,17,127,'GitHub','Online repository')+
  (s===0?circle(mix(39,120,p),69,4):s===1?chip(mix(23,209,p),93,86,'Commit'):'')+
  fade(progress(s,p,2),block(33,mix(185,119,progress(s,p,2)),254,'Review the proposed change','Diff + tests + discussion'));
}
function hostScene(id,s,p){
 if(id==='vercel')return fade(progress(s,p,0),chip(14,mix(82,20,progress(s,p,0)),104,'App files'))+block(164,13,143,'Vercel','Build + host',s===1?lime:'#fff')+
  (s===1?rect(179,68,112*ease(p),4,teal,teal,2):'')+fade(progress(s,p,2),block(27,mix(190,102,progress(s,p,2)),266,'A public web page','Open its address and test it'))+footer('Files become a site people can open.');
 return block(12,13,113,'Laptop','Save a task')+block(190,13,118,'Remote','Computers')+
  (s===0?chip(mix(23,209,p),86,86,'Task'):s===1?fade(ease(p),chip(191,86,117,'Stored')):'')+
  fade(progress(s,p,2),rect(18,85,101,87,'#fff',teal,12)+text(69,108,'Phone',15)+smallNote(mix(214,25,progress(s,p,2)),122,'Same task',133))+footer('Allowed devices can reach the remote data.');
}
function tool(id,s,p){
 if(id==='mcp')return block(13,13,130,'AI helper','Configured client')+block(178,13,130,'Tool server','Shared protocol')+
  chip(s===0?mix(183,18,p):s===1?mix(18,177,p):mix(177,18,p),92,s===2?178:130,s===0?'Available tool':s===1?'Call the tool':'Observed result')+footer('Tool access is configured, not automatic.');
 return block(18,8,284,s===0?'Read the failing test':s===1?'Edit the handler':'Run the test again',s===0?'Find what went wrong':s===1?(p>.5?'Save calls addTask':'Save has no handler'):p>.6?'PASS → finish':'Checking the repair…',s===2&&p>.6?lime:'#fff')+
  (s===0?line(33,61,mix(33,285,p),61):s===1?fade(ease(p),chip(38,86,244,'A real code change')):chip(39,86,242,p>.6?'Use the passing evidence':'Wait for the test result',p>.6?lime:'#f2f5df'))+
  path('M 39 112 H 20 V 150 H 294 V 41 H 305','#9fb9ab')+footer('Read → act → use the result to decide.');
}
function draw(id,s,p){
 const kind=simpleTerms[id]?.kind;
 if(kind==='request')return request(id,s,p);
 if(kind==='code')return code(id,s,p);
 if(kind==='screen')return screen(id,s,p);
 if(kind==='text')return textScene(id,s,p);
 if(kind==='context')return contextScene(s,p);
 if(kind==='retrieve')return retrieve(id,s,p);
 if(kind==='cluster')return cluster(s,p);
 if(kind==='weights')return weights(id,s,p);
 if(kind==='history')return history(id,s,p);
 if(kind==='host')return hostScene(id,s,p);
 if(kind==='tool')return tool(id,s,p);
 return text(160,96,titles[id]||'A simple explanation',19);
}

export function simpleTermMarkup(id){
 const term=simpleTerms[id];if(!term)return '';
 return `<aside class="simple-term-card" data-simple-term="${esc(id)}" aria-label="${esc(titles[id])} explained simply"><p class="simple-term-kicker">In simple words</p><h3>What is ${esc(titles[id])}?</h3><p class="simple-term-meaning">${esc(term.meaning)}</p><p class="simple-term-example"><strong>For example</strong>${esc(term.example)}</p><div class="simple-term-window"><div class="simple-window-top"><span>Prepared illustration</span><span class="simple-step-count">1 / 3</span></div><svg viewBox="0 0 320 195" role="img" aria-label="${esc(term.example)}"><g class="simple-term-drawing" aria-hidden="true">${draw(id,0,1)}</g></svg><p class="simple-term-caption" aria-live="off">${esc(term.steps[0])}</p></div><div class="simple-term-actions"><button type="button" data-simple-action="play" aria-pressed="false">Play</button><button type="button" data-simple-action="replay">Replay</button><button type="button" data-simple-action="next">Next step</button></div><span class="simple-term-announcement" role="status" aria-live="polite"></span></aside>`;
}

export function mountSimpleTerm(container,id,{reduced=()=>false}={}){
 if(!simpleTerms[id]||!container)return {dispose(){},setReduced(){}};
 const term=simpleTerms[id];let disposed=false,motionReduced=Boolean(reduced()),playing=!motionReduced,userPaused=false,completeFrame=motionReduced,visible=true,raf=0,last=0,lastPaint=0,t=0,stage=-1;
 const content=document.createElement('div');content.innerHTML=simpleTermMarkup(id);container.classList.add('simple-term-card');container.dataset.simpleTerm=id;container.replaceChildren(...content.firstElementChild.childNodes);
 const drawing=container.querySelector('.simple-term-drawing'),caption=container.querySelector('.simple-term-caption'),count=container.querySelector('.simple-step-count'),play=container.querySelector('[data-simple-action="play"]'),announcement=container.querySelector('.simple-term-announcement');
 const paint=()=>{
  if(disposed)return;const current=Math.min(2,Math.floor(t*3)),p=completeFrame?1:t*3-current;
  drawing.innerHTML=draw(id,current,p);container.dataset.simpleStage=String(current);container.dataset.simpleAnimation=playing?'playing':'paused';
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
 const visibility=()=>{stop();if(document.visibilityState==='visible')schedule()};
 const observer=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting!==false;stop();schedule()},{rootMargin:'30px'});observer.observe(container);
 document.addEventListener('visibilitychange',visibility);container.addEventListener('click',click);paint();schedule();
 return {
  setReduced(value){motionReduced=Boolean(value);stop();if(motionReduced){playing=false;completeFrame=true}else if(!userPaused){playing=true;completeFrame=false}paint();schedule()},
  dispose(){if(disposed)return;disposed=true;stop();observer.disconnect();document.removeEventListener('visibilitychange',visibility);container.removeEventListener('click',click)}
 };
}
