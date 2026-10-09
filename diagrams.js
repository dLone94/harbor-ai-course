import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C={mint:0x63f5d2,blue:0x64b8ff,violet:0xb495ff,amber:0xffc67a,white:0xeaf7ff,ink:0x152839,red:0xff8293};
const v=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const fract=n=>n-Math.floor(n);
const ease=n=>n*n*(3-2*n);
const lerp=THREE.MathUtils.lerp;
const phase=t=>fract(t*3);
// These are spatial teaching illustrations, so the highlighted place follows the
// meaning of the step rather than assuming every concept is a left-to-right pipe.
const focusPlaces={api:[-3.6,3.6,-3.6],agents:[-3.45,3.35,1.2],pytorch:[-3.6,3.6,0],tokens:[null,null,null],context:[-3.1,0,3],embeddings:[-3.6,0,3.6]};
const focusX=(ctx,stage)=>focusPlaces[ctx.lessonId]?.[stage]??(stage-1)*3.6;
const nearFocus=(ctx,x,stage)=>ctx.hero||ctx.lessonId==='tokens'||(ctx.lessonId==='embeddings'&&stage===2&&Math.abs(x)<1.8)||Math.abs(x-focusX(ctx,stage))<1.85;

export const sceneCatalog=Object.freeze({
 javascript:{title:'A click makes something happen',description:'A button sends a question through the program’s instructions and updates the assistant screen.'},
 nodejs:{title:'The program handles jobs behind the screen',description:'Question blocks arrive, the program keeps handling work, and files or network replies return.'},
 threejs:{title:'Shapes and a camera make a 3D avatar',description:'A 3D shape represents the building blocks, a camera chooses the view, and a lit robot appears.'},
 react:{title:'Small screen pieces form the assistant',description:'Question, answer, and avatar cards form an interface that changes when its information changes.'},
 nextjs:{title:'An address opens the right page',description:'A page address selects the pump page from a stack and displays it in the browser screen.'},
 typescript:{title:'Catch the wrong kind of value early',description:'Values meet a number check; text is flagged while the checked program can become JavaScript.'},
 python:{title:'A script prepares the manual text',description:'A manual page is divided into smaller numbered pieces that the assistant can use.'},
 fastapi:{title:'Check a question and send a reply',description:'Question blocks pass through a check before the assistant’s service sends back its reply.'},
 api:{title:'A question goes out and a reply comes back',description:'A green block carries a question from the screen to a service; a blue block carries the reply back.'},
 sdk:{title:'Ready-made tools save repeated work',description:'Your program uses a toolbox that handles the details of connecting to another service.'},
 pytorch:{title:'A tool helps a model learn from examples',description:'Example blocks enter a model, a screen compares the result with the expected answer, and the model’s settings adjust.'},
 ollama:{title:'Run a downloaded model on your computer',description:'A downloaded model enters your computer, runs there, and produces a local answer.'},
 llm:{title:'Choose a likely next piece of an answer',description:'A question leads to several possible next words; the chosen continuation appears on the answer screen.'},
 tokens:{title:'A sentence becomes small text pieces',description:'A whole sentence separates into five example text tiles and then shows numbers for those pieces.'},
 context:{title:'The model has limited working space',description:'A box holds instructions and useful information while leaving space for the model’s reply.'},
 inference:{title:'Use the model to build an answer',description:'A question enters a model that has already learned, then the answer appears one text piece at a time.'},
 rag:{title:'Find a manual passage before answering',description:'A useful manual page joins the question, and the robot’s answer points back to that source.'},
 embeddings:{title:'Give similar meanings similar number patterns',description:'A passage becomes a dot on a meaning map; water and pump passages gather near related dots.'},
 'vector-db':{title:'Store and find passages by meaning',description:'Stored passages appear as dots; a question finds nearby related dots and returns a source page.'},
 mcp:{title:'Use a shared connection for different tools',description:'The assistant and its tools meet through a plug that represents an agreed connection method.'},
 agents:{title:'Choose a tool, read its result, and decide',description:'The robot searches manuals, reads what came back, and chooses whether to answer or try again.'},
 finetuning:{title:'Teach a model with selected examples',description:'Example pages adjust a model’s internal settings, and a new case checks what it learned.'},
 git:{title:'Save changes and try a separate idea',description:'Dots mark saved versions; a separate path lets an experiment rejoin the main project history.'},
 github:{title:'Share saved work for review',description:'Local saved work reaches a shared project, where another person can review a proposed change.'},
 npm:{title:'Add ready-made pieces to your project',description:'A list selects reusable packages, fixes their versions, and brings the pieces into the application.'},
 vercel:{title:'Put the course on a public website',description:'Saved project files become a website that can be opened on a computer or a phone.'}
});

// The placeholder remains readable while WebGL initializes or when a device cannot use it.
export function diagramFrame(lesson){
 const info=sceneCatalog[lesson.id];
 return '<div class="scene-loading" role="status"><span class="scene-loading-orbit" aria-hidden="true"></span><strong>Preparing the 3D scene</strong><p>'+esc(info?.title||lesson.title)+'</p></div>';
}

function material(color=C.mint,opts={}){
 return new THREE.MeshPhysicalMaterial({color,metalness:.36,roughness:.3,clearcoat:.65,clearcoatRoughness:.22,...opts});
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
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=192;
 const g=canvas.getContext('2d');
 g.clearRect(0,0,1024,192);g.textAlign='center';g.textBaseline='middle';
 g.font='600 64px system-ui, sans-serif';g.fillStyle=color;
 g.shadowColor='rgba(0, 5, 12, .9)';g.shadowBlur=14;g.fillText(text,512,96,990);
 const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
 const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));
 sprite.scale.set(size,size*.1875,1);parent.add(sprite);return sprite;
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
function page(ctx,x=0,y=.35,z=0,title='MANUAL',color=C.white){
 const group=new THREE.Group();group.position.set(x,y,z);ctx.world.add(group);
 box(ctx,1.13,1.6,.085,ctx.paper,group,.055);
 const stripe=box(ctx,.93,.19,.02,ctx.color(color),group);stripe.position.set(0,.55,.058);
 for(let i=0;i<6;i++){
  const line=box(ctx,i===4?.5:.86,.028,.013,ctx.color(i===1?C.blue:0x6e8799),group,.006);
  line.position.set(i===4?-.18:0,.25-i*.145,.059);
 }
 label(ctx,title,1.02,'#eaf7ff',group).position.set(0,.57,.081);
 const tab=box(ctx,.2,.24,.1,ctx.color(color),group);tab.position.set(.49,-.58,.02);
 return group;
}
function codePanel(ctx,x=0,y=.3,z=0,title='CODE',color=C.mint){
 const group=new THREE.Group();group.position.set(x,y,z);ctx.world.add(group);
 box(ctx,2.1,1.6,.18,ctx.metal,group);
 box(ctx,1.88,1.39,.035,ctx.screen,group).position.z=.105;
 for(let i=0;i<3;i++)sphere(ctx,.035,ctx.light([C.red,C.amber,C.mint][i]),group).position.set(-.8+i*.13,.59,.141);
 label(ctx,title,1.35,'#c9e4ff',group).position.set(.18,.59,.16);
 for(let i=0;i<5;i++){
  const a=box(ctx,.25,.039,.018,ctx.light(i%2?C.violet:color),group,.008);a.position.set(-.61,.31-i*.16,.135);
  const b=box(ctx,[.95,.72,1.1,.57,.85][i],.025,.018,ctx.color(i%2?0x7898ae:0xa8ccdc),group,.007);b.position.set(.12,.31-i*.16,.138);
 }
 return group;
}
function screen(ctx,x=0,y=.3,z=0,title='INTERFACE',color=C.mint){
 const group=new THREE.Group();group.position.set(x,y,z);ctx.world.add(group);
 box(ctx,2.1,1.58,.18,ctx.metal,group);
 box(ctx,1.88,1.37,.035,ctx.screen,group).position.z=.107;
 label(ctx,title,1.48,'#dbeeff',group).position.set(0,.5,.145);
 const lines=[];
 for(let i=0;i<4;i++){
  const bar=box(ctx,1.35,.085,.02,ctx.color(i===3?color:0x57788c),group,.018);
  bar.position.set(-.08,.17-i*.2,.135);lines.push(bar);
 }
 const neck=cylinder(ctx,.065,.42,ctx.metal,group);neck.position.y=-.95;
 box(ctx,.9,.08,.6,ctx.metal,group).position.y=-1.18;
 return {group,lines};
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
 const shell=material(color,{metalness:.55,roughness:.24});
 const dark=material(0x122a3e,{metalness:.7,roughness:.23});
 const body=box(ctx,1.34,1.19,.81,shell,bot,.2);body.position.y=1.12;
 const chest=box(ctx,.89,.64,.055,dark,bot,.12);chest.position.set(0,1.19,.44);
 const insignia=ring(ctx,.15,.024,C.mint,bot);insignia.position.set(0,1.21,.483);
 const heart=sphere(ctx,.058,ctx.light(C.mint),bot);heart.position.set(0,1.21,.505);glow(ctx,C.mint,.6,bot).position.copy(heart.position);
 for(let i=0;i<4;i++)box(ctx,.51,.022,.029,ctx.color(0x809bab),bot,.004).position.set(0,.87-i*.055,.44);
 const neck=cylinder(ctx,.17,.2,dark,bot);neck.position.y=1.8;
 const head=new THREE.Group();head.position.y=2.19;bot.add(head);
 box(ctx,1.44,1.03,1.02,shell,head,.22);
 const mask=box(ctx,1.14,.58,.095,dark,head,.15);mask.position.set(0,-.015,.537);
 const eyes=[];
 for(const side of [-1,1]){
  const socket=box(ctx,.27,.18,.038,ctx.light(C.mint),head,.055);socket.position.set(side*.29,.025,.6);eyes.push(socket);
  sphere(ctx,.064,shell,head).position.set(side*.78,.08,0);
  const ear=ring(ctx,.095,.02,C.blue,head);ear.rotation.y=Math.PI/2;ear.position.set(side*.79,.1,.04);
 }
 const smile=mesh(ctx,new THREE.TorusGeometry(.16,.014,6,32,Math.PI),ctx.light(C.blue),head);smile.rotation.z=Math.PI;smile.position.set(0,-.13,.6);
 const antenna=cylinder(ctx,.033,.24,dark,head);antenna.position.set(.35,.64,0);
 sphere(ctx,.07,ctx.light(C.mint),head).position.set(.35,.8,0);
 const arms=[];
 for(const side of [-1,1]){
  const shoulder=new THREE.Group();shoulder.position.set(side*.81,1.51,0);bot.add(shoulder);arms.push(shoulder);
  sphere(ctx,.21,dark,shoulder);
  box(ctx,.29,.66,.35,shell,shoulder,.11).position.set(side*.04,-.35,0);
  const elbow=sphere(ctx,.135,dark,shoulder);elbow.position.set(side*.04,-.72,0);
  const hand=box(ctx,.33,.35,.36,shell,shoulder,.08);hand.position.set(side*.04,-.97,.13);
  const wrist=ring(ctx,.13,.015,C.blue,shoulder);wrist.rotation.x=Math.PI/2;wrist.position.set(side*.04,-.84,.13);
 }
 for(const side of [-1,1]){
  cylinder(ctx,.16,.38,dark,bot).position.set(side*.35,.36,0);
  box(ctx,.48,.27,.75,shell,bot,.11).position.set(side*.35,.12,.12);
 }
 const baseY=y;
 ctx.animate.push((t,stage)=>{
  const animateBot=ctx.hero||nearFocus(ctx,x,stage);
  bot.position.y=baseY+(animateBot?Math.sin(t*2*Math.PI)*.035:0);
  head.rotation.y=animateBot?Math.sin(t*Math.PI*2)*.07:0;head.rotation.z=0;
  arms[0].rotation.z=-.1;arms[1].rotation.z=.14;
  const blink=fract(t*3.1)>.967?.13:1;eyes.forEach(eye=>eye.scale.y=blink);
  heart.scale.setScalar(1);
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
 labels.forEach((s,i)=>{
  const base=platform(ctx,(i-1)*3.6,0,1.23,colors[i],'');
  base.userData.standardPlatform=true;
  const halo=ring(ctx,1.29,.045,colors[i],base);halo.rotation.x=-Math.PI/2;halo.position.y=.07;
  ctx.animate.push((t,stage)=>{
   halo.material.opacity=nearFocus(ctx,(i-1)*3.6,stage)?.9:.09;
   halo.scale.setScalar(1);
  });
 });
}

function heroScene(ctx){
 platform(ctx,0,0,1.74,C.mint,'YOUR LOCAL ASSISTANT');
 const bot=robot(ctx,{scale:1.24});bot.rotation.y=-.1;
 const manual=page(ctx,-3.4,.25,.2,'SHIP MANUAL',C.blue);manual.rotation.y=.22;manual.rotation.z=-.13;
 const second=page(ctx,-3.66,.4,-.15,'',C.blue);second.rotation.y=.22;second.rotation.z=-.08;
 const third=page(ctx,-3.88,.55,-.4,'',C.blue);third.rotation.y=.22;third.rotation.z=-.03;
 // Put the front manual last in depth, without depending on translucent overlays.
 manual.position.z=.34;
 const semantic=core(ctx,3.35,.67,0,C.violet,.6);
 const outer=ring(ctx,1.5,.017,C.violet);outer.position.set(3.35,.67,0);outer.rotation.x=.6;outer.rotation.y=.25;
 label(ctx,'SEARCH THE MANUALS',2.6).position.set(-3.4,-1.42,1.3);
 label(ctx,'FIND THE MEANING',2.5).position.set(3.35,-1.42,1.3);
 flow(ctx,[[-2.85,.4,.25],[-1.6,1.85,-1.1],[0,2,-1.4],[1.7,1.65,-.95],[2.8,.8,0]],C.blue,{speed:.75,count:3});
 flow(ctx,[[2.95,.5,.3],[1.8,-.2,1.6],[.85,.35,1.2]],C.mint,{speed:.8,count:2});
 for(let i=0;i<12;i++){
  const p=sphere(ctx,.038,ctx.light(i%2?C.mint:C.violet));
  ctx.animate.push(t=>{const angle=i/12*Math.PI*2+t*Math.PI*2;p.position.set(Math.cos(angle)*2.12,.02+Math.sin(angle*2)*.12,Math.sin(angle)*2.12)});
 }
 const halo=ring(ctx,2.2,.012,C.blue);halo.rotation.x=Math.PI/2;halo.position.y=-.95;
 ctx.animate.push(t=>{manual.position.y=.25+Math.sin(t*Math.PI*2)*.1;semantic.rotation.z=Math.sin(t*Math.PI*2)*.12;outer.rotation.z=t*2});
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
  label(ctx,'ASK',.6,'#082333',input.group).position.set(0,-.18,.32);
  core(ctx,0,.5,0,C.violet,.63);label(ctx,'FOLLOW INSTRUCTIONS',2.35).position.set(0,1.75,0);
  const output=screen(ctx,3.6,.45,0,'SEARCHING MANUALS');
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
  const state=core(ctx,0,.45,0,C.mint,.52);label(ctx,'CURRENT INFORMATION',2.45).position.set(0,1.65,0);
  const ui=screen(ctx,3.6,.45,0,'ASSISTANT SCREEN');
  for(let i=0;i<3;i++){
   const tile=box(ctx,.45,.45,.1,ctx.color([C.blue,C.mint,C.violet][i]),ui.group,.045);tile.position.set((i-1)*.54,.04,.2);
  }
  endpointFlow(ctx);ctx.animate.push((t,stage)=>{components.forEach((g,i)=>{g.rotation.y=0;g.position.x=-3.6+(i-1)*.15+(stage===0?Math.sin(phase(t)*Math.PI)*.1:0)});ui.lines[3].scale.x=stage===2?.32+.68*ease(phase(t)):.32;state.rotation.z=0});
 }else if(id==='nextjs'){
  const url=codePanel(ctx,-3.6,.45,0,'/MANUALS/PUMP');url.rotation.y=.07;
  const routes=[];
  for(let i=0;i<3;i++){
   const p=page(ctx,0,i*.58-.05,-i*.3,['HOME','MANUALS','PUMP'][i],[C.blue,C.violet,C.mint][i]);p.scale.setScalar(.63);routes.push(p);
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
  page(ctx,-3.6,.38,0,'MANUAL TEXT',C.blue);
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
  const client=screen(ctx,-3.6,.45,0,'ASSISTANT SCREEN');
  const gateway=core(ctx,0,.42,0,C.blue,.49);label(ctx,'AGREED CONNECTION',2.25).position.set(0,1.55,0);
  const service=codePanel(ctx,3.6,.5,0,'SEARCH SERVICE');
  const found=page(ctx,3.63,.52,.75,'FOUND PASSAGE',C.mint);found.scale.setScalar(.38);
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
  const tensor=matrix(ctx,-3.6,.43,0,C.blue,4,4);
  label(ctx,'TRAINING EXAMPLES',2.3).position.set(-3.6,1.6,0);
  network(ctx,{scale:.77,training:true,y:.48});
  const weights=matrix(ctx,0,.4,-.49,C.violet,4,4);weights.group.scale.setScalar(.56);
  const loss=screen(ctx,3.6,.43,0,'PREDICTION / TARGET');
  const lossPath=curve(ctx,[[2.8,.28,.24],[3.14,.02,.24],[3.44,-.1,.24],[3.85,-.15,.24],[4.18,-.19,.24]],C.mint,.025);
  label(ctx,'ERROR',.8,'#9affde',loss.group).position.set(.4,-.39,.18);
  flow(ctx,[[2.6,1.15,-.1],[1.75,1.65,-.1],[.8,1.18,-.1]],C.violet,{speed:1.2,count:2});
  label(ctx,'CORRECTION',1.5,'#c5b0ff').position.set(1.8,2.06,-.1);
  ctx.animate.push((t,stage)=>{const p=ease(phase(t));weights.cells.forEach((cell,i)=>{cell.scale.z=stage===2?.55+p*(.3+.6*(.5+.5*Math.sin(i*.8))):.55;cell.material.emissive.setHex(C.violet);cell.material.emissiveIntensity=stage===2?.08+.25*p:.08});tensor.group.rotation.y=0;loss.lines.forEach((b,i)=>b.scale.x=stage===1&&i<2?.75-.4*p:.1)});
  endpointFlow(ctx);
 }else if(id==='ollama'){
  const weights=page(ctx,-3.6,.4,0,'DOWNLOADED MODEL',C.violet);
  const enclosure=box(ctx,2.04,2.42,1.46,ctx.transparent);enclosure.position.set(0,.62,0);enclosure.castShadow=false;
  const edges=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.04,2.42,1.46)),new THREE.LineBasicMaterial({color:C.blue,transparent:true,opacity:.5}));edges.position.copy(enclosure.position);ctx.world.add(edges);
  const ai=robot(ctx,{scale:.65,y:-.62});ai.rotation.y=-.12;
  label(ctx,'YOUR COMPUTER',2.1).position.set(0,2.04,0);
  const answer=screen(ctx,3.6,.42,0,'LOCAL ANSWER');
  endpointFlow(ctx);ctx.animate.push((t,stage)=>{weights.rotation.z=0;answer.lines.forEach((b,i)=>b.scale.x=stage===2?.2+.8*ease(Math.min(phase(t)*1.5,1)):.2)});
 }else if(id==='llm'){
  page(ctx,-3.6,.45,0,'PROMPT',C.blue);
  network(ctx,{scale:.46,y:.76,z:-.82});
  const candidates=['Inspect','Replace','Ignore'];
  const bars=[];
  for(let i=0;i<3;i++){
   const bar=box(ctx,.32,1,.39,ctx.color(i?C.violet:C.mint));bar.position.set(-.57+i*.57,0,.45);bars.push(bar);
   label(ctx,candidates[i],.8).position.set(-.57+i*.57,-.8,.7);
  }
  const output=screen(ctx,3.6,.47,0,'GENERATED TEXT');
  const generated=label(ctx,'Inspect the pump.',1.75,'#9affde',output.group);generated.position.set(0,.03,.19);
  const picked=arrowPacket(ctx,0,0,0,C.mint);picked.scale.setScalar(.62);
  ctx.animate.push((t,stage)=>{bars.forEach((b,i)=>{const h=stage===1?.25+[.9,.3,.04][i]*ease(phase(t)):[1.15,.55,.29][i];b.scale.y=h;b.position.y=-.55+h*.5});const p=ease(Math.min(phase(t)*1.3,1));picked.visible=stage===2;picked.position.set(lerp(.68,2.6,p),.6+Math.sin(p*Math.PI)*.6,.6);generated.material.opacity=stage===2?Math.min(p*2,1):.1;output.lines.forEach((b,i)=>b.scale.x=i===3&&stage===2?.3+.6*p:.12)});
  endpointFlow(ctx);
 }else if(id==='tokens'){
  const words=['Check','the','sea','water','pump'];
  const ids=[914,279,1205,1324,8732];const tiles=[];
  for(let i=0;i<5;i++){
   const tile=new THREE.Group();ctx.world.add(tile);
   box(ctx,1.32,.88,.33,ctx.color(i%2?C.blue:C.mint),tile,.1);
   label(ctx,words[i],6,'#102838',tile).position.set(0,.05,.2);
   const idLabel=label(ctx,String(ids[i]),6,'#c2b7ff',tile);idLabel.position.set(0,-.95,.83);tile.userData.idLabel=idLabel;
   tiles.push(tile);
  }
  const rail=box(ctx,8.4,.16,1.3,ctx.metal);rail.position.set(0,-.55,0);
  const sentence=label(ctx,'“Check the seawater pump”',7.4);sentence.position.set(0,1.78,0);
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
  label(ctx,'INSTRUCTIONS',2,'#c7b5ff').position.set(-3.1,1.38,0);
  label(ctx,'USEFUL INFORMATION',2.6,'#9affde').position.set(0,1.38,0);
  label(ctx,'SPACE FOR REPLY',2.6,'#ffd5a0').position.set(3,1.38,0);
  const incoming=arrowPacket(ctx,0,0,0,C.mint);incoming.scale.setScalar(.8);
  ctx.animate.push((t,stage)=>{
   const p=ease(Math.min(phase(t)*1.3,1));slots.forEach((g,i)=>{g.visible=i<7;g.scale.y=i<2?stage===0?.25+.75*p:1:stage===0?.05:stage===1?.08+.79*Math.max(0,Math.min(1,p*2-i*.17)):.87;g.position.y=-.6+g.scale.y*.52});
   replySpaces.forEach((outline,i)=>outline.material.opacity=stage===2?.15+.75*ease(Math.max(0,Math.min(1,phase(t)*2.2-i*.42))):.15);
   incoming.visible=stage===1;incoming.position.set(lerp(-2,1.6,p),1.92-Math.sin(p*Math.PI)*.45,0);incoming.rotation.y=0;
  });
 }else if(id==='inference'){
  codePanel(ctx,-3.6,.43,0,'QUESTION + CONTEXT');
  network(ctx,{scale:.7,y:.48});
  const output=[];for(let i=0;i<4;i++){
   const p=arrowPacket(ctx,0,0,0,i%2?C.blue:C.mint);p.scale.setScalar(.62);output.push(p);
   label(ctx,['Inspect','the','pump','.'][i],.65,'#dbeeff',p).position.set(0,.35,.25);
  }
  const line=box(ctx,2.12,.12,1,ctx.metal);line.position.set(3.6,-.35,0);
  label(ctx,'THE ANSWER GROWS',2.5).position.set(3.6,1.6,0);
  flow(ctx,[[-2.55,.35,0],[-1.7,.7,0],[-.72,.35,0]],C.violet,{speed:1.15});
  ctx.animate.push((t,stage)=>output.forEach((g,i)=>{const p=phase(t);g.visible=stage===2&&p>i*.21;g.position.set(2.9+i*.46,.2,0);g.rotation.y=0}));
 }else if(id==='rag'){
  const documents=[];for(let i=0;i<3;i++){
   const p=page(ctx,-3.6+(i-1)*.31,.56+i*.12,-.3-i*.27,'PUMP '+(i+1),i===1?C.mint:C.blue);p.scale.setScalar(.76);documents.push(p);
  }
  const queryCard=codePanel(ctx,-3.66,.14,.58,'USER QUESTION',C.violet);queryCard.scale.setScalar(.73);
  label(ctx,'Reset the pump?',1.33,'#c7b6ff',queryCard).position.set(0,-.12,.19);
  const chamber=box(ctx,1.72,1.78,1.08,ctx.transparent);chamber.position.y=.39;chamber.castShadow=false;
  const frame=ring(ctx,.95,.035,C.violet);frame.position.y=.4;
  const question=arrowPacket(ctx,-.34,.05,.1,C.violet);
  const evidence=page(ctx,.29,.47,.21,'SOURCE',C.mint);evidence.scale.setScalar(.49);
  const assistant=robot(ctx,{x:3.6,y:-.96,scale:.68});
  const citation=page(ctx,4.2,-.04,.67,'[1]',C.blue);citation.scale.setScalar(.38);
  const moving=page(ctx,-3,.4,.6,'PASSAGE',C.mint);moving.scale.setScalar(.42);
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
  label(ctx,'WATER / PUMPS',1.55,'#9affde',cloud).position.set(-.94,1.05,.7);
  label(ctx,'FUEL',1.15,'#a6d8ff',cloud).position.set(.96,1.4,-.5);
  label(ctx,'ELECTRICAL',1.55,'#cbb4ff',cloud).position.set(.95,-1.18,1.08);
  if(id==='embeddings'){
   page(ctx,-3.6,.41,0,'PUMP PASSAGE',C.mint);
   const transform=core(ctx,-1.72,.51,.12,C.violet,.3);
   flow(ctx,[[-3.05,.5,.2],[-2.6,.9,.2],[-2.08,.5,.2]],C.mint,{speed:1.1,count:2});
   flow(ctx,[[-1.39,.5,.2],[-.93,.9,.7],[-.55,.68,.7]],C.violet,{speed:1.1,count:2});
   const query=core(ctx,3.6,.6,.12,C.amber,.42);
   label(ctx,'[0.12, −0.34, …]',2.48,'#ffd199').position.set(3.6,1.74,.3);
   flow(ctx,[[3.04,.55,.2],[1.9,1.25,.5],[.8,.6,.5]],C.amber,{speed:1.1,count:2,offset:.5});
   ctx.animate.push((t,stage)=>{transform.rotation.z=0;cloud.rotation.y=0;shell.rotation.y=0;points.forEach((p,i)=>{p.scale.setScalar(stage===1?.3+.7*ease(Math.min(phase(t)*1.4,1)):1);p.material.emissiveIntensity=stage===2&&i%3===0?.95:.22});query.visible=stage===2});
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
   const result=page(ctx,3.6,.36,.1,'SOURCE MATCH',C.mint);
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
   const p=codePanel(ctx,places[i].x,places[i].y,places[i].z,['SEARCH MANUALS','READ THE RESULT','ANSWER OR TRY AGAIN'][i],[C.blue,C.violet,C.mint][i]);p.scale.setScalar(.62);panels.push(p);
  }
  const arc=curve(ctx,[[-3.45,.2,.5],[-2,1.45,-1.45],[1,1.7,-1.6],[3.35,.35,-.18],[2.8,-.1,2],[1.2,.35,2.6],[-1.5,.1,2.1],[-3.45,.2,.5]],C.blue,.014);
  const packet=arrowPacket(ctx,0,0,0,C.mint);packet.scale.setScalar(.6);
  ctx.animate.push((t,stage)=>{packet.position.copy(arc.getPoint(t));packet.rotation.y=0;panels.forEach((p,i)=>p.scale.setScalar(stage===i?.72:.62))});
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
  label(ctx,'EXPERIMENT BRANCH',2.7,'#c8b2ff').position.set(0,2,-.4);
  label(ctx,'MAIN HISTORY',2.3,'#9affde').position.set(0,-.72,1.1);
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
  const prism=mesh(ctx,new THREE.ConeGeometry(.89,1.63,3),ctx.color(C.white));prism.position.y=.5;prism.rotation.z=Math.PI;
  const outline=mesh(ctx,new THREE.ConeGeometry(.97,1.73,3),new THREE.MeshBasicMaterial({color:C.blue,wireframe:true,transparent:true,opacity:.55}));outline.position.copy(prism.position);outline.rotation.copy(prism.rotation);
  glow(ctx,C.blue,2.9).position.y=.5;
  const monitor=screen(ctx,3.26,.66,-.1,'PUBLIC COURSE');
  monitor.group.scale.setScalar(.79);
  const phone=new THREE.Group();phone.position.set(4.24,.26,.7);ctx.world.add(phone);
  box(ctx,.55,1.08,.12,ctx.metal,phone,.09);
  box(ctx,.43,.89,.02,ctx.screen,phone,.04).position.z=.08;
  for(let i=0;i<4;i++)box(ctx,.31,.047,.025,ctx.color(i?C.blue:C.mint),phone,.008).position.set(0,.2-i*.13,.1);
  endpointFlow(ctx);ctx.animate.push(t=>{prism.rotation.y=t*4;outline.rotation.y=prism.rotation.y;repo.rotation.y=Math.sin(t*4)*.06;phone.rotation.y=Math.sin(t*3)*.1;monitor.lines[3].scale.x=.4+.6*fract(t*3)});
 }else{
  throw new Error('No Three.js scene is defined for '+id);
 }
}

function prepareFocus(ctx){
 if(ctx.hero)return;
 ctx.focusMaterials=[];ctx.originalMaterials=new Set();
 for(const root of ctx.world.children.slice(ctx.storyStart))root.traverse(obj=>{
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
 ctx.focusMaterials?.forEach(({material,color,opacity,emissive})=>{if(color)material.color.copy(color);material.opacity=opacity;if(emissive!==undefined)material.emissiveIntensity=emissive});
}
function applyFocus(ctx,stage){
 ctx.focusMaterials?.forEach(({obj,root,material})=>{
  const active=root.userData.storyMoving||(ctx.lessonId==='pytorch'&&stage===0&&root.userData.storyModel)||nearFocus(ctx,root.position.x,stage);
  if(!active){if(material.color)material.color.multiplyScalar(obj.isSprite?.65:.34);if(material.emissiveIntensity!==undefined)material.emissiveIntensity*=.12;material.opacity*=obj.isSprite?.65:.6}
 });
}

function buildWorld(renderer,lesson,hero){
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x061420);scene.fog=new THREE.Fog(0x061420,21,43);
 const world=new THREE.Group();scene.add(world);
 const glowCanvas=document.createElement('canvas');glowCanvas.width=128;glowCanvas.height=128;
 const g=glowCanvas.getContext('2d');const gradient=g.createRadialGradient(64,64,0,64,64,64);
 gradient.addColorStop(0,'rgba(255,255,255,1)');gradient.addColorStop(.16,'rgba(255,255,255,.7)');gradient.addColorStop(.4,'rgba(255,255,255,.14)');gradient.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=gradient;g.fillRect(0,0,128,128);const glowTexture=new THREE.CanvasTexture(glowCanvas);
 const ctx={scene,world,animate:[],glowTexture,hero,lessonId:lesson.id};
 ctx.metal=material(0x274559,{metalness:.67,roughness:.31});
 ctx.screen=material(0x0a2130,{metalness:.22,roughness:.3,emissive:0x122f43,emissiveIntensity:.16});
 ctx.paper=material(0xc9e1eb,{metalness:.08,roughness:.52});
 ctx.transparent=material(0x75bfff,{transparent:true,opacity:.09,metalness:.14,roughness:.17,depthWrite:false,side:THREE.DoubleSide});
 ctx.color=color=>material(color);
 ctx.light=color=>material(color,{emissive:color,emissiveIntensity:.65,metalness:.19,roughness:.26});
 ctx.glass=(color,opacity=.68)=>new THREE.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false});
 const environment=new RoomEnvironment();const pmrem=new THREE.PMREMGenerator(renderer);
 const target=pmrem.fromScene(environment,.04);scene.environment=target.texture;scene.environmentIntensity=.45;
 environment.dispose();pmrem.dispose();ctx.environmentTarget=target;
 const ambient=new THREE.HemisphereLight(0xbce6ff,0x172433,2.1);scene.add(ambient);
 const key=new THREE.DirectionalLight(0xf2fbff,4);key.position.set(-3,8,8);key.castShadow=true;
 key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-8;key.shadow.camera.right=8;key.shadow.camera.top=7;key.shadow.camera.bottom=-5;key.shadow.normalBias=.055;key.shadow.bias=-.0002;scene.add(key);
 const rim=new THREE.DirectionalLight(C.blue,2.1);rim.position.set(6,4,-5);scene.add(rim);
 const purple=new THREE.PointLight(C.violet,27,18,2);purple.position.set(-4,2,-4);scene.add(purple);
 const green=new THREE.PointLight(C.mint,15,14,2);green.position.set(4,2,3);scene.add(green);
 const floor=mesh(ctx,new THREE.PlaneGeometry(45,45),material(0x071520,{roughness:.94,metalness:.07,clearcoat:0,envMapIntensity:.14}));
 floor.rotation.x=-Math.PI/2;floor.position.y=-1.82;floor.castShadow=false;
 const grid=new THREE.GridHelper(30,40,0x24465a,0x153244);grid.position.y=-1.813;grid.material.transparent=true;grid.material.opacity=.27;scene.add(grid);
 // Seeded positions make the scene repeatable while keeping the decorative field restrained.
 const dustGeometry=new THREE.BufferGeometry();const positions=[];for(let i=0;i<(hero?64:16);i++)positions.push(Math.sin(i*127.13)*12,1+fract(Math.sin(i*71.1)*981.77)*6,-4-fract(Math.sin(i*28.74)*167.53)*8);
 dustGeometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 const dust=new THREE.Points(dustGeometry,new THREE.PointsMaterial({color:C.blue,size:.05,map:glowTexture,transparent:true,opacity:hero?.55:.2,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(dust);
 if(hero)ctx.animate.push(t=>dust.rotation.y=Math.sin(t*Math.PI*2)*.016);
 makeLesson(ctx,lesson,hero);
 prepareFocus(ctx);
 return ctx;
}

export function mountDiagram(container,lesson,{reduced=false,onStep=()=>{},hero=container.classList.contains('orbit-art'),guided=!hero}={}){
 let playing=!reduced&&!guided,disposed=false,raf=0,t=0,last=0,lastStage=-1,visible=true,inFrame=false,interacting=false,lostContext=false,selectedStage=0;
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
 const storyCaption=document.createElement('div');storyCaption.className='scene-story-caption';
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
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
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
   applyFocus(ctx,stage);
   controls.update();renderer.render(ctx.scene,camera);
   container.dataset.scene=lesson.id;container.dataset.stage=String(stage);container.dataset.animation=playing?'playing':'paused';
   if(notify&&stage!==lastStage){lastStage=stage;onStep(stage,t,playing)}
   inFrame=false;
  };
  renderStep=paint;
  const cameraHome=()=>{
   const aspect=Math.max(.6,viewport.clientWidth/Math.max(viewport.clientHeight,1));
   // A straight-on view keeps the text planes and complete three-stage compositions legible.
   const distance=Math.max(13.3,6.05/(Math.tan(THREE.MathUtils.degToRad(20))*aspect));
   camera.position.set(0,distance*.33,distance*.95);controls.target.set(0,.3,0);controls.update();paint(false);
  };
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
     const elapsed=Math.min(now-last,80);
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
  intersection.observe(container);
  resize();mode();paint();if(playing)schedule();
  return {
   pause(){playing=false;last=0;cancelAnimationFrame(raf);raf=0;mode();paint(false)},
   play(){if(disposed||lostContext)return;if(guided)t=(selectedStage+.00001)/3;playing=true;last=0;mode();paint(false);onStep(selectedStage,t,true);schedule()},
   step(i){playing=false;last=0;cancelAnimationFrame(raf);raf=0;t=(Math.max(0,Math.min(2,i))+.82)/3;mode();paint();onStep(selectedStage,t,false)},
   rotate(direction){if(lostContext)return;const spherical=new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));spherical.theta=THREE.MathUtils.clamp(spherical.theta+direction*.18,-.48,.48);camera.position.copy(v(0,0,0).setFromSpherical(spherical)).add(controls.target);controls.update();paint(false)},
   resetView(){cameraHome()},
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
  return {pause(){playing=false},play(){playing=false},step:unavailableStep,rotate(){},resetView(){},get playing(){return false},get guided(){return guided},destroy(){disposed=true;storySteps.removeEventListener('click',storyClick);container.innerHTML=''}};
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
