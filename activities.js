// Learner-controlled teaching simulations. These use prepared data, not live AI services.
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button = (action, label, extra = '') => '<button type="button" data-activity-action="' + escape(action) + '" ' + extra + '>' + escape(label) + '</button>';
const select = (name, label, choices) => '<label class="hands-on-field">' + escape(label) + '<select data-activity-control="' + escape(name) + '">' + choices.map(([value, text]) => '<option value="' + escape(value) + '">' + escape(text) + '</option>').join('') + '</select></label>';
const check = (name, label, checked = false) => '<label class="hands-on-check"><input type="checkbox" data-activity-control="' + escape(name) + '" ' + (checked ? 'checked' : '') + '><span>' + escape(label) + '</span></label>';
const input = (name, label, value) => '<label class="hands-on-field">' + escape(label) + '<input type="text" data-activity-control="' + escape(name) + '" value="' + escape(value) + '"></label>';
const card = (label, value, detail = '', tone = '') => '<div class="hands-on-card ' + tone + '"><span class="hands-on-card-label">' + escape(label) + '</span><strong>' + escape(value) + '</strong>' + (detail ? '<p>' + escape(detail) + '</p>' : '') + '</div>';
const flow = (...items) => '<div class="hands-on-flow">' + items.join('') + '</div>';
const code = value => '<code class="hands-on-code">' + escape(value) + '</code>';
const list = notes => '<ul class="hands-on-list">' + notes.map(item => '<li>' + escape(item) + '</li>').join('') + '</ul>';
const result = (heading, explanation) => ({heading, explanation});
const press = (root, action, value) => root.querySelector('[data-activity-action="' + action + '"]')?.setAttribute('aria-pressed', String(value));
const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many);
const disable = (root, action, value) => {const control = root.querySelector('[data-activity-action="' + action + '"]'); if (control) control.disabled = value;};
export function compareModelChecks(tested){
 const earlier=Object.keys(tested.earlier).sort(),newer=Object.keys(tested.newer).sort();
 const shared=earlier.filter(task=>Object.prototype.hasOwnProperty.call(tested.newer,task));
 const ready=earlier.length>0&&earlier.length===newer.length&&earlier.every((task,i)=>task===newer[i]);
 const counts=Object.fromEntries(['earlier','newer'].map(model=>[model,shared.filter(task=>tested[model][task]===true).length]));
 const leader=!ready?'Run the same challenges on both samples.':counts.earlier===counts.newer?'No lead on checked tasks':counts.newer>counts.earlier?'Newer sample leads checked tasks':'Earlier sample leads checked tasks';
 return {ready,shared,counts,leader};
}
const instructions = {
  javascript: {
    title:'Make a button do something',
    instruction:'Codex or Claude Code added a Save button. Press it and inspect the event handler’s visible result.',
    initial:()=>({rings:0}),
    controls:()=>button('ring','Press Save'),
    act:(s,a)=>{if(a==='ring')s.rings++;},
    view:s=>({
      stage:flow(card('Your action','Save button'),card('Instructions','When clicked → create note'),card('Visible response',s.rings ? 'Note created':'Waiting for a press',s.rings ? 'Meeting ideas · Presses: '+s.rings:'','hands-on-card-accent')),
      ...result(s.rings ? 'Your button ran its instructions.':'The button is ready.',
        s.rings ? 'The click started a JavaScript event handler. It counted your press and changed the message on the screen.':'A button needs instructions for what should happen when you press it.')
    })
  },
  nodejs:{
    title:'Keep another job moving',
    instruction:'Your AI-built notes service reads a file. Handle another request while that file is waiting.',
    initial:()=>({reading:false,done:false,other:0}),
    controls:()=>button('read','Start reading a file')+button('other','Handle another request')+button('ready','The file is ready'),
    act:(s,a)=>{if(a==='read'){s.reading=true;s.done=false;}if(a==='other')s.other++;if(a==='ready'&&s.reading){s.reading=false;s.done=true;}},
    sync:(root,s)=>disable(root,'ready',!s.reading),
    view:s=>({
      stage:flow(card('File task',s.reading?'Waiting for the notes file':s.done?'Notes file received':'Not started'),card('Other ready work',s.other+(s.other===1?' request handled':' requests handled')),card('Reply',s.done?'Send the notes file':'Wait for the file result','','hands-on-card-accent')),
      ...result(s.reading ? 'The file can wait while other work continues.':s.done?'The waiting result is ready.':'Try two jobs.',
        s.reading ? 'Node.js can handle other ready work while a file operation waits. Press Handle another request to see that separate job finish.':s.done?'Now the file task can continue and send its reply. Waiting for an operation does not have to block every other task.':'The service can handle ready requests while another operation waits for its result.')
    })
  },
  threejs:{
    title:'Set up an AI-built 3D preview',
    instruction:'The coding assistant built a 3D note-card preview. Change its viewpoint and lighting, then compare with the actual Three.js animation above.',
    initial:()=>({angle:0,light:true}),
    controls:()=>'<label class="hands-on-field">Viewpoint angle<input type="range" min="-60" max="60" step="15" value="0" data-activity-control="angle"></label>'+check('light','Light on',true),
    act:(s,a,c)=>{if(a==='change'){s.angle=Number(c.angle);s.light=c.light;}},
    view:s=>({
      stage:'<div class="hands-on-note-stage '+(s.light?'is-lit':'')+'"><div class="hands-on-note-card" data-angle="'+s.angle+'" aria-hidden="true"><span>NOTES APP</span><strong>Meeting ideas</strong><i></i><i></i><i></i></div><p>Viewpoint '+s.angle+'° · light '+(s.light?'on':'off')+'</p></div>',
      ...result('Shapes, viewpoint, and light work together.',
        'This control-driven card is a simplified CSS perspective preview. The animation above uses actual Three.js. A viewpoint changes how much of the card you see, and lighting changes its surface appearance.')
    })
  },
  react:{
    title:'Update a reusable notes screen',
    instruction:'Codex or Claude Code built reusable note cards. Add bug and feature notes and watch the total update.',
    initial:()=>({apples:0,bread:0}),
    controls:()=>button('apples','Add a bug note')+button('bread','Add a feature note'),
    act:(s,a)=>{if(a==='apples')s.apples++;if(a==='bread')s.bread++;},
    view:s=>({
      stage:flow(card('Note component','Bug notes','Notes added: '+s.apples),card('Note component','Feature notes','Notes added: '+s.bread),card('Total component',plural(s.apples+s.bread,'note','notes'),'Same layout, new information','hands-on-card-accent')),
      ...result('The screen reflects its current information.',
        'React calls reusable screen pieces components. The note count is state: information that changes while you use the app. Updating it changes what the screen shows.')
    })
  },
  nextjs:{
    title:'Open a page by its address',
    instruction:'The AI coding assistant built a notes site. Open its home page, one note, or its settings by changing the address.',
    initial:()=>({route:'/home'}),
    controls:()=>button('home','/home','aria-pressed="true"')+button('notePages','/notes/save-bug','aria-pressed="false"')+button('shopping','/settings','aria-pressed="false"'),
    act:(s,a)=>{const routes={home:'/home',notePages:'/notes/save-bug',shopping:'/settings'};if(routes[a])s.route=routes[a];},
    sync:(r,s)=>{for(const a of ['home','notePages','shopping'])press(r,a,s.route===({home:'/home',notePages:'/notes/save-bug',shopping:'/settings'}[a]));},
    view:s=>({
      stage:flow(card('Chosen address',s.route),card('Route','Find the matching page'),card('Page shown',s.route==='/home'?'Welcome':s.route==='/settings'?'App settings':'Save-button bug note',s.route==='/notes/save-bug'?'The saved note page has opened.':'','hands-on-card-accent')),
      ...result('An address selects a page.',
        'Next.js can organize these routes in a React website. You are changing the selected page here, rather than building a new screen from scratch each time.')
    })
  },
  typescript:{
    title:'Check the kind of a value',
    instruction:'The AI wrote code expecting a numeric note limit. Check 12, “twelve”, and “12” before accepting the change.',
    initial:()=>({checked:false,value:'number'}),
    controls:()=>select('value','Value in the code',[['number','12 — a number'],['word','“twelve” — text'],['quoted','“12” — text']])+button('check','Check the value'),
    act:(s,a,c)=>{if(a==='change'){s.value=c.value;s.checked=false;}if(a==='check'){s.checked=true;s.value=c.value;}},
    view:s=>({
      stage:flow(card('Expected kind','Number'),card('Chosen code value',s.value==='number'?'12':s.value==='word'?'“twelve”':'“12”'),card('Check',!s.checked?'Not checked':s.value==='number'?'Kinds match':'Wrong kind of value','','hands-on-card-accent')),
      ...result(!s.checked?'Choose a value to check.':s.value==='number'?'12 is a number.':'The quotes make this text.',
        !s.checked?'TypeScript can compare the declared kind with the kind of a value used in your code.':s.value==='number'?'The code expects a number, and this value is a number. TypeScript can accept this kind of value.':'Text and numbers are different kinds, even when text contains digits. TypeScript can flag this in code; outside data still needs checking when the app runs.')
    })
  },
  python:{
    title:'Run a small set of instructions',
    instruction:'The AI wrote a Python text-processing script. Edit these project notes, then split them into sections.',
    initial:()=>({sections:null}),
    controls:()=>'<label class="hands-on-field">Project notes<textarea rows="5" data-activity-control="text">Bug: the Save button does not respond.\n\nFeature: add search to the notes page.\n\nCheck: run the project’s tests after editing.</textarea></label>'+button('run','Run the steps'),
    act:(s,a,c)=>{if(a==='run')s.sections=c.text.trim()?c.text.trim().split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean):[];},
    view:s=>({
      stage:flow(card('Step 1','Read the text'),card('Step 2','Split at blank lines'),card('Step 3',s.sections===null?'Collect the sections':plural(s.sections.length,'section collected','sections collected'),'','hands-on-card-accent'))+(s.sections?.length?list(s.sections):''),
      ...result(s.sections===null?'The instructions are ready.':s.sections.length?'Your text was processed.':'There was no text to read.',
        'A Python program can follow instructions like these. Here, each blank line starts a new section. The rule you write determines the result.')
    })
  },
  fastapi:{
    title:'Send a request with the required details',
    instruction:'The coding helper added a Python /notes operation requiring a title. Compare a valid note request with an empty title.',
    initial:()=>({sent:false,title:'',valid:false}),
    controls:()=>input('title','Note title','Meeting ideas')+button('send','Send the note request')+button('empty','Try an empty title'),
    act:(s,a,c)=>{if(a==='send'||a==='empty'){s.sent=true;s.title=a==='empty'?'':c.title.trim();s.valid=Boolean(s.title);}},
    view:s=>({
      stage:flow(card('POST /notes',s.sent?(s.title||'No title supplied'):'Waiting to send'),card('Request validation',!s.sent?'Needs a nonblank title':s.valid?'Required detail present':'Title is missing'),card('Application work',s.valid?'Save code receives the title':'No save work started','','hands-on-card-accent')),
      ...result(!s.sent?'Try sending a note title.':s.valid?'The valid title reaches the save code.':'The request needs a title.',
        !s.sent?'FastAPI can provide an operation with rules for its expected request details.':s.valid?'The title passes this prepared validation. Separate application code must actually save the note and return its result.':'The empty title is rejected before saving. Request handling and the actual storage operation are different responsibilities.')
    })
  },
  api:{
    title:'Call the notes app through its API',
    instruction:'The coding assistant connected a notes API. Try a supported operation and an operation the API does not offer.',
    initial:()=>({sent:false,item:'notes',error:false}),
    controls:()=>select('item','API operation',[['notes','Find project notes'],['create','Create a project note']])+button('order','Send the API request')+button('unavailable','Try an unsupported operation'),
    act:(s,a,c)=>{if(a==='order'||a==='unavailable'){s.sent=true;s.item=a==='unavailable'?'delete-everything':c.item;s.error=a==='unavailable';}},
    view:s=>({
      stage:flow(card('API contract','Find or create notes'),card('Request',s.sent?'Request '+s.item:'No request yet'),card('Reply',!s.sent?'Waiting':s.error?'Operation not offered':s.item==='notes'?'Two project notes returned':'Create a project note','','hands-on-card-accent'))+(s.sent?code('request: { item: "'+s.item+'" } → '+(s.error?'error: unsupported operation':'reply: request accepted')):''),
      ...result(!s.sent?'The API contract describes what you can request.':s.error?'The service returned an error.':'The service understood the request.',
        'An API provides agreed operations and message formats. The request names an operation, and the service replies with a result or an error that the app should explain.')
    })
  },
  sdk:{
    title:'Use an SDK helper in AI-written code',
    instruction:'A developer script uses a supported coding-agent SDK. Send a prepared Notes task, then compare what happens when the configured agent is unavailable.',
    initial:()=>({called:false,available:true}),
    controls:()=>check('service','Configured coding agent available',true)+button('call','Run the coding-task helper'),
    act:(s,a,c)=>{if(a==='call'){s.called=true;s.available=c.service;}},
    view:s=>({
      stage:flow(card('Task','Add a Notes page and test it'),card('SDK helper','Starts a supported coding task'),card('Prepared task result',!s.called?'Ready to try':s.available?'Changed files and test result returned':'Coding agent is unavailable','','hands-on-card-accent')),
      ...result(!s.called?'A toolkit makes a supported platform easier to call.':s.available?'The helper returned a prepared task result.':'The task could not reach its configured agent.',
        'A coding-agent SDK supplies reusable helper code. The actual platform still needs its setup, runtime, and allowed access. This simulation does not invoke Codex, Claude Code, or any real service.')
    })
  },
  pytorch:{
    title:'Train a tiny issue classifier',
    instruction:'The AI coding assistant could write a PyTorch training script. Here, correct the sample issue classifier, then test a new bug report.',
    initial:()=>({bugScore:35,tries:0,tested:false}),
    controls:()=>button('feedback','Practice: correct label is bug')+button('test','Try a new bug report'),
    act:(s,a)=>{if(a==='feedback'){s.bugScore=Math.min(95,s.bugScore+15);s.tries++;s.tested=false;}if(a==='test')s.tested=true;},
    view:s=>({
      stage:flow(card('Known example','Bug report','Correct label: bug'),card('Sample model',s.bugScore<=50?'Guess: feature':'Guess: bug','Practice examples: '+s.tries),card('New test report',!s.tested?'Not tested yet':s.bugScore<=50?'Guessed feature — incorrect':'Guessed bug — correct','','hands-on-card-accent'))+'<div class="hands-on-meter"><span>Illustrative bug score: '+s.bugScore+'/100</span><meter min="0" max="100" value="'+s.bugScore+'">'+s.bugScore+'</meter></div>',
      ...result(s.tries?'Feedback changed the sample settings.':'A mistake gives useful feedback.',
        'This is a tiny simulation using made-up scores. PyTorch supports real calculations that measure mistakes and adjust learned numbers. Real training needs many examples, plus new test examples to check improvement.')
    })
  },
  ollama:{
    title:'Set up software on the same computer',
    instruction:'The coding assistant can help you set up an app that calls Ollama. Install its supported sample model, then ask about a code change.',
    initial:()=>({installed:false,asked:false}),
    controls:()=>button('install','Install the sample model')+button('ask','Ask on this laptop'),
    act:(s,a)=>{if(a==='install'){s.installed=true;s.asked=false;}if(a==='ask')s.asked=true;},
    view:s=>({
      stage:flow(card('Laptop','Your computer'),card('Model software',s.installed?'Downloaded and ready':'Not installed'),card('Chat',!s.asked?'No question sent':s.installed?'Prepared example reply':'Model needs installing','','hands-on-card-accent')),
      ...result(!s.asked?(s.installed?'The sample model is ready.':'A model must be set up first.'):s.installed?'The laptop can use its installed model.':'There is no installed model to answer.',
        'Ollama runs supported model software on the computer where it is installed. This activity uses a prepared sample reply. A real model also needs suitable computer memory and speed. This separate local-model setup does not mean Codex or Claude Code runs offline through Ollama.')
    })
  },
  llm:{
    title:'Build a code explanation a piece at a time',
    instruction:'The assistant is drafting an explanation of a Save button. Choose successive text pieces and inspect the explanation built so far.',
    initial:()=>({parts:[]}),
    controls:()=>button('warm','Choose a plain explanation')+button('calm','Choose a more detailed explanation'),
    act:(s,a)=>{if((a==='warm'||a==='calm')&&s.parts.length<3){const phrases=a==='warm'?['runs when you click Save','and validates your note','before sending a save request.']:['handles the click event','and checks the note text','before calling the notes API.'];s.parts.push(phrases[s.parts.length]);}},
    sync:(r,s)=>{disable(r,'warm',s.parts.length>=3);disable(r,'calm',s.parts.length>=3);},
    view:s=>({
      stage:'<div class="hands-on-message"><span>Message so far</span><p>The event handler '+(s.parts.length?escape(s.parts.join(' ')):'<span class="hands-on-placeholder">…</span>')+'</p></div>',
      ...result(s.parts.length===3?'The draft is complete.':s.parts.length?'The next phrase follows the existing message.':'Start with a suggestion.',
        'These are prepared phrase choices. An LLM uses learned text patterns to generate successive text pieces based on what came before. You can still review and change the finished draft.')
    })
  },
  tokens:{
    title:'See text become smaller pieces',
    instruction:'Split the sentence into example tiles, then show their numbered labels.',
    initial:()=>({mode:'text'}),
    controls:()=>button('text','Whole sentence','aria-pressed="true"')+button('split','Split into tiles','aria-pressed="false"')+button('labels','Show numbered labels','aria-pressed="false"'),
    act:(s,a)=>{if(['text','split','labels'].includes(a))s.mode=a;},
    sync:(r,s)=>{for(const a of ['text','split','labels'])press(r,a,s.mode===a);},
    view:s=>({
      stage:s.mode==='text'?'<p class="hands-on-sentence">Add a Save button.</p>':'<div class="hands-on-token-row">'+['Add','a','Save','button','.'].map((part,i)=>'<div class="hands-on-token"><strong>'+part+'</strong>'+(s.mode==='labels'?'<small>Example ID '+(i+1)+'</small>':'')+'</div>').join('')+'</div>',
      ...result(s.mode==='text'?'You see four ordinary words.':s.mode==='split'?'This example uses five pieces.':'Each example piece has a numbered label.',
        'The split and IDs are illustrative. A real tokenizer chooses its own pieces and numbers. A token can be a word, part of a word, or punctuation, so token counts and word counts differ.')
    })
  },
  context:{
    title:'Make room for the reply',
    instruction:'Give the AI the relevant Save-button file. Add unrelated project files and see how much room remains for its reply.',
    initial:()=>({pages:[]}),
    controls:()=>button('useful','Add the relevant button file')+button('extra','Add an unrelated style file')+button('remove','Remove the last page'),
    act:(s,a)=>{if((a==='useful'||a==='extra')&&s.pages.length<4)s.pages.push(a==='useful'?'Save-button code':'Unrelated theme code');if(a==='remove')s.pages.pop();},
    sync:(r,s)=>{disable(r,'remove',!s.pages.length);disable(r,'useful',s.pages.length>=4);disable(r,'extra',s.pages.length>=4);},
    view:s=>{
      const used=3+s.pages.length*2, remaining=12-used, fits=remaining>=4;
      return {
        stage:'<div class="hands-on-budget"><div>'+card('Question','3 blocks')+card('Selected pages',(s.pages.length*2)+' blocks')+card('Room left',remaining+' blocks',fits?'Reply needs 4 blocks':'Not enough for a 4-block reply',fits?'hands-on-card-accent':'hands-on-card-warning')+'</div><div class="hands-on-budget-track" aria-hidden="true">'+Array.from({length:12},(_,i)=>'<span class="'+(i<3?'question':i<used?'page':i<used+4?'reply':'free')+'"></span>').join('')+'</div></div>'+(s.pages.length?list(s.pages):''),
        ...result(fits?'The reply still fits.':'Extra pages crowded out the reply.',
          'The blocks stand for amounts of text, not actual token counts. Questions, source text, and replies share a limited context budget. Useful pages help; unrelated pages still take space.')
      };
    }
  },
  inference:{
    title:'Use a model on a new coding prompt',
    instruction:'Ask a prepared model to explain a code snippet or suggest a test. Inference uses the learned settings it already has.',
    initial:()=>({picture:'apple',used:false,count:0}),
    controls:()=>select('picture','Coding prompt',[['apple','Explain a click handler'],['flower','Suggest a Save-button test']])+button('use','Use the prepared model'),
    act:(s,a,c)=>{if(a==='use'){s.picture=c.picture;s.used=true;s.count++;}},
    view:s=>({
      stage:flow(card('New input',s.picture==='apple'?'Explain a click handler':'Suggest a Save-button test'),card('Prepared model','Same learned settings','Uses: '+s.count),card('Result',s.used?s.picture==='apple'?'The handler saves a note':'Check that Save creates a note':'Not run yet','','hands-on-card-accent')),
      ...result(s.used?'The existing model produced a new result.':'The model is ready to use.',
        'This prepared example demonstrates inference. Giving the model a new coding prompt and using its existing learned settings is different from training it again.')
    })
  },
  rag:{
    title:'Ground a coding answer in project notes',
    instruction:'Ask where Save stores notes. Compare a reply without project evidence with one that first reads docs/storage.md.',
    initial:()=>({lookup:null}),
    controls:()=>button('alone','Question alone','aria-pressed="false"')+button('lookup','Read docs/storage.md first','aria-pressed="false"'),
    act:(s,a)=>{if(a==='alone')s.lookup=false;if(a==='lookup')s.lookup=true;},
    sync:(r,s)=>{press(r,'alone',s.lookup===false);press(r,'lookup',s.lookup===true);},
    view:s=>({
      stage:flow(card('Question','Where does Save store notes?'),card('Information supplied',s.lookup?'docs/storage.md':s.lookup===false?'No project storage evidence':'Choose a comparison'),card('Prepared reply',s.lookup?'Save uses browser storage. Source: docs/storage.md':s.lookup===false?'I do not have this project’s storage evidence.':'Waiting','','hands-on-card-accent'))+(s.lookup?'<blockquote class="hands-on-source"><strong>docs/storage.md</strong><p>“Saved in browser storage.”</p><small>Prepared source for this teaching example.</small></blockquote>':''),
      ...result(s.lookup?'The answer can point to its source.':s.lookup===false?'The project’s storage information is missing.':'Try both versions.',
        'RAG finds relevant source text and supplies it with the question. The prepared reply above uses that text; the lookup does not retrain the model, and the source still matters.')
    })
  },
  embeddings:{
    title:'Compare related ideas',
    instruction:'Choose a search phrase. Compare how close it is to each sample subject.',
    initial:()=>({query:'dinner'}),
    controls:()=>select('query','Search phrase',[['dinner','Saving a note fails'],['garden','Change the app theme'],['travel','Deploy the notes app']]),
    act:(s,a,c)=>{if(a==='change')s.query=c.query;},
    view:s=>{
      const vectors={dinner:[0.9,0.1,0.1],garden:[0.1,0.9,0.1],travel:[0.1,0.1,0.9]}, q=vectors[s.query];
      const subjects=[['Save-button bug',[0.88,0.12,0.1]],['Interface colors',[0.1,0.9,0.1]],['Publishing the website',[0.1,0.1,0.9]]];
      const similarity=v=>Math.round(100*q.reduce((n,x,i)=>n+x*v[i],0)/(Math.hypot(...q)*Math.hypot(...v)));
      return {
        stage:'<div class="hands-on-similarity">'+subjects.map(([label,v])=>'<div><strong>'+escape(label)+'</strong><span>'+similarity(v)+'/100</span><meter min="0" max="100" value="'+similarity(v)+'">'+similarity(v)+'</meter></div>').join('')+'</div>'+code('Illustrative query numbers: ['+q.join(', ')+']'),
        ...result('Related meaning can match without identical words.',
          'These are made-up number lists and illustrative similarity scores. Real embeddings represent content as numbers, so software can compare meanings rather than only exact wording.')
      };
    }
  },
  'vector-db':{
    title:'Search a collection and narrow the results',
    instruction:'Your AI-built assistant searches project notes. Search for the Save-button bug, then limit results to the current release.',
    initial:()=>({searched:false,vegetarian:false}),
    controls:()=>check('vegetarian','Current-release notes only')+button('search','Search project notes'),
    act:(s,a,c)=>{if(a==='search'){s.searched=true;s.vegetarian=c.vegetarian;}},
    view:s=>({
      stage:flow(card('Query','Save-button bug'),card('Filter',s.vegetarian?'Current release only':'All project releases'),card('Matches',!s.searched?'Not searched':s.vegetarian?'1 matching note':'2 matching notes','','hands-on-card-accent'))+(s.searched?'<div class="hands-on-results">'+card('Project-note match','Current Save-button issue','Current release · Open issue')+(!s.vegetarian?card('Project-note match','Old Save-button issue','Old release · Archived issue'):'')+'</div>':''),
      ...result(s.searched?(s.vegetarian?'The filter narrowed the collection.':'Both related project notes were returned.'):'Choose which records can match.',
        'A vector database finds similar stored number lists and returns their notes with useful details. A category filter narrows the eligible records; it does not write the final answer.')
    })
  },
  mcp:{
    title:'Connect a tool and control its access',
    instruction:'Configure a compatible page-inspection tool, allow read-only access, then try its MCP call. A connection alone is not permission.',
    initial:()=>({connected:false,called:false,allowed:false,tool:'notePages'}),
    controls:()=>button('connect','Configure the compatible tool')+check('allow','Allow read-only access')+select('tool','Available tool',[['notePages','Inspect Notes preview'],['calendar','Read test summary']])+button('call','Call the selected tool'),
    act:(s,a,c)=>{if(a==='connect'){s.connected=true;s.called=false;}if(a==='call'){s.called=true;s.allowed=c.allow;s.tool=c.tool;}},
    view:s=>({
      stage:flow(card('Configured MCP tool',s.connected?'Compatible tool connected':'Not configured'),card('Allowed access',s.called?(s.allowed?'Read-only access allowed':'Access not allowed'):'Choose permission'),card('Tool observation',!s.called?'No call made':!s.connected?'Configure the tool first':!s.allowed?'Permission denied':s.tool==='notePages'?'Save button missing in Notes preview':'Example: 4 tests passed','','hands-on-card-accent')),
      ...result(s.called&&s.connected&&s.allowed?'The allowed tool returned a result.':s.called?'A tool call needs both connection and permission.':'The same connection rules can serve different tools.',
        'MCP supplies shared message rules for compatible AI apps and tools. The surrounding app still decides which tools can be used and which data they may read.')
    })
  },
  agents:{
    title:'Choose steps toward an AI coding fix',
    instruction:'Inspect the Save-button file, run the available test, then report what you verified. Tool actions are limited to three.',
    initial:()=>({steps:0,found:false,checked:false,finished:false,last:'Choose a first step.'}),
    controls:()=>button('search','Inspect the relevant file')+button('ingredients','Run the test')+button('finish','Finish the answer'),
    act:(s,a)=>{
      if(s.finished)return;
      if(a==='finish'){s.finished=true;s.last=s.checked?'Save handler found; available test passed.':s.found?'Relevant file found; tests were not run.':'No relevant file was inspected for the fix.';return;}
      if(s.steps>=3)return;
      if(a==='search'){s.steps++;s.found=true;s.last='Found the Save-button handler in app.js.';}
      if(a==='ingredients'){s.steps++;if(s.found){s.checked=true;s.last='Test checked: saving a note passes.';}else{s.last='No code inspected yet. Inspect the file first.';}}
    },
    sync:(r,s)=>{disable(r,'search',s.finished||s.steps>=3);disable(r,'ingredients',s.finished||s.steps>=3);disable(r,'finish',s.finished);},
    view:s=>({
      stage:flow(card('Goal','Inspect and check a Save-button fix'),card('Tool actions',s.steps+' of 3 used',s.found?'Relevant file found':'Relevant file not found'),card('Current result',s.last,s.finished?'Finished':s.steps>=3?'Limit reached: finish with what is known':'Choose the next step','hands-on-card-accent')),
      ...result(s.finished?'The agent must finish honestly.':s.steps>=3?'The tool limit stops repeated actions.':'Each result informs the next step.',
        'You are choosing steps for this sample agent. A real agent uses a model to choose among allowed actions, reads their results, and finishes or stops within the app’s limits.')
    })
  },
  finetuning:{
    title:'Practice a reply style, then test a new case',
    instruction:'Choose a style and train the sample model on examples. Then test a question it did not practice.',
    initial:()=>({style:'original',trained:false,tested:false}),
    controls:()=>select('style','Desired reply style',[['short','Short and clear'],['friendly','Warm and friendly']])+button('train','Train on the examples')+button('test','Test a new question'),
    act:(s,a,c)=>{if(a==='train'){s.style=c.style;s.trained=true;s.tested=false;}if(a==='test')s.tested=true;},
    view:s=>({
      stage:flow(card('Practice example','How does this click handler work?','Sample reply: It runs after a click.'),card('Learned style',s.trained?s.style==='short'?'Short and clear':'Warm and friendly':'Original style'),card('New test question','How does this search handler work?',s.tested?(s.style==='short'?'It filters the notes.':s.style==='friendly'?'Happy to explain: it filters matching notes.':'The function updates the displayed notes by comparing their text with your search input.'):'Not tested yet','hands-on-card-accent')),
      ...result(s.tested?'Compare the reply on a new case.':s.trained?'The sample response style changed.':'Extra practice can adapt behavior.',
        'These are prepared examples from a separate AI explanation model. Fine-tuning changes learned settings through additional training. Testing a new question checks more than memorizing a practice answer.')
    })
  },
  git:{
    title:'Record a code change on a separate branch',
    instruction:'The AI proposed a Save-handler change. Choose an experiment branch, record the intended code, and compare it before combining.',
    initial:()=>({branch:'main',main:'original',experiment:null,commits:1,ahead:false}),
    controls:()=>select('branch','Working branch',[['main','Main'],['experiment','Experiment']])+select('change','Handler change',[['original','Original handler'],['save','Add the Save handler'],['validate','Check the title before saving']])+button('save','Save a commit')+button('merge','Merge experiment into main'),
    act:(s,a,c)=>{
      if(a==='change'&&c.branch!==s.branch){s.branch=c.branch;if(s.branch==='experiment'&&s.experiment===null)s.experiment=s.main;}
      if(a==='save'){s.branch=c.branch;if(s.branch==='experiment'){s.experiment=c.change;s.ahead=true;}else s.main=c.change;s.commits++;}
      if(a==='merge'&&s.ahead){s.main=s.experiment;s.commits++;s.ahead=false;}
    },
    sync:(r,s)=>disable(r,'merge',!s.ahead),
    view:s=>({
      stage:flow(card('Main version',({original:'Original handler',save:'Save handler added',validate:'Title check added'}[s.main]),'Recorded main code'),card('Experiment',s.experiment===null?'No branch yet':({original:'Original handler',save:'Save handler added',validate:'Title check added'}[s.experiment]),'Separate line of work'),card('Recorded history',plural(s.commits,'commit','commits'),'Current branch: '+s.branch,'hands-on-card-accent'))+code('Main: '+({original:'// Save has no handler yet',save:'onSave(() => addNote(title))',validate:'onSave(() => validateAndSave(title))'}[s.main])+'\nExperiment: '+(s.experiment===null?'not created':({original:'// Save has no handler yet',save:'onSave(() => addNote(title))',validate:'onSave(() => validateAndSave(title))'}[s.experiment]))),
      ...result('An experiment can stay separate until you combine it.',
        'A commit records chosen project changes. A branch gives the code experiment a separate line of work, and a merge combines it. This prepared example records code choices locally; it does not upload or publish a real project.')
    })
  },
  github:{
    title:'Upload a proposal and review it',
    instruction:'The AI proposed a Save-button change. Upload its branch, review the change, and merge the accepted proposal.',
    initial:()=>({proposal:null,approved:false,main:'original',merged:false}),
    controls:()=>select('change','Proposed code change',[['save','Add the Save handler'],['validate','Check the title before saving']])+button('push','Push the proposal')+button('approve','Review and approve')+button('merge','Merge the accepted change'),
    act:(s,a,c)=>{if(a==='push'){s.proposal=c.change;s.approved=false;s.merged=false;}if(a==='approve'&&s.proposal)s.approved=true;if(a==='merge'&&s.approved){s.main=s.proposal;s.merged=true;}},
    sync:(r,s)=>{disable(r,'approve',!s.proposal||s.approved);disable(r,'merge',!s.approved||s.merged);},
    view:s=>({
      stage:flow(card('Online proposal',s.proposal?({save:'Save-handler patch',validate:'Title-check patch'}[s.proposal]):'Nothing uploaded'),card('Review',s.approved?'Approved after review':'Not approved'),card('Online main',({original:'Original handler',save:'Save handler added',validate:'Title check added'}[s.main]),s.main!=='original'?'Accepted change combined':'Original version','hands-on-card-accent'))+(s.proposal?code('Prepared diff:\n+ '+(s.proposal==='save'?'onSave(() => addNote(title))':'onSave(() => validateAndSave(title))')+'\nReview the intended change before combining it.'):'') ,
      ...result(s.merged?'The reviewed change is now in the project.':s.proposal?'Uploading and approving are separate steps.':'Start with a proposed change.',
        'GitHub can store uploaded Git versions and support pull-request reviews. Merging updates the project; a connected hosting workflow can then publish a website separately.')
    })
  },
  npm:{
    title:'Install the tools before building',
    instruction:'The sample 3D website needs Three.js and a build tool. Install the listed packages, then run the build.',
    initial:()=>({installed:[],built:false,attempted:false}),
    controls:()=>check('three','Include Three.js',true)+check('build','Include the build tool',true)+button('install','Install listed packages')+button('build','Run the build'),
    act:(s,a,c)=>{if(a==='install'){s.installed=[c.three?'Three.js':null,c.build?'Build tool':null].filter(Boolean);s.built=false;s.attempted=false;}if(a==='build'){s.attempted=true;s.built=s.installed.includes('Three.js')&&s.installed.includes('Build tool');}},
    view:s=>({
      stage:flow(card('Project needs','Three.js + build tool'),card('Installed tools',s.installed.length?s.installed.join(', '):'None installed'),card('Build result',!s.attempted?'Not run':s.built?'Website files prepared':'Required tool missing','','hands-on-card-accent'))+(s.built?list(['index.html','app.js','style.css']):''),
      ...result(s.attempted?(s.built?'The build prepared the website files.':'Install the missing required package.'):s.installed.length?'The chosen tools are installed.':'The package list is a checklist.',
        'npm installs the packages a project lists and runs its defined build command. A build uses the installed tools to prepare files; publishing those files is a separate hosting step.')
    })
  },
  vercel:{
    title:'Prepare a site, publish it, and visit',
    instruction:'Prepare the sample website files and publish the sample version. Then compare its phone and computer views.',
    initial:()=>({built:false,published:false,device:null}),
    controls:()=>button('build','Prepare website files')+button('publish','Publish the sample version')+button('phone','Open the phone preview')+button('computer','Open the computer preview'),
    act:(s,a)=>{if(a==='build')s.built=true;if(a==='publish'&&s.built)s.published=true;if((a==='phone'||a==='computer')&&s.published)s.device=a;},
    sync:(r,s)=>{disable(r,'publish',!s.built);disable(r,'phone',!s.published);disable(r,'computer',!s.published);},
    view:s=>({
      stage:flow(card('Source files','Website project'),card('Prepared version',s.built?'Files prepared':'Not built yet'),card('Hosting',s.published?'Sample version published':'Not published','','hands-on-card-accent'))+(s.device?'<div class="hands-on-device '+s.device+'"><strong>AI-built notes website</strong><span>Opened in the '+s.device+' preview</span><p>Notes · Search · Settings</p></div>':''),
      ...result(s.device?'A published version can be opened on different devices.':s.published?'The sample version has an online home.':s.built?'Prepared files are ready to publish.':'Preparing files comes before publishing.',
        'This is a hosting simulation. Vercel can prepare and host an authorized project at a real web address. A successful local build alone does not prove that its public address works.')
    })
  }
};

Object.assign(instructions,{
 frontend:{
  title:'Choose what an AI-built screen shows',
  instruction:'The coding assistant built note filters. Select Bug notes or Feature notes and check the visible screen.',
  initial:()=>({selected:'notes',order:null}),
  controls:()=>select('item','Visible note filter',[['notes','Bug notes'],['toast','Feature notes']])+button('choose','Choose this item'),
  act:(s,a,c)=>{if(a==='choose'){s.selected=c.item;s.order=c.item;}},
  view:s=>({
   stage:'<div class="hands-on-notes-menu"><span class="hands-on-notes-sign">NOTES APP</span><div><strong>Bug notes</strong><strong>Feature notes</strong></div><p>Your visible filter: <b>'+escape(s.order===null?'Nothing selected':s.order==='notes'?'Bug notes selected':'Feature notes selected')+'</b></p></div>',
   ...result(s.order?'Your screen shows your choice.':'You are looking at the frontend.',
    'The frontend is the part you see and interact with: filters, buttons, and note display. Choosing a filter updates this visible screen; server work happens elsewhere.')
  })
 },
 backend:{
  title:'Process a notes request behind the screen',
  instruction:'The AI-built backend saves a note. Compare a valid request with one that lacks the required note text.',
  initial:()=>({sent:false,prepared:false,available:true}),
  controls:()=>check('ingredients','Request includes note text',true)+button('prepare','Send the save-note request'),
  act:(s,a,c)=>{if(a==='prepare'){s.sent=true;s.available=c.ingredients;s.prepared=c.ingredients;}},
  view:s=>({
   stage:flow(card('Incoming request','Save note'),card('Backend work',!s.sent?'Not started':s.available?'Text checked; note saved':'Note text missing'),card('Returned result',!s.sent?'Waiting':s.prepared?'Note saved':'Cannot save an empty note','','hands-on-card-accent')),
   ...result(!s.sent?'The frontend sends a request.':s.prepared?'The backend validated and saved the note.':'The backend returned a problem.',
    'Backend code handles work behind the visible app: checks, preparation, and access to saved information. It returns a result or an error for the frontend to show.')
  })
 },
 server:{
  title:'Ask another computer for a page',
  instruction:'The AI-built app requests its notes page. Stop the server and compare the browser’s result.',
  initial:()=>({asked:false,online:true}),
  controls:()=>check('online','Server running',true)+button('request','Request the notes page'),
  act:(s,a,c)=>{if(a==='request'){s.asked=true;s.online=c.online;}},
  view:s=>({
   stage:flow(card('Browser request',s.asked?'Send: notes page':'Not sent'),card('Server software',s.online?'Receives requests':'Stopped'),card('Browser result',!s.asked?'Waiting':s.online?'NOTES PAGE: Bug / Feature':'No page received','','hands-on-card-accent')),
   ...result(!s.asked?'The browser needs a reply.':s.online?'The server sent the requested page.':'The server is unavailable.',
    'A server is software that receives requests and sends replies, often on another computer. The server role means receiving requests and sending replies. It can serve files or run backend code; it is not necessarily the database.')
  })
 },
 database:{
  title:'Save a note and find it by its id',
  instruction:'The AI wrote note-storage code. Save note-7, clear the displayed result, and retrieve the same record. Editing the form alone does not change saved data.',
  initial:()=>({records:Object.create(null),action:null,id:'',saved:null,error:null}),
  controls:()=>input('id','Note id','note-7')+input('title','Note title','Meeting ideas')+button('save','Save this note')+button('clear','Clear the displayed result')+button('fetch','Find the saved note'),
  act:(s,a,c)=>{
   if(a==='clear'){s.action='clear';s.saved=null;s.error=null;}
   if(a==='save'||a==='fetch'){s.action=a;s.id=c.id.trim();s.error=null;s.saved=null;
    const key=s.id.toLowerCase();
    if(a==='save'){
     const title=c.title.trim();
     if(!key||!title)s.error='Use a note id and a nonblank title.';
     else{s.records[key]={id:s.id,title};s.saved=s.records[key];}
    }else if(!key)s.error='Type a note id to find.';
    else{s.saved=s.records[key]||null;}
   }
  },
  view:s=>({
   stage:'<div class="hands-on-settings-store"><span>Saved note records · '+plural(Object.keys(s.records).length,'record','records')+'</span>'+list(Object.values(s.records).map(r=>r.id+' — '+r.title))+'</div>'+flow(card('Query id',s.id||(s.action==='save'||s.action==='fetch'?'No id typed':'note-7')),card('Operation',s.action==='save'?'Save record':s.action==='fetch'?'Find by id':s.action==='clear'?'Display cleared':'Choose save or find'),card('Result',s.error||(!s.action?'No operation yet':s.action==='clear'?'No record currently displayed':s.saved?(s.action==='save'?'Saved: ':'Retrieved: ')+s.saved.title:'No saved note with that id'),'','hands-on-card-accent')),
   ...result(s.error?'The record needs valid details.':s.action==='save'&&s.saved?'The database stored the note.':s.action==='fetch'&&s.saved?'You read the same saved record.':s.action==='fetch'?'Nothing matched that id.':s.action==='clear'?'The display cleared; the stored record remains.':'Try finding before saving.',
    'A database keeps organized records that programs can find and update. This simulation finds an exact id. Clearing the display or editing the form does not overwrite a stored record; Save performs that operation.')
  })
 },
 cloud:{
  title:'Open a shared note on another device',
  instruction:'Save Meeting ideas on remote storage, then open the same authorized note from the phone.',
  initial:()=>({saved:false,opened:false,error:null}),
  controls:()=>check('network','Network connection available',true)+button('upload','Save from the laptop')+button('open','Open on the phone'),
  act:(s,a,c)=>{if(a==='upload'||a==='open'){s.error=null;if(!c.network){s.error='No network connection';s.opened=false;}
   else if(a==='upload'){s.saved=true;}
   else if(!s.saved)s.error='Save the note remotely first';
   else s.opened=true;
  }},
  view:s=>({
   stage:'<div class="hands-on-cloud-project"><div class="hands-on-project-device"><strong>Laptop</strong><code class="hands-on-code">note-7: Meeting ideas</code></div><div class="hands-on-remote-machines"><strong>Remote computers</strong><span></span><span></span><span></span><p>'+escape(s.saved?'Shared note saved':'No remote note saved yet')+'</p></div><div class="hands-on-project-device"><strong>Phone</strong>'+(s.opened?'<code class="hands-on-code">note-7: Meeting ideas</code>':'<p>Note not opened</p>')+'</div></div>',
   ...result(s.error|| (s.opened?'Both devices can use the same remote note.':s.saved?'The remote computers hold the saved note.':'The note starts on the laptop.'),
    'Cloud services use real computers reached through a network. The second authorized device requests the same stored note. A new remote request needs a connection; a previously downloaded local copy is a separate case.')
  })
 },
 'frontier-model':{
  title:'Test a moving capability boundary',
  instruction:'Run the same prepared challenges on both sample models before comparing their results. Then try a new, unverified case.',
  initial:()=>({model:'earlier',task:'plan',tested:{earlier:{},newer:{}},unverified:false}),
  controls:()=>select('model','Sample model',[['earlier','Earlier sample'],['newer','Newer sample']])+select('task','Challenge',[['plan','PLAN: plan a code change'],['explain','EXPLAIN: explain unfamiliar code'],['check','CHECK: spot a coding mistake']])+button('test','Run and check this task')+button('newcase','Try an unverified case'),
  act:(s,a,c)=>{if(a==='test'){s.model=c.model;s.task=c.task;s.unverified=false;s.tested[c.model][c.task]=c.model==='newer'||c.task!=='check';}if(a==='newcase')s.unverified=true;},
  view:s=>{
   const {ready,counts,leader}=compareModelChecks(s.tested);
   return {
    stage:'<div class="hands-on-challenge-grid">'+['plan','explain','check'].map(task=>card(task.toUpperCase(),'Earlier: '+(s.tested.earlier[task]===undefined?'not checked':s.tested.earlier[task]?'passed':'missed'),'Newer: '+(s.tested.newer[task]===undefined?'not checked':s.tested.newer[task]?'passed':'missed'))).join('')+'</div>'+card('Comparison of checked tasks',leader,ready?'Comparable passes: earlier '+counts.earlier+' / newer '+counts.newer:'Comparison is not ready: use the same task set.','hands-on-card-accent'),
    ...result(s.unverified?'The new case is not verified.':leader,
     'Frontier describes a leading capability boundary at a given time and on particular tasks. These invented samples show how tested capabilities can improve. They do not rank real brands, prove perfection, or guarantee success on a new question.')
   };
  }
 },
 multimodal:{
  title:'Combine supported kinds of input',
    instruction:'Ask the assistant why Save is missing. Add the Notes screenshot and check whether the selected model supports images.',
    initial:()=>({sent:false,photo:false,compatible:true}),
  controls:()=>check('photo','Include the notes-app screenshot')+select('model','Model supports',[['mixed','Text and images'],['text','Text only']])+button('inspect','Use these inputs'),
    act:(s,a,c)=>{if(a==='inspect'){s.sent=true;s.photo=c.photo;s.compatible=c.model==='mixed';}},
  view:s=>{
   const incompatible=s.sent&&!s.compatible&&s.photo,answer=!s.sent?'Not sent':incompatible?'Unsupported input format':s.photo?'Save appears missing — check the code':'Need a screenshot or description';
   return {
    stage:flow(card('Text','Why is Save missing?'),card('Image input',s.photo?'Notes-app screenshot':'No screenshot'),card('Example reply',answer,'','hands-on-card-accent'))+(s.photo?'<div class="hands-on-device"><strong>NOTES APP</strong><span>Input and note list · Save button absent</span></div>':''),
    ...result(incompatible?'This model cannot use the selected formats.':s.sent?'The supplied information changes the reply.':'Choose the information to provide.',
     'Multimodal models can use more than one kind of information, such as text and pictures. Supported formats depend on the model. Interpreting this screen here is a prepared example; real replies still need checking.')
   };
  }
 },
 'open-weights':{
  title:'Use published model numbers under a license',
  instruction:'Get the sample model files, read their license, and check whether your planned use is allowed.',
  initial:()=>({downloaded:false,read:false,ran:false,error:null}),
  controls:()=>select('purpose','Your planned use',[['personal','Personal learning'],['commercial','Commercial product']])+check('computer','Suitable computer and model software available',true)+button('download','Get the published files')+button('license','Read the sample license')+button('run','Try running the sample'),
  act:(s,a,c)=>{if(a==='change')return;s.error=null;if(a==='download')s.downloaded=true;if(a==='license')s.read=true;if(a==='run'){
   s.ran=false;
   if(!s.downloaded)s.error='Get the model files first';
   else if(!s.read)s.error='Read the license first';
   else if(c.purpose==='commercial')s.error='Sample license does not allow commercial use';
   else if(!c.computer)s.error='A suitable computer and model software are needed';
   else s.ran=true;
  }},
  view:s=>({
   stage:flow(card('Model files',s.downloaded?'Learned numbers downloaded':'Not downloaded','Example numbers: 0.8, 0.2, −0.1'),card('Sample license',s.read?'Personal learning allowed; commercial use not allowed':'Not read'),card('Your computer',s.ran?'Prepared model reply: The handler saves a note':s.error||'Not running','','hands-on-card-accent')),
   ...result(s.error|| (s.ran?'The permitted sample use can run locally.':s.read?'The license has conditions.':'Published weights are learned model numbers.'),
    'Open weights means the trained number files are available. It does not automatically supply training data or source code, grant every use, or make a model easy to run. Real licenses and computing requirements vary; this license is an invented example.')
  })
 },
 parameters:{
  title:'Separate using numbers from changing them',
  instruction:'Use a separate Bug-or-Feature note classifier on Fix Save. Then try a labeled training example and compare its learned numbers.',
  initial:()=>({numbers:[0.4,0.7,-0.2],predictions:0,trains:0,last:null}),
  controls:()=>button('predict','Classify Fix Save')+button('train','Train on a labeled issue example'),
  act:(s,a)=>{if(a==='predict'){s.predictions++;s.last='prediction';}if(a==='train'){s.trains++;s.numbers=s.numbers.map((n,i)=>Number((n+[.1,-.05,.02][i]).toFixed(2)));s.last='training';}},
  view:s=>({
   stage:'<div class="hands-on-parameter-row">'+s.numbers.map((n,i)=>card('Illustrative parameter '+(i+1),n.toFixed(2))).join('')+'</div>'+flow(card('New note text','Fix Save'),card('Use of separate model',s.predictions+' predictions made'),card('Learning',s.trains+' training updates','','hands-on-card-accent')),
   ...result(s.last==='prediction'?'Prepared prediction: Bug. The numbers stayed the same.':s.last==='training'?'Training changed the learned numbers.':'A model starts with learned numbers.',
    'Parameters are numbers learned during training. Ordinary inference uses them without changing them; training updates them. These three values illustrate a separate model, not the coding helper’s own training or a real classifier.')
  })
 },
 hallucinations:{
  title:'Check a completion claim against its evidence',
  instruction:'The coding helper claims All tests passed. Compare that claim with the actual prepared Save-test output.',
  initial:()=>({answer:'five',checked:false}),
  controls:()=>select('answer','Prepared completion report',[['five','Confident claim: All tests passed'],['twenty','Evidence-based report: Save test failed']])+button('verify','Inspect the actual test output'),
  act:(s,a,c)=>{if(a==='change'){s.answer=c.answer;s.checked=false;}if(a==='verify'){s.answer=c.answer;s.checked=true;}},
  view:s=>({
   stage:flow(card('Actual prepared output','Save test FAILED','Expected a note; the list remained empty.'),card('Completion claim',s.answer==='five'?'All tests passed':'Save test failed'),card('Evidence check',!s.checked?'Not checked':s.answer==='five'?'Mismatch: the test failed':'Matches the actual failure','','hands-on-card-accent')),
   ...result(!s.checked?'Confident wording is not verification.':s.answer==='five'?'The confident success claim conflicts with the output.':'The report reflects the actual failure.',
    'A plausible generated statement can be false or unsupported. Use actual command results, repair the failure, and run a fresh check before reporting success. This activity compares prepared evidence; it does not run your project tests.')
  })
 }
});

// Deliberately small examples: each experiment changes one concept at a time.
export function checkStructuredTask(value) {
  let task;
  try { task=JSON.parse(value); } catch { return {ok:false,reason:'Invalid JSON: use double quotes and complete the braces.'}; }
  if(!task||typeof task!=='object'||Array.isArray(task)||typeof task.title!=='string'||!task.title.trim()||typeof task.done!=='boolean') {
    return {ok:false,reason:'Wrong shape: title must be non-empty text and done must be true or false.'};
  }
  return {ok:true,reason:'Shape passes: title is text and done is a true/false value.'};
}
Object.assign(instructions,{
 prompt:{
  title:'Make your request easier to follow',
  instruction:'Compare two requests for the same meeting note. Notice which one tells the model what to produce.',
  initial:()=>({specific:false}),
  controls:()=>button('vague','Use a vague request')+button('specific','Add the goal and format'),
  act:(s,a)=>{if(a==='vague')s.specific=false;if(a==='specific')s.specific=true;},
  sync:(r,s)=>{press(r,'vague',!s.specific);press(r,'specific',s.specific);},
  view:s=>({
   stage:flow(card('Meeting note','Alex will send the draft on Friday.'),card('Your request',s.specific?'Extract the task, owner, and due day.':'Help with this.'),card('Prepared reply',s.specific?'Task: Send draft · Owner: Alex · Due: Friday':'What would you like help with?','','hands-on-card-accent')),
   ...result(s.specific?'A clear request supplies a checkable target.':'The goal is missing.', 'A prompt is the request and information you give the model. Naming the task and output format reduces guesswork; you still need to check the answer against the note.')
  })
 },
 'system-prompts':{
  title:'Set the helper’s standing instructions',
  instruction:'Keep the user request fixed, then add a standing instruction for a customer-support assistant.',
  initial:()=>({included:false}),
  controls:()=>check('included','Include: explain unfamiliar terms in plain English'),
  act:(s,a,c)=>{if(a==='change')s.included=c.included;},
  view:s=>({
   stage:flow(card('Standing instruction',s.included?'Explain unfamiliar terms simply.':'No extra teaching instruction'),card('User request','What does API mean?'),card('Prepared reply',s.included?'An API is an agreed way for one program to ask another for help.':'API stands for Application Programming Interface.','','hands-on-card-accent')),
   ...result(s.included?'The same request gets a more helpful explanation.':'Try adding a standing instruction.', 'System instructions guide a model’s role and behavior across requests. This example is prepared, not guaranteed model behavior. Instructions do not replace permissions, validation, or other security checks.')
  })
 },
 'api-keys':{
  title:'Separate identity from permission',
  instruction:'Use a pretend key to request a private report. A recognized key still needs permission for this action.',
  initial:()=>({valid:true,allowed:false,attempted:false}),
  controls:()=>check('valid','Pretend key is valid',true)+check('allowed','Key may read reports')+button('send','Request the report'),
  act:(s,a,c)=>{if(a==='change'){s.valid=c.valid;s.allowed=c.allowed;s.attempted=false;}if(a==='send'){s.valid=c.valid;s.allowed=c.allowed;s.attempted=true;}},
  view:s=>({
   stage:flow(card('Identity',s.valid?'Recognized sample key':'Missing or invalid sample key'),card('Permission',s.allowed?'Report access allowed':'No report permission'),card('Prepared server reply',!s.attempted?'Not requested':!s.valid?'401 · Identify the caller':!s.allowed?'403 · Permission missing':'200 · Report returned','','hands-on-card-accent')),
   ...result(!s.attempted?'Try the identity and permission checks.':!s.valid?'The server could not recognize the caller.':!s.allowed?'A valid key does not allow every action.':'Both checks passed in this example.', 'Keys identify a caller or project; access rules decide what that caller can do. Keep real provider secrets on your server, never in public browser code. This page uses only a switch, not a real key.')
  })
 },
 attention:{
  title:'Use the surrounding words',
  instruction:'The word crane can mean different things. Switch the sentence, then inspect which words help interpret it.',
  initial:()=>({sentence:'machine',inspected:false}),
  controls:()=>select('sentence','Sentence',[['machine','The crane lifted steel.'],['bird','The crane spread its wings.']])+button('inspect','Show useful word links'),
  act:(s,a,c)=>{if(a==='change'){s.sentence=c.sentence;s.inspected=false;}if(a==='inspect'){s.sentence=c.sentence;s.inspected=true;}},
  view:s=>({
   stage:flow(card('Input',s.sentence==='machine'?'The crane lifted steel.':'The crane spread its wings.'),card('Useful context',!s.inspected?'Choose Show useful word links':s.sentence==='machine'?'crane ↔ lifted ↔ steel':'crane ↔ spread ↔ wings'),card('Supported reading',!s.inspected?'Not inspected':s.sentence==='machine'?'A lifting machine':'A bird','','hands-on-card-accent')),
   ...result(s.inspected?'The surrounding words change the useful reading.':'Read the whole sentence.', 'Self-attention lets a model calculate how text pieces relate to one another in context. These highlighted links are a teaching example, not measured attention scores or proof of human-like understanding.')
  })
 },
 pretraining:{
  title:'Compare learning with answering',
  instruction:'Train a tiny pretend model on one example, then use its learned setting without updating it.',
  initial:()=>({trained:0,used:false}),
  controls:()=>button('train','Practice on the training example')+button('use','Answer a new request'),
  act:(s,a)=>{if(a==='train'&&s.trained<3){s.trained++;s.used=false;}if(a==='use')s.used=true;},
  sync:(r,s)=>disable(r,'train',s.trained>=3),
  view:s=>({
   stage:flow(card('Training example','The sun rises in the → east'),card('One invented setting',(0.42+s.trained*.06).toFixed(2),s.trained?'Changed during training':'Before extra practice'),card('Current action',s.used?'Inference: use the setting':s.trained?'Training: update the setting':'Choose a training or answering step','','hands-on-card-accent')),
   ...result(s.used?'Answering kept the learned setting unchanged.':s.trained?'Training changed the learned setting.':'Watch when the number changes.', 'Pre-training learns broad patterns from many examples. This tiny numerical example only shows the distinction: training adjusts learned settings; ordinary inference uses them. One answer does not automatically retrain the model.')
  })
 },
 temperature:{
  title:'Compare the variety of prepared answers',
  instruction:'Give the same request—Name a friendly task app—two different creativity settings.',
  initial:()=>({creative:false,index:0}),
  controls:()=>check('creative','Broaden the word choices')+button('next','Show another prepared answer'),
  act:(s,a,c)=>{if(a==='change'){s.creative=c.creative;s.index=0;}if(a==='next')s.index=(s.index+1)%3;},
  view:s=>({
   stage:flow(card('Same request','Name a friendly task app.'),card('Setting',s.creative?'Higher temperature':'Lower temperature'),card('Prepared answer',s.creative?['Task Garden','Tomorrow Sprout','Pocket Comet'][s.index]:'Task Helper','','hands-on-card-accent')),
   ...result(s.creative?'Broader choices can produce more variety.':'Favored choices produce a steadier sample.', 'Temperature changes how strongly likely next pieces of text are favored. These hand-written examples illustrate variety, not a real model’s probabilities. Lower temperature does not ensure accuracy or perfectly identical output.')
  })
 },
 json:{
  title:'Check the shape before using the answer',
  instruction:'An app needs a task title and a true/false completion flag. Compare three possible replies.',
  initial:()=>({sample:'valid',checked:false}),
  controls:()=>select('sample','Prepared reply',[['valid','JSON with a text title and boolean done'],['wrong','JSON with done written as text'],['prose','An ordinary sentence']])+button('validate','Check the reply'),
  act:(s,a,c)=>{if(a==='change'){s.sample=c.sample;s.checked=false;}if(a==='validate'){s.sample=c.sample;s.checked=true;}},
  view:s=>{
   const value={valid:'{"title":"Send draft","done":false}',wrong:'{"title":"Send draft","done":"no"}',prose:'The task is to send the draft; it is not done.'}[s.sample],checked=checkStructuredTask(value);
   return {
    stage:flow(card('App expects','title: text · done: true/false'),card('Prepared reply',value),card('Validation',!s.checked?'Not checked':checked.ok?'Shape passes':'Cannot use this shape','','hands-on-card-accent')),
    ...result(s.checked?checked.reason:'Select a reply and check it.', 'JSON gives information a predictable structure. Parsing checks its notation; a shape check verifies required fields and their types. A reply can pass both checks and still contain a false claim, so check the facts too.')
   };
  }
 },
 canvas:{
  title:'Paint, move and clear',
  instruction:'A ball is painted on a small canvas. Paint the next frames with and without clearing the canvas first.',
  initial:()=>({clear:true,places:[1]}),
  controls:()=>check('clear','Clear the canvas before each frame',true)+button('frame','Paint the next frame')+button('reset','Start again'),
  act:(s,a,c)=>{if(a==='change')s.clear=c.clear;if(a==='frame'){const next=s.places[s.places.length-1]%6+1;s.places=s.clear?[next]:[...new Set([...s.places,next])];}if(a==='reset')s.places=[1];},
  view:s=>({
   stage:flow(card('Canvas',[1,2,3,4,5,6].map(n=>s.places.includes(n)?'●':'·').join(' ')),card('Painted this frame','Ball at place '+s.places[s.places.length-1]),card('What you see',s.places.length>1?'A trail of '+s.places.length+' balls':'One ball','','hands-on-card-accent')),
   ...result(s.clear?'Clearing first leaves only the newest ball.':'Without clearing, every earlier ball stays on the canvas.', 'A canvas keeps whatever has been painted on it. To look like one moving ball, each frame has to erase the last picture before painting the new one. This strip is a prepared illustration, not a real canvas.')
  })
 },
 webgl:{
  title:'Draw more dots than ordinary code can handle',
  instruction:'Choose how many dots to animate and whether the graphics chip does the drawing.',
  initial:()=>({count:'500',webgl:false}),
  controls:()=>select('count','Dots to animate',[['500','500 dots'],['20000','20,000 dots'],['200000','200,000 dots']])+check('webgl','Draw with WebGL'),
  act:(s,a,c)=>{if(a==='change'){s.count=c.count;s.webgl=c.webgl;}},
  view:s=>{
   const smooth=s.webgl||s.count==='500';
   return {
    stage:flow(card('Dots',{500:'500 dots',20000:'20,000 dots',200000:'200,000 dots'}[s.count]),card('Drawn by',s.webgl?'Graphics chip (WebGL)':'Ordinary code, one dot at a time'),card('Prepared result',smooth?'Smooth: about 60 frames a second':s.count==='20000'?'Stutters: about 15 frames a second':'Barely moves: about 2 frames a second','','hands-on-card-accent')),
    ...result(smooth?'The work fits in the time for one frame.':'One-at-a-time drawing cannot finish each frame in time.', 'Prepared numbers, not a measurement of your device. Real speed depends on the device, the browser and what each dot does. WebGL helps most when many simple things move at once.')
   };
  }
 },
 gpu:{
  title:'One worker or thousands',
  instruction:'Pick a job and choose who does it: the main processor or the GPU.',
  initial:()=>({job:'pixels',gpu:false}),
  controls:()=>select('job','Job',[['pixels','Color two million pixels'],['model','Multiply a model’s numbers'],['steps','Follow ten steps in order']])+check('gpu','Give the job to the GPU'),
  act:(s,a,c)=>{if(a==='change'){s.job=c.job;s.gpu=c.gpu;}},
  view:s=>{
   const chain=s.job==='steps';
   return {
    stage:flow(card('Job',{pixels:'Color two million pixels',model:'Multiply a model’s numbers',steps:'Follow ten steps in order'}[s.job]),card('Done by',s.gpu?'GPU: thousands of small units':'Main processor: a few strong units'),card('Prepared result',chain?(s.gpu?'No faster: each step waits for the one before':'Fine: ten steps, one after another'):s.gpu?'Fast: the pieces are done together':'Slow: the pieces wait in line','','hands-on-card-accent')),
    ...result(chain?'A chain of steps cannot be split up.':s.gpu?'Many similar pieces, all at once.':'The same pieces, one after another.', 'Prepared outcomes, not a measurement. A GPU helps when a job splits into many similar pieces that do not depend on each other. Drawing a frame and running a model are like that; a chain of steps is not.')
   };
  }
 },
 shaders:{
  title:'Change the rule, change every dot',
  instruction:'One rule colors every dot. Change the rule and watch all of them follow.',
  initial:()=>({edge:'hard',color:'blue'}),
  controls:()=>select('edge','Edge rule',[['hard','Hard edge'],['soft','Fade toward the edge'],['ring','Only a ring']])+select('color','Color rule',[['blue','Blue'],['place','Color by position']]),
  act:(s,a,c)=>{if(a==='change'){s.edge=c.edge;s.color=c.color;}},
  view:s=>({
   stage:flow(card('Rule sent to the chip',{hard:'Hard edge',soft:'Fade toward the edge',ring:'Only a ring'}[s.edge],{blue:'Color: blue',place:'Color: by position'}[s.color]),card('Runs for','Every pixel of every dot'),card('What all 5,000 dots show',{hard:{blue:'Hard-edged blue dots',place:'Hard-edged dots, violet on the left to cyan on the right'},soft:{blue:'Soft blue dots',place:'Soft dots, violet on the left to cyan on the right'},ring:{blue:'Blue rings',place:'Rings, violet on the left to cyan on the right'}}[s.edge][s.color],'','hands-on-card-accent')),
   ...result('One rule, every dot.', 'Prepared descriptions, not a live shader. A fragment shader is one small rule the graphics chip applies to each pixel, so a single change shows on every dot at once.')
  })
 },
 particles:{
  title:'Scatter, target, arrive',
  instruction:'Give the dots a target and step through the frames.',
  initial:()=>({target:'none',frame:0}),
  controls:()=>select('target','Target for the dots',[['none','No target'],['word','The letters HI'],['ring','A ring']])+button('step','Draw the next frame')+button('scatter','Scatter again'),
  act:(s,a,c)=>{if(a==='change'){s.target=c.target;s.frame=0;}if(a==='step'){s.target=c.target;s.frame=Math.min(3,s.frame+1);}if(a==='scatter')s.frame=0;},
  view:s=>{
   const none=s.target==='none',seen=none||s.frame===0?'A random cloud':s.frame===1?'40% of the way: the shape is appearing':s.frame===2?'80% of the way: the shape is appearing':s.target==='word'?'The letters HI, made of dots':'A ring made of dots';
   return {
    stage:flow(card('Each dot knows',none?'Only its random place':'Its place and its target'),card('Frame',String(s.frame)),card('What you see',seen,'','hands-on-card-accent')),
    ...result(none?'Without targets the dots have nowhere to go.':'Every dot moves a little toward its own target each frame.', 'A prepared walk-through, not a live simulation. No dot knows the whole shape. Each one closes part of the gap to its target every frame, and the picture appears from all of them together.')
   };
  }
 }
});

export const activityIds = Object.freeze(Object.keys(instructions));

export function activityMarkup(lesson) {
  const spec=instructions[lesson.id];
  if(!spec)return '';
  const state=spec.initial(),view=spec.view(state),heading='hands-on-heading-'+lesson.id;
  return '<section class="hands-on" data-activity="'+escape(lesson.id)+'" aria-labelledby="'+escape(heading)+'"><div class="hands-on-header"><div><p class="hands-on-eyebrow">TRY IT YOURSELF</p><h2 id="'+escape(heading)+'">'+escape(spec.title)+'</h2></div><span class="hands-on-badge">Teaching simulation</span></div><p class="hands-on-instruction">'+escape(spec.instruction)+'</p><div class="hands-on-controls" data-activity-controls>'+spec.controls(state)+'</div><div class="hands-on-stage" data-activity-stage>'+view.stage+'</div><div class="hands-on-feedback" data-activity-result role="status" aria-live="polite" aria-atomic="true"><strong>'+escape(view.heading)+'</strong><p>'+escape(view.explanation)+'</p></div><div class="hands-on-footer"><small>Sample data · Nothing is sent to an AI service or account.</small>'+button('reset','Reset this example','class="hands-on-reset"')+'</div></section>';
}

export function mountActivity(container, lesson, {reduced=()=>false}={}) {
  const spec=instructions[lesson.id],root=container?.querySelector?.('.hands-on') ?? (container?.matches?.('.hands-on') ? container : null);
  if(!spec||!root)return {dispose(){}};
  let state=spec.initial(),disposed=false;
  const controls=root.querySelector('[data-activity-controls]');
  const read=()=>Object.fromEntries([...controls.querySelectorAll('[data-activity-control]')].map(el=>[el.dataset.activityControl,el.type==='checkbox'?el.checked:el.value]));
  const render=()=>{
    if(disposed)return;
    const view=spec.view(state);
    root.dataset.reduced=String(Boolean(reduced()));
    root.querySelector('[data-activity-stage]').innerHTML=view.stage;
    root.querySelector('[data-activity-result]').innerHTML='<strong>'+escape(view.heading)+'</strong><p>'+escape(view.explanation)+'</p>';
    spec.sync?.(root,state);
  };
  const click=event=>{
    const control=event.target.closest?.('[data-activity-action]');
    if(!control||!root.contains(control)||control.disabled)return;
    const action=control.dataset.activityAction;
    if(action==='reset'){state=spec.initial();controls.innerHTML=spec.controls(state);}
    else spec.act(state,action,read());
    render();
  };
  const change=event=>{
    if(!event.target.matches?.('[data-activity-control]'))return;
    spec.act(state,'change',read());
    render();
  };
  const rangeInput=event=>{if(event.target.type==='range')change(event);};
  root.addEventListener('click',click);
  root.addEventListener('change',change);
  root.addEventListener('input',rangeInput);
  // Initial sync disables unavailable operations without announcing a fabricated result.
  root.dataset.reduced=String(Boolean(reduced()));
  spec.sync?.(root,state);
  return {dispose(){
    disposed=true;
    root.removeEventListener('click',click);
    root.removeEventListener('change',change);
    root.removeEventListener('input',rangeInput);
  }};
}

// Deterministic, meaningful action sequences for full-browser QA.
// "expect" matches the activity's stage and feedback after that action.
const clickCase=(action,expect)=>({action:'click',selector:'[data-activity-action="'+action+'"]',expect});
const selectCase=(name,value,expect)=>({action:'select',selector:'[data-activity-control="'+name+'"]',value,expect});
const checkCase=(name,checked,expect)=>({action:checked?'check':'uncheck',selector:'[data-activity-control="'+name+'"]',expect});
export const activityCases = Object.freeze([
  {id:'prompt',steps:[clickCase('specific','Task: Send draft'),clickCase('vague','The goal is missing')]},
  {id:'system-prompts',steps:[checkCase('included',true,'An API is an agreed way')]},
  {id:'api-keys',steps:[clickCase('send','403 · Permission missing'),checkCase('allowed',true,'Not requested'),clickCase('send','200 · Report returned'),checkCase('valid',false,'Not requested'),clickCase('send','401 · Identify the caller')]},
  {id:'attention',steps:[clickCase('inspect','A lifting machine'),selectCase('sentence','bird','Not inspected'),clickCase('inspect','A bird')]},
  {id:'pretraining',steps:[clickCase('train','0.48'),clickCase('use','Answering kept the learned setting unchanged.')]},
  {id:'temperature',steps:[clickCase('next','Task Helper'),checkCase('creative',true,'Task Garden'),clickCase('next','Tomorrow Sprout')]},
  {id:'json',steps:[clickCase('validate','Shape passes'),selectCase('sample','wrong','Not checked'),clickCase('validate','Wrong shape'),selectCase('sample','prose','Not checked'),clickCase('validate','Invalid JSON')]},
  {id:'javascript',steps:[clickCase('ring','Note created')]},
  {id:'nodejs',steps:[clickCase('read','Waiting for the notes file'),clickCase('other','1 request handled'),clickCase('ready','Notes file received')]},
  {id:'threejs',steps:[{action:'range',selector:'[data-activity-control="angle"]',value:'45',expect:'Viewpoint 45°'},checkCase('light',false,'light off')]},
  {id:'canvas',steps:[clickCase('frame','One ball'),checkCase('clear',false,'One ball'),clickCase('frame','A trail of 2 balls')]},
  {id:'webgl',steps:[selectCase('count','20000','Stutters'),checkCase('webgl',true,'Smooth')]},
  {id:'gpu',steps:[checkCase('gpu',true,'Fast'),selectCase('job','steps','No faster')]},
  {id:'shaders',steps:[selectCase('edge','soft','Soft blue dots'),selectCase('color','place','violet on the left')]},
  {id:'particles',steps:[selectCase('target','word','A random cloud'),clickCase('step','40% of the way'),clickCase('step','80% of the way'),clickCase('step','The letters HI')]},
  {id:'react',steps:[clickCase('apples','1 note'),clickCase('bread','2 notes')]},
  {id:'nextjs',steps:[clickCase('notePages','Save-button bug note'),clickCase('shopping','App settings')]},
  {id:'typescript',steps:[selectCase('value','quoted','Choose a value'),clickCase('check','Wrong kind of value')]},
  {id:'python',steps:[clickCase('run','3 sections collected')]},
  {id:'fastapi',steps:[clickCase('send','Required detail present'),clickCase('empty','Title is missing')]},
  {id:'api',steps:[clickCase('order','Two project notes returned'),clickCase('unavailable','Operation not offered')]},
  {id:'sdk',steps:[clickCase('call','Changed files and test result returned'),checkCase('service',false,'Changed files and test result returned'),clickCase('call','Coding agent is unavailable')]},
  {id:'pytorch',steps:[clickCase('test','Guessed feature — incorrect'),clickCase('feedback','50/100'),clickCase('feedback','65/100'),clickCase('test','Guessed bug — correct')]},
  {id:'ollama',steps:[clickCase('ask','Model needs installing'),clickCase('install','Downloaded and ready'),clickCase('ask','Prepared example reply')]},
  {id:'llm',steps:[clickCase('warm','runs when you click Save'),clickCase('calm','and checks the note text'),clickCase('warm','before sending a save request.')]},
  {id:'tokens',steps:[clickCase('split','This example uses five pieces'),clickCase('labels','Example ID 5')]},
  {id:'context',steps:[clickCase('useful','The reply still fits'),clickCase('extra','The reply still fits'),clickCase('extra','Extra pages crowded out the reply'),clickCase('remove','The reply still fits')]},
  {id:'inference',steps:[clickCase('use','The handler saves a note'),selectCase('picture','flower','The handler saves a note'),clickCase('use','Check that Save creates a note')]},
  {id:'rag',steps:[clickCase('alone','I do not have this project’s storage evidence'),clickCase('lookup','Save uses browser storage. Source: docs/storage.md')]},
  {id:'embeddings',steps:[selectCase('query','garden','[0.1, 0.9, 0.1]'),selectCase('query','dinner','[0.9, 0.1, 0.1]')]},
  {id:'vector-db',steps:[clickCase('search','2 matching notes'),checkCase('vegetarian',true,'2 matching notes'),clickCase('search','1 matching note')]},
  {id:'mcp',steps:[clickCase('call','Configure the tool first'),clickCase('connect','Compatible tool connected'),clickCase('call','Permission denied'),checkCase('allow',true,'Permission denied'),clickCase('call','Save button missing in Notes preview')]},
  {id:'agents',steps:[clickCase('search','Found the Save-button handler'),clickCase('ingredients','Test checked'),clickCase('finish','Save handler found; available test passed'),clickCase('reset','0 of 3 used'),clickCase('search','1 of 3 used'),clickCase('search','2 of 3 used'),clickCase('search','Limit reached'),clickCase('finish','tests were not run')]},
  {id:'finetuning',steps:[clickCase('train','Short and clear'),clickCase('test','It filters the notes.')]},
  {id:'git',steps:[selectCase('branch','experiment','Separate line of work'),selectCase('change','save','Original handler'),clickCase('save','Save handler added'),clickCase('merge','3 commits')]},
  {id:'github',steps:[clickCase('push','Save-handler patch'),clickCase('approve','Approved after review'),clickCase('merge','Accepted change combined')]},
  {id:'npm',steps:[clickCase('build','Required tool missing'),clickCase('install','Three.js, Build tool'),clickCase('build','Website files prepared')]},
  {id:'vercel',steps:[clickCase('build','Files prepared'),clickCase('publish','Sample version published'),clickCase('phone','phone preview')]},
{id:'frontend',steps:[clickCase('choose','Bug notes selected'),selectCase('item','toast','Bug notes selected'),clickCase('choose','Feature notes selected')]},
  {id:'backend',steps:[clickCase('prepare','Note saved'),checkCase('ingredients',false,'Note saved'),clickCase('prepare','Cannot save an empty note')]},
  {id:'server',steps:[clickCase('request','NOTES PAGE: Bug / Feature'),checkCase('online',false,'NOTES PAGE: Bug / Feature'),clickCase('request','No page received')]},
  {id:'database',steps:[clickCase('fetch','No saved note'),clickCase('save','Saved: Meeting ideas'),{action:'fill',selector:'[data-activity-control="title"]',value:'Changed title',expect:'Saved: Meeting ideas'},clickCase('clear','stored record remains'),clickCase('fetch','Retrieved: Meeting ideas')]},
  {id:'cloud',steps:[clickCase('open','Save the note remotely first'),clickCase('upload','remote computers hold the saved note'),clickCase('open','Both devices'),checkCase('network',false,'Both devices'),clickCase('open','No network connection')]},
  {id:'frontier-model',steps:[clickCase('test','Run the same challenges'),selectCase('model','newer','Run the same challenges'),selectCase('task','check','Run the same challenges'),clickCase('test','Run the same challenges'),selectCase('task','plan','Run the same challenges'),clickCase('test','Run the same challenges'),selectCase('model','earlier','Run the same challenges'),selectCase('task','check','Run the same challenges'),clickCase('test','Newer sample leads'),clickCase('newcase','new case is not verified')]},
  {id:'multimodal',steps:[clickCase('inspect','Need a screenshot'),checkCase('photo',true,'Need a screenshot'),clickCase('inspect','Save appears missing — check'),selectCase('model','text','Save appears missing — check'),clickCase('inspect','Unsupported input format')]},
  {id:'open-weights',steps:[clickCase('run','Get the model files first'),clickCase('download','Learned numbers downloaded'),clickCase('run','Read the license first'),clickCase('license','Personal learning allowed'),selectCase('purpose','commercial','Personal learning allowed'),clickCase('run','does not allow commercial'),selectCase('purpose','personal','does not allow commercial'),clickCase('run','Prepared model reply: The handler saves a note')]},
  {id:'parameters',steps:[clickCase('predict','numbers stayed the same'),clickCase('train','Training changed'),clickCase('predict','0.50')]},
  {id:'hallucinations',steps:[clickCase('verify','Mismatch: the test failed'),selectCase('answer','twenty','Not checked'),clickCase('verify','Matches the actual failure')]}
]);
