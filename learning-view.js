import {arrowUpRight} from './ui-icons.js';
// Shared, accessible presentation for the four-part lesson framework.
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Lines starting with "→" are the reply each request gets; they are tinted.
const comparisonText = text => esc(text).split('\n').map(line => line.trimStart().startsWith('→') ? `<span class="comparison-result">${line}</span>` : line).join('\n');
export function comparisonMarkup(lesson) {
  const comparison = lesson.learning.comparison;
  return `<figure class="learning-comparison" aria-labelledby="comparison-${lesson.id}"><figcaption><p class="eyebrow">03 / See the difference</p><h2 id="comparison-${lesson.id}">${esc(lesson.learning.comparisonTitle || 'From input to outcome')}</h2></figcaption><div class="comparison-pair"><div class="comparison-input"><h3>${esc(comparison.beforeLabel)}</h3><pre>${comparisonText(comparison.before)}</pre></div><span class="comparison-arrow" aria-hidden="true">→</span><div class="comparison-output"><h3>${esc(comparison.afterLabel)}</h3><pre>${comparisonText(comparison.after)}</pre></div></div><p class="comparison-caption">${esc(comparison.caption)}</p></figure>`;
}

export function frameworkMarkup(lesson) {
  return `<section class="learning-framework" aria-label="Understand ${esc(lesson.title)}"><aside class="why-callout"><p class="eyebrow">02 / Why it matters</p><h2>${esc(lesson.learning.whyTitle || 'Where you’ll meet it')}</h2><p>${esc(lesson.learning.whyItMatters)}</p></aside>${comparisonMarkup(lesson)}</section>`;
}

export function connectionsMarkup(lesson, lessons, href = id => `#lesson/${id}`) {
  const titles = new Map(lessons.map(item => [item.id, item.title]));
  const links = ids => ids.map(id => `<a class="connection-pill" href="${esc(href(id))}">${esc(titles.get(id))}<span aria-hidden="true">${arrowUpRight}</span></a>`).join('');
  return `<nav class="lesson-connections" aria-label="How ${esc(lesson.title)} fits"><p class="eyebrow">04 / How it fits</p><h2>Connect this idea</h2><div class="connection-groups"><div><h3>Comes after</h3><p class="small">Helpful to meet first</p><div class="connection-pills">${lesson.learning.comesAfter.length ? links(lesson.learning.comesAfter) : '<p class="small">Start here. You can learn this idea first.</p>'}</div></div><div><h3>Unlocks / Next up</h3><p class="small">Put this idea to work</p><div class="connection-pills">${links(lesson.learning.unlocks)}</div></div></div><a class="text-link" href="#map">See the whole system →</a></nav>`;
}

// These are conceptual groups, not a claim that training happens on every request.
export const pipelineStages = [
  {
    title: 'Input & Packaging',
    description: 'Give the model an instruction and put information into forms it can use.',
    example: '“What is our return policy?” becomes a prompt, text pieces, and numbers used to find related information.',
    core: ['prompt', 'system-prompts', 'tokens', 'embeddings', 'multimodal'],
    supporting: ['frontend', 'javascript', 'react', 'typescript', 'canvas', 'webgl', 'shaders', 'particles']
  },
  {
    title: 'The Brain',
    description: 'How a trained model uses the available information to produce an answer.',
    example: 'The model works within limited space, relates parts of the message, and chooses the next pieces of an answer. “Brain” is a metaphor; the model does not think like a person.',
    core: ['llm', 'context', 'attention', 'parameters', 'temperature', 'pretraining', 'inference'],
    supporting: ['pytorch', 'frontier-model', 'open-weights', 'ollama', 'gpu']
  },
  {
    title: 'Grounding & Memory',
    description: 'Supply evidence, find saved information, and tell lookup apart from more training.',
    example: 'Retrieve the actual policy before answering. Fine-tuning is separate preparation that changes learned settings; retrieving a fact does not retrain the model.',
    core: ['rag', 'finetuning', 'hallucinations', 'vector-db', 'database'],
    supporting: []
  },
  {
    title: 'Real-World Action',
    description: 'Connect an answer to useful tools, a working app, and a result you can check.',
    example: 'A service receives a request, returns a structured reply, and an agent may use allowed tools. Check the result before sharing it.',
    core: ['api', 'api-keys', 'json', 'agents', 'mcp'],
    supporting: ['sdk', 'backend', 'server', 'nodejs', 'python', 'fastapi', 'nextjs', 'threejs', 'git', 'github', 'npm', 'vercel', 'cloud']
  }
];

const stageLayers = ['L0–L1', 'L1–L2', 'L2–L4', 'L5–L6'];
export function pipelineDetail(index) {
  const stage = pipelineStages[index];
  return `<p class="eyebrow">Stage ${index + 1} / 4 · ${stageLayers[index]} lit</p><h2>${esc(stage.title)}</h2><p>${esc(stage.example)}</p>`;
}

export function pipelineMarkup(lessons, completedIds) {
  const byId = new Map(lessons.map(lesson => [lesson.id, lesson]));
  const completed = new Set(completedIds);
  const nodes = ids => ids.map(id => {
    const lesson = byId.get(id), done = completed.has(id);
    return `<a class="pipeline-node" href="#lesson/${id}" data-completed="${done}"><span>${esc(lesson.title)}</span><span aria-hidden="true">${done ? '✓' : arrowUpRight}</span>${done ? '<span class="sr-only">Completed</span>' : ''}</a>`;
  }).join('');
  return `<div class="pipeline-flow">${pipelineStages.map((stage, index) => `<section class="pipeline-stage" aria-labelledby="stage-${index}"><button class="pipeline-heading" id="stage-${index}" data-stage="${index}" aria-pressed="${index === 0}" aria-controls="pipeline-detail"><span class="stage-number">Stage 0${index + 1}</span><strong>${esc(stage.title)}</strong></button><p>${esc(stage.description)}</p><div class="pipeline-nodes">${nodes(stage.core)}</div>${stage.supporting.length ? `<h3>Tools around this stage</h3><div class="pipeline-nodes supporting-nodes">${nodes(stage.supporting)}</div>` : ''}</section>`).join('')}</div><section id="pipeline-detail" class="pipeline-detail" aria-live="polite" aria-atomic="true">${pipelineDetail(0)}</section>`;
}
