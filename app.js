import {arrowUpRight} from './ui-icons.js';
import { lessons, chapters } from "./course.js";
import { illustrations } from "./illustrations.js";
import { conceptKinds, learningPaths, comparisonCards, reviewForPath, reviewIdFromHash } from "./learning.js";
import { activityMarkup, mountActivity } from "./activities.js";
import { freshState, loadState, saveState, freshReview, KEY as COURSE_KEY } from "./state.js";
import { levels, levelForLesson } from "./bughunt-data.js";
import { freshHunt, loadHunt, saveHunt, HUNT_KEY } from "./bughunt-state.js";
import { mountBugHunt } from "./bughunt.js";
import { lessons as pythonLessons } from "./python/lessons.js";
import { freshPython, loadPython, savePython, PYTHON_KEY } from "./python/state.js";
import { mountPythonCourse } from "./python/view.js";
import { simpleTermMarkup, mountSimpleTerm } from "./simple-term-view.js";
import { mcpLessonMarkup, mountMcpLesson } from "./mcp-lesson.js";
import { reviewsMarkup, reviewMarkup, bindReview } from "./review-view.js";
import { frameworkMarkup, connectionsMarkup, pipelineMarkup, pipelineDetail } from "./learning-view.js";
import { sandboxMarkup, mountSandbox } from "./micro-sandboxes.js";
import { homeMarkup } from "./home-view.js";
import { mountVoyage } from "./voyage.js";
import { mountSparkTitle } from "./spark-title.js";
import { mountLive } from "./live.js";
import { mountBackdrop } from "./backdrop.js";
import { setLanguage, preferredLanguage, isLanguage, currentLanguage, t } from "./i18n.js";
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
let sandboxView = null, titleView = null, voyageView = null, voyageCovers = false, refocus = null, field = null, fieldRoute = "";
let projectState = loadHunt(storage), pythonState = loadPython(storage), projectView = null, simpleView = null, returnLevel = null, mcpView = null, currentReviewId = "all";
const media = matchMedia("(prefers-reduced-motion: reduce)"), isReduced = () => state.reduced || media.matches;
const simpleLessonHref = (id) => `#lesson/${id}${returnLevel ? `?level=${returnLevel.id}` : ""}`;
const completed = (id) => state.completed.includes(id), count = () => state.completed.filter((id) => byId(id)).length;
function save() {
  const ok = saveState(storage, state);
  document.querySelectorAll("[data-save-status]").forEach((el) => el.textContent = ok ? "Saved on this browser" : "Storage unavailable \xB7 progress lasts for this visit");
  return ok;
}
function saveBuild() {
  const ok = saveHunt(storage, projectState) && savePython(storage, pythonState);
  document.querySelectorAll("[data-save-status]").forEach(el => el.textContent = ok ? "Saved on this browser" : "Storage unavailable · progress lasts for this visit");
  return ok;
}
function notice() {
  return state.refreshedQuestions || state.expandedCourse ? `<aside class="update-notice"><div><strong>A clearer course, with your progress kept.</strong><p>${state.refreshedQuestions ? "Some questions have improved. Answers to changed questions have been cleared so you can try them again. Completed lessons and your preferences are still here." : "New lessons are available. Your completed lessons are still here."}</p></div><button class="quiet" id="dismiss-update">Got it</button></aside>` : "";
}
function motionUI() {
  document.body.classList.toggle("reduced", isReduced());
  const b = document.querySelector("#motion");
  b.setAttribute("aria-pressed", String(isReduced()));
  b.disabled = media.matches;
  b.textContent = media.matches ? "Device: reduced motion" : state.reduced ? "Motion reduced" : "Reduce motion";
  const info = document.querySelector(".scene-intro");
  if (info) info.textContent = isReduced() ? "Motion is reduced. Choose a step to explore, or press Play when you want to watch." : "Follow the moving example. Pause at any point or choose a step.";
}
function syncPlay() {
  const b = document.querySelector("#play");
  if (b) {
    const unavailable = document.querySelector("#diagram")?.dataset.animation === "unavailable";
    b.disabled = unavailable;
    b.textContent = unavailable ? "3D unavailable" : diagram?.playing ? "Pause animation" : "Play animation";
    b.setAttribute("aria-pressed", String(!!diagram?.playing));
    if (unavailable) document.querySelector("#camera-controls").hidden = true;
    const focus = document.querySelector("#view-focus");
    if (focus) focus.textContent = diagram?.focused ? "Show whole scene" : "Focus on this step";
  }
}
// The explanation card remembers how simple the learner wants it, across lessons.
function mountTermCard(id) {
  return mountSimpleTerm(document.querySelector(".simple-term-card"), id, {reduced: isReduced, lessonHref: simpleLessonHref, level: () => state.explainLevel, onLevel: (level) => {
    state.explainLevel = level;
    save();
  }});
}
function stopVisual() {
  visualId++;
  diagram?.destroy();
  diagram = null;
}
function dispose() {
  voyageView?.dispose();
  voyageView = null;
  titleView?.dispose();
  titleView = null;
  stopVisual();
  sandboxView?.dispose();
  sandboxView = null;
  mcpView?.dispose();
  mcpView = null;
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
  mcpView?.setReduced(isReduced());
  sandboxView?.setReduced(isReduced());
  voyageView?.setReduced(isReduced());
  titleView?.setReduced(isReduced());
  live.setReduced(isReduced());
  backdrop.setReduced(isReduced());
  field?.setReduced(isReduced());
  if (diagram) {
    isReduced() ? diagram.pause() : diagram.play();
    syncPlay();
  }
};
// Chrome can drop this change event while a busy page is still loading,
// so a once-a-second check backs it up; the work runs only when the setting changed.
let deviceReduced = media.matches;
const deviceMotionChanged = () => {
  if (media.matches === deviceReduced) return;
  deviceReduced = media.matches;
  applyDeviceMotion();
};
media.addEventListener("change", deviceMotionChanged);
setInterval(deviceMotionChanged, 1000);
function applyDeviceMotion() {
  motionUI();
  projectView?.setReduced(isReduced());
  simpleView?.setReduced(isReduced());
  mcpView?.setReduced(isReduced());
  sandboxView?.setReduced(isReduced());
  voyageView?.setReduced(isReduced());
  titleView?.setReduced(isReduced());
  live.setReduced(isReduced());
  backdrop.setReduced(isReduced());
  field?.setReduced(isReduced());
  if (diagram) {
    isReduced() ? diagram.pause() : diagram.play();
    syncPlay();
  }
}
function home() {
  return homeMarkup({notice: notice(), state, projectState, search, topic, catalog: catalogCards()});
}
function catalogCards() {
  const found = lessons.filter((l) => {
    const fields = [l.title, l.oneSentence, conceptKinds[l.id].label, conceptKinds[l.id].description, l.definition, ...l.terms.map(term => term.term)];
    const words = [l.kind, ...fields, ...(l.searchTerms || []), ...(currentLanguage() === "en" ? [] : fields.map(t))];
    return (topic < 0 || l.chapter === topic) && words.join(" ").toLowerCase().includes(search.toLowerCase().trim());
  });
  return found.length ? found.map((l) => `<a class="lesson-link" href="#lesson/${l.id}" data-path="all"><span class="catalog-number" aria-hidden="true">${String(lessons.indexOf(l)+1).padStart(2,"0")}</span><div><span class="concept-kind">${esc(conceptKinds[l.id].label)}</span><h3>${esc(l.title)}</h3><p>${esc(conceptKinds[l.id].description)}</p></div><span class="catalog-open" aria-hidden="true">${completed(l.id) ? "✓" : "+"}</span>${completed(l.id) ? '<span class="sr-only">Completed</span>' : ""}</a>`).join("") : '<p class="empty-state">No matching concept yet. Try another word or choose All concepts.</p>';
}
function updateCatalog() {
  document.querySelector("#catalog").innerHTML = catalogCards();
  catalogStatus();
  bindPathLinks();
}
function catalogStatus() {
  const count = document.querySelectorAll(".lesson-link").length;
  document.querySelector("#catalog-status").textContent = count ? (count === 1 ? "1 concept matches" : `${count} concepts match`) : "No match yet — try another word";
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
const routeLabels = {essentials: "Route / 01 · AI basics", "build-app": "Route / 02 · App-building", all: "All routes · Full course"};
function sidebarProgress(p) {
  const done = p.lessonIds.filter(completed).length;
  return `<div class="sidebar-progress"><div><span>${done} of ${p.lessonIds.length}</span><span>${Math.round(done / p.lessonIds.length * 100)}%</span></div><progress value="${done}" max="${p.lessonIds.length}" aria-label="Path completion"></progress></div>`;
}
function sidebar(l, p) {
  return `<aside class="lesson-sidebar"><a class="back-link" href="#home">\u2190 All routes</a><p class="sidebar-route">${esc(routeLabels[p.id])}</p>${sidebarProgress(p)}<label class="sr-only" for="path-picker">Switch route</label><select id="path-picker">${learningPaths.map((path) => `<option value="${path.id}" ${path.id === p.id ? "selected" : ""}>${esc(path.title)}</option>`).join("")}</select><nav aria-label="Lessons in this path">${p.lessonIds.map((id, i) => `<a href="${simpleLessonHref(id)}" ${id === l.id ? 'aria-current="page"' : ""}><span class="lesson-number">${completed(id) ? "\u2713" : String(i + 1).padStart(2, "0")}</span><span>${esc(byId(id).title)}</span></a>`).join("")}</nav></aside><div class="mobile-lesson-nav"><a href="#home" aria-label="Back to all routes">\u2190</a><label for="lesson-picker" class="sr-only">Choose a lesson</label><select id="lesson-picker">${p.lessonIds.map((id, i) => `<option value="${id}" ${id === l.id ? "selected" : ""}>${i + 1}/${p.lessonIds.length} \xB7 ${esc(byId(id).title)}</option>`).join("")}</select><span>${p.lessonIds.indexOf(l.id) + 1}/${p.lessonIds.length}</span></div>`;
}
function missionLessonLink() {
  return returnLevel ? `<a class="mission-lesson-link" href="#build/${returnLevel.id}">← Back to Bug Hunt</a>` : "";
}
function missionTryLink(l) {
  const level = levelForLesson(l.id);
  if (l.id === "python" && !returnLevel) return `<a class="mission-lesson-link mission-try-link" href="#python">Learn to read and write Python, step by step →</a>`;
  return level && !returnLevel ? `<a class="mission-lesson-link mission-try-link" href="#build/${level.id}">Try it in Bug Hunt level ${levels.indexOf(level)+1}: ${esc(level.title)} →</a>` : "";
}
function lessonPage(l) {
  if (l.id === "mcp") return mcpPage(l);
  const p = coursePath(l), i = p.lessonIds.indexOf(l.id), art = illustrations[l.id];
  return `<main id="main" class="lesson-shell page" tabindex="-1">${sidebar(l, p)}<article class="lesson-main">${notice()}<header class="lesson-heading">${missionLessonLink()}<div class="eyebrow"><a href="#home">${esc(p.title)}</a><span>Lesson ${String(i + 1).padStart(2, "0")} / ${p.lessonIds.length}</span></div><div class="title-row"><h1>${esc(l.title)}</h1><span class="kind-badge">${esc(conceptKinds[l.id].label)}</span></div><p class="eyebrow">01 / The everyday idea</p><p class="lesson-summary">${esc(l.learning.hook)}</p><p class="learning-outcome"><span aria-hidden="true">\u25CE</span> <strong>You\u2019ll be able to:</strong> ${esc(l.learningOutcome || l.takeaway)}</p></header><div class="lesson-tabs" role="tablist" aria-label="Lesson sections">${[["understand", "01", "Understand"], ["watch", "02", "Watch it work"], ["practice", "03", "Try & check"]].map(([id, num, label], j) => `<button id="tab-${id}" role="tab" aria-selected="${j === 0}" aria-controls="panel-${id}" tabindex="${j === 0 ? "0" : "-1"}" data-tab="${id}"><span>${num}</span>${label}</button>`).join("")}</div>
    <section id="panel-understand" class="lesson-panel" role="tabpanel" aria-labelledby="tab-understand" tabindex="0">${simpleTermMarkup(l.id, {lessonHref: simpleLessonHref, level: state.explainLevel})}${frameworkMarkup(l)}<section class="useful-words"><h3 class="sr-only">Useful words, explained</h3><dl>${l.terms.map((t) => `<div><dt>${esc(t.term)}</dt><dd>${esc(t.meaning)}</dd></div>`).join("")}</dl></section><aside class="remember"><span aria-hidden="true">\u21B3</span><div><strong>Keep this distinction in mind</strong><p>${esc(l.misconception)}</p></div></aside>${sandboxMarkup(l.id)}<details class="lesson-more"><summary>${art.src ? "A closer look, the picture & sources" : "A closer look & sources"}</summary><div class="lesson-more-content"><div class="meaning-copy"><div><p class="eyebrow">A closer look</p><h2>The idea in practice</h2><p>${esc(l.definition)}</p><aside class="example-card"><span class="eyebrow">In an AI coding task</span><h3>What this looks like in practice</h3><p>${esc(l.aiExample || l.aiUse)}</p><span class="example-label">A simplified example \xB7 no AI service is called</span></aside></div></div>${art.src ? `<figure class="picture-explainer"><div class="concept-picture"><img src="${art.src}" alt="${esc(art.alt)}" width="960" height="640" loading="lazy"></div><figcaption><p class="eyebrow">Read the picture</p><h2 id="picture-title">${esc(art.caption)}</h2><p>${esc(art.explanation)}</p><ol class="picture-notes">${art.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ol></figcaption></figure>` : ""}<details class="deep-dive"><summary>A little more detail & sources</summary><p>${esc(conceptKinds[l.id].description)}</p><p>${esc(l.example)}</p><pre><code>${esc(l.code)}</code></pre><p class="small">Example code to discuss with a coding assistant. It is not run by this page.</p><a href="${esc(l.source)}" target="_blank" rel="noopener noreferrer">Official concept documentation ${arrowUpRight}</a>${(l.codingSources || []).map((s) => `<a href="${esc(typeof s === "string" ? s : s.url)}" target="_blank" rel="noopener noreferrer">${esc(typeof s === "string" ? s.includes("anthropic") || s.includes("claude") ? "Claude Code documentation" : "Codex documentation" : s.label || s.title || "Coding assistant documentation")} ${arrowUpRight}</a>`).join("")}</details></div></details><div class="panel-next"><p>Got the idea? Watch it run through the network.</p><button class="primary" data-open-tab="watch">Watch it work \u2192</button></div></section>
    <section id="panel-watch" class="lesson-panel" role="tabpanel" aria-labelledby="tab-watch" tabindex="0" hidden><div class="section-head"><div><p class="eyebrow">Follow the cause and effect</p><h2>${esc(l.title)}, in three steps</h2></div><span class="simulation-tag">Teaching simulation</span></div><p class="scene-intro"></p><div class="animation-card step-player"><div class="animation-toolbar"><div class="actions"><button id="prev-step" class="quiet" disabled>\u2190 Back</button><button id="next-step" class="primary" disabled>Next step \u2192</button><button id="play" class="quiet" disabled>Loading animation\u2026</button><button id="replay" class="quiet" disabled>Replay</button></div><span id="step-label">Step 1 of 3</span></div><div class="step-tabs" role="group" aria-label="Choose a step">${l.labels.map((label, j) => `<button type="button" data-step="${j}" aria-pressed="${j === 0}"><span class="step-dot">${j + 1}</span>${esc(label)}</button>`).join("")}</div><div class="step-body"><span class="step-kicker" id="step-kicker">Step 1 \xB7 ${esc(l.labels[0])}</span><strong class="step-text" id="step-text" aria-live="polite">${esc(l.steps[0])}</strong><div id="diagram"><p class="loading-message" role="status">Preparing the example\u2026</p></div><details id="camera-controls" hidden><summary>Explore the 3D view</summary><div class="actions"><button class="quiet" id="view-left">Rotate left</button><button class="quiet" id="view-right">Rotate right</button><button class="quiet" id="view-reset">Reset view</button><button class="quiet" id="view-focus">Focus on this step</button></div></details></div></div><p class="small step-note">Each step fires a fresh request through the network behind this page.</p><div class="panel-next"><p>Now make the call yourself.</p><button class="primary" data-open-tab="practice">Try &amp; check \u2192</button></div></section>
    <section id="panel-practice" class="lesson-panel" role="tabpanel" aria-labelledby="tab-practice" tabindex="0" hidden><div class="section-head"><div><p class="eyebrow">Learn by doing</p><h2>One small experiment.</h2></div><span class="simulation-tag">Prepared sample data</span></div><div id="activity-container">${activityMarkup(l)}</div><section class="quick-check"><div class="section-head"><div><p class="eyebrow">Check your understanding</p><h2>What would you do?</h2></div><span class="small">2 questions \xB7 no time limit</span></div><div id="practice-container">${practiceMarkup(l)}</div><div id="mastery" aria-live="polite">${masteryMarkup(l)}</div><button class="text-button" data-reset-lesson>Reset this lesson\u2019s quiz</button></section><details class="prompt-card"><summary>Try a prompt in Codex or Claude Code</summary><p>You can use this in a project you control. Read the proposed edits and check the result.</p><label class="sr-only" for="ai-prompt">Prompt to copy</label><textarea id="ai-prompt" readonly rows="5">${esc(l.aiPrompt)}</textarea><div class="actions"><button id="copy-ai-prompt" class="quiet">Copy prompt</button><span id="copy-status" class="small" role="status"></span></div></details><div class="panel-next"><p data-save-status>Saved on this browser</p>${lessonNext(l,p)}</div></section>${connectionsMarkup(l, lessons, simpleLessonHref)}${missionTryLink(l)}</article></main>`;
}
const feedback = (q, choice) => q.optionFeedback?.[choice] || q.explanation;
function lessonNext(l, p) {
  const i = p.lessonIds.indexOf(l.id), next = byId(p.lessonIds[i + 1]);
  return next ? `<a class="primary" href="${simpleLessonHref(next.id)}">Next: ${esc(next.title)} →</a>` : `<a class="primary" href="${reviewForPath(p.id).href}">${p.id === "all" ? "Try the full course review" : "Review this path"} →</a>`;
}
function mcpPage(l) {
  const p = coursePath(l), i = p.lessonIds.indexOf(l.id);
  return `<main id="main" class="lesson-shell page" tabindex="-1">${sidebar(l,p)}<article class="lesson-main mcp-pilot">${notice()}<header class="lesson-heading">${missionLessonLink()}<div class="eyebrow"><a href="#home">${esc(p.title)}</a><span>Lesson ${String(i + 1).padStart(2, "0")} / ${p.lessonIds.length}</span></div><div class="title-row"><h1>MCP</h1><span class="kind-badge">Connecting AI to tools</span></div><p class="eyebrow">01 / The everyday idea</p><p class="lesson-summary">${esc(l.learning.hook)}</p>${simpleTermMarkup(l.id, {lessonHref: simpleLessonHref, level: state.explainLevel})}<nav class="mcp-jumps" aria-label="In this lesson"><a href="#mcp-idea" data-pilot-jump="mcp-idea">1. Get the idea</a><a href="#mcp-compare" data-pilot-jump="mcp-compare">2. Tell them apart</a><a href="#mcp-practice" data-pilot-jump="mcp-practice">3. Try it</a></nav></header>${frameworkMarkup(l)}${mcpLessonMarkup()}<section id="mcp-practice" class="quick-check mcp-practice"><div class="section-head"><div><p class="eyebrow">03 / Make a choice</p><h2>Which piece does this job?</h2></div><span class="small">2 questions · no time limit</span></div><p>Imagine you are building an app with Codex or Claude Code. Choose the connection that fits the task.</p><div id="practice-container">${practiceMarkup(l)}</div><div id="mastery" aria-live="polite">${masteryMarkup(l)}</div><button class="text-button" data-reset-lesson>Reset this lesson’s quiz</button></section><details class="deep-dive"><summary>A little more detail & the source</summary><p>MCP stands for Model Context Protocol. A protocol is a shared set of rules for exchanging messages. An MCP server makes tools or information available to a compatible AI app. That server may use a service’s API behind the scenes, and a developer may use an SDK to build it.</p><p>Supporting MCP does not give an assistant access to everything. The connection needs to be set up, and permissions still apply.</p><a href="${esc(l.source)}" target="_blank" rel="noopener noreferrer">Official MCP documentation ${arrowUpRight}</a></details><div class="panel-next"><p data-save-status>Saved on this browser</p>${lessonNext(l,p)}</div>${connectionsMarkup(l, lessons, simpleLessonHref)}${missionTryLink(l)}</article></main>`;
}
function bindMcp(l) {
  activeLesson = l;
  mcpView = mountMcpLesson(document.querySelector(".mcp-pilot"), {reduced: isReduced});
  simpleView = mountTermCard(l.id);
  document.querySelector("#path-picker").onchange = (e) => {
    state.learningPath = e.target.value; save();
    refocus = "#path-picker";
    const p = pathById(e.target.value);
    if (p.lessonIds.includes(l.id)) render(); else location.hash = `lesson/${p.lessonIds[0]}`;
  };
  document.querySelector("#lesson-picker").onchange = e => { refocus = "#lesson-picker"; location.hash = simpleLessonHref(e.target.value).slice(1); };
  document.querySelectorAll("[data-pilot-jump]").forEach(a => a.onclick = e => {
    e.preventDefault();
    const target = document.getElementById(a.dataset.pilotJump);
    target.tabIndex = -1; target.focus({preventScroll:true}); target.scrollIntoView({block:"start"});
  });
  bindPractice(l);
  document.querySelector("[data-reset-lesson]").onclick = () => {
    delete state.answers[l.id]; state.completed = state.completed.filter(id => id !== l.id); save();
    document.querySelector("#practice-container").innerHTML = practiceMarkup(l);
    document.querySelector("#mastery").innerHTML = masteryMarkup(l); updateSidebar(l); bindPractice(l);
  };
}
function practiceMarkup(l) {
  return l.questions.map((q, i) => {
    const a = state.answers[l.id]?.[i], checked = a?.checked, right = a?.choice === q.answer;
    return `<fieldset class="question-card" data-question="${i}"><legend><span class="question-number">0${i + 1}</span>${esc(q.prompt)}</legend><div class="answer-options">${q.options.map((o, j) => `<label class="answer-option ${checked && j === q.answer ? "correct" : ""} ${checked && j === a.choice && !right ? "incorrect" : ""}"><input type="radio" name="practice-${i}" value="${j}" ${a?.choice === j ? "checked" : ""} ${checked ? "disabled" : ""}><span>${esc(o)}</span>${checked && j === q.answer ? '<span class="answer-result">Correct</span>' : ""}</label>`).join("")}</div>${checked ? `<div class="feedback ${right ? "success" : "error"}" role="status"><strong>${right ? "That\u2019s right." : "A useful distinction."}</strong><p>${esc(feedback(q, a.choice))}</p>${!right ? `<p><strong>Better choice:</strong> ${esc(q.options[q.answer])}</p>` : ""}<details><summary>Why this works</summary><p>${esc(q.explanation)}</p></details></div>${!right ? `<button class="quiet" data-retry="${i}">Try this question again</button>` : ""}` : `<button class="primary" data-check="${i}" ${a?.choice === void 0 ? "disabled" : ""}>Check answer</button>`}</fieldset>`;
  }).join("");
}
function masteryMarkup(l) {
  const done = l.questions.every((q, i) => state.answers[l.id]?.[i]?.checked && state.answers[l.id][i].choice === q.answer);
  return done ? `<div class="mastery-badge">\u2713 <strong>Quick check complete</strong> \u2014 ${esc(l.title)} is now in your field notes.</div>` : completed(l.id) ? '<p class="small">\u2713 Previous lesson completion kept. Try the refreshed questions whenever you like.</p>' : '<p class="small">Answer both correctly to complete this lesson. Retrying is part of learning.</p>';
}
function updateSidebar(l) {
  const p = coursePath(l), progress = document.querySelector(".sidebar-progress");
  if (progress) progress.outerHTML = sidebarProgress(p);
  const number = document.querySelector('.lesson-sidebar [aria-current="page"] .lesson-number');
  if (number) number.textContent = completed(l.id) ? "\u2713" : String(p.lessonIds.indexOf(l.id) + 1).padStart(2, "0");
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
    field?.burst();
    if (l.questions.every((q, j) => state.answers[l.id]?.[j]?.checked && state.answers[l.id][j].choice === q.answer) && !completed(l.id)) state.completed.push(l.id);
    save();
    box.innerHTML = practiceMarkup(l);
    document.querySelector("#mastery").innerHTML = masteryMarkup(l);
    updateSidebar(l);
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
  // Re-selecting the open tab keeps its paused animation and chosen step.
  if (id === activeTab) {
    if (focus) document.querySelector(`#tab-${id}`).focus({ preventScroll: true });
    return;
  }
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
  if (id === "understand") simpleView = mountTermCard(activeLesson.id);
  if (id === "practice" && !activity) activity = mountActivity(document.querySelector("#activity-container"), activeLesson, { reduced: isReduced });
}
// The step player shows the current step's name and text above the animation.
function showStep(l, step) {
  const label = document.querySelector("#step-label");
  if (!label) return;
  label.textContent = `Step ${step + 1} of 3`;
  document.querySelector("#step-kicker").textContent = `Step ${step + 1} \xB7 ${l.labels[step]}`;
  const text = document.querySelector("#step-text");
  if (text.dataset.step !== String(step)) {
    text.dataset.step = String(step);
    text.textContent = l.steps[step];
  }
  document.querySelectorAll(".step-tabs [data-step]").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.step) === step)));
}
async function startVisual() {
  stopVisual();
  const run = ++visualId, route = renderId, l = activeLesson, host = document.querySelector("#diagram");
  if (!host || !l) return;
  host.innerHTML = '<p class="loading-message" role="status">Preparing the example\u2026</p>';
  ["play", "replay", "next-step", "prev-step"].forEach((id) => document.getElementById(id).disabled = true);
  motionUI();
  try {
    const { mountDiagram } = await import("./diagrams.js");
    if (run !== visualId || route !== renderId || activeTab !== "watch") return;
    diagram = mountDiagram(host, l, { reduced: isReduced(), onStep: (step) => {
      if (step !== currentStep) field?.burst();
      currentStep = step;
      showStep(l, step);
      syncPlay();
    } });
    document.querySelector("#camera-controls").hidden = host.dataset.renderer !== "three" || !diagram?.rotate;
    ["play", "replay", "next-step", "prev-step"].forEach((id) => document.getElementById(id).disabled = false);
    syncPlay();
  } catch {
    if (run !== visualId || route !== renderId) return;
    host.innerHTML = `<div class="visual-fallback"><h3>The animation could not load.</h3><p>You can still follow the complete explanation:</p><ol>${l.steps.map((s, i) => `<li><strong>${esc(l.labels[i])}</strong><p>${esc(s)}</p></li>`).join("")}</ol><button class="quiet" id="retry-visual">Try loading again</button></div>`;
    document.querySelector("#retry-visual").onclick = startVisual;
    document.querySelector("#play").textContent = "Animation unavailable";
  }
}
function bindLesson(l) {
  if (l.id === "mcp") return bindMcp(l);
  activeLesson = l;
  activeTab = "understand";
  sandboxView = mountSandbox(document.querySelector("#panel-understand"), l.id, {reduced: isReduced});
  simpleView = mountTermCard(l.id);
  document.querySelector("#path-picker").onchange = (e) => {
    state.learningPath = e.target.value;
    save();
    refocus = "#path-picker";
    const p = pathById(e.target.value);
    if (p.lessonIds.includes(l.id)) render();
    else location.hash = `lesson/${p.lessonIds[0]}`;
  };
  document.querySelector("#lesson-picker").onchange = (e) => { refocus = "#lesson-picker"; location.hash = simpleLessonHref(e.target.value).slice(1); };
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
  document.querySelector("#prev-step").onclick = () => {
    diagram?.step((currentStep + 2) % 3);
    syncPlay();
  };
  document.querySelectorAll("[data-step]").forEach((b) => b.onclick = () => {
    diagram?.step(Number(b.dataset.step));
    syncPlay();
  });
  document.querySelector("#view-left").onclick = () => diagram?.rotate?.(-1);
  document.querySelector("#view-right").onclick = () => diagram?.rotate?.(1);
  document.querySelector("#view-reset").onclick = () => {
    diagram?.resetView?.();
    syncPlay();
  };
  document.querySelector("#view-focus").onclick = () => {
    diagram?.focusView?.(!diagram.focused);
    syncPlay();
  };
  bindPractice(l);
  document.querySelector("[data-reset-lesson]").onclick = () => {
    delete state.answers[l.id];
    state.completed = state.completed.filter((id) => id !== l.id);
    save();
    document.querySelector("#practice-container").innerHTML = practiceMarkup(l);
    document.querySelector("#mastery").innerHTML = masteryMarkup(l);
    updateSidebar(l);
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
function mapPage() {
  return `<main id="main" class="page map-page" tabindex="-1">${notice()}<header class="page-heading"><p class="eyebrow">System map / 04 stages</p><h1>Follow the signal<br><em>end to end.</em></h1><p>Pick a stage — the matching layers light up in the network behind you. Open any concept to learn it.</p></header><p class="map-reading-note">A map of how the ideas relate. Real systems loop between stages, and pre-training and fine-tuning happen separately from answering a request.</p>${pipelineMarkup(lessons, state.completed)}<div class="section-head"><div><p class="eyebrow">Similar names, different jobs</p><h2>Clear up the common mix-ups.</h2></div></div><div class="comparisons">${comparisonCards.map((c) => `<section class="comparison-card"><h3>${esc(c.title)}</h3><div>${c.items.map((item) => `<a href="#lesson/${item.lessonId}"><strong>${esc(item.name)} ${arrowUpRight}</strong><p>${esc(item.description)}</p></a>`).join("")}</div><p class="comparison-takeaway">${esc(c.takeaway)}</p></section>`).join("")}</div></main>`;
}
let resetScope = "all", resetReviewId = "all";
function openReset(scope) {
  resetScope = scope;
  resetReviewId = currentReviewId;
  document.querySelector("#reset-title").textContent = scope === "exam" ? "Clear this review’s answers?" : "Start fresh?";
  document.querySelector("#reset-description").textContent = scope === "exam" ? "This clears only this review’s answers and result. Your completed lessons and other reviews will be kept." : "This clears lesson results, review answers, Bug Hunt and Python course progress and your learning path on this browser. Your language and motion settings stay.";
  document.querySelector("#confirm-reset").textContent = scope === "exam" ? "Clear this review" : "Reset progress";
  document.querySelector("#reset-dialog").showModal();
}
document.querySelector("#reset-all").onclick = () => openReset("all");
document.querySelector("#cancel-reset").onclick = () => document.querySelector("#reset-dialog").close();
document.querySelector("#confirm-reset").onclick = () => {
  document.querySelector("#reset-dialog").close();
  if (resetScope === "exam") {
    if (resetReviewId === "all") state.exam = freshReview();
    else state.reviews[resetReviewId] = freshReview();
    save();
    render();
  } else {
    // Progress goes; how the learner reads and watches the app stays.
    state = {...freshState(), language: state.language, reduced: state.reduced};
    projectState = freshHunt();
    pythonState = freshPython();
    saveBuild();
    save();
    applyDeviceMotion();
    if (location.hash === "#home" || !location.hash) render();
    else location.hash = "home";
  }
};
function render(scroll = true) {
  renderId++;
  dispose();
  // The confirm dialog belongs to the page it was opened on.
  if (document.querySelector("#reset-dialog").open) document.querySelector("#reset-dialog").close();
  let [hash, query = ""] = (location.hash.slice(1) || "home").split("?");
  const l = hash.startsWith("lesson/") ? byId(hash.split("/")[1]) : null;
  const known = l || ["home", "map", "reviews", "build", "python"].includes(hash) || reviewIdFromHash(`#${hash}`) || hash.startsWith("build/") && levels.some((level) => `build/${level.id}` === hash) || hash.startsWith("python/") && pythonLessons.some((level) => `python/${level.id}` === hash);
  if (!known) {
    hash = "home"; query = "";
    history.replaceState(history.state, "", "#home");
  }
  returnLevel = levels.find(level => level.id === new URLSearchParams(query).get("level")) || null;
  if (l) {
    state.lastLesson = l.id;
    state.started = true;
    save();
    app.innerHTML = lessonPage(l);
    bindLesson(l);
  } else if (hash === "python" || hash.startsWith("python/")) {
    projectView = mountPythonCourse(app, {state: pythonState, route: hash.split("/")[1] || "", onSave: saveBuild});
  } else if (hash === "build" || hash.startsWith("build/")) {
    projectView = mountBugHunt(app, {state: projectState, route: hash.split("/")[1] || "", onSave: saveBuild, reduced: isReduced, explainLevel: () => state.explainLevel, onExplainLevel: (level) => { state.explainLevel = level; save(); }});
  } else if (reviewIdFromHash(`#${hash}`)) {
    currentReviewId = reviewIdFromHash(`#${hash}`);
    app.innerHTML = reviewMarkup(currentReviewId, state);
    bindReview(app, {id:currentReviewId, state, onSave:save, onRender:render, onReset:()=>openReset("exam")});
  } else if (hash === "reviews") {
    app.innerHTML = reviewsMarkup(state);
  } else if (hash === "map") {
    app.innerHTML = mapPage();
    document.querySelectorAll("[data-stage]").forEach((b) => b.onclick = () => {
      document.querySelectorAll("[data-stage]").forEach((other) => other.setAttribute("aria-pressed", String(other === b)));
      document.querySelector("#pipeline-detail").innerHTML = pipelineDetail(Number(b.dataset.stage));
      field?.setStage(Number(b.dataset.stage));
      backdrop.setStage(Number(b.dataset.stage));
    });
  } else {
    app.innerHTML = home();
    // The voyage fills the window with its own picture, so the 3D field behind it rests meanwhile.
    voyageView = mountVoyage(document.querySelector(".voyage"), {
      reduced: isReduced, chapters,
      lessons: pathById("all").lessonIds.map(byId).filter(Boolean).map((lesson) => ({id: lesson.id, title: lesson.title, hook: lesson.oneSentence, chapter: lesson.chapter})),
      onCover: (on) => { voyageCovers = on; field?.setPaused(on || backdropOn); }
    });
    catalogStatus();
    document.querySelector("#search").oninput = (e) => {
      search = e.target.value;
      updateCatalog();
    };
    document.querySelectorAll("[data-topic]").forEach((b) => b.onclick = () => {
      topic = Number(b.dataset.topic);
      document.querySelectorAll("[data-topic]").forEach((other) => other.setAttribute("aria-pressed", String(other === b)));
      updateCatalog();
    });
    document.querySelectorAll("[data-browse]").forEach((link) => link.onclick = (e) => {
      e.preventDefault();
      document.querySelector("#concepts").scrollIntoView({ block: "start" });
      document.querySelector("#search").focus({ preventScroll: true });
    });
  }
  bindPathLinks();
  // Long paths overflow the sticky sidebar; keep the open lesson visible in it.
  const sidebarNav = document.querySelector(".lesson-sidebar"), currentItem = sidebarNav?.querySelector('[aria-current="page"]');
  if (currentItem) sidebarNav.scrollTop = Math.max(0, currentItem.offsetTop - sidebarNav.clientHeight / 2);
  document.querySelector("#dismiss-update")?.addEventListener("click", () => {
    state.refreshedQuestions = false;
    state.expandedCourse = false;
    save();
    document.querySelector("#main")?.focus({ preventScroll: true });
    document.querySelector(".update-notice").remove();
  });
  document.querySelectorAll(".topbar nav a").forEach((a) => {
    const selected = a.hash === "#home" && (hash === "home" || !!l) || a.hash === "#reviews" && !!reviewIdFromHash(`#${hash}`) || a.hash === `#${hash}` || a.hash === "#build" && routeName(hash) === "build";
    if (selected) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.title = l ? `${l.title} · Harbor` : hash.startsWith("python") ? "Learn Python · Harbor" : routeName(hash) === "build" ? "Build with AI · Harbor" : reviewIdFromHash(`#${hash}`) ? `${reviewForPath(currentReviewId).title} · Harbor` : hash === "reviews" ? "Your reviews · Harbor" : hash === "map" ? "How AI fits together · Harbor" : "Harbor — AI, explained.";
  motionUI();
  save();
  if (routeName(hash) === "build") saveBuild();
  app.dataset.route = location.hash;
  syncField(routeName(hash));
  mountTitle();
  const picker = refocus && document.querySelector(refocus);
  refocus = null;
  const moved = renderedHash !== null && renderedHash !== hash;
  live.page({changed: moved});
  renderedHash = hash;
  // A page reached with Back or Forward carries the position the learner left it at; a new page has none.
  if (scroll) {
    if (moved || !picker) window.scrollTo(0, moved && history.state?.harborScroll || 0);
    (picker || document.querySelector("#main"))?.focus({ preventScroll: true });
  }
}
// The scroll position is kept on the history entry, so Back, Forward and reload can restore it.
let renderedHash = null, scrollTimer = 0;
try { history.scrollRestoration = "manual"; } catch {}
addEventListener("scroll", () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => { try { history.replaceState({...history.state, harborScroll: scrollY}, ""); } catch {} }, 120);
}, {passive: true});
// Sparks, rising blocks, leaning cards and bursts of light for right answers: see live.js.
const live = mountLive({reduced: isReduced, onReward: () => { field?.burst(); backdrop.burst(); }});
// Build with AI, How it fits and Reviews have backdrops of their own (backdrop.js); the neural
// field rests while one of them is showing.
const backdrop = mountBackdrop(document.querySelector("#neural-field"), {reduced: isReduced});
const backdropRoutes = new Set(["build", "map", "review"]);
let backdropOn = false;
// Away from Home, the page's main heading is drawn in particles. Games swap their heading without
// a full render, so a heading that disappears hands over to whichever one replaced it.
function mountTitle() {
  titleView?.dispose();
  titleView = null;
  const heading = document.body.dataset.route === "home" ? null : document.querySelector("#main h1");
  if (heading) titleView = mountSparkTitle(heading, {reduced: isReduced, onLost: () => { titleView = null; requestAnimationFrame(mountTitle); }});
}
// The neural field frames each route differently; stages light up on home and map.
const routeName = (hash) => hash.startsWith("lesson/") ? "lesson" : hash === "build" || hash.startsWith("build/") || hash === "python" || hash.startsWith("python/") ? "build" : hash === "map" ? "map" : hash === "reviews" || reviewIdFromHash(`#${hash}`) ? "review" : "home";
function syncField(route) {
  document.body.dataset.route = route;
  const wasOn = backdropOn;
  backdropOn = backdropRoutes.has(route);
  document.body.toggleAttribute("data-backdrop", backdropOn);
  backdrop.setScene(backdropOn ? route : null);
  backdrop.setStage(route === "map" ? 0 : -1);
  if (wasOn && backdropOn && fieldRoute !== route) backdrop.burst();
  if (!field) { fieldRoute = route; return; }
  field.setPaused(voyageCovers || backdropOn);
  field.setMode(route);
  field.setStage(route === "home" || route === "map" ? 0 : -1);
  if (fieldRoute && fieldRoute !== route) field.burst();
  fieldRoute = route;
}
async function startField() {
  const host = document.querySelector("#neural-field");
  try {
    const { mountNeuralField } = await import("./neural-field.js");
    const stats = document.querySelector("[data-neural-stats]");
    field = mountNeuralField(host, { direction: "field", reduced: isReduced, onStats: (text) => stats.textContent = text });
    syncField(document.body.dataset.route || "home");
    field.setPaused(voyageCovers || backdropOn);
  } catch {
    host.dataset.field = "unavailable";
  }
}
function languageUI() {
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === currentLanguage())));
}
let wantedLanguage = null;
document.querySelectorAll("[data-lang]").forEach((b) => b.onclick = async () => {
  const wanted = b.dataset.lang;
  if (wanted === (wantedLanguage ?? currentLanguage())) return;
  wantedLanguage = wanted;
  try { await setLanguage(wanted); } catch { /* the dictionary could not be downloaded: stay as we are */ }
  if (wantedLanguage !== wanted) return;
  wantedLanguage = null;
  state.language = currentLanguage();
  save();
  languageUI();
  simpleView?.repaint();
  projectView?.repaint?.();
  // The voyage draws its example question in the interface language, so Home is drawn again.
  if (voyageView) render(false);
});
document.querySelector(".skip").onclick = (e) => {
  e.preventDefault();
  document.querySelector("#main").focus();
};
window.addEventListener("hashchange", () => render());
window.addEventListener("storage", (event) => {
  if (event.key !== null && event.key !== COURSE_KEY && event.key !== HUNT_KEY && event.key !== PYTHON_KEY) return;
  // Updated in place: open pages keep working with the same objects, now holding the newer progress.
  const language = state.language;
  Object.assign(state, loadState(storage), {language});
  Object.assign(projectState, loadHunt(storage));
  // Steps finished in another tab are adopted; code being typed in this tab is left alone.
  pythonState.done = loadPython(storage).done;
  applyDeviceMotion();
});
function start() {
  languageUI();
  render(false);
  if (history.state?.harborScroll) window.scrollTo(0, history.state.harborScroll);
  // Paint the text first, then bring in the 3D layer.
  requestAnimationFrame(() => setTimeout(startField, 0));
}
// A saved choice wins; otherwise follow the browser. Load the dictionary before the first paint.
const startLanguage = isLanguage(state.language) ? state.language : preferredLanguage();
if (startLanguage === "en") start();
else setLanguage(startLanguage).catch(() => setLanguage("en")).finally(start);



