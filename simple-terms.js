// The small companion explanation is deliberately simpler than the full lesson.
// Every motion is an illustration, not live code, model training, or a service call.
export const simpleTerms = {
  javascript: {
    meaning: 'A programming language that gives websites instructions for responding to what you do.',
    example: 'Press Add in a task app. JavaScript runs the instructions that put your new task on the screen.',
    kind: 'code', labels: ['Button', 'Code', 'Screen'],
    steps: ['Press the Add button.', 'Its instructions run.', 'The new task appears.']
  },
  nodejs: {
    meaning: 'Software that lets JavaScript run outside a web browser.',
    example: 'Run a small task service with Node.js. It starts on your computer and reports that the service is running.',
    kind: 'code', labels: ['Script', 'Node.js', 'Terminal'],
    steps: ['Start with a JavaScript program file.', 'Node.js runs it outside the browser.', 'The terminal reports that the task service is running.']
  },
  threejs: {
    meaning: 'Ready-made JavaScript tools for drawing and animating three-dimensional objects in a webpage.',
    example: 'A product preview turns a 3D model so you can see its front, side, and back.',
    kind: 'screen', labels: ['Shape', 'Camera', 'Frames'],
    steps: ['Place a shape in a scene.', 'Choose the camera’s view.', 'Change its angle and draw new frames.']
  },
  react: {
    meaning: 'A toolkit for building a screen from reusable pieces.',
    example: 'One TaskCard layout displays many different tasks. Add another task, and React updates the list.',
    kind: 'screen', labels: ['Component', 'Tasks', 'Screen'],
    steps: ['Start with one reusable task-card layout.', 'Give it different task information.', 'New information updates the displayed list.']
  },
  nextjs: {
    meaning: 'Tools for organizing React websites and preparing the pages visitors receive.',
    example: 'Open /settings in a React website. Next.js connects that address to the Settings page.',
    kind: 'screen', labels: ['/notes', '/settings', 'Page'],
    steps: ['The website has two page addresses.', 'Choose the Settings address.', 'The matching page opens.']
  },
  typescript: {
    meaning: 'JavaScript with checks that catch some wrong kinds of values before the code runs.',
    example: 'A task expects done to be true or false. TypeScript flags the text yes as the wrong kind of value.',
    kind: 'code', labels: ['Value', 'Check', 'Fix'],
    steps: ['The task expects true or false.', 'The checker flags the text yes.', 'A true-or-false value passes this type check.']
  },
  python: {
    meaning: 'A programming language for writing instructions that do many kinds of computer work.',
    example: 'A Python script reads a list of tasks, reports empty titles, and saves the usable entries.',
    kind: 'code', labels: ['File', 'Script', 'Result'],
    steps: ['Read the task list.', 'Follow the rules for checking each title.', 'Save valid tasks and report empty ones.']
  },
  fastapi: {
    meaning: 'Tools for building a Python service that receives requests and returns results.',
    example: 'A task app sends a title. A FastAPI service checks it, calls the saving code, and returns the result.',
    kind: 'request', labels: ['Request', 'Python', 'Result'],
    steps: ['A task request arrives.', 'Python code checks the title and performs the work.', 'The service returns a result or error.']
  },
  api: {
    meaning: 'A software bridge: agreed rules let programs request information or actions from each other.',
    example: 'A weather app asks a weather service for today’s forecast. The service sends back information the app can display.',
    kind: 'request', labels: ['App', 'Service', 'Reply'],
    steps: ['The app sends an agreed request.', 'The service handles the request.', 'Its reply returns to the app.']
  },
  sdk: {
    meaning: 'A toolkit of ready-made code that helps developers use a platform.',
    example: 'Instead of writing every connection detail, your app uses a weather service’s toolkit to request and read the forecast.',
    kind: 'request', labels: ['App', 'Toolkit', 'Service'],
    steps: ['The app calls a toolkit helper.', 'The helper prepares a supported request.', 'The app receives the service’s result.']
  },
  pytorch: {
    meaning: 'Tools for building AI models, teaching them with examples, and using them.',
    example: 'A small model labels Fix Save as Feature. Training compares it with the correct Bug label and adjusts learned numbers.',
    kind: 'weights', labels: ['Example', 'Prediction', 'Update'],
    steps: ['The model makes a wrong prediction.', 'Compare it with the example’s correct label.', 'Training adjusts learned numbers to reduce the error.']
  },
  ollama: {
    meaning: 'Software for running supported AI models on your own computer.',
    example: 'After you obtain a suitable model, your computer uses Ollama to produce a short summary of your notes.',
    kind: 'weights', labels: ['Model files', 'Computer', 'Reply'],
    steps: ['Obtain a supported model for your computer.', 'Start its compatible local model service.', 'The running local model produces a reply.']
  },
  llm: {
    meaning: 'An AI model that uses learned language patterns to generate text, including code.',
    example: 'Ask for an Add button. The model produces a code draft; a coding assistant needs tools to apply and check it.',
    kind: 'text', labels: ['Request', 'Model', 'Draft'],
    steps: ['Give the model a request.', 'It generates the reply one text piece at a time.', 'The resulting draft still needs checking.']
  },
  tokens: {
    meaning: 'The small pieces a model uses to read and produce text.',
    example: 'A request such as Add a task is split into pieces. A piece may be a word, part of one, or punctuation.',
    kind: 'text', labels: ['Text', 'Pieces', 'IDs'],
    steps: ['Start with a short request.', 'Its text separates into illustrative pieces.', 'Sample IDs appear; real splits and IDs depend on the model.']
  },
  context: {
    meaning: 'The limited amount of information a model can use for one request.',
    example: 'To fix a button, give the assistant your goal, the relevant code, and the error, leaving room for its reply.',
    kind: 'context', labels: ['Task', 'Files', 'Reply'],
    steps: ['Put the task in the working space.', 'Add the relevant files and error.', 'Leave room for the reply; this is not permanent memory.']
  },
  inference: {
    meaning: 'Using a trained model to produce a result from new input.',
    example: 'A trained model reads a new message and suggests a reply. Producing that reply does not itself retrain the model.',
    kind: 'text', labels: ['Input', 'Model', 'Result'],
    steps: ['A new request arrives.', 'The model uses its existing learned numbers.', 'A new result appears without a training update.']
  },
  rag: {
    meaning: 'Finding useful information and giving it to a model before it answers.',
    example: 'Before explaining how an app saves tasks, the assistant finds its actual storage instructions and uses that passage in the answer.',
    kind: 'retrieve', labels: ['Question', 'Evidence', 'Answer'],
    steps: ['Ask a question about the app.', 'Find and supply the relevant source.', 'Generate an answer using that evidence; the model was not retrained.']
  },
  embeddings: {
    meaning: 'Lists of numbers representing content so software can compare related meanings.',
    example: 'A search for cannot sign in can find a note titled Login problem, even though the words differ.',
    kind: 'cluster', labels: ['Note', 'Query', 'Match'],
    steps: ['Start with a note and a search phrase.', 'Represent their content with compatible number lists.', 'Related meanings suggest a match; this map uses invented distances.']
  },
  'vector-db': {
    meaning: 'Storage that finds related items by comparing the lists of numbers representing them.',
    example: 'A support search compares your question with saved reports and returns related reports with their original text.',
    kind: 'retrieve', labels: ['Records', 'Query', 'Matches'],
    steps: ['Store number lists with their source records.', 'Compare the question’s numbers and apply the chosen filter.', 'Return matching records for inspection.']
  },
  mcp: {
    meaning: 'Shared message rules that help compatible AI apps connect to tools and information.',
    example: 'An assistant uses a configured, permitted page-inspection tool. The tool returns what it finds so the assistant can decide what to do.',
    kind: 'tool', labels: ['Tools', 'Call', 'Result'],
    steps: ['Discover a configured tool.', 'Make a call using allowed access.', 'Use the returned observation to decide what comes next.']
  },
  agents: {
    meaning: 'An AI system that uses tools and results to choose steps toward a goal.',
    example: 'A coding agent reads a broken button’s code, edits it, runs a check, and uses the result to choose its next step.',
    kind: 'tool', labels: ['Read', 'Edit', 'Check'],
    steps: ['Inspect the code and the problem.', 'Apply an allowed change.', 'Check the result, then finish or repair again.']
  },
  finetuning: {
    meaning: 'Extra training that changes an existing model’s learned numbers to adapt its behaviour.',
    example: 'A separate model practises example support replies, then a new message checks whether it learned the desired writing style.',
    kind: 'weights', labels: ['Examples', 'Training', 'New case'],
    steps: ['Prepare reviewed examples for an existing model.', 'Additional training changes its learned numbers.', 'Check a new case that was not in training.']
  },
  git: {
    meaning: 'A tool that records versions of project files so changes can be compared or restored.',
    example: 'Record the working task app, try a different button layout, and compare the new files with the recorded version.',
    kind: 'history', labels: ['Change', 'Commit', 'Branch'],
    steps: ['Inspect the changed files.', 'Record chosen changes in a local commit.', 'Try a change on a separate branch of history.']
  },
  github: {
    meaning: 'An online place to keep Git projects and review changes with other people.',
    example: 'Upload your recorded button fix to GitHub. A reviewer can inspect what changed before it is combined with the main project.',
    kind: 'history', labels: ['Local', 'Upload', 'Review'],
    steps: ['Start with a recorded local change.', 'Push it to the online repository.', 'Review the changes; website deployment is a separate step.']
  },
  npm: {
    meaning: 'A tool for getting reusable JavaScript packages and running a project’s named commands.',
    example: 'Install a 3D drawing package, then run the project’s build command to prepare the website files.',
    kind: 'code', labels: ['Package', 'Install', 'Build'],
    steps: ['The project lists a package it needs.', 'Install the recorded package version.', 'Run the project’s own build command.']
  },
  vercel: {
    meaning: 'A hosting service that builds and publishes websites at addresses people can open.',
    example: 'Vercel builds your task app and publishes it. Open its public address on a phone to check the actual result.',
    kind: 'host', labels: ['Project', 'Build', 'Website'],
    steps: ['Send the authorized project to the host.', 'The host builds and publishes its website.', 'Open the public address and check the result.']
  },
  frontend: {
    meaning: 'The screens, buttons, and other parts of an app that you see and use.',
    example: 'Type a task, press Add, and see a new card. These visible controls and results belong to the frontend.',
    kind: 'screen', labels: ['Input', 'Button', 'List'],
    steps: ['The screen shows an input and a button.', 'Type a task and press Add.', 'The screen displays the resulting task card.']
  },
  backend: {
    meaning: 'The code behind an app that checks requests, applies rules, and handles information.',
    example: 'When you save a task, the backend checks its title, stores an accepted task, and returns the actual result.',
    kind: 'request', labels: ['Request', 'Check', 'Reply'],
    steps: ['A request arrives from the screen.', 'Check its title and perform the saving work.', 'Return the actual success or error.']
  },
  server: {
    meaning: 'A program, or its computer, that receives requests and sends back information or results.',
    example: 'Your browser asks for the task page. A server returns the page files, or an error if it cannot provide them.',
    kind: 'request', labels: ['Browser', 'Server', 'Reply'],
    steps: ['A browser asks for a page.', 'The server handles that request.', 'Page files or an error travel back.']
  },
  database: {
    meaning: 'Organized storage where an app can save, find, and update information.',
    example: 'Save Book dentist as a task. After reopening the app, it retrieves that same task from the database.',
    kind: 'retrieve', labels: ['Save', 'Stored', 'Read'],
    steps: ['Save a task with its identifier.', 'Reopen the app and ask for that task.', 'Retrieve the same saved record.']
  },
  cloud: {
    meaning: 'Computing or storage provided over a network by computers somewhere else.',
    example: 'Your laptop saves a task to an allowed remote service. Your phone connects to the same service and retrieves that task.',
    kind: 'host', labels: ['Laptop', 'Cloud', 'Phone'],
    steps: ['The laptop sends a task to remote storage.', 'The service keeps the record and enforces access rules.', 'An allowed phone connection retrieves the same task.']
  },
  'frontier-model': {
    meaning: 'A model near the current leading edge of AI capability, which can still make mistakes.',
    example: 'Compare two model samples on the same coding challenges. Better checked results can show progress; a leading label does not guarantee success.',
    kind: 'weights', labels: ['Earlier', 'Newer', 'Same tests'],
    steps: ['Choose the same tasks for both samples.', 'The earlier sample passes one invented check.', 'The newer sample passes two; these invented results illustrate progress.']
  },
  multimodal: {
    meaning: 'AI that can work with more than one kind of information, such as text and images.',
    example: 'Give an assistant a screenshot and a written problem report. When those inputs are supported, both can help explain the broken screen.',
    kind: 'text', labels: ['Text + image', 'Model', 'Answer'],
    steps: ['Supply words and a screenshot.', 'The model uses both supported input types.', 'Its reply uses clues from the image and text.']
  },
  'open-weights': {
    meaning: 'A model whose learned numbers are available to download, with rules about how you can use them.',
    example: 'Obtain a model’s weight files, check its licence and computer needs, then use compatible software to run that separate model.',
    kind: 'weights', labels: ['Files', 'Terms', 'Computer'],
    steps: ['The release makes its weight files obtainable.', 'Check usage terms and running requirements.', 'Compatible software can run the model on suitable hardware.']
  },
  parameters: {
    meaning: 'Numbers learned during training that shape a model’s calculations.',
    example: 'A trained classifier uses learned numbers to label a new message. Training can update those numbers; an ordinary prediction keeps them fixed.',
    kind: 'weights', labels: ['Numbers', 'Prediction', 'Training'],
    steps: ['The model has learned numerical values.', 'A prediction uses them without changing them.', 'A separate training update can adjust the values.']
  },
  hallucinations: {
    meaning: 'AI answers that sound convincing but include false or unsupported information.',
    example: 'The assistant says a check passed, but the actual result says failed. Follow the evidence and repair the problem.',
    kind: 'text', labels: ['Claim', 'Evidence', 'Check'],
    steps: ['The assistant claims the check passed.', 'The real output shows a failure.', 'Correct the claim to match the actual evidence.']
  }
};
