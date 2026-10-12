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
  vercel: {label: 'Website hosting service', description: 'A service that publishes a website at an address visitors can open.'}
};

const essentials = ['api', 'llm', 'tokens', 'context', 'inference', 'embeddings', 'rag', 'agents', 'ollama'];
const building = ['javascript', 'nodejs', 'threejs', 'react', 'nextjs', 'typescript', 'python', 'fastapi', 'sdk', 'vector-db', 'mcp', 'pytorch', 'finetuning', 'git', 'github', 'npm', 'vercel'];

export const learningPaths = [
  {
    id: 'essentials',
    title: 'Start with the AI basics',
    description: 'Nine short lessons about asking, understanding, looking things up, and taking useful steps. Start here without a technical background.',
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
  }
];
