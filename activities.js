// Learner-controlled teaching simulations. These use prepared data, not live AI services.
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button = (action, label, extra = '') => '<button type="button" data-activity-action="' + escape(action) + '" ' + extra + '>' + escape(label) + '</button>';
const select = (name, label, choices) => '<label class="hands-on-field">' + escape(label) + '<select data-activity-control="' + escape(name) + '">' + choices.map(([value, text]) => '<option value="' + escape(value) + '">' + escape(text) + '</option>').join('') + '</select></label>';
const check = (name, label, checked = false) => '<label class="hands-on-check"><input type="checkbox" data-activity-control="' + escape(name) + '" ' + (checked ? 'checked' : '') + '><span>' + escape(label) + '</span></label>';
const input = (name, label, value) => '<label class="hands-on-field">' + escape(label) + '<input type="text" data-activity-control="' + escape(name) + '" value="' + escape(value) + '"></label>';
const card = (label, value, detail = '', tone = '') => '<div class="hands-on-card ' + tone + '"><span class="hands-on-card-label">' + escape(label) + '</span><strong>' + escape(value) + '</strong>' + (detail ? '<p>' + escape(detail) + '</p>' : '') + '</div>';
const flow = (...items) => '<div class="hands-on-flow">' + items.join('') + '</div>';
const code = value => '<code class="hands-on-code">' + escape(value) + '</code>';
const list = items => '<ul class="hands-on-list">' + items.map(item => '<li>' + escape(item) + '</li>').join('') + '</ul>';
const result = (heading, explanation) => ({heading, explanation});
const press = (root, action, value) => root.querySelector('[data-activity-action="' + action + '"]')?.setAttribute('aria-pressed', String(value));
const disable = (root, action, value) => {const control = root.querySelector('[data-activity-action="' + action + '"]'); if (control) control.disabled = value;};
const instructions = {
  javascript: {
    title:'Make a button do something',
    instruction:'Press the doorbell. Watch the instructions turn your tap into a visible response.',
    initial:()=>({rings:0}),
    controls:()=>button('ring','Press the doorbell'),
    act:(s,a)=>{if(a==='ring')s.rings++;},
    view:s=>({
      stage:flow(card('Your action','Doorbell button'),card('Instructions','When pressed → ring'),card('Visible response',s.rings ? 'Ding!':'Waiting for a press',s.rings ? 'Presses: '+s.rings:'','hands-on-card-accent')),
      ...result(s.rings ? 'Your button ran its instructions.':'The button is ready.',
        s.rings ? 'The click started a JavaScript event handler. It counted your press and changed the message on the screen.':'A button needs instructions for what should happen when you press it.')
    })
  },
  nodejs:{
    title:'Keep another job moving',
    instruction:'Start reading a saved list, then handle another request while that file is waiting.',
    initial:()=>({reading:false,done:false,other:0}),
    controls:()=>button('read','Start reading a file')+button('other','Handle another request')+button('ready','The file is ready'),
    act:(s,a)=>{if(a==='read'){s.reading=true;s.done=false;}if(a==='other')s.other++;if(a==='ready'&&s.reading){s.reading=false;s.done=true;}},
    sync:(root,s)=>disable(root,'ready',!s.reading),
    view:s=>({
      stage:flow(card('File task',s.reading?'Waiting for the saved list':s.done?'Saved list received':'Not started'),card('Other ready work',s.other+' requests handled'),card('Reply',s.done?'Send the saved list':'Wait for the file result','','hands-on-card-accent')),
      ...result(s.reading ? 'The file can wait while other work continues.':s.done?'The waiting result is ready.':'Try two jobs.',
        s.reading ? 'Node.js can handle other ready work while a file operation waits. Press Handle another request to see that separate job finish.':s.done?'Now the file task can continue and send its reply. Waiting for an operation does not have to block every other task.':'This coordinator example shows waiting work and ready work taking different paths.')
    })
  },
  threejs:{
    title:'Change how a character looks',
    instruction:'Turn the character and change its light. The viewpoint and lighting change the picture you see.',
    initial:()=>({angle:0,light:true}),
    controls:()=>'<label class="hands-on-field">Turn the character<input type="range" min="-90" max="90" step="15" value="0" data-activity-control="angle"></label>'+check('light','Light on',true),
    act:(s,a,c)=>{if(a==='change'){s.angle=Number(c.angle);s.light=c.light;}},
    view:s=>({
      stage:'<div class="hands-on-avatar-stage '+(s.light?'is-lit':'')+'"><div class="hands-on-avatar" data-angle="'+s.angle+'" aria-hidden="true"><span class="hands-on-avatar-head"><i></i><i></i></span><span class="hands-on-avatar-body"></span></div><p>Character turned '+s.angle+'° · light '+(s.light?'on':'off')+'</p></div>',
      ...result('Shapes, viewpoint, and light work together.',
        'This small screen-shape demo illustrates the idea. Three.js draws full 3D scenes with shapes, materials, cameras, and lights; changing them changes the rendered picture.')
    })
  },
  react:{
    title:'Update a reusable shopping screen',
    instruction:'Add apples or bread. The product pieces stay in place while the basket information changes.',
    initial:()=>({apples:0,bread:0}),
    controls:()=>button('apples','Add apples')+button('bread','Add bread'),
    act:(s,a)=>{if(a==='apples')s.apples++;if(a==='bread')s.bread++;},
    view:s=>({
      stage:flow(card('Product piece','Apples','Bags in basket: '+s.apples),card('Product piece','Bread','Loaves in basket: '+s.bread),card('Basket piece',(s.apples+s.bread)+' items','Same layout, new information','hands-on-card-accent')),
      ...result('The screen reflects its current information.',
        'React calls reusable screen pieces components. The basket count is state: information that changes while you use the app. Updating it changes what the screen shows.')
    })
  },
  nextjs:{
    title:'Open a page by its address',
    instruction:'Choose an address. Each one leads to a different page of the same website.',
    initial:()=>({route:'/home'}),
    controls:()=>button('home','/home','aria-pressed="true"')+button('recipes','/recipes/soup','aria-pressed="false"')+button('shopping','/shopping','aria-pressed="false"'),
    act:(s,a)=>{const routes={home:'/home',recipes:'/recipes/soup',shopping:'/shopping'};if(routes[a])s.route=routes[a];},
    sync:(r,s)=>{for(const a of ['home','recipes','shopping'])press(r,a,s.route===({home:'/home',recipes:'/recipes/soup',shopping:'/shopping'}[a]));},
    view:s=>({
      stage:flow(card('Chosen address',s.route),card('Route','Find the matching page'),card('Page shown',s.route==='/home'?'Welcome':s.route==='/shopping'?'Your shopping list':'Tomato soup recipe',s.route==='/recipes/soup'?'A recipe page has opened.':'','hands-on-card-accent')),
      ...result('An address selects a page.',
        'Next.js can organize these routes in a React website. You are changing the selected page here, rather than building a new screen from scratch each time.')
    })
  },
  typescript:{
    title:'Check the kind of a value',
    instruction:'This code expects a number for a book page. Choose a value, then check whether its kind fits.',
    initial:()=>({checked:false,value:'number'}),
    controls:()=>select('value','Value in the code',[['number','12 — a number'],['word','“twelve” — text'],['quoted','“12” — text']])+button('check','Check the value'),
    act:(s,a,c)=>{if(a==='check'){s.checked=true;s.value=c.value;}},
    view:s=>({
      stage:flow(card('Expected kind','Number'),card('Chosen code value',s.value==='number'?'12':s.value==='word'?'“twelve”':'“12”'),card('Check',!s.checked?'Not checked':s.value==='number'?'Kinds match':'Wrong kind of value','','hands-on-card-accent')),
      ...result(!s.checked?'Choose a value to check.':s.value==='number'?'12 is a number.':'The quotes make this text.',
        !s.checked?'TypeScript can compare the declared kind with the kind of a value used in your code.':s.value==='number'?'The code expects a number, and this value is a number. TypeScript can accept this kind of value.':'Text and numbers are different kinds, even when text contains digits. TypeScript can flag this in code; outside data still needs checking when the app runs.')
    })
  },
  python:{
    title:'Run a small set of instructions',
    instruction:'Edit the recipe text if you like. Run the steps to split it into sections and collect the result.',
    initial:()=>({sections:null}),
    controls:()=>'<label class="hands-on-field">Recipe text<textarea rows="5" data-activity-control="text">Tomato soup: tomatoes, onion, and stock.\n\nBread: flour, water, and yeast.\n\nFruit salad: apples, oranges, and grapes.</textarea></label>'+button('run','Run the steps'),
    act:(s,a,c)=>{if(a==='run')s.sections=c.text.trim()?c.text.trim().split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean):[];},
    view:s=>({
      stage:flow(card('Step 1','Read the text'),card('Step 2','Split at blank lines'),card('Step 3',s.sections===null?'Collect the sections':s.sections.length+' sections collected','','hands-on-card-accent'))+(s.sections?.length?list(s.sections):''),
      ...result(s.sections===null?'The instructions are ready.':s.sections.length?'Your text was processed.':'There was no text to read.',
        'A Python program can follow instructions like these. Here, each blank line starts a new section. The rule you write determines the result.')
    })
  },
  fastapi:{
    title:'Send a request with the required details',
    instruction:'Send a question to the reception desk. Then try an empty request and compare the result.',
    initial:()=>({sent:false,question:'',valid:false}),
    controls:()=>input('question','Question','Find tomato soup')+button('send','Send the request')+button('empty','Try an empty request'),
    act:(s,a,c)=>{if(a==='send'||a==='empty'){s.sent=true;s.question=a==='empty'?'':c.question.trim();s.valid=Boolean(s.question);}},
    view:s=>({
      stage:flow(card('Request',s.sent?(s.question||'No question supplied'):'Waiting to send'),card('Reception check',!s.sent?'Needs a question':s.valid?'Required detail present':'Question is missing'),card('Python program',s.valid?'Receives the question':'No work started','','hands-on-card-accent')),
      ...result(!s.sent?'Try sending a question.':s.valid?'The request can reach the right code.':'The request needs a question.',
        !s.sent?'FastAPI can give a Python program an address for requests and rules for the details it expects.':s.valid?'The required question is present. FastAPI can pass it to the Python code that finds the recipe and sends a reply.':'Checking required details catches this problem before the search begins. FastAPI does not write the recipe-search logic for you.')
    })
  },
  api:{
    title:'Make an order through a shared menu',
    instruction:'Choose an item from the menu and send an order. You can also try requesting an unavailable item.',
    initial:()=>({sent:false,item:'soup',error:false}),
    controls:()=>select('item','Menu item',[['soup','Tomato soup'],['salad','Garden salad']])+button('order','Send the order')+button('unavailable','Ask for an unavailable item'),
    act:(s,a,c)=>{if(a==='order'||a==='unavailable'){s.sent=true;s.item=a==='unavailable'?'pizza':c.item;s.error=a==='unavailable';}},
    view:s=>({
      stage:flow(card('Menu','Soup or salad'),card('Request',s.sent?'Order '+s.item:'No order yet'),card('Reply',!s.sent?'Waiting':s.error?'Item not offered':s.item==='soup'?'Tomato soup':'Garden salad','','hands-on-card-accent'))+(s.sent?code('request: { item: "'+s.item+'" } → '+(s.error?'error: unavailable item':'reply: order accepted')):''),
      ...result(!s.sent?'The menu describes what you can request.':s.error?'The service returned an error.':'The service understood the request.',
        'An API provides agreed operations and message formats. The request names an item, and the service replies with a result or an error that the app should explain.')
    })
  },
  sdk:{
    title:'Use a ready-made helper',
    instruction:'Call the toolkit’s recipe helper. Turn the recipe service off and see what the toolkit still needs.',
    initial:()=>({called:false,available:true}),
    controls:()=>check('service','Recipe service running',true)+button('call','Use the recipe helper'),
    act:(s,a,c)=>{if(a==='call'){s.called=true;s.available=c.service;}},
    view:s=>({
      stage:flow(card('Your code','getRecipe("tomato soup")'),card('SDK helper','Prepares the request'),card('Recipe service',!s.called?'Ready to try':s.available?'Tomato soup returned':'Service is not running','','hands-on-card-accent')),
      ...result(!s.called?'A helper handles connection details.':s.available?'The helper returned the recipe.':'The helper cannot reach a stopped service.',
        'An SDK supplies ready-made code for calling a service. It can prepare the request for you, but that service must still be available to do its job.')
    })
  },
  pytorch:{
    title:'Practise with correct feedback',
    instruction:'The sample model first guesses dog for a cat picture. Give it correct examples, then test its next guess.',
    initial:()=>({catScore:35,tries:0,tested:false}),
    controls:()=>button('feedback','Practise: correct label is cat')+button('test','Try a new cat picture'),
    act:(s,a)=>{if(a==='feedback'){s.catScore=Math.min(95,s.catScore+15);s.tries++;s.tested=false;}if(a==='test')s.tested=true;},
    view:s=>({
      stage:flow(card('Known example','Cat picture','Correct label: cat'),card('Sample model',s.catScore<=50?'Guess: dog':'Guess: cat','Practice examples: '+s.tries),card('New test picture',!s.tested?'Not tested yet':s.catScore<=50?'Guessed dog — incorrect':'Guessed cat — correct','','hands-on-card-accent'))+'<div class="hands-on-meter"><span>Illustrative cat score: '+s.catScore+'/100</span><meter min="0" max="100" value="'+s.catScore+'">'+s.catScore+'</meter></div>',
      ...result(s.tries?'Feedback changed the sample settings.':'A mistake gives useful feedback.',
        'This is a tiny simulation using made-up scores. PyTorch supports real calculations that measure mistakes and adjust learned numbers. Real training needs many examples, plus new test examples to check improvement.')
    })
  },
  ollama:{
    title:'Set up software on the same computer',
    instruction:'Install the sample model, then ask it a question on the laptop.',
    initial:()=>({installed:false,asked:false}),
    controls:()=>button('install','Install the sample model')+button('ask','Ask on this laptop'),
    act:(s,a)=>{if(a==='install')s.installed=true;if(a==='ask')s.asked=true;},
    view:s=>({
      stage:flow(card('Laptop','Your computer'),card('Model software',s.installed?'Downloaded and ready':'Not installed'),card('Chat',!s.asked?'No question sent':s.installed?'Prepared example reply':'Model needs installing','','hands-on-card-accent')),
      ...result(!s.asked?(s.installed?'The sample model is ready.':'A model must be set up first.'):s.installed?'The laptop can use its installed model.':'There is no installed model to answer.',
        'Ollama runs supported model software on the computer where it is installed. This activity uses a prepared sample reply. A real model also needs suitable computer memory and speed.')
    })
  },
  llm:{
    title:'Build a birthday message a piece at a time',
    instruction:'Choose a suggested phrase, then choose the next one. Each choice changes the message built so far.',
    initial:()=>({parts:[]}),
    controls:()=>button('warm','Choose a warm phrase')+button('calm','Choose a calm phrase'),
    act:(s,a)=>{if((a==='warm'||a==='calm')&&s.parts.length<3){const phrases=a==='warm'?['a wonderful day','full of happy moments','with people you love.']:['a relaxing day','with time for yourself','and a peaceful evening.'];s.parts.push(phrases[s.parts.length]);}},
    sync:(r,s)=>{disable(r,'warm',s.parts.length>=3);disable(r,'calm',s.parts.length>=3);},
    view:s=>({
      stage:'<div class="hands-on-message"><span>Message so far</span><p>Happy birthday! I hope you have '+(s.parts.length?escape(s.parts.join(' ')):'<span class="hands-on-placeholder">…</span>')+'</p></div>',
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
      stage:s.mode==='text'?'<p class="hands-on-sentence">Bake the chocolate cake.</p>':'<div class="hands-on-token-row">'+['Bake','the','choco','late','cake.'].map((part,i)=>'<div class="hands-on-token"><strong>'+part+'</strong>'+(s.mode==='labels'?'<small>Example ID '+(i+1)+'</small>':'')+'</div>').join('')+'</div>',
      ...result(s.mode==='text'?'You see four ordinary words.':s.mode==='split'?'This example uses five pieces.':'Each example piece has a numbered label.',
        'The split and IDs are illustrative. A real tokenizer chooses its own pieces and numbers. A token can be a word, part of a word, or punctuation, so token counts and word counts differ.')
    })
  },
  context:{
    title:'Make room for the reply',
    instruction:'Add a useful soup page, then add extra pages. Watch what happens to the space left for the answer.',
    initial:()=>({pages:[]}),
    controls:()=>button('useful','Add a useful soup page')+button('extra','Add an unrelated garden page')+button('remove','Remove the last page'),
    act:(s,a)=>{if((a==='useful'||a==='extra')&&s.pages.length<4)s.pages.push(a==='useful'?'Soup recipe':'Garden notes');if(a==='remove')s.pages.pop();},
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
    title:'Use a model that is already prepared',
    instruction:'Choose a new picture and run the prepared model. Its learned settings stay the same.',
    initial:()=>({picture:'apple',used:false,count:0}),
    controls:()=>select('picture','New picture',[['apple','An apple picture'],['flower','A flower picture']])+button('use','Use the prepared model'),
    act:(s,a,c)=>{if(a==='use'){s.picture=c.picture;s.used=true;s.count++;}},
    view:s=>({
      stage:flow(card('New input',s.picture==='apple'?'Apple picture':'Flower picture'),card('Prepared model','Same learned settings','Uses: '+s.count),card('Result',s.used?s.picture==='apple'?'Apple':'Flower':'Not run yet','','hands-on-card-accent')),
      ...result(s.used?'The existing model produced a new result.':'The model is ready to use.',
        'This prepared example demonstrates inference. Giving the model a new picture and using its existing learned settings is different from training it again.')
    })
  },
  rag:{
    title:'Compare an answer with and without a lookup',
    instruction:'Ask how long this tomato soup cooks. Compare the question alone with a reply using the recipe page.',
    initial:()=>({lookup:null}),
    controls:()=>button('alone','Question alone','aria-pressed="false"')+button('lookup','Look up the recipe first','aria-pressed="false"'),
    act:(s,a)=>{if(a==='alone')s.lookup=false;if(a==='lookup')s.lookup=true;},
    sync:(r,s)=>{press(r,'alone',s.lookup===false);press(r,'lookup',s.lookup===true);},
    view:s=>({
      stage:flow(card('Question','How long does this soup cook?'),card('Information supplied',s.lookup?'Example cookbook, page 7':s.lookup===false?'No recipe page':'Choose a comparison'),card('Prepared reply',s.lookup?'The recipe says 15 minutes.':s.lookup===false?'I do not have this recipe’s cooking time.':'Waiting','','hands-on-card-accent'))+(s.lookup?'<blockquote class="hands-on-source"><strong>Example cookbook · page 7</strong><p>“Simmer the tomato soup for 15 minutes.”</p><small>Fictional sample recipe for this teaching example.</small></blockquote>':''),
      ...result(s.lookup?'The answer can point to its source.':s.lookup===false?'The private recipe is missing from the question.':'Try both versions.',
        'RAG finds relevant source text and supplies it with the question. The prepared reply above uses that text; the lookup does not retrain the model, and the source still matters.')
    })
  },
  embeddings:{
    title:'Compare related ideas',
    instruction:'Choose a search phrase. Compare how close it is to each sample subject.',
    initial:()=>({query:'dinner'}),
    controls:()=>select('query','Search phrase',[['dinner','Quick dinner'],['garden','Weekend gardening'],['travel','Holiday packing']]),
    act:(s,a,c)=>{if(a==='change')s.query=c.query;},
    view:s=>{
      const vectors={dinner:[0.9,0.1,0.1],garden:[0.1,0.9,0.1],travel:[0.1,0.1,0.9]}, q=vectors[s.query];
      const subjects=[['Easy evening meal',[0.88,0.12,0.1]],['Planting garden flowers',[0.1,0.9,0.1]],['Packing a suitcase',[0.1,0.1,0.9]]];
      const similarity=v=>Math.round(100*q.reduce((n,x,i)=>n+x*v[i],0)/(Math.hypot(...q)*Math.hypot(...v)));
      return {
        stage:'<div class="hands-on-similarity">'+subjects.map(([label,v])=>'<div><strong>'+escape(label)+'</strong><span>'+similarity(v)+'/100</span><meter min="0" max="100" value="'+similarity(v)+'">'+similarity(v)+'</meter></div>').join('')+'</div>'+code('Example query numbers: ['+q.join(', ')+']'),
        ...result('Related meaning can match without identical words.',
          'These are made-up number lists and illustrative similarity scores. Real embeddings represent content as numbers, so software can compare meanings rather than only exact wording.')
      };
    }
  },
  'vector-db':{
    title:'Search a collection and narrow the results',
    instruction:'Search for soup, then turn on the vegetarian filter and search again.',
    initial:()=>({searched:false,vegetarian:false}),
    controls:()=>check('vegetarian','Vegetarian recipes only')+button('search','Search for soup'),
    act:(s,a,c)=>{if(a==='search'){s.searched=true;s.vegetarian=c.vegetarian;}},
    view:s=>({
      stage:flow(card('Query','Soup'),card('Filter',s.vegetarian?'Vegetarian only':'All recipe categories'),card('Matches',!s.searched?'Not searched':s.vegetarian?'1 matching recipe':'2 matching recipes','','hands-on-card-accent'))+(s.searched?'<div class="hands-on-results">'+card('Recipe match','Tomato soup','Vegetarian · Example cookbook, page 7')+(!s.vegetarian?card('Recipe match','Chicken soup','Contains meat · Example cookbook, page 12'):'')+'</div>':''),
      ...result(s.searched?(s.vegetarian?'The filter narrowed the collection.':'Both similar recipes were returned.'):'Choose which records can match.',
        'A vector database finds similar stored number lists and returns their items with useful details. A category filter narrows the eligible records; it does not write the final answer.')
    })
  },
  mcp:{
    title:'Connect a tool and control its access',
    instruction:'Connect the shared plug, allow read-only access, then try a tool. A connection alone is not permission.',
    initial:()=>({connected:false,called:false,allowed:false,tool:'recipes'}),
    controls:()=>button('connect','Connect the compatible tool')+check('allow','Allow read-only access')+select('tool','Available tool',[['recipes','Recipe search'],['calendar','Read calendar']])+button('call','Call the selected tool'),
    act:(s,a,c)=>{if(a==='connect'){s.connected=true;s.called=false;}if(a==='call'){s.called=true;s.allowed=c.allow;s.tool=c.tool;}},
    view:s=>({
      stage:flow(card('Shared connection',s.connected?'Compatible tool connected':'Not connected'),card('Allowed access',s.called?(s.allowed?'Read-only access allowed':'Access not allowed'):'Choose permission'),card('Tool result',!s.called?'No call made':!s.connected?'Connect the tool first':!s.allowed?'Permission denied':s.tool==='recipes'?'Tomato soup recipe':'Example: appointment at 10:00','','hands-on-card-accent')),
      ...result(s.called&&s.connected&&s.allowed?'The allowed tool returned a result.':s.called?'A tool call needs both connection and permission.':'The same connection rules can serve different tools.',
        'MCP supplies shared message rules for compatible AI apps and tools. The surrounding app still decides which tools can be used and which data they may read.')
    })
  },
  agents:{
    title:'Choose steps toward a dinner plan',
    instruction:'Find the soup recipe, check its ingredients, then finish the shopping list. Tool actions are limited to three.',
    initial:()=>({steps:0,found:false,checked:false,finished:false,last:'Choose a first step.'}),
    controls:()=>button('search','Search the soup recipe')+button('ingredients','Check the ingredients')+button('finish','Finish the answer'),
    act:(s,a)=>{
      if(s.finished)return;
      if(a==='finish'){s.finished=true;s.last=s.checked?'Shopping list: tomatoes, onion, stock.':s.found?'Recipe found; ingredients were not checked.':'No source was found for the shopping list.';return;}
      if(s.steps>=3)return;
      if(a==='search'){s.steps++;s.found=true;s.last='Found the example tomato-soup recipe.';}
      if(a==='ingredients'){s.steps++;if(s.found){s.checked=true;s.last='Ingredients checked: tomatoes, onion, stock.';}else{s.last='No recipe to check yet. Search first.';}}
    },
    sync:(r,s)=>{disable(r,'search',s.finished||s.steps>=3);disable(r,'ingredients',s.finished||s.steps>=3);disable(r,'finish',s.finished);},
    view:s=>({
      stage:flow(card('Goal','Draft a soup shopping list'),card('Tool actions',s.steps+' of 3 used',s.found?'Recipe found':'Recipe not found'),card('Current result',s.last,s.finished?'Finished':s.steps>=3?'Limit reached: finish with what is known':'Choose the next step','hands-on-card-accent')),
      ...result(s.finished?'The agent must finish honestly.':s.steps>=3?'The tool limit stops repeated actions.':'Each result informs the next step.',
        'You are choosing steps for this sample agent. A real agent uses a model to choose among allowed actions, reads their results, and finishes or stops within the app’s limits.')
    })
  },
  finetuning:{
    title:'Practise a reply style, then test a new case',
    instruction:'Choose a style and train the sample model on examples. Then test a question it did not practise.',
    initial:()=>({style:'original',trained:false,tested:false}),
    controls:()=>select('style','Desired reply style',[['short','Short and clear'],['friendly','Warm and friendly']])+button('train','Train on the examples')+button('test','Test a new question'),
    act:(s,a,c)=>{if(a==='train'){s.style=c.style;s.trained=true;s.tested=false;}if(a==='test')s.tested=true;},
    view:s=>({
      stage:flow(card('Practice example','Where is my receipt?','Sample reply: Check your email.'),card('Learned style',s.trained?s.style==='short'?'Short and clear':'Warm and friendly':'Original style'),card('New test question','Where do I check my order?',s.tested?(s.style==='short'?'Open the Orders page.':s.style==='friendly'?'Happy to help! You can check it on the Orders page.':'To find your order information, please navigate to the page that lists orders in your account.'):'Not tested yet','hands-on-card-accent')),
      ...result(s.tested?'Compare the reply on a new case.':s.trained?'The sample response style changed.':'Extra practice can adapt behaviour.',
        'These are prepared examples from a fictional shop. Fine-tuning changes learned settings through additional training. Testing a new question checks more than memorizing a practice answer.')
    })
  },
  git:{
    title:'Save a change on a separate branch',
    instruction:'Try another button colour on the experiment branch. Save it, compare it with main, then merge when ready.',
    initial:()=>({branch:'main',main:'coral',experiment:null,commits:1}),
    controls:()=>select('branch','Working branch',[['main','Main'],['experiment','Experiment']])+select('colour','New button colour',[['coral','Coral'],['mint','Mint'],['lilac','Lilac']])+button('save','Save a commit')+button('merge','Merge experiment into main'),
    act:(s,a,c)=>{
      if(a==='change'&&c.branch!==s.branch){s.branch=c.branch;if(s.branch==='experiment'&&s.experiment===null)s.experiment=s.main;}
      if(a==='save'){s.branch=c.branch;if(s.branch==='experiment')s.experiment=c.colour;else s.main=c.colour;s.commits++;}
      if(a==='merge'&&s.experiment!==null){s.main=s.experiment;s.commits++;}
    },
    sync:(r,s)=>disable(r,'merge',s.experiment===null),
    view:s=>({
      stage:flow(card('Main version',s.main+' button','Working version'),card('Experiment',s.experiment===null?'No branch yet':s.experiment+' button','Separate line of work'),card('Recorded history',s.commits+' commits','Current branch: '+s.branch,'hands-on-card-accent'))+'<div class="hands-on-colour-comparison"><span class="hands-on-sample-button colour-'+s.main+'">Main button</span><span class="hands-on-sample-button colour-'+(s.experiment||s.main)+'">Experiment button</span></div>',
      ...result('An experiment can stay separate until you combine it.',
        'A commit records a project version. A branch gives a change its own line of work, and a merge combines changes. This simulation records only the example button colour.')
    })
  },
  github:{
    title:'Upload a proposal and review it',
    instruction:'Push a colour proposal, approve it in review, then merge it into the online project.',
    initial:()=>({proposal:null,approved:false,main:'coral',merged:false}),
    controls:()=>select('colour','Proposed button colour',[['mint','Mint'],['lilac','Lilac'],['coral','Coral']])+button('push','Push the proposal')+button('approve','Approve the review')+button('merge','Merge the accepted change'),
    act:(s,a,c)=>{if(a==='push'){s.proposal=c.colour;s.approved=false;s.merged=false;}if(a==='approve'&&s.proposal)s.approved=true;if(a==='merge'&&s.approved){s.main=s.proposal;s.merged=true;}},
    sync:(r,s)=>{disable(r,'approve',!s.proposal||s.approved);disable(r,'merge',!s.approved||s.merged);},
    view:s=>({
      stage:flow(card('Online proposal',s.proposal?s.proposal+' button':'Nothing uploaded'),card('Review',s.approved?'Approved':'Not approved'),card('Online main',s.main+' button',s.merged?'Accepted change combined':'Original version','hands-on-card-accent')),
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
      stage:flow(card('Source files','Website project'),card('Prepared version',s.built?'Files prepared':'Not built yet'),card('Hosting',s.published?'Sample version published':'Not published','','hands-on-card-accent'))+(s.device?'<div class="hands-on-device '+s.device+'"><strong>Recipe website</strong><span>Opened in the '+s.device+' preview</span><p>Tomato soup · Your shopping list</p></div>':''),
      ...result(s.device?'A published version can be opened on different devices.':s.published?'The sample version has an online home.':s.built?'Prepared files are ready to publish.':'Preparing files comes before publishing.',
        'This is a hosting simulation. Vercel can prepare and host an authorized project at a real web address. A successful local build alone does not prove that its public address works.')
    })
  }
};

Object.assign(instructions,{
 frontend:{
  title:'Choose at the café counter',
  instruction:'Choose soup or toast from the menu, then put that choice on your visible order.',
  initial:()=>({selected:'soup',order:null}),
  controls:()=>select('item','Café menu',[['soup','Soup'],['toast','Toast']])+button('choose','Choose this item'),
  act:(s,a,c)=>{if(a==='choose'){s.selected=c.item;s.order=c.item;}},
  view:s=>({
   stage:'<div class="hands-on-cafe-menu"><span class="hands-on-cafe-sign">CAFÉ MENU</span><div><strong>Soup</strong><strong>Toast</strong></div><p>Your visible order: <b>'+escape(s.order===null?'Nothing selected':s.order==='soup'?'Soup selected':'Toast selected')+'</b></p></div>',
   ...result(s.order?'Your screen shows your choice.':'You are looking at the frontend.',
    'The frontend is the part you see and interact with: menu, buttons, and order display. Choosing an item updates this visible screen; the kitchen work happens elsewhere.')
  })
 },
 backend:{
  title:'Prepare the order behind the counter',
  instruction:'Send a soup order to the kitchen. Check what happens when the ingredients are unavailable.',
  initial:()=>({sent:false,prepared:false,available:true}),
  controls:()=>check('ingredients','Soup ingredients available',true)+button('prepare','Send soup to the kitchen'),
  act:(s,a,c)=>{if(a==='prepare'){s.sent=true;s.available=c.ingredients;s.prepared=c.ingredients;}},
  view:s=>({
   stage:flow(card('Incoming order','Soup'),card('Kitchen work',!s.sent?'Not started':s.available?'Ingredients checked; soup prepared':'Ingredients missing'),card('Returned result',!s.sent?'Waiting':s.prepared?'Soup ready':'Cannot prepare this order','','hands-on-card-accent')),
   ...result(!s.sent?'The counter sends a request.':s.prepared?'The work behind the counter finished.':'The backend returned a problem.',
    'Backend code handles work behind the visible app: checks, preparation, and access to saved information. It returns a result or an error for the frontend to show.')
  })
 },
 server:{
  title:'Ask another computer for a page',
  instruction:'Request the menu page. Turn the server off and compare the browser’s result.',
  initial:()=>({asked:false,online:true}),
  controls:()=>check('online','Server running',true)+button('request','Request the menu page'),
  act:(s,a,c)=>{if(a==='request'){s.asked=true;s.online=c.online;}},
  view:s=>({
   stage:flow(card('Browser request',s.asked?'Send: menu page':'Not sent'),card('Server software',s.online?'Receives requests':'Stopped'),card('Browser result',!s.asked?'Waiting':s.online?'MENU PAGE: Soup / Toast':'No page received','','hands-on-card-accent')),
   ...result(!s.asked?'The browser needs a reply.':s.online?'The server sent the requested page.':'The server is unavailable.',
    'A server is software that receives requests and sends replies, often on another computer. The waiter comparison shows carrying a request and response; being a server does not mean it must be the kitchen or database.')
  })
 },
 database:{
  title:'Save a recipe and read it later',
  instruction:'Save the tomato-soup record, then retrieve it by title. Changing the form alone does not change the saved record.',
  initial:()=>({records:{},action:null,title:'',saved:null,error:null}),
  controls:()=>input('title','Recipe title','Tomato soup')+input('minutes','Simmering minutes','20')+button('save','Save this recipe')+button('fetch','Find the saved recipe'),
  act:(s,a,c)=>{
   if(a==='save'||a==='fetch'){s.action=a;s.title=c.title.trim();s.error=null;s.saved=null;
    const key=s.title.toLowerCase();
    if(a==='save'){
     const minutes=Number(c.minutes);
     if(!key||!Number.isInteger(minutes)||minutes<1||minutes>240)s.error='Use a title and a whole number from 1 to 240.';
     else{s.records[key]={title:s.title,minutes};s.saved=s.records[key];}
    }else{s.saved=s.records[key]||null;}
   }
  },
  view:s=>({
   stage:'<div class="hands-on-recipe-cabinet"><span>Saved recipe cabinet · '+Object.keys(s.records).length+' records</span>'+list(Object.values(s.records).map(r=>r.title+' — '+r.minutes+' minutes'))+'</div>'+flow(card('Form',s.title||'Tomato soup'),card('Operation',s.action==='save'?'Save record':s.action==='fetch'?'Find by title':'Choose save or find'),card('Result',s.error||(!s.action?'No operation yet':s.saved?(s.action==='save'?'Saved: ':'Retrieved: ')+s.saved.minutes+' minutes':'No saved recipe with that title'),'','hands-on-card-accent')),
   ...result(s.error?'The record needs valid details.':s.action==='save'&&s.saved?'The database stored the record.':s.action==='fetch'&&s.saved?'You read the previously saved record.':s.action==='fetch'?'Nothing matched that title.':'Try finding before saving.',
    'A database stores organized information so programs can find and update it later. This example looks up an exact recipe title. Editing the form does not overwrite the record until you choose Save.')
  })
 },
 cloud:{
  title:'Open one album on another device',
  instruction:'Save the example apple photo to remote computers. Then open the same album from a phone.',
  initial:()=>({saved:false,opened:false,error:null}),
  controls:()=>check('network','Network connection available',true)+button('upload','Save from the laptop')+button('open','Open on the phone'),
  act:(s,a,c)=>{if(a==='upload'||a==='open'){s.error=null;if(!c.network){s.error='No network connection';s.opened=false;}
   else if(a==='upload'){s.saved=true;}
   else if(!s.saved)s.error='Save a photo to the remote album first';
   else s.opened=true;
  }},
  view:s=>({
   stage:'<div class="hands-on-cloud-album"><div class="hands-on-album-device"><strong>Laptop</strong><span class="hands-on-apple" role="img" aria-label="Apple photograph example"><i></i></span></div><div class="hands-on-remote-machines"><strong>Remote computers</strong><span></span><span></span><span></span><p>'+escape(s.saved?'Private example album saved':'No photo saved yet')+'</p></div><div class="hands-on-album-device"><strong>Phone</strong>'+(s.opened?'<span class="hands-on-apple" role="img" aria-label="The same apple photograph example"><i></i></span>':'<p>Album not opened</p>')+'</div></div>',
   ...result(s.error|| (s.opened?'Both devices can use the same remotely saved photo.':s.saved?'The remote computers hold the photo.':'The photo starts on the laptop.'),
    'Cloud services run on real computers reached over a network. A second device asks those computers for the same album. The cloud is not weather, and access still needs permission; this private sample sends no real photo.')
  })
 },
 'frontier-model':{
  title:'Test a moving capability boundary',
  instruction:'Run prepared challenge tests on two sample models. Then try a new, unverified case.',
  initial:()=>({model:'earlier',task:'plan',tested:{earlier:{},newer:{}},unverified:false}),
  controls:()=>select('model','Sample model',[['earlier','Earlier sample'],['newer','Newer sample']])+select('task','Challenge',[['plan','PLAN: follow a set of rules'],['explain','EXPLAIN: explain a difficult idea'],['check','CHECK: spot a subtle mistake']])+button('test','Run and check this task')+button('newcase','Try an unverified case'),
  act:(s,a,c)=>{if(a==='test'){s.model=c.model;s.task=c.task;s.unverified=false;s.tested[c.model][c.task]=c.model==='newer'||c.task!=='check';}if(a==='newcase')s.unverified=true;},
  view:s=>{
   const counts=Object.fromEntries(Object.entries(s.tested).map(([model,tests])=>[model,Object.values(tests).filter(Boolean).length]));
   const leader=counts.earlier===counts.newer?'No lead on checked tasks':counts.newer>counts.earlier?'Newer sample leads checked tasks':'Earlier sample leads checked tasks';
   return {
    stage:'<div class="hands-on-challenge-grid">'+['plan','explain','check'].map(task=>card(task.toUpperCase(),'Earlier: '+(s.tested.earlier[task]===undefined?'not checked':s.tested.earlier[task]?'passed':'missed'),'Newer: '+(s.tested.newer[task]===undefined?'not checked':s.tested.newer[task]?'passed':'missed'))).join('')+'</div>'+card('Observed capability boundary',leader,'Checked passes: earlier '+counts.earlier+' / newer '+counts.newer,'hands-on-card-accent'),
    ...result(s.unverified?'The new case is not verified.':leader,
     'Frontier describes a leading capability boundary at a given time and on particular tasks. These invented samples show how tested capabilities can improve. They do not rank real brands, prove perfection, or guarantee success on a new question.')
   };
  }
 },
 multimodal:{
  title:'Combine supported kinds of input',
  instruction:'Ask What is this? Add an apple picture or the prepared audio phrase, then compare a compatible model with a text-only model.',
  initial:()=>({sent:false,photo:false,audio:false,compatible:true}),
  controls:()=>check('photo','Include the apple photo')+check('audio','Include audio: “This apple”')+select('model','Model supports',[['mixed','Text, images, and audio'],['text','Text only']])+button('inspect','Use these inputs'),
  act:(s,a,c)=>{if(a==='inspect'){s.sent=true;s.photo=c.photo;s.audio=c.audio;s.compatible=c.model==='mixed';}},
  view:s=>{
   const incompatible=s.sent&&!s.compatible&&(s.photo||s.audio),answer=!s.sent?'Not sent':incompatible?'Unsupported input format':s.photo||s.audio?'Apple — check against the inputs':'Need a picture or description';
   return {
    stage:flow(card('Text','What is this?'),card('Other inputs',[s.photo?'Apple photo':null,s.audio?'Audio: This apple':null].filter(Boolean).join(' + ')||'No photo or audio'),card('Example reply',answer,'','hands-on-card-accent'))+(s.photo?'<span class="hands-on-apple" role="img" aria-label="Apple photograph example"><i></i></span>':''),
    ...result(incompatible?'This model cannot use the selected formats.':s.sent?'The supplied information changes the reply.':'Choose the information to provide.',
     'Multimodal models can use more than one kind of information, such as text and pictures. Supported formats depend on the model. Recognizing an apple here is a prepared example; real replies still need checking.')
   };
  }
 },
 'open-weights':{
  title:'Use published model numbers under a licence',
  instruction:'Get the sample model files, read their licence, and check whether your planned use is allowed.',
  initial:()=>({downloaded:false,read:false,ran:false,error:null}),
  controls:()=>select('purpose','Your planned use',[['personal','Personal learning'],['commercial','Commercial product']])+check('computer','Suitable computer and model software available',true)+button('download','Get the published files')+button('licence','Read the sample licence')+button('run','Try running the sample'),
  act:(s,a,c)=>{if(a==='change')return;s.error=null;if(a==='download')s.downloaded=true;if(a==='licence')s.read=true;if(a==='run'){
   s.ran=false;
   if(!s.downloaded)s.error='Get the model files first';
   else if(!s.read)s.error='Read the licence first';
   else if(c.purpose==='commercial')s.error='Sample licence does not allow commercial use';
   else if(!c.computer)s.error='A suitable computer and model software are needed';
   else s.ran=true;
  }},
  view:s=>({
   stage:flow(card('Model files',s.downloaded?'Learned numbers downloaded':'Not downloaded','Example numbers: 0.8, 0.2, −0.1'),card('Sample licence',s.read?'Personal learning allowed; commercial use not allowed':'Not read'),card('Your computer',s.ran?'Prepared model reply: Apple':s.error||'Not running','','hands-on-card-accent')),
   ...result(s.error|| (s.ran?'The permitted sample use can run locally.':s.read?'The licence has conditions.':'Published weights are learned model numbers.'),
    'Open weights means the trained number files are available. It does not automatically supply training data or source code, grant every use, or make a model easy to run. Real licences and computing requirements vary; this licence is an invented example.')
  })
 },
 parameters:{
  title:'Separate using numbers from changing them',
  instruction:'Run a prediction using learned numbers. Then train on the labelled apple example and compare what changed.',
  initial:()=>({numbers:[0.4,0.7,-0.2],predictions:0,trains:0,last:null}),
  controls:()=>button('predict','Predict from the apple photo')+button('train','Train with the labelled apple example'),
  act:(s,a)=>{if(a==='predict'){s.predictions++;s.last='prediction';}if(a==='train'){s.trains++;s.numbers=s.numbers.map((n,i)=>Number((n+[.1,-.05,.02][i]).toFixed(2)));s.last='training';}},
  view:s=>({
   stage:'<div class="hands-on-parameter-row">'+s.numbers.map((n,i)=>card('Illustrative parameter '+(i+1),n.toFixed(2))).join('')+'</div>'+flow(card('New information','Apple photo'),card('Use of model',s.predictions+' predictions made'),card('Learning',s.trains+' training updates','','hands-on-card-accent')),
   ...result(s.last==='prediction'?'Prediction: Apple. The numbers stayed the same.':s.last==='training'?'Training changed the learned numbers.':'A model starts with learned numbers.',
    'Parameters are numbers learned during training. Normal inference uses them without changing them; training updates them. These three values are a small comparison, not a real model or hand-written rules for recognizing fruit.')
  })
 },
 hallucinations:{
  title:'Check confidence against the source',
  instruction:'Compare a confident five-minute claim with the saved twenty-minute recipe. Then try the matching answer.',
  initial:()=>({answer:'five',checked:false}),
  controls:()=>select('answer','Prepared answer',[['five','Confident claim: “Definitely 5 minutes”'],['twenty','Source-based reply: “The recipe says 20 minutes”']])+button('verify','Compare with the recipe'),
  act:(s,a,c)=>{if(a==='change'){s.answer=c.answer;s.checked=false;}if(a==='verify'){s.answer=c.answer;s.checked=true;}},
  view:s=>({
   stage:flow(card('Example recipe source','Simmer for 20 minutes','Saved tomato-soup record'),card('Prepared answer',s.answer==='five'?'Definitely 5 minutes':'The recipe says 20 minutes'),card('Source check',!s.checked?'Not checked':s.answer==='five'?'Mismatch: 5 is not 20':'Matches this source','','hands-on-card-accent')),
   ...result(!s.checked?'Confident wording is not a fact check.':s.answer==='five'?'The confident answer conflicts with the recipe.':'This claim matches the saved recipe.',
    'A hallucination is generated information that is wrong or unsupported while sounding plausible. Checking the original source exposes this mismatch. A model can be confident and still wrong; matching one source checks this claim, not every possible claim.')
  })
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
  {id:'javascript',steps:[clickCase('ring','Ding!')]},
  {id:'nodejs',steps:[clickCase('read','Waiting for the saved list'),clickCase('other','1 requests handled'),clickCase('ready','Saved list received')]},
  {id:'threejs',steps:[{action:'range',selector:'[data-activity-control="angle"]',value:'45',expect:'turned 45°'},checkCase('light',false,'light off')]},
  {id:'react',steps:[clickCase('apples','1 items'),clickCase('bread','2 items')]},
  {id:'nextjs',steps:[clickCase('recipes','Tomato soup recipe'),clickCase('shopping','Your shopping list')]},
  {id:'typescript',steps:[selectCase('value','quoted','Choose a value'),clickCase('check','Wrong kind of value')]},
  {id:'python',steps:[clickCase('run','3 sections collected')]},
  {id:'fastapi',steps:[clickCase('send','Required detail present'),clickCase('empty','Question is missing')]},
  {id:'api',steps:[clickCase('order','Tomato soup'),clickCase('unavailable','Item not offered')]},
  {id:'sdk',steps:[clickCase('call','Tomato soup returned'),checkCase('service',false,'Tomato soup returned'),clickCase('call','Service is not running')]},
  {id:'pytorch',steps:[clickCase('test','Guessed dog — incorrect'),clickCase('feedback','50/100'),clickCase('feedback','65/100'),clickCase('test','Guessed cat — correct')]},
  {id:'ollama',steps:[clickCase('ask','Model needs installing'),clickCase('install','Downloaded and ready'),clickCase('ask','Prepared example reply')]},
  {id:'llm',steps:[clickCase('warm','a wonderful day'),clickCase('calm','with time for yourself'),clickCase('warm','with people you love.')]},
  {id:'tokens',steps:[clickCase('split','This example uses five pieces'),clickCase('labels','Example ID 5')]},
  {id:'context',steps:[clickCase('useful','The reply still fits'),clickCase('extra','The reply still fits'),clickCase('extra','Extra pages crowded out the reply'),clickCase('remove','The reply still fits')]},
  {id:'inference',steps:[clickCase('use','Apple'),selectCase('picture','flower','Apple'),clickCase('use','Flower')]},
  {id:'rag',steps:[clickCase('alone','I do not have this recipe'),clickCase('lookup','The recipe says 15 minutes')]},
  {id:'embeddings',steps:[selectCase('query','garden','[0.1, 0.9, 0.1]'),selectCase('query','dinner','[0.9, 0.1, 0.1]')]},
  {id:'vector-db',steps:[clickCase('search','2 matching recipes'),checkCase('vegetarian',true,'2 matching recipes'),clickCase('search','1 matching recipe')]},
  {id:'mcp',steps:[clickCase('call','Connect the tool first'),clickCase('connect','Compatible tool connected'),clickCase('call','Permission denied'),checkCase('allow',true,'Permission denied'),clickCase('call','Tomato soup recipe')]},
  {id:'agents',steps:[clickCase('search','Found the example tomato-soup recipe'),clickCase('ingredients','Ingredients checked'),clickCase('finish','Shopping list: tomatoes, onion, stock'),clickCase('reset','0 of 3 used'),clickCase('search','1 of 3 used'),clickCase('search','2 of 3 used'),clickCase('search','Limit reached'),clickCase('finish','ingredients were not checked')]},
  {id:'finetuning',steps:[clickCase('train','Short and clear'),clickCase('test','Open the Orders page.')]},
  {id:'git',steps:[selectCase('branch','experiment','Separate line of work'),selectCase('colour','mint','coral button'),clickCase('save','mint button'),clickCase('merge','3 commits')]},
  {id:'github',steps:[clickCase('push','mint button'),clickCase('approve','Approved'),clickCase('merge','Accepted change combined')]},
  {id:'npm',steps:[clickCase('build','Required tool missing'),clickCase('install','Three.js, Build tool'),clickCase('build','Website files prepared')]},
  {id:'vercel',steps:[clickCase('build','Files prepared'),clickCase('publish','Sample version published'),clickCase('phone','phone preview')]},
{id:'frontend',steps:[clickCase('choose','Soup selected'),selectCase('item','toast','Soup selected'),clickCase('choose','Toast selected')]},
  {id:'backend',steps:[clickCase('prepare','Soup ready'),checkCase('ingredients',false,'Soup ready'),clickCase('prepare','Cannot prepare this order')]},
  {id:'server',steps:[clickCase('request','MENU PAGE: Soup / Toast'),checkCase('online',false,'MENU PAGE: Soup / Toast'),clickCase('request','No page received')]},
  {id:'database',steps:[clickCase('fetch','No saved recipe'),clickCase('save','Saved: 20 minutes'),{action:'fill',selector:'[data-activity-control="minutes"]',value:'5',expect:'Saved: 20 minutes'},clickCase('fetch','Retrieved: 20 minutes')]},
  {id:'cloud',steps:[clickCase('open','Save a photo'),clickCase('upload','remote computers hold the photo'),clickCase('open','Both devices'),checkCase('network',false,'Both devices'),clickCase('open','No network connection')]},
  {id:'frontier-model',steps:[selectCase('task','check','No lead'),clickCase('test','missed'),selectCase('model','newer','missed'),clickCase('test','Newer sample leads'),clickCase('newcase','new case is not verified')]},
  {id:'multimodal',steps:[clickCase('inspect','Need a picture'),checkCase('photo',true,'Need a picture'),clickCase('inspect','Apple — check'),selectCase('model','text','Apple — check'),clickCase('inspect','Unsupported input format')]},
  {id:'open-weights',steps:[clickCase('run','Get the model files first'),clickCase('download','Learned numbers downloaded'),clickCase('run','Read the licence first'),clickCase('licence','Personal learning allowed'),selectCase('purpose','commercial','Personal learning allowed'),clickCase('run','does not allow commercial'),selectCase('purpose','personal','does not allow commercial'),clickCase('run','Prepared model reply: Apple')]},
  {id:'parameters',steps:[clickCase('predict','numbers stayed the same'),clickCase('train','Training changed'),clickCase('predict','0.50')]},
  {id:'hallucinations',steps:[clickCase('verify','Mismatch: 5 is not 20'),selectCase('answer','twenty','Not checked'),clickCase('verify','Matches this source')]}
]);
