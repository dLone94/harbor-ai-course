// Start with the ideas, then choose the tools. Paths change navigation, not saved lesson IDs.
import {lessons} from './course.js';
export const conceptKinds = {
  javascript: {label: 'Programming language', description: 'A way to write instructions a computer follows.'},
  nodejs: {label: 'JavaScript runtime', description: 'Software that runs JavaScript outside a web browser.'},
  threejs: {label: '3D drawing library', description: 'Reusable JavaScript tools for drawing objects and movement.'},
  react: {label: 'Screen-building library', description: 'Reusable tools for building and updating pieces of a screen.'},
  nextjs: {label: 'Website framework', description: 'Tools and structure for organizing a React website.'},
  typescript: {label: 'Code-checking language', description: 'JavaScript with checks for the kinds of information code expects.'},
  python: {label: 'Programming language', description: 'A way to write instructions for jobs such as handling files or using AI.'},
  fastapi: {label: 'Python API framework', description: 'Tools for letting other apps send requests to Python code.'},
  api: {label: 'Communication agreement', description: 'Rules for what one program can ask another and how to ask.'},
  sdk: {label: 'Developer toolkit', description: 'Ready-made code and guidance for working with a service or platform.'},
  pytorch: {label: 'AI development framework', description: 'Tools for training models and using trained models.'},
  ollama: {label: 'Local model app', description: 'Installed software that runs supported models on your computer.'},
  llm: {label: 'Text-generating model', description: 'AI software that uses learned text patterns to produce replies.'},
  tokens: {label: 'Text pieces', description: 'The smaller units a model uses to handle and count text.'},
  context: {label: 'Working-space limit', description: 'The limited space for instructions, evidence, and a model response.'},
  inference: {label: 'Using a trained model', description: 'Producing a new result with skills the model already learned.'},
  rag: {label: 'Look-up-and-answer method', description: 'Finding information, then giving it to a model for a reply.'},
  embeddings: {label: 'Meaning represented by numbers', description: 'Number lists that software compares to find related content.'},
  'vector-db': {label: 'Similarity-search storage', description: 'Storage that finds saved number lists similar to a question’s list.'},
  mcp: {label: 'Shared tool protocol', description: 'Common message rules connecting compatible AI apps and tools.'},
  agents: {label: 'AI system that takes steps', description: 'A model-guided system that chooses allowed actions toward a goal.'},
  finetuning: {label: 'Additional model training', description: 'More practice that changes an existing model’s learned settings.'},
  git: {label: 'Version-control tool', description: 'A tool that records project history and separate lines of work.'},
  github: {label: 'Online project service', description: 'A place to store Git projects and review proposed code changes.'},
  npm: {label: 'Package manager', description: 'A tool for installing reusable code and running project commands.'},
  vercel: {label: 'Website hosting service', description: 'A service that publishes a website at an address visitors can open.'},
  frontend: {label: 'Visible part of an app', description: 'The screen, choices, and controls you see and interact with.'},
  backend: {label: 'Work behind the screen', description: 'Code that checks requests, applies rules, and handles information.'},
  server: {label: 'Request-serving role', description: 'Software, or its computer, that receives requests and provides replies.'},
  database: {label: 'Organized information storage', description: 'Information software can save, find, and update as records.'},
  cloud: {label: 'Remote computing services', description: 'Real computers provide computing or storage through a network.'},
  'frontier-model': {label: 'Leading capability level', description: 'A model near the leading edge of AI capability for its time.'},
  multimodal: {label: 'More than one information type', description: 'A capability to work with supported text, images, audio, or other media.'},
  'open-weights': {label: 'Available learned model settings', description: 'A release makes learned-number files obtainable under its terms.'},
  parameters: {label: 'Learned numerical settings', description: 'Numbers learned during training that affect a model’s calculations.'},
  hallucinations: {label: 'Plausible but unsupported replies', description: 'Generated information can sound convincing while being false or unsupported.'},
  prompt: {label: 'Your request to AI', description: 'The instructions and useful information you give a model for a task.'},
  'system-prompts': {label: 'App-wide instructions', description: 'Instructions supplied by the app to guide the model’s role and behavior.'},
  'api-keys': {label: 'Service access credentials', description: 'Secret credentials a service uses to identify a caller and check access.'},
  attention: {label: 'Connections within a message', description: 'A model calculation that weighs how pieces of the available text relate to one another.'},
  pretraining: {label: 'Learning before use', description: 'Initial training that adjusts a model’s settings using many examples.'},
  temperature: {label: 'Response variety setting', description: 'A setting that changes how strongly generation favors more likely next pieces of text.'},
  json: {label: 'Structured information format', description: 'A text format with named fields that software can read and check.'},
  canvas: {label: 'Drawing board in a page', description: 'An area of a web page that code paints on, one frame at a time.'},
  webgl: {label: 'Fast drawing in the browser', description: 'A browser feature that draws through the graphics chip.'},
  gpu: {label: 'Chip for many sums at once', description: 'Hardware that draws screens and runs AI models by calculating in parallel.'},
  shaders: {label: 'Tiny rule for every pixel', description: 'A small program the graphics chip runs for each point and pixel.'},
  particles: {label: 'Picture made of moving dots', description: 'Thousands of small dots that each follow one simple rule.'}
};

const essentials = ['llm', 'prompt', 'system-prompts', 'tokens', 'context', 'embeddings', 'attention', 'parameters', 'pretraining', 'inference', 'temperature', 'hallucinations', 'rag', 'finetuning', 'api', 'api-keys', 'json', 'agents', 'mcp', 'multimodal', 'frontier-model', 'open-weights', 'ollama'];
const building = ['frontend', 'backend', 'server', 'database', 'cloud', 'javascript', 'react', 'typescript', 'nodejs', 'nextjs', 'threejs', 'canvas', 'webgl', 'gpu', 'shaders', 'particles', 'python', 'fastapi', 'sdk', 'vector-db', 'pytorch', 'npm', 'git', 'github', 'vercel'];

export const learningPaths = [
  {
    id: 'essentials',
    title: 'Start with the AI basics',
    description: 'Begin with what an AI model does. Then learn how to give it useful information, understand its tools, and check its work. No coding experience needed.',
    lessonIds: essentials
  },
  {
    id: 'build-app',
    title: 'Meet the tools that build an app',
    description: 'Start with the screen, the work behind it, and saved information. Then meet the languages and tools a coding helper can use to build and publish an app.',
    lessonIds: building
  },
  {
    id: 'all',
    title: 'Explore the whole course',
    description: 'Follow both paths in beginner order: understand the AI helper first, then the app and the tools it can help you use.',
    lessonIds: [...essentials, ...building]
  }
];

// The full review keeps its original order: saved exam answers use these indices.
// Path reviews follow their own teaching order and keep separate answer records.
export function reviewForPath(pathId = 'all') {
  const path = learningPaths.find(item => item.id === pathId);
  if (!path) return undefined;
  const titles = {essentials: 'AI basics review', 'build-app': 'App-building review', all: 'Full course review'};
  const descriptions = {
    essentials: `Review the ${essentials.length} concepts from the AI basics path.`,
    'build-app': `Review the ${building.length} concepts from the app-building path.`,
    all: `An optional review of all ${lessons.length} concepts from both learning paths.`
  };
  return {
    id: path.id,
    title: titles[path.id],
    description: descriptions[path.id],
    lessonIds: path.id === 'all' ? lessons.map(lesson => lesson.id) : [...path.lessonIds],
    href: path.id === 'all' ? '#exam' : `#exam/${path.id}`,
    nextPathId: path.id === 'essentials' ? 'build-app' : null
  };
}

export function reviewLessons(pathId = 'all') {
  const review = reviewForPath(pathId);
  if (!review) return [];
  const byId = new Map(lessons.map(lesson => [lesson.id, lesson]));
  return review.lessonIds.map(id => byId.get(id));
}

export function reviewIdFromHash(hash) {
  if (typeof hash !== 'string') return undefined;
  const match = /^#?exam(?:\/(essentials|build-app|all))?\/?$/.exec(hash);
  return match ? match[1] || 'all' : undefined;
}

export const comparisonCards = [
  {
    id: 'javascript-node-three',
    title: 'JavaScript, Node.js, or Three.js?',
    items: [
      {name: 'JavaScript', description: 'The language the helper can use to make Save respond and update the note list.', lessonId: 'javascript'},
      {name: 'Node.js', description: 'Software that runs JavaScript outside the browser, such as a service reading notes.json.', lessonId: 'nodejs'},
      {name: 'Three.js', description: 'JavaScript tools the helper can use to draw and animate a 3D note-card preview.', lessonId: 'threejs'}
    ],
    takeaway: 'One is a language, one runs that language, and one is a toolkit written for that language.'
  },
  {
    id: 'api-sdk',
    title: 'API, MCP, or SDK?',
    items: [
      {name: 'API', description: 'Like a menu: it tells a program what it can ask for and how to ask.', lessonId: 'api'},
      {name: 'MCP', description: 'Like a shared plug: compatible AI apps can discover and use connected tools in the same way.', lessonId: 'mcp'},
      {name: 'SDK', description: 'Like a ready-made toolkit: it supplies code that helps a developer make those connections.', lessonId: 'sdk'}
    ],
    takeaway: 'These can work together. An MCP tool can call an API, and an SDK can help a developer build either connection.'
  },
  {
    id: 'training-inference-rag',
    title: 'Training, inference, or RAG?',
    items: [
      {name: 'Training', description: 'Reviewed Bug/Feature examples change a separate classifier’s learned settings.', lessonId: 'pytorch'},
      {name: 'Inference', description: 'Use an already-trained model to generate a new Save proposal without changing its learned settings.', lessonId: 'inference'},
      {name: 'RAG', description: 'Find the actual storage documentation and supply it before generating an explanation of Save.', lessonId: 'rag'}
    ],
    takeaway: 'Training changes learned settings. Inference uses them. RAG supplies looked-up information for an inference request.'
  },
  {
    id: 'frontend-backend',
    title: 'Frontend or backend?',
    items: [
      {name: 'Frontend', description: 'The Notes input, Save button, note cards, and result feedback you see and use.', lessonId: 'frontend'},
      {name: 'Backend', description: 'The code checking the title, saving the record, and returning the actual result.', lessonId: 'backend'}
    ],
    takeaway: 'A coding helper can build both. A responsive screen and a genuinely saved record need separate checks.'
  },
  {
    id: 'model-properties',
    title: 'Frontier, multimodal, or open weights?',
    items: [
      {name: 'Frontier model', description: 'A capability level near the leading edge. Relevant coding checks still matter.', lessonId: 'frontier-model'},
      {name: 'Multimodal', description: 'Supported information types, such as a written bug report plus a screenshot.', lessonId: 'multimodal'},
      {name: 'Open weights', description: 'Obtainable learned-number files for a model release, with terms and runtime needs.', lessonId: 'open-weights'}
    ],
    takeaway: 'These describe different properties and can overlap. Writing an open-weight integration does not make the coding helper’s own model open-weight.'
  }
];
