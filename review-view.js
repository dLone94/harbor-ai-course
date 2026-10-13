import { learningPaths, reviewForPath, reviewLessons } from './learning.js';
import { reviewProgress, score } from './state.js';
const esc = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const feedback = (q,choice) => q.optionFeedback?.[choice] || q.explanation;

export function reviewsMarkup(state) {
  return `<main id="main" class="page exam-page" tabindex="-1"><header class="page-heading"><p class="eyebrow">One path at a time</p><h1>See what you remember.</h1><p>Choose the review that matches what you have learned. Each path has its own questions and saved results.</p></header><div class="review-choices">${['essentials','build-app','all'].map(id=>{
    const info=reviewForPath(id), path=learningPaths.find(p=>p.id===id), progress=reviewProgress(state,id);
    const done=path.lessonIds.filter(lessonId=>state.completed.includes(lessonId)).length;
    const questions=reviewLessons(id), points=score(questions.map(l=>l.exam),progress.answers);
    return `<section class="review-choice"><p class="eyebrow">${id==='all'?'After both paths':id==='essentials'?'01 / AI basics':'02 / App-building tools'}</p><h2>${esc(info.title)}</h2><p>${id==='all'?'Bring both paths together when you are ready.':`Only the ${questions.length} concepts from this path appear here.`}</p><p class="small">${done} of ${questions.length} lessons completed${progress.submitted?` · Last result: ${points} / ${questions.length}`:` · ${Object.keys(progress.answers).length} questions answered`}</p><a class="${id==='all'?'quiet':'primary'}" href="${info.href}">${progress.submitted?'View your result':Object.keys(progress.answers).length?'Continue review':'Start review'} →</a></section>`;
  }).join('')}</div><p class="small">No time limit. Try a review whenever you want; completed lessons are kept if you reset a review.</p></main>`;
}

export function reviewMarkup(id,state) {
  const info=reviewForPath(id), list=reviewLessons(id), exam=reviewProgress(state,id), total=list.length;
  if(exam.submitted) return resultMarkup(id,state);
  const i=exam.index, q=list[i].exam, n=Object.keys(exam.answers).length;
  return `<main id="main" class="page exam-page" tabindex="-1"><a class="back-link" href="#reviews">← Choose a review</a><header class="page-heading"><p class="eyebrow">${id==='all'?'Both learning paths':'Just this learning path'}</p><h1>${esc(info.title)}</h1><p>${total} practical decisions, one for each concept ${id==='all'?'in the full course':'in this path'}. Revisit lessons and come back whenever you like.</p><p class="small">No time limit · saved on this browser · answer every question to see your score</p></header><div class="exam-topline"><strong>${n} of ${total} answered</strong><span data-save-status>Saved on this browser</span></div><progress value="${n}" max="${total}" aria-label="Review questions answered"></progress><details class="exam-index"><summary>Jump to a question <span>${i+1} / ${total}</span></summary><div class="exam-jumps">${list.map((l,j)=>`<button data-exam-jump="${j}" ${j===i?'aria-current="step"':''} class="${exam.answers[j]!==undefined?'answered':''}" aria-label="Question ${j+1}: ${esc(l.title)}${exam.answers[j]!==undefined?', answered':''}">${j+1}</button>`).join('')}</div></details><section class="exam-question"><p class="eyebrow">Question ${i+1} / ${total} <span>· ${esc(list[i].title)}</span></p><fieldset class="question-card"><legend>${esc(q.prompt)}</legend><div class="answer-options">${q.options.map((o,j)=>`<label class="answer-option"><input type="radio" name="exam-answer" value="${j}" ${exam.answers[i]===j?'checked':''}><span>${esc(o)}</span></label>`).join('')}</div></fieldset><div class="exam-navigation"><button id="exam-prev" class="quiet" ${i===0?'disabled':''}>← Previous</button><a class="text-link" href="#lesson/${list[i].id}" data-path="${id}">Revisit this concept</a><button id="exam-next" class="primary" ${i===total-1?'disabled':''}>Next →</button></div></section><div class="exam-submit"><div><strong>${n===total?'Ready to see how you did?':`${total-n} questions left to answer`}</strong><p>You can change any answer before you submit.</p></div><button id="submit-exam" class="primary" ${n===total?'':'disabled'}>See my results →</button></div>${n?'<button id="reset-exam" class="text-button">Clear this review’s answers</button>':''}</main>`;
}

function resultMarkup(id,state) {
  const info=reviewForPath(id), list=reviewLessons(id), exam=reviewProgress(state,id), total=list.length;
  const points=score(list.map(l=>l.exam),exam.answers), percent=Math.round(points/total*100);
  const next=info.nextPathId && learningPaths.find(p=>p.id===info.nextPathId);
  return `<main id="main" class="page exam-page" tabindex="-1"><a class="back-link" href="#reviews">← Choose a review</a><header class="exam-result"><p class="eyebrow">${esc(info.title)}</p><div class="score-circle">${percent}<span>%</span></div><h1>${points===total?'You’ve connected the dots.':percent>=70?'A solid foundation.':'You’ve found your next learning steps.'}</h1><p><strong>${points} / ${total} correct</strong> · Read the feedback, then revisit anything you want to practise.</p><div class="actions"><button class="primary" id="reset-exam">Try this review again</button>${next?`<a class="quiet" href="#lesson/${next.lessonIds[0]}" data-path="${next.id}">Explore the app-building path →</a>`:'<a class="quiet" href="#reviews">Choose another review →</a>'}</div></header><div class="review-header"><h2>Understand your answers.</h2><label><input id="only-missed" type="checkbox"> Show only questions to revisit</label></div><div class="exam-review">${list.map((l,i)=>{
    const q=l.exam,a=exam.answers[i],right=a===q.answer;
    return `<article class="review-card ${right?'passed':'missed'}"><div class="review-top"><span class="eyebrow">${i+1} · ${esc(l.title)}</span><span class="result-tag">${right?'✓ Correct':'↳ Revisit'}</span></div><h3>${esc(q.prompt)}</h3><p class="your-answer"><strong>Your answer:</strong> ${esc(q.options[a])}</p><p>${esc(feedback(q,a))}</p>${!right?`<p class="better-answer"><strong>Better choice:</strong> ${esc(q.options[q.answer])}</p>`:''}<details><summary>See the full explanation</summary><p>${esc(q.explanation)}</p></details><a class="text-link" href="#lesson/${l.id}" data-path="${id}">Revisit ${esc(l.title)} →</a></article>`;
  }).join('')}</div><p id="no-missed" hidden>You answered every question correctly.</p></main>`;
}

export function bindReview(host,{id,state,onSave,onRender,onReset}) {
  const exam=reviewProgress(state,id),total=reviewLessons(id).length;
  const showQuestion=()=>{
    onSave();onRender(false);
    const question=host.querySelector('.exam-question');
    if(question){question.tabIndex=-1;question.focus({preventScroll:true});question.scrollIntoView({block:'start'});}
  };
  host.querySelectorAll('[name="exam-answer"]').forEach(input=>input.onchange=()=>{
    exam.answers[exam.index]=Number(input.value);onSave();const pos=scrollY;onRender(false);scrollTo(0,pos);
    host.querySelector(`[name="exam-answer"][value="${input.value}"]`)?.focus({preventScroll:true});
  });
  host.querySelectorAll('[data-exam-jump]').forEach(b=>b.onclick=()=>{
    exam.index=Number(b.dataset.examJump);showQuestion();
  });
  for(const [key,delta] of [['exam-prev',-1],['exam-next',1]])host.querySelector('#'+key)?.addEventListener('click',()=>{
    exam.index=Math.min(total-1,Math.max(0,exam.index+delta));showQuestion();
  });
  host.querySelector('#submit-exam')?.addEventListener('click',()=>{
    if(Object.keys(exam.answers).length===total){exam.submitted=true;onSave();onRender();}
  });
  host.querySelector('#reset-exam')?.addEventListener('click',onReset);
  host.querySelector('#only-missed')?.addEventListener('change',e=>{
    host.querySelectorAll('.review-card.passed').forEach(c=>c.hidden=e.target.checked);
    host.querySelector('#no-missed').hidden=!e.target.checked||host.querySelectorAll('.review-card.missed').length>0;
  });
}

