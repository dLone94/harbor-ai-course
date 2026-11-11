// Connect a familiar everyday idea to the term, then distinguish its nearest neighbors.
// `steps` are the three captions of the term's picture (scenes/), one per stage; it is a drawing, not a live AI or service call.
export const simpleTerms = {
  javascript: {
    meaning: 'Just as a recipe tells a cook what to do, JavaScript gives a computer instructions to follow. On a website, those instructions can say what happens when you press a button, add a task, or open a menu. JavaScript can also run outside websites with the right software.',
    comparisons: [
      { id: 'typescript', difference: 'JavaScript gives the computer instructions. TypeScript adds checks to those instructions, then becomes JavaScript before it runs.' },
      { id: 'nodejs', difference: 'JavaScript is the language you write. Node.js is a program that runs that language on a computer, outside a browser.' },
      { id: 'python', difference: 'JavaScript and Python are different programming languages. Both can do many jobs; JavaScript is built into web browsers, while Python needs its own runner.' }
    ],
    example: 'Type Book dentist and press Add. JavaScript tells the app to put that task on the screen.',
    steps: ['A recipe card gives the robot a rule.', 'Someone taps the button.', 'The robot follows the rule and shows a star.']
  },
  nodejs: {
    meaning: 'A recipe cannot cook dinner by itself; it needs a kitchen where the steps can happen. Node.js gives JavaScript instructions a place to run on a computer without a web browser. It can do behind-the-scenes jobs, such as checking a request and saving a task.',
    comparisons: [
      { id: 'javascript', difference: 'JavaScript is a language for writing instructions. Node.js runs those instructions; it is not another programming language.' },
      { id: 'nextjs', difference: 'Node.js runs JavaScript. Next.js helps you build a website and can use Node.js to run its behind-the-scenes work.' },
      { id: 'npm', difference: 'Node.js runs the code. npm helps you add ready-made code and run project commands; it often comes installed alongside Node.js.' }
    ],
    example: 'Start a task app on your computer. Node.js runs the work behind the screen.',
    steps: ['A recipe on paper can’t cook by itself.', 'Node.js is the kitchen: the recipe goes in.', 'The steps run, and dinner is ready.']
  },
  threejs: {
    meaning: 'Think of a miniature theater where you arrange objects, lights, and a camera. Three.js gives a website tools for building that kind of 3D scene. You can make a product turn, move a character, or change the viewpoint, then show the result inside a web page.',
    comparisons: [
      { id: 'react', difference: 'Three.js builds 3D scenes. React builds app screens from reusable pieces. A React screen can contain a Three.js scene.' },
      { id: 'npm', difference: 'Three.js supplies the 3D drawing tools. npm is one way to add those tools to your project.' }
    ],
    example: 'Turn a product around on a shopping website. You can see its front, side, and back.',
    steps: ['Put a toy on the little stage.', 'Shine a lamp on it.', 'Turn the stage to see another side.']
  },
  react: {
    meaning: 'Just as building blocks let you reuse the same shapes in different creations, React lets you build screens from reusable pieces. You might make one task-card design and use it for every task. When the task changes, React helps update the right part of the screen.',
    comparisons: [
      { id: 'nextjs', difference: 'React helps build the pieces of a screen. Next.js builds on React and adds ways to organize pages and run work behind the scenes.' },
      { id: 'threejs', difference: 'React handles reusable screen pieces, such as buttons and cards. Three.js handles 3D scenes; the two can work together.' },
      { id: 'frontend', difference: 'The frontend is the part of an app people see and use. React is one set of tools for building it.' }
    ],
    example: 'A notes app uses the same card design for every note. Add a note, and another card appears.',
    steps: ['Build one piece, like a to-do card.', 'Use the same piece again and again.', 'When one thing changes, only that piece is swapped.']
  },
  nextjs: {
    meaning: 'Imagine a house-building kit that includes room plans and ways to connect the plumbing, rather than just a pile of bricks. Next.js gives React websites that extra organization. It helps arrange pages, load information, and run work behind the scenes so the pieces form a complete website.',
    comparisons: [
      { id: 'react', difference: 'React provides reusable screen pieces. Next.js uses React and adds website features, including page organization and work that runs on a server.' },
      { id: 'nodejs', difference: 'Next.js helps structure and build a website. Node.js runs JavaScript and can power the behind-the-scenes parts of that website.' },
      { id: 'frontend', difference: 'The frontend is the visible part of the app. Next.js can help build that part and some of the work behind it.' }
    ],
    example: 'Your website has Notes and Settings pages. Choose Settings, and Next.js helps open the right page.',
    steps: ['The kit comes with bricks and a plan.', 'Each room is one page of the website.', 'Hallways join the rooms, so you can walk between pages.']
  },
  typescript: {
    meaning: 'Imagine a form that warns you when you write your name in the box for your age. TypeScript adds similar checks to JavaScript, pointing out certain mix-ups while you write code. It helps catch mistakes before the app runs, although it cannot catch every bug.',
    comparisons: [
      { id: 'javascript', difference: 'TypeScript adds checks to JavaScript code. The checks help while you build; the result still runs as JavaScript.' },
      { id: 'python', difference: 'TypeScript builds on JavaScript and checks how values are used. Python is a separate language, with its own way of writing and running instructions.' }
    ],
    example: 'Your code needs an age as a number. TypeScript spots the word twelve where it should be 12.',
    steps: ['Someone writes “banana” in the box for age.', 'The helper spots it: that should be a number!', 'It is fixed before anyone uses it.']
  },
  python: {
    meaning: 'Just as you could write the same recipe in English or Spanish, you can give a computer instructions in different programming languages. Python is one of those languages. People use it for jobs such as organizing files, building apps, and teaching AI from examples.',
    comparisons: [
      { id: 'javascript', difference: 'Python and JavaScript are different languages for giving computers instructions. Both have many uses; JavaScript also runs directly inside web browsers.' },
      { id: 'typescript', difference: 'Python is a separate programming language. TypeScript is built on JavaScript and adds checks before the code runs.' },
      { id: 'fastapi', difference: 'Python is the language. FastAPI is a set of tools you use with Python to build a program that answers other apps.' }
    ],
    example: 'A task list contains a blank line. Python follows your instructions to remove it and keep the two tasks.',
    steps: ['You write what you want in simple words.', 'The computer reads your words, line by line.', 'It does the job, like sorting your list.']
  },
  fastapi: {
    meaning: 'Think of setting up a reception desk with request forms and a place to send replies. FastAPI helps you build that desk for a Python program. Another app can ask it to save a task or fetch information, and your Python code decides what happens next.',
    comparisons: [
      { id: 'api', difference: 'An API describes what another program can ask for and how. FastAPI is one set of tools for building an API in Python.' },
      { id: 'python', difference: 'Python is the language used to write the program. FastAPI supplies ready-made pieces for receiving requests and sending replies.' },
      { id: 'backend', difference: 'The backend does work behind an app’s screen. FastAPI can help build that backend; it does not build the visible screen itself.' }
    ],
    example: 'Your app asks to save a task. FastAPI helps a Python program receive the request and send back Saved.',
    steps: ['Another computer hands a note to the front desk.', 'The desk checks the note is filled in right.', 'Then it hands back an answer.']
  },
  api: {
    meaning: 'Just as a restaurant menu tells you what you can order and how to ask for it, an API tells one program what it can ask another program to do. Your weather app uses a weather API to request a forecast and receive the answer.',
    comparisons: [
      { id: 'mcp', difference: 'An API describes how to use a program. MCP gives AI assistants a shared way to find and use connected tools; those tools may call APIs underneath.' },
      { id: 'sdk', difference: 'An API is the way you ask another program for something. An SDK is a toolkit of ready-made code that can make those requests easier.' },
      { id: 'fastapi', difference: 'API is the general idea of a program offering actions or information. FastAPI is a particular tool for building one using Python.' }
    ],
    example: 'A weather app asks for today’s forecast. Another program sends back the weather to show on your screen.',
    steps: ['One computer picks from the menu: “today’s weather.”', 'The waiter carries the order to the kitchen.', 'The waiter brings the answer back.']
  },
  sdk: {
    meaning: 'Imagine a ready-to-assemble furniture kit that includes fitted parts, screws, and instructions, so you do not have to make everything yourself. An SDK is a developer’s kit of ready-made code and guidance. It can help your app use another service, such as fetching a weather forecast.',
    comparisons: [
      { id: 'api', difference: 'The API defines how to ask a service for something. An SDK provides ready-made code to help you ask and handle the reply.' },
      { id: 'mcp', difference: 'MCP is a shared connection standard for AI tools. An SDK is a developer’s toolkit; an MCP SDK helps developers build connections that follow that standard.' },
      { id: 'npm', difference: 'An SDK is a toolkit you use in your code. npm is a tool that can download and add JavaScript toolkits to your project.' }
    ],
    example: 'You want weather in your app. A ready-made helper handles the connection and brings back the forecast.',
    steps: ['A kit arrives in a box.', 'Inside are ready-made parts and a picture booklet.', 'You snap them together and start building.']
  },
  pytorch: {
    meaning: 'Just as a coach uses practice exercises and feedback to train an athlete, developers use PyTorch to train AI with examples and check its answers. It supplies tools for building the AI, changing its internal settings during training, and running it after it has learned.',
    comparisons: [
      { id: 'ollama', difference: 'PyTorch gives developers tools to build, train, and run AI. Ollama focuses on making compatible, already-trained AI easier to run on your computer.' },
      { id: 'finetuning', difference: 'Fine-tuning is extra training for an existing AI. PyTorch is one set of tools developers can use to carry out that training.' },
      { id: 'parameters', difference: 'Parameters are the AI’s learned internal numbers. PyTorch is software developers can use to build the AI and adjust those numbers during training.' }
    ],
    example: 'Teach AI to sort messages. It calls Save is broken a new idea, so you show the right answer: a problem.',
    steps: ['The computer looks at an example and guesses.', 'The guess is wrong, so it changes a little.', 'After lots of practice, it guesses right.']
  },
  ollama: {
    meaning: 'Think of a music player that opens an album saved on your computer. Ollama is a runner for compatible AI models: it can download and start them so you can ask questions on your own computer. The AI model provides the learned abilities; Ollama helps you use it.',
    comparisons: [
      { id: 'pytorch', difference: 'Ollama helps you run compatible AI that is already trained. PyTorch gives developers more tools for building and training AI as well as running it.' },
      { id: 'open-weights', difference: 'Open weights are the AI’s shared learned settings. Ollama is software that can run supported models using those settings.' },
      { id: 'cloud', difference: 'Ollama can run AI on your own computer. Cloud AI runs on someone else’s computers over the internet; Ollama also offers some cloud options.' }
    ],
    example: 'Download an AI through Ollama. Ask it to shorten your notes, and your own computer writes the reply.',
    steps: ['Most AI lives far away, on the internet.', 'Ollama brings one onto your own computer.', 'Now you can chat with it at home.']
  },
  llm: {
    meaning: 'Just as your phone suggests the next word in a message, an LLM predicts pieces of text to build a reply. It has learned patterns from a very large amount of text, letting it write explanations, summaries, and code. Its fluent writing can still contain mistakes.',
    comparisons: [
      { id: 'agents', difference: 'An LLM generates language. An agent uses a model, tools, and a working process to do a task, such as changing code and checking it.' },
      { id: 'frontier-model', difference: 'LLM describes a kind of AI that works with language. Frontier describes leading capability; some LLMs are frontier models, while many are not.' },
      { id: 'multimodal', difference: 'LLM points to language abilities. Multimodal means working with more than one kind of information; the same model may handle both text and pictures.' }
    ],
    example: 'Ask an AI assistant for an Add button. The LLM writes the suggested code; the assistant’s other tools can put it in place.',
    steps: ['The helper has read lots and lots of words.', 'You start a sentence: “Once upon a…”', 'It guesses the next word: “time.”']
  },
  tokens: {
    meaning: 'Imagine cutting a sentence into small puzzle pieces before working with it. Tokens are the pieces an AI uses for text: a piece might be a word, part of a word, or punctuation. Counting tokens helps measure how much text goes into an AI and comes back out.',
    comparisons: [
      { id: 'context', difference: 'Tokens are the pieces of information being counted. The context window is the limit on how many pieces the AI can work with at once.' },
      { id: 'parameters', difference: 'Tokens are pieces of the information an AI reads or writes. Parameters are learned numbers inside the AI that help it produce its answers.' }
    ],
    example: '“Add a task.” becomes smaller pieces. A piece can be a whole word, part of a word, or a punctuation mark.',
    steps: ['A long sandwich is hard to eat in one go.', 'Cut it into bites.', 'An AI cuts words into little pieces the same way.']
  },
  context: {
    meaning: 'Just as a desk has only so much room for papers, an AI’s context window has a limit on what it can work with at once. Your question, conversation, files, and reply take up space. Information outside that working space may need to be supplied again.',
    comparisons: [
      { id: 'tokens', difference: 'The context window is the available working space. Tokens are the small pieces used to measure how much of that space is being used.' },
      { id: 'parameters', difference: 'Context is information supplied for the current task. Parameters hold patterns learned during training; adding a document to context does not retrain those numbers.' },
      { id: 'rag', difference: 'The context window is where current information fits. RAG looks up useful material and puts it into that working space before the AI answers.' }
    ],
    example: 'Ask AI to fix a button. Include your request, the button’s code, and the error so it has enough to work with.',
    steps: ['Your question goes on a small table.', 'The chat so far and the answer go on it too.', 'When the table is full, the oldest paper falls off.']
  },
  inference: {
    meaning: 'Think of a chef making dinner using cooking skills already learned. Inference is the AI version of doing the job after training: it uses its existing learned settings and the information you give it to produce an answer. Answering a question does not, by itself, mean the AI is being retrained.',
    comparisons: [
      { id: 'finetuning', difference: 'Inference uses existing learned settings to produce an answer. Fine-tuning changes learned settings through extra training.' },
      { id: 'rag', difference: 'RAG finds useful information first. Inference is the step where the AI uses available information to produce the answer; a RAG system includes inference.' },
      { id: 'llm', difference: 'An LLM is the trained language model. Inference is what happens when you run that model to get a reply.' }
    ],
    example: 'Ask AI to suggest a reply to a message. It uses its existing training to write one.',
    steps: ['The baker learned to bake long ago.', 'Today the baker just makes bread for you.', 'Baking today’s bread does not teach new recipes.']
  },
  rag: {
    meaning: 'Just as you might check a cookbook before answering a cooking question, a RAG system looks up useful information before the AI replies. It supplies the relevant pages or notes alongside your question. The AI can use that material without learning it permanently, and you should still check important answers.',
    comparisons: [
      { id: 'finetuning', difference: 'RAG supplies information to read for the current answer. Fine-tuning changes the AI through training; looking up a page does not do that.' },
      { id: 'vector-db', difference: 'RAG is the process of finding information and using it in an answer. A vector database can help with the finding part, but RAG does not require one.' },
      { id: 'inference', difference: 'RAG adds a lookup step before answering. Inference is producing the answer with the model, whether or not a lookup happened.' }
    ],
    example: 'Ask where an app saves tasks. The AI finds the app’s instructions, then explains the answer using them.',
    steps: ['A hard question arrives.', 'The AI checks a book first and finds the right page.', 'Then it answers, using what it found.']
  },
  embeddings: {
    meaning: 'Imagine putting similar books close together on a shelf, even when their titles use different words. Embeddings turn information into lists of numbers so a computer can compare meaning. That helps a search for “cannot sign in” find a note called “login problem”.',
    comparisons: [
      { id: 'vector-db', difference: 'An embedding is a number list representing a piece of information. A vector database stores and searches those lists to find similar items.' },
      { id: 'tokens', difference: 'Tokens divide text into pieces to read or write. Embeddings turn information into number lists so a computer can compare things such as meaning.' },
      { id: 'parameters', difference: 'Embeddings represent particular information, such as a note. Parameters are learned numbers inside the AI that help it process information.' }
    ],
    example: 'Search for cannot sign in. The app finds a note called Login problem, even though you used different words.',
    steps: ['Every word gets a spot on a map.', 'Words that mean the same sit close together.', 'Ask for “puppy” and the map finds “dog” nearby.']
  },
  'vector-db': {
    meaning: 'Imagine a librarian who can find books about the same idea even when you do not know their titles. A vector database stores number lists that represent things such as notes, then quickly finds similar ones. This helps an app search by meaning, rather than only by exact words.',
    comparisons: [
      { id: 'database', difference: 'Database is the broad term for organized information storage. A vector database is designed to search number lists for similarity; some databases can do both.' },
      { id: 'embeddings', difference: 'Embeddings are the number lists that represent information. The vector database is where you keep and search those lists.' },
      { id: 'rag', difference: 'A vector database finds similar information. RAG uses retrieved information to help AI answer a question; it may use a vector database for its search.' }
    ],
    example: 'Search for Save does not work. The message Save is broken is a closer match than New color.',
    steps: ['A cabinet sorts notes by what they mean.', 'You ask for “sleepy cats.”', 'It pulls out notes about napping kittens.']
  },
  mcp: {
    meaning: 'Just as a USB-C connection lets compatible laptops and devices use the same kind of plug, MCP lets compatible AI assistants connect to tools, databases, and files through a shared standard. Developers can support that standard instead of inventing a different connection for every assistant. The assistant still needs permission to use what is connected.',
    comparisons: [
      { id: 'api', difference: 'An API is how a program offers actions or information. MCP gives AI assistants a common way to find and use tools, which may call APIs underneath.' },
      { id: 'sdk', difference: 'MCP is a connection standard. An SDK is a toolkit for developers; an MCP SDK helps them build software that follows that standard.' },
      { id: 'agents', difference: 'MCP connects an assistant to available tools. An agent decides how to use tools for a task; agents can use MCP, but do not have to.' }
    ],
    example: 'An AI assistant asks a tool to look at a page. The tool sends back what it finds.',
    steps: ['Every tool used to need its own special cable.', 'MCP is one plug shape that fits them all.', 'The helper plugs in, but only where you allow.']
  },
  agents: {
    meaning: 'Just as a handy helper can read instructions, pick up tools, and check a repair, an AI agent uses an AI model and tools to work through a task. In a coding app, it might read files, change code, and run checks, within the access you give it.',
    comparisons: [
      { id: 'llm', difference: 'An LLM writes or reasons about language. An agent wraps a model in a process that can use tools, act on results, and continue the task.' },
      { id: 'mcp', difference: 'An agent does the task. MCP is one way to connect that agent to tools and information; it does not decide the task itself.' },
      { id: 'hallucinations', difference: 'An agent can take actions, but its reports can still contain hallucinations. A claim that a check passed needs the actual result to support it.' }
    ],
    example: 'Ask an AI helper to fix Save. It reads the code, makes a change, and checks whether the button now works.',
    steps: ['The helper looks at the messy room.', 'It picks one thing up and puts it away.', 'It checks again and keeps going, touching only what you allow.']
  },
  finetuning: {
    meaning: 'Think of an experienced barista practicing a café’s special recipes. They already know how to make coffee, but extra practice changes how they do that particular job. Fine-tuning gives an already-trained AI more examples and adjusts its learned settings, often to improve a task or a style of reply.',
    comparisons: [
      { id: 'rag', difference: 'Fine-tuning changes learned settings through training. RAG gives the AI useful information to read for an answer without changing those settings.' },
      { id: 'inference', difference: 'Fine-tuning is extra training. Inference is using a trained AI to produce an answer, without a training step.' },
      { id: 'parameters', difference: 'Parameters are the AI’s learned internal numbers. Fine-tuning is a process that changes some or all of them using more examples.' }
    ],
    example: 'Give an AI examples of short, friendly replies. Train it with those examples, then try a new message.',
    steps: ['A good singer already knows many songs.', 'They practice one special song again and again.', 'Now they are extra good at that one.']
  },
  git: {
    meaning: 'Imagine keeping labeled snapshots of a drawing as you improve it, so you can compare versions or return to an earlier one. Git does this for a project’s files. You choose when to save a checkpoint, and Git records what changed while helping you try different ideas.',
    comparisons: [
      { id: 'github', difference: 'Git keeps the project’s change history and works on your computer. GitHub is an online service where you can store and share projects that use Git.' }
    ],
    example: 'Save the working version of your app. Try a new button design, knowing you can get the old version back.',
    steps: ['You save your work at a save point.', 'Oops, a mistake!', 'Go back to the earlier save.']
  },
  github: {
    meaning: 'Think of a shared online project folder with a noticeboard for discussing proposed changes. GitHub stores code and its Git history so other people can see, review, and contribute to the work. It also offers tools for tracking problems and checking changes before the team accepts them.',
    comparisons: [
      { id: 'git', difference: 'Git is the tool that tracks changes. GitHub is a website and service for sharing Git projects and working on them with other people.' },
      { id: 'vercel', difference: 'GitHub stores and reviews your project’s code. Vercel can take that code and run the website online; GitHub also offers basic website hosting through Pages.' }
    ],
    example: 'Put your button fix on GitHub. A teammate can see what changed and suggest improvements.',
    steps: ['Your project goes on a shared shelf.', 'A friend suggests a change.', 'Friends say “looks good!” and it is added.']
  },
  npm: {
    meaning: 'Imagine a hardware shop where you collect ready-made parts instead of making every screw and hinge yourself. npm helps you find and add packages of ready-made code to a JavaScript project. It can also run the project’s saved commands, such as building the website or checking the code.',
    comparisons: [
      { id: 'nodejs', difference: 'npm adds ready-made code and runs project commands. Node.js is the program that runs JavaScript; the two often come installed together.' },
      { id: 'sdk', difference: 'An SDK is a toolkit of code and guidance. npm can add a JavaScript SDK to your project, just as it adds other code packages.' },
      { id: 'threejs', difference: 'npm is a way to get code packages. Three.js is one package you can add when your website needs 3D scenes.' }
    ],
    example: 'Your website needs a moving 3D object. Use npm to add drawing tools, then prepare the website to run.',
    steps: ['Your project needs a piece you don’t have.', 'You ask npm, and it fetches one from the cupboard.', 'The piece is added to your project.']
  },
  vercel: {
    meaning: 'Just as a shop needs a place where customers can visit, a website needs somewhere to run and a public address. Vercel helps prepare your website and put it online. You send it the project, and it provides an address people can open from a phone or computer.',
    comparisons: [
      { id: 'github', difference: 'GitHub mainly holds and reviews your project’s code. Vercel can build that code into a website and serve it to visitors.' },
      { id: 'cloud', difference: 'Cloud is the broad idea of using computers over the internet. Vercel is one service that uses those computers to run websites.' },
      { id: 'server', difference: 'A server sends pages or information to other programs. Vercel manages hosting infrastructure so you can publish a website without managing each server yourself.' }
    ],
    example: 'Send your task website to Vercel. It gives you a web address you can open on your phone.',
    steps: ['Your website sits on your desk, where only you see it.', 'Vercel hangs it up where everyone can come.', 'Now people can visit it.']
  },
  frontend: {
    meaning: 'Think of a café’s counter, menu board, and ordering screen: they are the parts a customer can see and use. The frontend is that customer-facing part of an app. It includes the words, buttons, pictures, and forms you interact with on your phone or computer.',
    comparisons: [
      { id: 'backend', difference: 'The frontend shows the screen and handles your interactions. The backend handles work behind it, such as checking your account or saving shared information.' },
      { id: 'react', difference: 'The frontend is the part of the app you use. React is one set of tools developers can choose to build that part.' },
      { id: 'nextjs', difference: 'Frontend names a part of the app. Next.js is a website-building toolkit that can help with both the visible screen and work behind it.' }
    ],
    example: 'Type Book dentist, press Add, and see your new task. The box, button, and list are the frontend.',
    steps: ['The frontend is everything you can see.', 'You tap buttons and type in boxes.', 'The hidden work happens somewhere else.']
  },
  backend: {
    meaning: 'Think of a café’s kitchen, where the order is checked and the food is prepared out of sight. The backend does the behind-the-scenes work for an app. When you press Save, it might check your request, store the information, and send back a message saying the job is done.',
    comparisons: [
      { id: 'frontend', difference: 'The frontend is what you see and use. The backend performs work behind that screen; many apps pass requests and replies between the two.' },
      { id: 'server', difference: 'The backend is the app’s behind-the-scenes code and work. A server is a computer or program that can run that work and answer requests.' },
      { id: 'fastapi', difference: 'Backend names the work behind the app. FastAPI is one toolkit for building a backend using the Python language.' }
    ],
    example: 'Press Save on a task. Behind the screen, the app checks the title, saves the task, and sends back Saved.',
    steps: ['Your order goes through to the kitchen.', 'Behind the wall, the kitchen checks it and makes it.', 'The finished dish comes back out.']
  },
  server: {
    meaning: 'Imagine a library desk: you ask for a book, and the desk gets it ready for you. A server is a computer or program that answers requests from other programs. When your browser asks for a website page, a server sends back the information needed to show it.',
    comparisons: [
      { id: 'backend', difference: 'The backend is an app’s behind-the-scenes work. A server is a computer or program that answers requests and may run that backend.' },
      { id: 'cloud', difference: 'A server can run on your own computer or elsewhere. Cloud means using computing resources provided over the internet, often involving many servers.' },
      { id: 'vercel', difference: 'A server handles requests. Vercel is a hosting service that manages the systems needed to put websites online.' }
    ],
    example: 'Open a task website. Its server sends your browser the page to show.',
    steps: ['A server waits at the desk for questions.', 'Your tablet asks, “Can I have this page?”', 'The server sends the page back.']
  },
  database: {
    meaning: 'Just as a well-organized filing cabinet keeps records ready to find later, a database keeps an app’s information in an organized form. It can store things such as accounts, notes, or tasks. Closing the app does not normally erase the information that was saved there.',
    comparisons: [
      { id: 'vector-db', difference: 'A database stores organized information. A vector database adds a focus on finding similar number lists, useful for searching by meaning; some databases support both jobs.' },
      { id: 'cloud', difference: 'A database is where organized information is kept. Cloud describes using computers over the internet; a database can be local or hosted in the cloud.' },
      { id: 'server', difference: 'A database stores and retrieves information. A server answers other programs’ requests; database software often runs as a server.' }
    ],
    example: 'Save Book dentist in your task app. Close the app and open it again: your saved task is still there.',
    steps: ['The app puts your list in the cabinet.', 'You close the app. The cabinet keeps it safe.', 'Open the app again, and your list is still there.']
  },
  cloud: {
    meaning: 'Think of renting space in a shared warehouse instead of fitting everything into your home. Cloud services let you use storage and computing on machines reached through the internet. For example, your laptop can save a task there, and your phone can later fetch the same task.',
    comparisons: [
      { id: 'server', difference: 'A server answers requests and can run locally or remotely. Cloud describes computing offered over the internet, often using many servers.' },
      { id: 'database', difference: 'Cloud describes where computing is provided. A database describes how information is stored and found; you can have a database in the cloud or on your computer.' },
      { id: 'vercel', difference: 'Cloud is a broad category of online computing services. Vercel is one particular service for building and hosting websites.' }
    ],
    example: 'Save a task online from your laptop. Open the same app on your phone, and the task is there too.',
    steps: ['Your photo travels to big computers far away.', 'It is kept safe in a locker there.', 'You can open it from a phone or a tablet.']
  },
  'frontier-model': {
    meaning: 'Just as “top-level athlete” describes someone near the leading edge of their sport today, “frontier model” describes AI near today’s leading edge of capability. It describes how capable a model is compared with others at that time. Even a leading model can still make mistakes.',
    comparisons: [
      { id: 'llm', difference: 'LLM describes a model’s language abilities. Frontier describes leading capability at a particular time; a language model may or may not be at that frontier.' },
      { id: 'multimodal', difference: 'Frontier describes capability. Multimodal describes the kinds of information a model can use. A model can be both, either, or neither.' },
      { id: 'open-weights', difference: 'Frontier describes capability. Open weights describes whether the learned settings are shared for download. These labels answer different questions and can apply to the same model.' }
    ],
    example: 'Try the same three tasks with two AI programs. The stronger one solves more here, but still gets one wrong.',
    steps: ['The fastest runner in this year’s race.', 'Even the fastest runner can trip.', 'Next year, someone new will probably be faster.']
  },
  multimodal: {
    meaning: 'Just as showing a mechanic a photo and describing a strange noise gives more clues than words alone, multimodal AI can work with different kinds of information. Depending on the model, these may include text, pictures, sound, or video. Some can also create more than one kind of output.',
    comparisons: [
      { id: 'llm', difference: 'LLM refers to language abilities. Multimodal means handling different kinds of information; an AI can have language abilities and also work with images or sound.' },
      { id: 'frontier-model', difference: 'Multimodal describes which kinds of information an AI handles. Frontier describes leading capability; accepting pictures does not automatically make a model frontier.' },
      { id: 'open-weights', difference: 'Multimodal describes abilities such as handling text and pictures. Open weights describes whether the learned settings can be downloaded. A model can be both.' }
    ],
    example: 'Send a screenshot and write The Save button is missing. The AI uses your words and the picture to help.',
    steps: ['You can tell the AI with words.', 'You can also show it a picture.', 'Or play it a sound. It understands them all.']
  },
  'open-weights': {
    meaning: 'Imagine downloading a finished song so you can play it on a suitable music player, rather than listening only through a website. Open-weight AI shares the model’s learned settings as downloadable files. Suitable software can use those files to run the AI, but its usage rules and your computer’s limits still matter.',
    comparisons: [
      { id: 'ollama', difference: 'Open weights means the model’s learned settings are shared. Ollama is a program that can run supported models using those settings.' },
      { id: 'frontier-model', difference: 'Open weights describes access to the learned settings. Frontier describes leading capability; downloadable settings alone do not tell you how capable a model is.' },
      { id: 'multimodal', difference: 'Open weights describes what files are shared. Multimodal describes handling different kinds of information. These are separate properties a model can have together.' }
    ],
    example: 'Download the AI’s files. After checking its usage rules, a suitable app can use them to answer questions on your computer.',
    steps: ['A closed AI is like a song on the radio.', 'Open weights are like getting the song to keep.', 'You can play it on your own computer.']
  },
  parameters: {
    meaning: 'Imagine a huge sound mixer with many tiny dials. AI’s parameters are internal numbers a little like those dial settings; together, they affect how it responds. Training adjusts these numbers using examples. They are usually learned by the computer, rather than individually set by you.',
    comparisons: [
      { id: 'tokens', difference: 'Parameters are learned numbers inside the AI. Tokens are pieces of the information it reads or writes; a token count is not a parameter count.' },
      { id: 'context', difference: 'Parameters contain patterns learned during training. Context is the question, files, and other information available for the current task.' },
      { id: 'finetuning', difference: 'Parameters are internal learned numbers. Fine-tuning is extra training that changes some or all of those numbers for a particular task or style.' }
    ],
    example: 'AI uses its internal numbers when it answers a question. Training with more examples can change those numbers.',
    steps: ['Inside an AI are lots and lots of tiny dials.', 'While it learns, each dial is turned a tiny bit.', 'All the dials together decide the answer.']
  },
  hallucinations: {
    meaning: 'Just as someone might confidently give you directions to a shop that does not exist, AI can produce a believable answer containing made-up details. This is called a hallucination. The answer can sound polished even when a name, fact, quotation, or test result is wrong.',
    comparisons: [
      { id: 'agents', difference: 'An agent may use tools to do real work. A hallucination is an unsupported or made-up claim, including an agent reporting success without a matching result.' },
      { id: 'rag', difference: 'RAG supplies reference material to help an answer stay grounded. Hallucinations are invented or unsupported details; using RAG can reduce them but does not guarantee accuracy.' },
      { id: 'frontier-model', difference: 'Frontier describes leading capability. Hallucination describes a kind of error; even a frontier model can confidently produce information that is wrong.' }
    ],
    example: 'The AI says the button passed its check. You open the result and see it failed: the success report was made up.',
    steps: ['You ask the way to a shop.', 'The AI points, sounding very sure.', 'The shop isn’t there. Always check answers that matter.']
  }
};

Object.assign(simpleTerms, {
  prompt: {
    meaning: 'Imagine handing a helper a note that says what to do, which material to use, and what a useful result looks like. A prompt gives that direction to AI. Clear requests reduce guesswork, but you still need to check the answer against the information you supplied.',
    comparisons: [
      {id: 'system-prompts', difference: 'A prompt asks for the current task. System instructions set shared behavior for the assistant across tasks, such as explaining unfamiliar words plainly.'},
      {id: 'context', difference: 'A prompt is part of what you send. The context window limits how much instruction, supplied material, and generated reply can fit at once.'}
    ],
    example: 'Ask for the task, owner, and date in Alex’s meeting note, then check each field against the note.',
    steps: ['A vague note: “food.” The helper has to guess.', 'A clear note: “a red apple, cut in slices.”', 'Now the helper draws just what you wanted.']
  },
  'system-prompts': {
    meaning: 'Like house rules given to everyone working at a reception desk, system instructions set how an assistant should behave. They can ask it to explain terms plainly or use supplied evidence. Those words guide responses; trusted software must still enforce which private records or actions are allowed.',
    comparisons: [
      {id: 'prompt', difference: 'System instructions set the assistant’s shared role and behavior. A user prompt supplies the particular task or question to answer now.'},
      {id: 'api-keys', difference: 'System instructions guide generated responses. An API key identifies a caller to a service; it is a credential, not a writing instruction.'}
    ],
    example: 'A helper follows the rule “explain unfamiliar terms plainly” when a visitor asks what an API does.',
    steps: ['Before you arrive, the app gives the AI a rule.', 'You ask your question. You don’t see the rule.', 'The AI answers, trying to follow it.']
  },
  'api-keys': {
    meaning: 'Like an access badge shown at a service desk, an API key helps a service recognize the program making a request. The service can check access and count usage. In a public website, the real secret belongs on a trusted server, so visitors cannot copy it from downloaded page code.',
    comparisons: [
      {id: 'api', difference: 'An API defines how programs exchange requests. A key is a credential some APIs require before allowing protected requests to proceed.'},
      {id: 'system-prompts', difference: 'A key is checked by the service for access. A system prompt guides the assistant’s behavior and should never contain a private key.'}
    ],
    example: 'A protected request without an accepted key receives an access error before the example service processes its job.',
    steps: ['One computer shows its badge at the door.', 'The guard checks the badge.', 'The door opens. Never lend your badge to anyone.']
  },
  attention: {
    meaning: 'When a sentence mentions a crane, nearby words such as wings or steel help you tell which meaning fits. Self-attention is a model calculation that weights relationships between allowed positions in the text. It can combine information across a passage, but it is not conscious reading or proof of correct reasoning.',
    comparisons: [
      {id: 'context', difference: 'The context is the information currently available to the model. Self-attention is one calculation used to combine relationships within that information.'},
      {id: 'parameters', difference: 'Parameters are learned numerical settings. Attention calculations use learned settings to decide how information from different positions is combined for this input.'}
    ],
    example: 'The crane spread wings suggests a bird; the crane lifted steel suggests a machine, because the surrounding words differ.',
    steps: ['The word “bat” can mean two things.', 'The words “hit” and “ball” give a clue.', 'So this bat is the kind for games.']
  },
  pretraining: {
    meaning: 'Think of a musician practicing many pieces before performing a new request. Pre-training is an AI model’s broad learning period, where examples guide changes to internal numbers. Inference uses the learned settings to produce an answer now; an ordinary answer does not itself perform another training update.',
    comparisons: [
      {id: 'inference', difference: 'Pre-training changes learned settings using examples. Inference uses existing settings and the current input to generate a new result without an automatic training update.'},
      {id: 'finetuning', difference: 'Pre-training builds broad patterns initially. Fine-tuning adds further training to an existing model, often using more focused examples for a task or style.'}
    ],
    example: 'A toy training example changes a number from 0.42 to 0.48; a later prediction uses 0.48 without changing it.',
    steps: ['At school, the AI reads a giant pile of words.', 'School is finished. What it learned stays.', 'Answering you comes later. That part is inference.']
  },
  temperature: {
    meaning: 'Like a variety dial for a brainstorming session, temperature can make wording more focused or more adventurous. It changes how generation chooses possible next pieces of text. It does not measure truth, intelligence, or confidence, and even a focused reply can contain an invented fact that needs checking.',
    comparisons: [
      {id: 'parameters', difference: 'Model parameters are numbers learned during training. Temperature is a generation setting that changes sampling choices while using an already-trained model.'},
      {id: 'hallucinations', difference: 'Temperature changes variety in possible wording. A hallucination is unsupported generated information; changing temperature does not remove the need to verify claims.'}
    ],
    example: 'One task-app naming prompt produces Task Helper in a focused sample and Pocket Comet in a more varied sample.',
    steps: ['Turn the dial down: the AI picks the usual words.', 'Turn it up: the words get more playful.', 'The dial changes surprise, not how right it is.']
  },
  json: {
    meaning: 'Imagine a labeled lunchbox that keeps each item in its own compartment. JSON gives information named fields, such as a task’s title and completion status. An app can check that the fields have expected types, but properly packed information can still be false, so content needs its own checks.',
    comparisons: [
      {id: 'api', difference: 'An API defines a program-to-program exchange. JSON is one format often used for the information carried in the request or reply.'},
      {id: 'agents', difference: 'An agent chooses actions toward a goal. Structured fields can describe a tool request, but permissions and validation are still needed before the action runs.'}
    ],
    example: 'The reply contains title: Send draft and done: false, so the app can inspect each field before adding the task.',
    steps: ['Food thrown in a bag is hard to find.', 'A lunchbox gives each food its own named box.', 'The computer finds “apple” fast. A neat box can still hold the wrong food.']
  }
});
