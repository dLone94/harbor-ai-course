import {lessons, chapters} from './course.js';
import {learningPaths} from './learning.js';
import {levels, worlds} from './bughunt-data.js';
import {totalStars, maxStars, nextLevel, levelDone} from './bughunt-state.js';
import {voyageMarkup} from './voyage.js';

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Each route card names a few concepts it covers.
const routeTags = {essentials: ['LLM', 'Tokens', 'Attention', 'RAG', 'MCP'], 'build-app': ['Frontend', 'React', 'Database', 'Git', 'Vercel']};

function pathCard(path, index, completed) {
  const done = path.lessonIds.filter(id => completed.has(id)).length;
  const first = path.lessonIds.find(id => !completed.has(id)) || path.lessonIds[0];
  return `<a class="path-card studio-path path-${index}" href="#lesson/${first}" data-path="${path.id}"><div class="card-top"><span class="eyebrow">ROUTE / 0${index+1}</span><span class="path-count">${path.lessonIds.length} lessons</span></div><div class="path-heading"><h3>${index === 0 ? 'Understand<br>the intelligence.' : 'Build with<br>what you know.'}</h3><span class="path-symbol" aria-hidden="true">${index === 0 ? '◎' : '⌘'}</span></div><p>${index === 0 ? 'From your first prompt to the model behind it. A clear route through the ideas that make AI work.' : 'From an idea to a working app. Meet the languages, services and tools an AI coding assistant reaches for.'}</p><div class="path-tags">${routeTags[path.id].map(tag => `<span>${esc(tag)}</span>`).join('')}</div><div class="path-bottom"><span>${done ? `${done} of ${path.lessonIds.length} completed` : index === 0 ? 'No technical background needed' : 'Learn the tools. Connect the pieces.'}</span><span class="path-arrow" aria-hidden="true">→</span></div><progress value="${done}" max="${path.lessonIds.length}" aria-label="${esc(path.title)} completion"></progress></a>`;
}

// Mono "trace" blocks give each entry point a quick picture of the idea in action.
const spotlightItems = [
  ['llm', '01 / THE MODEL', 'How does a machine write back?', 'IN   “How does it…”\n  ↳ 5 tokens → 32 layers\nOUT  “…one piece at a time.”'],
  ['api', '02 / THE CONNECTION', 'What happens when you press Send?', 'POST /summarize\n  ↳ key ✓ · 200 OK\n  ↳ 184 tokens returned'],
  ['rag', '03 / THE EVIDENCE', 'What if AI could check the source?', 'QUERY  “return policy”\n  ↳ match 0.91 · policy.md §2\nANSWER grounded in source']
];
function spotlights(completed) {
  return `<section class="spotlight-section" aria-label="Featured lessons"><div class="section-head"><div><p class="eyebrow">02 / THREE GOOD ENTRY POINTS</p><h2>The ideas behind<br>the text box.</h2></div><p>Each concept: one plain sentence, a moving example, and a small experiment you run here.</p></div><div class="spotlight-grid">${spotlightItems.map(([id, top, question, trace]) => `<a class="spotlight spotlight-${id}" href="#lesson/${id}" data-path="essentials"><div class="spotlight-top"><span>${top}</span><span class="spotlight-tag">${completed.has(id) ? '✓ COMPLETED' : 'EXPLORE ↗'}</span></div><pre class="spotlight-trace" aria-hidden="true">${esc(trace)}</pre><div class="spotlight-bottom"><div><p class="eyebrow">${esc(lessons.find(l => l.id === id).title)}</p><h3>${question}</h3></div><span class="path-arrow" aria-hidden="true">→</span></div></a>`).join('')}</div></section>`;
}

export function homeMarkup({notice, state, projectState, search, topic, catalog}) {
  const completed = new Set(state.completed.filter(id => lessons.some(l => l.id === id)));
  const path = learningPaths.find(p => p.id === state.learningPath) || learningPaths[0];
  const next = state.started && lessons.some(l => l.id === state.lastLesson) ? state.lastLesson : path.lessonIds.find(id => !completed.has(id)) || path.lessonIds[0];
  const stars = totalStars(projectState);
  return `<main id="main" class="home studio-home neural-home" tabindex="-1">${voyageMarkup({next, pathId: path.id, started: state.started, total: lessons.length})}<div class="page">${notice}
    <section class="learning-status" aria-label="Your learning progress"><div class="status-heading"><span class="eyebrow">YOUR FIELD NOTES</span><strong>${completed.size}<span> / ${lessons.length}</span></strong></div><div class="status-track"><span>${completed.size ? 'Ideas you’ve made your own' : 'Your first signal is waiting'}</span><progress class="glow-progress" value="${completed.size}" max="${lessons.length}" aria-label="Completed lessons"></progress></div><p data-save-status>Saved on this browser</p><a href="#concepts" data-browse class="text-link">Open the index →</a></section>
    <section class="paths-section studio-paths"><div class="section-head"><div><p class="eyebrow">01 / CHOOSE A ROUTE</p><h2>Two routes.<br>One network.</h2></div><p>Start with how models work, or with the tools that ship apps. Every idea links to the next — nothing is a dead end.</p></div><div class="paths">${learningPaths.slice(0, 2).map((p, i) => pathCard(p, i, completed)).join('')}</div></section>
    ${spotlights(completed)}
    <section class="build-studio" aria-label="Bug Hunt game"><div class="build-studio-copy"><p class="eyebrow">03 / FROM KNOWING TO MAKING</p><h2>Less wondering.<br><em>More shipping.</em></h2><p>Play Bug Hunt: find hidden bugs in small apps, tell an AI assistant exactly what went wrong, and check whether its fix really works. Twelve levels, three stars each.</p><a class="primary" href="${projectState.started ? `#build/${nextLevel(projectState).id}` : '#build'}">${projectState.started ? 'Continue Bug Hunt' : 'Play Bug Hunt'} →</a><p class="build-python"><a class="text-link" href="#python">Or learn to read and write Python, step by step →</a></p><p class="build-status">${stars} / ${maxStars} STARS · SAVED HERE</p></div><div class="build-blueprint"><div class="blueprint-top"><span>BUG HUNT</span><span>${levels.length} LEVELS</span></div><nav class="blueprint-missions blueprint-worlds" aria-label="Bug Hunt worlds">${worlds.map((world, i) => { const inWorld = levels.filter(level => level.world === world.id), first = inWorld.find(level => !levelDone(projectState, level)) || inWorld[0]; return `<a href="#build/${first.id}" aria-label="World ${i+1}: ${esc(world.title)}"><span>${inWorld.every(level => levelDone(projectState, level)) ? '✓' : `0${i+1}`}</span><span>${esc(world.title)}</span></a>`; }).join('')}</nav><p class="blueprint-terminal"><span class="prompt-mark" aria-hidden="true">›</span> press Add once<br><span class="fail-mark" aria-hidden="true">✕</span> two tasks appeared · report it · check the fix</p></div></section>
    <section id="concepts" class="catalog-section studio-catalog"><div class="section-head"><div><p class="eyebrow">04 / THE INDEX</p><h2>Query the network.</h2></div><label class="search"><span class="sr-only">Find a concept</span><svg viewBox="0 0 24 24" aria-hidden="true" fill="none"><circle cx="10" cy="10" r="6" stroke="currentColor" stroke-width="1.5"/><path d="m15 15 5 5" stroke="currentColor" stroke-width="1.5"/></svg><input type="search" id="search" placeholder="Search ideas, terms, tools…" aria-label="Find a concept" value="${esc(search)}"></label></div><div class="filters" role="group" aria-label="Filter concepts"><button data-topic="-1" aria-pressed="${topic === -1}">All concepts</button>${chapters.map((c, i) => `<button data-topic="${i}" aria-pressed="${topic === i}">${esc(c.name)}</button>`).join('')}</div><p id="catalog-status" class="catalog-count" aria-live="polite"></p><div class="catalog" id="catalog">${catalog}</div></section>
    <section class="closing-card studio-closing"><div><p class="eyebrow">THE CONNECTION IS THE POINT</p><h2>See the whole system light up.</h2><p>Four stages, from your first prompt to a real-world action.</p></div><a class="primary" href="#map">Open the system map →</a></section></div></main>`;
}
