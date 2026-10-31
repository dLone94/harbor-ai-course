// Start with the ideas, then choose the tools. Paths change navigation, not saved lesson IDs.
import {lessons} from './course.js';
export const conceptKinds = {
  javascript: {label: 'Programming language', description: 'A way to write instructions a computer follows.'},
  nodejs: {label: 'Runs JavaScript on a computer', description: 'Software that runs JavaScript outside a web browser.'},
  threejs: {label: '3D pictures on a web page', description: 'Reusable JavaScript tools for drawing objects and movement.'},
  react: {label: 'Building blocks for app screens', description: 'Reusable tools for building and updating pieces of a screen.'},
  nextjs: {label: 'A kit for building websites', description: 'Tools and structure for organizing a React website.'},
  typescript: {label: 'JavaScript with extra checks', description: 'JavaScript with checks for the kinds of information code expects.'},
  python: {label: 'Programming language', description: 'A way to write instructions for jobs such as handling files or using AI.'},
  fastapi: {label: 'Python tool for building APIs', description: 'Tools for letting other apps send requests to Python code.'},
  api: {label: 'How programs talk to each other', description: 'Rules for what one program can ask another and how to ask.'},
  sdk: {label: 'Ready-made code toolkit', description: 'Ready-made code and guidance for working with a service or platform.'},
  pytorch: {label: 'Toolkit for training AI', description: 'Tools for training models and using trained models.'},
  ollama: {label: 'Runs AI on your own computer', description: 'Installed software that runs supported models on your computer.'},
  llm: {label: 'AI that writes text', description: 'AI software that uses learned text patterns to produce replies.'},
  tokens: {label: 'Small pieces of text', description: 'The smaller units a model uses to handle and count text.'},
  context: {label: 'How much the AI can read at once', description: 'The limited space for instructions, evidence, and a model response.'},
  inference: {label: 'The AI answering you', description: 'Producing a new result with skills the model already learned.'},
  rag: {label: 'Look it up, then answer', description: 'Finding information, then giving it to a model for a reply.'},
  embeddings: {label: 'Meaning turned into numbers', description: 'Number lists that software compares to find related content.'},
  'vector-db': {label: 'Finds things with similar meaning', description: 'Storage that finds saved number lists similar to a question’s list.'},
  mcp: {label: 'A plug that connects AI to tools', description: 'Common message rules connecting compatible AI apps and tools.'},
  agents: {label: 'AI that takes steps for you', description: 'A model-guided system that chooses allowed actions toward a goal.'},
  finetuning: {label: 'Extra training for a model', description: 'More practice that changes an existing model’s learned settings.'},
  git: {label: 'Saves the history of your code', description: 'A tool that records project history and separate lines of work.'},
  github: {label: 'Online home for code projects', description: 'A place to store Git projects and review proposed code changes.'},
  npm: {label: 'Installs ready-made code', description: 'A tool for installing reusable code and running project commands.'},
  vercel: {label: 'Puts your website online', description: 'A service that publishes a website at an address visitors can open.'},
  frontend: {label: 'The part of an app you see', description: 'The screen, choices, and controls you see and interact with.'},
  backend: {label: 'The hidden part of an app', description: 'Code that checks requests, applies rules, and handles information.'},
  server: {label: 'A computer that answers requests', description: 'Software, or its computer, that receives requests and provides replies.'},
  database: {label: 'Where an app keeps its data', description: 'Information software can save, find, and update as records.'},
  cloud: {label: 'Computers you rent online', description: 'Real computers provide computing or storage through a network.'},
  'frontier-model': {label: 'The most advanced AI models', description: 'A model near the leading edge of AI capability for its time.'},
  multimodal: {label: 'Text, pictures, sound and more', description: 'A capability to work with supported text, images, audio, or other media.'},
  'open-weights': {label: 'An AI model you can download', description: 'A release makes learned-number files obtainable under its terms.'},
  parameters: {label: 'The numbers a model learned', description: 'Numbers learned during training that affect a model’s calculations.'},
  hallucinations: {label: 'Confident but wrong answers', description: 'Generated information can sound convincing while being false or unsupported.'},
  prompt: {label: 'Your request to AI', description: 'The instructions and useful information you give a model for a task.'},
  'system-prompts': {label: 'Hidden instructions from the app', description: 'Instructions supplied by the app to guide the model’s role and behaviour.'},
  'api-keys': {label: 'A secret password for a service', description: 'Secret credentials a service uses to identify a caller and check access.'},
  attention: {label: 'How the AI links words together', description: 'A model calculation that weighs how pieces of the available text relate to one another.'},
  pretraining: {label: 'How a model first learns', description: 'Initial training that adjusts a model’s settings using many examples.'},
  temperature: {label: 'Focused or creative replies', description: 'A setting that changes how strongly generation favours more likely next pieces of text.'},
  json: {label: 'Neatly labelled data', description: 'A text format with named fields that software can read and check.'}
};

const essentials = ['llm', 'prompt', 'system-prompts', 'tokens', 'context', 'embeddings', 'attention', 'parameters', 'pretraining', 'inference', 'temperature', 'hallucinations', 'rag', 'finetuning', 'api', 'api-keys', 'json', 'agents', 'mcp', 'multimodal', 'frontier-model', 'open-weights', 'ollama'];
const building = ['frontend', 'backend', 'server', 'database', 'cloud', 'javascript', 'react', 'typescript', 'nodejs', 'nextjs', 'threejs', 'python', 'fastapi', 'sdk', 'vector-db', 'pytorch', 'npm', 'git', 'github', 'vercel'];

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
  const titles = {essentials: 'AI basics quiz', 'build-app': 'App-building quiz', all: 'Full course quiz'};
  const descriptions = {
    essentials: `One question for each of the ${essentials.length} AI basics lessons.`,
    'build-app': `One question for each of the ${building.length} app-building lessons.`,
    all: `One question for each of all ${lessons.length} lessons, from both paths.`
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
      {name: 'JavaScript', description: 'The language that tells a web page what to do, like showing your note after you press Save.', lessonId: 'javascript'},
      {name: 'Node.js', description: 'A program that runs JavaScript on a computer or server instead of inside the browser.', lessonId: 'nodejs'},
      {name: 'Three.js', description: 'A ready-made JavaScript toolbox for drawing moving 3D pictures on a web page.', lessonId: 'threejs'}
    ],
    takeaway: 'One is a language, one runs that language, and one is a toolbox written in it.'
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
      {name: 'Training', description: 'Teaching a model with lots of examples. This changes what it knows and happens before anyone uses it.', lessonId: 'pretraining'},
      {name: 'Inference', description: 'Using the finished model to answer a question. Asking does not teach it anything new.', lessonId: 'inference'},
      {name: 'RAG', description: 'Looking up the right document first, then giving it to the model together with the question.', lessonId: 'rag'}
    ],
    takeaway: 'Training is learning. Inference is answering. RAG is answering with the book open.'
  },
  {
    id: 'frontend-backend',
    title: 'Frontend or backend?',
    items: [
      {name: 'Frontend', description: 'Everything you see and click: the text box, the Save button, and the list of notes.', lessonId: 'frontend'},
      {name: 'Backend', description: 'The hidden part that checks your note, saves it, and sends back the result.', lessonId: 'backend'}
    ],
    takeaway: 'A button can look like it works while nothing is saved. Check both parts.'
  },
  {
    id: 'model-properties',
    title: 'Frontier, multimodal, or open weights?',
    items: [
      {name: 'Frontier model', description: 'One of the newest and most capable AI models available right now.', lessonId: 'frontier-model'},
      {name: 'Multimodal', description: 'An AI that can handle more than text, for example a photo plus a question about it.', lessonId: 'multimodal'},
      {name: 'Open weights', description: 'A model whose files you can download and run yourself, if you follow its licence.', lessonId: 'open-weights'}
    ],
    takeaway: 'Three separate labels. A model can have all three, some, or none, so check each one on its own model page.'
  }
];
