import { lessons, chapters } from "./course.js";
import { illustrations } from "./illustrations.js";
import { conceptKinds, learningPaths, comparisonCards } from "./learning.js";
import { activityMarkup, mountActivity } from "./activities.js";
import { freshState, loadState, saveState, score } from "./state.js";
import { missions, missionForLesson } from "./project-data.js";
import { freshProject, loadProject, saveProject, projectCompleted } from "./project-state.js";
import { mountProject } from "./project.js";
import { simpleTermMarkup, mountSimpleTerm } from "./simple-term-view.js";
const app = document.querySelector("#app");
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const byId = (id) => lessons.find((l) => l.id === id), pathById = (id) => learningPaths.find((p) => p.id === id) || learningPaths[0];
let storage;
try {
  storage = window.localStorage;
} catch {
  storage = { getItem: () => null, setItem: () => {
    throw Error("Unavailable");
  } };
}
let state = loadState(storage), diagram = null, activity = null, renderId = 0, visualId = 0, activeLesson = null, currentStep = 0, activeTab = "understand", search = "", topic = -1;
let projectState = loadProject(storage), projectView = null, simpleView = null, returnMission = null;
const media = matchMedia("(prefers-reduced-motion: reduce)"), isReduced = () => state.reduced || media.matches;
const simpleLessonHref = (id) => `#lesson/${id}${returnMission ? `?mission=${returnMission.id}` : ""}`;
const completed = (id) => state.completed.includes(id), count = () => state.completed.filter((id) => byId(id)).length;
function save() {
  const ok = saveState(storage, state);
  document.querySelectorAll("[data-save-status]").forEach((el) => el.textContent = ok ? "Saved on this browser" : "Storage unavailable \xB7 progress lasts for this visit");
  return ok;
}
function saveBuild() {
  const ok = saveProject(storage, projectState);
  document.querySelectorAll("[data-save-status]").forEach(el => el.textContent = ok ? "Saved on this browser" : "Storage unavailable · progress lasts for this visit");
  return ok;
}
function notice() {
  return state.refreshedQuestions || state.expandedCourse ? `<aside class="update-notice"><div><strong>A clearer course, with your progress kept.</strong><p>${state.refreshedQuestions ? "The questions have improved. Your previous quiz answers have been cleared so you can try the new checks. Completed lessons and your preferences are still here." : "New lessons are available. Your completed lessons are still here."}</p></div><button class="quiet" id="dismiss-update">Got it</button></aside>` : "";
}
function motionUI() {
  document.body.classList.toggle("reduced", isReduced());
  const b = document.querySelector("#motion");
  b.setAttribute("aria-pressed", String(isReduced()));
  b.disabled = media.matches;
  b.textContent = media.matches ? "Device: reduced motion" : state.reduced ? "Motion reduced" : "Reduce motion";
  const info = document.querySelector(".scene-intro");
  if (info) info.textContent = isReduced() ? "Motion is reduced. Choose a step to explore, or press Play when you want to watch." : "Follow the moving example. Pause at any point or choose a step below the picture.";
}
function syncPlay() {
  const b = document.querySelector("#play");
  if (b) {
    const unavailable = document.querySelector("#diagram")?.dataset.animation === "unavailable";
    b.disabled = unavailable;
    b.textContent = unavailable ? "3D unavailable" : diagram?.playing ? "Pause animation" : "Play animation";
    b.setAttribute("aria-pressed", String(!!diagram?.playing));
    if (unavailable) document.querySelector("#camera-controls").hidden = true;
  }
}
function stopVisual() {
  visualId++;
  diagram?.destroy();
  diagram = null;
}
function dispose() {
  stopVisual();
  projectView?.dispose();
  projectView = null;
  simpleView?.dispose();
  simpleView = null;
  activity?.dispose?.();
  activity = null;
  activeLesson = null;
}
document.querySelector("#motion").onclick = () => {
  state.reduced = !state.reduced;
  save();
  motionUI();
  projectView?.setReduced(isReduced());
  simpleView?.setReduced(isReduced());
  if (diagram) {
    isReduced() ? diagram.pause() : diagram.play();
    syncPlay();
  }
};
media.addEventListener("change", () => {
  motionUI();
  projectView?.setReduced(isReduced());
  simpleView?.setReduced(isReduced());
  if (diagram) {
    isReduced() ? diagram.pause() : diagram.play();
    syncPlay();
  }
});
function pathCard(p, i) {
  const done = p.lessonIds.filter(completed).length, first = p.lessonIds.find((id) => !completed(id)) || p.lessonIds[0];
  return `<a class="path-card path-${i}" href="#lesson/${first}" data-path="${p.id}"><div class="card-top"><span class="eyebrow">${i === 0 ? "01 / Start here" : "02 / Then explore"}</span><span class="path-count">${p.lessonIds.length} lessons</span></div><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><div class="path-bottom"><span>${done ? `${done} completed` : i === 0 ? "No coding experience needed" : "From an idea to a working app"}</span><span aria-hidden="true">\u2197</span></div></a>`;
}
function home() {
  const p = pathById(state.learningPath), next = state.started && byId(state.lastLesson) ? state.lastLesson : p.lessonIds.find((id) => !completed(id)) || p.lessonIds[0];
  return `<main id="main" class="home page" tabindex="-1">${notice()}<section class="hero"><div class="hero-copy"><p class="eyebrow"><span class="status-dot"></span> AI & software, in plain language</p><h1>Understand the ideas.<br><em>Build with confidence.</em></h1><p class="hero-description">Make sense of the words behind AI. See how they work, try them yourself, and connect them to things you can build with Codex or Claude Code.</p><div class="actions"><a class="primary" href="${projectState.started ? `#build/${projectState.lastMission}` : "#build"}">${projectState.started ? "Continue the guided project" : "Start the guided project"} <span aria-hidden="true">\u2192</span></a><a class="text-link" href="#concepts" data-browse>Explore all 36 concepts \u2193</a></div><p class="hero-note">Free to explore. No account. Your own pace.</p></div><div class="hero-visual"><div class="visual-label"><span class="status-dot"></span> A little understanding goes a long way</div><img src="${illustrations.agents.src}" alt="${esc(illustrations.agents.alt)}" width="960" height="640" fetchpriority="high"><div class="hero-flow"><span><b>01</b> You ask</span><span aria-hidden="true">\u2192</span><span><b>02</b> AI helps</span><span aria-hidden="true">\u2192</span><span><b>03</b> You check</span></div><p>Learn what happens between an idea and a useful result.</p></div></section><section class="progress-strip" aria-label="Your learning progress"><div><strong>${count()} <span>/ 36</span></strong><span>lessons completed</span></div><progress value="${count()}" max="36" aria-label="Completed lessons"></progress><p data-save-status>Saved on this browser</p></section><section class="guided-home-strip" aria-label="Your guided project"><div><p class="eyebrow">Learn by making choices</p><h2>Build a task organiser with AI.</h2><p>Five short missions: describe it, make the screen, save a task, fix a bug, and check the published result.</p></div><div><strong>${projectCompleted(projectState)} / 5 missions completed</strong><a class="primary" href="#build">Explore Build with AI →</a></div></section><section class="paths-section"><div class="section-head"><div><p class="eyebrow">A clear place to begin</p><h2>Small steps. Useful understanding.</h2></div><p>First meet the AI. Then meet the tools it can help you use.${state.started ? `<br><a class="text-link" href="#lesson/${next}" data-path="${p.id}">Resume your concept lesson →</a>` : ""}</p></div><div class="paths">${learningPaths.slice(0, 2).map(pathCard).join("")}</div></section><section id="concepts" class="catalog-section"><div class="section-head"><div><p class="eyebrow">Your concept library</p><h2>What would you like to understand?</h2></div><label class="search"><span class="sr-only">Find a concept</span><span aria-hidden="true">\u2315</span><input type="search" id="search" placeholder="Try \u201Cfrontend\u201D or \u201Ctokens\u201D" aria-label="Find a concept" value="${esc(search)}"></label></div><div class="filters" role="group" aria-label="Filter concepts"><button data-topic="-1" aria-pressed="${topic === -1}">All concepts</button>${chapters.map((c, i) => `<button data-topic="${i}" aria-pressed="${topic === i}">${esc(c.name)}</button>`).join("")}</div><p id="catalog-status" class="small" aria-live="polite"></p><div class="catalog" id="catalog">${catalogCards()}</div></section><section class="closing-card"><div><p class="eyebrow">Connect the dots</p><h2>How do all these ideas fit together?</h2><p>Follow a simple AI coding task from your request to a checked result.</p></div><a class="primary" href="#map">See how it fits \u2192</a></section></main>`;
}
function catalogCards() {
  const found = lessons.filter((l) => (topic < 0 || l.chapter === topic) && `${l.title} ${l.oneSentence} ${l.kind} ${conceptKinds[l.id].label}`.toLowerCase().includes(search.toLowerCase().trim()));
  return found.length ? found.map((l) => `<a class="lesson-link" href="#lesson/${l.id}" data-path="all"><span class="concept-kind">${esc(conceptKinds[l.id].label)}</span><h3>${esc(l.title)} <span aria-hidden="true">${completed(l.id) ? "\u2713" : "\u2197"}</span></h3><p>${esc(l.oneSentence)}</p>${completed(l.id) ? '<span class="sr-only">Completed</span>' : ""}</a>`).join("") : '<p class="empty-state">No matching concept yet. Try another word or choose All concepts.</p>';
}
function updateCatalog() {
  document.querySelector("#catalog").innerHTML = catalogCards();
  document.querySelector("#catalog-status").textContent = `${document.querySelectorAll(".lesson-link").length} concepts`;
  bindPathLinks();
}
function bindPathLinks() {
  document.querySelectorAll("[data-path]").forEach((a) => a.onclick = () => {
    state.learningPath = a.dataset.path;
    save();
  });
}
function coursePath(l) {
  const p = pathById(state.learningPath);
  return p.lessonIds.includes(l.id) ? p : pathById("all");
}
function sidebar(l, p) {
  return `<aside class="lesson-sidebar"><a class="back-link" href="#home">\u2190 Learning paths</a><label class="small" for="path-picker">Your path</label><select id="path-picker">${learningPaths.map((path) => `<option value="${path.id}" ${path.id === p.id ? "selected" : ""}>${esc(path.title)}</option>`).join("")}</select><div class="sidebar-progress"><span>${p.lessonIds.filter(completed).length} of ${p.lessonIds.length} completed</span><progress value="${p.lessonIds.filter(completed).length}" max="${p.lessonIds.length}" aria-label="Path completion"></progress></div><nav aria-label="Lessons in this path">${p.lessonIds.map((id, i) => `<a href="#lesson/${id}" ${id === l.id ? 'aria-current="page"' : ""}><span class="lesson-number">${completed(id) ? "\u2713" : String(i + 1).padStart(2, "0")}</span><span>${esc(byId(id).title)}</span></a>`).join("")}</nav><p class="small">Completion comes from your two-question check. Explore in any order.</p></aside><div class="mobile-lesson-nav"><a href="#home" aria-label="Back to learning paths">\u2190</a><label for="lesson-picker" class="sr-only">Choose a lesson</label><select id="lesson-picker">${p.lessonIds.map((id, i) => `<option value="${id}" ${id === l.id ? "selected" : ""}>${i + 1}/${p.lessonIds.length} \xB7 ${esc(byId(id).title)}</option>`).join("")}</select><span>${p.lessonIds.indexOf(l.id) + 1}/${p.lessonIds.length}</span></div>`;
}
function missionLessonLink(l) {
  const mission = returnMission || missionForLesson(l.id);
  return mission ? `<a class="mission-lesson-link" href="#build/${mission.id}">${returnMission ? "← Back to your mission" : `Try it in mission ${missions.indexOf(mission)+1}: ${esc(mission.title)} →`}</a>` : "";
}
function lessonPage(l) {
  const p = coursePath(l), i = p.lessonIds.indexOf(l.id), art = illustrations[l.id];
  return `<main id="main" class="lesson-shell page" tabindex="-1">${sidebar(l, p)}<article class="lesson-main">${notice()}<header class="lesson-heading">${missionLessonLink(l)}<div class="eyebrow"><a href="#home">${esc(p.title)}</a><span>Lesson ${i + 1} / ${p.lessonIds.length}</span></div><div class="title-row"><h1>${esc(l.title)}</h1><span class="kind-badge">${esc(conceptKinds[l.id].label)}</span></div><p class="lesson-summary">${esc(l.oneSentence)}</p><p class="learning-outcome"><span aria-hidden="true">\u25CE</span> <strong>You\u2019ll be able to:</strong> ${esc(l.learningOutcome || l.takeaway)}</p></header><div class="lesson-tabs" role="tablist" aria-label="Lesson sections">${[["understand", "01", "Understand"], ["watch", "02", "Watch it work"], ["practice", "03", "Try & check"]].map(([id, num, label], j) => `<button id="tab-${id}" role="tab" aria-selected="${j === 0}" aria-controls="panel-${id}" tabindex="${j === 0 ? "0" : "-1"}" data-tab="${id}"><span>${num}</span>${label}</button>`).join("")}</div>
    <section id="panel-understand" class="lesson-panel" role="tabpanel" aria-labelledby="tab-understand" tabindex="0"><div class="meaning-grid"><div><p class="eyebrow">The idea</p><h2>${esc(l.tagline)}</h2><p>${esc(l.definition)}</p><h3>Why it matters</h3><p>${esc(l.whyItMatters)}</p><aside class="example-card"><span class="eyebrow">In an AI coding task</span><h3>What this looks like in practice</h3><p>${esc(l.aiExample || l.aiUse)}</p><span class="example-label">A simplified example \xB7 no AI service is called</span></aside></div>${simpleTermMarkup(l.id, {lessonHref: simpleLessonHref})}</div><figure class="picture-explainer"><div class="concept-picture"><img src="${art.src}" alt="${esc(art.alt)}" width="960" height="640" loading="eager"></div><figcaption><p class="eyebrow">Read the picture</p><h2 id="picture-title">${esc(art.caption)}</h2><p>${esc(art.explanation)}</p><ol class="picture-notes">${art.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ol></figcaption></figure><section class="useful-words"><h3>Useful words, explained</h3><dl>${l.terms.map((t) => `<div><dt>${esc(t.term)}</dt><dd>${esc(t.meaning)}</dd></div>`).join("")}</dl></section><aside class="remember"><span aria-hidden="true">\u21B3</span><div><strong>Keep this distinction in mind</strong><p>${esc(l.misconception)}</p></div></aside><details class="deep-dive"><summary>A little more detail & sources</summary><p>${esc(conceptKinds[l.id].description)}</p><p>${esc(l.example)}</p><pre><code>${esc(l.code)}</code></pre><p class="small">Example code to discuss with a coding assistant. It is not run by this page.</p><a href="${esc(l.source)}" target="_blank" rel="noopener noreferrer">Official concept documentation \u2197</a>${(l.codingSources || []).map((s) => `<a href="${esc(typeof s === "string" ? s : s.url)}" target="_blank" rel="noopener noreferrer">${esc(typeof s === "string" ? s.includes("anthropic") || s.includes("claude") ? "Claude Code documentation" : "Codex documentation" : s.label || s.title || "Coding assistant documentation")} \u2197</a>`).join("")}</details><div class="panel-next"><p>Got the idea? See the steps happen.</p><button class="primary" data-open-tab="watch">Watch it work \u2192</button></div></section>
    <section id="panel-watch" class="lesson-panel" role="tabpanel" aria-labelledby="tab-watch" tabindex="0" hidden><div class="section-head"><div><p class="eyebrow">Follow the cause and effect</p><h2>${esc(l.title)}, in three steps</h2></div><span class="simulation-tag">Teaching simulation</span></div><p class="scene-intro"></p><div class="animation-card"><div class="animation-toolbar"><div class="actions"><button id="play" class="primary" disabled>Loading animation\u2026</button><button id="replay" class="quiet" disabled>Replay</button><button id="next-step" class="quiet" disabled>Next step \u2192</button></div><span id="step-label">Step 1 of 3</span></div><div id="diagram"><p class="loading-message" role="status">Preparing the example\u2026</p></div><details id="camera-controls" hidden><summary>Explore the 3D view</summary><div class="actions"><button class="quiet" id="view-left">Rotate left</button><button class="quiet" id="view-right">Rotate right</button><button class="quiet" id="view-reset">Reset view</button><button class="quiet" id="view-focus">Focus on this step</button></div></details></div><details class="text-steps"><summary>Read all three steps</summary><ol>${l.steps.map((s, j) => `<li><strong>${esc(l.labels[j])}</strong><p>${esc(s)}</p></li>`).join("")}</ol></details><div class="panel-next"><p>Now try making a choice yourself.</p><button class="primary" data-open-tab="practice">Try & check \u2192</button></div></section>
    <section id="panel-practice" class="lesson-panel" role="tabpanel" aria-labelledby="tab-practice" tabindex="0" hidden><div class="section-head"><div><p class="eyebrow">Learn by doing</p><h2>One small experiment.</h2></div><span class="simulation-tag">Prepared sample data</span></div><div id="activity-container">${activityMarkup(l)}</div><section class="quick-check"><div class="section-head"><div><p class="eyebrow">Check your understanding</p><h2>What would you do?</h2></div><span class="small">2 questions \xB7 no time limit</span></div><div id="practice-container">${practiceMarkup(l)}</div><div id="mastery" aria-live="polite">${masteryMarkup(l)}</div><button class="text-button" data-reset-lesson>Reset this lesson\u2019s quiz</button></section><details class="prompt-card"><summary>Try a prompt in Codex or Claude Code</summary><p>You can use this in a project you control. Read the proposed edits and check the result.</p><label class="sr-only" for="ai-prompt">Prompt to copy</label><textarea id="ai-prompt" readonly rows="5">${esc(l.aiPrompt)}</textarea><div class="actions"><button id="copy-ai-prompt" class="quiet">Copy prompt</button><span id="copy-status" class="small" role="status"></span></div></details><div class="panel-next"><p data-save-status>Saved on this browser</p>${i < p.lessonIds.length - 1 ? `<a class="primary" href="#lesson/${p.lessonIds[i + 1]}">Next: ${esc(byId(p.lessonIds[i + 1]).title)} \u2192</a>` : '<a class="primary" href="#exam">Try the final check \u2192</a>'}</div></section></article></main>`;
}
const feedback = (q, choice) => q.optionFeedback?.[choice] || q.explanation;
function practiceMarkup(l) {
  return l.questions.map((q, i) => {
    const a = state.answers[l.id]?.[i], checked = a?.checked, right = a?.choice === q.answer;
    return `<fieldset class="question-card" data-question="${i}"><legend><span class="question-number">0${i + 1}</span>${esc(q.prompt)}</legend><div class="answer-options">${q.options.map((o, j) => `<label class="answer-option ${checked && j === q.answer ? "correct" : ""} ${checked && j === a.choice && !right ? "incorrect" : ""}"><input type="radio" name="practice-${i}" value="${j}" ${a?.choice === j ? "checked" : ""} ${checked ? "disabled" : ""}><span>${esc(o)}</span>${checked && j === q.answer ? '<span class="answer-result">Correct answer</span>' : ""}</label>`).join("")}</div>${checked ? `<div class="feedback ${right ? "success" : "error"}" role="status"><strong>${right ? "That\u2019s right." : "A useful distinction."}</strong><p>${esc(feedback(q, a.choice))}</p>${!right ? `<p><strong>Better choice:</strong> ${esc(q.options[q.answer])}</p>` : ""}<details><summary>Why this works</summary><p>${esc(q.explanation)}</p></details></div>${!right ? `<button class="quiet" data-retry="${i}">Try this question again</button>` : ""}` : `<button class="primary" data-check="${i}" ${a?.choice === void 0 ? "disabled" : ""}>Check answer</button>`}</fieldset>`;
  }).join("");
}
function masteryMarkup(l) {
  const done = l.questions.every((q, i) => state.answers[l.id]?.[i]?.checked && state.answers[l.id][i].choice === q.answer);
  return done ? '<div class="mastery-badge">\u2713 <strong>Quick check complete.</strong> You\u2019ve completed this lesson.</div>' : completed(l.id) ? '<p class="small">\u2713 Previous lesson completion kept. Try the refreshed questions whenever you like.</p>' : '<p class="small">Answer both questions correctly to mark this lesson complete. Retrying is part of learning.</p>';
}
function bindPractice(l) {
  const box = document.querySelector("#practice-container");
  box.querySelectorAll("input").forEach((input) => input.onchange = () => {
    const i = input.closest("[data-question]").dataset.question;
    state.answers[l.id] ??= {};
    state.answers[l.id][i] = { choice: Number(input.value), checked: false };
    save();
    box.querySelector(`[data-check="${i}"]`).disabled = false;
  });
  box.querySelectorAll("[data-check]").forEach((b) => b.onclick = () => {
    const i = b.dataset.check;
    state.answers[l.id][i].checked = true;
    if (l.questions.every((q, j) => state.answers[l.id]?.[j]?.checked && state.answers[l.id][j].choice === q.answer) && !completed(l.id)) state.completed.push(l.id);
    save();
    box.innerHTML = practiceMarkup(l);
    document.querySelector("#mastery").innerHTML = masteryMarkup(l);
    bindPractice(l);
    const target = box.querySelector(`[data-question="${i}"] .feedback`);
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  });
  box.querySelectorAll("[data-retry]").forEach((b) => b.onclick = () => {
    const i = b.dataset.retry;
    delete state.answers[l.id][i];
    save();
    box.innerHTML = practiceMarkup(l);
    bindPractice(l);
    box.querySelector(`[name="practice-${i}"]`).focus({ preventScroll: true });
  });
}
async function openTab(id, focus = false) {
  activeTab = id;
  simpleView?.dispose();
  simpleView = null;
  document.querySelectorAll("[data-tab]").forEach((b) => {
    const on = b.dataset.tab === id;
    b.setAttribute("aria-selected", String(on));
    b.tabIndex = on ? 0 : -1;
  });
  document.querySelectorAll(".lesson-panel").forEach((p) => p.hidden = p.id !== `panel-${id}`);
  if (focus) document.querySelector(`#tab-${id}`).focus({ preventScroll: true });
  const tabTop = document.querySelector(".lesson-heading").getBoundingClientRect().bottom + scrollY;
  if (scrollY > tabTop - 15) window.scrollTo(0, Math.max(0, tabTop - 15));
  if (id === "watch") await startVisual();
  else stopVisual();
  if (id === "understand") simpleView = mountSimpleTerm(document.querySelector(".simple-term-card"), activeLesson.id, {reduced: isReduced, lessonHref: simpleLessonHref});
  if (id === "practice" && !activity) activity = mountActivity(document.querySelector("#activity-container"), activeLesson, { reduced: isReduced });
}
async function startVisual() {
  stopVisual();
  const run = ++visualId, route = renderId, l = activeLesson, host = document.querySelector("#diagram");
  if (!host || !l) return;
  host.innerHTML = '<p class="loading-message" role="status">Preparing the example\u2026</p>';
  ["play", "replay", "next-step"].forEach((id) => document.getElementById(id).disabled = true);
  motionUI();
  try {
    const { mountDiagram } = await import("./diagrams.js");
    if (run !== visualId || route !== renderId || activeTab !== "watch") return;
    diagram = mountDiagram(host, l, { reduced: isReduced(), onStep: (step) => {
      currentStep = step;
      const label = document.querySelector("#step-label");
      if (label) label.textContent = `Step ${step + 1} of 3`;
      syncPlay();
    } });
    document.querySelector("#camera-controls").hidden = host.dataset.renderer !== "three" || !diagram?.rotate;
    ["play", "replay", "next-step"].forEach((id) => document.getElementById(id).disabled = false);
    syncPlay();
  } catch {
    if (run !== visualId || route !== renderId) return;
    host.innerHTML = `<div class="visual-fallback"><h3>The animation could not load.</h3><p>You can still follow the complete explanation:</p><ol>${l.steps.map((s, i) => `<li><strong>${esc(l.labels[i])}</strong><p>${esc(s)}</p></li>`).join("")}</ol><button class="quiet" id="retry-visual">Try loading again</button></div>`;
    document.querySelector("#retry-visual").onclick = startVisual;
    document.querySelector("#play").textContent = "Animation unavailable";
  }
}
function bindLesson(l) {
  activeLesson = l;
  activeTab = "understand";
  simpleView = mountSimpleTerm(document.querySelector(".simple-term-card"), l.id, {reduced: isReduced, lessonHref: simpleLessonHref});
  document.querySelector("#path-picker").onchange = (e) => {
    state.learningPath = e.target.value;
    save();
    const p = pathById(e.target.value);
    if (p.lessonIds.includes(l.id)) render();
    else location.hash = `lesson/${p.lessonIds[0]}`;
  };
  document.querySelector("#lesson-picker").onchange = (e) => location.hash = `lesson/${e.target.value}`;
  const tabs = [...document.querySelectorAll("[data-tab]")];
  tabs.forEach((b, i) => {
    b.onclick = () => openTab(b.dataset.tab);
    b.onkeydown = (e) => {
      let n;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft") n = (i + tabs.length - 1) % tabs.length;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = tabs.length - 1;
      if (n !== void 0) {
        e.preventDefault();
        openTab(tabs[n].dataset.tab, true);
      }
    };
  });
  document.querySelectorAll("[data-open-tab]").forEach((b) => b.onclick = () => {
    openTab(b.dataset.openTab, true);
    document.querySelector(".lesson-tabs").scrollIntoView({ block: "start" });
  });
  document.querySelector("#play").onclick = () => {
    if (diagram) {
      diagram.playing ? diagram.pause() : diagram.play();
      syncPlay();
    }
  };
  document.querySelector("#replay").onclick = () => {
    diagram?.replay?.({ animate: !isReduced() });
    syncPlay();
  };
  document.querySelector("#next-step").onclick = () => {
    diagram?.step((currentStep + 1) % 3);
    syncPlay();
  };
  document.querySelector("#view-left").onclick = () => diagram?.rotate?.(-1);
  document.querySelector("#view-right").onclick = () => diagram?.rotate?.(1);
  document.querySelector("#view-reset").onclick = () => diagram?.resetView?.();
  document.querySelector("#view-focus").onclick = () => {
    diagram?.focusView?.(!diagram.focused);
    document.querySelector("#view-focus").textContent = diagram?.focused ? "Show whole scene" : "Focus on this step";
  };
  bindPractice(l);
  document.querySelector("[data-reset-lesson]").onclick = () => {
    delete state.answers[l.id];
    state.completed = state.completed.filter((id) => id !== l.id);
    save();
    document.querySelector("#practice-container").innerHTML = practiceMarkup(l);
    document.querySelector("#mastery").innerHTML = masteryMarkup(l);
    bindPractice(l);
  };
  document.querySelector("#copy-ai-prompt").onclick = async () => {
    const t = document.querySelector("#ai-prompt");
    try {
      await navigator.clipboard.writeText(t.value);
      document.querySelector("#copy-status").textContent = "Prompt copied.";
    } catch {
      t.focus();
      t.select();
      document.querySelector("#copy-status").textContent = "Select and copy this prompt using your device\u2019s copy command.";
    }
  };
}
const journey = [
  { title: "You describe the goal", short: "Your request", copy: "Explain what you want to change and what a good result looks like. Relevant files and screenshots give the helper information to work with.", ids: ["tokens", "context", "multimodal"] },
  { title: "A model proposes the next step", short: "The model", copy: "A trained model generates a response from the information available to it. Codex and Claude Code are coding assistants that use models and tools; they are not the same thing as a model.", ids: ["llm", "inference", "frontier-model", "parameters"] },
  { title: "Allowed tools do useful work", short: "Useful tools", copy: "The coding assistant may search files, read documentation, edit code, and run checks. These actions depend on its tools, access, and your instructions.", ids: ["agents", "mcp", "api", "rag"] },
  { title: "The app changes", short: "An app changes", copy: "The proposed code can change what you see, the work behind the screen, or how information is saved. Each part has a different job.", ids: ["frontend", "backend", "database", "react"] },
  { title: "You verify and share the result", short: "Your review", copy: "Inspect the changes, try the app, and run relevant tests. Record a useful version and publish only after checking the actual result.", ids: ["hallucinations", "git", "github", "vercel"] }
];
function journeyDetail(i) {
  const j = journey[i];
  return `<div><p class="eyebrow">Step ${i + 1} / 5</p><h2>${j.title}</h2><p>${j.copy}</p></div><div class="related-concepts">${j.ids.map((id) => `<a href="#lesson/${id}"><strong>${esc(byId(id).title)} \u2197</strong><span>${esc(byId(id).oneSentence)}</span></a>`).join("")}</div>`;
}
function mapPage() {
  return `<main id="main" class="page map-page" tabindex="-1">${notice()}<header class="page-heading"><p class="eyebrow">The big picture</p><h1>From \u201Ccan you build this?\u201D<br><em>to something that works.</em></h1><p>Follow one AI coding task. Select a step to meet the concepts behind it.</p></header><div class="journey" role="group" aria-label="Explore an AI coding task">${journey.map((j, i) => `<button data-journey="${i}" aria-pressed="${i === 0}"><span>0${i + 1}</span><strong>${j.short}</strong><span aria-hidden="true">${i < 4 ? "\u2192" : "\u2713"}</span></button>`).join("")}</div><section id="journey-detail" class="journey-detail" aria-live="polite">${journeyDetail(0)}</section><div class="section-head"><div><p class="eyebrow">Similar names, different jobs</p><h2>Clear up the common mix-ups.</h2></div></div><div class="comparisons">${comparisonCards.map((c) => `<section class="comparison-card"><h3>${esc(c.name)}</h3><div>${c.items.map((item) => `<a href="#lesson/${item.lessonId}"><strong>${esc(item.name)} \u2197</strong><p>${esc(item.description)}</p></a>`).join("")}</div><p class="comparison-takeaway">${esc(c.takeaway)}</p></section>`).join("")}</div><a class="text-link" href="#home">\u2190 Back to the course</a></main>`;
}
function examPage() {
  if (state.exam.submitted) return examResult();
  const i = state.exam.index, q = lessons[i].exam, n = Object.keys(state.exam.answers).length;
  return `<main id="main" class="page exam-page" tabindex="-1">${notice()}<header class="page-heading"><p class="eyebrow">Put the ideas together</p><h1>Your final check.</h1><p>36 practical decisions, one for each concept. Take your time, revisit lessons, and come back whenever you like.</p><p class="small">No time limit \xB7 results stay on this browser \xB7 answer every question to see your score</p></header><div class="exam-topline"><strong>${n} of 36 answered</strong><span data-save-status>Saved on this browser</span></div><progress value="${n}" max="36" aria-label="Exam questions answered"></progress><details class="exam-index"><summary>Jump to a question <span>${i + 1} / 36</span></summary><div class="exam-jumps">${lessons.map((l, j) => `<button data-exam-jump="${j}" ${j === i ? 'aria-current="step"' : ""} class="${state.exam.answers[j] !== void 0 ? "answered" : ""}" aria-label="Question ${j + 1}: ${esc(l.title)}${state.exam.answers[j] !== void 0 ? ", answered" : ""}">${j + 1}</button>`).join("")}</div></details><section class="exam-question"><p class="eyebrow">Question ${i + 1} / 36 <span>\xB7 ${esc(lessons[i].title)}</span></p><fieldset class="question-card"><legend>${esc(q.prompt)}</legend><div class="answer-options">${q.options.map((o, j) => `<label class="answer-option"><input type="radio" name="exam-answer" value="${j}" ${state.exam.answers[i] === j ? "checked" : ""}><span>${esc(o)}</span></label>`).join("")}</div></fieldset><div class="exam-navigation"><button id="exam-prev" class="quiet" ${i === 0 ? "disabled" : ""}>\u2190 Previous</button><a class="text-link" href="#lesson/${lessons[i].id}">Revisit this concept</a><button id="exam-next" class="primary" ${i === 35 ? "disabled" : ""}>Next \u2192</button></div></section><div class="exam-submit"><div><strong>${n === 36 ? "Ready to see how you did?" : `${36 - n} questions left to answer`}</strong><p>You can change any answer before you submit.</p></div><button id="submit-exam" class="primary" ${n === 36 ? "" : "disabled"}>See my results \u2192</button></div>${n ? '<button id="reset-exam" class="text-button">Clear exam answers</button>' : ""}</main>`;
}
function examResult() {
  const points = score(lessons.map((l) => l.exam), state.exam.answers), percent = Math.round(points / 36 * 100);
  return `<main id="main" class="page exam-page" tabindex="-1"><header class="exam-result"><p class="eyebrow">Your final check</p><div class="score-circle">${percent}<span>%</span></div><h1>${points === 36 ? "You\u2019ve connected the dots." : points >= 25 ? "A solid foundation." : "You\u2019ve found your next learning steps."}</h1><p><strong>${points} / 36 correct</strong> \xB7 Review the choices below, then revisit anything you want to practise.</p><div class="actions"><button class="primary" id="reset-exam">Try the final check again</button><a class="quiet" href="#home">Return to the course</a></div></header><div class="review-header"><h2>Understand your answers.</h2><label><input id="only-missed" type="checkbox"> Show only questions to revisit</label></div><div class="exam-review">${lessons.map((l, i) => {
    const q = l.exam, a = state.exam.answers[i], right = a === q.answer;
    return `<article class="review-card ${right ? "passed" : "missed"}"><div class="review-top"><span class="eyebrow">${i + 1} \xB7 ${esc(l.title)}</span><span class="result-tag">${right ? "\u2713 Correct" : "\u21B3 Revisit"}</span></div><h3>${esc(q.prompt)}</h3><p class="your-answer"><strong>Your answer:</strong> ${esc(q.options[a])}</p><p>${esc(feedback(q, a))}</p>${!right ? `<p class="better-answer"><strong>Better choice:</strong> ${esc(q.options[q.answer])}</p>` : ""}<details><summary>See the full explanation</summary><p>${esc(q.explanation)}</p></details><a class="text-link" href="#lesson/${l.id}">Revisit ${esc(l.title)} \u2192</a></article>`;
  }).join("")}</div><p id="no-missed" hidden>You answered every question correctly.</p></main>`;
}
function bindExam() {
  document.querySelectorAll('[name="exam-answer"]').forEach((input) => input.onchange = () => {
    state.exam.answers[state.exam.index] = Number(input.value);
    save();
    const pos = window.scrollY;
    render(false);
    window.scrollTo(0, pos);
    document.querySelector(`[name="exam-answer"][value="${input.value}"]`)?.focus({ preventScroll: true });
  });
  document.querySelectorAll("[data-exam-jump]").forEach((b) => b.onclick = () => {
    state.exam.index = Number(b.dataset.examJump);
    save();
    render(false);
    document.querySelector(".exam-question")?.scrollIntoView({ block: "start" });
  });
  for (const [id, change] of [["exam-prev", -1], ["exam-next", 1]]) document.getElementById(id)?.addEventListener("click", () => {
    state.exam.index += change;
    save();
    render(false);
    document.querySelector(".exam-question")?.scrollIntoView({ block: "start" });
  });
  document.querySelector("#submit-exam")?.addEventListener("click", () => {
    if (Object.keys(state.exam.answers).length === 36) {
      state.exam.submitted = true;
      save();
      render();
    }
  });
  document.querySelector("#reset-exam")?.addEventListener("click", () => openReset("exam"));
  document.querySelector("#only-missed")?.addEventListener("change", (e) => {
    document.querySelectorAll(".review-card.passed").forEach((c) => c.hidden = e.target.checked);
    document.querySelector("#no-missed").hidden = !e.target.checked || document.querySelectorAll(".review-card.missed").length > 0;
  });
}
let resetScope = "all";
function openReset(scope) {
  resetScope = scope;
  document.querySelector("#reset-title").textContent = scope === "exam" ? "Try the final check again?" : "Start fresh?";
  document.querySelector("#reset-description").textContent = scope === "exam" ? "This clears exam answers and results on this browser. Your completed lessons will be kept." : "This clears lesson results, exam answers, guided project progress, and learning preferences on this browser.";
  document.querySelector("#confirm-reset").textContent = scope === "exam" ? "Clear exam answers" : "Reset progress";
  document.querySelector("#reset-dialog").showModal();
}
document.querySelector("#reset-all").onclick = () => openReset("all");
document.querySelector("#cancel-reset").onclick = () => document.querySelector("#reset-dialog").close();
document.querySelector("#confirm-reset").onclick = () => {
  document.querySelector("#reset-dialog").close();
  if (resetScope === "exam") {
    state.exam = { answers: {}, submitted: false, index: 0 };
    save();
    render();
  } else {
    state = freshState();
    projectState = freshProject();
    saveBuild();
    save();
    if (location.hash === "#home" || !location.hash) render();
    else location.hash = "home";
  }
};
function render(scroll = true) {
  renderId++;
  dispose();
  const [hash, query = ""] = (location.hash.slice(1) || "home").split("?"), l = hash.startsWith("lesson/") ? byId(hash.split("/")[1]) : null;
  returnMission = missions.find(m => m.id === new URLSearchParams(query).get("mission")) || null;
  if (l) {
    state.lastLesson = l.id;
    state.started = true;
    save();
    app.innerHTML = lessonPage(l);
    bindLesson(l);
  } else if (hash === "build" || hash.startsWith("build/")) {
    projectView = mountProject(app, {state: projectState, route: hash.split("/")[1] || "", onSave: saveBuild, reduced: isReduced});
  } else if (hash === "exam") {
    app.innerHTML = examPage();
    bindExam();
  } else if (hash === "map") {
    app.innerHTML = mapPage();
    document.querySelectorAll("[data-journey]").forEach((b) => b.onclick = () => {
      document.querySelectorAll("[data-journey]").forEach((other) => other.setAttribute("aria-pressed", String(other === b)));
      document.querySelector("#journey-detail").innerHTML = journeyDetail(Number(b.dataset.journey));
    });
  } else {
    app.innerHTML = home();
    document.querySelector("#search").oninput = (e) => {
      search = e.target.value;
      updateCatalog();
    };
    document.querySelectorAll("[data-topic]").forEach((b) => b.onclick = () => {
      topic = Number(b.dataset.topic);
      document.querySelectorAll("[data-topic]").forEach((other) => other.setAttribute("aria-pressed", String(other === b)));
      updateCatalog();
    });
    document.querySelector("[data-browse]").onclick = (e) => {
      e.preventDefault();
      document.querySelector("#concepts").scrollIntoView({ block: "start" });
      document.querySelector("#search").focus({ preventScroll: true });
    };
  }
  bindPathLinks();
  document.querySelector("#dismiss-update")?.addEventListener("click", () => {
    state.refreshedQuestions = false;
    state.expandedCourse = false;
    save();
    document.querySelector(".update-notice").remove();
  });
  document.querySelectorAll(".topbar nav a").forEach((a) => {
    const selected = a.hash === "#home" && (hash === "home" || !!l) || a.hash === `#${hash}` || a.hash === "#build" && hash.startsWith("build/");
    if (selected) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.title = l ? `${l.title} · Harbor` : hash.startsWith("build") ? "Build with AI · Harbor" : hash === "exam" ? "Your final check · Harbor" : hash === "map" ? "How AI coding fits together · Harbor" : "Harbor — AI, explained.";
  motionUI();
  save();
  if (hash.startsWith("build")) saveBuild();
  if (scroll) {
    window.scrollTo(0, 0);
    document.querySelector("#main")?.focus({ preventScroll: true });
  }
}
document.querySelector(".skip").onclick = (e) => {
  e.preventDefault();
  document.querySelector("#main").focus();
};
window.addEventListener("hashchange", () => render());
render(false);
