// Pictures are teaching analogies. The accompanying text explains the real software idea.
export const illustrations = {
  javascript: {
    src: './assets/illustrations/javascript.webp',
    alt: 'A doorbell press starts a sequence of instructions and a visible response.',
    caption: 'Press the bell. Follow the instructions.',
    explanation: 'A doorbell responds because something connects the press to an action. JavaScript does that for a website: your tap can start a search and change the screen.',
    notes: [
      'The button stands for an action you take, such as pressing Ask.',
      'The instructions tell the website what to do when that action happens.',
      'The response is something you can see, such as “Searching manuals…”.'
    ]
  },
  nodejs: {
    src: './assets/illustrations/nodejs.webp',
    alt: 'A coordinator receives requests while a helper retrieves a file.',
    caption: 'Keep the work moving behind the counter.',
    explanation: 'A coordinator can take another request while a file is being fetched. Node.js lets JavaScript run on a computer outside the browser and handle work like this.',
    notes: [
      'Incoming requests are messages from the website asking for help.',
      'While a file or connection is waiting, other ready work can continue.',
      'When the result arrives, the program sends a reply to the website.'
    ]
  },
  threejs: {
    src: './assets/illustrations/threejs.webp',
    alt: 'A small film studio with an avatar, lights, and a camera.',
    caption: 'A tiny film studio inside the browser.',
    explanation: 'A film studio needs a subject, lights, and a camera. Three.js uses the same ideas to draw a 3D scene. New pictures with different poses make the avatar appear to move.',
    notes: [
      'The character is built from shapes with surfaces such as metal or fabric.',
      'Lights and a camera determine how the character looks from your viewpoint.',
      'Three.js draws the pictures; separate AI software produces the answer.'
    ]
  },
  react: {
    src: './assets/illustrations/react.webp',
    alt: 'Reusable screen pieces fit together into a website, with one answer piece changing.',
    caption: 'Build a screen from familiar pieces.',
    explanation: 'Imagine reusing the same building blocks for every screen. React calls these pieces components. An answer card keeps its layout while the words inside it change.',
    notes: [
      'A question box, answer card, and avatar panel can each be a reusable component.',
      'The screen remembers current information, such as the latest answer.',
      'React updates the pieces that need to show the new information.'
    ]
  },
  nextjs: {
    src: './assets/illustrations/nextjs.webp',
    alt: 'A building floor plan and signs guide visitors to different rooms.',
    caption: 'Each address leads to the right room.',
    explanation: 'A building uses signs to help people find a room. Next.js helps a React website connect each address to the right page and provides tools for preparing those pages.',
    notes: [
      'A website address is like choosing which room you want to visit.',
      'A route connects that address to its page, such as the manual library.',
      'React still builds the screen pieces inside the chosen page.'
    ]
  },
  typescript: {
    src: './assets/illustrations/typescript.webp',
    alt: 'A round peg fits a round hole, while a triangular piece sits aside beneath a magnifying glass.',
    caption: 'Check that the pieces fit.',
    explanation: 'The round peg fits the round hole; the triangle does not. The shapes stand for kinds of information. TypeScript checks that code uses the expected kind, such as a number for a manual page.',
    notes: [
      'Matching shapes represent the expected kind of value: a page number should be a number, such as 12.',
      'A value of the wrong kind is flagged so the developer can fix it.',
      'The running app still needs to check information arriving from outside.'
    ]
  },
  python: {
    src: './assets/illustrations/python.webp',
    alt: 'A recipe-like sequence turns a large manual into smaller organized passages.',
    caption: 'Follow a recipe for preparing the manuals.',
    explanation: 'A recipe gives instructions in an order that produces a result. A Python program can follow instructions to read a manual, divide it into useful passages, and prepare them for search.',
    notes: [
      'The manual is the starting information, like ingredients for a recipe.',
      'Python runs the steps the developer has written.',
      'The prepared passages can be stored where the assistant can find them.'
    ]
  },
  fastapi: {
    src: './assets/illustrations/fastapi.webp',
    alt: 'A reception desk checks a request form and passes it to the right worker.',
    caption: 'A reception desk for a Python program.',
    explanation: 'A receptionist checks a request and sends it to the right person. FastAPI gives a Python program a similar entrance for questions from another app and a way to return replies.',
    notes: [
      'The browser sends a request, such as a question for the manual search.',
      'FastAPI checks the required details and directs the request to the right code.',
      'The Python program does the work and sends back an answer.'
    ]
  },
  api: {
    src: './assets/illustrations/api.webp',
    alt: 'A restaurant menu and order form connect a customer’s request to a returned order.',
    caption: 'A menu tells you what you can ask for.',
    explanation: 'A menu and order form tell you what a restaurant offers and how to request it. An API defines how one program asks another program for help.',
    notes: [
      'The menu represents the operations the other program makes available.',
      'The order form represents a request in the expected format.',
      'The returned order represents a reply, such as matching manual pages.'
    ]
  },
  sdk: {
    src: './assets/illustrations/sdk.webp',
    alt: 'An open tool bag contains a selection of ready-made tools.',
    caption: 'Start with a prepared tool bag.',
    explanation: 'A useful tool bag saves you from making every tool yourself. An SDK is a collection of ready-made code and other development tools for working with a service or platform.',
    notes: [
      'The prepared tools stand for reusable code and helpful documentation.',
      'A helper function can handle the details of making a request.',
      'The developer still chooses what the app should ask the service to do.'
    ]
  },
  pytorch: {
    src: './assets/illustrations/pytorch.webp',
    alt: 'A practice workbench compares a result with an example and adjusts settings after feedback.',
    caption: 'Practise, measure the mistake, adjust.',
    explanation: 'Practice improves a task when feedback leads to useful changes. PyTorch gives developers tools for the calculations that train AI models and for running models after training.',
    notes: [
      'An example gives the model a task with a result to aim for.',
      'A calculation measures how far its result is from the desired result.',
      'Training adjusts learned numbers; using an existing model does not require training it yourself.'
    ]
  },
  ollama: {
    src: './assets/illustrations/ollama.webp',
    alt: 'A computer contains a local workshop where an installed model handles a question.',
    caption: 'Set up a model in your own workshop.',
    explanation: 'A local workshop keeps the equipment near you. Ollama downloads and runs supported AI models on the computer where it is installed, so an app can ask that local model for a response.',
    notes: [
      'The model must first be downloaded and fit the computer’s capabilities.',
      'Your app sends a question to the model running through Ollama.',
      'An entirely prepared local workflow can work offline; other connected services may still need internet.'
    ]
  },
  llm: {
    src: './assets/illustrations/llm.webp',
    alt: 'Text pieces continue into a longer response produced by a trained text system.',
    caption: 'Build a response from learned text patterns.',
    explanation: 'An LLM is a large language model: software trained on text patterns that can generate a response. It produces text piece by piece, and a fluent answer can still be wrong.',
    notes: [
      'Your question and any supplied manual passages are the starting information.',
      'The trained model uses learned patterns to generate the next pieces of text.',
      'Check the completed explanation against its sources, especially for technical work.'
    ]
  },
  tokens: {
    src: './assets/illustrations/tokens.webp',
    alt: 'A sentence-like row is assembled from whole tiles and split tile pieces.',
    caption: 'A sentence is made of smaller tiles.',
    explanation: 'Models handle text in pieces called tokens. Think of them as sentence tiles: a tile might be a whole word, part of a word, or punctuation. Tokens help measure how much text fits.',
    notes: [
      'The sentence is divided into pieces before the model works with it.',
      'A long equipment name can take several pieces, rather than one token.',
      'The exact pieces depend on the model’s text-splitting system.'
    ]
  },
  context: {
    src: './assets/illustrations/context.webp',
    alt: 'A desk has limited room for a question, useful manual pages, and a reply.',
    caption: 'Keep the useful pages on a limited desk.',
    explanation: 'A desk only holds so much at once. A model’s context window is the limit on text it can work with for the current request, so choose useful information and leave room for the reply.',
    notes: [
      'The question, instructions, and selected manual passages all take space.',
      'The answer needs space too; the limit is measured in tokens.',
      'A context window is working space for this request, not permanent memory.'
    ]
  },
  inference: {
    src: './assets/illustrations/inference.webp',
    alt: 'A prepared model uses its existing settings to turn a new question into a response.',
    caption: 'Put a trained skill to use.',
    explanation: 'After practice comes the job itself. Inference means using a model’s existing learned settings to produce a result for new information, such as a question about a pump alarm.',
    notes: [
      'Training has already prepared the model’s learned settings.',
      'A new question and useful manual passages are supplied to the model.',
      'It produces a response without retraining for that question.'
    ]
  },
  rag: {
    src: './assets/illustrations/rag.webp',
    alt: 'An open manual has a highlighted passage connected by a ribbon to a reply card.',
    caption: 'Open the right manual before answering.',
    explanation: 'Before explaining a procedure, find the right page. RAG means retrieval-augmented generation: search finds useful information, then a model uses that information to draft the answer.',
    notes: [
      'Search finds passages that relate to the person’s question.',
      'Those passages are supplied alongside the question as evidence.',
      'The answer can point back to its sources; the model is not retrained by this search.'
    ]
  },
  embeddings: {
    src: './assets/illustrations/embeddings.webp',
    alt: 'Books with related subjects are grouped near one another, even when their titles differ.',
    caption: 'Put related meanings near each other.',
    explanation: 'A subject shelf puts related books together even if their titles differ. An embedding represents content as a list of numbers that helps software compare similarity of meaning.',
    notes: [
      'A question and a manual passage are each converted into a list of numbers.',
      'Related wording, such as “water flow” and “water circulation”, can have similar representations.',
      'The shelf is an analogy: real embeddings are numbers, and similarity does not prove an answer is correct.'
    ]
  },
  'vector-db': {
    src: './assets/illustrations/vector-db.webp',
    alt: 'An organized filing cabinet retrieves related records while keeping their source details.',
    caption: 'Find related records in a well-kept cabinet.',
    explanation: 'Imagine a filing cabinet that finds related subjects as well as exact labels. A vector database stores embeddings and retrieves similar records, together with details such as the manual and page.',
    notes: [
      'Stored records include number lists representing the manual passages.',
      'A search compares the question’s number list with the stored lists.',
      'A filter can narrow results to the equipment model actually installed on your ship.'
    ]
  },
  mcp: {
    src: './assets/illustrations/mcp.webp',
    alt: 'An assistant connects to compatible tools through matching plugs and a common dock.',
    caption: 'Use a common connector for the tools.',
    explanation: 'A common plug shape makes compatible equipment easier to connect. MCP, the Model Context Protocol, gives compatible AI apps a standard way to discover and use tools and information.',
    notes: [
      'A tool provider describes operations such as searching the manual library.',
      'A compatible app can use the shared protocol to call those operations.',
      'Connection is not permission: the app and tool still enforce allowed access.'
    ]
  },
  agents: {
    src: './assets/illustrations/agents.webp',
    alt: 'An assistant follows a small plan, uses an allowed tool, and checks the result before continuing.',
    caption: 'Take a step. Check what happened.',
    explanation: 'An agent uses a model to choose actions toward a goal. Like following a small plan, it picks an allowed tool, reads the result, and decides whether to continue or finish.',
    notes: [
      'The goal might be to explain an alarm and find its inspection checklist.',
      'The agent uses an allowed action, such as a manual search, and reads what comes back.',
      'Permissions and step limits set boundaries on what it can do.'
    ]
  },
  finetuning: {
    src: './assets/illustrations/finetuning.webp',
    alt: 'Extra reviewed practice examples adjust a trained model, followed by a separate new test.',
    caption: 'Extra practice for a particular job.',
    explanation: 'Fine-tuning continues the training of an existing model on selected examples. It changes learned settings to adapt its behaviour, such as using a consistent answer format.',
    notes: [
      'Reviewed examples demonstrate the behaviour you want the model to learn.',
      'Additional training changes learned numbers inside the model.',
      'Separate test examples check new situations; supplying one manual page is not fine-tuning.'
    ]
  },
  git: {
    src: './assets/illustrations/git.webp',
    alt: 'Project save points follow a main path, with a separate experiment path that can rejoin it.',
    caption: 'Save your work and try a separate path.',
    explanation: 'Git records useful save points in a project’s history. A branch gives an experiment its own line of work, so you can compare a new avatar design with the working version.',
    notes: [
      'A commit records the file changes you have chosen to save.',
      'A branch lets you try a change without immediately combining it with the main version.',
      'A merge combines changes; saving locally does not automatically publish the website.'
    ]
  },
  github: {
    src: './assets/illustrations/github.webp',
    alt: 'A shared project room keeps saved code versions and supports review of a proposed change.',
    caption: 'A shared room for storing and reviewing code.',
    explanation: 'GitHub keeps Git projects online and gives people tools to review proposed changes. Git records the versions; GitHub is the service where the project can be stored and shared.',
    notes: [
      'A push sends recorded versions from a computer to the online repository.',
      'A pull request presents changes so they can be checked before being combined.',
      'Private source code can still supply a public website through an authorized hosting service.'
    ]
  },
  npm: {
    src: './assets/illustrations/npm.webp',
    alt: 'A project checklist selects packaged tools from a supplier and prepares a finished website.',
    caption: 'Get the tools on your project checklist.',
    explanation: 'npm is like a supplier for reusable JavaScript tools. It installs packages a project needs and runs commands the project defines, such as preparing the finished website.',
    notes: [
      'The project’s package.json file lists packages and commands.',
      'A lockfile records the exact package versions chosen for installation.',
      'The build command prepares website files; hosting publishes them separately.'
    ]
  },
  vercel: {
    src: './assets/illustrations/vercel.webp',
    alt: 'Project files become a hosted website that visitors open on a phone and computer.',
    caption: 'Give the finished website an address.',
    explanation: 'Vercel prepares and hosts website files at an online address. When it is authorized to read your GitHub project, it can build an updated version and publish it for visitors.',
    notes: [
      'The source files come from the connected project, such as a GitHub repository.',
      'The build prepares the files that visitors’ browsers will load.',
      'Visitors open the website address on their devices; a separate model on your PC is not automatically hosted.'
    ]
  }
};
