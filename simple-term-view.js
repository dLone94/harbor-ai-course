import {arrowUpRight} from './ui-icons.js';
import {simpleTerms} from './simple-terms.js';
import {lessons} from './course.js';
import {explainLevels} from './eli5.js';
import {explanations} from './explanations.js';
import {currentLanguage} from './i18n.js';
const titles=Object.fromEntries(lessons.map(lesson=>[lesson.id,lesson.title]));
const levelById=Object.fromEntries(explainLevels.map(level=>[level.id,level]));
// The learner chooses how simple the explanation is; without a choice the card uses the simple level.
export const explanationFor=(id,level)=>explanations[id]?.[levelById[level]?level:'simple'];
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
 const data={api:['Weather app','Weather data','Weather?','Find today','64°F'],backend:['Your app','Behind it','Save task','Check + save','Saved'],server:['Your screen','Computer','Page?','Find page','Here it is'],fastapi:['Your app','Python','Save task','Check + save','Saved'],sdk:['Your app','Ready tools','Weather?','Do the work','64°F']}[id];
 const [left,right,outgoing,work,incoming]=data;
 return block(8,20,135,left,s===2?'Got the answer':'Ask for help')+block(177,20,135,right,s===1?work:'Ready',s===1?lime:'#fff')+
  arrow(38,105,282,'#adc5b8')+arrow(282,148,38,'#adc5b8')+
  (s===0?chip(mix(15,220,p),88,85,outgoing):s===2?chip(mix(220,15,p),131,85,incoming):rect(204,69,90*ease(p),4,teal,teal,2))+
  footer(id==='sdk'?'Ready-made tools save you work.':id==='server'?'Ask for a page. Get it back.':'Ask → do the work → reply');
}
function code(id,s,p){
 if(id==='javascript'){
  return block(20,17,280,'Your task app','Make a button do something')+chip(25,90,90,'Add task',s===0&&p>.6?'#b6d673':lime)+
   (s===0?path(`M ${mix(165,97,p)} ${mix(134,111,p)} l 0 19 6 -4 4 8 5 -3 -4 -7 7 -2 z`,ink):'')+
   fade(progress(s,p,1),text(206,110,'Do what it says',14,teal))+
   fade(progress(s,p,2),smallNote(mix(318,83,progress(s,p,2)),137,'Book dentist',155));
 }
 if(id==='nodejs')return chip(mix(10,38,progress(s,p,0)),23,102,'Your code')+block(176,18,129,'Node.js','On your computer',s===1?lime:'#fff')+arrow(143,48,172)+
  (s===1?rect(190,66,100*ease(p),4,teal,teal,1):'')+fade(progress(s,p,2),block(31,mix(180,101,progress(s,p,2)),258,'Ready to work','Your task app is running'))+footer('No web page needs to be open.');
 if(id==='typescript')return text(160,25,'Age should be a number',17)+block(39,48,242,s===2&&p>.35?'Age: 12':'Age: “twelve”',s===0?'Check this information':s===1?'Words instead of a number':p>.35?'Now it is a number':'Replace the words',s===1?'#ffe9de':s===2?lime:'#fff')+
  (s===0?line(53,96,mix(53,265,p),96):s===1?text(mix(290,160,p),141,'✕ This needs a number',18,red):fade(ease(p),text(160,146,'✓ This check passes',19,teal)))+footer('Spot a mistake before using the app.');
 if(id==='python'){
  const filtered=progress(s,p,1),written=progress(s,p,2);
  return text(82,24,'Your list',16)+text(238,24,'Tidied list',16)+fade(progress(s,p,0),smallNote(15,42,'Buy bread',129)+fade(1-filtered,rect(15,87,129,30,'#fff0e5')+text(79,108,'empty',14,red))+smallNote(15,mix(128,91,filtered),'Call mom',129))+arrow(150,93,178)+fade(written,smallNote(mix(310,180,written),42,'Buy bread',125)+smallNote(mix(310,180,written),91,'Call mom',125))+footer(s===0?'Read the list.':s===1?'Skip the empty line.':'Save the two tasks.');
 }
 const installed=progress(s,p,1),built=progress(s,p,2);
 return block(20,16,280,'Useful extras for your app','Choose them → get them → use them')+[0,1,2].map(i=>fade(progress(s,p,0),chip(19+i*101,mix(77,92,installed),82,['3D','Buttons','Tools'][i],installed>i*.25?lime:'#fff'))).join('')+fade(built,chip(mix(323,63,built),141,194,'Prepare the website'));
}
function screen(id,s,p){
 if(id==='threejs'){
  const rotation=s===2?Math.cos(p*Math.PI*2):1,w=55+30*Math.abs(rotation),x=160-w/2;
  return text(160,23,['Make a shape','Choose your view','Turn it around'][s],17)+
   fade(progress(s,p,0),`<path d="M ${x} 65 l 18 -14 h ${w} v 67 l -18 14 h -${w} z" fill="#d8ef80" stroke="#087f70"/><path d="M ${x} 65 h ${w} v 67 h -${w} z" fill="#fff" stroke="#087f70"/>`)+
   (s===1?rect(mix(18,40,p),89,38,30,'#173b35',teal,5)+`<path d="M ${mix(56,78,p)} 96 l 17 -7 v 29 l -17 -7 z" fill="#087f70"/>`+path(`M 95 91 L ${x-6} 65 M 95 116 L ${x-6} 138`,'#9cbba8'):'')+footer('See an object from different sides.');
 }
 if(id==='react')return chip(91,15,138,'One card design')+line(160,49,160,64)+text(160,82,s===2&&p>.5?'3 notes':'2 notes',16)+fade(progress(s,p,0),smallNote(mix(91,18,progress(s,p,0)),mix(49,98,progress(s,p,0)),s===0?'Note':s===1?'':'Buy bread',135)+smallNote(mix(91,168,progress(s,p,0)),mix(49,98,progress(s,p,0)),s===0?'Note':s===1?'':'Call mom',134))+(s===1?fade(ease(p*2),text(46,122,'Buy bread',14,ink,'start'))+fade(ease(p*2-1),text(196,122,'Call mom',14,ink,'start')):'')+fade(progress(s,p,2),smallNote(84,mix(188,143,progress(s,p,2)),'New note',152));
 if(id==='nextjs')return chip(19,20,125,'Notes',s===0?'#fff':lime)+chip(176,20,125,'Settings',s>0?lime:'#fff')+
  (s===0?line(31,65,mix(31,288,p),65):s===1?circle(mix(81,238,p),71,6):'')+block(32,92,256,s===2&&p>.25?'Settings':'Notes',s===2&&p>.25?'Change colors and size':'Your note list')+footer('Choose a page. That page opens.');
 const controls=progress(s,p,0),added=progress(s,p,2);
 return rect(22,10,276,166)+text(42,36,'My tasks',18,ink,'start')+fade(controls,rect(38,47,244,35,'#f5f8f1')+text(51,70,'Book dentist',15,muted,'start')+chip(38,91,107,'Add task',s===1&&p>.6?'#b6d673':lime))+
  (s===1?path(`M ${mix(238,130,p)} ${mix(140,110,p)} l 0 18 6 -4 5 8 5 -3 -5 -8 7 -1 z`,ink):'')+
  fade(added,smallNote(mix(315,38,added),135,'Book dentist',244));
}
function textScene(id,s,p){
 if(id==='tokens'){
  // The pieces follow the caption's sentence in the current language.
  const bg=currentLanguage()==='bg',separation=progress(s,p,1),words=bg?['Добави','една','задача','.']:['Add','a','task','.'],widths=bg?[82,58,84,30]:[70,41,89,34];let x=bg?20:28;
  return text(160,28,s===0?'Your words':'Small pieces of text',18)+words.map((word,i)=>{const at=x+i*separation*10;x+=widths[i];return fade(s===0?ease(p*4-i*.7):1,rect(at,mix(65,81,separation),widths[i],44,s>0?'#fff':'#f1f5e8',s>0?teal:'#f1f5e8',7)+text(at+widths[i]/2,mix(94,110,separation),word,21))+(s===2?fade(ease(p*4-i*.65),text(at+widths[i]/2,148,i+1,16,teal)):'')}).join('')+footer(s===2?'Four pieces in this example.':'AI reads text as small pieces.');
 }
 if(id==='multimodal')return fade(progress(s,p,0),block(15,17,136,'Your words','“Save is missing”')+rect(170,17,135,58)+rect(184,29,107,12,'#dce7d8')+rect(184,51,70,12,'#ffe7d8',red))+
  (s===1?line(mix(183,287,p),24,mix(183,287,p),79,teal,3):'')+fade(progress(s,p,2),block(32,mix(190,106,progress(s,p,2)),256,'Words + picture','The Save button is missing'))+footer('Use what you write and what you show.');
 if(id==='hallucinations')return block(30,13,260,'AI says: “It works”','It sounds sure',s===0?'#fff':'#f6f1e4')+
  (s===0?line(45,65,mix(45,274,p),65):'')+fade(progress(s,p,1),block(30,80,260,'Real check: broken','The AI answer was wrong','#ffece4'))+fade(progress(s,p,2),chip(mix(322,51,progress(s,p,2)),146,218,'Say what really happened'));
 if(id==='inference')return chip(mix(-160,53,progress(s,p,0)),13,214,'Your new message')+block(30,57,260,'AI uses what it learned','No extra practice this time',s===1?lime:'#fff')+(s===1?circle(mix(48,271,p),106,4):'')+fade(progress(s,p,2),chip(74,mix(188,126,progress(s,p,2)),172,'A suggested reply'))+footer('Answer using what AI already learned.');
 const letters='Here is code for a button.',typed=s===1?letters.slice(0,Math.floor(p*letters.length)):letters;
 return fade(progress(s,p,0),chip(23,15,274,'“Add a task button”'))+rect(23,65,274,71)+text(40,95,s===0?'Ask for what you need.':typed,16,ink,'start')+
  fade(progress(s,p,2),chip(63,mix(187,145,progress(s,p,2)),194,'Read it and check it'));
}
function contextScene(s,p){
 return text(160,23,'Only so much room',18)+rect(20,36,280,138,'#fff',teal)+fade(progress(s,p,0),chip(mix(-145,31,progress(s,p,0)),47,258,'What you want','#e4eee1'))+
  fade(progress(s,p,1),chip(mix(322,31,progress(s,p,1)),89,123,'Useful file')+chip(mix(322,165,progress(s,p,1)),89,124,'The problem'))+
  rect(31,131,258,32,s===2?lime:'#f2f5df','#a6bd84',7)+text(160,153,s===2?'The answer goes here':'Leave room for the answer',15)+
  (s===2?rect(32,165,255*ease(p),5,teal,teal,2):'');
}
function retrieve(id,s,p){
 if(id==='rag')return chip(32,8,256,'“Where are tasks saved?”')+
  [0,1,2].map(i=>rect(22+i*101,57,75,49,i===1&&s>0?lime:'#fff')+text(59+i*101,85,['Screen','Saving','Checks'][i],14)).join('')+
  (s===0?line(mix(27,289,p),50,mix(27,289,p),110,teal,3):'')+
  fade(progress(s,p,1),chip(21,mix(65,120,progress(s,p,1)),278,'Read the useful instructions','#e3efdf'))+
  fade(progress(s,p,2),text(160,179,'Answer using what was found',18,teal));
 if(id==='database')return text(160,23,'Your task stays saved',18)+rect(20,36,280,60)+text(38,59,'SAVED TASK',12,muted,'start')+
  fade(progress(s,p,0),text(mix(132,38,progress(s,p,0)),83,'Book dentist',17,ink,'start'))+
  fade(progress(s,p,1),chip(55,mix(177,110,progress(s,p,1)),210,'Open the app again'))+fade(progress(s,p,2),smallNote(mix(322,55,progress(s,p,2)),151,'Book dentist',210));
 const filtered=progress(s,p,1),found=progress(s,p,2);
 return fade(progress(s,p,0),smallNote(19,15,'Save is broken',282)+fade(1-filtered*.83,smallNote(19,61,'New color',282)))+
  fade(filtered,chip(mix(322,19,filtered),109,282,'“Save does not work”'))+
  fade(found,text(mix(320,160,found),174,'Found: Save is broken',17,teal));
}
function cluster(s,p){
 const represented=progress(s,p,1),match=progress(s,p,2),qx=mix(275,117,match),qy=mix(135,105,match);
 return text(160,22,s===0?'Different words':'Similar meaning',17)+
  fade(progress(s,p,0),text(74,55,'Login problem',15)+text(256,55,'New layout',15,muted))+
  fade(represented,circle(74,mix(143,81,represented),8)+circle(256,mix(143,81,represented),8,muted)+text(74,113,'.42 −.17 .81',12,teal))+
  (s===2?circle(qx,qy,8,lime)+text(qx,qy+29,'cannot sign in',15,teal)+line(82,86,qx-8,qy,'#adbe90'):'')+footer('Numbers help match similar ideas.');
}
function weights(id,s,p){
 if(id==='frontier-model')return text(160,22,'Try the same three jobs',17)+text(189,48,'AI A',15)+text(268,48,'AI B',15)+['Fix Save','Move tasks','Fix a page'].map((t,i)=>text(24,76+i*34,t,14,ink,'start')+fade(progress(s,p,1),text(189,76+i*34,i===0?'✓':'✕',19,i===0?teal:red))+fade(progress(s,p,2),text(268,76+i*34,i<2?'✓':'✕',19,i<2?teal:red))).join('')+(s===0?line(mix(20,299,p),53,mix(20,299,p),154,'#a0baaa'):'')+footer('Made-up results. Even the best can fail.');
 if(id==='ollama'||id==='open-weights')return block(20,13,280,id==='ollama'?'Get AI for your computer':'Download the AI files',s===0?'Download the files':s===1?(id==='ollama'?'Start it with Ollama':'Check how you may use them'):'Ready on your computer')+
  (s===0?rect(36,60,246*ease(p),5,teal,teal,2):s===1?fade(ease(p),text(160,103,id==='ollama'?'✓ Running here':'✓ Check your computer can run it',15,teal)):'')+
  fade(progress(s,p,2),block(29,mix(190,115,progress(s,p,2)),262,'Ask here → answer here','AI runs on this computer'));
 if(id==='pytorch')return fade(progress(s,p,0),block(20,13,280,'Guess: a new idea','Note: “Save is broken”'))+fade(progress(s,p,1),chip(34,85,252,'Correct: a problem','#ffe9de'))+
  fade(progress(s,p,2),block(20,mix(190,128,progress(s,p,2)),280,'Learn from the correction','The AI is adjusted after its mistake',lime));
 if(id==='finetuning')return fade(progress(s,p,0),block(20,10,280,'Show good replies','Message → the reply you want'))+fade(progress(s,p,1),chip(48,83,224,s===1?'Practice with examples':'AI has practiced'))+(s===1?rect(49,121,222,5,'#dce6ce','#dce6ce',2)+rect(49,121,222*ease(p),5,teal,teal,2):'')+fade(progress(s,p,2),block(20,mix(190,133,progress(s,p,2)),280,'Try a new message','Does it reply in the right style?'));
 return text(160,23,'Numbers inside the AI',17)+['0.42','−0.17','0.81'].map((n,i)=>fade(s===0?ease(p*3-i*.6):1,chip(17+i*102,47,82,s===2?mix([.42,-.17,.81][i],[.48,-.12,.86][i],p).toFixed(2):n,s===2?lime:'#fff'))).join('')+
  (s===1?circle(mix(27,289,p),99,5):'')+text(160,133,s===0?'They help shape the answers':s===1?'Answering keeps them the same':'Learning can change them',16,teal)+footer('These are example numbers.');
}
function history(id,s,p){
 if(id==='git')return fade(progress(s,p,0),block(20,10,280,'See what changed','Old button → new button'))+line(36,111,280,111,'#a4bcad')+circle(36,111,8)+fade(progress(s,p,1),circle(mix(36,154,progress(s,p,1)),111,9)+text(154,139,'Save a copy',14,teal))+
  fade(progress(s,p,2),path(`M 154 111 Q 183 111 208 80 H ${mix(208,282,progress(s,p,2))}`)+circle(mix(154,282,progress(s,p,2)),mix(111,80,progress(s,p,2)),9,lime)+text(261,59,'Try an idea',14,teal))+footer('Keep the old version while you try a change.');
 return block(17,17,127,'My computer','Saved work')+block(179,17,127,'GitHub','Project online')+
  (s===0?circle(mix(39,120,p),69,4):s===1?chip(mix(23,209,p),93,86,'My work'):'')+
  fade(progress(s,p,2),block(33,mix(185,119,progress(s,p,2)),254,'Look at what changed','Check it and discuss it'));
}
function hostScene(id,s,p){
 if(id==='vercel')return fade(progress(s,p,0),chip(14,mix(82,20,progress(s,p,0)),104,'Your app'))+block(164,13,143,'Vercel','Put it online',s===1?lime:'#fff')+
  (s===1?rect(179,68,112*ease(p),4,teal,teal,2):'')+fade(progress(s,p,2),block(27,mix(190,102,progress(s,p,2)),266,'Your website is online','Open the link and try it'))+footer('People can open it on a phone or computer.');
 return block(12,13,113,'Laptop','Save a task')+block(190,13,118,'Online','Another computer')+
  (s===0?chip(mix(23,209,p),86,86,'Task'):s===1?fade(ease(p),chip(191,86,117,'Saved')):'')+
  fade(progress(s,p,2),rect(18,85,101,87,'#fff',teal,12)+text(69,108,'Phone',15)+smallNote(mix(214,25,progress(s,p,2)),122,'Same task',133))+footer('Sign in on your phone to find the same task.');
}
function tool(id,s,p){
 if(id==='mcp')return block(13,13,130,'AI helper','You connect it')+block(178,13,130,'A useful tool','Can read a page')+
  chip(s===0?mix(183,18,p):s===1?mix(18,177,p):mix(177,18,p),92,s===2?178:130,s===0?'I can read pages':s===1?'Read this page':'Here is what it says')+footer('You choose which tools AI may use.');
 return block(18,8,284,s===0?'Find the problem':s===1?'Fix the button':'Try the button again',s===0?'Save does not work':s===1?(p>.5?'The fix is in place':'Change the broken code'):p>.6?'It works → finish':'Checking the repair…',s===2&&p>.6?lime:'#fff')+
  (s===0?line(33,61,mix(33,285,p),61):s===1?fade(ease(p),chip(38,86,244,'Make the change')):chip(39,86,242,p>.6?'The check passed':'Wait for the check',p>.6?lime:'#f2f5df'))+
  path('M 39 112 H 20 V 150 H 294 V 41 H 305','#9fb9ab')+footer('Look → do something → check it');
}
// The seven core lessons added later get their own pictures so each caption matches what is drawn.
function coreScene(id,s,p){
 if(id==='prompt')return text(160,24,['A vague request','A clear request','Check the reply'][s],17)+rect(22,38,276,62,s===0?'#fff0e5':'#fff')+
  text(160,64,s===0?'“Make a task.”':'“Make a task from this note:',15)+text(160,86,s===0?'Which task? When?':'title, date and priority.”',s===0?13:15,s===0?red:ink)+
  fade(progress(s,p,2),chip(22,116,86,'Title ✓')+chip(117,116,86,'Date ✓')+chip(212,116,86,'Priority ✓'))+footer('Clear words give a clearer answer.');
 if(id==='system-prompts')return fade(progress(s,p,0),block(20,12,280,'App rule you don’t see','“Always use plain words.”','#f1f5e8'))+
  fade(progress(s,p,1),chip(20,82,280,'You: What does an API do?','#fff'))+fade(progress(s,p,2),chip(20,124,280,'AI: It lets two programs talk.'))+
  footer(s===2?'✓ The reply follows the app’s rule.':'The app adds its own instructions.');
 if(id==='temperature'){
  const knob=s===0?60:s===1?mix(60,260,p):260;
  return chip(70,10,180,'“Name my cat”','#fff')+line(40,72,280,72,'#a6bd84',4)+circle(knob,72,10)+text(40,98,'Focused',13,muted,'start')+text(280,98,'Creative',13,muted,'end')+
   fade(progress(s,p,2),chip(15,118,135,'Low: “Tom”')+chip(165,118,140,'High: “Sir Fluff”'))+footer('Same question, different variety.');
 }
 if(id==='attention'){
  const link=progress(s,p,1),meaning=progress(s,p,2);
  return text(160,22,'Which crane?',17)+[['flew away','= a bird',38],['lifted steel','= a machine',104]].map(([rest,sense,y])=>
   chip(20,y,86,'crane')+path(`M 106 ${y+16} L ${mix(106,146,link)} ${y+16}`)+text(150,y+22,rest,15,link>.5?teal:ink,'start')+fade(meaning,text(150,y+48,sense,14,teal,'start'))).join('')+
   footer('Nearby words change what a word means.');
 }
 if(id==='api-keys')return block(8,14,135,'Your app','Sends a key')+block(177,14,135,'AI service',s===1?'Checks the key':'Ready',s===1?lime:'#fff')+
  chip(s===0?mix(15,185,p):185,86,120,'Key: demo-123')+
  fade(progress(s,p,2),text(160,146,'✓ Right key → you get an answer',14,teal)+text(160,168,'✕ No key → “Not allowed”',14,red));
 if(id==='json')return rect(20,12,280,40,s===0?'#fff0e5':'#fff')+text(160,37,'“Book dentist, it’s urgent”',15)+
  fade(progress(s,p,1),chip(20,68,280,'title: “Book dentist”','#fff')+chip(20,108,280,'priority: “high”','#fff'))+
  fade(progress(s,p,2),text(160,166,'✓ Every value has a name an app can read',13,teal));
 if(id==='pretraining')return chip(20,14,280,'“The cat sat on the …”','#fff')+
  text(160,74,s===0?'Guess: “car” ✕':s===1?'Learn from the right word':'Next time: “mat” ✓',16,s===1?ink:s===0?red:teal)+
  fade(progress(s,p,1),chip(90,90,140,s===1?`0.42 → ${mix(.42,.47,p).toFixed(2)}`:s===2?'0.47 saved':'0.42',s===2?lime:'#fff'))+
  fade(progress(s,p,2),text(160,150,'Later answers use the saved number',14,teal))+footer('Example numbers, not a real model.');
 return '';
}
function draw(id,s,p){
 const core=coreScene(id,s,p);if(core)return core;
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
 return `<aside class="simple-term-card" data-simple-term="${esc(id)}" aria-label="${esc(titles[id])} explained simply"><p class="simple-term-kicker">${esc(chosen?levelById[chosen].kicker:'In simple words')}</p><h3>${esc(questionTitle(id))}</h3>${chosen?levelPicker(id,chosen):''}<p class="simple-term-meaning" aria-live="polite">${esc(explanationFor(id,chosen))}</p>${comparisonMarkup(id,term.comparisons,lessonHref,chosen==='five')}<p class="simple-term-example"${chosen==='five'?' hidden':''}><strong>In an app</strong>${esc(term.example)}</p><div class="simple-term-window"><div class="simple-window-top"><span>Watch it happen</span><span class="simple-step-count">1 / 3</span></div><svg viewBox="0 0 320 195" role="img" aria-label="${esc(term.example)}"><g class="simple-term-drawing" aria-hidden="true">${draw(id,0,1)}</g></svg><p class="simple-term-caption" aria-live="off">${esc(term.steps[0])}</p></div><div class="simple-term-actions"><button type="button" data-simple-action="play" aria-pressed="false">Play</button><button type="button" data-simple-action="replay">Replay</button><button type="button" data-simple-action="next">Next step</button></div><span class="simple-term-announcement" role="status" aria-live="polite"></span></aside>`;
}

export function mountSimpleTerm(container,id,{reduced=()=>false,lessonHref=defaultLessonHref,level,onLevel=()=>{}}={}){
 if(!simpleTerms[id]||!container)return {dispose(){},setReduced(){},repaint(){}};
 const term=simpleTerms[id];let disposed=false,motionReduced=Boolean(reduced()),playing=!motionReduced,userPaused=false,completeFrame=motionReduced,visible=true,raf=0,last=0,lastPaint=0,t=0,stage=-1;
 const content=document.createElement('div');content.innerHTML=simpleTermMarkup(id,{lessonHref,level:level?.()});container.classList.add('simple-term-card');container.dataset.simpleTerm=id;container.replaceChildren(...content.firstElementChild.childNodes);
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
  // Some pictures choose their words by language, so a paused card is redrawn after a language switch.
  repaint(){paint()},
  setReduced(value){motionReduced=Boolean(value);stop();if(motionReduced){playing=false;completeFrame=true}else if(!userPaused){playing=true;completeFrame=false}paint();schedule()},
  dispose(){if(disposed)return;disposed=true;stop();observer.disconnect();document.removeEventListener('visibilitychange',visibility);container.removeEventListener('click',click);container.removeEventListener('change',changeLevel)}
 };
}
