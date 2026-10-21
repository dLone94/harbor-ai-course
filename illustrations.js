import {coreLessons} from "./core-lessons.js";
// Conceptual AI coding illustrations explain the same task as each lesson.
// These teaching screens simplify software; they are not exact product interfaces.
export const illustrations = {
  "javascript": {
    "src": "./assets/illustrations/ai-javascript.webp",
    "alt": "An AI coding request leads to a Save handler in app.js, then a Notes screen with a newly saved Meeting ideas note.",
    "caption": "Tap Save. Run the instructions. See the new note.",
    "explanation": "The coding helper writes JavaScript that connects a button press to an action. Here, pressing Save runs the instructions that add your note to the screen.",
    "notes": [
      "The request describes the change you want.",
      "The JavaScript handler is the set of instructions attached to Save.",
      "The new note shows the visible result of running those instructions."
    ]
  },
  "nodejs": {
    "src": "./assets/illustrations/ai-nodejs.webp",
    "alt": "A terminal runs node server.js, reads notes.json and returns Meeting ideas to a Notes browser preview.",
    "caption": "Run JavaScript behind the website.",
    "explanation": "Node.js runs JavaScript outside the browser. The helper uses it for a program that receives a request, reads saved notes and sends them back.",
    "notes": [
      "The terminal starts the JavaScript program.",
      "The notes.json file holds the example saved information.",
      "The browser receives that information and displays it."
    ]
  },
  "threejs": {
    "src": "./assets/illustrations/ai-threejs.webp",
    "alt": "A Three.js editor, a thick 3D Meeting ideas card, a camera and light, and a browser view with a turning arrow.",
    "caption": "Build a 3D scene that the browser can draw.",
    "explanation": "The helper uses Three.js to create a three-dimensional note card. A camera chooses the viewpoint, light makes the surface visible, and new frames make the card appear to turn.",
    "notes": [
      "The note card is an object with width, height and depth.",
      "The camera and light determine how that object looks.",
      "The browser draws changing views to show the turn."
    ]
  },
  "react": {
    "src": "./assets/illustrations/ai-react.webp",
    "alt": "One NoteCard component connects to repeated cards in a Notes screen, with Meeting ideas highlighted as a new record.",
    "caption": "Reuse one card design for several notes.",
    "explanation": "React helps the coding helper build a screen from reusable parts. When the notes data changes, React updates the displayed cards to match.",
    "notes": [
      "NoteCard is one reusable set of instructions for drawing a card.",
      "Each note supplies different information to the same design.",
      "Adding Meeting ideas produces another matching card."
    ]
  },
  "nextjs": {
    "src": "./assets/illustrations/ai-nextjs.webp",
    "alt": "A project tree highlights the settings page while a browser changes from /notes to /settings and displays Settings.",
    "caption": "Connect each website address to its page.",
    "explanation": "Next.js gives a React project structure for pages and other website features. The helper connects the settings address to the code that draws the Settings page.",
    "notes": [
      "The project contains code for different pages.",
      "The /settings address selects the settings page.",
      "The browser displays the page that matches the address."
    ]
  },
  "typescript": {
    "src": "./assets/illustrations/ai-typescript.webp",
    "alt": "A done: boolean definition is compared with the wrong text value yes and the corrected value true.",
    "caption": "Catch the wrong kind of value while coding.",
    "explanation": "TypeScript checks the kinds of values that code expects. Here, the helper catches text where a true-or-false value is needed; a successful type check still needs separate behavior tests.",
    "notes": [
      "The definition says done must be true or false.",
      "The text value yes does not match that definition.",
      "The corrected value true passes this kind check."
    ]
  },
  "python": {
    "src": "./assets/illustrations/ai-python.webp",
    "alt": "A Python import script reads notes.csv, skips a blank row and produces imported_notes.json containing two titles.",
    "caption": "Let a script clean and convert a file.",
    "explanation": "The helper writes a Python script to read a notes file and organize its contents. The example keeps real note titles, skips an empty row and writes a new data file.",
    "notes": [
      "The original file contains titles and one blank row.",
      "The script applies the rule to skip a blank title.",
      "The output contains the two usable notes."
    ]
  },
  "fastapi": {
    "src": "./assets/illustrations/ai-fastapi.webp",
    "alt": "A POST /notes request enters a FastAPI Python route, a blank title is rejected and a reply returns note-7 with Meeting ideas.",
    "caption": "Give a Python service a clear request and reply.",
    "explanation": "FastAPI helps the coding helper expose a Python program through an API. This example accepts a note with a title, checks the input and returns the saved record.",
    "notes": [
      "POST /notes is the operation that creates a note.",
      "The route checks the required title and rejects a missing one.",
      "A valid request receives the note's identifier and title."
    ]
  },
  "api": {
    "src": "./assets/illustrations/ai-api.webp",
    "alt": "A documented POST /notes operation, a Meeting ideas title request and a saved note-7 reply, with a missing-title error alternative.",
    "caption": "Send the expected request. Read the actual reply.",
    "explanation": "An API is an agreed way for software to ask other software to do something. Here, the Notes app sends the required title and receives either a saved record or an error.",
    "notes": [
      "The operation describes which information to send.",
      "The request supplies Meeting ideas as the title.",
      "The reply reports the outcome, including an error when information is missing."
    ]
  },
  "sdk": {
    "src": "./assets/illustrations/ai-sdk.webp",
    "alt": "An SDK automation script sends an Add a Notes page and test it request to an AI coding helper, which returns changed-file and test results.",
    "caption": "Use a library to make a software request.",
    "explanation": "An SDK is a software library that helps a program use a service. In this conceptual example, a script asks a coding agent to work on the Notes app and receives its reported result.",
    "notes": [
      "Your script describes the task for the coding agent.",
      "The SDK handles the service's request and response details.",
      "The returned files and test result tell you what happened."
    ]
  },
  "pytorch": {
    "src": "./assets/illustrations/ai-pytorch.webp",
    "alt": "A separate PyTorch experiment predicts Feature for Fix Save, compares it with the Bug label and updates illustrated learned numbers.",
    "caption": "Train your own small classifier with examples.",
    "explanation": "PyTorch helps the coding helper build a separate machine-learning experiment. This classifier learns to sort notes into Bug or Feature by comparing predictions with reviewed labels.",
    "notes": [
      "Fix Save is a training example labelled Bug.",
      "The wrong Feature prediction is compared with that label.",
      "Training adjusts learned numbers; a new note checks how well it learned."
    ]
  },
  "ollama": {
    "src": "./assets/illustrations/ai-ollama.webp",
    "alt": "A laptop shows a Notes app connected to an Ollama local software service with a downloaded model and a summary reply.",
    "caption": "Run a separate model on your own computer.",
    "explanation": "Ollama can run a compatible downloaded model locally. The coding helper connects the Notes app to that separate service so it can request a summary.",
    "notes": [
      "The downloaded model is software stored on the computer.",
      "The Notes app sends a summary request to the local service.",
      "The service returns generated text for the app to display."
    ]
  },
  "llm": {
    "src": "./assets/illustrations/ai-llm.webp",
    "alt": "An Add a Save button request and app.js context enter a model panel, producing a code draft beside a separate Save button check.",
    "caption": "Ask for a draft, then check what it does.",
    "explanation": "An LLM generates text from a prompt and useful context. This conceptual coding example separates the proposed Save handler from the test evidence used to assess it.",
    "notes": [
      "The request and code context tell the model what to work on.",
      "The model produces a suggested code change.",
      "A separate check tests the Save button's behavior."
    ]
  },
  "tokens": {
    "src": "./assets/illustrations/ai-tokens.webp",
    "alt": "Add a Save button is divided into five example text pieces with illustrative numbers and a note that actual splits vary by model.",
    "caption": "A model works with pieces of text.",
    "explanation": "Tokens are the pieces a model uses to process text. The sentence is split into simplified example pieces here; different models can split the same words differently.",
    "notes": [
      "The complete sentence is the text you send.",
      "The small cards show example pieces, including punctuation.",
      "The numbers stand for piece identifiers, not a universal real tokenizer result."
    ]
  },
  "context": {
    "src": "./assets/illustrations/ai-context.webp",
    "alt": "A bounded Context panel contains Fix Save, app.js and a failed test, with reply space reserved and unrelated logs outside.",
    "caption": "Keep the useful information within the working limit.",
    "explanation": "A context window is the model's limited working space for the current task. The helper includes the request, relevant code and test evidence while leaving room for the reply.",
    "notes": [
      "The selected cards supply information needed to fix Save.",
      "Unrelated logs stay outside this example's working context.",
      "Reply space is part of the available capacity too."
    ]
  },
  "inference": {
    "src": "./assets/illustrations/ai-inference.webp",
    "alt": "An Add a Save button prompt enters an already trained model with fixed learned values and produces a Save handler draft.",
    "caption": "Use what the model has already learned.",
    "explanation": "Inference is using a trained model to produce a result for a new input. In this conceptual example, the prompt uses existing learned values to generate a draft.",
    "notes": [
      "The model has already been trained before this request.",
      "The new prompt is processed with those existing learned values.",
      "The result is a draft. Applying its file changes and checking the app are separate steps; generating the draft does not train the model."
    ]
  },
  "rag": {
    "src": "./assets/illustrations/ai-rag.webp",
    "alt": "A storage question retrieves docs/storage.md, highlights Saved in browser storage and produces an answer citing that source.",
    "caption": "Find relevant evidence before answering.",
    "explanation": "RAG adds retrieved information to a model's request. Here, the helper finds the storage document and uses its highlighted passage to explain how Save stores notes.",
    "notes": [
      "The question starts a search for relevant project information.",
      "The selected document supplies the browser-storage evidence.",
      "The answer cites that document so you can check the claim."
    ]
  },
  "embeddings": {
    "src": "./assets/illustrations/ai-embeddings.webp",
    "alt": "Fix Save button and repair Save have nearby example number lists, while Change layout remains separate, producing a candidate match.",
    "caption": "Turn meaning into numbers that can be compared.",
    "explanation": "An embedding represents text as a list of numbers. Similar-looking representations help the search find a potentially relevant note even when the wording differs.",
    "notes": [
      "The stored note and the search query each become a number list.",
      "Their representations are compared with other notes.",
      "Fix Save button is a candidate to inspect, not proof that the answer is correct."
    ]
  },
  "vector-db": {
    "src": "./assets/illustrations/ai-vector-db.webp",
    "alt": "A vector-search table filters for Bug and returns Fix Save button with its original note-7 source identifier.",
    "caption": "Search stored representations and keep the source.",
    "explanation": "A vector database stores searchable number representations alongside records. Here, the helper searches for repair Save, applies the Bug filter and receives the original note.",
    "notes": [
      "Each row combines a note, its representation and useful tags.",
      "The query looks for similarity within the Bug records.",
      "The returned identifier links the result to its stored source."
    ]
  },
  "mcp": {
    "src": "./assets/illustrations/ai-mcp.webp",
    "alt": "An AI coding helper sends a configured inspect_page request to a browser tool and receives an observation that the Save button is missing.",
    "caption": "Let the helper use an allowed tool.",
    "explanation": "MCP provides a standard way to connect AI applications with configured tools and data. This conceptual example lets the coding helper inspect a real page and receive what the tool observed.",
    "notes": [
      "The configured tool describes the request the helper can make.",
      "The allowed request supplies the Notes page address.",
      "The returned observation says Save is missing from that page."
    ]
  },
  "agents": {
    "src": "./assets/illustrations/ai-agents.webp",
    "alt": "An AI coding workspace reads a failed Save test, edits app.js, runs a passing test and finishes after checking.",
    "caption": "Do a task through actions and checked results.",
    "explanation": "An agent can choose and carry out tool actions toward a task. Here, the coding helper reads evidence, changes a file and uses a test result to decide what to do next.",
    "notes": [
      "The failed test identifies a problem with Save.",
      "The helper applies a focused change to the project file.",
      "It runs the test again and checks the result before finishing."
    ]
  },
  "finetuning": {
    "src": "./assets/illustrations/ai-finetuning.webp",
    "alt": "Reviewed code-change response examples enter a separate fine-tuning experiment, producing an updated model checked with a new change.",
    "caption": "Train a separate model on reviewed examples.",
    "explanation": "Fine-tuning changes learned values through additional training. The helper's example trains a separate model on code-change responses, then evaluates it with a change withheld from training.",
    "notes": [
      "Reviewed examples pair code changes with the responses you want.",
      "The training job updates this experiment's model.",
      "A new held-out example tests whether the updated model behaves as intended."
    ]
  },
  "git": {
    "src": "./assets/illustrations/ai-git.webp",
    "alt": "A selected app.js change becomes a local Add Save commit, then a Save experiment branch extends beside the unchanged main history.",
    "caption": "Record a checkpoint, then try a separate change.",
    "explanation": "Git records versions of project files. The helper saves the selected Save change as a commit and uses a branch to try another change from that checkpoint.",
    "notes": [
      "The selected diff shows what will enter the checkpoint.",
      "The Add Save commit records that version locally.",
      "The experiment branch can change while main stays at its existing checkpoint."
    ]
  },
  "github": {
    "src": "./assets/illustrations/ai-github.webp",
    "alt": "A local Add Save commit is pushed to a GitHub notes-app repository, then a pull request shows its changed files, tests and review before merge.",
    "caption": "Share the recorded change for review.",
    "explanation": "GitHub hosts Git repositories and supports collaboration around them. This example shares the helper's change, opens a pull request and reviews the code and checks before merging.",
    "notes": [
      "Push sends the local commit to the hosted repository.",
      "The pull request shows the proposed file changes and check results.",
      "Review helps decide whether the change should be merged."
    ]
  },
  "npm": {
    "src": "./assets/illustrations/ai-npm.webp",
    "alt": "package.json and a lockfile lead to npm install and npm run build, then dist files and a Notes preview.",
    "caption": "Install the project packages and run its commands.",
    "explanation": "npm helps manage JavaScript packages and run commands defined by the project. The helper installs dependencies and builds the Notes app's web files.",
    "notes": [
      "package.json lists packages and scripts; the lockfile records resolved versions.",
      "npm install prepares the required packages.",
      "npm run build runs the defined build and produces finished files."
    ]
  },
  "vercel": {
    "src": "./assets/illustrations/ai-vercel.webp",
    "alt": "A reviewed Notes repository leads to an example Vercel deployment at notes.example and a phone showing a successful Save interaction.",
    "caption": "Publish the website, then try its real address.",
    "explanation": "Vercel can build and host a web project. This conceptual example shows reviewed code becoming a website, followed by a phone check; notes.example is an illustrative address.",
    "notes": [
      "The authorized repository supplies the website's source files.",
      "The deployment builds and publishes the web project.",
      "The phone opens the hosted site and verifies Save, beyond a local build check."
    ]
  },
  "frontend": {
    "src": "./assets/illustrations/ai-frontend.webp",
    "alt": "Conceptual Notes frontend with a title field, Save button and Meeting ideas note.",
    "caption": "The frontend is the screen you use.",
    "explanation": "The helper builds a Notes screen with a title field, Save button and note cards. A visible confirmation should reflect the result of the actual save.",
    "notes": [
      "The title field and Save button are frontend controls.",
      "Meeting ideas is the note entered by the user.",
      "A displayed card alone does not prove the note was stored."
    ]
  },
  "backend": {
    "src": "./assets/illustrations/ai-backend.webp",
    "alt": "Notes request passes through title validation and storage to a success or error response.",
    "caption": "The backend checks and stores the request.",
    "explanation": "Behind the Notes screen, code receives a title, checks it, stores the note and returns an honest result.",
    "notes": [
      "The request carries Meeting ideas to the backend.",
      "Validation rejects a blank title before saving.",
      "The response tells the frontend whether saving succeeded."
    ]
  },
  "server": {
    "src": "./assets/illustrations/ai-server.webp",
    "alt": "Listening server terminal receiving a /notes browser request and returning a Notes page.",
    "caption": "A running server answers a browser request.",
    "explanation": "The helper starts a serving program. The browser asks for /notes, and the running server returns the page or an error.",
    "notes": [
      "Listening means the serving program is running.",
      "The browser request asks for /notes.",
      "The response contains the page files or a reported error."
    ]
  },
  "database": {
    "src": "./assets/illustrations/ai-database.webp",
    "alt": "Notes database row note-7 and Meeting ideas retrieved into a reopened app.",
    "caption": "A stored record can be found after reopening.",
    "explanation": "The database stores note-7 with the title Meeting ideas. A later query retrieves the matching record for the reopened Notes app.",
    "notes": [
      "The table row is a saved record.",
      "note-7 identifies this particular note.",
      "The retrieved title matches the stored title."
    ]
  },
  "cloud": {
    "src": "./assets/illustrations/ai-cloud.webp",
    "alt": "Laptop and phone display the same Meeting ideas note through a remote computer service.",
    "caption": "Remote storage can serve both devices.",
    "explanation": "The Notes app uses real remote computers over a network. An authorized laptop and phone can request the same stored note.",
    "notes": [
      "The remote service runs on computers elsewhere.",
      "Laptop and phone use network requests.",
      "Both devices display the same Meeting ideas record."
    ]
  },
  "frontier-model": {
    "src": "./assets/illustrations/ai-frontier-model.webp",
    "alt": "Illustrative coding models compared on Notes tasks with passing and failing test evidence.",
    "caption": "Leading capability is judged by checked work.",
    "explanation": "The leading edge depends on relevant tasks and changes as models improve. Tests provide better evidence than a name or an unverified claim.",
    "notes": [
      "The cards are specific Notes-app coding tasks.",
      "Passing and failing checks provide comparison evidence.",
      "A later model may move the leading edge without solving every task."
    ]
  },
  "multimodal": {
    "src": "./assets/illustrations/ai-multimodal.webp",
    "alt": "Text bug report and Notes screenshot lead to a repaired Save button and a checked result.",
    "caption": "Words and a screenshot provide different clues.",
    "explanation": "The helper receives a written bug report and an actual Notes screenshot. It can compare them with code, propose a change and verify the updated screen.",
    "notes": [
      "The text says Save is missing.",
      "The screenshot shows the missing control.",
      "A repaired screen still needs an interaction check."
    ]
  },
  "open-weights": {
    "src": "./assets/illustrations/ai-open-weights.webp",
    "alt": "Downloadable model files, licence and runtime checks beside a separate local Notes summarizer.",
    "caption": "Published model files come with conditions.",
    "explanation": "Learned-number files can be downloaded for a separate model. Its licence and runtime requirements determine how it can be used in a Notes feature.",
    "notes": [
      "These are learned model numbers, not the training dataset.",
      "Check licence, compatible software and memory.",
      "The local model is separate from the coding helper."
    ]
  },
  "parameters": {
    "src": "./assets/illustrations/ai-parameters.webp",
    "alt": "Fixed learned numerical settings classify Fix Save as Bug, with a separate training update.",
    "caption": "Learned numbers shape the model's prediction.",
    "explanation": "A separate classifier uses fixed learned settings to label Fix Save as Bug. Training is a distinct process that can update those settings.",
    "notes": [
      "The displayed numbers illustrate model parameters.",
      "Prediction uses the settings without changing them.",
      "A separately labelled training step changes learned numbers."
    ]
  },
  "hallucinations": {
    "src": "./assets/illustrations/ai-hallucinations.webp",
    "alt": "Three panels contrast an All tests passed claim with an actual Save test FAILED result and a fresh passing check after repair.",
    "caption": "A confident claim can conflict with evidence.",
    "explanation": "The helper says all tests passed. The actual Save test failed. After a repair, a fresh test passes. Each success claim needs its own checked result.",
    "notes": [
      "The chat bubble is an unverified claim.",
      "The actual failed test contradicts that claim.",
      "Only after a repair and a fresh passing check can a success report be supported."
    ]
  }
};

// New lessons use their own authored input/output diagrams instead of unrelated photography.
// These entries are rendered as accessible HTML; they have no external image request.
for (const lesson of coreLessons) {
  illustrations[lesson.id] = {
    type: 'comparison',
    alt: lesson.learning.comparison.caption,
    caption: lesson.visualCaption,
    explanation: lesson.definition,
    notes: [...lesson.steps]
  };
}
