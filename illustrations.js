// Pictures are everyday teaching comparisons. Their captions explain the real software idea.
export const illustrations = {
  "javascript": {
    "src": "./assets/illustrations/javascript.webp",
    "alt": "A doorbell press starts a sequence of instructions and a visible response.",
    "caption": "Press the bell. Follow the instructions.",
    "explanation": "A doorbell responds because something connects the press to an action. JavaScript does that for a website: your tap can start a search and change the screen.",
    "notes": [
      "The button stands for an action you take, such as pressing Ask.",
      "The instructions tell the website what to do when that action happens.",
      "The response is something you can see, such as “Searching recipes…”."
    ]
  },
  "nodejs": {
    "src": "./assets/illustrations/nodejs.webp",
    "alt": "A coordinator receives requests while a helper retrieves a file.",
    "caption": "Keep the work moving behind the counter.",
    "explanation": "A coordinator can take another request while a file is being fetched. Node.js lets JavaScript run on a computer outside the browser and handle work like this.",
    "notes": [
      "Incoming requests are messages from the website asking for help.",
      "While a file or connection is waiting, other ready work can continue.",
      "When the result arrives, the program sends a reply to the website."
    ]
  },
  "threejs": {
    "src": "./assets/illustrations/threejs.webp",
    "alt": "A small film studio with an avatar, lights, and a camera.",
    "caption": "A tiny film studio inside the browser.",
    "explanation": "A film studio needs a subject, lights, and a camera. Three.js uses the same ideas to draw a 3D scene. New pictures with different poses make the avatar appear to move.",
    "notes": [
      "The character is built from shapes with surfaces such as metal or fabric.",
      "Lights and a camera determine how the character looks from your viewpoint.",
      "Three.js draws the pictures; separate AI software produces the answer."
    ]
  },
  "react": {
    "src": "./assets/illustrations/react.webp",
    "alt": "Reusable screen pieces fit together into a website, with one answer piece changing.",
    "caption": "Build a screen from familiar pieces.",
    "explanation": "Imagine reusing the same building blocks for every screen. React calls these pieces components. An answer card keeps its layout while the words inside it change.",
    "notes": [
      "A question box, answer card, and avatar panel can each be a reusable component.",
      "The screen remembers current information, such as the latest answer.",
      "React updates the pieces that need to show the new information."
    ]
  },
  "nextjs": {
    "src": "./assets/illustrations/nextjs.webp",
    "alt": "A building floor plan and signs guide visitors to different rooms.",
    "caption": "Each address leads to the right room.",
    "explanation": "A building uses signs to help people find a room. Next.js helps a React website connect each address to the right page and provides tools for preparing those pages.",
    "notes": [
      "A website address is like choosing which room you want to visit.",
      "A route connects an address to its page, such as a recipe collection.",
      "React still builds the screen pieces inside the chosen page."
    ]
  },
  "typescript": {
    "src": "./assets/illustrations/typescript.webp",
    "alt": "A round peg fits a round hole, while a triangular piece sits aside beneath a magnifying glass.",
    "caption": "Check that the pieces fit.",
    "explanation": "The round peg fits the round hole; the triangle does not. The shapes stand for kinds of information. TypeScript checks that code uses the kind it expects, such as a number for a book page.",
    "notes": [
      "Matching shapes represent the expected kind of value: a page number should be a number, such as 12.",
      "A value of the wrong kind is flagged so the developer can fix it.",
      "The running app still needs to check information arriving from outside."
    ]
  },
  "python": {
    "src": "./assets/illustrations/python.webp",
    "alt": "An apple-cover cookbook and instruction cards lead by an arrow to a box of apple, soup, and bread recipe cards.",
    "caption": "Give the computer a recipe to follow.",
    "explanation": "A recipe sets out steps in order. A Python program does the same for a computer. It could read your recipe collection and divide the text into useful sections for a search.",
    "notes": [
      "The cookbook is the starting information the program reads.",
      "The instruction cards stand for steps written by the developer.",
      "The recipe-card box stands for shorter sections saved for a later search."
    ]
  },
  "fastapi": {
    "src": "./assets/illustrations/fastapi.webp",
    "alt": "A reception desk checks a request form and passes it to the right worker.",
    "caption": "A reception desk for a Python program.",
    "explanation": "A receptionist checks a request and sends it to the right person. FastAPI gives a Python program a similar entrance for questions from another app and a way to return replies.",
    "notes": [
      "The browser sends a request, such as a question for the recipe book search.",
      "FastAPI checks the required details and directs the request to the right code.",
      "The Python program does the work and sends back an answer."
    ]
  },
  "api": {
    "src": "./assets/illustrations/api.webp",
    "alt": "A restaurant menu and order form connect a customer’s request to a returned order.",
    "caption": "A menu tells you what you can ask for.",
    "explanation": "A menu and order form tell you what a restaurant offers and how to request it. An API defines how one program asks another program for help.",
    "notes": [
      "The menu represents the operations the other program makes available.",
      "The order form represents a request in the expected format.",
      "The returned order stands for a reply, such as the weather forecast you requested."
    ]
  },
  "sdk": {
    "src": "./assets/illustrations/sdk.webp",
    "alt": "A tool bag holds a screwdriver, measuring tape, ruler, and instructions beside a picture frame that needs a repair.",
    "caption": "Start with a prepared tool bag.",
    "explanation": "A useful tool bag saves you from making every tool yourself. An SDK is a collection of ready-made code and other development tools for working with a service or platform.",
    "notes": [
      "The bag has tools ready for a job, such as fixing the picture frame.",
      "A helper function can handle the details of making a request.",
      "The developer still chooses what the app should ask the service to do."
    ]
  },
  "pytorch": {
    "src": "./assets/illustrations/pytorch.webp",
    "alt": "A hand practises fitting a triangle into a shape board, with sample shapes, a correct example, and a feedback arrow.",
    "caption": "Practise, measure the mistake, adjust.",
    "explanation": "Practice improves a task when feedback leads to useful changes. PyTorch gives developers tools for the calculations that train AI models and for running models after training.",
    "notes": [
      "The correct triangle card stands for an example of the desired result.",
      "The attempted fit is checked against that example, like measuring a model’s mistake.",
      "The feedback arrow stands for another try after adjustment. A model adjusts learned numbers."
    ]
  },
  "ollama": {
    "src": "./assets/illustrations/ollama.webp",
    "alt": "A home laptop shows a chat beside a model cartridge connected by a short cable on the same desk mat.",
    "caption": "Use a model on your own computer.",
    "explanation": "Ollama runs supported AI models on your computer. After downloading a model, an app can send it a question and receive a response. The computer must have enough memory and speed for that model.",
    "notes": [
      "The cartridge is a picture of a downloaded software model; it is not an extra device you need to buy.",
      "The laptop’s chat bubbles show a question and response using that model.",
      "The shared desk mat stands for running locally, on this computer."
    ]
  },
  "llm": {
    "src": "./assets/illustrations/llm.webp",
    "alt": "Text pieces continue into a longer response produced by a trained text system.",
    "caption": "Build a response from learned text patterns.",
    "explanation": "An LLM is a large language model: software trained on text patterns that can generate a response. It produces text piece by piece, and a fluent answer can still be wrong.",
    "notes": [
      "Your question and any extra information are the starting point.",
      "The trained model uses learned patterns to generate the next pieces of text.",
      "Read the draft and check factual claims against reliable sources."
    ]
  },
  "tokens": {
    "src": "./assets/illustrations/tokens.webp",
    "alt": "A sentence-like row is assembled from whole tiles and split tile pieces.",
    "caption": "A sentence is made of smaller tiles.",
    "explanation": "Models handle text in pieces called tokens. Think of them as sentence tiles: a tile might be a whole word, part of a word, or punctuation. Tokens help measure how much text fits.",
    "notes": [
      "The sentence is divided into pieces before the model works with it.",
      "A long word such as “chocolate” may use more than one token.",
      "The exact pieces depend on the model’s text-splitting system."
    ]
  },
  "context": {
    "src": "./assets/illustrations/context.webp",
    "alt": "A small desk holds a question card, two soup-recipe pages, and a blank reply sheet, with extra pages outside its edge.",
    "caption": "A small desk has only so much room.",
    "explanation": "You can only keep so many pages on a small desk. A model also has limited space for the text it uses for one request. Keep useful information in reach and leave room for the reply.",
    "notes": [
      "The question card and two useful recipe pages take space on the desk.",
      "The blank sheet leaves room for the reply. This limit is measured in tokens, the model’s text pieces.",
      "The extra stack stays outside. The desk stands for working space for this request."
    ]
  },
  "inference": {
    "src": "./assets/illustrations/inference.webp",
    "alt": "An apple picture enters a prepared card box and comes out as a matching apple result card.",
    "caption": "Use a skill after the practice is finished.",
    "explanation": "Learning to do a job and doing the job are different steps. Inference is the doing step: a trained model uses its existing settings to produce a new result.",
    "notes": [
      "The prepared box stands for a model that has already been trained.",
      "The apple card stands for new information given to that model.",
      "The matching result shows the model putting its existing skill to use."
    ]
  },
  "rag": {
    "src": "./assets/illustrations/rag.webp",
    "alt": "A highlighted tomato-soup recipe in an open cookbook connects by a ribbon to a matching soup answer card.",
    "caption": "Look up the recipe before answering.",
    "explanation": "To answer a recipe question, open the right page first. RAG does this for an AI reply: search finds useful information, and the model receives that information to help write its answer.",
    "notes": [
      "The cookbook page stands for information found by a search.",
      "The ribbon connects the soup recipe to the reply based on it.",
      "The reply can link back to the page. Looking it up does not retrain the model."
    ]
  },
  "embeddings": {
    "src": "./assets/illustrations/embeddings.webp",
    "alt": "Food, gardening, and travel books sit above a tray where two apple pieces are close together and a flower piece is farther away.",
    "caption": "Put similar ideas close together.",
    "explanation": "You can group books by subject, even when their titles differ. Embeddings compare ideas using numbers. Each item gets a number list, and software compares the lists to find related meanings.",
    "notes": [
      "The books represent different subjects: food, gardening, and travel.",
      "The two nearby apple pieces stand for related ideas; the flower is a different subject.",
      "The tray is a comparison. Real embeddings are number lists, and a match can still need checking."
    ]
  },
  "vector-db": {
    "src": "./assets/illustrations/vector-db.webp",
    "alt": "An apple search card points into a cabinet of food, garden, and travel cards, then to an apple result with a source bookmark.",
    "caption": "A cabinet that finds related ideas.",
    "explanation": "Imagine a cabinet that finds related subjects instead of only exact labels. A vector database stores number lists and finds similar ones. It can return the original item and where it came from.",
    "notes": [
      "The apple card on the left stands for what you are looking for.",
      "The cabinet stands for saved items and the number lists used to find related meanings.",
      "The matching card is the result. Its bookmark stands for details of where the information came from."
    ]
  },
  "mcp": {
    "src": "./assets/illustrations/mcp.webp",
    "alt": "An assistant connects to compatible tools through matching plugs and a common dock.",
    "caption": "Use a common connector for the tools.",
    "explanation": "A common plug shape makes compatible devices easier to connect. MCP, the Model Context Protocol, gives compatible AI apps a shared way to find and use tools and information.",
    "notes": [
      "A tool provider describes operations such as searching the recipe book library.",
      "A compatible app can use the shared protocol to call those operations.",
      "Connection is not permission: the app and tool still enforce allowed access."
    ]
  },
  "agents": {
    "src": "./assets/illustrations/agents.webp",
    "alt": "A friendly robot holds a checked plan beside a soup question, a cookbook with a magnifier, and a soup answer card.",
    "caption": "Make a plan, take a step, check the result.",
    "explanation": "An agent is an AI system that chooses steps toward a goal. For a dinner plan, it could look up a recipe, check the ingredients, and decide what to add to a shopping list.",
    "notes": [
      "The soup question is a goal; the checklist stands for a plan to answer it.",
      "The cookbook and magnifier show an allowed search for useful information.",
      "The checked reply is a finished result. The app controls allowed actions and when to stop."
    ]
  },
  "finetuning": {
    "src": "./assets/illustrations/finetuning.webp",
    "alt": "Extra reviewed practice examples adjust a trained model, followed by a separate new test.",
    "caption": "Extra practice for a particular job.",
    "explanation": "Fine-tuning continues the training of an existing model on selected examples. It changes learned settings to adapt its behaviour, such as using a consistent answer format.",
    "notes": [
      "Reviewed examples demonstrate the behaviour you want the model to learn.",
      "Additional training changes learned numbers inside the model.",
      "New examples test whether it improved. Giving it a cookbook page for one reply is a different process."
    ]
  },
  "git": {
    "src": "./assets/illustrations/git.webp",
    "alt": "Project save points follow a main path, with a separate experiment path that can rejoin it.",
    "caption": "Save your work and try a separate path.",
    "explanation": "Git records save points in a project’s history. A branch gives an experiment its own line of work, so you can compare a new button colour with the working website.",
    "notes": [
      "A commit records the file changes you have chosen to save.",
      "A branch lets you try a change without immediately combining it with the main version.",
      "A merge combines changes; saving locally does not automatically publish the website."
    ]
  },
  "github": {
    "src": "./assets/illustrations/github.webp",
    "alt": "A shared project room keeps saved code versions and supports review of a proposed change.",
    "caption": "A shared room for storing and reviewing code.",
    "explanation": "GitHub keeps Git projects online and gives people tools to review proposed changes. Git records the versions; GitHub is the service where the project can be stored and shared.",
    "notes": [
      "A push sends recorded versions from a computer to the online repository.",
      "A pull request presents changes so they can be checked before being combined.",
      "Private source code can still supply a public website through an authorized hosting service."
    ]
  },
  "npm": {
    "src": "./assets/illustrations/npm.webp",
    "alt": "A project checklist selects packaged tools from a supplier and prepares a finished website.",
    "caption": "Get the tools on your project checklist.",
    "explanation": "npm is like a supplier for reusable JavaScript tools. It installs packages a project needs and runs commands the project defines, such as preparing the finished website.",
    "notes": [
      "The project’s package.json file lists packages and commands.",
      "A lockfile records the exact package versions chosen for installation.",
      "The build command prepares website files; hosting publishes them separately."
    ]
  },
  "vercel": {
    "src": "./assets/illustrations/vercel.webp",
    "alt": "Project files become a hosted website that visitors open on a phone and computer.",
    "caption": "Give the finished website an address.",
    "explanation": "Vercel prepares and hosts website files at an online address. When it is authorized to read your GitHub project, it can build an updated version and publish it for visitors.",
    "notes": [
      "The source files come from the connected project, such as a GitHub repository.",
      "The build prepares the files that visitors’ browsers will load.",
      "Visitors open the website address on their devices; a separate model on your PC is not automatically hosted."
    ]
  }
};
