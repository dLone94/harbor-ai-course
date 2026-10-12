import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {hasTeachingDiagram,mountTeachingDiagram} from './lesson-visuals.js';
export {diagramLessonIds,hasTeachingDiagram} from './lesson-visuals.js';

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C={mint:0x68e8c2,blue:0x63d8f0,violet:0xaaa4f8,amber:0xffc77a,white:0xe6edf0,ink:0x152534,red:0xff8d78};
const v=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const fract=n=>n-Math.floor(n);
const ease=n=>n*n*(3-2*n);
const lerp=THREE.MathUtils.lerp;
const phase=t=>fract(t*3);
const focusPlaces={};
const focusX=(ctx,stage)=>focusPlaces[ctx.lessonId]?.[stage]??(stage-1)*3.6;
const nearFocus=(ctx,x,stage)=>ctx.hero||Math.abs(x-focusX(ctx,stage))<1.75;
const storyFamily=id=>['pytorch','ollama','llm','inference','finetuning','frontier-model','open-weights','parameters'].includes(id)?'model':['embeddings','vector-db'].includes(id)?'meaning':['git','github','npm','vercel'].includes(id)?'project':'information';

export const sceneCatalog=Object.freeze({
 "javascript": {
  "title": "JavaScript · coding in action",
  "description": "An AI coding helper wires the Notes app Save button to instructions that add a note. Insert a click handler in app.js. Click Save with Meeting ideas in the input. Confirm the saved note is displayed."
 },
 "nodejs": {
  "title": "Node.js · coding in action",
  "description": "The helper builds a JavaScript service that reads saved notes outside the browser. Run the Node.js notes service. Handle a notes request and read notes.json. Send the saved list back."
 },
 "threejs": {
  "title": "Three.js · coding in action",
  "description": "The helper adds an actual rotating 3D note card to a browser preview. Create a note-card shape with a readable surface. Place a camera and lights. Rotate the card and draw new frames."
 },
 "react": {
  "title": "React · coding in action",
  "description": "The helper reuses a NoteCard component and updates the visible list when note state changes. Author one NoteCard component. Add Meeting ideas to the notes state. Render the new card from changed state."
 },
 "nextjs": {
  "title": "Next.js · coding in action",
  "description": "The helper organizes a React Notes site into /notes and /settings pages. Add Notes and Settings page files. Navigate the browser to /settings. Render the Settings screen."
 },
 "typescript": {
  "title": "TypeScript · coding in action",
  "description": "The helper catches done:'yes' where a task record expects a true/false value. Define title as text and done as true/false. Check a record using done:'yes'. Change done to true and rerun the check."
 },
 "python": {
  "title": "Python · coding in action",
  "description": "The helper writes a Python script that imports a small notes CSV into clean records. Open notes.csv with the Python script. Convert rows and skip a blank title. Write imported_notes.json and inspect it."
 },
 "fastapi": {
  "title": "FastAPI · coding in action",
  "description": "The helper adds a Python /notes entrance that checks a request before saving a note. POST a title to /notes. Validate the required title and call save_note. Send saved-note data back to the app."
 },
 "api": {
  "title": "API · coding in action",
  "description": "The app and its service exchange a notes request and reply using agreed details. Send the supported create-note operation with title. The service reads the expected message. Show the saved note or a reported error."
 },
 "sdk": {
  "title": "SDK · coding in action",
  "description": "A ready-made coding-agent SDK starts a coding task from a developer's script. A script requests Add a Notes page and test it. The SDK handles supported request details. Return the agent's result to the script."
 },
 "pytorch": {
  "title": "PyTorch · coding in action",
  "description": "A coding helper writes a separate training experiment that classifies note text as Bug or Feature. A demo model predicts Feature for Fix Save. Compare the prediction with Bug. Training updates learned numbers, then tries a held-out note."
 },
 "ollama": {
  "title": "Ollama · coding in action",
  "description": "The helper integrates a separately installed local model into the user's Notes app. Download a supported model with installed Ollama. The Notes app sends a summarizing request to the local service. Return a note summary to the app."
 },
 "llm": {
  "title": "LLM · coding in action",
  "description": "The language model drafts a Save-button change from a plain-language request. Supply Add a Save button and relevant app code. Generate a proposed code change piece by piece. Review and test the generated change."
 },
 "tokens": {
  "title": "Tokens · coding in action",
  "description": "The coding request Add a Save button. is divided into illustrative model text pieces. Type Add a Save button. Separate the sentence into Add / a / Save / button /. Assign illustrative number labels and show five pieces."
 },
 "context": {
  "title": "Context window · coding in action",
  "description": "A coding helper receives the current task, relevant app file and failing test within limited working space. Place Fix Save and its instructions in working space. Add app.js and the failing Save test. Keep space for the proposed change."
 },
 "inference": {
  "title": "Inference · coding in action",
  "description": "An already-trained model produces a new proposed code change without updating its learned numbers. Supply Add a Save button to a trained model. Calculate a response with existing numbers. Return a fresh code draft."
 },
 "rag": {
  "title": "RAG · coding in action",
  "description": "A coding helper looks up the project's storage documentation before explaining how Save works. Search for Save storage behaviour. Put the documented storage passage beside the question. Explain Save and link to the supporting file."
 },
 "embeddings": {
  "title": "Embeddings · coding in action",
  "description": "The helper builds meaning-based note search matching repair Save with fix Save button. Create number lists for saved note text. Represent repair Save with the compatible model. Return the related Save note."
 },
 "vector-db": {
  "title": "Vector database · coding in action",
  "description": "The helper stores note embeddings and retrieves a related Bug record with its source details. Save note text, number list, Bug tag and source id. Compare repair Save within Bug-tagged records. Show a matching note with its id."
 },
 "mcp": {
  "title": "MCP · coding in action",
  "description": "A compatible coding helper calls a configured browser-inspection tool through MCP. List the configured inspect-page tool. Send the Notes preview address using the shared protocol. Return observed page information."
 },
 "agents": {
  "title": "Agents · coding in action",
  "description": "The coding helper reads files, edits the Save handler and uses test feedback to decide what to do next. Read app.js and the failing Save test. Apply the Save-handler patch. Run the test and finish or repair."
 },
 "finetuning": {
  "title": "Fine-tuning · coding in action",
  "description": "A coding helper prepares a separate model adaptation experiment for consistent code-review format. Pair code changes with reviewed Summary/Tests replies. Update a separate model's learned settings. Review an unseen change and check quality."
 },
 "git": {
  "title": "Git · coding in action",
  "description": "The helper records a local code checkpoint and tests a Save-button experiment on a branch. Inspect the changed app.js diff and stage it. Create a local commit with a useful message. Create a separate Save-button experiment branch."
 },
 "github": {
  "title": "GitHub · coding in action",
  "description": "A reviewed code change is pushed online and presented as a pull request. Push local commits to the authorized repository. Create a pull request with the Save diff and test results. Inspect the diff and accept the prepared change."
 },
 "npm": {
  "title": "npm · coding in action",
  "description": "The helper installs the Notes app's packages and runs its defined check/build commands. Inspect package.json packages and scripts. Install packages using the lockfile. Execute npm run build."
 },
 "vercel": {
  "title": "Vercel · coding in action",
  "description": "The helper prepares a reviewed Notes app deployment and checks its actual public address. Use the authorized code repository. Prepare and deploy the finished web files. Open the real address and try Save on a phone."
 },
 "frontend": {
  "title": "Frontend · coding in action",
  "description": "The helper builds the Notes app's visible input, Save button and note cards. Add input, Save and note list. Type Meeting ideas and press Save. Display a saved note or reported error."
 },
 "backend": {
  "title": "Backend · coding in action",
  "description": "The helper adds the work behind Save: check title, store note, return a result. Accept the app's create-note message. Validate the title and save a record. Send success or error to the frontend."
 },
 "server": {
  "title": "Server · coding in action",
  "description": "The helper starts serving software that receives a browser's /notes request and returns a page. Run the web-server program. Browser asks for /notes. Return Notes files or a page-not-found error."
 },
 "database": {
  "title": "Database · coding in action",
  "description": "The helper saves a Notes record and retrieves it after the app is reopened. Insert id note-7 and title Meeting ideas. Query note-7 after reopening. Return the saved record to the app."
 },
 "cloud": {
  "title": "Cloud · coding in action",
  "description": "The helper connects a Notes app to remote computing/storage that authorized phone and laptop can reach. Send a note from laptop to real remote computers. An authorized phone asks for the note. Open the same note on both devices."
 },
 "frontier-model": {
  "title": "Frontier model · coding in action",
  "description": "Models are compared on relevant code changes and tests; the leading capability boundary can move. Test Save bug, data migration and page change cases. Use actual test results rather than a model name. A later model performs better on the relevant tests."
 },
 "multimodal": {
  "title": "Multimodal · coding in action",
  "description": "The coding helper uses a written bug report and a Notes screenshot to diagnose a missing Save button. Supply Save is missing with the actual page image. Compare the screenshot with the relevant UI code. Propose a repair and check the updated page."
 },
 "open-weights": {
  "title": "Open weights · coding in action",
  "description": "The helper can integrate a separately published model release into the Notes app after checking its terms. Get the published learned-number files. Read licence and runtime requirements. Use suitable local software to summarize notes."
 },
 "parameters": {
  "title": "Parameters · coding in action",
  "description": "A separate note classifier uses fixed learned numbers for prediction, then training changes them. Show the classifier's trained numerical settings. Use Fix Save to produce a Bug label. Correct an example and update learned settings."
 },
 "hallucinations": {
  "title": "Hallucinations · coding in action",
  "description": "A coding helper confidently claims tests passed, but checked output shows a failure. See the generated statement All tests passed. Open the actual test command output. Repair the bug and rerun before reporting success."
 }
});
export function diagramFrame(lesson){
 const info=sceneCatalog[lesson.id];
 return '<div class="scene-loading" role="status"><span class="scene-loading-orbit" aria-hidden="true"></span><strong>Preparing the AI coding scene</strong><p>'+esc(info?.title||lesson.title)+'</p></div>';
}
function material(color=C.mint,opts={}){
 return new THREE.MeshPhysicalMaterial({color,metalness:.19,roughness:.43,clearcoat:.55,clearcoatRoughness:.3,...opts});
}
function mesh(ctx,geometry,mat,parent=ctx.world){
 const obj=new THREE.Mesh(geometry,mat);obj.castShadow=true;obj.receiveShadow=true;parent.add(obj);return obj;
}
function box(ctx,w,h,d,mat,parent=ctx.world,radius=.08){
 return mesh(ctx,new RoundedBoxGeometry(w,h,d,2,Math.min(radius,w/5,h/5,d/5)),mat,parent);
}
function sphere(ctx,r,mat,parent=ctx.world){return mesh(ctx,new THREE.SphereGeometry(r,20,14),mat,parent)}
function cylinder(ctx,r,h,mat,parent=ctx.world){return mesh(ctx,new THREE.CylinderGeometry(r,r,h,32),mat,parent)}
function ring(ctx,r,thickness,color,parent=ctx.world){return mesh(ctx,new THREE.TorusGeometry(r,thickness,8,48),ctx.glass(color),parent)}
function group(ctx,x=0,y=0,z=0,parent=ctx.world){
 const obj=new THREE.Group();obj.position.set(x,y,z);parent.add(obj);return obj;
}
function label(ctx,text,size=1.9,color='#dbeeff',parent=ctx.world){
 const canvas=document.createElement('canvas');let g=canvas.getContext('2d');g.font='600 64px system-ui';
 canvas.width=Math.max(160,Math.ceil(g.measureText(text).width)+54);canvas.height=128;g=canvas.getContext('2d');
 g.textAlign='center';g.textBaseline='middle';g.font='600 64px system-ui';g.fillStyle=color;
 g.fillText(text,canvas.width/2,64);
 const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
 const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,depthTest:false}));
 sprite.userData.storyLabel=true;sprite.renderOrder=4;
 const h=Math.min(.42,size*canvas.height/canvas.width);sprite.scale.set(h*canvas.width/canvas.height,h,1);
 parent.add(sprite);return sprite;
}
function glow(ctx,color,size=1,parent=ctx.world){
 const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:ctx.glowTexture,color,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}));
 sprite.scale.setScalar(size);parent.add(sprite);return sprite;
}
function segment(ctx,a,b,color=C.mint,width=.016,parent=ctx.world){
 const delta=new THREE.Vector3().subVectors(b,a);const line=mesh(ctx,new THREE.CylinderGeometry(width,width,delta.length(),8),ctx.glass(color,.35),parent);
 line.position.copy(a).add(b).multiplyScalar(.5);line.quaternion.setFromUnitVectors(v(0,1),delta.normalize());return line;
}
const cssColor=n=>'#'+n.toString(16).padStart(6,'0');
function rounded(g,x,y,w,h,r,fill){g.fillStyle=fill;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function fitted(g,text,x,y,maxWidth,size=66,color='#dcecf5'){
 g.font='600 '+size+'px ui-monospace,Consolas,monospace';
 const width=g.measureText(text).width;if(width>maxWidth)g.font='600 '+Math.max(38,size*maxWidth/width)+'px ui-monospace,Consolas,monospace';
 g.fillStyle=color;g.fillText(text,x,y);
}
function drawing(ctx,parent,w=2.58,h=1.88,z=.16){
 const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=860;
 const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
 const face=mesh(ctx,new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}),parent);face.position.z=z;face.castShadow=false;
 return {canvas,tex,g:canvas.getContext('2d'),face};
}
function editor(ctx,x,title,lines=[],{kind='code',color=C.blue}={}){
 const root=group(ctx,x,.48,0);
 box(ctx,2.82,2.12,.21,ctx.metal,root,.12);
 box(ctx,2.65,1.96,.03,ctx.color(0x547d8f),root,.085).position.z=.117;
 const view=drawing(ctx,root);
 if(kind!=='file'){
  cylinder(ctx,.07,.45,ctx.metal,root).position.set(0,-1.21,0);
  box(ctx,1.18,.1,.7,ctx.metal,root,.05).position.set(0,-1.46,.15);
  const keyboard=box(ctx,2.26,.08,.68,ctx.color(0x334e62),root,.06);keyboard.position.set(0,-1.34,.95);
  for(let r=0;r<3;r++)for(let c=0;c<9;c++)box(ctx,.16,.015,.10,ctx.color(0x90a7b8),root,.018).position.set((c-4)*.21,-1.289,.7+r*.17);
 }
 const p={root,...view,title,lines,kind,color,key:null};
 p.render=(newLines=lines,status='')=>{
  const key=JSON.stringify([newLines,status]);if(key===p.key)return;p.key=key;p.lines=newLines;
  const g=p.g;g.clearRect(0,0,1200,860);
  const paper=kind==='file';g.fillStyle=paper?'#e7eef2':'#0c2033';g.fillRect(0,0,1200,860);
  rounded(g,24,24,1152,106,22,paper?'#20394f':'#18364e');
  for(let i=0;i<3;i++)rounded(g,54+i*37,60,18,18,9,['#ff997f','#ffc77a','#68e8c2'][i]);
  fitted(g,title,188,96,927,66,'#e6f2f8');
  newLines.slice(0,4).forEach((line,i)=>{
   const y=244+i*134;
   if(!paper&&kind==='code')fitted(g,String(i+1),53,y,90,48,'#7493aa');
   fitted(g,String(line),paper?65:kind==='code'?145:65,y,paper?1070:kind==='code'?995:1070,70,paper?'#18364e':i===0?cssColor(color):'#d8e7f0');
  });
  if(status){rounded(g,46,741,1108,82,20,paper?'#c9dcd8':'#143a38');fitted(g,status,75,798,1060,55,paper?'#245346':'#a5f0d7')}
  p.tex.needsUpdate=true;
 };
 p.render(lines);return p;
}
function app(ctx,x,{title='NOTES APP',input='',notes=[],save=true,status=''}={}){
 const p=editor(ctx,x,title,[],{kind:'app',color:C.mint});p.key=null;
 p.renderApp=(state={})=>{
  const value={input,notes,save,status,...state},key=JSON.stringify(value);if(key===p.key)return;p.key=key;
  const g=p.g;g.fillStyle='#e9f0f4';g.fillRect(0,0,1200,860);
  rounded(g,24,24,1152,115,24,'#18364e');fitted(g,value.title||title,61,102,1080,74,'#eff8fb');
  rounded(g,52,178,value.save?821:1096,122,22,'#ffffff');fitted(g,value.input||'New note…',78,260,value.save?747:1028,68,value.input?'#28455b':'#8093a4');
  if(value.save){rounded(g,904,178,244,122,22,'#276d60');fitted(g,'Save',946,260,176,76,'#e7fff7')}
  value.notes.slice(0,3).forEach((note,i)=>{const y=339+i*128,shift=i===value.notes.length-1?Math.round(value.slideLast||0):0;rounded(g,53+shift,y,1094,106,22,'#ffffff');fitted(g,String(note),84+shift,y+77,1027,71,'#1b4256')});
  if(value.status){rounded(g,52,752,1096,68,17,'#c6e1d5');fitted(g,value.status,78,801,1040,54,'#285548')}
  p.tex.needsUpdate=true;
 };
 p.renderApp();return p;
}
function file(ctx,x,title,lines=[],color=C.blue){
 return editor(ctx,x,title,lines,{kind:'file',color});
}
function onStage(ctx,stage,fn){
 ctx.animate.push((t,current,playing)=>fn(current===stage?phase(t):.52,current===stage,playing));
}
function typing(ctx,p,stage,lines,status=''){
 const whole=lines.join('\n');
 onStage(ctx,stage,(progress,active,playing)=>{
  const editing=active&&playing!==false;
  const cycle=editing?fract(progress*2.4):1;
  const length=editing?Math.floor(cycle*(whole.length+10)):whole.length;
  p.render(whole.slice(0,Math.min(whole.length,length)).split('\n'),status);
 });
}
function scan(ctx,p,stage,{rows=3,color=C.amber}={}){
 const cursor=box(ctx,2.34,.14,.02,ctx.glass(color,.27),p.root,.03);cursor.position.z=.19;
 onStage(ctx,stage,(progress,active)=>{cursor.visible=active;cursor.position.y=.5-fract(progress*2.8)*Math.min(1.15,rows*.37)});
 return cursor;
}
function pointer(ctx,p,stage){
 const root=group(ctx,0,0,.23,p.root);
 const shape=new THREE.Shape();shape.moveTo(0,.18);shape.lineTo(0,-.12);shape.lineTo(.08,-.04);shape.lineTo(.16,-.18);shape.lineTo(.22,-.13);shape.lineTo(.12,.015);shape.lineTo(.25,.015);shape.closePath();
 const arrow=mesh(ctx,new THREE.ShapeGeometry(shape),new THREE.MeshBasicMaterial({color:C.red,side:THREE.DoubleSide}),root);arrow.castShadow=false;
 onStage(ctx,stage,(progress,active)=>{root.visible=active;const cycle=fract(progress*2);root.position.set(lerp(.08,.78,ease(cycle)),lerp(-.15,.3,ease(cycle)),.23)});
 return root;
}
function moving(ctx,stage,x,word,color=C.blue,{from=-1.15,to=1.15,y=-.69}={}){
 const root=group(ctx,x,0,0);root.userData.storyMoving=true;
 const packet=group(ctx,0,0,.44,root);
 box(ctx,1.32,.47,.08,ctx.color(0x26485f),packet,.09);
 const text=label(ctx,word,1.13,'#e4f7ff',packet);text.position.z=.08;text.scale.multiplyScalar(.76);
 const line=segment(ctx,v(x+from,y,.35),v(x+to,y,.35),color,.014);line.userData.storyPath=true;
 onStage(ctx,stage,(progress,active)=>{root.visible=active;const p=fract(progress*2.2);packet.position.set(lerp(from,to,p),y+Math.sin(p*Math.PI)*.17,.44)});
 return root;
}
function travel(ctx,stage,word,color=C.blue){
 const x=(stage-1)*3.6;
 moving(ctx,stage,x,word,color);
}
function checklist(ctx,x,title,items,stage){
 const p=editor(ctx,x,title,items.map(i=>'□ '+i),{kind:'terminal',color:C.mint});
 onStage(ctx,stage,(progress,active)=>{const n=active?Math.floor(fract(progress*2)*items.length):items.length;p.render(items.map((item,i)=>(i<=n?'✓ ':'□ ')+item),active?'Checking…':'Checked example')});
 scan(ctx,p,stage,{color:C.mint});return p;
}
function table(ctx,x,title,headers,rows,stage,{color=C.blue}={}){
 const p=editor(ctx,x,title,[headers,...rows],{kind:'terminal',color});
 scan(ctx,p,stage,{rows:rows.length+1,color});return p;
}
function chips(ctx,x,words,stage,{ids=false}={}){
 const root=group(ctx,x,.48,0),tiles=[];
 const narrow=words.length>3;
 for(let i=0;i<words.length;i++){
  const tile=group(ctx,0,0,0,root);box(ctx,narrow?1.22:1.92,.43,.12,ctx.color(i%2?C.violet:C.blue),tile,.075);
  label(ctx,words[i],narrow?1.04:1.66,'#112a3d',tile).position.z=.09;
  tiles.push(tile);
 }
 onStage(ctx,stage,(progress,active)=>tiles.forEach((tile,i)=>{
  const phase=active?fract(progress*2+i*.16):.52;
  const offset=Math.sin(phase*Math.PI*2)*.13;
  tile.position.set(narrow?(i===words.length-1&&words.length%2?0:i%2===0?-.7:.7):0,.77-(narrow?Math.floor(i/2)*.59:i*.59)+offset,i*.035);
 }));
 return {root,tiles};
}
function meter(ctx,x,title,segments,stage,{reserved=0,color=C.mint}={}){
 const root=group(ctx,x,.48,0);box(ctx,2.72,2.0,.21,ctx.metal,root,.12);
 label(ctx,title,2.28).position.set(x,1.25,.14);
 for(let i=0;i<4;i++){
  const px=i%2===0?-.63:.63,py=.23-Math.floor(i/2)*.57;
  const slot=box(ctx,1.09,.42,.1,ctx.color(i===3?0x657186:C.blue),root,.055);
  slot.position.set(px,py,.17);
  const text=label(ctx,['Task','app.js','Save test','Reply'][i],.89,i===3?'#eaf0f8':'#18364e',root);text.position.set(px,py,.25);
 }
 const incoming=box(ctx,.51,.25,.1,ctx.color(color),root,.05);incoming.position.z=.34;
 onStage(ctx,stage,(progress,active)=>{incoming.visible=active;const p=fract(progress*2);incoming.position.set(lerp(-1.03,.88,p),-.78,.34)});
 return root;
}
function numberModel(ctx,x,title,numbers,stage,{training=false,testLine=''}={}){
 const rows=numbers.map((n,i)=>'w'+(i+1)+'  '+n.toFixed(2));if(testLine)rows.push(testLine);
 const p=editor(ctx,x,title,rows,{kind:'terminal',color:C.violet});
 scan(ctx,p,stage,{color:training?C.amber:C.blue});
 if(training)onStage(ctx,stage,(progress,active)=>{
  const delta=active?Math.sin(progress*Math.PI*2)*.09:.07;
  const next=numbers.map((n,i)=>'w'+(i+1)+'  '+(n+delta*(i%2?-1:1)).toFixed(2));if(testLine)next.push(testLine);p.render(next,'Training update');
 });
 return p;
}
function commitHistory(ctx,x,stage,{branch=false}={}){
 const root=group(ctx,x,.4,0),dots=[];
 segment(ctx,v(-1.1,.45,0),v(1.1,.45,0),C.blue,.025,root);
 for(let i=0;i<3;i++){const dot=sphere(ctx,.12,ctx.color(C.blue),root);dot.position.set(-.95+i*.95,.45,0);dots.push(dot);label(ctx,['c1','c2','c3'][i],.48).position.set(x-.95+i*.95,-.05,.14)}
 if(branch){segment(ctx,v(-.05,.45,0),v(.75,-.35,0),C.violet,.022,root);const d=sphere(ctx,.12,ctx.color(C.violet),root);d.position.set(.75,-.35,0);dots.push(d);label(ctx,'experiment',1.47).position.set(x+.22,-.39,.15)}
 const saved=file(ctx,x,'LOCAL HISTORY',['Save handler','Reviewed checkpoint'],C.blue);saved.root.position.y=1.26;saved.root.scale.setScalar(.62);
 const node=sphere(ctx,.17,ctx.light(C.mint),root);
 onStage(ctx,stage,(progress,active)=>{node.visible=active;const p=fract(progress*2);node.position.set(branch?lerp(-.05,.75,p):lerp(-1.1,1.1,p),branch?lerp(.45,-.35,p):.45,0)});
 return root;
}
function rack(ctx,x,title='REMOTE COMPUTERS'){
 const root=group(ctx,x,.33,0);box(ctx,2.3,2.16,1.05,ctx.metal,root,.11);
 for(let i=0;i<4;i++){box(ctx,2.05,.4,.07,ctx.color(0x355a70),root,.045).position.set(0,.79-i*.51,.58);for(let j=0;j<4;j++)box(ctx,.19,.027,.02,ctx.color(C.white),root,.006).position.set(-.72+j*.29,.81-i*.51,.635);sphere(ctx,.049,ctx.light(C.mint),root).position.set(.81,.8-i*.51,.66)}
 label(ctx,title,2.51).position.set(x,1.72,.13);return root;
}
function note3d(ctx,x,stage,{turn=false,assemble=false}={}){
 const root=group(ctx,x,.4,0);
 box(ctx,1.84,2.04,.22,ctx.color(0xb4cddd),root,.12);
 const drawingView=drawing(ctx,root,1.69,1.88,.13),g=drawingView.g;
 g.fillStyle='#e7eef4';g.fillRect(0,0,1200,860);rounded(g,68,74,1064,120,24,'#276d60');fitted(g,'3D NOTE',119,162,985,85,'#e8fff5');
 fitted(g,'Meeting',110,341,980,140,'#203e53');fitted(g,'ideas',110,507,980,140,'#203e53');
 for(let i=0;i<3;i++){rounded(g,113,620+i*65,860-i*128,16,8,'#87a9bc')}drawingView.tex.needsUpdate=true;
 onStage(ctx,stage,(progress,active)=>{const p=active?progress:.52;root.rotation.y=turn&&active?Math.sin(p*Math.PI*2)*1.12:.12;root.scale.z=assemble?.13+.87*(.5+.5*Math.sin(p*Math.PI*2)):1});
 return root;
}
function cameraProp(ctx,x,stage){
 const root=group(ctx,x,.68,0);
 box(ctx,.85,.63,.61,ctx.metal,root,.07);const lens=cylinder(ctx,.22,.41,ctx.color(C.blue),root);lens.rotation.x=Math.PI/2;lens.position.z=.51;
 segment(ctx,v(0,-.3,0),v(-.27,-1.1,.15),C.white,.022,root);segment(ctx,v(0,-.3,0),v(.27,-1.1,.15),C.white,.022,root);segment(ctx,v(0,-.3,0),v(0,-1.1,-.24),C.white,.022,root);
 const card=note3d(ctx,x,stage);card.position.set(.73,.05,-.45);card.scale.setScalar(.62);root.add(card);
 onStage(ctx,stage,(progress,active)=>{root.position.x=x+(active?Math.sin(progress*Math.PI*2)*.38:0);root.rotation.y=active?Math.sin(progress*Math.PI*2)*.17:0});
 label(ctx,'CAMERA + LIGHT',2.57).position.set(x,1.79,.1);
 return root;
}
function workbench(ctx){
 const root=group(ctx,0,-1.54,0);root.userData.storyEnvironment=true;
 box(ctx,11.3,.13,3.05,material(0x0b1b2d,{metalness:.12,roughness:.75}),root,.09);
 for(const z of [-1.25,1.25])box(ctx,10.8,.017,.023,ctx.color(0x466274),root,.008).position.set(0,.08,z);
}

function diff(ctx,x,title,before,after,stage){
 const p=editor(ctx,x,title,[before,after],{kind:'terminal',color:C.mint});
 onStage(ctx,stage,(progress,active,playing)=>{
  const q=active&&playing!==false?fract(progress*2):.9;
  p.render(q<.48?[before,'Replacing line…']:[after,'New line inserted'],'Proposed edit · review it');
 });
 scan(ctx,p,stage,{rows:2,color:C.mint});return p;
}
function screenshot(ctx,x,title,{save=false,stage=0}={}){
 const p=app(ctx,x,{title,input:'Meeting ideas',notes:[],save,status:save?'Check the actual click':'Save is missing'});
 const outline=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(.59,.38,.014)),new THREE.LineBasicMaterial({color:C.red}));
 outline.position.set(.95,.25,.2);p.root.add(outline);
 onStage(ctx,stage,(progress,active)=>{outline.visible=active;outline.position.x=.95+(active?Math.sin(progress*Math.PI*2)*.14:0)});
 return p;
}
function phone(ctx,x,stage,{input='',notes=[],status=''}={}){
 const p=app(ctx,x,{title:'PHONE · NOTES',input,notes,status});
 p.root.children.slice(3).forEach(child=>child.visible=false);
 p.root.scale.x=.62;p.root.scale.y=1.12;
 box(ctx,1.61,2.59,.23,ctx.metal,p.root,.14).position.z=-.18;
 p.canvas.width=720;p.canvas.height=1100;p.key=null;
 p.renderApp=(state={})=>{
  const value={input,notes,status,...state},key=JSON.stringify(value);if(key===p.key)return;p.key=key;
  const g=p.g;g.fillStyle='#e9f0f4';g.fillRect(0,0,720,1100);
  rounded(g,24,24,672,135,24,'#18364e');fitted(g,'NOTES',62,124,596,116,'#eff8fb');
  rounded(g,38,211,421,139,22,'#ffffff');fitted(g,'New note…',64,306,373,70,'#657e91');
  rounded(g,482,211,198,139,22,'#276d60');fitted(g,'Save',505,306,148,89,'#e7fff7');
  const note=value.notes[0]||value.input;
  if(note){
   rounded(g,38,403,642,329,25,'#ffffff');
   const words=note.split(' ');fitted(g,words.shift(),69,518,576,112,'#1b4256');
   fitted(g,words.join(' '),69,659,576,112,'#1b4256');
  }
  if(value.status){
   rounded(g,38,791,642,252,22,'#c6e1d5');
   const words=value.status.split(' ');let first='',second='';
   for(const word of words){if((first+' '+word).trim().length<=15&&!second)first=(first+' '+word).trim();else second=(second+' '+word).trim()}
   fitted(g,first,66,891,584,78,'#285548');fitted(g,second,66,988,584,78,'#285548');
  }
  p.tex.needsUpdate=true;
 };
 p.renderApp();
 scan(ctx,p,stage,{color:C.mint});
 return p;
}
function download(ctx,x,title,stage,{lastLine='Published model files'}={}){
 const p=editor(ctx,x,title,['MODEL FILES', '0%','0.42  -0.17  0.81',lastLine],{kind:'terminal',color:C.violet});
 onStage(ctx,stage,(progress,active)=>{
  const n=active?Math.round(fract(progress*1.8)*100):100;
  p.render(['MODEL FILES',n+'%','0.42  -0.17  0.81',lastLine],'Download example');
 });
 return p;
}
const handlers={
 javascript(ctx){
  const code=file(ctx,-3.6,'app.js',['save.onclick = () => {','  addNote(title);','};']);typing(ctx,code,0,['save.onclick = () => {','  addNote(title);','};'],'Click instructions');
  const preview=app(ctx,0,{input:'Meeting ideas'});pointer(ctx,preview,1);
  onStage(ctx,1,(p,a,playing)=>{const q=a&&playing!==false?fract(p*2):.99;preview.renderApp({input:q<.45?'Meeting ideas'.slice(0,Math.floor(q/.45*13)):'Meeting ideas',notes:q>.58?['Meeting ideas']:[],slideLast:a&&playing!==false&&q>.58?(1-(q-.58)/.42)*540:0,status:q>.58?'Saved note':''})});
  const checked=app(ctx,3.6,{notes:['Meeting ideas'],status:'Screen change checked'});scan(ctx,checked,2,{rows:2,color:C.mint});
  travel(ctx,0,'app.js');travel(ctx,1,'Save click',C.amber);travel(ctx,2,'Checked',C.mint);
 },
 nodejs(ctx){
  const terminal=editor(ctx,-3.6,'TERMINAL',['node server.js','Service running'],{kind:'terminal'});typing(ctx,terminal,0,['node server.js','Service running']);
  const data=file(ctx,0,'notes.json',['note-7','Meeting ideas']);scan(ctx,data,1);
  const reply=app(ctx,3.6,{notes:['Meeting ideas'],status:'Notes received'});
  onStage(ctx,2,(p,a,playing)=>reply.renderApp({notes:['Meeting ideas'],slideLast:a&&playing!==false?(1-fract(p*2))*500:0,status:'Returned note list'}));
  travel(ctx,0,'Start service');travel(ctx,1,'Read notes.json');travel(ctx,2,'Notes reply',C.mint);
 },
 threejs(ctx){
  note3d(ctx,-3.6,0,{assemble:true});label(ctx,'CARD GEOMETRY',2.55).position.set(-3.6,1.83,.15);
  cameraProp(ctx,0,1);
  note3d(ctx,3.6,2,{turn:true});label(ctx,'LIVE 3D PREVIEW',2.55).position.set(3.6,1.83,.15);
  travel(ctx,0,'Build shape');travel(ctx,1,'Frame view');travel(ctx,2,'Draw frame',C.mint);
 },
 react(ctx){
  const component=file(ctx,-3.6,'NoteCard.jsx',['<NoteCard />','Reusable layout']);typing(ctx,component,0,['<NoteCard />','Reusable layout']);
  const state=file(ctx,0,'NOTES STATE',['note-1','note-2','Meeting ideas']);scan(ctx,state,1);
  const view=app(ctx,3.6,{notes:['First note','Second note','Meeting ideas']});
  onStage(ctx,2,(p,a,playing)=>view.renderApp({notes:['First note','Second note','Meeting ideas'],slideLast:a&&playing!==false?(1-fract(p*2))*580:0,status:'Render changed state'}));
  travel(ctx,0,'Component');travel(ctx,1,'New state');travel(ctx,2,'New card',C.mint);
 },
 nextjs(ctx){
  const pages=file(ctx,-3.6,'PROJECT PAGES',['app/notes/page','app/settings/page']);typing(ctx,pages,0,['app/notes/page','app/settings/page']);
  const route=editor(ctx,0,'ADDRESS BAR',['/notes','→ /settings'],{kind:'terminal'});scan(ctx,route,1,{rows:2});
  const view=app(ctx,3.6,{title:'SETTINGS',notes:['Appearance','Notes options']});
  onStage(ctx,2,(p,a,playing)=>{const settings=!a||playing===false||fract(p*2)>.5;view.title=settings?'SETTINGS':'NOTES APP';view.renderApp({title:view.title,notes:settings?['Appearance','Notes options']:['Meeting ideas'],input:'',save:!settings,status:'Address chooses page'})});
  travel(ctx,0,'Page files');travel(ctx,1,'/settings');travel(ctx,2,'Page response',C.mint);
 },
 typescript(ctx){
  const expected=file(ctx,-3.6,'TASK TYPE',['title: string','done: boolean']);typing(ctx,expected,0,['title: string','done: boolean']);
  const wrong=editor(ctx,0,'TYPE CHECK',['done: "yes"','Expected true/false'],{kind:'terminal',color:C.red});scan(ctx,wrong,1,{color:C.red});
  const corrected=file(ctx,3.6,'CORRECTED TASK',['done: true','Type check: PASS'],C.mint);typing(ctx,corrected,2,['done: true','Type check: PASS']);
  travel(ctx,0,'Declare type');travel(ctx,1,'Type error',C.red);travel(ctx,2,'Check again',C.mint);
 },
 python(ctx){
  const input=file(ctx,-3.6,'notes.csv',['Meeting ideas','', 'Fix Save']);typing(ctx,input,0,['Meeting ideas','', 'Fix Save'],'import_notes.py');
  const script=file(ctx,0,'import_notes.py',['Read each row','Skip blank title','Keep source id']);scan(ctx,script,1);
  const result=file(ctx,3.6,'imported_notes.json',['Meeting ideas','Fix Save','2 valid records'],C.mint);typing(ctx,result,2,['Meeting ideas','Fix Save','2 valid records']);
  travel(ctx,0,'CSV row');travel(ctx,1,'Valid record');travel(ctx,2,'JSON file',C.mint);
 },
 fastapi(ctx){
  const request=editor(ctx,-3.6,'POST /notes',['title:','Meeting ideas'],{kind:'terminal'});typing(ctx,request,0,['POST /notes','title: Meeting ideas']);
  const validate=checklist(ctx,0,'PYTHON ROUTE',['Required title','save_note()'],1);
  const reply=app(ctx,3.6,{notes:['Meeting ideas'],status:'note-7 returned'});scan(ctx,reply,2,{color:C.mint});
  travel(ctx,0,'POST title');travel(ctx,1,'Validate title');travel(ctx,2,'id + title',C.mint);
 },
 api(ctx){
  const request=file(ctx,-3.6,'SUPPORTED REQUEST',['POST /notes','title: Meeting ideas']);typing(ctx,request,0,['POST /notes','title: Meeting ideas']);
  const contract=checklist(ctx,0,'AGREED DETAILS',['Create note','Required title'],1);
  const reply=app(ctx,3.6,{notes:['Meeting ideas'],status:'Saved note'});
  onStage(ctx,2,(p,a,playing)=>{const success=!a||playing===false||fract(p*2)>.4;reply.renderApp({notes:success?['Meeting ideas']:[],status:success?'Saved note':'Error: Missing title'})});
  travel(ctx,0,'Request');travel(ctx,1,'Read fields');travel(ctx,2,'Success / error',C.mint);
 },
 sdk(ctx){
  const script=file(ctx,-3.6,'AGENT SCRIPT',['sdk.run(task)','Add a Notes page','and test it']);typing(ctx,script,0,['sdk.run(task)','Add a Notes page','and test it']);
  const ready=checklist(ctx,0,'SDK SOFTWARE',['Prepare request','Configured agent'],1);
  const result=editor(ctx,3.6,'TASK RESULT',['Changed: notes page','Tests: PASS','Or service error'],{kind:'terminal',color:C.mint});typing(ctx,result,2,['Changed: notes page','Tests: PASS','Or service error']);
  travel(ctx,0,'Run task');travel(ctx,1,'Agent request');travel(ctx,2,'Task result',C.mint);
 },
 pytorch(ctx){
  const example=file(ctx,-3.6,'YOUR EXPERIMENT',['Fix Save → Bug','Prediction: Feature'],C.amber);scan(ctx,example,0,{color:C.amber});
  const error=editor(ctx,0,'COMPARE LABELS',['Predicted: Feature','Correct: Bug','Measure mistake'],{kind:'terminal',color:C.red});scan(ctx,error,1,{color:C.red});
  const trained=numberModel(ctx,3.6,'TRAIN + TEST',[.4,.7,-.2],2,{training:true,testLine:'Test: Save crashes → Bug'});
  travel(ctx,0,'Fix Save');travel(ctx,1,'Error signal',C.red);travel(ctx,2,'Held-out test',C.mint);
 },
 ollama(ctx){
  const install=editor(ctx,-3.6,'OLLAMA APP',['Download model','Your local service'],{kind:'terminal',color:C.violet});
  onStage(ctx,0,(p,a)=>install.render(['Model download',Math.round((a?fract(p*1.5):1)*100)+'%','Installed software'],'Resources needed'));
  const local=editor(ctx,0,'LOCAL REQUEST',['Selected notes','→ localhost'],{kind:'terminal'});scan(ctx,local,1);
  const reply=app(ctx,3.6,{notes:['Plan next meeting'],status:'Local summary'});
  onStage(ctx,2,(p,a,playing)=>reply.renderApp({notes:['Plan next meeting'],slideLast:a&&playing!==false?(1-fract(p*2))*490:0,status:'Separate app feature'}));
  travel(ctx,0,'Model files');travel(ctx,1,'Summary request');travel(ctx,2,'Local reply',C.mint);
 },

 llm(ctx){
  const request=file(ctx,-3.6,'INPUT CONTEXT',['Add a Save button','app.js supplied']);typing(ctx,request,0,['Add a Save button','app.js supplied']);
  const draft=file(ctx,0,'PROPOSED CODE',['save.onclick = () => {','  addNote(title);','};']);typing(ctx,draft,1,['save.onclick = () => {','  addNote(title);','};'],'Language-model draft');
  const tested=checklist(ctx,3.6,'ACTUAL TEST',['Review the diff','Click Save','Check new note'],2);
  travel(ctx,0,'Task + app.js');travel(ctx,1,'Code draft',C.violet);travel(ctx,2,'Actual test',C.mint);
 },
 tokens(ctx){
  const sentence=file(ctx,-3.6,'REQUEST TEXT',['Add a Save button.']);typing(ctx,sentence,0,['Add a Save button.'],'Example sentence');
  chips(ctx,0,['Add','a','Save','button','.'],1);
  const ids=table(ctx,3.6,'EXAMPLE INPUT IDS','Piece → number',['Add → 21','Save → 84','. → 9'],2,{color:C.violet});
  ids.render(['5 example pieces','Add / a / Save','button / .'],'Actual split varies');
  scan(ctx,ids,2,{color:C.violet});
  travel(ctx,0,'Request text');travel(ctx,1,'Text pieces');travel(ctx,2,'Example ids',C.violet);
 },
 context(ctx){
  const task=file(ctx,-3.6,'TASK + INSTRUCTIONS',['Fix Save','Keep other features']);typing(ctx,task,0,['Fix Save','Keep other features']);
  const packed=meter(ctx,0,'LIMITED INPUT SPACE',10,1,{reserved:3});
  const budget=file(ctx,3.6,'KEEP USEFUL CONTEXT',['app.js + Save failure','Leave reply space','Remove long logs'],C.mint);scan(ctx,budget,2);
  travel(ctx,0,'Fix Save');travel(ctx,1,'Relevant files');travel(ctx,2,'Reply space',C.mint);
 },
 inference(ctx){
  const task=file(ctx,-3.6,'NEW TASK',['Add a Save button']);typing(ctx,task,0,['Add a Save button']);
  const fixed=numberModel(ctx,0,'ALREADY TRAINED',[.42,-.17,.81],1,{testLine:'Numbers stay fixed'});
  const draft=file(ctx,3.6,'NEW CODE DRAFT',['save.onclick = () => {','  addNote(title);','};'],C.mint);typing(ctx,draft,2,['save.onclick = () => {','  addNote(title);','};'],'Fresh output · check it');
  travel(ctx,0,'New task');travel(ctx,1,'Use fixed model',C.violet);travel(ctx,2,'Code draft',C.mint);
 },
 rag(ctx){
  const search=editor(ctx,-3.6,'PROJECT SEARCH',['How are notes saved?','→ docs/storage.md'],{kind:'terminal'});scan(ctx,search,0);
  const source=file(ctx,0,'docs/storage.md',['Saved in browser','storage'],C.amber);scan(ctx,source,1,{color:C.amber});
  const answer=file(ctx,3.6,'GROUNDED ANSWER',['Browser storage','Source:','docs/storage.md'],C.mint);typing(ctx,answer,2,['Browser storage','Source:','docs/storage.md']);
  travel(ctx,0,'Search files');travel(ctx,1,'Useful passage',C.amber);travel(ctx,2,'Cited answer',C.mint);
 },
 embeddings(ctx){
  const note=file(ctx,-3.6,'NOTE → NUMBERS',['Fix Save button','0.42  -0.17  0.81'],C.violet);typing(ctx,note,0,['Fix Save button','0.42  -0.17  0.81'],'Illustrative vector');
  const compare=table(ctx,0,'COMPARE MEANING','Query: repair Save',['Same embedding model','Fix Save: near','Change layout: farther'],1,{color:C.violet});
  const match=file(ctx,3.6,'CANDIDATE MATCH',['Fix Save button','Read the note','Check relevance'],C.mint);scan(ctx,match,2);
  travel(ctx,0,'Note text');travel(ctx,1,'Query numbers',C.violet);travel(ctx,2,'Candidate note',C.mint);
 },
 'vector-db'(ctx){
  const stored=table(ctx,-3.6,'INDEXED RECORD','id: note-7',['Fix Save button','tag: Bug','vector: .42 -.17 .81'],0,{color:C.violet});
  const filtered=table(ctx,0,'FILTER + SEARCH','repair Save · Bug',['✓ note-7 · Bug','× layout · Feature'],1,{color:C.amber});
  const result=file(ctx,3.6,'SEARCH RESULT',['note-7 · Bug','Fix Save button','Original source kept'],C.mint);typing(ctx,result,2,['note-7 · Bug','Fix Save button','Original source kept']);
  travel(ctx,0,'Store record');travel(ctx,1,'Bug filter');travel(ctx,2,'note-7',C.mint);
 },
 mcp(ctx){
  const tools=file(ctx,-3.6,'AVAILABLE TOOL',['inspect_page','Required: address']);typing(ctx,tools,0,['inspect_page','Required: address']);
  const request=file(ctx,0,'ALLOWED REQUEST',['inspect_page({',' address: Notes URL','})'],C.violet);typing(ctx,request,1,['inspect_page({',' address: Notes URL','})'],'Configured connection');
  const result=screenshot(ctx,3.6,'OBSERVED SNAPSHOT',{save:false,stage:2});
  travel(ctx,0,'Tool description');travel(ctx,1,'inspect_page',C.violet);travel(ctx,2,'Page observation',C.amber);
 },
 agents(ctx){
  const read=file(ctx,-3.6,'READ PROJECT',['app.js','Save test: FAILED'],C.amber);scan(ctx,read,0);
  const edit=diff(ctx,0,'EDIT app.js','- Save has no handler','+ Save calls addNote',1);
  const test=editor(ctx,3.6,'RUN SAVE TEST',['Save test: FAILED','Fix applied','Run again: PASS'],{kind:'terminal',color:C.mint});
  onStage(ctx,2,(p,a,playing)=>{const q=a&&playing!==false?fract(p*2):.9;test.render(q<.4?['Save test: FAILED','Run corrected code…']:['Save test: PASS','Finish this task'],'Check actual result')});
  travel(ctx,0,'Read + test');travel(ctx,1,'Apply edit',C.amber);travel(ctx,2,'Run test',C.mint);
 },
 finetuning(ctx){
  const data=file(ctx,-3.6,'YOUR EXPERIMENT',['Review input → output','Summary + Tests','Curated examples'],C.violet);scan(ctx,data,0,{color:C.violet});
  const train=numberModel(ctx,0,'EXTRA TRAINING',[.42,-.17,.81],1,{training:true,testLine:'Separate experiment'});
  const held=file(ctx,3.6,'HELD-OUT REVIEW',['New review case','Summary: checked','Tests: checked'],C.mint);typing(ctx,held,2,['New review case','Summary: checked','Tests: checked'],'Measure unseen examples');
  travel(ctx,0,'Training examples');travel(ctx,1,'Update numbers',C.amber);travel(ctx,2,'New-case test',C.mint);
 },
 git(ctx){
  const change=diff(ctx,-3.6,'WORKING DIFF','- Save has no handler','+ Save calls addNote',0);
  const commit=editor(ctx,0,'LOCAL COMMIT',['Stage app.js','Fix Save handler','Commit saved'],{kind:'terminal'});typing(ctx,commit,1,['Stage app.js','Fix Save handler','Commit saved']);
  commitHistory(ctx,3.6,2,{branch:true});
  travel(ctx,0,'Review diff');travel(ctx,1,'Save commit');travel(ctx,2,'Experiment branch',C.violet);
 },
 github(ctx){
  const push=editor(ctx,-3.6,'AUTHORIZED PUSH',['Local commits','→ online repository'],{kind:'terminal'});scan(ctx,push,0);
  const pr=checklist(ctx,0,'PULL REQUEST',['Files changed','Tests result','Review discussion'],1);
  const merge=editor(ctx,3.6,'REVIEW DECISION',['Read the diff','Check the tests','Then decide merge'],{kind:'terminal',color:C.mint});typing(ctx,merge,2,['Read the diff','Check the tests','Then decide merge'],'Deployment is separate');
  travel(ctx,0,'Push commits');travel(ctx,1,'Open review');travel(ctx,2,'Reviewed change',C.mint);
 },

 npm(ctx){
  const manifest=file(ctx,-3.6,'package.json',['dependencies: three','scripts: build']);typing(ctx,manifest,0,['dependencies: three','scripts: build']);
  const locked=table(ctx,0,'INSTALL + LOCK','package-lock.json',['Exact versions saved','Dependencies installed'],1,{color:C.violet});
  const build=editor(ctx,3.6,'npm run build',['Compile project','Create dist/','Build: PASS'],{kind:'terminal',color:C.mint});typing(ctx,build,2,['Compile project','Create dist/','Build: PASS'],'Read actual build result');
  travel(ctx,0,'Manifest');travel(ctx,1,'Locked packages',C.violet);travel(ctx,2,'dist/ files',C.mint);
 },
 vercel(ctx){
  const repo=file(ctx,-3.6,'CONNECTED REPOSITORY',['Authorized project','Reviewed commit']);scan(ctx,repo,0);
  const deploy=checklist(ctx,0,'BUILD + PUBLISH',['Read source','Build project','Publish address'],1);
  const mobile=phone(ctx,3.6,2,{input:'Meeting ideas',notes:['Meeting ideas'],status:'Save checked on phone'});pointer(ctx,mobile,2);
  travel(ctx,0,'Project source');travel(ctx,1,'Published build');travel(ctx,2,'Real URL check',C.mint);
 },
 frontend(ctx){
  const visible=app(ctx,-3.6,{input:'',notes:[],status:'Input · Save · list'});scan(ctx,visible,0,{rows:2});
  const interact=app(ctx,0,{input:'Meeting ideas'});pointer(ctx,interact,1);
  onStage(ctx,1,(p,a,playing)=>{const q=a&&playing!==false?fract(p*2):.9;interact.renderApp({input:'Meeting ideas'.slice(0,Math.min(13,Math.floor(q*23))),status:q>.7?'Save clicked':''})});
  const response=app(ctx,3.6,{notes:['Meeting ideas'],status:'Saved note'});
  onStage(ctx,2,(p,a,playing)=>{const ok=!a||playing===false||fract(p*2)>.3;response.renderApp({notes:ok?['Meeting ideas']:[],slideLast:a&&playing!==false&&ok?(1-fract(p*2))*480:0,status:ok?'Saved note':'Show the actual error'})});
  travel(ctx,0,'Visible controls');travel(ctx,1,'User action',C.amber);travel(ctx,2,'Honest feedback',C.mint);
 },
 backend(ctx){
  const request=file(ctx,-3.6,'INCOMING REQUEST',['POST /notes','Meeting ideas']);typing(ctx,request,0,['POST /notes','Meeting ideas']);
  const validation=checklist(ctx,0,'BEHIND THE PAGE',['Validate title','Insert note record'],1);
  const reply=editor(ctx,3.6,'SERVER REPLY',['id: note-7','title: Meeting ideas'],{kind:'terminal',color:C.mint});
  onStage(ctx,2,(p,a,playing)=>{const ok=!a||playing===false||fract(p*2)>.3;reply.render(ok?['id: note-7','title: Meeting ideas']:['Missing title','No note inserted'],'Truthful success / error')});
  travel(ctx,0,'Notes request');travel(ctx,1,'Validate + save');travel(ctx,2,'Actual reply',C.mint);
 },
 server(ctx){
  const start=editor(ctx,-3.6,'LISTENING SERVICE',['node server.js','localhost:3000'],{kind:'terminal'});typing(ctx,start,0,['node server.js','localhost:3000'],'Waiting for requests');
  const incoming=editor(ctx,0,'BROWSER REQUEST',['GET /notes','Handle this address'],{kind:'terminal'});scan(ctx,incoming,1);
  const returned=app(ctx,3.6,{notes:['Meeting ideas'],status:'Notes page returned'});
  onStage(ctx,2,(p,a,playing)=>{const found=!a||playing===false||fract(p*2)>.3;returned.renderApp({notes:found?['Meeting ideas']:[],status:found?'Notes page returned':'Unknown page: not found'})});
  travel(ctx,0,'Listen address');travel(ctx,1,'GET /notes');travel(ctx,2,'Page response',C.mint);
 },
 database(ctx){
  const record=table(ctx,-3.6,'SAVE RECORD','id: note-7',['title: Meeting ideas'],0);
  const query=editor(ctx,0,'REOPEN + QUERY',['Find note-7','Original record'],{kind:'terminal'});typing(ctx,query,1,['Find note-7','Original record']);
  const returned=app(ctx,3.6,{notes:['Meeting ideas'],status:'Read saved note-7'});
  onStage(ctx,2,(p,a,playing)=>returned.renderApp({notes:['Meeting ideas'],slideLast:a&&playing!==false?(1-fract(p*2))*510:0,status:'Same original record'}));
  travel(ctx,0,'Save note-7');travel(ctx,1,'Find note-7');travel(ctx,2,'Meeting ideas',C.mint);
 },
 cloud(ctx){
  const laptop=app(ctx,-3.6,{notes:['Meeting ideas'],status:'Send to remote service'});scan(ctx,laptop,0);
  rack(ctx,0);
  const phoneView=phone(ctx,3.6,2,{notes:['Meeting ideas'],status:'Same saved note'});
  onStage(ctx,2,(p,a,playing)=>{const online=!a||playing===false||fract(p*2)>.25;phoneView.renderApp({notes:online?['Meeting ideas']:[],status:online?'Same saved note':'Offline: wait to sync'})});
  travel(ctx,0,'Save note');travel(ctx,1,'Authorized fetch',C.blue);travel(ctx,2,'Same note',C.mint);
 },
 'frontier-model'(ctx){
  const tasks=table(ctx,-3.6,'CHALLENGING TASKS','Checked task cases',['Save bug','Data migration','Page change'],0,{color:C.violet});
  const results=table(ctx,0,'EARLIER → LATER','Same tests; invented samples',['Save: PASS → PASS','Migration: FAIL → PASS','Page: FAIL → FAIL'],1,{color:C.amber});
  const root=group(ctx,3.6,.52,0);box(ctx,2.69,1.94,.19,ctx.metal,root,.11);
  label(ctx,'RECHECK NEWER RESULTS',2.31).position.set(3.6,1.33,.15);
  segment(ctx,v(-1.07,.02,.17),v(1.07,.02,.17),C.blue,.025,root);
  for(let i=0;i<4;i++){const dot=sphere(ctx,.071,ctx.color(0x789eb3),root);dot.position.set(-1.01+i*.67,.02,.18)}
  label(ctx,'Earlier',.93).position.set(2.75,.08,.24);label(ctx,'Later',.82).position.set(4.46,.08,.24);
  const mark=box(ctx,.34,.59,.11,ctx.color(C.mint),root,.08);
  onStage(ctx,2,(p,a)=>mark.position.set(lerp(-.85,.84,a?fract(p*1.8):.85),.36,.27));
  travel(ctx,0,'Task cases');travel(ctx,1,'Verify results');travel(ctx,2,'Capability check',C.mint);
 },
 multimodal(ctx){
  const input=screenshot(ctx,-3.6,'TEXT + SCREENSHOT',{save:false,stage:0});
  const inspect=editor(ctx,0,'LOOK + READ UI CODE',['Save is missing','Check button area','Read app.js'],{kind:'terminal',color:C.amber});scan(ctx,inspect,1,{color:C.amber});
  const revised=screenshot(ctx,3.6,'REVISED PREVIEW',{save:true,stage:2});pointer(ctx,revised,2);
  onStage(ctx,2,(p,a,playing)=>{const q=a&&playing!==false?fract(p*2):.9;revised.renderApp({save:true,input:'Meeting ideas',notes:q>.55?['Meeting ideas']:[],slideLast:a&&playing!==false&&q>.55?(1-(q-.55)/.45)*450:0,status:'Check the actual Save click'})});
  travel(ctx,0,'Text + image');travel(ctx,1,'Inspect mismatch');travel(ctx,2,'UI + click test',C.mint);
 },
 'open-weights'(ctx){
  download(ctx,-3.6,'PUBLISHED MODEL',0);
  const requirements=checklist(ctx,0,'READ REQUIREMENTS',['Licence permits use','Suitable runtime','Enough memory'],1);
  const local=editor(ctx,3.6,'SEPARATE LOCAL MODEL',['Selected Notes text','→ short summary','Plan next meeting'],{kind:'terminal',color:C.mint});typing(ctx,local,2,['Selected Notes text','→ short summary','Plan next meeting'],'Not the coding assistant');
  travel(ctx,0,'Model number files',C.violet);travel(ctx,1,'Licence + runtime');travel(ctx,2,'Local summary',C.mint);
 },
 parameters(ctx){
  const learned=numberModel(ctx,-3.6,'LEARNED NUMBERS',[.42,-.17,.81],0,{testLine:'Separate classifier'});
  const predict=numberModel(ctx,0,'USE FIXED NUMBERS',[.42,-.17,.81],1,{testLine:'Fix Save → Bug'});
  const updated=numberModel(ctx,3.6,'TRAINING + NEW TEST',[.42,-.17,.81],2,{training:true,testLine:'New test → Bug'});
  travel(ctx,0,'Learned settings',C.violet);travel(ctx,1,'Fix Save → Bug');travel(ctx,2,'Training feedback',C.amber);
 },
 hallucinations(ctx){
  const claim=editor(ctx,-3.6,'UNSUPPORTED CLAIM',['All tests passed','No result shown'],{kind:'terminal',color:C.amber});typing(ctx,claim,0,['All tests passed','No result shown'],'Confident words ≠ evidence');
  const evidence=editor(ctx,0,'ACTUAL TERMINAL',['Save test FAILED','Read the real result'],{kind:'terminal',color:C.red});scan(ctx,evidence,1,{color:C.red});
  const correct=editor(ctx,3.6,'CORRECT + RETEST',['Previous claim wrong','Fix Save','Fresh Save test: PASS'],{kind:'terminal',color:C.mint});typing(ctx,correct,2,['Previous claim wrong','Fix Save','Fresh Save test: PASS'],'A new test supplies evidence');
  travel(ctx,0,'Confident claim',C.amber);travel(ctx,1,'Failed test',C.red);travel(ctx,2,'Fresh evidence',C.mint);
 }
};
function heroScene(ctx){
 const task=file(ctx,-3.0,'CODING REQUEST',['Add a Save button','Keep existing features']);
 typing(ctx,task,0,['Add a Save button','Keep existing features'],'A clear task + project files');
 const code=diff(ctx,0,'EDIT app.js','- Save has no handler','+ Save calls addNote',1);
 const test=checklist(ctx,3.0,'VERIFY THE CHANGE',['Read the diff','Run the Save test','Check the Notes app'],2);
 travel(ctx,0,'Task + project',C.blue);travel(ctx,1,'Edit file',C.amber);travel(ctx,2,'Actual test',C.mint);
}
function makeLesson(ctx,lesson,hero){
 ctx.storyStart=ctx.world.children.length;
 workbench(ctx);
 if(hero){heroScene(ctx);return}
 const handler=handlers[lesson.id];
 if(!handler)throw new Error('No authored AI coding scene for '+lesson.id);
 handler(ctx);
}

function prepareFocus(ctx){
 if(ctx.hero)return;
 ctx.focusMaterials=[];ctx.originalMaterials=new Set();
 ctx.storyRoots=ctx.world.children.slice(ctx.storyStart).filter(root=>!root.userData.storyEnvironment);
 for(const root of ctx.storyRoots)root.traverse(obj=>{
  if(!obj.material)return;
  const original=Array.isArray(obj.material)?obj.material:[obj.material];
  const cloned=original.map(mat=>{
   const next=mat.clone();ctx.originalMaterials.add(mat);
   ctx.focusMaterials.push({obj,root,material:next,color:next.color?.clone(),opacity:next.opacity,emissive:next.emissiveIntensity});
   return next;
  });
  obj.material=Array.isArray(obj.material)?cloned:cloned[0];
 });
}
function restoreFocus(ctx){
 ctx.storyRoots?.forEach(root=>{if(root.userData.clippedForFocus){root.visible=root.userData.storyVisible;root.userData.clippedForFocus=false}});
 ctx.focusMaterials?.forEach(({material,color,opacity,emissive})=>{if(color)material.color.copy(color);material.opacity=opacity;if(emissive!==undefined)material.emissiveIntensity=emissive});
}
function applyFocus(ctx,stage,focused=false){
 ctx.focusMaterials?.forEach(({obj,root,material})=>{
  const active=root.userData.storyMoving||(ctx.lessonId==='pytorch'&&stage===0&&root.userData.storyModel)||nearFocus(ctx,root.position.x,stage);
  if(!active){if(material.color)material.color.multiplyScalar(obj.isSprite?.65:.34);if(material.emissiveIntensity!==undefined)material.emissiveIntensity*=.12;material.opacity*=obj.isSprite?.65:.6}
 });
 if(focused)ctx.storyRoots?.forEach(root=>{
  const active=root.userData.storyMoving||root.userData.storyPath||nearFocus(ctx,root.position.x,stage);
  if(!active){root.userData.storyVisible=root.visible;root.userData.clippedForFocus=true;root.visible=false}
 });
}

function buildWorld(renderer,lesson,hero){
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x0a1526);scene.fog=new THREE.Fog(0x0a1526,19,38);
 const world=new THREE.Group();scene.add(world);
 const glowCanvas=document.createElement('canvas');glowCanvas.width=128;glowCanvas.height=128;
 const g=glowCanvas.getContext('2d');const gradient=g.createRadialGradient(64,64,0,64,64,64);
 gradient.addColorStop(0,'rgba(255,255,255,1)');gradient.addColorStop(.16,'rgba(255,255,255,.7)');gradient.addColorStop(.4,'rgba(255,255,255,.14)');gradient.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=gradient;g.fillRect(0,0,128,128);const glowTexture=new THREE.CanvasTexture(glowCanvas);
 const ctx={scene,world,animate:[],glowTexture,hero,lessonId:lesson.id};
 ctx.metal=material(0x2d4253,{metalness:.72,roughness:.33});
 ctx.screen=material(0x081d2d,{metalness:.2,roughness:.27,emissive:0x133044,emissiveIntensity:.12});
 ctx.paper=material(0xdbe5e8,{metalness:.02,roughness:.67});
 ctx.transparent=material(0x75bfff,{transparent:true,opacity:.09,metalness:.14,roughness:.17,depthWrite:false,side:THREE.DoubleSide});
 ctx.color=color=>material(color);
 ctx.light=color=>material(color,{emissive:color,emissiveIntensity:.65,metalness:.19,roughness:.26});
 ctx.glass=(color,opacity=.68)=>new THREE.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false});
 const environment=new RoomEnvironment();const pmrem=new THREE.PMREMGenerator(renderer);
 const target=pmrem.fromScene(environment,.04);scene.environment=target.texture;scene.environmentIntensity=.65;
 environment.dispose();pmrem.dispose();ctx.environmentTarget=target;
 const ambient=new THREE.HemisphereLight(0xbbddf1,0x172234,.85);scene.add(ambient);
 const key=new THREE.DirectionalLight(0xfff1df,2.8);key.position.set(-4,8,8);key.castShadow=true;
 key.shadow.mapSize.set(window.innerWidth<700?512:1024,window.innerWidth<700?512:1024);key.shadow.camera.left=-8;key.shadow.camera.right=8;key.shadow.camera.top=7;key.shadow.camera.bottom=-5;key.shadow.normalBias=.045;key.shadow.bias=-.0002;scene.add(key);
 const rim=new THREE.DirectionalLight(C.blue,2.5);rim.position.set(6,5,-4);scene.add(rim);
 const coral=new THREE.PointLight(C.red,28,18,2);coral.position.set(-5,3,1);scene.add(coral);
 const blue=new THREE.PointLight(C.blue,18,16,2);blue.position.set(4,3,2);scene.add(blue);
 // The teaching subjects receive the studio reflections; the matte floor keeps
 // a quiet navy silhouette and receives their shadows without a gray glare band.
 const floor=mesh(ctx,new THREE.PlaneGeometry(38,38),new THREE.MeshStandardMaterial({color:0x030b19,roughness:1,metalness:0,envMapIntensity:0}));
 floor.rotation.x=-Math.PI/2;floor.position.y=-1.82;floor.castShadow=false;
 const backdropCanvas=document.createElement('canvas');backdropCanvas.width=1024;backdropCanvas.height=768;
 const bg=backdropCanvas.getContext('2d');const wash=bg.createLinearGradient(0,0,0,768);wash.addColorStop(0,'#081421');wash.addColorStop(.54,'#20394e');wash.addColorStop(1,'#081825');bg.fillStyle=wash;bg.fillRect(0,0,1024,768);
 const warm=bg.createRadialGradient(170,330,0,170,330,420);warm.addColorStop(0,'rgba(146,91,78,.32)');warm.addColorStop(1,'rgba(146,91,78,0)');bg.fillStyle=warm;bg.fillRect(0,0,1024,768);
 const cool=bg.createRadialGradient(780,330,0,780,330,430);cool.addColorStop(0,'rgba(53,138,171,.3)');cool.addColorStop(1,'rgba(53,138,171,0)');bg.fillStyle=cool;bg.fillRect(0,0,1024,768);
 const backdropTex=new THREE.CanvasTexture(backdropCanvas);backdropTex.colorSpace=THREE.SRGBColorSpace;
 const backdrop=mesh(ctx,new THREE.PlaneGeometry(29,18),new THREE.MeshBasicMaterial({map:backdropTex}),world);backdrop.position.set(0,5,-7);backdrop.castShadow=false;
 const family=hero?'hero':storyFamily(lesson.id);
 if(hero)for(const side of [-1,1]){
  const wall=box(ctx,1.5,8,.2,material(0x14283c,{metalness:.24,roughness:.59}),world,.06);wall.position.set(side*9,1.8,-4);wall.rotation.y=-side*.35;wall.castShadow=false;
  const strip=box(ctx,.034,6.1,.025,ctx.light(side<0?C.red:C.blue),world,.008);strip.position.set(side*8.47,1.8,-3.6);strip.material.emissiveIntensity=.35;strip.castShadow=false;
 }
 if(hero){
  const arch=mesh(ctx,new THREE.TorusGeometry(7.25,.075,8,96,Math.PI),material(0x365365,{metalness:.58,roughness:.34}),world);arch.position.set(0,-1.55,-5.5);arch.castShadow=false;
  const inlay=mesh(ctx,new THREE.TorusGeometry(7.09,.012,6,96,Math.PI),ctx.glass(C.blue,.19),world);inlay.position.copy(arch.position);inlay.position.z+=.02;inlay.castShadow=false;
 }else if(family==='information'){
  for(const side of [-1,1]){const panel=box(ctx,2.9,3.35,.11,material(0x152e42,{metalness:.15,roughness:.76,clearcoat:0}),world,.07);panel.position.set(side*4.15,.88,-4.2);panel.rotation.y=-side*.13;panel.castShadow=false;}
 }else if(family==='model'){
  const frame=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(4.1,3.2,.1)),new THREE.LineBasicMaterial({color:0x375870,transparent:true,opacity:.25}));frame.position.set(0,.75,-2.9);world.add(frame);
 }else if(family==='meaning'){
  for(let i=0;i<3;i++){const pane=box(ctx,1.4,3.45,.08,material(0x142f43,{metalness:.11,roughness:.82,clearcoat:0}),world,.04);pane.position.set((i-1)*1.55,.68,-3.1-Math.abs(i-1)*.27);pane.rotation.y=(i-1)*-.17;pane.castShadow=false;}
 }else if(family==='project'){
  for(let i=0;i<4;i++){const panel=box(ctx,1.55,2.9,.095,material(0x1a293e,{metalness:.15,roughness:.81,clearcoat:0}),world,.04);panel.position.set((i-1.5)*2.75,.2+i*.17,-4.1);panel.rotation.y=.13;panel.castShadow=false;}
 }
 // Seeded positions make the scene repeatable while keeping the decorative field restrained.
 const dustGeometry=new THREE.BufferGeometry();const positions=[];for(let i=0;i<(hero?24:0);i++)positions.push(Math.sin(i*127.13)*12,1+fract(Math.sin(i*71.1)*981.77)*6,-4-fract(Math.sin(i*28.74)*167.53)*8);
 dustGeometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 const dust=new THREE.Points(dustGeometry,new THREE.PointsMaterial({color:C.blue,size:.05,map:glowTexture,transparent:true,opacity:hero?.55:.2,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(dust);
 makeLesson(ctx,lesson,hero);
 prepareFocus(ctx);
 return ctx;
}

export function mountDiagram(container,lesson,{reduced=false,onStep=()=>{},hero=container.classList.contains('orbit-art'),guided=!hero}={}){
 if(!hero&&hasTeachingDiagram(lesson.id))return mountTeachingDiagram(container,lesson,{reduced,onStep,guided});
 container.dataset.renderer='three';
 let playing=!reduced,disposed=false,raf=0,t=0,last=0,lastStage=-1,visible=true,inFrame=false,interacting=false,lostContext=false,selectedStage=0;
 let focused=!hero&&window.innerWidth<600,lastFramedStage=-1,frameCamera=()=>{};
 let renderer,controls,ctx,camera,observer,intersection;
 container.innerHTML='';
 container.style.position='relative';
 const info=hero?{title:'Ask, edit, and check an AI coding change',description:'A request to add Save leads to an app.js file change, then a review of the diff, a Save test, and the Notes app result.'}:sceneCatalog[lesson.id];
 const viewport=document.createElement('div');viewport.className='scene-viewport';
 const announce=document.createElement('div');announce.className='scene-caption';announce.textContent='Ask. Edit. Check.';
 const overlay=document.createElement('div');overlay.className='scene-overlay';overlay.setAttribute('aria-hidden','true');
 overlay.innerHTML='<span class="scene-state-dot"></span><span class="scene-mode">LIVE 3D</span>';
 const hint=document.createElement('span');hint.className='scene-hint';hint.textContent='Drag to explore';
 const storySteps=document.createElement('div');storySteps.className='scene-story-steps';storySteps.setAttribute('role','group');storySteps.setAttribute('aria-label','Choose a step in the illustration');
 storySteps.innerHTML=lesson.labels.map((label,i)=>'<button type="button" data-scene-step="'+i+'" aria-pressed="'+(i===0)+'"><span aria-hidden="true">'+(i+1)+'</span><strong>'+esc(label)+'</strong></button>').join('');
 const storyCaption=document.createElement('div');storyCaption.className='scene-story-caption';storyCaption.setAttribute('aria-live','polite');storyCaption.setAttribute('aria-atomic','true');
 storyCaption.innerHTML='<span class="scene-story-kicker">STEP 1 · TEACHING ILLUSTRATION</span><strong class="scene-story-title">'+esc(lesson.labels[0])+'</strong><p class="scene-story-action">'+esc(lesson.visualGuide?.[0]||lesson.steps[0])+'</p>';
 container.append(viewport);if(!hero)container.append(storySteps,storyCaption);
 const updateStory=stage=>{
  const changed=container.dataset.stage!==String(stage);
  selectedStage=stage;container.dataset.stage=String(stage);
  if(hero||!changed)return;
  storySteps.querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===stage)));
  storyCaption.querySelector('.scene-story-kicker').textContent='STEP '+(stage+1)+' · TEACHING ILLUSTRATION';
  storyCaption.querySelector('.scene-story-title').textContent=lesson.labels[stage];
  storyCaption.querySelector('.scene-story-action').textContent=lesson.visualGuide?.[stage]||lesson.steps[stage];
 };
 const fallback=message=>{
  viewport.innerHTML='<div class="scene-error"><strong>'+esc(message)+'</strong><p>'+esc(info.description)+'</p><p>'+(hero?'Choose a lesson below to follow the explanation.':'Choose a numbered step below to read what the illustration shows.')+'</p></div>';
 };
 const unavailableStep=stage=>{const i=Math.max(0,Math.min(2,stage));updateStory(i);onStep(i,(i+.82)/3,false)};
 const storyClick=e=>{const button=e.target.closest('[data-scene-step]');if(button){const stage=Number(button.dataset.sceneStep);if(lostContext||!ctx){unavailableStep(stage);return}playing=false;last=0;cancelAnimationFrame(raf);raf=0;t=(stage+.52)/3;selectedStage=stage;updateStory(stage);renderStep(true);updateMode();onStep(stage,t,false)}};
 storySteps.addEventListener('click',storyClick);
 let renderStep=()=>{},updateMode=()=>{};
 try{
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,window.innerWidth<700?1.5:1.8));
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  const canvas=renderer.domElement;canvas.className='three-scene-canvas';canvas.style.display='block';canvas.style.width='100%';canvas.style.height='100%';
  canvas.setAttribute('role','img');canvas.setAttribute('aria-label',(hero?'An AI coding workflow':lesson.title)+'. '+info.description+'. The diagram is a teaching illustration.');
  viewport.append(canvas,overlay,hint);if(hero)viewport.append(announce);
  camera=new THREE.PerspectiveCamera(40,1,.1,90);
  camera.position.set(6,6,14);
  ctx=buildWorld(renderer,lesson,hero);
  controls=new OrbitControls(camera,canvas);controls.target.set(0,.3,0);controls.enablePan=false;controls.enableZoom=false;
  controls.enableDamping=false;controls.minPolarAngle=.58;controls.maxPolarAngle=1.47;controls.minAzimuthAngle=-.48;controls.maxAzimuthAngle=.48;
  controls.rotateSpeed=.52;
  // Keep ordinary vertical swipes available to the mobile page. Orbiting remains available
  // with a horizontal gesture and the explicit, keyboard-accessible view buttons.
  canvas.style.touchAction='pan-y';
  let lastPointer=null;
  const pointerStart=e=>{interacting=true;lastPointer=e.pointerId;hint.textContent='Explore the scene';};
  const pointerEnd=e=>{if(lastPointer===e.pointerId){interacting=false;lastPointer=null;hint.textContent='Drag to explore';}};
  canvas.addEventListener('pointerdown',pointerStart);
  canvas.addEventListener('pointerup',pointerEnd);
  canvas.addEventListener('pointercancel',pointerEnd);
  const mode=()=>{overlay.querySelector('.scene-mode').textContent=playing?'ANIMATION PLAYING':'ANIMATION PAUSED';overlay.classList.toggle('is-paused',!playing)};
  updateMode=mode;
  const paint=(notify=true)=>{
   if(disposed||!ctx||inFrame)return;
   if(lostContext){if(notify){const stage=Math.min(2,Math.floor(t*3));lastStage=stage;updateStory(stage);onStep(stage,t,false)}return}
   inFrame=true;
   const stage=Math.min(2,Math.floor(t*3));
   updateStory(stage);
   restoreFocus(ctx);
   ctx.animate.forEach(fn=>fn(t,stage,playing));
   if(focused&&stage!==lastFramedStage)frameCamera(false);
   applyFocus(ctx,stage,focused);
   controls.update();renderer.render(ctx.scene,camera);
   container.dataset.scene=lesson.id;container.dataset.stage=String(stage);container.dataset.animation=playing?'playing':'paused';
   if(notify&&stage!==lastStage){lastStage=stage;onStep(stage,t,playing)}
   inFrame=false;
  };
  renderStep=paint;
  const cameraHome=(repaint=true)=>{
   const aspect=Math.max(.6,viewport.clientWidth/Math.max(viewport.clientHeight,1));
   const wideText=false;
   const halfWidth=hero?4.7:wideText?(focused?4.55:4.95):5.58;
   let distance=Math.max(hero?7.8:wideText?6.1:6.8,halfWidth/(Math.tan(THREE.MathUtils.degToRad(20))*aspect)),targetX=0,targetY=hero?.85:.5,targetZ=0;
   const viewDirection=v(0,.25,.975).normalize();
   if(focused&&!wideText){
    const bounds=new THREE.Box3();ctx.world.updateMatrixWorld(true);
    for(const root of ctx.storyRoots||[])if(!root.userData.storyMoving&&!root.userData.storyPath&&nearFocus(ctx,root.position.x,selectedStage))root.traverse(obj=>{
     if(obj.isMesh&&obj.geometry){obj.geometry.computeBoundingBox();bounds.union(obj.geometry.boundingBox.clone().applyMatrix4(obj.matrixWorld))}
     else if(obj.isSprite&&obj.userData.storyLabel){const size=obj.getWorldScale(v(0,0,0));bounds.union(new THREE.Box3().setFromCenterAndSize(obj.getWorldPosition(v(0,0,0)),v(size.x,size.y,.05)))}
    });
    if(bounds.isEmpty())bounds.setFromCenterAndSize(v(focusX(ctx,selectedStage),.6,0),v(2.2,2.4,1));
    const center=bounds.getCenter(v(0,0,0)),up=v(0,viewDirection.z,-viewDirection.y),tanHalfFov=Math.tan(THREE.MathUtils.degToRad(20));
    distance=3.2;
    for(const x of [bounds.min.x,bounds.max.x])for(const y of [bounds.min.y,bounds.max.y])for(const z of [bounds.min.z,bounds.max.z]){
     const offset=v(x,y,z).sub(center),towardCamera=offset.dot(viewDirection),screenUp=offset.dot(up);
     distance=Math.max(distance,towardCamera+1.15*Math.max(Math.abs(offset.x)/(tanHalfFov*aspect),Math.abs(screenUp)/tanHalfFov));
    }
    targetX=center.x;targetY=center.y;targetZ=center.z;
   }
   controls.target.set(targetX,targetY,targetZ);camera.position.copy(controls.target).addScaledVector(viewDirection,distance);lastFramedStage=selectedStage;controls.update();container.dataset.view=focused?'focused':'overview';if(repaint)paint(false);
  };
  frameCamera=cameraHome;
  const resize=()=>{
   if(disposed)return;
   const w=Math.max(viewport.clientWidth,1),h=Math.max(viewport.clientHeight,1);
   renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();cameraHome();
  };
  const schedule=()=>{if(!raf&&!disposed)raf=requestAnimationFrame(tick)};
  const tick=now=>{
   raf=0;if(disposed)return;
   if(playing&&visible&&document.visibilityState==='visible'){
    if(last){
     const elapsed=Math.min(now-last,160);
     // Play the complete three-step explanation and loop it until paused.
     t=fract(t+elapsed/24000);
    }
    last=now;paint();schedule();
   }else last=0;
  };
  const change=()=>{if(!playing)paint(false)};
  const visibility=()=>{last=0;if(document.visibilityState==='visible'&&playing&&visible)schedule()};
  const lost=e=>{
   e.preventDefault();lostContext=true;playing=false;last=0;cancelAnimationFrame(raf);raf=0;mode();
   fallback('3D graphics were interrupted');
   container.dataset.animation='unavailable';
   onStep(Math.min(2,Math.floor(t*3)),t,false);
  };
  canvas.addEventListener('webglcontextlost',lost);
  controls.addEventListener('change',change);document.addEventListener('visibilitychange',visibility);
  observer=new ResizeObserver(resize);observer.observe(viewport);
  intersection=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting!==false;last=0;if(visible&&playing)schedule()},{rootMargin:'60px'});
  intersection.observe(viewport);
  resize();mode();paint();if(playing)schedule();
  return {
   pause(){playing=false;last=0;cancelAnimationFrame(raf);raf=0;mode();paint(false)},
   play(){if(disposed||lostContext)return;playing=true;last=0;mode();paint(false);onStep(selectedStage,t,true);schedule()},
   replay({animate=!reduced}={}){if(disposed||lostContext)return;cancelAnimationFrame(raf);raf=0;t=0;last=0;playing=animate;mode();paint();onStep(0,t,playing);if(playing)schedule()},
   step(i){playing=false;last=0;cancelAnimationFrame(raf);raf=0;t=(Math.max(0,Math.min(2,i))+.52)/3;mode();paint();onStep(selectedStage,t,false)},
   rotate(direction){if(lostContext)return;const spherical=new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));spherical.theta=THREE.MathUtils.clamp(spherical.theta+direction*.18,-.48,.48);camera.position.copy(v(0,0,0).setFromSpherical(spherical)).add(controls.target);controls.update();paint(false)},
   resetView(){focused=false;cameraHome()},
   focusView(enabled=true){if(lostContext)return;focused=Boolean(enabled);cameraHome()},
   get focused(){return focused},
   get playing(){return playing},
   get guided(){return guided},
   destroy(){
    disposed=true;cancelAnimationFrame(raf);observer?.disconnect();intersection?.disconnect();
    document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('webglcontextlost',lost);
    canvas.removeEventListener('pointerdown',pointerStart);canvas.removeEventListener('pointerup',pointerEnd);canvas.removeEventListener('pointercancel',pointerEnd);
    storySteps.removeEventListener('click',storyClick);
    controls.removeEventListener('change',change);controls.dispose();
    disposeWorld(ctx);renderer.dispose();renderer.forceContextLoss();container.innerHTML='';
   }
  };
 }catch(error){
  if(ctx)disposeWorld(ctx);if(renderer)renderer.dispose();fallback('3D graphics are unavailable on this device');
  container.dataset.scene=lesson.id;container.dataset.animation='unavailable';updateStory(0);
  playing=false;onStep(0,0,false);
  return {pause(){playing=false},play(){playing=false},replay(){unavailableStep(0)},step:unavailableStep,rotate(){},resetView(){},focusView(){},get focused(){return false},get playing(){return false},get guided(){return guided},destroy(){disposed=true;storySteps.removeEventListener('click',storyClick);container.innerHTML=''}};
 }
}

function disposeWorld(ctx){
 const geometries=new Set(),materials=new Set(),textures=new Set([ctx.glowTexture]);
 ctx.scene.traverse(obj=>{
  if(obj.geometry)geometries.add(obj.geometry);
  const list=Array.isArray(obj.material)?obj.material:[obj.material];
  for(const mat of list.filter(Boolean)){
   materials.add(mat);if(mat.map)textures.add(mat.map);
  }
 });
 geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());ctx.originalMaterials?.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());ctx.environmentTarget?.dispose();
}
