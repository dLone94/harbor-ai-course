// Start with one familiar idea. The full lesson explains the technical details.
// Each small animation is a prepared example, not a live AI or service call.
export const simpleTerms = {
  javascript: {
    meaning: 'A language for giving websites instructions, such as what happens when you press a button.',
    example: 'Type Book dentist and press Add. JavaScript tells the app to put that task on the screen.',
    kind: 'code', labels: ['Button', 'Instructions', 'Screen'],
    steps: ['Press the Add button.', 'The app follows its instructions.', 'Your new task appears.']
  },
  nodejs: {
    meaning: 'A program that runs JavaScript on a computer, without opening a web browser.',
    example: 'Start a task app on your computer. Node.js runs the work behind the screen.',
    kind: 'code', labels: ['Instructions', 'Node.js', 'Running'],
    steps: ['Start with a file of instructions.', 'Node.js runs them on your computer.', 'The program says it is running.']
  },
  threejs: {
    meaning: 'Tools for adding moving 3D objects to a website.',
    example: 'Turn a product around on a shopping website. You can see its front, side, and back.',
    kind: 'screen', labels: ['Object', 'View', 'Turn'],
    steps: ['Add a 3D object.', 'Choose where to look from.', 'Turn it to see another side.']
  },
  react: {
    meaning: 'Tools for building app screens from pieces you can use again.',
    example: 'A notes app uses the same card design for every note. Add a note, and another card appears.',
    kind: 'screen', labels: ['Card', 'Notes', 'Screen'],
    steps: ['Make one card design.', 'Use it for different notes.', 'Add a note; another card appears.']
  },
  nextjs: {
    meaning: 'Tools for building websites with pages and work behind the scenes.',
    example: 'Your website has Notes and Settings pages. Choose Settings, and Next.js helps open the right page.',
    kind: 'screen', labels: ['Notes', 'Settings', 'Page'],
    steps: ['Start with two website pages.', 'Choose the Settings page.', 'The Settings page opens.']
  },
  typescript: {
    meaning: 'A version of JavaScript that spots certain mistakes before your program runs.',
    example: 'Your code needs an age as a number. TypeScript spots the word twelve where it should be 12.',
    kind: 'code', labels: ['Age', 'Check', 'Fix'],
    steps: ['Age should be a number.', 'The word twelve gets flagged.', 'The number 12 passes this check.']
  },
  python: {
    meaning: 'A language for telling a computer what to do, step by step.',
    example: 'A task list contains a blank line. Python follows your instructions to remove it and keep the two tasks.',
    kind: 'code', labels: ['List', 'Check', 'Result'],
    steps: ['Read the task list.', 'Skip the empty line.', 'Keep the two tasks.']
  },
  fastapi: {
    meaning: 'Tools that help a Python program answer requests from other apps.',
    example: 'Your app asks to save a task. FastAPI helps a Python program receive the request and send back Saved.',
    kind: 'request', labels: ['App', 'Python', 'Reply'],
    steps: ['The app asks to save a task.', 'The program checks and saves it.', 'A Saved reply comes back.']
  },
  api: {
    meaning: 'A bridge that lets two computer programs talk to each other.',
    example: 'A weather app asks for today’s forecast. Another program sends back the weather to show on your screen.',
    kind: 'request', labels: ['Weather app', 'Weather data', 'Reply'],
    steps: ['The app asks for today’s weather.', 'The other program finds the forecast.', 'The weather comes back to the app.']
  },
  sdk: {
    meaning: 'Ready-made tools that help you add things like weather forecasts to an app.',
    example: 'You want weather in your app. A ready-made helper handles the connection and brings back the forecast.',
    kind: 'request', labels: ['App', 'Helper', 'Weather'],
    steps: ['Ask the helper for the weather.', 'The helper handles the connection.', 'Your app gets the forecast.']
  },
  pytorch: {
    meaning: 'Tools for building AI and teaching it to spot patterns from examples.',
    example: 'Teach AI to sort messages. It calls Save is broken a new idea, so you show the right answer: a problem.',
    kind: 'weights', labels: ['Message', 'Guess', 'Practise'],
    steps: ['The AI guesses: a new idea.', 'The right answer is: a problem.', 'Training adjusts the AI after the mistake.']
  },
  ollama: {
    meaning: 'A program that lets you run AI on your own computer.',
    example: 'Download an AI through Ollama. Ask it to shorten your notes, and your own computer writes the reply.',
    kind: 'weights', labels: ['Download', 'Computer', 'Reply'],
    steps: ['Download an AI to your computer.', 'Ollama starts it.', 'Your computer produces the reply.']
  },
  llm: {
    meaning: 'An AI program that writes replies using patterns it picked up from text.',
    example: 'Ask an AI assistant for an Add button. The LLM writes the suggested code; the assistant’s other tools can put it in place.',
    kind: 'text', labels: ['Request', 'AI', 'Reply'],
    steps: ['Ask for an Add button.', 'The AI writes a suggested change.', 'Read the suggestion before using it.']
  },
  tokens: {
    meaning: 'The small chunks of text an AI program reads and writes.',
    example: '“Add a task.” becomes smaller pieces. A piece can be a whole word, part of a word, or a punctuation mark.',
    kind: 'text', labels: ['Text', 'Pieces', 'Count'],
    steps: ['Start with “Add a task.”', 'Split it into smaller pieces.', 'Count the four pieces shown here.']
  },
  context: {
    meaning: 'The amount of information AI can work with at one time.',
    example: 'Ask AI to fix a button. Include your request, the button’s code, and the error so it has enough to work with.',
    kind: 'context', labels: ['Request', 'Files', 'Reply'],
    steps: ['Add your request.', 'Add the files and error.', 'Keep some space for the reply.']
  },
  inference: {
    meaning: 'When AI uses what it has already learned to produce an answer.',
    example: 'Ask AI to suggest a reply to a message. It uses its existing training to write one.',
    kind: 'text', labels: ['Message', 'AI', 'Reply'],
    steps: ['Give the AI a new message.', 'It uses what it already learned.', 'A suggested reply appears.']
  },
  rag: {
    meaning: 'Looking up useful information for AI before it writes an answer.',
    example: 'Ask where an app saves tasks. The AI finds the app’s instructions, then explains the answer using them.',
    kind: 'retrieve', labels: ['Question', 'Find', 'Answer'],
    steps: ['Ask where the app saves tasks.', 'Find the app’s written instructions.', 'Use them to explain the answer.']
  },
  embeddings: {
    meaning: 'Lists of numbers that help a computer find things with similar meanings.',
    example: 'Search for cannot sign in. The app finds a note called Login problem, even though you used different words.',
    kind: 'cluster', labels: ['Note', 'Search', 'Match'],
    steps: ['Start with two saved notes.', 'Give each note a number list.', 'Similar search words appear nearby.']
  },
  'vector-db': {
    meaning: 'A place to store information and find items with similar meanings.',
    example: 'Search for Save does not work. The message Save is broken is a closer match than New colour.',
    kind: 'retrieve', labels: ['Messages', 'Search', 'Match'],
    steps: ['Keep the messages ready to search.', 'Search for Save does not work.', 'Find the message: Save is broken.']
  },
  mcp: {
    meaning: 'Like a common plug that connects an AI helper to other tools.',
    example: 'An AI assistant asks a tool to look at a page. The tool sends back what it finds.',
    kind: 'tool', labels: ['Tools', 'Ask', 'Result'],
    steps: ['See which tools are available.', 'Ask a tool to do something.', 'Read what the tool found.']
  },
  agents: {
    meaning: 'AI helpers that use tools to work through a task.',
    example: 'Ask an AI helper to fix Save. It reads the code, makes a change, and checks whether the button now works.',
    kind: 'tool', labels: ['Read', 'Change', 'Check'],
    steps: ['Find why the button does not work.', 'Make a change to the code.', 'Check whether the button works now.']
  },
  finetuning: {
    meaning: 'Extra training that changes an existing AI for a particular job.',
    example: 'Give an AI examples of short, friendly replies. Train it with those examples, then try a new message.',
    kind: 'weights', labels: ['Examples', 'Practise', 'Try again'],
    steps: ['Collect examples of the replies you want.', 'Train the AI with those examples.', 'Try a message it has not practised.']
  },
  git: {
    meaning: 'A tool that saves a project’s history so you can compare or undo changes.',
    example: 'Save the working version of your app. Try a new button design, knowing you can get the old version back.',
    kind: 'history', labels: ['Change', 'Save', 'Try an idea'],
    steps: ['Look at what changed.', 'Save this version of the project.', 'Try an idea without losing that version.']
  },
  github: {
    meaning: 'A website for storing code and reviewing changes with other people.',
    example: 'Put your button fix on GitHub. A teammate can see what changed and suggest improvements.',
    kind: 'history', labels: ['Your work', 'Upload', 'Review'],
    steps: ['Save your change on your computer.', 'Upload it to GitHub.', 'Let someone review the change.']
  },
  npm: {
    meaning: 'A tool for adding ready-made code to JavaScript projects.',
    example: 'Your website needs a moving 3D object. Use npm to add drawing tools, then prepare the website to run.',
    kind: 'code', labels: ['Tools', 'Add them', 'Build'],
    steps: ['Choose the tools your project needs.', 'Add them with npm.', 'Prepare the website to run.']
  },
  vercel: {
    meaning: 'A service that puts your website online so other people can open it.',
    example: 'Send your task website to Vercel. It gives you a web address you can open on your phone.',
    kind: 'host', labels: ['Your files', 'Prepare', 'Website'],
    steps: ['Send your website files.', 'Vercel prepares the website.', 'Open its address on your phone.']
  },
  frontend: {
    meaning: 'The part of an app you see and use.',
    example: 'Type Book dentist, press Add, and see your new task. The box, button, and list are the frontend.',
    kind: 'screen', labels: ['Type', 'Press Add', 'See task'],
    steps: ['See a box and an Add button.', 'Type your task and press Add.', 'Your task appears on the screen.']
  },
  backend: {
    meaning: 'The part of an app that works behind the screen.',
    example: 'Press Save on a task. Behind the screen, the app checks the title, saves the task, and sends back Saved.',
    kind: 'request', labels: ['Request', 'Save', 'Reply'],
    steps: ['The screen asks to save a task.', 'Check the title and save the task.', 'Send back a Saved reply.']
  },
  server: {
    meaning: 'A computer or program that sends information when another program asks.',
    example: 'Open a task website. Its server sends your browser the page to show.',
    kind: 'request', labels: ['Browser', 'Server', 'Page'],
    steps: ['Your browser asks for a page.', 'The server gets the page ready.', 'The page comes back to your browser.']
  },
  database: {
    meaning: 'An organised place where an app keeps information for later.',
    example: 'Save Book dentist in your task app. Close the app and open it again: your saved task is still there.',
    kind: 'retrieve', labels: ['Save', 'Keep', 'Find'],
    steps: ['Save the task: Book dentist.', 'Open the app again.', 'Find the same saved task.']
  },
  cloud: {
    meaning: 'Using computers somewhere else through the internet.',
    example: 'Save a task online from your laptop. Open the same app on your phone, and the task is there too.',
    kind: 'host', labels: ['Laptop', 'Online', 'Phone'],
    steps: ['Your laptop sends the task online.', 'Another computer keeps it for you.', 'Your phone gets the same task.']
  },
  'frontier-model': {
    meaning: 'One of today’s most capable AI programs.',
    example: 'Try the same three tasks with two AI programs. The stronger one solves more here, but still gets one wrong.',
    kind: 'weights', labels: ['AI A', 'AI B', 'Same tasks'],
    steps: ['Give both the same three tasks.', 'The first AI gets one right.', 'The second gets two right.']
  },
  multimodal: {
    meaning: 'AI that can use different kinds of information, such as words and pictures.',
    example: 'Send a screenshot and write The Save button is missing. The AI uses your words and the picture to help.',
    kind: 'text', labels: ['Words + pic', 'AI', 'Reply'],
    steps: ['Send your words and a screenshot.', 'The AI looks at both.', 'Its reply uses the picture too.']
  },
  'open-weights': {
    meaning: 'AI whose internal settings are shared as files you can download.',
    example: 'Download the AI’s files. After checking its usage rules, a suitable app can use them to answer questions on your computer.',
    kind: 'weights', labels: ['Download', 'Rules', 'Run it'],
    steps: ['Download the shared AI files.', 'Check how you may use them.', 'Run the AI on your computer.']
  },
  parameters: {
    meaning: 'The numbers inside AI that help shape the answers it gives.',
    example: 'AI uses its internal numbers when it answers a question. Training with more examples can change those numbers.',
    kind: 'weights', labels: ['Numbers', 'Answer', 'Practise'],
    steps: ['These numbers are inside the AI.', 'It uses them to make an answer.', 'Training can change the numbers.']
  },
  hallucinations: {
    meaning: 'An AI answer that sounds believable but includes made-up information.',
    example: 'The AI says the button passed its check. You open the result and see it failed: the success report was made up.',
    kind: 'text', labels: ['AI says', 'Real result', 'Correct it'],
    steps: ['The AI says: the check passed.', 'The real result says: it failed.', 'Correct the answer using the real result.']
  }
};
