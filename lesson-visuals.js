// Each diagram is an authored explanation, not a simulation of a model's internals.
// Colors follow the dark Harbor look: ivory text, amber for the action, a deep amber tint for highlights.
// A shared clock keeps the visible action, caption, and accessible controls in sync.
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ink='#f2f4fb', teal='#a9b6ff', lime='#2a2f66', muted='#a9b0c8', red='#f08a98', paper='#171b33';
const ease = n => {n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)};
const mix=(a,b,p)=>a+(b-a)*ease(p);
const rect=(x,y,w,h,fill=paper,stroke='#46524d',r=12,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
const text=(x,y,value,size=19,color=ink,anchor='start',extra='')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" ${extra}>${escape(value)}</text>`;
const line=(x1,y1,x2,y2,color=teal,extra='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="3" stroke-linecap="round" ${extra}/>`;
const path=(d,color=teal,extra='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const circle=(x,y,r,fill=teal,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const arrow=(x1,y1,x2,y2,color=teal)=>line(x1,y1,x2,y2,color,'marker-end="url(#lv-arrow)"');
const card=(x,y,w,h,title,subtitle='',fill=paper)=>rect(x,y,w,h,fill)+text(x+16,y+29,title,19)+ (subtitle?text(x+16,y+53,subtitle,15,muted):'');
const pill=(x,y,w,label,fill=lime,color=ink)=>rect(x,y,w,34,fill,fill,17)+text(x+w/2,y+23,label,16,color,'middle');
const packet=(x,y,label,w=126)=>rect(x,y,w,36,lime,teal,9)+text(x+w/2,y+24,label,16,ink,'middle');
const foot=value=>text(210,328,value,15,muted,'middle');
const stageProgress=(stage,p,index)=>stage>index?1:stage===index?ease(p):0;
const fade=(opacity,content)=>`<g opacity="${opacity}">${content}</g>`;
const scenes={
 tokens(s,p){
  const words=['Add','a','Save','button','.'], widths=[65,42,76,92,36];
  const split=stageProgress(s,p,1);let x=38,tiles='';
  for(let i=0;i<5;i++){const gap=split*8;const y=mix(104,146,split);tiles+=fade(s===0?ease(p*5-i):1,rect(x+i*gap,y,widths[i],52,s===0?'#232b29':paper,s===0?'#232b29':teal,8)+text(x+i*gap+widths[i]/2,y+33,words[i],i===3?20:22,ink,'middle'));if(s===2)tiles+=fade(ease(p*5-i*.7),text(x+i*gap+widths[i]/2,232,[101,102,103,104,105][i],18,teal,'middle'));x+=widths[i];}
  return text(30,43,s===0?'A coding request':'The same text, in smaller pieces',21)+tiles+(s===2?text(210,271,'5 sample pieces → 5 sample IDs',18,teal,'middle'):text(210,250,s===0?'Add a Save button.':'Words and punctuation can split.',18,muted,'middle'))+foot('Illustrative split and IDs; models differ.');
 },
 context(s,p){
  const t=stageProgress(s,p,0),files=stageProgress(s,p,1),reply=stageProgress(s,p,2);
  return text(28,38,'Limited working space',23)+rect(26,63,368,206,'#171b33','#5f6c66',17)+
   fade(t,card(mix(-330,40,t),77,340,45,'Task: fix Save','','#26312e'))+
   fade(files,card(mix(410,40,files),133,163,55,'app.js','','#22332f')+card(mix(410,215,files),133,165,55,'Save test','','#22332f'))+
   rect(40,200,340,55,'#2e2c1d','#8a6f34',10,'stroke-dasharray="5 5"')+
   (s<2?text(210,234,'Leave room for the reply',18,muted,'middle'):fade(reply,card(40,mix(276,200,reply),340,55,'Proposed change','',lime)))+
   foot('Choose relevant files. Long logs use space.');
 },
 react(s,p){
  const template=stageProgress(s,p,0),added=stageProgress(s,p,1),rendered=stageProgress(s,p,2);
  return card(105,22,210,62,'<NoteCard />','One reusable layout')+line(210,85,210,111)+
   pill(79,110,262,added>.5?'State: 3 notes':'State: 2 notes','#26312e')+
   fade(template,card(28,163,175,52,'First note')+card(217,163,175,52,'Second note'))+
   fade(added,packet(110,mix(151,231,rendered),'Meeting ideas',200))+
   (s===2?fade(rendered,text(210,282,'New state → one new card',18,teal,'middle')):'')+foot('React updates the view when state changes.');
 },
 nextjs(s,p){
  const routed=stageProgress(s,p,1),page=stageProgress(s,p,2);
  return text(28,38,'A route selects a page',22)+fade(stageProgress(s,p,0),card(28,mix(101,61,stageProgress(s,p,0)),175,64,'/notes','Notes page')+card(217,mix(101,61,stageProgress(s,p,0)),175,64,'/settings','Settings page',s>0?'#26312e':paper))+
   path('M 115 126 V 152 H 302 V 126','#5a6661')+
   packet(mix(48,228,routed),138,'/settings',142)+
   rect(48,198,324,83,paper,teal)+text(67,228,s===2&&page>.2?'Settings':'Notes app',23)+
   fade(page,text(67,258,'Appearance · Notes options',17,muted))+
   foot('Next.js connects page files to addresses.');
 },
 api(s,p){
  const request=stageProgress(s,p,0),handled=stageProgress(s,p,1),reply=stageProgress(s,p,2);
  return card(25,32,164,64,'Notes app','Sends / receives')+card(231,32,164,64,'Notes service','Agreed operations')+
   arrow(69,123,349,123,'#5a6661')+packet(mix(47,241,request),106,'Create note',132)+
   fade(handled,card(211,167,184,55,'Title accepted','',lime))+
   arrow(349,250,69,250,'#5a6661')+fade(reply,packet(mix(237,45,reply),233,'Saved: note-7',140))+
   foot('A request goes out. A result comes back.');
 },
 backend(s,p){
  const input=stageProgress(s,p,0),check=stageProgress(s,p,1),saved=stageProgress(s,p,2);
  return packet(96,mix(0,31,input),'Create note',228)+arrow(210,68,210,95)+
   rect(55,99,310,76,paper,teal)+text(210,129,'Check the title',22,ink,'middle')+
   text(210,156,check>.5?'✓ Meeting ideas is valid':'Title is required',18,check>.5?teal:muted,'middle')+
   arrow(210,177,210,199)+fade(check,card(55,204,310,59,'Store note-7','',lime))+
   fade(saved,pill(109,269,202,'Success → frontend','#22332f'))+foot('Checking, saving, replying happen here.');
 },
 frontend(s,p){
  const assembled=stageProgress(s,p,0),clicked=stageProgress(s,p,1),saved=stageProgress(s,p,2);
  return rect(42,25,336,255,paper,'#647069',16)+text(64,61,'My notes',24)+
   fade(assembled,rect(62,79,294,52,'#232b29')+text(77,112,s>0?'Meeting ideas':'Write a note…',20,s>0?ink:muted)+rect(62,145,102,46,clicked>.65?teal:lime,teal)+text(113,174,'Save',19,clicked>.65?'#171b33':ink,'middle'))+
   (s===1?path(`M ${mix(291,145,p)} ${mix(234,181,p)} l 0 24 7 -6 5 11 7 -3 -6 -11 10 -2 Z`,ink,'fill="#171b33"'):'')+
   fade(saved,card(62,mix(266,207,saved),294,51,'Meeting ideas','','#26312e'))+foot('You see controls, take action, see feedback.');
 },
 database(s,p){
  const inserted=stageProgress(s,p,0),queried=stageProgress(s,p,1),returned=stageProgress(s,p,2);
  return text(28,38,'Saved records',23)+rect(28,62,364,115,paper,teal)+rect(28,62,364,34,'#26312e','#26312e',10)+text(45,85,'ID',17,muted)+text(156,85,'TITLE',17,muted)+
   fade(inserted,text(45,131,'note-7',19)+text(mix(410,156,inserted),131,'Meeting ideas',20))+
   fade(queried,pill(87,194,246,'Reopen → find note-7','#2a302b'))+
   fade(returned,packet(64,mix(204,248,returned),'Same note: Meeting ideas',292))+
   foot('Closing the screen did not erase the record.');
 },
 rag(s,p){
  const searched=stageProgress(s,p,0),retrieved=stageProgress(s,p,1),answered=stageProgress(s,p,2);
  return text(210,35,'How are notes saved?',23,ink,'middle')+
   [0,1,2].map((i)=>rect(31+i*128,62,102,64,i===1&&searched>.55?lime:paper,i===1?teal:'#46524d')+text(82+i*128,89,['UI','Storage','Tests'][i],17,ink,'middle')+line(49+i*128,107,115+i*128,107,'#4f5b56')).join('')+
   (s===0?line(mix(37,383,p),59,mix(37,383,p),130,teal):'')+line(210,127,210,150,teal)+fade(retrieved,card(31,mix(87,149,retrieved),358,63,'Saved in browser storage','Excerpt: docs/storage.md','#2a322c'))+
   fade(answered,card(31,mix(313,228,answered),358,65,'Answer + supporting source','“Browser storage.” [storage.md]'))+
   foot('Search → supply evidence → draft an answer.');
 },
 embeddings(s,p){
  const encoded=stageProgress(s,p,0),query=stageProgress(s,p,1),matched=stageProgress(s,p,2);
  const qx=mix(325,131,query),qy=mix(262,174,query);
  return pill(27,15,366,'Text → a list of learned numbers','#26312e')+
   rect(27,66,366,222,paper,'#46524d',18)+
   fade(encoded,circle(mix(70,119,encoded),mix(90,132,encoded),10,teal)+text(53,107,'Fix Save button',18)+circle(309,133,10,muted)+text(255,106,'New layout',17,muted))+
   (s>0?circle(qx,qy,11,lime,'stroke="#a9b6ff" stroke-width="3"')+text(qx, qy+31,'repair Save',19,teal,'middle'):'')+
   fade(matched,line(119,143,131,163,teal,'stroke-dasharray="4 4"')+pill(55,240,309,'Nearby meaning → candidate match',lime))+
   foot('A sketch of many dimensions, not real distances.');
 },
 'vector-db'(s,p){
  const stored=stageProgress(s,p,0),filter=stageProgress(s,p,1),result=stageProgress(s,p,2);
  return text(27,36,'Find a related Bug record',22)+
   fade(stored,card(27,59,366,63,'note-7 · Bug','Fix Save button + number list',lime))+
   fade(1-filter*.75,card(27,133,366,63,'note-8 · Feature','New layout + number list'))+
   fade(filter,pill(73,208,274,'Query: repair Save · tag: Bug','#26312e'))+
   fade(result,packet(mix(397,68,result),255,'note-7 + original source',284))+
   foot('Filter records, then compare their vectors.');
 },
 mcp(s,p){
  const discovered=stageProgress(s,p,0),called=stageProgress(s,p,1),returned=stageProgress(s,p,2);
  return card(26,28,168,61,'AI helper','Configured client')+card(227,28,168,61,'Tool server','Shared protocol')+
   fade(discovered,packet(mix(231,26,discovered),111,'Tool: inspect_page',218))+
   fade(called,packet(mix(26,157,called),166,'Call + Notes URL',237))+
   fade(returned,packet(mix(165,26,returned),221,'Observed: Save missing',271))+
   foot('Discover a tool → call it → read its result.');
 },
 agents(s,p){
  const read=stageProgress(s,p,0),edited=stageProgress(s,p,1),tested=stageProgress(s,p,2);
  return card(38,27,344,56,'Read app.js + failing Save test','',read>.45?'#2a322c':paper)+arrow(210,85,210,101)+
   card(38,107,344,56,edited>.45?'+ Save calls addNote':'− Save has no handler','',edited>.45?'#2a322c':paper)+arrow(210,166,210,182)+
   card(38,187,344,56,tested>.65?'Test: PASS → report result':'Run the actual Save test','',tested>.65?lime:paper)+
   fade(s===2?1:0,path('M 38 218 H 18 V 133 H 38',red,'marker-end="url(#lv-arrow)"')+text(210,277,tested>.65?'Evidence supports finishing.':'If it fails, use the result and repair.',17,tested>.65?teal:red,'middle'))+
   circle(s===0?mix(54,360,p):s===1?mix(54,360,p):mix(54,360,p),s===0?76:s===1?156:236,4,teal)+foot('The next action depends on what happened.');
 },
 git(s,p){
  const staged=stageProgress(s,p,0),committed=stageProgress(s,p,1),branched=stageProgress(s,p,2);
  return text(27,37,'A safe history of code changes',22)+
   card(27,59,366,72,'− Save has no handler','+ Save calls addNote',staged>.5?'#2a322c':paper)+(s===0?line(42,124,mix(42,375,p),124,teal):'')+
   line(58,194,350,194,'#55615c')+circle(58,194,12,teal)+text(58,229,'Before',16,muted,'middle')+
   fade(committed,circle(mix(58,191,committed),194,13,teal)+text(191,229,'Fix Save',18,teal,'middle'))+
   fade(branched,path(`M 191 194 Q 226 194 250 159 L ${mix(250,345,branched)} ${mix(159,149,branched)}`,teal)+circle(mix(191,345,branched),mix(194,149,branched),13,lime,'stroke="#a9b6ff" stroke-width="3"')+text(323,121,'Experiment',17,teal,'middle'))+
   foot('Review the diff → commit → try a branch.');
 },
 npm(s,p){
  const list=stageProgress(s,p,0),installed=stageProgress(s,p,1),built=stageProgress(s,p,2);
  return card(27,27,366,66,'package.json','Needed packages + project commands')+
   [0,1,2].map(i=>fade(list,rect(37+i*126,mix(118,138,installed),94,59,installed>i*.24?lime:paper,teal,10)+text(84+i*126,mix(151,171,installed),['three','react','tools'][i],17,ink,'middle'))).join('')+
   fade(installed,text(210,228,'Lockfile selects exact versions',18,teal,'middle'))+
   fade(built,pill(42,249,336,'npm run build → dist/ files',lime))+
   foot('Example packages; each project has its own list.');
 },
 'frontier-model'(s,p){
  const tested=stageProgress(s,p,1),newer=stageProgress(s,p,2);
  return text(27,34,'Compare the same challenges',22)+text(223,69,'Earlier',16,muted,'middle')+text(341,69,'Later',16,muted,'middle')+
   ['Save bug','Migration','Page change'].map((label,i)=>text(30,111+i*60,label,18)+rect(179,83+i*60,89,43,paper)+rect(296,83+i*60,89,43,paper)+fade(tested,text(223,112+i*60,i===0?'PASS':'FAIL',17,i===0?teal:red,'middle'))+fade(newer,text(341,112+i*60,i<2?'PASS':'FAIL',17,i<2?teal:red,'middle'))).join('')+
   (s===0?line(mix(31,392,p),76,mix(31,392,p),265,'#5f6c66','stroke-dasharray="3 5"'):'')+
   foot('Invented samples. Leading ability can change.');
 },
 inference(s,p){
  const input=stageProgress(s,p,0),calculate=stageProgress(s,p,1),output=stageProgress(s,p,2);
  return fade(input,packet(58,mix(-8,21,input),'Add a Save button',304))+
   arrow(210,59,210,89)+rect(46,94,328,121,paper,teal,18)+text(210,124,'Already-trained model',22,ink,'middle')+
   ['0.42','−0.17','0.81'].map((n,i)=>pill(64+i*99,142,93,n,'#26312e')).join('')+
   (s===1?circle(mix(69,350,p),196,6,teal):'')+
   arrow(210,218,210,239)+fade(output,packet(58,mix(316,244,output),'New code draft',304))+
   foot('Using the model keeps its learned numbers fixed.');
 },
 parameters(s,p){
  const used=stageProgress(s,p,1),trained=stageProgress(s,p,2);
  return text(210,35,'Learned numerical settings',23,ink,'middle')+
   ['0.42','−0.17','0.81'].map((n,i)=>fade(s===0?ease(p*3-i*.65):1,card(27+i*129,63,109,67,s===2?mix([.42,-.17,.81][i],[.48,-.12,.86][i],trained).toFixed(2):n,'',s===2?lime:paper))).join('')+
   fade(used,packet(44,158,'Fix Save → Bug',332))+
   (s===1?circle(mix(50,370,p),210,5,teal):'')+
   fade(trained,card(44,mix(310,230,trained),332,54,'Training changes the numbers','',lime))+
   foot('Example values from a separate tiny classifier.');
 },
 pytorch(s,p){
  const predicted=stageProgress(s,p,0),compared=stageProgress(s,p,1),trained=stageProgress(s,p,2);
  return text(27,36,'Your separate training experiment',21)+
   fade(predicted,card(27,57,366,65,'Input: Fix Save','Model predicts: Feature'))+
   fade(compared,card(27,136,366,65,'Correct label: Bug','Compare prediction with the example','#3a2428'))+
   fade(trained,card(27,mix(311,217,trained),366,65,'Update: 0.42 → 0.48','New test: Save crashes → Bug',lime))+
   foot('PyTorch helps calculate and train this model.');
 },
 finetuning(s,p){
  const examples=stageProgress(s,p,0),training=stageProgress(s,p,1),test=stageProgress(s,p,2);
  return fade(examples,card(28,24,364,65,'Reviewed input → desired reply','Code change → Summary + Tests'))+
   arrow(210,92,210,114)+rect(63,119,294,81,paper,teal)+text(210,149,'Separate model',23,ink,'middle')+
   text(210,180,training>.5?'0.42 → 0.48':'0.42    −0.17    0.81',19,teal,'middle')+
   (s===1?circle(mix(83,336,p),192,4,teal):'')+
   arrow(210,203,210,222)+fade(test,card(28,mix(312,228,test),364,56,'Check an unseen review case','',lime))+
   foot('Extra training; a prompt alone does not do this.');
 }
};

Object.assign(scenes,{
 prompt(s,p){
  const goal=stageProgress(s,p,0),detail=stageProgress(s,p,1),reply=stageProgress(s,p,2);
  return text(27,33,'A request with a clear destination',21)+
   fade(goal,card(27,54,366,60,'Meeting note','Alex will send the draft on Friday.'))+
   arrow(210,116,210,132)+fade(detail,card(27,138,366,64,'Ask: task + owner + due day','Use only the note above.','#26312e'))+
   arrow(210,206,210,222)+fade(reply,card(27,mix(308,228,reply),366,64,'Send draft · Alex · Friday','Compare the reply with the note.',lime))+
   foot('A clear target makes the answer easier to check.');
 },
 'system-prompts'(s,p){
  const rule=stageProgress(s,p,0),question=stageProgress(s,p,1),reply=stageProgress(s,p,2);
  return text(27,33,'Standing guidance + this request',21)+
   fade(rule,card(27,53,366,65,'Standing instruction','Explain unfamiliar terms simply.','#26312e'))+
   fade(question,card(27,131,366,58,'User: What does API mean?',''))+
   arrow(210,192,210,211)+fade(reply,card(27,mix(310,217,reply),366,77,'One program asks another','The reply uses everyday words.',lime))+
   foot('Guidance is not a security boundary.');
 },
 'api-keys'(s,p){
  const sent=stageProgress(s,p,0),checked=stageProgress(s,p,1),reply=stageProgress(s,p,2);
  return text(27,35,'A pretend key accompanies a request',20)+
   fade(sent,packet(mix(-310,44,sent),60,'Request + sample credential',332))+
   arrow(210,99,210,119)+card(44,125,332,71,'Server checks the key',checked>.5?'Recognized + allowed':'Check identity and permission',checked>.5?'#26312e':paper)+
   arrow(210,199,210,218)+fade(reply,card(44,mix(307,224,reply),332,65,'200 · Return the report','Only after both checks pass.',lime))+
   foot('Real provider keys stay on your server.');
 },
 attention(s,p){
  const words=stageProgress(s,p,0),links=stageProgress(s,p,1),meaning=stageProgress(s,p,2);
  return text(27,36,'Use words together, in context',22)+
   fade(words,pill(24,63,70,'The','#26312e')+pill(99,63,90,'crane',lime)+pill(194,63,91,'lifted','#26312e')+pill(290,63,103,'steel.','#26312e'))+
   fade(links,path('M 144 100 Q 144 151 239 101',teal)+path('M 144 100 Q 245 189 341 101',teal)+text(210,188,'Relationships between text pieces',18,teal,'middle'))+
   fade(meaning,card(32,mix(309,220,meaning),356,72,'Crane: a lifting machine','Context supports this reading.',lime))+
   foot('Illustrative links, not measured attention scores.');
 },
 pretraining(s,p){
  const examples=stageProgress(s,p,0),update=stageProgress(s,p,1),use=stageProgress(s,p,2);
  return text(27,34,'Learn patterns, then use them',22)+
   fade(examples,card(27,54,366,67,'Training: predict the next piece','The sun rises in the → east'))+
   arrow(210,124,210,138)+fade(update,card(27,144,366,62,'Compare, then adjust settings','Example setting: 0.42 → 0.48','#26312e'))+
   arrow(210,209,210,222)+fade(use,card(27,mix(307,228,use),366,63,'Inference: answer a new request','Use 0.48; do not update it.',lime))+
   foot('Invented numbers illustrate the difference.');
 },
 temperature(s,p){
  const prompt=stageProgress(s,p,0),focused=stageProgress(s,p,1),varied=stageProgress(s,p,2);
  return fade(prompt,card(27,25,366,61,'Same request each time','Name a friendly task app.'))+
   fade(focused,card(27,105,366,73,'Lower: favor likely choices','Task Helper → Task Helper','#26312e'))+
   fade(varied,card(27,mix(310,197,varied),366,88,'Higher: broaden the choices','Task Garden → Pocket Comet',lime))+
   foot('Prepared names. Variety does not prove accuracy.');
 },
 json(s,p){
  const need=stageProgress(s,p,0),formatted=stageProgress(s,p,1),checked=stageProgress(s,p,2);
  return fade(need,card(27,24,366,62,'App expects named fields','title: text · done: true/false'))+
   arrow(210,89,210,106)+fade(formatted,rect(27,112,366,82,paper)+text(44,144,'{"title": "Send draft",',19,teal)+text(44,174,' "done": false}',19,teal))+
   arrow(210,197,210,214)+fade(checked,card(27,mix(310,220,checked),366,69,'Parse + check the field types','Shape accepted; facts still need checking.',lime))+
   foot('Structured output is data an app can inspect.');
 },
 canvas(s,p){
  const board=stageProgress(s,p,0),ball=stageProgress(s,p,1),move=stageProgress(s,p,2),x=mix(70,350,move);
  return fade(board,card(27,24,366,58,'A canvas inside the page','An empty area that code can paint.'))+
   fade(board,rect(27,98,366,112,'#0a0d1a','#3d4468',12))+
   fade(ball*(1-move*.8),circle(70,154,14,teal))+fade(move,circle(x,154,14,teal))+
   fade(move,card(27,mix(310,226,move),366,70,'Clear, then paint again','Each frame draws the ball further along.',lime))+
   foot('The canvas keeps only the latest picture.');
 },
 webgl(s,p){
  const send=stageProgress(s,p,0),chip=stageProgress(s,p,1),frame=stageProgress(s,p,2);
  return fade(send,card(27,24,366,62,'Page: 50,000 dot positions','Sent once to the graphics chip.'))+
   arrow(210,89,210,106)+fade(chip,card(27,112,366,70,'Graphics chip','Places and colors every dot together.'))+
   arrow(210,185,210,202)+fade(frame,card(27,mix(310,208,frame),366,72,'Finished frame on the canvas','Repeated about 60 times a second.',lime))+
   foot('WebGL is the doorway; the page decides what to draw.');
 },
 gpu(s,p){
  const single=stageProgress(s,p,0),many=stageProgress(s,p,1),model=stageProgress(s,p,2);
  return fade(single,card(27,24,366,62,'Main processor: one at a time','2,000,000 pixels wait in line.'))+
   arrow(210,89,210,106)+fade(many,card(27,112,366,70,'GPU: thousands at once','The same pixels, colored together.'))+
   arrow(210,185,210,202)+fade(model,card(27,mix(310,208,model),366,72,'Same chip, AI work','A model’s numbers multiplied in bulk.',lime))+
   foot('Many similar small jobs suit a GPU.');
 },
 shaders(s,p){
  const place=stageProgress(s,p,0),color=stageProgress(s,p,1),change=stageProgress(s,p,2);
  return fade(place,card(27,24,366,62,'Vertex shader: where?','Runs once for every point.'))+
   arrow(210,89,210,106)+fade(color,card(27,112,366,70,'Fragment shader: what color?','Runs once for every pixel.'))+
   arrow(210,185,210,202)+fade(change,card(27,mix(310,208,change),366,72,'Change one number','Every dot changes together.',lime))+
   foot('One short rule, applied everywhere.');
 },
 particles(s,p){
  const start=stageProgress(s,p,0),aim=stageProgress(s,p,1),move=stageProgress(s,p,2),count=26;
  const dots=Array.from({length:count},(_,i)=>{const a=i/count*Math.PI*2,tx=210+Math.cos(a)*92,ty=178+Math.sin(a)*92,rx=44+(i*73)%332,ry=74+(i*131)%208;
   return fade(aim,circle(tx,ty,5,'none','stroke="'+muted+'" stroke-width="1.5"'))+fade(start,circle(mix(rx,tx,move),mix(ry,ty,move),4,teal));}).join('');
  return text(27,40,s===0?'Scattered dots':s===1?'Each dot gets a target':'Each frame: a little closer',19)+dots+foot('No dot knows the whole shape.');
 }
});

export const diagramLessonIds=Object.freeze(Object.keys(scenes));
export const hasTeachingDiagram=id=>Object.prototype.hasOwnProperty.call(scenes,id);

export function mountTeachingDiagram(container,lesson,{reduced=false,onStep=()=>{},guided=true}={}){
 let playing=!reduced,displayComplete=reduced,disposed=false,visible=true,raf=0,last=0,t=0,lastStage=-1,lastPaint=0;
 container.innerHTML='';container.classList.add('teaching-diagram');container.dataset.renderer='diagram';container.dataset.scene=lesson.id;container.dataset.view='overview';
 const viewport=document.createElement('div');viewport.className='scene-viewport teaching-viewport';
 const status=document.createElement('div');status.className='teaching-status';
 status.innerHTML='<span class="teaching-status-dot" aria-hidden="true"></span><span class="scene-mode"></span><span class="teaching-simulation">Illustrated example</span>';
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 420 348');svg.setAttribute('role','img');svg.setAttribute('aria-label',lesson.title+': a simplified animated explanation. '+lesson.labels.join('. '));svg.classList.add('teaching-svg');
 svg.innerHTML='<defs><marker id="lv-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse"><path d="M 0 0 L 7 3.5 L 0 7 Z" fill="#a9b6ff"/></marker></defs><g class="teaching-drawing" aria-hidden="true"></g>';
 const drawing=svg.querySelector('.teaching-drawing');viewport.append(status,svg);
 const steps=document.createElement('div');steps.className='scene-story-steps';steps.setAttribute('role','group');steps.setAttribute('aria-label','Choose a step in the explanation');
 steps.innerHTML=lesson.labels.map((label,i)=>`<button type="button" data-scene-step="${i}" aria-pressed="${i===0}"><span aria-hidden="true">${i+1}</span><strong>${escape(label)}</strong></button>`).join('');
 const caption=document.createElement('div');caption.className='scene-story-caption';caption.setAttribute('aria-live','polite');caption.setAttribute('aria-atomic','true');caption.innerHTML='<span class="scene-story-kicker"></span><strong class="scene-story-title"></strong><p class="scene-story-action"></p>';
 container.append(viewport,steps,caption);
 const paint=(notify=true)=>{
  if(disposed)return;
  const stage=Math.min(2,Math.floor(t*3)),progress=displayComplete?1:(t*3-stage);
  drawing.innerHTML=scenes[lesson.id](stage,progress);
  container.dataset.stage=String(stage);container.dataset.animation=playing?'playing':'paused';
  status.querySelector('.scene-mode').textContent=playing?'Animation playing':'Animation paused';status.classList.toggle('is-paused',!playing);
  if(stage!==lastStage){
   steps.querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===stage)));
   caption.querySelector('.scene-story-kicker').textContent=`STEP ${stage+1} OF 3`;
   caption.querySelector('.scene-story-title').textContent=lesson.labels[stage];
   caption.querySelector('.scene-story-action').textContent=lesson.visualGuide?.[stage]||lesson.steps[stage];
   lastStage=stage;if(notify)onStep(stage,t,playing);
  }
 };
 const schedule=()=>{if(!raf&&!disposed&&playing&&visible&&document.visibilityState==='visible')raf=requestAnimationFrame(tick)};
 const tick=now=>{
  raf=0;if(disposed)return;
  if(playing&&visible&&document.visibilityState==='visible'){
   if(last)t=(t+Math.min(160,now-last)/24000)%1;last=now;
   if(now-lastPaint>=40){lastPaint=now;paint()}schedule();
  }else last=0;
 };
 const stop=()=>{cancelAnimationFrame(raf);raf=0;last=0};
 const select=i=>{playing=false;displayComplete=true;stop();t=(Math.max(0,Math.min(2,i))+.12)/3;paint();onStep(Math.min(2,Math.floor(t*3)),t,false)};
 const click=event=>{const button=event.target.closest('[data-scene-step]');if(button)select(Number(button.dataset.sceneStep))};steps.addEventListener('click',click);
 const visibility=()=>{last=0;if(document.visibilityState==='visible')schedule();else stop()};document.addEventListener('visibilitychange',visibility);
 const observer=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting!==false;last=0;if(visible)schedule();else stop()},{rootMargin:'60px'});observer.observe(viewport);
 paint();schedule();
 return {
  pause(){playing=false;stop();paint(false)},
  play(){if(disposed)return;playing=true;displayComplete=false;last=0;paint(false);onStep(Math.min(2,Math.floor(t*3)),t,true);schedule()},
  replay({animate=!reduced}={}){if(disposed)return;stop();playing=animate;displayComplete=!animate;t=0;lastStage=-1;paint();schedule()},
  step:select,rotate(){},resetView(){},focusView(){},
  get focused(){return false},get playing(){return playing},get guided(){return guided},
  destroy(){disposed=true;stop();observer.disconnect();document.removeEventListener('visibilitychange',visibility);steps.removeEventListener('click',click);container.classList.remove('teaching-diagram');container.innerHTML=''}
 };
}
