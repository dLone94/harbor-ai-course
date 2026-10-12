// Start with the ideas, then choose the tools. Paths change navigation, not saved lesson IDs.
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
  context: {label: 'Working-space limit', description: 'The amount of information a model can use for one request.'},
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
  hallucinations: {label: 'Plausible but unsupported replies', description: 'Generated information can sound convincing while being false or unsupported.'}
};

const essentials = ['api', 'llm', 'frontier-model', 'multimodal', 'tokens', 'context', 'parameters', 'inference', 'embeddings', 'rag', 'hallucinations', 'agents', 'open-weights', 'ollama'];
const building = ['frontend', 'backend', 'server', 'database', 'javascript', 'nodejs', 'threejs', 'react', 'nextjs', 'typescript', 'python', 'fastapi', 'sdk', 'vector-db', 'mcp', 'pytorch', 'finetuning', 'git', 'github', 'npm', 'cloud', 'vercel'];

export const learningPaths = [
  {
    id: 'essentials',
    title: 'Start with the AI basics',
    description: 'Fourteen short lessons about AI models, asking questions, looking things up, and checking replies. Start here without a technical background.',
    lessonIds: essentials
  },
  {
    id: 'build-app',
    title: 'Meet the tools that build an app',
    description: 'Explore the languages, screen pieces, connections, and publishing tools. Each tool has a different job; an app does not need every one.',
    lessonIds: building
  },
  {
    id: 'all',
    title: 'Explore the whole course',
    description: 'Follow both paths: the AI ideas first, then the tools developers can use to build and share an app.',
    lessonIds: [...essentials, ...building]
  }
];

export const comparisonCards = [
  {
    id: 'javascript-node-three',
    title: 'JavaScript, Node.js, or Three.js?',
    items: [
      {name: 'JavaScript', description: 'The language used to write instructions, such as responding to a button tap.', lessonId: 'javascript'},
      {name: 'Node.js', description: 'A place to run JavaScript outside the browser, such as a program reading a saved shopping list.', lessonId: 'nodejs'},
      {name: 'Three.js', description: 'A set of JavaScript tools that draws the 3D character and its wave on screen.', lessonId: 'threejs'}
    ],
    takeaway: 'One is a language, one runs that language, and one is a toolkit written for that language.'
  },
  {
    id: 'api-sdk',
    title: 'API or SDK?',
    items: [
      {name: 'API', description: 'The recipe service’s agreement: what you can request, what details to send, and what reply to expect.', lessonId: 'api'},
      {name: 'SDK', description: 'A ready-made toolkit that helps your code follow that agreement, such as a findRecipe function.', lessonId: 'sdk'}
    ],
    takeaway: 'The API defines the conversation. The SDK supplies tools for carrying it out.'
  },
  {
    id: 'training-inference-rag',
    title: 'Training, inference, or RAG?',
    items: [
      {name: 'Training', description: 'Practice with examples and feedback changes the model’s learned settings. PyTorch can help with this work.', lessonId: 'pytorch'},
      {name: 'Inference', description: 'Use the already-trained model for a new result, such as labelling an apple photo.', lessonId: 'inference'},
      {name: 'RAG', description: 'Look up a soup recipe and give it to the model before it writes an answer. This supplies evidence for that request.', lessonId: 'rag'}
    ],
    takeaway: 'Training changes learned settings. Inference uses them. RAG supplies looked-up information for an inference request.'
  },
  {
    id: 'frontend-backend',
    title: 'Frontend or backend?',
    items: [
      {name: 'Frontend', description: 'The café counter and menu: visible choices, buttons, and the order shown to the customer.', lessonId: 'frontend'},
      {name: 'Backend', description: 'The kitchen: checks and work behind the screen that handle the order and return its result.', lessonId: 'backend'}
    ],
    takeaway: 'The frontend is what you use. The backend handles the work behind it. They communicate to complete the task.'
  },
  {
    id: 'model-properties',
    title: 'Frontier, multimodal, or open weights?',
    items: [
      {name: 'Frontier model', description: 'Describes a capability level near the leading edge for its time.', lessonId: 'frontier-model'},
      {name: 'Multimodal', description: 'Describes the supported kinds of information, such as text and images as inputs or outputs.', lessonId: 'multimodal'},
      {name: 'Open weights', description: 'Describes availability of the learned-number files, with terms governing their use.', lessonId: 'open-weights'}
    ],
    takeaway: 'These labels describe different properties. A model can be frontier, multimodal, and open-weight at the same time.'
  }
];
