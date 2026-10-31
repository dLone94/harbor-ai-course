const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const yes=value=>value===true;
const oneOf=(value,options,fallback)=>options.includes(value)?value:fallback;
const shortText=(value,fallback='',limit=80)=>typeof value==='string'?value.slice(0,limit):fallback;
const ids=['idea','screen','save','debug','publish'];

// Ignore unknown keys and derive completion from the evidence for each experiment.
// Saving a raw `complete: true` cannot skip a mission's work.
export function sanitizedLabState(id,raw={}){
 const r=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
 if(id==='idea'){const choice=oneOf(r.choice,['none','vague','specific'],'none');return {choice,complete:choice==='specific'}}
 if(id==='screen'){const label=oneOf(r.label,['vague','clear'],'vague'),appearance=oneOf(r.appearance,['subtle','clear'],'subtle');return {label,appearance,added:yes(r.added),complete:label==='clear'&&appearance==='clear'}}
 if(id==='save'){
  const title=shortText(r.title,'Book dentist'),savedTitle=shortText(r.savedTitle).trim(),successSeen=yes(r.successSeen)&&savedTitle.length>0,failureSeen=yes(r.failureSeen);
  return {title,mode:oneOf(r.mode,['success','failure'],'success'),status:oneOf(r.status,['ready','front','api','backend','database','confirmation','success','failure'],'ready'),savedTitle,successSeen,failureSeen,complete:successSeen&&failureSeen};
 }
 if(id==='debug'){
  const testedBroken=yes(r.testedBroken),inspected=testedBroken&&yes(r.inspected),fixed=inspected&&yes(r.fixed),retested=fixed&&yes(r.retested);
  return {testedBroken,inspected,fixed,retested,complete:retested};
 }
 if(id==='publish'){
  const reviewed=yes(r.reviewed),versioned=reviewed&&yes(r.versioned),previewed=versioned&&yes(r.previewed),verified=previewed&&yes(r.verified);
  return {reviewed,versioned,previewed,verified,complete:verified};
 }
 return {complete:false};
}

const button=(action,label,{disabled=false,selected=null,quiet=false}={})=>`<button type="button" class="lab-button${quiet?' lab-button-quiet':''}" data-lab-action="${action}"${disabled?' disabled':''}${selected===null?'':` aria-pressed="${selected}"`}>${label}</button>`;
const badge=(done,text)=>`<span class="lab-evidence ${done?'is-observed':''}"><span aria-hidden="true">${done?'✓':'○'}</span> ${esc(text)}</span>`;
const task=(title,extra='')=>`<div class="lab-task"><span class="lab-task-circle" aria-hidden="true"></span><span>${esc(title)}</span>${extra}</div>`;
const preview=(body,subtitle='TASK ORGANISER')=>`<div class="lab-preview"><div class="lab-preview-bar"><span class="lab-preview-mark" aria-hidden="true">✓</span><span>${subtitle}</span><span class="lab-preview-dots" aria-hidden="true">···</span></div>${body}</div>`;
const completeNotice=state=>state.complete?'<div class="lab-complete" role="status"><strong>Experiment complete.</strong><span>You have seen the important difference. You can keep exploring.</span></div>':'';

function ideaLab(s){
 const specific=s.choice==='specific',vague=s.choice==='vague';
 return `<div class="lab-intro"><p class="lab-eyebrow">Make the request useful</p><h3>Change the request. See the plan change.</h3><p>Choose what you would tell a coding assistant. These are prepared examples, so no message is sent to an AI service.</p></div>
 <div class="lab-choice-grid"><button type="button" class="lab-request-choice" data-lab-action="idea-vague" aria-pressed="${vague}"><span>Vague request</span><strong>“Make me a great task app.”</strong></button><button type="button" class="lab-request-choice" data-lab-action="idea-specific" aria-pressed="${specific}"><span>Specific request</span><strong>“Let me type a task, add it once, and see confirmation. Make the button easy to read on a phone.”</strong></button></div>
 <div class="lab-plan" aria-live="polite"><p class="lab-eyebrow">Prepared assistant response</p>${specific?'<h4>A plan you can check</h4><ol><li>Add one task-name input and a clear <strong>Add task</strong> button.</li><li>Show the new task once, with an honest saved or failed result.</li><li>Test one click, an empty input, and a failed request.</li><li>Check the screen on a phone.</li></ol><p class="lab-result-positive">You gave the helper visible behaviour and a way to check its work.</p>':vague?'<h4>The helper would need more detail</h4><p>“Great” does not say what someone should be able to do.</p><ul><li>Which action should the app support?</li><li>What should happen after a click?</li><li>How will you decide it works?</li></ul><p class="lab-result-caution">The request leaves important choices unresolved.</p>':'<h4>Your request sets the direction</h4><p>Select a request above to reveal its plan. Compare how easy each result would be to test.</p>'}</div>`;
}
function screenLab(s){
 return `<div class="lab-intro"><p class="lab-eyebrow">Make the action obvious</p><h3>Improve a real button in the preview.</h3><p>Choose a clear label and an easier-to-see appearance. Then try the button yourself.</p></div>
 <div class="lab-screen-grid"><div class="lab-settings"><fieldset><legend>What should the button say?</legend><div class="lab-options">${button('screen-vague','Do it',{selected:s.label==='vague',quiet:true})}${button('screen-clear','Add task',{selected:s.label==='clear',quiet:true})}</div></fieldset><fieldset><legend>How should it look?</legend><div class="lab-options">${button('screen-subtle','Small & faint',{selected:s.appearance==='subtle',quiet:true})}${button('screen-readable','Large & clear',{selected:s.appearance==='clear',quiet:true})}</div></fieldset><p class="lab-helper">The practice controls stay accessible. The preview shows the effect of your design choices.</p></div>
 ${preview(`<h4>Today</h4><label class="lab-preview-input-label">Task name</label><div class="lab-preview-input">Book dentist</div><button type="button" data-lab-action="screen-try" class="lab-preview-add ${s.appearance==='clear'?'is-clear':'is-subtle'}">${s.label==='clear'?'Add task':'Do it'}</button><div class="lab-preview-list" aria-live="polite">${s.added?task('Book dentist'):'<p class="lab-empty">Your new task will appear here.</p>'}</div>`)}</div>
 <p class="lab-result ${s.complete?'lab-result-positive':''}" aria-live="polite">${s.complete?'The label names the action, and the larger high-contrast button is easier to find.':s.label==='clear'?'The label is clear. Now make the button easier to see.':s.appearance==='clear'?'The button is easier to see. Now give it a label that explains the action.':'“Do it” gives little guidance, and the faint treatment is easy to miss.'}</p>`;
}
const flow=['front','api','backend','database','confirmation'];
const flowNames=['Your screen','API request','Backend check','Database','Confirmation'];
const busy=s=>flow.includes(s.status);
function saveLab(s){
 const active=flow.indexOf(s.status),error=s.status==='failure',done=s.status==='success';
 const result=error?'Not saved. The backend rejected an empty title, so the database was not changed.':done?`Saved: “${s.savedTitle}”. The confirmation follows a successful save.`:busy(s)?'Follow the request. The app is waiting for a result.':'Try a valid title and a missing title. A click alone is not proof that saving worked.';
 return `<div class="lab-intro"><p class="lab-eyebrow">Follow a real state change</p><h3>Save a task. Then try a failed request.</h3><p>This prepared simulation represents an app with a shared backend and database. It makes no network request and does not create a real database.</p></div>
 <div class="lab-save-form"><label for="lab-task-title">Task name<input id="lab-task-title" data-lab-field="title" maxlength="80" value="${esc(s.title)}"${busy(s)?' disabled':''}></label><fieldset><legend>Prepared request</legend><div class="lab-options">${button('save-working','Valid title',{selected:s.mode==='success',quiet:true,disabled:busy(s)})}${button('save-failing','Missing title',{selected:s.mode==='failure',quiet:true,disabled:busy(s)})}</div></fieldset>${button('save-run',busy(s)?'Following the request…':'Save task',{disabled:busy(s)})}</div>
 <ol class="lab-flow" aria-label="Request journey">${flow.map((key,i)=>`<li class="${active===i?'is-current ':''}${done||(active>i)||(error&&i<2)?'is-passed ':''}${error&&i===2?'is-failed ':''}"><span class="lab-flow-number" aria-hidden="true">${done||(active>i)||(error&&i<2)?'✓':error&&i===2?'!':i+1}</span><strong>${flowNames[i]}</strong><span class="lab-flow-detail">${['You press Save','Send the task','Check the title','Store the record','Report the result'][i]}</span></li>`).join('')}</ol>
 <div class="lab-result ${error?'lab-result-error':done?'lab-result-positive':''}" role="status"><strong>${done?'Saved':error?'Not saved':busy(s)?'Request in progress':'Ready to try'}</strong><p>${esc(result)}</p>${error?button('save-retry','Retry with a valid title',{quiet:true}):''}</div>
 <div class="lab-record"><span class="lab-eyebrow">Record held by this simulation</span>${s.savedTitle?task(s.savedTitle,'<span class="lab-record-id">task-1</span>'):'<p class="lab-empty">No saved task yet.</p>'}</div>
 <div class="lab-evidence-row">${badge(s.successSeen,'Successful save observed')}${badge(s.failureSeen,'Failed request observed')}</div>`;
}
function debugLab(s){
 const failed=s.testedBroken&&!s.retested;
 return `<div class="lab-intro"><p class="lab-eyebrow">Use evidence to fix a bug</p><h3>One click should add one task.</h3><p>The prepared app has a duplicate call in its Add handler. Run the test, inspect the proposed change, apply it, and test again.</p></div>
 <div class="lab-debug-grid">${preview(`<h4>One test click</h4><div class="lab-preview-list">${s.retested?task('Book dentist'):s.testedBroken?task('Book dentist')+task('Book dentist'):'<p class="lab-empty">Run the test to see what one click does.</p>'}</div>`)}<div class="lab-test-result ${s.retested?'is-pass':failed?'is-fail':''}" aria-live="polite"><p class="lab-eyebrow">Test evidence</p><h4>${s.retested?'PASS':failed?'FAIL':'Not run yet'}</h4><dl><div><dt>Expected</dt><dd>1 task</dd></div><div><dt>Observed</dt><dd>${s.retested?'1 task':s.testedBroken?'2 tasks':'Waiting for the test'}</dd></div></dl><p>${s.retested?'The new test confirms one task was added.':s.fixed?'The code is changed. The previous failed result still stands until you rerun the test.':failed?'Two tasks appeared from one click. Use this failure to investigate.':'A test checks the outcome, not whether the helper sounds confident.'}</p></div></div>
 <div class="lab-sequence-actions">${button('debug-test','1. Run the test',{disabled:s.testedBroken})}${button('debug-inspect','2. Inspect the change',{disabled:!s.testedBroken||s.inspected})}${button('debug-fix','3. Apply the fix',{disabled:!s.inspected||s.fixed})}${button('debug-retest','4. Run the test again',{disabled:!s.fixed||s.retested})}</div>
 ${s.inspected?`<section class="lab-diff"><h4>${s.fixed?'Applied change':'Proposed change — inspect before applying'}</h4><div class="lab-diff-grid"><div><span class="lab-eyebrow">Before: handler calls twice</span><code>addTask(title);<br>addTask(title);</code></div><div><span class="lab-eyebrow">After: keep one call</span><code>addTask(title);</code></div></div><p>${s.retested?'The duplicate call is removed, and the new test passed.':s.fixed?'The duplicate call is removed. Now rerun the test.':'Remove the second call; keep the task input and the rest of the screen.'}</p></section>`:''}
 <p class="lab-helper">This changes the app’s code. It does not retrain the coding assistant’s model.</p>`;
}
function publishLab(s){
 return `<div class="lab-intro"><p class="lab-eyebrow">Finish with a checked result</p><h3>Review, record, preview, verify.</h3><p>This is a deployment rehearsal inside the course. The address below is a simulated example, not a published website.</p></div>
 <ol class="lab-publish-list"><li class="${s.reviewed?'is-done':''}"><span class="lab-publish-number">${s.reviewed?'✓':'1'}</span><div><h4>Review the change</h4><p>Check the clearer button and the repaired one-click handler.</p>${button('publish-review',s.reviewed?'Changes reviewed':'Review the diff',{disabled:s.reviewed,quiet:true})}</div></li><li class="${s.versioned?'is-done':''}"><span class="lab-publish-number">${s.versioned?'✓':'2'}</span><div><h4>Record a version</h4><p>Keep a named checkpoint of the reviewed code.</p>${button('publish-record',s.versioned?'Version recorded':'Record “Clear task button”',{disabled:!s.reviewed||s.versioned,quiet:true})}</div></li><li class="${s.previewed?'is-done':''}"><span class="lab-publish-number">${s.previewed?'✓':'3'}</span><div><h4>Open a deployment preview</h4><p>A prepared preview is available only after the version is recorded.</p>${button('publish-preview',s.previewed?'Simulated preview open':'Open simulated preview',{disabled:!s.versioned||s.previewed,quiet:true})}</div></li><li class="${s.verified?'is-done':''}"><span class="lab-publish-number">${s.verified?'✓':'4'}</span><div><h4>Verify the preview</h4><p>Open its screen and check that Add task creates one task.</p>${button('publish-verify',s.verified?'Preview checked':'Verify this preview',{disabled:!s.previewed||s.verified,quiet:true})}</div></li></ol>
 ${s.reviewed?'<div class="lab-review-note"><strong>Reviewed difference</strong><span>“Do it” → “Add task”</span><span>Two addTask calls → one call</span></div>':''}
 ${s.previewed?`<section class="lab-deployment-preview"><p class="lab-eyebrow">Simulated address · stays inside this lesson</p><code class="lab-simulated-url">https://preview.example/task-organiser</code>${preview(`<h4>Task organiser</h4><div class="lab-preview-input">${s.verified?'Test task':'Ready for a test task'}</div><div class="lab-preview-list">${s.verified?task('Test task'):'<p class="lab-empty">Choose Verify this preview to try one Add task action.</p>'}</div>`)}</section>`:''}
 <div class="lab-result ${s.verified?'lab-result-positive':''}" aria-live="polite">${s.verified?'<strong>Prepared preview verified.</strong><p>The simulated address opened the expected screen and one test action produced one task. A real deployment would need the same check at its actual public address.</p>':'<strong>A prepared address is not proof that a real site works.</strong><p>Verification comes after opening and testing the result.</p>'}</div>`;
}
const renderers={idea:ideaLab,screen:screenLab,save:saveLab,debug:debugLab,publish:publishLab};

export function labMarkup(missionId,savedExperiment={}){
 if(!ids.includes(missionId))return '<section class="project-lab"><p>This experiment is unavailable.</p></section>';
 const state=sanitizedLabState(missionId,savedExperiment);
 return `<section class="project-lab" data-lab-mission="${missionId}" data-lab-complete="${state.complete}">${renderers[missionId](state)}${completeNotice(state)}<div class="lab-footer"><p>Prepared, interactive example. No AI service is called.</p>${button('reset','Reset experiment',{quiet:true})}</div></section>`;
}

export function mountLab(host,missionId,{saved={},onChange=()=>{},onComplete=()=>{},reduced=()=>false}={}){
 if(!ids.includes(missionId)){host.innerHTML=labMarkup(missionId);return {dispose(){host.innerHTML=''}}}
 let state=sanitizedLabState(missionId,saved),disposed=false,notified=false;
 const timers=new Set();
 if(missionId==='save'&&busy(state))state.status='ready';
 const nextAction={'debug-test':'debug-inspect','debug-inspect':'debug-fix','debug-fix':'debug-retest','debug-retest':'reset','publish-review':'publish-record','publish-record':'publish-preview','publish-preview':'publish-verify','publish-verify':'reset'};
 // A control can be disabled or replaced while a request runs; return focus to it once it is usable again.
 const fallbackFocus={'save-retry':'save-run'};let pendingFocus=null;
 const render=()=>{
  if(disposed)return;
  const focusLost=!document.activeElement||document.activeElement===document.body;
  const wanted=(host.contains(document.activeElement)?document.activeElement?.dataset.labAction:null)||(focusLost?pendingFocus:null);
  host.innerHTML=labMarkup(missionId,state);pendingFocus=null;
  if(wanted){let target=host.querySelector('[data-lab-action="'+wanted+'"]')||host.querySelector('[data-lab-action="'+fallbackFocus[wanted]+'"]');if(target?.disabled&&nextAction[wanted])target=host.querySelector('[data-lab-action="'+nextAction[wanted]+'"]');if(target&&!target.disabled)target.focus({preventScroll:true});else pendingFocus=wanted}
 };
 const notify=()=>{if(disposed)return;state=sanitizedLabState(missionId,state);onChange({...state});if(state.complete&&!notified){notified=true;onComplete()}};
 const update=patch=>{state={...state,...patch};notify();render()};
 const clear=()=>{timers.forEach(clearTimeout);timers.clear()};
 const later=(fn,ms)=>{const timer=setTimeout(()=>{timers.delete(timer);if(!disposed)fn()},ms);timers.add(timer)};
 const runSave=()=>{
  if(busy(state))return;
  const submitted=state.title.trim(),fail=!submitted;
  if(reduced()){update(fail?{status:'failure',failureSeen:true}:{status:'success',savedTitle:submitted,successSeen:true});return}
  update({status:'front'});
  const advance=i=>{
   if(disposed)return;
   if(fail&&i===3){update({status:'failure',failureSeen:true});return}
   if(i>=flow.length){update({status:'success',savedTitle:submitted,successSeen:true});return}
   update({status:flow[i]});later(()=>advance(i+1),reduced()?90:480);
  };
  later(()=>advance(1),reduced()?90:480);
 };
 const click=event=>{
  const el=event.target.closest('[data-lab-action]');if(!el||!host.contains(el)||el.disabled||disposed)return;
  const action=el.dataset.labAction;
  if(action==='reset'){clear();state=sanitizedLabState(missionId);notify();render();return}
  if(missionId==='idea'&&action.startsWith('idea-'))update({choice:action==='idea-specific'?'specific':'vague'});
  if(missionId==='screen'){
   if(action==='screen-vague')update({label:'vague'});
   if(action==='screen-clear')update({label:'clear'});
   if(action==='screen-subtle')update({appearance:'subtle'});
   if(action==='screen-readable')update({appearance:'clear'});
   if(action==='screen-try')update({added:true});
  }
  if(missionId==='save'){
   if(action==='save-working'&&!busy(state))update({mode:'success',title:state.title.trim()||'Book dentist',status:'ready'});
   if(action==='save-failing'&&!busy(state))update({mode:'failure',title:'',status:'ready'});
   if(action==='save-run')runSave();
   if(action==='save-retry'&&!busy(state)){update({mode:'success',title:state.title.trim()||'Book dentist',status:'ready'});runSave()}
  }
  if(missionId==='debug'){
   if(action==='debug-test'&&!state.testedBroken)update({testedBroken:true});
   if(action==='debug-inspect'&&state.testedBroken)update({inspected:true});
   if(action==='debug-fix'&&state.inspected)update({fixed:true});
   if(action==='debug-retest'&&state.fixed)update({retested:true});
  }
  if(missionId==='publish'){
   if(action==='publish-review')update({reviewed:true});
   if(action==='publish-record'&&state.reviewed)update({versioned:true});
   if(action==='publish-preview'&&state.versioned)update({previewed:true});
   if(action==='publish-verify'&&state.previewed)update({verified:true});
  }
 };
 const input=event=>{
  if(missionId!=='save'||event.target.dataset.labField!=='title'||busy(state))return;
  state.title=event.target.value.slice(0,80);state.mode=state.title.trim()?'success':'failure';notify();host.querySelectorAll('[data-lab-action="save-working"],[data-lab-action="save-failing"]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.labAction===(state.mode==='success'?'save-working':'save-failing'))));
 };
 host.addEventListener('click',click);host.addEventListener('input',input);notify();render();
 return {dispose(){disposed=true;clear();host.removeEventListener('click',click);host.removeEventListener('input',input);host.innerHTML=''}};
}
