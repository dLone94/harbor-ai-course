import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C={mint:0x68e8c2,blue:0x63d8f0,violet:0xaaa4f8,amber:0xffc77a,white:0xe6edf0,ink:0x152534,red:0xff8d78};
const v=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const fract=n=>n-Math.floor(n);
const ease=n=>n*n*(3-2*n);
const lerp=THREE.MathUtils.lerp;
const phase=t=>fract(t*3);
// These are spatial teaching illustrations, so the highlighted place follows the
// meaning of the step rather than assuming every concept is a left-to-right pipe.
const focusPlaces={api:[-3.6,3.6,-3.6],agents:[-3.45,3.35,1.2],pytorch:[-3.6,3.6,0],tokens:[null,null,null],context:[-3.1,0,3],embeddings:[-3.6,0,3.6],frontend:[0,0,3.6],parameters:[0,3.6,0]};
const focusX=(ctx,stage)=>focusPlaces[ctx.lessonId]?.[stage]??(stage-1)*3.6;
const nearFocus=(ctx,x,stage)=>ctx.hero||ctx.lessonId==='tokens'||(ctx.lessonId==='api'&&stage!==1)||(ctx.lessonId==='agents'&&Math.abs(x)<1.1)||(ctx.lessonId==='pytorch'&&stage===0&&Math.abs(x)<1.8)||(ctx.lessonId==='embeddings'&&stage===2&&Math.abs(x)<1.8)||Math.abs(x-focusX(ctx,stage))<1.85;
const storyFamily=id=>['pytorch','ollama','llm','inference','finetuning','frontier-model','multimodal','open-weights','parameters'].includes(id)?'model':['embeddings','vector-db'].includes(id)?'meaning':['tokens','context'].includes(id)?'text':['git','github','npm','vercel'].includes(id)?'project':'information';

export const sceneCatalog=Object.freeze({
 javascript:{title:'A click makes something happen',description:'A button sends a question through the program’s instructions and updates the assistant screen.'},
 nodejs:{title:'The program handles jobs behind the screen',description:'Question blocks arrive, the program keeps handling work, and files or network replies return.'},
 threejs:{title:'Shapes and a camera make a 3D avatar',description:'A 3D shape represents the building blocks, a camera chooses the view, and a lit robot appears.'},
 react:{title:'Small screen pieces form the assistant',description:'Question, answer, and avatar cards form an interface that changes when its information changes.'},
 nextjs:{title:'An address opens the right page',description:'A page address selects the tomato-soup recipe and displays that page in the browser.'},
 typescript:{title:'Catch the wrong kind of value early',description:'Values meet a number check; text is flagged while the checked program can become JavaScript.'},
 python:{title:'A script prepares a book’s text',description:'A book page is divided into smaller numbered pieces that the assistant can use.'},
 fastapi:{title:'Check a question and send a reply',description:'Question blocks pass through a check before the assistant’s service sends back its reply.'},
 api:{title:'A request goes out and a reply comes back',description:'A recipe app requests tomato-soup information from a recipe service and receives the recipe reply.'},
 sdk:{title:'Ready-made tools save repeated work',description:'Your program uses a toolbox that handles the details of connecting to another service.'},
 pytorch:{title:'A model learns from labelled photographs',description:'Cat and dog examples help the model practise; a cat label corrects a wrong dog guess and the learned settings adjust.'},
 ollama:{title:'An installed app runs a model on your laptop',description:'A downloaded model file is used inside the Ollama app on an ordinary laptop; a Hello message receives a local Hi reply.'},
 llm:{title:'Write a birthday message piece by piece',description:'A birthday request leads to possible next words; Happy is chosen and a short birthday draft appears.'},
 tokens:{title:'A sentence becomes small text pieces',description:'A whole sentence separates into five example text tiles and then shows numbers for those pieces.'},
 context:{title:'The model has limited working space',description:'A box holds instructions and useful information while leaving space for the model’s reply.'},
 inference:{title:'Use a trained model on a new photograph',description:'A new apple photograph enters an already trained model and receives an apple prediction without changing its learned settings.'},
 rag:{title:'Look up tomato soup before answering',description:'The tomato-soup recipe joins the question, and the answer points back to that cookbook source.'},
 embeddings:{title:'Different words can have related meanings',description:'Quick dinner and easy evening meal become nearby points because their number lists are similar; weekend gardening is farther away.'},
 'vector-db':{title:'Find a related soup recipe and keep its source',description:'A soup question finds nearby recipe information; the result returns with its cookbook source. Ingredient rules need a separate check.'},
 mcp:{title:'Use a shared connection for different tools',description:'The assistant and its tools meet through a plug that represents an agreed connection method.'},
 agents:{title:'Find soup ingredients and draft a shopping list',description:'The assistant searches for tomato soup, reads the recipe ingredients, and drafts a shopping list within its allowed actions.'},
 finetuning:{title:'Teach a model with selected examples',description:'Example pages adjust a model’s internal settings, and a new case checks what it learned.'},
 git:{title:'Save changes and try a separate idea',description:'Dots mark saved versions; a separate path lets an experiment rejoin the main project history.'},
 github:{title:'Share saved work for review',description:'Local saved work reaches a shared project, where another person can review a proposed change.'},
 npm:{title:'Add ready-made pieces to your project',description:'A list selects reusable packages, fixes their versions, and brings the pieces into the application.'},
 vercel:{title:'Put the course on a public website',description:'Saved project files become a website that can be opened on a computer or a phone.'},
 frontend:{title:'See and use the café menu',description:'A visitor sees Soup and Toast, chooses Soup, and sees Soup selected on the order screen.'},
 backend:{title:'Prepare the soup behind the counter',description:'A soup order reaches the kitchen, ingredients are prepared, and the finished soup returns to the counter.'},
 server:{title:'Ask for a page and receive a reply',description:'A browser requests MENU PAGE. The waiter represents server software receiving the request and returning the menu page.'},
 database:{title:'Save a recipe and find the same record',description:'The tomato-soup recipe is saved with a 20-minute cooking time, found by its title, and retrieved from a record cabinet.'},
 cloud:{title:'Open the same photo on another device',description:'An apple photo is saved on real remote computers over a network, then requested and opened on a phone.'},
 'frontier-model':{title:'Check what a model can do today',description:'Illustrative PLAN, EXPLAIN, and CHECK tasks compare verified results. A newer result can move the leading capability marker.'},
 multimodal:{title:'Use text, a photograph, and sound together',description:'A question, an apple photograph, and an audio description enter a compatible model and produce an example apple reply.'},
 'open-weights':{title:'Get model files and check their licence',description:'Published files contain learned numbers. A licence describes allowed uses before suitable model software loads the files on a computer.'},
 parameters:{title:'Learned numbers shape a model’s prediction',description:'Three illustrative learned numbers help process an apple photo. An ordinary prediction leaves them unchanged; training changes them.'},
 hallucinations:{title:'Check a confident answer against its source',description:'The tomato-soup recipe says 20 minutes. A confident 5-minute claim is compared with the source to reveal the mismatch.'}
});

// The placeholder remains readable while WebGL initializes or when a device cannot use it.
export function diagramFrame(lesson){
 const info=sceneCatalog[lesson.id];
 return '<div class="scene-loading" role="status"><span class="scene-loading-orbit" aria-hidden="true"></span><strong>Preparing the 3D scene</strong><p>'+esc(info?.title||lesson.title)+'</p></div>';
}

function material(color=C.mint,opts={}){
 return new THREE.MeshPhysicalMaterial({color,metalness:.28,roughness:.36,clearcoat:.8,clearcoatRoughness:.2,...opts});
}
function mesh(ctx,geometry,mat,parent=ctx.world){
 const obj=new THREE.Mesh(geometry,mat);obj.castShadow=true;obj.receiveShadow=true;parent.add(obj);return obj;
}
function box(ctx,w,h,d,mat,parent=ctx.world,radius=.1){
 return mesh(ctx,new RoundedBoxGeometry(w,h,d,2,Math.min(radius,w/5,h/5,d/5)),mat,parent);
}
function sphere(ctx,r,mat,parent=ctx.world){
 return mesh(ctx,new THREE.SphereGeometry(r,24,16),mat,parent);
}
function cylinder(ctx,r,h,mat,parent=ctx.world){
 return mesh(ctx,new THREE.CylinderGeometry(r,r,h,40),mat,parent);
}
function ring(ctx,r,thickness,color,parent=ctx.world){
 return mesh(ctx,new THREE.TorusGeometry(r,thickness,8,64),ctx.glass(color),parent);
}
function label(ctx,text,size=1.9,color='#dbeeff',parent=ctx.world){
 const canvas=document.createElement('canvas');let g=canvas.getContext('2d');g.font='600 64px system-ui, sans-serif';
 canvas.width=Math.max(96,Math.ceil(g.measureText(text).width)+48);canvas.height=128;g=canvas.getContext('2d');
 g.textAlign='center';g.textBaseline='middle';g.font='600 64px system-ui, sans-serif';g.fillStyle=color;
 g.shadowColor='rgba(0, 5, 12, .9)';g.shadowBlur=9;g.fillText(text,canvas.width/2,64);
 const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
 const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));
 sprite.userData.storyLabel=true;
 sprite.scale.set(size,size*canvas.height/canvas.width,1);parent.add(sprite);return sprite;
}
function glow(ctx,color,size=1,parent=ctx.world){
 const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:ctx.glowTexture,color,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));
 sprite.scale.setScalar(size);parent.add(sprite);return sprite;
}
function segment(ctx,a,b,color=C.mint,width=.018,parent=ctx.world){
 const dir=new THREE.Vector3().subVectors(b,a);
 const obj=mesh(ctx,new THREE.CylinderGeometry(width,width,dir.length(),8),ctx.glass(color,.35),parent);
 obj.position.copy(a).add(b).multiplyScalar(.5);obj.quaternion.setFromUnitVectors(v(0,1),dir.normalize());return obj;
}
function curve(ctx,points,color=C.mint,radius=.018){
 const path=new THREE.CatmullRomCurve3(points.map(p=>Array.isArray(p)?v(...p):p));
 const tube=mesh(ctx,new THREE.TubeGeometry(path,64,radius,8,false),ctx.glass(color,.24));tube.castShadow=false;
 tube.userData.storyPath=true;
 return path;
}
function flow(ctx,points,color=C.mint,{speed=1,offset=0,count=2,thickness=.014,stage}={}){
 const path=curve(ctx,points,color,thickness);
 const sourceX=points[0][0]??points[0].x,destX=points.at(-1)[0]??points.at(-1).x;
 const actionStage=stage??(sourceX<-.7&&destX>sourceX?0:2);
 const tube=ctx.world.children.at(-1);
 const packets=[];
 for(let i=0;i<(ctx.hero?count:1);i++){
  const packet=new THREE.Group();ctx.world.add(packet);
  packet.userData.storyMoving=true;
  sphere(ctx,.085,ctx.light(color),packet);
  glow(ctx,color,.58,packet);
  packets.push(packet);
 }
 ctx.animate.push((t,current)=>{
  tube.material.opacity=ctx.hero?.24:current===actionStage?.38:.08;
  packets.forEach((packet,i)=>{
   packet.visible=ctx.hero||current===actionStage;
   packet.position.copy(path.getPoint(ctx.hero?fract(t*speed+offset+i/count):ease(Math.min(phase(t)*1.25,1))));
  });
 });
 return path;
}
function platform(ctx,x=0,z=0,size=1.22,color=C.mint,title=''){
 const group=new THREE.Group();group.position.set(x,-1.12,z);ctx.world.add(group);
 cylinder(ctx,size,.14,ctx.metal,group);
 const r=ring(ctx,size,.024,color,group);r.rotation.x=-Math.PI/2;r.position.y=.08;
 const inner=ring(ctx,size*.87,.008,color,group);inner.rotation.x=-Math.PI/2;inner.position.y=.085;
 if(title)label(ctx,title,2.4).position.set(x,-1.68,z+1.4);
 ctx.animate.push((t,stage)=>{r.material.opacity=ctx.hero?.62:nearFocus(ctx,x,stage)?.75:.14});
 return group;
}
function station(ctx,x,title,color=C.mint){
 platform(ctx,x,0,1.23,color,title);
 return new THREE.Group();
}
function page(ctx,x=0,y=.35,z=0,title='BOOK',color=C.white){
 const group=new THREE.Group();group.position.set(x,y,z);ctx.world.add(group);
 const cover=material(0x274357,{metalness:.12,roughness:.58});
 box(ctx,1.25,1.75,.23,cover,group,.045).position.z=-.12;
 box(ctx,1.12,1.62,.105,ctx.paper,group,.024).position.z=.035;
 box(ctx,.1,1.76,.26,ctx.color(color),group,.025).position.set(-.6,0,-.105);
 for(let i=0;i<5;i++)box(ctx,1.08,.007,.01,ctx.color(0xa0b2b8),group,.002).position.set(0,-.76+i*.012,.092+i*.004);
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=1080;
 const g=canvas.getContext('2d');g.fillStyle='#e9eef0';g.fillRect(0,0,768,1080);
 g.fillStyle='#203a4b';g.font='700 34px system-ui';g.fillText('EVERYDAY / REFERENCE',55,90);
 g.fillStyle='#506776';g.font='500 25px system-ui';g.fillText('DOCUMENT  /  01',55,136);
 g.fillStyle='#243d4d';g.font='700 62px system-ui';g.fillText(title||'ILLUSTRATED GUIDE',55,235,655);
 g.strokeStyle='#6c9ba6';g.lineWidth=5;g.beginPath();g.moveTo(55,272);g.lineTo(710,272);g.stroke();
 g.strokeStyle='#677f8c';g.lineWidth=10;
 for(let i=0;i<7;i++){g.beginPath();g.moveTo(55,337+i*36);g.lineTo(55+[638,600,638,530,615,580,450][i],337+i*36);g.stroke();}
 // A familiar open-book drawing keeps the prop useful across everyday examples.
 // Each page curves gently toward the centre; it is not machinery or a schematic.
 g.strokeStyle='#355c6e';g.lineWidth=6;g.beginPath();
 g.moveTo(384,765);g.quadraticCurveTo(295,710,185,740);g.lineTo(185,925);g.quadraticCurveTo(295,895,384,950);
 g.quadraticCurveTo(473,895,583,925);g.lineTo(583,740);g.quadraticCurveTo(473,710,384,765);g.lineTo(384,950);g.stroke();
 g.strokeStyle='#6c9ba6';g.lineWidth=4;
 for(let i=0;i<4;i++){const y=795+i*31;g.beginPath();g.moveTo(219,y);g.quadraticCurveTo(290,y-17,351,y+17);g.moveTo(417,y+17);g.quadraticCurveTo(478,y-17,549,y);g.stroke();}
 g.fillStyle='#6d808a';g.font='500 22px system-ui';g.fillText('ILLUSTRATED REFERENCE',55,1010);
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
 const sheet=mesh(ctx,new THREE.PlaneGeometry(1.06,1.49),new THREE.MeshStandardMaterial({map:texture,roughness:.7,metalness:0}),group);sheet.position.set(.025,.02,.094);sheet.castShadow=false;
 const tab=box(ctx,.17,.26,.035,ctx.color(color),group,.02);tab.position.set(.59,-.51,.12);
 box(ctx,.91,.033,.013,ctx.color(color),group,.006).position.set(.035,.56,.109);
 return group;
}
function codePanel(ctx,x=0,y=.3,z=0,title='CODE',color=C.mint){
 const group=new THREE.Group();group.position.set(x,y,z);ctx.world.add(group);
 box(ctx,2.26,1.78,.22,ctx.metal,group,.13);
 box(ctx,2.12,1.63,.038,ctx.color(0x4d6b79),group,.11).position.z=.112;
 box(ctx,2.02,1.5,.025,ctx.screen,group,.085).position.z=.136;
 box(ctx,.035,1.28,.017,ctx.color(color),group,.01).position.set(-.96,-.02,.16);
 for(const x of [-1.03,1.03])for(const y of [-.72,.72])sphere(ctx,.021,ctx.color(0x6f8f9d),group).position.set(x,y,.15);
 for(let i=0;i<3;i++)sphere(ctx,.035,ctx.light([C.red,C.amber,C.mint][i]),group).position.set(-.8+i*.13,.59,.141);
 label(ctx,title,1.67,'#c9e4ff',group).position.set(.15,.59,.185);
 for(let i=0;i<5;i++){
  const a=box(ctx,.25,.039,.018,ctx.light(i%2?C.violet:color),group,.008);a.position.set(-.61,.31-i*.16,.173);
  const b=box(ctx,[.95,.72,1.1,.57,.85][i],.025,.018,ctx.color(i%2?0x7898ae:0xa8ccdc),group,.007);b.position.set(.12,.31-i*.16,.173);
 }
 box(ctx,1.64,.026,.014,ctx.color(0x35536a),group,.006).position.set(0,-.57,.17);
 return group;
}
function screen(ctx,x=0,y=.3,z=0,title='INTERFACE',color=C.mint){
 const group=new THREE.Group();group.position.set(x,y,z);ctx.world.add(group);
 box(ctx,2.33,1.85,.21,ctx.metal,group,.14);
 box(ctx,2.19,1.71,.026,ctx.color(0x446674),group,.12).position.z=.111;
 box(ctx,2.04,1.55,.025,ctx.screen,group,.075).position.z=.136;
 box(ctx,2.02,.23,.016,ctx.color(0x1b3445),group,.04).position.set(0,.65,.157);
 for(let i=0;i<3;i++)sphere(ctx,.026,ctx.color([C.red,C.amber,C.mint][i]),group).position.set(-.85+i*.105,.67,.176);
 label(ctx,title,1.78,'#dbeeff',group).position.set(0,.46,.182);
 const lines=[];
 for(let i=0;i<4;i++){
  const bar=box(ctx,1.35,.085,.02,ctx.color(i===3?color:0x57788c),group,.018);
  bar.position.set(-.08,.17-i*.2,.177);lines.push(bar);
 }
 const neck=cylinder(ctx,.083,.38,ctx.metal,group);neck.position.y=-1.08;
 box(ctx,1.17,.1,.69,ctx.metal,group,.035).position.y=-1.3;
 box(ctx,.91,.015,.43,ctx.color(0x4a6878),group,.02).position.set(0,-1.24,.02);
 return {group,lines};
}

function messageCard(ctx,x,y,z,title,lines,color=C.mint){
 const group=new THREE.Group();group.position.set(x,y,z);ctx.world.add(group);
 box(ctx,2.4,1.64,.18,ctx.metal,group,.12);
 box(ctx,2.2,1.44,.028,ctx.screen,group,.08).position.z=.106;
 label(ctx,title,1.93,'#cde9f5',group).position.set(0,.5,.14);
 lines.forEach((line,i)=>label(ctx,line,Math.min(1.98,line.length<14?1.88:2),'#a5efdb',group).position.set(0,.05-i*.35,.15));
 const stripe=box(ctx,1.8,.025,.018,ctx.color(color),group,.006);stripe.position.set(0,-.6,.14);
 return group;
}
function laptop(ctx,x,y,z,title='OLLAMA'){
 const group=new THREE.Group();group.position.set(x,y,z);ctx.world.add(group);
 box(ctx,2.96,2.05,.18,ctx.metal,group,.13).position.y=.18;
 box(ctx,2.7,1.8,.022,ctx.screen,group,.08).position.set(0,.18,.105);
 box(ctx,3.15,.12,1.56,ctx.metal,group,.055).position.set(0,-.91,.7);
 for(let row=0;row<3;row++)for(let col=0;col<10;col++)box(ctx,.20,.018,.18,ctx.color(0x526d7d),group,.02).position.set((col-4.5)*.27,-.836,.4+row*.24);
 box(ctx,.69,.012,.34,ctx.color(0x8196a1),group,.03).position.set(0,-.838,1.2);
 label(ctx,title,1.65,'#dceef5',group).position.set(0,.87,.135);
 return group;
}
function pictureCard(ctx,x,y,z,kind,title){
 const group=new THREE.Group();group.position.set(x,y,z);ctx.world.add(group);
 box(ctx,1.34,1.7,.12,ctx.paper,group,.075);
 const canvas=document.createElement('canvas');canvas.width=600;canvas.height=750;
 const g=canvas.getContext('2d');g.fillStyle='#e8eef0';g.fillRect(0,0,600,750);
 g.fillStyle='#d3dfe0';g.fillRect(45,45,510,510);
 if(kind==='apple'){
  g.fillStyle='#de7966';g.beginPath();g.ellipse(232,310,120,155,-.18,0,Math.PI*2);g.ellipse(368,310,120,155,.18,0,Math.PI*2);g.fill();
  g.strokeStyle='#6a513e';g.lineWidth=19;g.beginPath();g.moveTo(300,198);g.quadraticCurveTo(307,139,337,117);g.stroke();
  g.fillStyle='#73a883';g.beginPath();g.ellipse(362,153,63,29,-.5,0,Math.PI*2);g.fill();
 }else{
  const cat=kind==='cat';
  g.fillStyle=cat?'#aab7bf':'#c79a77';
  if(cat){g.beginPath();g.moveTo(148,264);g.lineTo(164,132);g.lineTo(255,225);g.lineTo(345,225);g.lineTo(436,132);g.lineTo(452,264);g.closePath();g.fill();}
  else{for(const side of [-1,1]){g.beginPath();g.ellipse(300+side*139,314,63,130,side*.15,0,Math.PI*2);g.fill();}}
  g.beginPath();g.ellipse(300,318,155,158,0,0,Math.PI*2);g.fill();
  if(cat){g.fillStyle='#e49a91';for(const side of [-1,1]){g.beginPath();g.moveTo(300+side*124,210);g.lineTo(300+side*135,159);g.lineTo(300+side*79,219);g.closePath();g.fill();}}
  g.fillStyle='#273e4f';for(const side of [-1,1]){g.beginPath();g.ellipse(300+side*63,295,15,24,0,0,Math.PI*2);g.fill();}
  g.fillStyle='#5b4a47';g.beginPath();g.moveTo(279,340);g.lineTo(321,340);g.lineTo(300,361);g.closePath();g.fill();
  g.strokeStyle='#354b58';g.lineWidth=7;g.beginPath();g.moveTo(300,359);g.lineTo(300,379);g.quadraticCurveTo(273,405,254,382);g.moveTo(300,379);g.quadraticCurveTo(327,405,346,382);g.stroke();
  if(cat)for(const side of [-1,1])for(const offset of [-1,0,1]){g.beginPath();g.moveTo(300+side*87,357+offset*18);g.lineTo(300+side*178,343+offset*31);g.stroke();}
 }
 g.textAlign='center';g.fillStyle='#203a4b';g.font='700 59px system-ui';g.fillText(title,300,646,520);
 const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
 const face=mesh(ctx,new THREE.PlaneGeometry(1.22,1.52),new THREE.MeshStandardMaterial({map:tex,roughness:.8}),group);face.position.z=.073;
 return group;
}

function teachingGroup(ctx,x=0,y=0,z=0,parent=ctx.world){
 const group=new THREE.Group();group.position.set(x,y,z);parent.add(group);return group;
}
function teachingCard(ctx,x,y,z,title,lines,color=C.mint){
 const group=messageCard(ctx,x,y,z,title,lines,color);
 const words=group.children.filter(obj=>obj.isSprite);
 words.forEach((word,i)=>{
  // Short words otherwise grow taller than their row, and camera-facing text
  // can intersect a physical panel when the camera looks down at it.
  word.scale.multiplyScalar(Math.min(1,(i===0?.52:.44)/word.scale.y));
  word.position.y=i===0?.5:.09-(i-1)*.40;
  word.material.depthTest=false;word.renderOrder=4;
 });
 return group;
}
function soupBowl(ctx,parent,x=0,y=0,z=0){
 const group=teachingGroup(ctx,x,y,z,parent);
 mesh(ctx,new THREE.CylinderGeometry(.55,.36,.36,40,1,true),ctx.paper,group);
 cylinder(ctx,.36,.025,ctx.paper,group).position.y=-.165;
 const rim=ring(ctx,.535,.045,C.white,group);rim.rotation.x=Math.PI/2;rim.position.y=.18;
 cylinder(ctx,.475,.018,ctx.color(C.red),group).position.y=.16;
 for(let i=0;i<3;i++){const leaf=box(ctx,.12,.017,.07,ctx.color(C.mint),group,.018);leaf.position.set((i-1)*.13,.185,.03);leaf.rotation.y=i*.8;}
 return group;
}
function cafePerson(ctx,x,y,z,{waiter=false,scale=1}={}){
 const group=teachingGroup(ctx,x,y,z);group.scale.setScalar(scale);
 sphere(ctx,.23,ctx.color(0xdab79d),group).position.y=1.38;
 box(ctx,.49,.66,.34,ctx.color(waiter?C.white:C.blue),group,.11).position.y=.82;
 for(const side of [-1,1]){
  const arm=cylinder(ctx,.075,.5,ctx.color(waiter?C.white:C.blue),group);arm.position.set(side*.31,.9,0);arm.rotation.z=side*.15;
  cylinder(ctx,.085,.51,ctx.metal,group).position.set(side*.13,.25,0);
  box(ctx,.16,.10,.26,ctx.metal,group,.035).position.set(side*.13,.015,.035);
  sphere(ctx,.018,ctx.color(C.ink),group).position.set(side*.075,1.42,.214);
 }
 if(waiter){box(ctx,.19,.38,.016,ctx.metal,group,.03).position.set(0,.89,.187);box(ctx,.66,.07,.42,ctx.color(C.amber),group,.025).position.set(.56,.96,.17);}
 return group;
}
function cafeCounter(ctx,x,y,z,{kitchen=false}={}){
 const group=teachingGroup(ctx,x,y,z);
 box(ctx,2.35,1.04,1.04,ctx.color(0x765f54),group,.09).position.y=-.12;
 box(ctx,2.55,.14,1.25,ctx.paper,group,.06).position.y=.45;
 for(const side of [-1,1])box(ctx,.11,.72,.06,ctx.color(C.amber),group,.025).position.set(side*.95,-.12,.56);
 if(kitchen){
  box(ctx,1.0,.10,.85,ctx.metal,group,.04).position.set(-.46,.57,0);
  const heat=ring(ctx,.34,.032,C.red,group);heat.rotation.x=Math.PI/2;heat.position.set(-.46,.63,0);
  const pot=cylinder(ctx,.4,.41,ctx.metal,group);pot.position.set(-.46,.84,0);
  for(const side of [-1,1])box(ctx,.19,.06,.14,ctx.metal,group,.02).position.set(-.46+side*.45,.85,0);
  for(let i=0;i<3;i++)sphere(ctx,.11,ctx.color(i?C.mint:C.red),group).position.set(.47+i*.18,.66,.12);
  return {group,pot,heat};
 }
 return {group};
}
function remoteComputers(ctx,x,y,z){
 const group=teachingGroup(ctx,x,y,z);
 box(ctx,2.05,2.23,1.16,ctx.metal,group,.09);
 const lights=[];
 for(let i=0;i<4;i++){
  box(ctx,1.79,.39,.075,ctx.color(0x334e63),group,.045).position.set(0,.78-i*.52,.62);
  for(let j=0;j<4;j++)box(ctx,.12,.03,.02,ctx.color(0x8fa7b7),group,.008).position.set(-.61+j*.24,.79-i*.52,.67);
  const light=sphere(ctx,.052,ctx.light(C.mint),group);light.position.set(.64,.8-i*.52,.68);lights.push(light);
 }
 return {group,lights};
}
function phoneDevice(ctx,x,y,z,title){
 const group=teachingGroup(ctx,x,y,z);
 box(ctx,1.42,2.23,.16,ctx.metal,group,.15);
 box(ctx,1.23,1.99,.025,ctx.screen,group,.09).position.z=.094;
 label(ctx,title,1.07,'#d5eff6',group).position.set(0,.72,.124);
 box(ctx,.34,.018,.018,ctx.color(C.white),group,.006).position.set(0,-.92,.115);
 return group;
}

function core(ctx,x=0,y=.35,z=0,color=C.mint,size=.62){
 const group=new THREE.Group();group.position.set(x,y,z);ctx.world.add(group);
 mesh(ctx,new THREE.IcosahedronGeometry(size,1),ctx.color(color),group);
 const r1=ring(ctx,size*1.37,.032,color,group);r1.rotation.x=.8;
 const r2=ring(ctx,size*1.64,.02,C.violet,group);r2.rotation.y=.9;
 glow(ctx,color,size*3.7,group);
 ctx.animate.push((t,stage)=>{const active=nearFocus(ctx,x,stage);group.rotation.y=ctx.hero?t*Math.PI*2:active?phase(t)*.4:0;r1.rotation.z=ctx.hero?t*5:0;r2.rotation.x=ctx.hero?t*4:0;group.position.y=y});
 return group;
}
function robot(ctx,{x=0,y=-.93,z=0,scale=1,color=C.white}={}){
 const bot=new THREE.Group();bot.position.set(x,y,z);bot.scale.setScalar(scale);ctx.world.add(bot);
 const shell=material(new THREE.Color(color).multiplyScalar(.86),{metalness:.24,roughness:.32,clearcoat:.78});
 const dark=material(0x152b3a,{metalness:.76,roughness:.25});
 const alloy=material(0x69818a,{metalness:.86,roughness:.3});
 const accent=material(C.red,{metalness:.24,roughness:.32});
 const cyan=material(C.blue,{emissive:C.blue,emissiveIntensity:.9,metalness:.1,roughness:.18});
 box(ctx,1.33,1.22,.88,dark,bot,.22).position.y=1.41;
 box(ctx,1.25,.95,.09,shell,bot,.19).position.set(0,1.51,.47);
 box(ctx,.86,.52,.044,dark,bot,.12).position.set(0,1.56,.53);
 const insignia=ring(ctx,.14,.019,C.blue,bot);insignia.position.set(0,1.58,.563);
 sphere(ctx,.047,cyan,bot).position.set(0,1.58,.586);
 for(const side of [-1,1]){
  box(ctx,.073,.36,.038,accent,bot,.016).position.set(side*.47,1.51,.54);
  box(ctx,.29,.14,.1,shell,bot,.035).position.set(side*.31,1.03,.43);
  const clasp=box(ctx,.075,.05,.037,alloy,bot,.009);clasp.position.set(side*.49,1.06,.496);
 }
 for(let i=0;i<4;i++)box(ctx,.5,.017,.018,alloy,bot,.004).position.set(0,1.17-i*.035,.49);
 box(ctx,.95,.18,.67,alloy,bot,.07).position.set(0,.8,0);
 box(ctx,.69,.12,.065,accent,bot,.025).position.set(0,.79,.37);
 const neck=cylinder(ctx,.18,.24,alloy,bot);neck.position.y=2.08;
 for(let i=0;i<3;i++)cylinder(ctx,.205,.027,dark,bot).position.y=2+i*.065;
 const head=new THREE.Group();head.position.y=2.69;bot.add(head);
 const helmet=sphere(ctx,.77,shell,head);helmet.scale.set(1.07,.93,.86);
 box(ctx,1.33,.77,.19,dark,head,.19).position.set(0,-.045,.575);
 box(ctx,1.15,.56,.045,material(0x071923,{metalness:.3,roughness:.1,clearcoat:1}),head,.15).position.set(0,-.05,.689);
 const crown=box(ctx,.68,.045,.12,accent,head,.025);crown.position.set(0,.626,.29);crown.rotation.x=-.18;
 const chin=box(ctx,.57,.12,.15,shell,head,.04);chin.position.set(0,-.56,.49);
 const eyes=[];
 for(const side of [-1,1]){
  box(ctx,.29,.29,.045,alloy,head,.085).position.set(side*.29,.025,.731);
  const socket=box(ctx,.21,.22,.025,cyan,head,.072);socket.position.set(side*.29,.025,.761);eyes.push(socket);
  box(ctx,.075,.095,.013,ctx.color(0xe5fbff),head,.02).position.set(side*.29-.02,.056,.779);
  box(ctx,.28,.035,.025,cyan,head,.017).position.set(side*.29,.259,.726);
  const ear=cylinder(ctx,.235,.16,alloy,head);ear.rotation.z=Math.PI/2;ear.position.set(side*.805,.015,-.08);
  const earpad=cylinder(ctx,.175,.175,dark,head);earpad.rotation.z=Math.PI/2;earpad.position.copy(ear.position);
  const earGlow=ring(ctx,.137,.017,C.blue,head);earGlow.rotation.y=Math.PI/2;earGlow.position.set(side*.90,.015,-.08);
  box(ctx,.2,.085,.042,accent,head,.025).position.set(side*.54,-.385,.576);
 }
 const smile=mesh(ctx,new THREE.TorusGeometry(.17,.014,6,32,Math.PI),cyan,head);smile.rotation.z=Math.PI;smile.position.set(0,-.205,.744);
 const antenna=cylinder(ctx,.024,.19,alloy,head);antenna.position.set(.44,.73,-.06);
 sphere(ctx,.058,accent,head).position.set(.44,.855,-.06);
 const arms=[],forearms=[];
 for(const side of [-1,1]){
  const shoulder=new THREE.Group();shoulder.position.set(side*.78,1.88,0);bot.add(shoulder);arms.push(shoulder);
  sphere(ctx,.24,dark,shoulder);
  box(ctx,.34,.4,.4,shell,shoulder,.11).position.set(side*.035,-.13,0);
  box(ctx,.22,.055,.026,accent,shoulder,.017).position.set(side*.035,-.135,.218);
  box(ctx,.25,.38,.29,alloy,shoulder,.07).position.set(0,-.47,0);
  const forearm=new THREE.Group();forearm.position.y=-.67;shoulder.add(forearm);forearms.push(forearm);
  const hinge=cylinder(ctx,.17,.33,dark,forearm);hinge.rotation.z=Math.PI/2;
  const bolt=cylinder(ctx,.081,.351,alloy,forearm);bolt.rotation.z=Math.PI/2;
  box(ctx,.31,.4,.35,shell,forearm,.095).position.set(0,-.24,.015);
  box(ctx,.125,.18,.026,dark,forearm,.025).position.set(0,-.22,.204);
  const wrist=cylinder(ctx,.105,.12,alloy,forearm);wrist.position.set(0,-.49,.01);
  const hand=new THREE.Group();hand.position.set(0,-.61,.045);forearm.add(hand);
  box(ctx,.30,.26,.18,shell,hand,.05);
  box(ctx,.20,.13,.014,dark,hand,.018).position.set(0,.022,.101);
  for(let i=0;i<4;i++){
   box(ctx,.053,.115,.075,alloy,hand,.016).position.set((i-1.5)*.069,-.175,.025);
   box(ctx,.055,.068,.078,shell,hand,.019).position.set((i-1.5)*.069,-.255,.057);
  }
  const thumb=box(ctx,.08,.16,.09,shell,hand,.02);thumb.position.set(-side*.177,-.035,.052);thumb.rotation.z=side*.35;
 }
 for(const side of [-1,1]){
  sphere(ctx,.17,dark,bot).position.set(side*.33,.68,0);
  box(ctx,.34,.31,.39,shell,bot,.08).position.set(side*.33,.48,0);
  cylinder(ctx,.145,.16,alloy,bot).position.set(side*.33,.3,0);
  box(ctx,.46,.24,.72,shell,bot,.085).position.set(side*.33,.13,.14);
  box(ctx,.47,.063,.73,dark,bot,.025).position.set(side*.33,.014,.14);
  box(ctx,.31,.032,.027,accent,bot,.008).position.set(side*.33,.13,.514);
 }
 const baseY=y;
 ctx.animate.push((t,stage)=>{
  const animateBot=ctx.hero||nearFocus(ctx,x,stage);
  const gesture=animateBot?Math.sin((ctx.hero?fract(t*3):phase(t))*Math.PI):0;
  bot.position.y=baseY;head.rotation.y=ctx.hero?-.10+.15*Math.sin(t*Math.PI*2):animateBot?.12*gesture:0;head.rotation.x=animateBot?-.035*gesture:0;
  arms[0].rotation.z=-.12-.07*gesture;arms[0].rotation.x=animateBot?-.1*gesture:0;
  arms[1].rotation.z=.14+.55*gesture;arms[1].rotation.x=animateBot?-.26*gesture:0;
  forearms[0].rotation.x=animateBot?-.16*gesture:0;forearms[1].rotation.x=animateBot?-.8*gesture:0;
  const blink=animateBot&&fract(t*3.7)>.982?.12:1;eyes.forEach(eye=>eye.scale.y=blink);
  smile.scale.x=1+.15*gesture;
 });
 return bot;
}
function matrix(ctx,x,y,z,color=C.violet,cols=5,rows=4){
 const group=new THREE.Group();group.position.set(x,y,z);ctx.world.add(group);const cells=[];
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const cell=box(ctx,.2,.2,.2,ctx.color(color),group,.045);
  cell.position.set((i-(cols-1)/2)*.29,(j-(rows-1)/2)*.29,0);cells.push(cell);
 }
 return {group,cells};
}
function network(ctx,{x=0,y=.4,z=0,scale=1,training=false}={}){
 const group=new THREE.Group();group.position.set(x,y,z);group.scale.setScalar(scale);ctx.world.add(group);
 group.userData.storyModel=true;
 const nodes=[];const layers=[];
 for(let l=0;l<3;l++){
  const layer=[];
  const count=l===1?5:4;
  for(let j=0;j<count;j++){
   const node=sphere(ctx,.104,ctx.light(l===1?C.violet:C.mint),group);
   node.position.set((l-1)*1.35,(j-(count-1)/2)*.44,Math.sin(j*1.8+l)*.18);
   glow(ctx,l===1?C.violet:C.mint,.48,group).position.copy(node.position);
   nodes.push(node);layer.push(node);
  }
  layers.push(layer);
 }
 for(let l=0;l<2;l++)for(const a of layers[l])for(const b of layers[l+1]){
  segment(ctx,a.position,b.position,l===0?C.blue:C.violet,.008,group);
 }
 const pulses=[];
 for(let i=0;i<(ctx.hero?8:3);i++){
  const p=sphere(ctx,.043,ctx.light(i%2?C.mint:C.violet),group);pulses.push(p);
 }
 ctx.animate.push((t,stage)=>{
  const active=ctx.lessonId==='pytorch'?stage===0:nearFocus(ctx,x,stage);
  nodes.forEach((n,i)=>n.scale.setScalar(active?1+.12*Math.sin(phase(t)*Math.PI*2-i*.7):1));
  pulses.forEach((p,i)=>{
   p.visible=active;
   const time=Math.min(phase(t)*1.15, .999);const l=time<.5?0:1;const alpha=fract(time*2);
   const a=layers[l][i%layers[l].length],b=layers[l+1][(i*3)%layers[l+1].length];
   p.position.lerpVectors(a.position,b.position,training&&i%3===0?1-alpha:alpha);
  });
  group.rotation.y=0;
 });
 return group;
}
function arrowPacket(ctx,x,y,z,color=C.mint){
 const g=new THREE.Group();g.position.set(x,y,z);ctx.world.add(g);
 g.userData.storyMoving=true;
 box(ctx,.48,.38,.36,ctx.color(color),g,.08);
 box(ctx,.28,.045,.016,ctx.light(C.white),g,.008).position.z=.193;
 return g;
}
function endpointFlow(ctx,firstStage=0){
 flow(ctx,[[-2.55,.15,0],[-1.6,.7,0],[-.6,.15,0]],C.mint,{speed:1.5,stage:firstStage});
 flow(ctx,[[.65,.15,0],[1.7,.7,0],[2.55,.15,0]],C.blue,{speed:1.5,offset:.5});
}
function stations(ctx,labels,colors=[C.mint,C.violet,C.blue]){
 const family=storyFamily(ctx.lessonId);
 const surface=material(0x0c1d2d,{metalness:.16,roughness:.69,clearcoat:0,envMapIntensity:.2});
 const edging=material(0x223746,{metalness:.46,roughness:.46,clearcoat:.12,envMapIntensity:.34});
 const stage=new THREE.Group();stage.position.y=-1.19;ctx.world.add(stage);stage.userData.storyEnvironment=true;
 if(family==='model'){
  box(ctx,3.5,.16,2.4,edging,stage,.08);
  box(ctx,3.18,.025,2.1,surface,stage,.04).position.y=.095;
  for(const x of [-1.58,1.58])box(ctx,.025,.013,1.84,ctx.light(C.blue),stage,.005).position.set(x,.115,0);
  for(let i=0;i<5;i++)box(ctx,.17,.024,.58,ctx.color(0x385867),stage,.015).position.set((i-2)*.45,.13,.47);
 }else if(family==='meaning'){
  const map=box(ctx,4.3,.11,3.1,surface,stage,.08);map.rotation.y=-.09;
  for(let i=0;i<5;i++)segment(ctx,v(-1.7+i*.84,.075,-1.25),v(-1.7+i*.84,.075,1.25),C.blue,.006,stage);
  for(let i=0;i<4;i++)segment(ctx,v(-1.75,.075,-1.1+i*.73),v(1.75,.075,-1.1+i*.73),C.blue,.006,stage);
 }else if(family==='text'){
  box(ctx,9.25,.14,2.18,edging,stage,.06);
  box(ctx,8.9,.022,1.88,surface,stage,.035).position.y=.084;
  for(const x of [-4.3,4.3])box(ctx,.07,.10,1.9,ctx.color(C.red),stage,.018).position.set(x,.12,0);
 }else if(family==='project'){
  const slab=box(ctx,10.8,.12,2.7,surface,stage,.075);slab.rotation.y=.035;
  for(const z of [-.93,.93])box(ctx,10.4,.018,.025,ctx.color(0x456272),stage,.005).position.set(0,.072,z);
  for(let i=0;i<4;i++)box(ctx,.048,.027,.12,ctx.color(C.red),stage,.008).position.set(-4.4+i*2.9,.1,1.3);
 }else{
  box(ctx,10.75,.18,2.2,edging,stage,.1);
  box(ctx,10.4,.024,1.87,surface,stage,.06).position.y=.104;
  for(const z of [-.85,.85])box(ctx,10.05,.014,.025,ctx.color(0x466775),stage,.004).position.set(0,.122,z);
 }
 // A restrained active edge identifies the current workspace; no three identical pedestals.
 const marks=[];
 for(let i=0;i<3;i++){
  const marker=box(ctx,1.22,.018,.028,ctx.light(colors[i]),stage,.008);marker.position.set((i-1)*3.6,.13,1.11);marks.push(marker);
 }
 ctx.animate.push((t,current)=>marks.forEach((mark,i)=>mark.material.emissiveIntensity=nearFocus(ctx,(i-1)*3.6,current)?.75:.06));
}

function heroScene(ctx){
 platform(ctx,0,.65,1.52,C.blue,'');
 const bot=robot(ctx,{scale:1.3,z:.65});bot.rotation.y=-.13;
 const frontBook=page(ctx,-2.7,.58,.45,'RECIPE BOOK',C.blue);frontBook.rotation.y=.15;frontBook.rotation.z=-.12;frontBook.scale.setScalar(1.35);
 const second=page(ctx,-2.93,.73,.15,'GARDENING',C.blue);second.rotation.y=.15;second.rotation.z=-.06;second.scale.setScalar(1.35);
 const third=page(ctx,-3.16,.88,-.17,'TRAVEL GUIDE',C.blue);third.rotation.y=.15;third.rotation.z=0;third.scale.setScalar(1.35);
 // Put the front book last in depth, without depending on translucent overlays.
 const semantic=network(ctx,{x:2.65,y:1.02,z:-.65,scale:.86});
 const outer=ring(ctx,1.49,.021,C.violet);outer.position.set(2.65,1.02,-.65);outer.rotation.y=.22;
 label(ctx,'EVERYDAY BOOKS',2.35).position.set(-2.82,-.98,1.45);
 label(ctx,'LOCAL KNOWLEDGE',2.35).position.set(2.65,-.98,.75);
 flow(ctx,[[-2.25,.8,.65],[-1.4,2.0,-.85],[0,2.2,-1.5],[1.4,1.9,-1.1],[2.12,1.15,-.65]],C.blue,{speed:.65,count:2});
 flow(ctx,[[2.15,.4,-.3],[1.75,.13,.9],[.85,.65,1.15]],C.mint,{speed:.65,count:1});
 ctx.animate.push(t=>{frontBook.rotation.y=.15+.07*Math.sin(t*Math.PI*2);semantic.rotation.y=-.17;outer.rotation.y=.22;bot.rotation.y=-.13+.08*Math.sin(t*Math.PI*2)});
}

function makeLesson(ctx,lesson,hero){
 const id=lesson.id;
 ctx.storyStart=ctx.world.children.length;
 if(hero){heroScene(ctx);return}
 stations(ctx,lesson.labels);
 if(id==='tokens'||id==='context')ctx.world.children.filter(obj=>obj.userData.standardPlatform).forEach(obj=>obj.visible=false);
 if(id==='javascript'){
  const input=screen(ctx,-3.6,.45,0,'ASK THE ASSISTANT');
  const button=box(ctx,1.14,.35,.13,ctx.color(C.mint),input.group,.1);button.position.set(0,-.18,.23);
  label(ctx,'ASK',.74,'#082333',input.group).position.set(0,-.18,.32);
  core(ctx,0,.5,0,C.violet,.63);label(ctx,'FOLLOW INSTRUCTIONS',2.35).position.set(0,1.75,0);
  const output=screen(ctx,3.6,.45,0,'SEARCHING RECIPES');
  endpointFlow(ctx,1);
  ctx.animate.push((t,stage)=>{button.position.z=.2-(stage===0?.055*ease(Math.min(phase(t)*3,1)):0);output.lines.forEach((b,i)=>b.scale.x=stage===2?.16+.84*ease(Math.min(phase(t)*1.6,1)):.16)});
 }else if(id==='nodejs'){
  codePanel(ctx,-3.6,.4,0,'REQUEST QUEUE');
  const loop=ring(ctx,.97,.07,C.mint);loop.position.y=.38;loop.rotation.x=Math.PI/2;
  const loop2=ring(ctx,.74,.016,C.blue);loop2.position.y=.38;loop2.rotation.x=Math.PI/2;
  label(ctx,'HANDLE THE NEXT REQUEST',2.6).position.set(0,1.28,0);
  core(ctx,0,.38,0,C.blue,.33);
  page(ctx,3.28,.3,0,'FILE',C.blue);codePanel(ctx,4.07,.38,-.58,'NETWORK',C.violet).scale.setScalar(.66);
  for(let i=0;i<3;i++){
   const p=arrowPacket(ctx,0,0,0,i%2?C.blue:C.mint);p.scale.setScalar(.5);
   ctx.animate.push((t,stage)=>{const a=(stage===1?phase(t)*Math.PI*2:0)+i/3*Math.PI*2;p.position.set(Math.cos(a)*.97,.38,Math.sin(a)*.97);p.rotation.y=-a;p.visible=stage===1});
  }
  endpointFlow(ctx);
 }else if(id==='threejs'){
  const geometry=mesh(ctx,new THREE.TorusKnotGeometry(.54,.18,96,12),ctx.color(C.violet));geometry.position.set(-3.6,.6,0);
  const wire=mesh(ctx,new THREE.TorusKnotGeometry(.555,.183,32,6),new THREE.MeshBasicMaterial({color:C.white,wireframe:true,transparent:true,opacity:.24}));wire.position.copy(geometry.position);
  robot(ctx,{x:3.6,scale:1.08});
  const cam=new THREE.Group();cam.position.set(0,.65,0);ctx.world.add(cam);
  box(ctx,1.04,.77,.7,ctx.metal,cam,.12);
  const lens=cylinder(ctx,.31,.58,ctx.color(C.blue),cam);lens.rotation.x=Math.PI/2;lens.position.z=.5;
  const lensRing=ring(ctx,.25,.046,C.mint,cam);lensRing.position.z=.81;
  cylinder(ctx,.08,1.2,ctx.metal,cam).position.set(0,-.85,0);
  box(ctx,.93,.12,.78,ctx.metal,cam).position.y=-1.43;
  label(ctx,'CAMERA VIEW',2.25).position.set(0,1.8,0);
  flow(ctx,[[-2.95,.5,0],[-1.9,1.45,0],[-1.05,.5,0]],C.violet,{count:2});
  for(const y of [-.1,1.75])for(const z of [-.45,.55])segment(ctx,v(2.87,y,z),v(.81,.65,.02),C.blue,.008);
  flow(ctx,[[.85,.65,.1],[1.9,1.1,.1],[2.65,.65,.1]],C.blue,{count:2,offset:.5});
  ctx.animate.push((t,stage)=>{const turn=stage===0?phase(t)*.75:0;geometry.rotation.set(.25,turn,.1);wire.rotation.copy(geometry.rotation);cam.rotation.y=Math.PI/2+(stage===1?Math.sin(phase(t)*Math.PI)*.09:0)});
 }else if(id==='react'){
  const components=[];
  for(let i=0;i<3;i++){
   const g=codePanel(ctx,-3.6+(i-1)*.15,.42+i*.32,-i*.32,['QUESTION','ANSWER','AVATAR'][i],[C.blue,C.mint,C.violet][i]);
   g.scale.setScalar(.64);components.push(g);
  }
  const state=screen(ctx,0,.45,0,'CURRENT ANSWER',C.mint);
  state.lines.slice(0,3).forEach(line=>line.visible=false);
  const waiting=label(ctx,'Waiting for an answer',1.69,'#9ab5c5',state.group);waiting.position.set(0,.03,.21);
  const newAnswer=label(ctx,'See recipe, p. 4',1.63,'#a2efda',state.group);newAnswer.position.set(0,.03,.22);
  const ui=screen(ctx,3.6,.45,0,'ASSISTANT SCREEN');
  for(let i=0;i<3;i++){
   const tile=box(ctx,.45,.45,.1,ctx.color([C.blue,C.mint,C.violet][i]),ui.group,.045);tile.position.set((i-1)*.54,.04,.2);
  }
  endpointFlow(ctx);ctx.animate.push((t,stage)=>{const update=stage===0?0:stage===1?ease(Math.min(phase(t)*1.45,1)):1;waiting.material.opacity=1-update;newAnswer.material.opacity=update;newAnswer.position.y=.03+(1-update)*.14;state.lines[3].scale.x=.14+.86*update;components.forEach((g,i)=>{g.rotation.y=0;g.position.x=-3.6+(i-1)*.15+(stage===0?Math.sin(phase(t)*Math.PI)*.1:0)});ui.lines[3].scale.x=stage===2?.32+.68*ease(phase(t)):.32;state.group.rotation.z=0});
 }else if(id==='nextjs'){
  const url=codePanel(ctx,-3.6,.45,0,'/RECIPES/SOUP');url.rotation.y=.07;
  const routes=[];
  for(let i=0;i<3;i++){
   const p=page(ctx,0,i*.58-.05,-i*.3,['HOME','RECIPES','SOUP'][i],[C.blue,C.violet,C.mint][i]);p.scale.setScalar(.63);routes.push(p);
  }
  const browser=screen(ctx,3.6,.5,0,'PAGE + INTERACTION');
  endpointFlow(ctx);ctx.animate.push((t,stage)=>{routes.forEach((g,i)=>{const picked=stage>=1&&i===2;const reveal=stage===1?ease(Math.min(phase(t)*1.4,1)):stage===2?1:0;g.scale.setScalar(.63*(picked?.84+.28*reveal:.84));g.position.x=picked?.45*reveal:0;g.position.z=-i*.3+(picked?.75*reveal:0)});browser.lines.forEach((b,i)=>b.scale.x=stage===2?.25+.75*ease(phase(t)):.25)});
 }else if(id==='typescript'){
  const values=[];
  values.push(sphere(ctx,.32,ctx.color(C.blue)));values.push(box(ctx,.54,.54,.54,ctx.color(C.amber)));values.push(mesh(ctx,new THREE.ConeGeometry(.33,.63,4),ctx.color(C.violet)));
  values.forEach((p,i)=>p.position.set(-3.6+(i-1)*.65,.45+Math.sin(i)*.25,0));
  label(ctx,'5',.6,'#dbeeff',values[0]).position.z=.36;
  label(ctx,'"five"',.65,'#102838',values[1]).position.z=.32;
  const gate=box(ctx,1.66,1.89,.35,ctx.metal);gate.position.y=.43;
  box(ctx,1.39,1.62,.04,ctx.screen).position.set(0,.43,.21);
  label(ctx,'TYPE CHECK',1.35).position.set(0,1.17,.26);
  label(ctx,'EXPECT A NUMBER',1.45,'#83dfff').position.set(0,.51,.27);
  const aperture=ring(ctx,.33,.049,C.blue);aperture.position.set(0,-.02,.25);
  const checked=codePanel(ctx,3.6,.45,0,'JAVASCRIPT OUTPUT',C.blue);
  const value=arrowPacket(ctx,0,0,0,C.blue);
  const reject=arrowPacket(ctx,0,0,0,C.amber);reject.scale.setScalar(.65);
  ctx.animate.push((t,stage)=>{const p=ease(Math.min(phase(t)*1.25,1));value.position.set(lerp(.1,3,p),.42,.65);value.rotation.y=0;value.visible=stage===2;reject.position.set(lerp(-2.8,.1,Math.min(p*2,1)),.45-Math.max(0,p-.5)*2.6,.15);reject.visible=stage===1;checked.rotation.y=0;values.forEach((g,i)=>{g.rotation.y=0;g.position.x=-3.6+(i-1)*.65+(stage===0?.6*phase(t):0)})});
  label(ctx,'WRONG KIND OF VALUE',2.15,'#ffcb86').position.set(.1,-1.23,.65);
 }else if(id==='python'){
  page(ctx,-3.6,.38,0,'BOOK TEXT',C.blue);
  const belt=box(ctx,2.43,.16,1.16,ctx.metal);belt.position.set(0,-.42,0);
  for(let i=0;i<7;i++){const roller=cylinder(ctx,.1,1.08,ctx.color(0x78919f));roller.rotation.x=Math.PI/2;roller.position.set(-1+i*.34,-.31,0)}
  const chunks=[];
  for(let i=0;i<4;i++){const g=page(ctx,0,.32,0,String(i+1),C.mint);g.scale.setScalar(.37);chunks.push(g)}
  const grid=matrix(ctx,3.6,.42,0,C.violet,4,4);
  ctx.animate.push((t,stage)=>{chunks.forEach((g,i)=>{const p=stage===1?Math.min(phase(t)*1.3,1):stage===2?1:0;g.position.set(lerp(-.45,-.81+i*.54,p),.18,0);g.scale.setScalar(.37*(stage===0?.08:.15+.85*ease(Math.max(0,Math.min(1,p*2-i*.22)))));g.rotation.z=0});grid.group.rotation.y=0});
  endpointFlow(ctx);
 }else if(id==='fastapi'){
  const request=codePanel(ctx,-3.6,.47,0,'POST /ASK');
  const gate=new THREE.Group();ctx.world.add(gate);gate.position.y=.44;
  box(ctx,1.68,1.84,.45,ctx.metal,gate);
  box(ctx,1.45,1.58,.06,ctx.screen,gate).position.z=.26;
  label(ctx,'CHECK THE QUESTION',1.58,'#d4f8ed',gate).position.set(0,.56,.3);
  for(let i=0;i<3;i++){
   const port=ring(ctx,.155,.025,[C.mint,C.blue,C.violet][i],gate);port.position.set((i-1)*.45,0,.3);
  }
  const answer=screen(ctx,3.6,.46,0,'VALIDATED RESPONSE');
  const fields=[];
  for(let i=0;i<3;i++){const field=arrowPacket(ctx,0,0,0,[C.mint,C.blue,C.violet][i]);field.scale.setScalar(.48);fields.push(field)}
  ctx.animate.push((t,stage)=>{const p=ease(Math.min(phase(t)*1.3,1));fields.forEach((g,i)=>{g.visible=stage===1;g.position.set(lerp(-1.3,.5,p),.39,(i-1)*.21)});request.rotation.y=0;answer.lines[3].scale.x=stage===2?.25+.75*p:.25});
  endpointFlow(ctx);
 }else if(id==='api'){
  const client=screen(ctx,-3.6,.45,0,'RECIPE APP');
  const gateway=core(ctx,0,.42,0,C.blue,.49);label(ctx,'AGREED CONNECTION',2.25).position.set(0,1.55,0);
  const service=codePanel(ctx,3.6,.5,0,'RECIPE SERVICE');
  const found=page(ctx,3.63,.52,.75,'SOUP RECIPE',C.mint);found.scale.setScalar(.38);
  flow(ctx,[[-2.58,.9,.12],[-1,1.32,0],[1,1.32,0],[2.58,.9,.12]],C.mint,{stage:0});
  flow(ctx,[[2.58,-.2,.3],[1,-.5,.4],[-1,-.5,.4],[-2.58,-.2,.3]],C.blue,{stage:2});
  label(ctx,'QUESTION →',1.5,'#9affde').position.set(0,1.95,0);label(ctx,'← REPLY',2,'#a6d8ff').position.set(0,-.94,1.05);
  ctx.animate.push((t,stage)=>{client.lines[3].scale.x=stage===2?.4+.6*ease(phase(t)):.4;service.rotation.y=0;gateway.rotation.z=0;found.visible=stage===1;found.position.y=lerp(.12,.62,ease(phase(t)));found.scale.setScalar(.2+.18*ease(phase(t)))});
 }else if(id==='sdk'){
  codePanel(ctx,-3.6,.46,0,'YOUR CODE');
  const packageBox=box(ctx,1.32,1.32,1.1,ctx.color(C.violet));packageBox.position.y=.42;
  const seam=ring(ctx,.66,.028,C.white);seam.position.y=.42;seam.rotation.y=Math.PI/2;
  label(ctx,'READY-MADE TOOLS',1.38).position.set(0,.59,.67);
  const handle=mesh(ctx,new THREE.TorusGeometry(.23,.065,8,24,Math.PI),ctx.color(C.mint));handle.position.set(0,1.12,.15);
  core(ctx,3.6,.46,0,C.blue,.62);endpointFlow(ctx);
  ctx.animate.push((t,stage)=>{packageBox.rotation.y=stage===1?Math.sin(phase(t)*Math.PI)*.15:0;handle.position.y=1.12;seam.rotation.x=0});
 }else if(id==='pytorch'){

  const examples=[];
  for(let i=0;i<2;i++){
   const card=pictureCard(ctx,-3.94+i*.66,.53-i*.18,-i*.31,i?'dog':'cat',i?'dog':'cat');card.scale.setScalar(.8);examples.push(card);
  }
  label(ctx,'LABELLED PHOTOS',2.3).position.set(-3.6,1.7,0);
  network(ctx,{scale:.77,training:true,y:.48});
  const weights=matrix(ctx,0,.4,-.49,C.violet,4,4);weights.group.scale.setScalar(.56);
  const check=messageCard(ctx,3.6,.46,0,'CHECK THE GUESS',['Guess: dog','Label: cat'],C.red);
  const correction=label(ctx,'✓ Use the cat label',2.1,'#9affde',check);correction.position.set(0,-.48,.18);
  const crossed=segment(ctx,v(-.67,.15,.18),v(.67,-.02,.18),C.red,.023,check);
  flow(ctx,[[2.6,1.15,-.1],[1.75,1.65,-.1],[.8,1.18,-.1]],C.violet,{stage:2});
  label(ctx,'FEEDBACK',1.5,'#c5b0ff').position.set(1.8,2.06,-.1);
  ctx.animate.push((t,stage)=>{const p=ease(phase(t));weights.cells.forEach((cell,i)=>{cell.scale.z=stage===2?.55+p*(.3+.6*(.5+.5*Math.sin(i*.8))):.55;cell.material.emissive.setHex(C.violet);cell.material.emissiveIntensity=stage===2?.08+.25*p:.08});examples.forEach((card,i)=>card.position.x=-3.94+i*.66+(stage===0?.15*p:0));correction.material.opacity=stage===1?.15+.85*p:stage===2?1:.15;crossed.material.opacity=stage===1?.15+.85*p:.15});
  endpointFlow(ctx);

 }else if(id==='ollama'){

  const downloaded=page(ctx,-3.6,.4,0,'MODEL FILE',C.violet);
  const computer=laptop(ctx,0,.45,0);
  const model=box(ctx,1.94,.37,.03,ctx.color(0x365e66),computer,.08);model.position.set(0,.43,.135);
  const ready=label(ctx,'MODEL READY',1.7,'#9affde',computer);ready.position.set(0,.43,.158);
  const question=label(ctx,'Hello',1.28,'#ffd2a9',computer);question.position.set(.45,-.05,.145);
  const reply=label(ctx,'Hi!',.98,'#a5edda',computer);reply.position.set(-.65,-.43,.145);
  label(ctx,'YOUR OWN LAPTOP',2.2).position.set(0,1.95,0);
  const answer=messageCard(ctx,3.6,.47,0,'LOCAL RESPONSE',['Hi!'],C.mint);
  endpointFlow(ctx);
  ctx.animate.push((t,stage)=>{const p=ease(Math.min(phase(t)*1.5,1));downloaded.rotation.z=0;model.scale.x=stage===0?.5:stage===1?.5+.5*p:1;ready.material.opacity=stage===0?.2:stage===1?.2+.8*p:1;question.material.opacity=stage===0?.15:1;reply.material.opacity=stage===2?.15+.85*p:.15;answer.children.filter(child=>child.isSprite).forEach(child=>child.material.opacity=stage===2?.25+.75*p:.25)});

 }else if(id==='llm'){
  page(ctx,-3.6,.45,0,'BIRTHDAY REQUEST',C.blue);
  network(ctx,{scale:.46,y:.76,z:-.82});
  const candidates=['Happy','Dear','Wishing'];
  const bars=[],candidateLabels=[];
  for(let i=0;i<3;i++){
   const bar=box(ctx,.32,1,.39,ctx.color(i?C.violet:C.mint));bar.position.set(-.82+i*.82,0,.45);bars.push(bar);
   const candidate=label(ctx,candidates[i],.68);candidate.position.set(-.82+i*.82,-.8,.7);candidateLabels.push(candidate);
  }
  const output=screen(ctx,3.6,.47,0,'GENERATED TEXT');
  output.lines.forEach(line=>line.visible=false);
  const generatedWords=[
   label(ctx,'Happy',.88,'#9affde',output.group),
   label(ctx,'birthday!',1.2,'#9affde',output.group)
  ];
  generatedWords[0].position.set(-.58,.03,.19);generatedWords[1].position.set(.48,.03,.19);
  const picked=arrowPacket(ctx,0,0,0,C.mint);picked.scale.setScalar(.62);
  ctx.animate.push((t,stage)=>{bars.forEach((b,i)=>{b.visible=stage===1;candidateLabels[i].visible=stage===1;const h=stage===1?.25+[.9,.3,.04][i]*ease(phase(t)):[1.15,.55,.29][i];b.scale.y=h;b.position.y=-.55+h*.5});const p=ease(Math.min(phase(t)*1.3,1));picked.visible=stage===2&&p<.78;picked.position.set(lerp(.68,2.08,p),.84+Math.sin(p*Math.PI)*.5,.6);generatedWords.forEach((word,i)=>word.material.opacity=stage===2?ease(Math.max(0,Math.min(1,p*2.7-i*.9))):.12)});
  endpointFlow(ctx);
 }else if(id==='tokens'){
  const words=['Bake','the','choco','late','cake.'];
  const ids=[914,279,1205,1324,8732];const tiles=[];
  for(let i=0;i<5;i++){
   const tile=new THREE.Group();ctx.world.add(tile);
   box(ctx,1.32,.88,.33,ctx.color(i%2?C.blue:C.mint),tile,.1);
   label(ctx,words[i],1.04,'#102838',tile).position.set(0,.05,.2);
   const idLabel=label(ctx,String(ids[i]),.87,'#c2b7ff',tile);idLabel.position.set(0,-.95,.83);tile.userData.idLabel=idLabel;
   tiles.push(tile);
  }
  const rail=box(ctx,8.4,.16,1.3,ctx.metal);rail.position.set(0,-.55,0);
  const sentence=label(ctx,'“Bake the chocolate cake.”',6.1);sentence.position.set(0,1.78,0);
  label(ctx,'Illustrative splits and IDs',3,'#8eb0c6').position.set(0,-1.92,1.4);
  ctx.animate.push((t,stage)=>{sentence.position.y=stage===0?.45:1.78;sentence.position.x=stage===0?lerp(-1.4,0,phase(t)):0;tiles.forEach((g,i)=>{g.visible=stage>0;const spread=stage===1?.65+.35*ease(Math.min(phase(t)*1.3,1)):1;g.position.set((i-2)*1.59*spread,.29,0);g.rotation.y=0;g.userData.idLabel.visible=stage===2&&phase(t)>(i+.4)*.12})});
 }else if(id==='context'){
  const container=box(ctx,8.5,1.65,1.6,ctx.transparent);container.position.set(0,.11,0);container.castShadow=false;
  const border=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(8.5,1.65,1.6)),new THREE.LineBasicMaterial({color:C.blue,transparent:true,opacity:.58}));border.position.copy(container.position);ctx.world.add(border);
  const slots=[];for(let i=0;i<10;i++){
   const color=i<2?C.violet:i<7?C.mint:C.amber;
   const token=box(ctx,.61,1.05,1.05,ctx.color(color));token.position.set((i-4.5)*.78,-.08,0);slots.push(token);
  }
  const replySpaces=[];
  for(let i=0;i<3;i++){
   const outline=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(.61,1.05,1.05)),new THREE.LineBasicMaterial({color:C.amber,transparent:true,opacity:.15}));
   outline.position.set((i+7-4.5)*.78,-.08,0);ctx.world.add(outline);replySpaces.push(outline);
  }
  label(ctx,'Soup question',1.8,'#c7b5ff').position.set(-3.1,1.38,0);
  label(ctx,'Soup recipe pages',2.15,'#9affde').position.set(0,1.38,0);
  label(ctx,'Reply space',2.1,'#ffd5a0').position.set(3,1.38,0);
  const incoming=arrowPacket(ctx,0,0,0,C.mint);incoming.scale.setScalar(.8);
  ctx.animate.push((t,stage)=>{
   const p=ease(Math.min(phase(t)*1.3,1));slots.forEach((g,i)=>{g.visible=i<7;g.scale.y=i<2?stage===0?.25+.75*p:1:stage===0?.05:stage===1?.08+.79*Math.max(0,Math.min(1,p*2-i*.17)):.87;g.position.y=-.6+g.scale.y*.52});
   replySpaces.forEach((outline,i)=>outline.material.opacity=stage===2?.15+.75*ease(Math.max(0,Math.min(1,phase(t)*2.2-i*.42))):.15);
   incoming.visible=stage===1;incoming.position.set(lerp(-2,1.6,p),1.92-Math.sin(p*Math.PI)*.45,0);incoming.rotation.y=0;
  });
 }else if(id==='inference'){

  const input=pictureCard(ctx,-3.6,.43,0,'apple','New apple photo');
  network(ctx,{scale:.7,y:.48});
  label(ctx,'ALREADY TRAINED',2.2).position.set(0,1.65,0);
  const output=pictureCard(ctx,3.6,.43,0,'apple','Prediction: apple');
  label(ctx,'apple',1.3,'#9affde').position.set(3.6,1.73,0);
  flow(ctx,[[-2.8,.35,0],[-1.7,.7,0],[-.72,.35,0]],C.violet,{speed:1.15});
  flow(ctx,[[.72,.35,0],[1.7,.7,0],[2.8,.35,0]],C.mint,{speed:1.15});
  ctx.animate.push((t,stage)=>{const p=ease(Math.min(phase(t)*1.5,1));input.position.x=-3.6+(stage===0?.1*p:0);output.scale.setScalar(stage===2?.7+.3*p:.7)});

 }else if(id==='rag'){
  const documents=[];for(let i=0;i<3;i++){
   const p=page(ctx,-3.6+(i-1)*.31,.56+i*.12,-.3-i*.27,'RECIPE '+(i+1),i===1?C.mint:C.blue);p.scale.setScalar(1.01);documents.push(p);
  }
  const queryCard=codePanel(ctx,-3.66,.14,.58,'USER QUESTION',C.violet);queryCard.scale.setScalar(.73);
  label(ctx,'How long to simmer?',1.33,'#c7b6ff',queryCard).position.set(0,-.12,.19);
  const chamber=box(ctx,2.08,2.15,1.25,ctx.transparent);chamber.position.y=.39;chamber.castShadow=false;
  const frame=ring(ctx,1.17,.035,C.violet);frame.position.y=.4;
  const question=arrowPacket(ctx,-.34,.05,.1,C.violet);
  const evidence=page(ctx,.29,.47,.21,'TOMATO SOUP',C.mint);evidence.scale.setScalar(.64);
  const assistant=robot(ctx,{x:3.6,y:-.96,scale:.88});
  const citation=page(ctx,4.45,-.04,.77,'[1]',C.blue);citation.scale.setScalar(.44);
  const moving=page(ctx,-3,.4,.6,'SOUP PASSAGE',C.mint);moving.scale.setScalar(.54);
  moving.userData.storyMoving=true;
  ctx.animate.push((t,stage)=>{const p=ease(Math.min(phase(t)*1.3,1));moving.visible=stage===1;moving.position.set(lerp(-3.4,.4,p),.55+Math.sin(p*Math.PI)*.4,.6);moving.rotation.y=0;documents[1].position.z=stage===0?lerp(-.57,.05,phase(t)):.05;documents[1].rotation.z=0;frame.rotation.y=0;question.rotation.y=0;assistant.rotation.y=0;citation.visible=stage===2;evidence.visible=stage>=1});
  flow(ctx,[[.9,.48,.1],[2,1,.1],[3.14,.58,.1]],C.mint,{speed:1.05,count:2});
 }else if(id==='embeddings'||id==='vector-db'){
  const cloud=new THREE.Group();cloud.position.set(0,.39,0);ctx.world.add(cloud);
  const positions=[];const points=[];const clusters=[v(-.8,.28,.45),v(.85,.49,-.57),v(.74,-.64,.8)];
  for(let i=0;i<18;i++){
   const cluster=i%3;
   const p=clusters[cluster].clone().add(v(Math.sin(i*2.4)*.53,Math.cos(i*1.8)*.43,Math.sin(i*3.1)*.55));
   const dot=sphere(ctx,.065,ctx.light([C.mint,C.blue,C.violet][cluster]),cloud);dot.position.copy(p);points.push(dot);positions.push(p);
  }
  for(const axis of [v(2,0,0),v(0,1.6,0),v(0,0,1.6)])segment(ctx,v(-1.6,-1.05,-1.1),axis,C.blue,.006,cloud);
  const grid=ring(ctx,1.7,.013,C.blue,cloud);grid.rotation.x=Math.PI/2;grid.position.y=-.88;
  const shell=mesh(ctx,new THREE.SphereGeometry(1.66,24,16),new THREE.MeshBasicMaterial({color:C.blue,wireframe:true,transparent:true,opacity:.045}),cloud);
  label(ctx,'Illustrative 3D projection',3.15,'#8dafc7').position.set(0,-1.96,1.7);
  if(id==='vector-db')label(ctx,'SOUP / RECIPES',1.55,'#9affde',cloud).position.set(-.94,1.05,.7);
  label(ctx,id==='embeddings'?'WEEKEND GARDENING':'GARDENING',1.55,'#a6d8ff',cloud).position.set(.96,1.4,-.5);
  label(ctx,'TRAVEL',1.35,'#cbb4ff',cloud).position.set(.95,-1.18,1.08);
  if(id==='embeddings'){
   messageCard(ctx,-3.6,.41,0,'RELATED PHRASES',['quick dinner','easy evening meal'],C.mint);
   const transform=core(ctx,-1.72,.51,.12,C.violet,.3);
   flow(ctx,[[-3.05,.5,.2],[-2.6,.9,.2],[-2.08,.5,.2]],C.mint,{speed:1.1,count:2});
   flow(ctx,[[-1.39,.5,.2],[-.93,.9,.7],[-.55,.68,.7]],C.violet,{speed:1.1,count:2});
   const query=messageCard(ctx,3.6,.6,.12,'SIMILAR LISTS',['[0.8, 0.2, …]','[0.7, 0.3, …]'],C.amber);
   label(ctx,'Different words, related meaning',3,'#bde9df').position.set(0,2.05,.3);
   // Two distinct meal ideas have different lists and nearby positions.
   // Meaning similarity is represented by distance, not an identical icon.
   const related=segment(ctx,positions[0],positions[3],C.amber,.022,cloud);
   const firstMeaning=ring(ctx,.18,.022,C.mint,cloud);firstMeaning.position.copy(positions[0]);
   const secondMeaning=ring(ctx,.18,.022,C.amber,cloud);secondMeaning.position.copy(positions[3]);
   label(ctx,'quick',.75,'#9affde',cloud).position.copy(positions[0]).add(v(-.04,.48,.15));
   label(ctx,'easy',.75,'#ffd199',cloud).position.copy(positions[3]).add(v(.06,-.28,.15));
   flow(ctx,[[3.04,.55,.2],[1.9,1.25,.5],[.8,.6,.5]],C.amber,{speed:1.1,count:2,offset:.5});
   ctx.animate.push((t,stage)=>{transform.rotation.z=0;cloud.rotation.y=0;shell.rotation.y=0;points.forEach((p,i)=>{p.scale.setScalar(stage===1?.3+.7*ease(Math.min(phase(t)*1.4,1)):1);p.material.emissiveIntensity=stage===2&&i%3===0?.95:.22});query.visible=stage===2;related.material.opacity=stage===2?.2+.7*ease(phase(t)):.2;firstMeaning.scale.setScalar(stage===2?1+.18*ease(phase(t)):1);secondMeaning.scale.copy(firstMeaning.scale)});
  }else{
   const database=new THREE.Group();database.position.set(-3.6,.23,0);ctx.world.add(database);
   for(let i=0;i<3;i++){
    cylinder(ctx,.65,.45,ctx.color(0x294e67),database).position.y=i*.48-.4;
    const band=ring(ctx,.65,.029,C.blue,database);band.rotation.x=Math.PI/2;band.position.y=i*.48-.18;
   }
   const query=sphere(ctx,.13,ctx.light(C.amber),cloud);glow(ctx,C.amber,.7,cloud).position.copy(clusters[0]);
   const matchLines=[];for(let i=0;i<3;i++){
    const line=segment(ctx,clusters[0],positions[i*3],C.amber,.009,cloud);matchLines.push(line);
   }
   const result=page(ctx,3.6,.36,.1,'TOMATO SOUP',C.mint);
   label(ctx,'SOUP QUESTION',1.8,'#ffd199',cloud).position.set(-.5,1.87,.1);
   label(ctx,'Check vegetarian ingredients',2.6,'#bde9df').position.set(3.6,1.73,.1);
   const halo=ring(ctx,.71,.016,C.amber,cloud);halo.position.copy(clusters[0]);halo.rotation.y=.3;
   flow(ctx,[[-2.9,.4,0],[-2,1.1,0],[-1.3,.4,0]],C.blue,{speed:1.1});
   flow(ctx,[[1.15,.55,.3],[2.1,1,.3],[3.04,.55,.3]],C.mint,{speed:1.1,offset:.5});
   ctx.animate.push((t,stage)=>{query.position.copy(clusters[0]).add(v(0,0,.1));halo.visible=stage===1;query.visible=stage===1;halo.scale.setScalar(.7+.3*ease(phase(t)));halo.rotation.z=0;cloud.rotation.y=0;matchLines.forEach(line=>{line.visible=stage===1;line.material.opacity=.6});result.rotation.y=0;points.forEach((point,i)=>point.scale.setScalar(stage===1&&i%3===0?1.35:1))});
  }
 }else if(id==='mcp'){
  robot(ctx,{x:-3.6,y:-.98,scale:.73});
  const left=box(ctx,.71,1.08,.65,ctx.color(C.violet));const right=box(ctx,.71,1.08,.65,ctx.color(C.blue));
  left.position.set(-.49,.42,0);right.position.set(.49,.42,0);
  for(let i=0;i<3;i++){
   const pin=cylinder(ctx,.058,.53,ctx.color(C.mint));pin.rotation.z=Math.PI/2;pin.position.set(-.05,.42+(i-1)*.26,0);
  }
  const connector=ring(ctx,.97,.02,C.mint);connector.position.y=.42;connector.rotation.y=.12;
  label(ctx,'SHARED CONNECTION',2.48).position.set(0,1.75,0);
  const toolPanels=[];for(let i=0;i<3;i++){
   const p=codePanel(ctx,3.6+(i-1)*.19,.16+i*.45,-i*.23,['SEARCH','READ FILE','LOOK UP'][i],[C.mint,C.blue,C.violet][i]);p.scale.setScalar(.61);toolPanels.push(p);
  }
  endpointFlow(ctx);
  ctx.animate.push((t,stage)=>{const gap=stage===1?.28*(1-ease(phase(t))):stage===2?0:.28;left.position.x=-.4-gap;right.position.x=.4+gap;connector.rotation.z=0;toolPanels.forEach(p=>p.rotation.y=0)});
 }else if(id==='agents'){
  // Tool stations surround the assistant rather than suggesting a one-way fixed pipeline.
  ctx.world.children.filter(x=>x.userData.standardPlatform).forEach(x=>x.visible=false);
  platform(ctx,0,0,1.55,C.mint,'THE ASSISTANT');
  robot(ctx,{scale:.98});
  const places=[v(-3.45,.45,.5),v(3.35,.55,-.18),v(1.2,.45,2.6)];
  const panels=[];for(let i=0;i<3;i++){
   const p=codePanel(ctx,places[i].x,places[i].y,places[i].z,['SEARCH SOUP RECIPES','READ THE SOUP RECIPE','DRAFT SHOPPING LIST'][i],[C.blue,C.violet,C.mint][i]);p.scale.setScalar(.62);panels.push(p);
  }
  label(ctx,'Tomatoes, onion…',1.6,'#9affde',panels[2]).position.set(0,.03,.22);
  // Each action travels in front of its two participants, so it remains visible
  // in the phone's closer view instead of disappearing behind tool panels.
  const actions=[
   curve(ctx,[[-.76,.88,1.3],[-1.65,1.25,1.5],[-2.55,.94,1.4],[-3.45,.68,1.05]],C.blue,.02),
   curve(ctx,[[3.35,.78,.7],[2.5,1.25,1.25],[1.55,1.2,1.45],[.76,.88,1.3]],C.violet,.02),
   curve(ctx,[[.5,.92,1.35],[.9,1.13,2.2],[1.2,.69,3.1]],C.mint,.02)
  ];
  const actionTubes=ctx.world.children.filter(root=>root.userData.storyPath).slice(-3);
  const packet=arrowPacket(ctx,0,0,0,C.mint);packet.scale.setScalar(.6);
  ctx.animate.push((t,stage)=>{const progress=ease(phase(t));packet.position.copy(actions[stage].getPoint(progress));packet.rotation.y=0;actionTubes.forEach((tube,i)=>tube.material.opacity=stage===i?.4:.04);panels.forEach((panel,i)=>panel.scale.setScalar(stage===i?.62+.1*ease(Math.min(phase(t)*2,1)):.62))});
 }else if(id==='finetuning'){
  for(let i=0;i<3;i++){const p=page(ctx,-3.6+i*.19,.35+i*.12,-i*.22,'EXAMPLE',C.violet);p.scale.setScalar(.8)}
  const weights=matrix(ctx,0,.43,0,C.violet,6,5);
  const heldout=page(ctx,3.32,.43,0,'UNSEEN CASE',C.blue);heldout.scale.setScalar(.85);
  const bars=[];for(let i=0;i<3;i++){const bar=box(ctx,.19,.55,.2,ctx.color(C.mint));bar.position.set(4.12+i*.26,-.25,0);bars.push(bar)}
  label(ctx,'ADJUST THE MODEL',2.35).position.set(0,1.6,0);
  endpointFlow(ctx);
  ctx.animate.push((t,stage)=>{weights.cells.forEach((cell,i)=>{const p=stage===0?0:stage===1?Math.min(fract(t*3)*2,1):1;cell.scale.z=.5+p*(.25+.8*(.5+.5*Math.sin(i*3.1)));cell.material.emissive.setHex(C.violet);cell.material.emissiveIntensity=.08+.25*p});weights.group.rotation.y=Math.sin(t*4)*.12;bars.forEach((g,i)=>{g.scale.y=stage===2?.4+(i+1)*.28+.15*Math.sin(t*5+i):.28;g.position.y=-.6+.275*g.scale.y})});
 }else if(id==='git'){
  const edited=page(ctx,-3.62,.9,.16,'EDIT / STAGE',C.blue);edited.scale.setScalar(.6);
  const main=[[-4.1,.12,.3],[-2.3,.12,.3],[.1,.12,.3],[3.6,.12,.3]];
  curve(ctx,main,C.mint,.04);
  const branch=curve(ctx,[[-2.3,.12,.3],[-1.1,1.2,-.85],[.8,1.2,-.85],[3.6,.12,.3]],C.violet,.04);
  const commits=[];
  for(const [i,p]of main.entries()){
   const commit=sphere(ctx,.19,ctx.color(C.mint));commit.position.set(...p);commits.push(commit);
   const r=ring(ctx,.29,.02,C.mint);r.position.copy(commit.position);r.rotation.x=.4;
  }
  for(const p of [[-1.1,1.2,-.85],[.8,1.2,-.85]])sphere(ctx,.17,ctx.color(C.violet)).position.set(...p);
  label(ctx,'Try an idea',2.3,'#c8b2ff').position.set(0,2,-.4);
  label(ctx,'Main',1.55,'#9affde').position.set(0,-.72,1.1);
  const p=arrowPacket(ctx,0,0,0,C.violet);p.scale.setScalar(.57);
  ctx.animate.push((t,stage)=>{p.visible=stage===2;p.position.copy(branch.getPoint(ease(phase(t))));p.rotation.y=0;edited.rotation.y=0;edited.position.x=stage===0?lerp(-3.62,-4.1,phase(t)):-4.1;commits.forEach((c,i)=>{c.visible=stage!==1||phase(t)>i*.2;c.scale.setScalar(1)})});
 }else if(id==='github'){
  const local=page(ctx,-3.6,.37,0,'LOCAL HISTORY',C.mint);
  const vault=box(ctx,1.74,1.94,1.48,ctx.transparent);vault.position.y=.46;vault.castShadow=false;
  const files=[];for(let i=0;i<3;i++){const p=page(ctx,(i-1)*.14,.35+i*.12,-i*.23,'REPOSITORY',C.blue);p.scale.setScalar(.67);files.push(p)}
  const orbit=ring(ctx,1.25,.022,C.blue);orbit.position.y=.38;orbit.rotation.x=.78;
  const reviewers=[];for(let i=0;i<3;i++){
   const head=sphere(ctx,.09,ctx.color([C.mint,C.blue,C.violet][i]));reviewers.push(head);
  }
  const review=codePanel(ctx,3.6,.47,0,'PULL REQUEST',C.mint);
  const check=label(ctx,'✓ REVIEW',1.2,'#9affde',review);check.position.set(0,-.24,.21);
  endpointFlow(ctx);ctx.animate.push(t=>{orbit.rotation.z=t*3;reviewers.forEach((p,i)=>{const a=t*Math.PI*2+i*Math.PI*2/3;p.position.set(Math.cos(a)*1.23,.4+Math.sin(a)*.44,Math.sin(a)*.77)});local.rotation.y=Math.sin(t*4)*.08;check.material.opacity=.58+.42*(.5+.5*Math.sin(t*6))});
 }else if(id==='npm'){
  page(ctx,-3.6,.4,0,'PACKAGE.JSON',C.blue);
  const packages=[];for(let i=0;i<4;i++){
   const pack=box(ctx,.51,.51,.51,ctx.color([C.blue,C.mint,C.violet,C.amber][i]));packages.push(pack);
   label(ctx,['UI','3D','TOOLS','TESTS'][i],.55,'#ebf7ff',pack).position.set(0,0,.3);
  }
  const rim=ring(ctx,1,.018,C.violet);rim.rotation.x=Math.PI/2;rim.position.y=-.25;
  const lock=new THREE.Group();lock.position.set(0,1.42,0);ctx.world.add(lock);
  box(ctx,.39,.33,.21,ctx.color(C.amber),lock);
  const shackle=mesh(ctx,new THREE.TorusGeometry(.12,.033,8,20,Math.PI),ctx.color(C.white),lock);shackle.position.y=.18;
  const built=screen(ctx,3.6,.46,0,'APPLICATION BUILD',C.mint);
  endpointFlow(ctx);ctx.animate.push(t=>{packages.forEach((p,i)=>{const a=t*Math.PI*2+i*Math.PI/2;p.position.set(Math.cos(a)*.83,.35+Math.sin(a*2)*.12,Math.sin(a)*.83);p.rotation.set(.12,a*.45,.06)});lock.rotation.y=Math.sin(t*4)*.11;built.lines[3].scale.x=.35+.65*fract(t*3)});
 }else if(id==='vercel'){
  const repo=codePanel(ctx,-3.6,.45,0,'GITHUB SOURCE',C.blue);
  const prism=mesh(ctx,new THREE.ConeGeometry(.53,.88,3),ctx.color(C.white));prism.position.set(0,1.27,-.22);prism.rotation.z=Math.PI;
  const outline=mesh(ctx,new THREE.ConeGeometry(.57,.93,3),new THREE.MeshBasicMaterial({color:C.blue,wireframe:true,transparent:true,opacity:.4}));outline.position.copy(prism.position);outline.rotation.copy(prism.rotation);
  const prepared=[];for(let i=0;i<3;i++){
   const file=codePanel(ctx,(i-1)*.66,.05,.2,['PAGE','STYLE','3D'][i],[C.mint,C.blue,C.violet][i]);file.scale.setScalar(.29);prepared.push(file);
  }
  box(ctx,2.25,.17,1.1,ctx.metal).position.set(0,-.33,.1);
  box(ctx,1.87,.14,.12,ctx.color(0x263c4c)).position.set(0,-.64,.68);
  const progress=box(ctx,1.77,.11,.13,ctx.light(C.mint));progress.position.set(0,-.64,.76);
  const published=label(ctx,'Published',1.65,'#a2efda');published.position.set(0,2.02,.1);
  const monitor=screen(ctx,3.26,.66,-.1,'PUBLIC COURSE');
  monitor.group.scale.setScalar(.79);
  const phone=new THREE.Group();phone.position.set(4.24,.26,.7);ctx.world.add(phone);
  box(ctx,.55,1.08,.12,ctx.metal,phone,.09);
  box(ctx,.43,.89,.02,ctx.screen,phone,.04).position.z=.08;
  for(let i=0;i<4;i++)box(ctx,.31,.047,.025,ctx.color(i?C.blue:C.mint),phone,.008).position.set(0,.2-i*.13,.1);
  endpointFlow(ctx);ctx.animate.push((t,stage)=>{const build=stage===0?0:stage===1?ease(phase(t)):1;prism.rotation.y=-.18;outline.rotation.y=-.18;repo.rotation.y=0;phone.rotation.y=0;prepared.forEach((file,i)=>{const ready=stage===0?0:stage===1?ease(Math.max(0,Math.min(1,phase(t)*2-i*.34))):1;file.visible=ready>0;file.position.y=.02+(1-ready)*.7;file.scale.setScalar(.29*(.65+.35*ready))});progress.scale.x=Math.max(.015,build);progress.position.x=-.885+.885*Math.max(.015,build);published.material.opacity=stage===0?0:stage===1?ease(Math.max(0,Math.min(1,phase(t)*2-.85))):1;monitor.lines[3].scale.x=stage===2?.4+.6*ease(phase(t)):.4});
 }else if(id==='frontend'){

  const visitor=cafePerson(ctx,-3.6,-.92,.05,{scale:1.15});
  label(ctx,'CUSTOMER',1.85).position.set(-3.6,1.18,.05);
  const menu=teachingCard(ctx,0,.65,0,'CAFÉ MENU',['Soup','Toast'],C.amber);
  cafeCounter(ctx,0,-.65,-.1);
  const choice=box(ctx,1.9,.32,.034,ctx.glass(C.mint,.15),menu,.07);choice.position.set(0,.05,.18);
  const order=teachingCard(ctx,3.6,.48,0,'YOUR ORDER',['Soup selected'],C.mint);
  flow(ctx,[[-3.12,.8,.3],[-1.65,1.15,.3],[-.73,.65,.3]],C.blue,{stage:0});
  flow(ctx,[[.85,.68,.3],[2,.98,.3],[2.57,.62,.3]],C.mint,{stage:2});
  ctx.animate.push((t,stage)=>{const p=ease(phase(t));visitor.rotation.y=stage===0?-.08+.15*p:0;choice.material.opacity=stage===1?.06+.45*p:.08;order.children.filter(o=>o.isSprite).forEach(o=>o.material.opacity=stage===2?.3+.7*p:1)});
 }else if(id==='backend'){

  const ticket=teachingCard(ctx,-3.6,.55,0,'ORDER FROM COUNTER',['Soup'],C.blue);
  const kitchen=cafeCounter(ctx,0,-.35,0,{kitchen:true});
  label(ctx,'KITCHEN / BACKEND',2.4).position.set(0,1.7,.03);
  const steam=[];for(let i=0;i<3;i++){const puff=sphere(ctx,.07,ctx.glass(C.white,.3));puff.position.set(-.46,1.2+i*.17,.03);steam.push(puff);}
  const serving=teachingGroup(ctx,3.6,.35,0);soupBowl(ctx,serving);
  label(ctx,'SOUP READY',2.1).position.set(3.6,1.3,0);
  endpointFlow(ctx);
  ctx.animate.push((t,stage)=>{const p=phase(t);ticket.position.x=-3.6+(stage===0?.1*ease(p):0);kitchen.heat.material.opacity=stage===1?.3+.4*Math.sin(p*Math.PI):.14;steam.forEach((puff,i)=>{puff.visible=stage===1;puff.position.y=.92+fract(p+i*.27)*.7;puff.material.opacity=.35*(1-fract(p+i*.27))});serving.scale.setScalar(stage===2?.65+.35*ease(p):1)});
 }else if(id==='server'){

  const browser=teachingCard(ctx,-3.6,.55,0,'BROWSER REQUEST',['MENU PAGE'],C.blue);
  const messenger=cafePerson(ctx,0,-.95,.05,{waiter:true,scale:1.1});
  label(ctx,'SERVER / MESSENGER',2.8).position.set(0,1.28,.05);
  const server=remoteComputers(ctx,.7,.05,-.8);server.group.scale.setScalar(.38);
  const pageReply=teachingCard(ctx,3.6,.52,0,'BROWSER PAGE',['MENU: Soup / Toast'],C.mint);
  flow(ctx,[[-2.54,.5,.22],[-1.2,1,.2],[-.4,.65,.3]],C.blue,{stage:0});
  flow(ctx,[[.65,.65,.3],[1.8,1,.2],[2.55,.55,.2]],C.mint,{stage:2});
  ctx.animate.push((t,stage)=>{const p=ease(phase(t));browser.position.x=-3.6+(stage===0?.08*p:0);messenger.rotation.y=stage===1?-.2+.4*p:0;server.lights.forEach((light,i)=>light.material.emissiveIntensity=stage===1?.2+.6*Math.sin(phase(t)*Math.PI+i):.2);pageReply.scale.setScalar(stage===2?.8+.2*p:1)});
 }else if(id==='database'){

  const saved=teachingCard(ctx,-3.6,.55,0,'TOMATO SOUP',['20 minutes'],C.blue);
  const cabinet=teachingGroup(ctx,0,.28,0);
  box(ctx,1.85,2.18,1.25,ctx.metal,cabinet,.1);
  const drawers=[];
  for(let i=0;i<3;i++){
   const drawer=teachingGroup(ctx,0,.69-i*.7,.6,cabinet);
   box(ctx,1.65,.58,.18,ctx.color(0x45697a),drawer,.055);
   box(ctx,.38,.065,.055,ctx.color(C.amber),drawer,.015).position.set(0,-.11,.12);
   label(ctx,['A–F','G–R','S–Z'][i],.65,'#e7edf0',drawer).position.set(0,.1,.125);drawers.push(drawer);
  }
  label(ctx,'INDEXED RECIPE CABINET',2.75).position.set(0,1.77,0);
  const recipe=page(ctx,.15,-.25,.3,'TOMATO SOUP',C.mint);recipe.scale.setScalar(.43);
  const found=teachingCard(ctx,3.6,.55,0,'SAVED RECORD',['Tomato soup','20 minutes'],C.mint);
  endpointFlow(ctx);
  ctx.animate.push((t,stage)=>{const p=ease(phase(t));saved.position.x=-3.6+(stage===0?.1*p:0);drawers[2].position.z=stage===1?.6+.63*p:.6;recipe.visible=stage===1;recipe.position.z=stage===1?.32+.65*p:.32;found.children.filter(o=>o.isSprite).forEach(o=>o.material.opacity=stage===2?.3+.7*p:1)});
 }else if(id==='cloud'){

  const source=laptop(ctx,-3.6,.43,0,'PHOTO ALBUM');source.scale.setScalar(.75);
  const firstPhoto=pictureCard(ctx,0,0,0,'apple','Apple');source.add(firstPhoto);firstPhoto.position.set(0,.1,.2);firstPhoto.scale.setScalar(.66);
  const racks=remoteComputers(ctx,0,.33,0);
  label(ctx,'REMOTE COMPUTERS',2.7).position.set(0,1.92,0);
  const phone=phoneDevice(ctx,3.6,.4,0,'SAME ALBUM');
  const secondPhoto=pictureCard(ctx,0,0,0,'apple','Apple');phone.add(secondPhoto);secondPhoto.position.set(0,-.12,.16);secondPhoto.scale.setScalar(.66);
  flow(ctx,[[-2.45,.58,.2],[-1.6,1.2,.2],[-.95,.6,.2]],C.blue,{stage:0});
  flow(ctx,[[3.04,.7,.25],[1.75,1.3,.3],[.98,.7,.25]],C.amber,{stage:1});
  flow(ctx,[[.98,.25,.3],[1.8,.68,.3],[3.02,.3,.25]],C.mint,{stage:2});
  ctx.animate.push((t,stage)=>{racks.lights.forEach((light,i)=>light.material.emissiveIntensity=stage===0||stage===1?.2+.6*(.5+.5*Math.sin(phase(t)*Math.PI*2-i*.5)):.2);secondPhoto.scale.setScalar(stage===2?.35+.31*ease(phase(t)):.66)});
 }else if(id==='frontier-model'){

  const challenges=[];
  for(let i=0;i<3;i++){const challenge=teachingCard(ctx,-3.6,1.28-i*.94,0,['PLAN','EXPLAIN','CHECK'][i],['Challenge task'],[C.blue,C.mint,C.violet][i]);challenge.scale.setScalar(.53);challenges.push(challenge);}
  const comparison=teachingCard(ctx,0,.64,0,'CHECKED TASKS',['Earlier: 2 / 3','Newer: 3 / 3'],C.blue);
  const earlier=box(ctx,.38,.48,.34,ctx.color(C.blue));earlier.position.set(-.46,-.53,.65);
  const newer=box(ctx,.38,.72,.34,ctx.color(C.mint));newer.position.set(.46,-.41,.65);
  const boundary=teachingGroup(ctx,3.6,.05,0);
  for(let i=0;i<3;i++)box(ctx,.65,.16+i*.18,.62,ctx.color(0x355368),boundary,.035).position.set((i-1)*.76,-.54+i*.09,0);
  const marker=sphere(ctx,.13,ctx.light(C.amber),boundary);
  label(ctx,'CAPABILITY CAN ADVANCE',2.9).position.set(3.6,1.56,0);
  endpointFlow(ctx);
  ctx.animate.push((t,stage)=>{const p=ease(phase(t));challenges.forEach((challenge,i)=>challenge.scale.setScalar(stage===0?.42+.11*ease(Math.max(0,Math.min(1,p*2-i*.4))):.53));earlier.scale.y=stage===1?.4+.6*p:1;newer.scale.y=stage===1?.4+.6*p:1;marker.position.set(stage===2?lerp(-.76,.76,p):.76,stage===2?lerp(-.1,.36,p):.36,0);comparison.rotation.y=0});
 }else if(id==='multimodal'){

  const inputs=teachingGroup(ctx,-3.6,.43,0);
  const text=teachingCard(ctx,0,0,0,'TEXT',['What is this?'],C.blue);inputs.add(text);text.position.set(0,1.05,0);text.scale.setScalar(.56);
  const photo=pictureCard(ctx,0,0,0,'apple','PHOTO');inputs.add(photo);photo.position.set(0,0,0);photo.scale.setScalar(.56);
  const audio=teachingCard(ctx,0,0,0,'AUDIO',['This apple'],C.violet);inputs.add(audio);audio.position.set(0,-1.05,0);audio.scale.setScalar(.56);
  for(let i=0;i<9;i++)box(ctx,.09,[.1,.18,.29,.16,.23,.32,.18,.26,.11][i],.026,ctx.color(C.violet),audio,.018).position.set((i-4)*.16,-.34,.17);
  const formats=[text,photo,audio];
  network(ctx,{scale:.72,y:.55});
  label(ctx,'SUPPORTED FORMATS',2.55).position.set(0,1.75,0);
  const reply=teachingCard(ctx,3.6,.55,0,'EXAMPLE REPLY',['APPLE','Check the inputs'],C.mint);
  flow(ctx,[[-2.6,.3,.2],[-1.7,.87,.2],[-.8,.5,.2]],C.blue,{stage:1});
  flow(ctx,[[.78,.5,.2],[1.8,.85,.2],[2.55,.5,.2]],C.mint,{stage:2});
  ctx.animate.push((t,stage)=>{const p=ease(phase(t));formats.forEach((format,i)=>format.scale.setScalar(stage===0?.35+.21*ease(Math.max(0,Math.min(1,p*2-i*.35))):.56));reply.children.filter(o=>o.isSprite).forEach(o=>o.material.opacity=stage===2?.3+.7*p:1)});
 }else if(id==='open-weights'){

  const files=teachingGroup(ctx,-3.6,.42,0);
  for(let i=0;i<3;i++)box(ctx,1.3,1.73,.08,ctx.paper,files,.04).position.set(i*.11,i*.08,-i*.12);
  label(ctx,'MODEL FILES',1.65,'#d9eff5',files).position.set(0,1.28,.08);
  const weights=label(ctx,'0.8  0.2  −0.1',1.35,'#27445a',files);weights.position.set(0,.26,.17);weights.material.depthTest=false;weights.renderOrder=4;
  label(ctx,'Learned number files',2.45).position.set(-3.6,-.93,.25);
  const licence=teachingCard(ctx,0,.56,0,'LICENCE',['Check allowed uses','Conditions vary'],C.amber);
  const computer=laptop(ctx,3.6,.43,0,'MODEL SOFTWARE');computer.scale.setScalar(.75);
  const modelPhoto=pictureCard(ctx,0,0,0,'apple','Apple reply');computer.add(modelPhoto);modelPhoto.position.set(0,.05,.19);modelPhoto.scale.setScalar(.66);
  flow(ctx,[[-2.79,.38,.25],[-1.7,.92,.2],[-1.06,.55,.2]],C.blue,{stage:0});
  flow(ctx,[[1.05,.55,.2],[1.9,.95,.2],[2.62,.6,.2]],C.mint,{stage:2});
  const scan=box(ctx,1.8,.03,.025,ctx.light(C.amber),licence,.005);scan.position.z=.17;
  ctx.animate.push((t,stage)=>{const p=ease(phase(t));files.position.x=-3.6+(stage===0?.12*p:0);scan.visible=stage===1;scan.position.y=stage===1?lerp(.32,-.46,p):-.46;modelPhoto.scale.setScalar(stage===2?.4+.26*p:.66)});
 }else if(id==='parameters'){

  pictureCard(ctx,-3.6,.43,0,'apple','Apple photo');
  const model=teachingGroup(ctx,0,.55,0);
  box(ctx,2.4,1.92,.24,ctx.metal,model,.12);
  label(ctx,'LEARNED NUMBERS',2.02,'#d6e7f4',model).position.set(0,.72,.16);
  const handles=[],oldNumbers=[],newNumbers=[];
  for(let i=0;i<3;i++){
   box(ctx,1.25,.043,.032,ctx.color(0x6b91a4),model,.008).position.set(-.12,.3-i*.4,.15);
   const handle=box(ctx,.12,.19,.07,ctx.color([C.blue,C.mint,C.violet][i]),model,.025);handle.position.set([-.3,.23,-.46][i],.3-i*.4,.18);handles.push(handle);
   const old=label(ctx,['0.40','0.70','−0.20'][i],.56,'#d8ebf5',model);old.position.set(.89,.3-i*.4,.16);oldNumbers.push(old);
   const updated=label(ctx,['0.50','0.65','−0.18'][i],.56,'#a5edda',model);updated.position.copy(old.position);newNumbers.push(updated);
  }
  const highlight=ring(ctx,.16,.023,C.amber,model);highlight.position.z=.22;
  const output=teachingCard(ctx,3.6,.55,0,'PREDICTION',['APPLE','Numbers unchanged'],C.mint);
  const training=label(ctx,'TRAINING FEEDBACK',2.4,'#ffc77a');training.position.set(0,1.92,.1);
  flow(ctx,[[-2.83,.5,.22],[-1.6,.9,.22],[-1.04,.55,.22]],C.blue,{stage:1});
  flow(ctx,[[1.04,.55,.22],[1.8,.9,.22],[2.55,.5,.22]],C.mint,{stage:1});
  flow(ctx,[[-.95,1.62,.2],[-.5,1.73,.2],[0,1.62,.2]],C.amber,{stage:2});
  ctx.animate.push((t,stage)=>{const p=ease(phase(t));training.visible=stage===2;handles.forEach((handle,i)=>{handle.position.x=[-.3,.23,-.46][i]+(stage===2?[.17,-.09,.07][i]*p:0);oldNumbers[i].visible=stage!==2||p<.52;newNumbers[i].visible=stage===2&&p>=.52});highlight.visible=stage===0;const row=Math.min(1,Math.floor(p*2)),travel=p*2-row;highlight.position.set(lerp([-.3,.23][row],[.23,-.46][row],travel),lerp(.3-row*.4,.3-(row+1)*.4,travel),.22);highlight.material.opacity=.3+.4*Math.sin(phase(t)*Math.PI);output.children.filter(o=>o.isSprite).forEach((o,i)=>{o.visible=i!==2||stage!==2;o.material.opacity=stage===1?.3+.7*p:1})});
 }else if(id==='hallucinations'){

  const source=teachingCard(ctx,-3.6,.58,0,'TOMATO SOUP SOURCE',['20 minutes'],C.blue);
  const claim=teachingCard(ctx,0,.58,0,'CONFIDENT CLAIM',['Definitely','5 minutes'],C.red);
  const comparison=teachingCard(ctx,3.6,.58,0,'SOURCE CHECK',['Source: 20 / Claim: 5','MISMATCH'],C.amber);
  const lens=ring(ctx,.25,.045,C.blue);lens.position.set(-3.6,.85,.28);
  const wrong=label(ctx,'×',.8,'#ff9c8b',comparison);wrong.position.set(0,-.5,.2);
  flow(ctx,[[-2.54,.55,.26],[-1.5,1.03,.26],[-1.04,.55,.26]],C.red,{stage:1});
  flow(ctx,[[-2.6,.9,.2],[-.3,1.72,.2],[1.8,1.3,.2],[2.58,.7,.2]],C.blue,{stage:2});
  ctx.animate.push((t,stage)=>{const p=ease(phase(t));lens.visible=stage===0;lens.position.y=stage===0?lerp(.94,.15,p):.15;claim.children.filter(o=>o.isSprite).forEach(o=>o.material.opacity=stage===1?.25+.75*p:1);wrong.scale.setScalar(stage===2?.2+.6*p:.8);comparison.children.filter(o=>o.isSprite&&o!==wrong).forEach(o=>o.material.opacity=stage===2?.3+.7*p:1);source.rotation.y=0});
 }else{
  throw new Error('No Three.js scene is defined for '+id);
 }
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
 if(focused&&!['tokens','context','git'].includes(ctx.lessonId))ctx.storyRoots?.forEach(root=>{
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
 let playing=!reduced&&!guided,disposed=false,raf=0,t=0,last=0,lastStage=-1,visible=true,inFrame=false,interacting=false,lostContext=false,selectedStage=0;
 let focused=!hero&&window.innerWidth<600&&!['tokens','context','git'].includes(lesson.id),lastFramedStage=-1,frameCamera=()=>{};
 let renderer,controls,ctx,camera,observer,intersection;
 container.innerHTML='';
 container.style.position='relative';
 const info=sceneCatalog[lesson.id];
 const viewport=document.createElement('div');viewport.className='scene-viewport';
 const announce=document.createElement('div');announce.className='scene-caption';announce.textContent='Search. Understand. Explain.';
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
 const storyClick=e=>{const button=e.target.closest('[data-scene-step]');if(button){const stage=Number(button.dataset.sceneStep);if(lostContext||!ctx){unavailableStep(stage);return}playing=false;last=0;cancelAnimationFrame(raf);raf=0;t=(stage+.82)/3;selectedStage=stage;updateStory(stage);renderStep(true);updateMode();onStep(stage,t,false)}};
 storySteps.addEventListener('click',storyClick);
 let renderStep=()=>{},updateMode=()=>{};
 try{
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,window.innerWidth<700?1.5:1.8));
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  const canvas=renderer.domElement;canvas.className='three-scene-canvas';canvas.style.display='block';canvas.style.width='100%';canvas.style.height='100%';
  canvas.setAttribute('role','img');canvas.setAttribute('aria-label',lesson.title+'. '+info.description+'. The diagram is a teaching illustration.');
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
  const mode=()=>{overlay.querySelector('.scene-mode').textContent=hero?(playing?'LIVE 3D':'PAUSED 3D'):(playing?'WATCH THIS STEP':'READY TO EXPLORE');overlay.classList.toggle('is-paused',!playing)};
  updateMode=mode;
  const paint=(notify=true)=>{
   if(disposed||!ctx||inFrame)return;
   if(lostContext){if(notify){const stage=Math.min(2,Math.floor(t*3));lastStage=stage;updateStory(stage);onStep(stage,t,false)}return}
   inFrame=true;
   const stage=Math.min(2,Math.floor(t*3));
   updateStory(stage);
   restoreFocus(ctx);
   ctx.animate.forEach(fn=>fn(t,stage));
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
   const wideText=['tokens','context','git'].includes(lesson.id);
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
     if(guided){
      const end=(selectedStage+1)/3-.00001;
      t=Math.min(end,t+elapsed/24000);
      if(t>=end){playing=false;last=0;mode();paint();onStep(selectedStage,t,false);return}
     }else t=fract(t+elapsed/24000);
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
   play(){if(disposed||lostContext)return;if(guided)t=(selectedStage+.00001)/3;playing=true;last=0;mode();paint(false);onStep(selectedStage,t,true);schedule()},
   step(i){playing=false;last=0;cancelAnimationFrame(raf);raf=0;t=(Math.max(0,Math.min(2,i))+.82)/3;mode();paint();onStep(selectedStage,t,false)},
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
  return {pause(){playing=false},play(){playing=false},step:unavailableStep,rotate(){},resetView(){},focusView(){},get focused(){return false},get playing(){return false},get guided(){return guided},destroy(){disposed=true;storySteps.removeEventListener('click',storyClick);container.innerHTML=''}};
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
