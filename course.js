// Each lesson starts with plain language, an everyday analogy, and a guide to what the animation shows.
export const chapters = [
  {
    "name": "The interface",
    "subtitle": "From a button to a 3D avatar",
    "color": "mint"
  },
  {
    "name": "Behind the screen",
    "subtitle": "Languages, services & connections",
    "color": "blue"
  },
  {
    "name": "Inside the model",
    "subtitle": "How local AI reads and responds",
    "color": "lilac"
  },
  {
    "name": "Knowledge & action",
    "subtitle": "Find useful information and use tools",
    "color": "amber"
  },
  {
    "name": "Build & share",
    "subtitle": "A reliable workflow for your project",
    "color": "rose"
  }
];

export const lessons = [
  {
    "id": "javascript",
    "title": "JavaScript",
    "chapter": 0,
    "kind": "event",
    "tagline": "Tell a button what to do.",
    "definition": "JavaScript is a language for giving a computer instructions. On a website, it makes things happen when you tap a button, type a message, or choose an answer.",
    "steps": [
      "You press Ask on the left screen. That click is an event: something the website can respond to.",
      "The middle object represents a function, a set of instructions. JavaScript runs it to read your question and start the search.",
      "The right screen changes to Searching recipes. JavaScript can update what you see without opening a new page."
    ],
    "example": "You ask “How do I bake a simple cake?” and press Ask. JavaScript shows “Searching recipes…” while the answer is being prepared.",
    "misconception": "JavaScript and Java are different languages with similar names. JavaScript can also run outside a browser, using a tool such as Node.js.",
    "code": "askButton.addEventListener('click', () => {\n  status.textContent = 'Searching recipes…';\n});",
    "labels": [
      "Tap Ask",
      "Run instructions",
      "Update the screen"
    ],
    "source": "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    "questions": [
      {
        "prompt": "What makes the Ask button respond to a click?",
        "options": [
          "A JavaScript event listener",
          "A saved project version",
          "A recipe book page number"
        ],
        "answer": 0,
        "explanation": "An event listener waits for the click and starts the instructions that handle it."
      },
      {
        "prompt": "What is a function?",
        "options": [
          "A website address",
          "A reusable set of instructions",
          "A model’s space limit"
        ],
        "answer": 1,
        "explanation": "A function groups instructions so the program can run the same job again when it is needed."
      }
    ],
    "exam": {
      "prompt": "The screen should show “Searching” as soon as Ask is pressed. Which tool handles that response?",
      "options": [
        "GitHub",
        "PyTorch",
        "JavaScript"
      ],
      "answer": 2,
      "explanation": "JavaScript handles the click and changes the message displayed in the browser."
    },
    "analogy": "Think of JavaScript as the instructions behind a doorbell: when someone presses it, something happens.",
    "whyItMatters": "It makes website buttons and on-screen messages respond to you.",
    "takeaway": "JavaScript tells the website how to respond to your actions.",
    "terms": [
      {
        "term": "Event",
        "meaning": "Something that happens, such as a click or a key press."
      },
      {
        "term": "Function",
        "meaning": "A named set of instructions you can use again."
      },
      {
        "term": "Event listener",
        "meaning": "Instructions that wait for an event, then run a function."
      }
    ],
    "visualGuide": [
      "The left button is pressed. It represents your tap on Ask.",
      "The moving block reaches the middle. It represents the click starting a set of instructions.",
      "The right screen changes. It represents the website showing that your search has started."
    ]
  },
  {
    "id": "nodejs",
    "title": "Node.js",
    "chapter": 0,
    "kind": "runtime",
    "tagline": "Run JavaScript on a computer.",
    "definition": "Node.js lets JavaScript run on a computer outside a web browser. A program can read files and handle messages from a website. While one job waits for a file, other ready work can continue.",
    "steps": [
      "The left panel represents questions waiting to be handled. A Node.js program can receive them from the website.",
      "The moving blocks around the middle ring represent waiting tasks. When one task is waiting for a file, Node.js can handle other ready work.",
      "The file and network panels represent the work finishing. The program can then send the result back to the person who asked."
    ],
    "example": "A website asks for your saved shopping list. A Node.js program reads the file on the computer and sends the list back.",
    "misconception": "Node.js does not draw the avatar; Three.js does that. You may not need Node.js if a Python program already handles your assistant’s questions.",
    "code": "const response = await fetch(localModelUrl);\nconst answer = await response.json();",
    "labels": [
      "A question arrives",
      "Keep work moving",
      "Send the reply"
    ],
    "source": "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
    "questions": [
      {
        "prompt": "What does Node.js let you do?",
        "options": [
          "Draw 3D shapes without graphics code",
          "Run JavaScript outside a browser",
          "Automatically find every recipe"
        ],
        "answer": 1,
        "explanation": "Node.js provides an environment for JavaScript to run on a computer outside the browser."
      },
      {
        "prompt": "While one task waits for a file, Node.js can…",
        "options": [
          "Handle other ready work",
          "Make every calculation instantly fast",
          "Automatically draw the avatar"
        ],
        "answer": 0,
        "explanation": "Node.js can continue other ready work while an operation such as reading a file is waiting."
      }
    ],
    "exam": {
      "prompt": "You want a JavaScript program on your PC to read files and receive questions from a website. What can run it?",
      "options": [
        "Node.js",
        "Three.js alone",
        "The website’s colours"
      ],
      "answer": 0,
      "explanation": "Node.js runs JavaScript outside the browser, where it can read files and handle incoming requests."
    },
    "analogy": "Think of a café coordinator taking the next order while someone else prepares the first one.",
    "whyItMatters": "It lets JavaScript do useful work behind a website, such as reading saved information.",
    "takeaway": "Node.js is a place for JavaScript to run outside the browser.",
    "terms": [
      {
        "term": "Runtime",
        "meaning": "Software that runs instructions written in a programming language."
      },
      {
        "term": "Request",
        "meaning": "A message asking a program to do something."
      },
      {
        "term": "Event loop",
        "meaning": "The part that checks which waiting tasks are ready to continue."
      }
    ],
    "visualGuide": [
      "The left panel holds incoming requests: messages asking the computer to do something.",
      "Blocks move around the middle ring. They represent tasks taking turns as their results become ready.",
      "The panels on the right represent file and connection tasks finishing, so a reply can be sent."
    ]
  },
  {
    "id": "threejs",
    "title": "Three.js",
    "chapter": 0,
    "kind": "avatar",
    "tagline": "Put a moving 3D character on screen.",
    "definition": "Three.js is a set of JavaScript tools for drawing 3D objects in a website. You choose the shapes, lights, and camera view. Drawing new pictures as a character changes its pose makes it appear to move.",
    "steps": [
      "The rotating shape on the left shows geometry: the shape of an object. Its surface appearance is called its material.",
      "The camera in the middle represents the viewpoint. Lights and a camera help turn 3D objects into a picture you can see.",
      "The avatar on the right is made from 3D shapes. Changing its pose and drawing the next picture makes it appear to move."
    ],
    "example": "A website shows a friendly 3D character waving hello. Three.js draws the character and its movement.",
    "misconception": "A moving avatar does not mean the AI is thinking like a person. Three.js controls its appearance and movement; the language model produces text.",
    "code": "avatar.rotation.y += 0.01;\nrenderer.render(scene, camera);",
    "labels": [
      "Build a shape",
      "Choose a viewpoint",
      "Show the avatar"
    ],
    "source": "https://threejs.org/manual/#en/fundamentals",
    "questions": [
      {
        "prompt": "What chooses the viewpoint of a 3D scene?",
        "options": [
          "The camera",
          "The book page",
          "The model’s answer"
        ],
        "answer": 0,
        "explanation": "The camera defines the viewpoint from which Three.js draws the objects in the scene."
      },
      {
        "prompt": "How can Three.js make an avatar move?",
        "options": [
          "Save the project every second",
          "Train the language model again",
          "Change its pose and draw new frames"
        ],
        "answer": 2,
        "explanation": "An animation shows a sequence of pictures with the avatar in changing positions or poses."
      }
    ],
    "exam": {
      "prompt": "The assistant gives the right answer, but the avatar’s head does not move. Which part should you check?",
      "options": [
        "Recipe search",
        "Three.js animation code",
        "GitHub account settings"
      ],
      "answer": 1,
      "explanation": "The code that changes the avatar’s pose and draws its frames controls its movement."
    },
    "analogy": "Think of Three.js as a tiny film studio: build the character, place the camera, and take pictures fast enough to show movement.",
    "whyItMatters": "It can bring a website character, product, or game world to life.",
    "takeaway": "Three.js draws 3D objects and their movement.",
    "terms": [
      {
        "term": "Geometry",
        "meaning": "The shape of a 3D object."
      },
      {
        "term": "Material",
        "meaning": "How its surface looks, such as shiny metal or glass."
      },
      {
        "term": "Camera",
        "meaning": "The viewpoint used to draw the 3D scene."
      },
      {
        "term": "Frame",
        "meaning": "One picture in an animation."
      }
    ],
    "visualGuide": [
      "The object on the left is a 3D shape. Its shiny surface shows how a material changes its appearance.",
      "The camera in the middle chooses the viewpoint used to draw the scene.",
      "The robot on the right represents the avatar. A sequence of new pictures shows its movement."
    ]
  },
  {
    "id": "react",
    "title": "React",
    "chapter": 0,
    "kind": "components",
    "tagline": "Build a screen from reusable pieces.",
    "definition": "React helps build a website from reusable screen pieces called components. A search box, shopping-cart item, or answer card can each be a piece. When information changes, React updates the screen to show it.",
    "steps": [
      "The panels on the left represent separate screen pieces. One can be a question box, another an answer card, and another the avatar area.",
      "The middle object represents state: the information currently held by the screen. A new answer changes that information.",
      "The screen on the right shows the pieces together. React updates the answer card to display the new answer."
    ],
    "example": "An online shop reuses the same product-card design for every item. React can update the basket total when you add an item.",
    "misconception": "React manages what the screen shows. Other code still does jobs such as searching a recipe book or producing an AI reply.",
    "code": "const [answer, setAnswer] = useState('');\nsetAnswer('Bake for 20 minutes.');",
    "labels": [
      "Reusable pieces",
      "New information",
      "Updated screen"
    ],
    "source": "https://react.dev/learn",
    "questions": [
      {
        "prompt": "A reusable answer card in React is called a…",
        "options": [
          "Runtime",
          "Component",
          "Token"
        ],
        "answer": 1,
        "explanation": "A component is a reusable screen piece, such as an answer card with text and source links."
      },
      {
        "prompt": "What tells React to display a new answer?",
        "options": [
          "A change in the screen’s state",
          "A new recorded project version",
          "An npm account"
        ],
        "answer": 0,
        "explanation": "State is the information the screen holds. When the answer in that state changes, React updates the display."
      }
    ],
    "exam": {
      "prompt": "You want every answer to use the same layout for its source links. Which React idea helps?",
      "options": [
        "A bigger context window",
        "Different model weights",
        "A reusable component"
      ],
      "answer": 2,
      "explanation": "One reusable source-link component can give every answer the same consistent layout."
    },
    "analogy": "Think of React as reusable building blocks: the same answer-card block can be used for every new reply.",
    "whyItMatters": "It helps developers reuse familiar screen pieces and keep them up to date.",
    "takeaway": "React assembles reusable screen pieces and updates them when information changes.",
    "terms": [
      {
        "term": "Component",
        "meaning": "A reusable piece of a screen, such as an answer card."
      },
      {
        "term": "State",
        "meaning": "Information the screen remembers while you use it, such as the current answer."
      },
      {
        "term": "Interface",
        "meaning": "The buttons, text, and controls you use to interact with an app."
      }
    ],
    "visualGuide": [
      "The small panels on the left are reusable screen pieces, called components.",
      "The middle object represents the information that changes, such as a new answer.",
      "The screen on the right updates its answer area when that information changes."
    ]
  },
  {
    "id": "nextjs",
    "title": "Next.js",
    "chapter": 0,
    "kind": "routes",
    "tagline": "Organize the pages of a React website.",
    "definition": "Next.js helps organize a website built with React. It connects each web address to the right page and provides tools for preparing those pages. For example, /recipes and /shopping can open different parts of one site.",
    "steps": [
      "The address on the left asks for a page, such as /recipes/cake. It works like choosing which room to visit.",
      "The stack in the middle represents available pages. Next.js chooses the page that belongs to the address.",
      "The screen on the right shows the chosen page. Its buttons and controls then run in the browser."
    ],
    "example": "A recipe website uses /recipes for its recipe collection and /shopping for your shopping list.",
    "misconception": "Next.js uses React; it does not replace JavaScript. A small course like this can also be built with simple website files without Next.js.",
    "code": "// app/recipes/page.jsx\nexport default function Recipes() {\n  return <h1>Favourite recipes</h1>;\n}",
    "labels": [
      "Open an address",
      "Choose the page",
      "Show the page"
    ],
    "source": "https://nextjs.org/docs",
    "questions": [
      {
        "prompt": "Next.js adds website tools around which library?",
        "options": [
          "PyTorch",
          "React",
          "Ollama"
        ],
        "answer": 1,
        "explanation": "Next.js builds on React and adds tools for organizing pages and preparing a website."
      },
      {
        "prompt": "What does a route connect?",
        "options": [
          "A website address to a page",
          "A sentence to a model weight",
          "An avatar to a sound"
        ],
        "answer": 0,
        "explanation": "A route decides which page or operation belongs to a particular website address."
      }
    ],
    "exam": {
      "prompt": "A React website needs separate /recipes and /shopping pages. Which framework can organize them?",
      "options": [
        "npm",
        "TypeScript alone",
        "Next.js"
      ],
      "answer": 2,
      "explanation": "Next.js provides routing, so different website addresses can open the appropriate React pages."
    },
    "analogy": "Think of Next.js as the signs and floor plan of a building: each address leads to the right room.",
    "whyItMatters": "It helps give a larger website clear pages and addresses.",
    "takeaway": "Next.js adds page structure and other website tools around React.",
    "terms": [
      {
        "term": "Framework",
        "meaning": "A set of tools and a suggested structure for building an app."
      },
      {
        "term": "Route",
        "meaning": "The connection between a website address and the page it opens."
      },
      {
        "term": "Rendering",
        "meaning": "Preparing the content that will be shown on a screen."
      }
    ],
    "visualGuide": [
      "The panel on the left holds a website address, like /recipes/cake.",
      "The middle stack contains different pages. The address selects the right one.",
      "The screen on the right displays that page and its controls."
    ]
  },
  {
    "id": "typescript",
    "title": "TypeScript",
    "chapter": 0,
    "kind": "types",
    "tagline": "Catch wrong kinds of values early.",
    "definition": "TypeScript checks JavaScript code for certain mistakes before it runs. For example, your code may expect a page number such as 12. TypeScript can flag text such as “twelve” being used in its place.",
    "steps": [
      "The different shapes on the left represent different kinds of values. Your code can say that a citation needs a numeric page number.",
      "The gate in the middle represents a check. A wrong kind of value is diverted, so the developer can fix the mistake.",
      "The panel on the right represents the resulting JavaScript code. It can run after the code has passed its checks."
    ],
    "example": "You want an answer to link to page 12. TypeScript can flag code that accidentally uses “twelve” where a page number is expected.",
    "misconception": "TypeScript does not automatically check every message arriving from another program. The running app still needs to check incoming data.",
    "code": "type Citation = { title: string; page: number };\nconst citation: Citation = { title: 'Cake recipes', page: 12 };",
    "labels": [
      "Expected information",
      "Spot a mismatch",
      "Use checked code"
    ],
    "source": "https://www.typescriptlang.org/docs/",
    "questions": [
      {
        "prompt": "What does TypeScript add to JavaScript?",
        "options": [
          "A 3D camera",
          "Checks for expected kinds of values",
          "Permanent AI memory"
        ],
        "answer": 1,
        "explanation": "TypeScript can spot mistakes such as text being used where the code expects a number."
      },
      {
        "prompt": "Does information arriving from another program still need to be checked while the app runs?",
        "options": [
          "Yes, a declared type is not enough",
          "No, TypeScript automatically checks every incoming message",
          "Only if the app uses Git"
        ],
        "answer": 0,
        "explanation": "A TypeScript declaration does not automatically inspect outside data arriving while the app runs."
      }
    ],
    "exam": {
      "prompt": "Another service sends a page number as “twelve” instead of 12. Is declaring it a number in TypeScript enough?",
      "options": [
        "Yes, the declaration fixes it",
        "Only if React is used",
        "No, check the arriving value"
      ],
      "answer": 2,
      "explanation": "The running program must check incoming information; a TypeScript type does not turn “twelve” into 12."
    },
    "analogy": "Think of TypeScript as checking that a form has a number in its page-number box before the form is used.",
    "whyItMatters": "It helps developers catch simple mix-ups while they write their code.",
    "takeaway": "TypeScript checks what kind of information your code expects before it runs.",
    "terms": [
      {
        "term": "Type",
        "meaning": "The kind of a value, such as a number, text, or a list."
      },
      {
        "term": "Compiler",
        "meaning": "A tool that checks code and turns it into code that can be run."
      },
      {
        "term": "Runtime check",
        "meaning": "A check made while a program is running, for example when new data arrives."
      }
    ],
    "visualGuide": [
      "The shapes on the left stand for different kinds of information, such as numbers and text.",
      "The middle gate spots a value of the wrong kind and sends it aside.",
      "The right panel represents JavaScript produced after the developer fixes the mistake."
    ]
  },
  {
    "id": "python",
    "title": "Python",
    "chapter": 1,
    "kind": "pipeline",
    "tagline": "Give the computer a list of jobs.",
    "definition": "Python is a language for giving a computer instructions. A program follows the steps its developer writes, like following a recipe. Python is often used to organize information, handle files, and work with AI tools.",
    "steps": [
      "The page on the left represents text from a recipe book. A Python program follows instructions to work through that text.",
      "The little pages on the conveyor are shorter sections. Dividing the text makes it easier for search to find the useful part.",
      "The number grid on the right represents prepared search information. The app stores it with the original text and page details."
    ],
    "example": "A Python program reads your recipe collection and saves shorter sections so a search can find the recipe you need.",
    "misconception": "Python is a language. FastAPI and PyTorch are tools that can be used from Python; Python by itself is not a chat model.",
    "code": "sections = split_text(recipe_text)\nfor section in sections:\n    save_for_search(section)",
    "labels": [
      "Read the text",
      "Split the text",
      "Prepare for search"
    ],
    "source": "https://docs.python.org/3/tutorial/",
    "questions": [
      {
        "prompt": "What is Python?",
        "options": [
          "A programming language",
          "A website hosting service",
          "A searchable recipe book"
        ],
        "answer": 0,
        "explanation": "Python is a language for giving a computer instructions, including document-processing jobs."
      },
      {
        "prompt": "Reading and preparing recipe text before search is called…",
        "options": [
          "Drawing frames",
          "Data ingestion",
          "Combining project branches"
        ],
        "answer": 1,
        "explanation": "Data ingestion means reading, preparing, and storing information so the application can use it."
      }
    ],
    "exam": {
      "prompt": "You need a program to read recipe text and divide it into shorter sections. Which option is a suitable language?",
      "options": [
        "GitHub",
        "MCP",
        "Python"
      ],
      "answer": 2,
      "explanation": "Python can be used to write the instructions that read text and split it into searchable passages."
    },
    "analogy": "Think of a Python program as a written recipe: follow the steps in order to get a useful result.",
    "whyItMatters": "It can automate repeated jobs, such as organizing a recipe collection.",
    "takeaway": "Python is a language for writing instructions a computer can follow.",
    "terms": [
      {
        "term": "Script",
        "meaning": "A file containing a list of instructions for the computer."
      },
      {
        "term": "Library",
        "meaning": "Reusable code that adds a capability to a program."
      },
      {
        "term": "Chunk",
        "meaning": "A short passage cut from a longer document."
      },
      {
        "term": "Data ingestion",
        "meaning": "Reading and preparing information so another part of the app can use it."
      }
    ],
    "visualGuide": [
      "The left page is the text the program reads.",
      "The moving small pages are shorter sections of that text.",
      "The prepared sections are saved so a later search can find them."
    ]
  },
  {
    "id": "fastapi",
    "title": "FastAPI",
    "chapter": 1,
    "kind": "api",
    "tagline": "Let a website ask a Python program.",
    "definition": "FastAPI helps a Python program receive questions from another app and send back replies. The developer sets up an address such as /ask. FastAPI checks the required details and directs the question to the right code.",
    "steps": [
      "The panel on the left represents the website sending a question to /ask. The message must contain the details the service expects.",
      "The gate in the middle represents checking those details. FastAPI then calls the Python function that handles the question.",
      "The screen on the right represents the reply. It can include the answer, the recipe book title, and the page number."
    ],
    "example": "A recipe website sends “Find a simple cake recipe” to /ask. The Python program finds a recipe and sends it back.",
    "misconception": "FastAPI checks and passes on the request. The developer still writes the code that finds a recipe or calls a model.",
    "code": "@app.post('/ask')\ndef ask(request: Question):\n    return {'answer': search_and_answer(request.text)}",
    "labels": [
      "Send a question",
      "Check the details",
      "Return an answer"
    ],
    "source": "https://fastapi.tiangolo.com/",
    "questions": [
      {
        "prompt": "What can FastAPI help a Python program do?",
        "options": [
          "Draw a 3D scene",
          "Receive website requests and send replies",
          "Record project history"
        ],
        "answer": 1,
        "explanation": "FastAPI gives Python functions addresses where a website can send requests and receive responses."
      },
      {
        "prompt": "What is an endpoint?",
        "options": [
          "An address for asking a service to do a job",
          "A setting inside a model",
          "A recipe book’s file name"
        ],
        "answer": 0,
        "explanation": "An endpoint such as /ask identifies an operation a service can receive and handle."
      }
    ],
    "exam": {
      "prompt": "Your Python search program needs to receive questions from a website. Which tool can provide the request doorway?",
      "options": [
        "Three.js",
        "FastAPI",
        "Git"
      ],
      "answer": 1,
      "explanation": "FastAPI can give the Python search program an endpoint that accepts questions and returns results."
    },
    "analogy": "Think of FastAPI as a reception desk: it checks that the request has the required details, then sends it to the right person.",
    "whyItMatters": "It provides a clear way for a website to ask a Python program for help.",
    "takeaway": "FastAPI gives a Python program a doorway for requests and replies.",
    "terms": [
      {
        "term": "Endpoint",
        "meaning": "An address where an app can ask a service to do a particular job."
      },
      {
        "term": "Schema",
        "meaning": "A description of the information a message should contain."
      },
      {
        "term": "JSON",
        "meaning": "A common text format for sending named values between programs."
      }
    ],
    "visualGuide": [
      "The left panel sends a question to the Python program’s /ask address.",
      "The middle gate checks that the required information is present and of the expected kind.",
      "The right screen receives the answer and its source details."
    ]
  },
  {
    "id": "api",
    "title": "API",
    "chapter": 1,
    "kind": "api",
    "tagline": "Let programs ask each other for something.",
    "definition": "An API is an agreed way for one program to ask another for something. It says what can be requested, what details to send, and what comes back. A weather app can use an API to ask for tomorrow’s forecast.",
    "steps": [
      "The screen on the left is an app sending a request. It supplies the details the other program needs, such as a city name.",
      "The service on the right receives the request and does the job. The agreed message format helps both sides understand each other.",
      "The returning path represents the response. The website shows the result, or explains the problem if the service returns an error."
    ],
    "example": "A weather app sends a city name to a weather service. The service replies with the forecast in the expected format.",
    "misconception": "An API is a way to connect software, not automatically an AI system. APIs can connect programs on one computer or across a network.",
    "code": "GET /weather?city=London\n→ { \"forecast\": \"sunny\" }",
    "labels": [
      "Ask for something",
      "Do the job",
      "Send a reply"
    ],
    "source": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction",
    "questions": [
      {
        "prompt": "What is an API used for?",
        "options": [
          "Choosing a website’s colours",
          "Defining how software can ask other software for something",
          "Saving all answers forever"
        ],
        "answer": 1,
        "explanation": "An API describes how to make a request and what kind of reply the calling program should expect."
      },
      {
        "prompt": "The service sends back an error instead of a result. What should the website do?",
        "options": [
          "Pretend the result succeeded",
          "Train the model again",
          "Explain the failure to the user"
        ],
        "answer": 2,
        "explanation": "The website should check the response and show a useful explanation when the request fails."
      }
    ],
    "exam": {
      "prompt": "The website and search program need an agreed message format for questions and results. What are you defining?",
      "options": [
        "An API",
        "A camera viewpoint",
        "A training example"
      ],
      "answer": 0,
      "explanation": "The API defines how the website asks the search service for a result and understands the reply."
    },
    "analogy": "Think of an API as a restaurant menu and order form: it tells you what you can ask for and how to ask.",
    "whyItMatters": "It lets separate programs exchange information in a way they both understand.",
    "takeaway": "An API defines how one piece of software asks another piece for help.",
    "terms": [
      {
        "term": "API",
        "meaning": "Application Programming Interface: an agreed way to use another program’s capabilities."
      },
      {
        "term": "Request",
        "meaning": "The message asking for something."
      },
      {
        "term": "Response",
        "meaning": "The message sent back, containing a result or an error."
      },
      {
        "term": "Service",
        "meaning": "A program that does a job for other programs."
      }
    ],
    "visualGuide": [
      "The left screen sends a question. The green blocks represent the request travelling to a service.",
      "The panel on the right represents the service doing the requested job.",
      "The returning blocks represent the reply travelling back to the left screen."
    ]
  },
  {
    "id": "sdk",
    "title": "SDK",
    "chapter": 1,
    "kind": "sdk",
    "tagline": "Use a ready-made toolkit.",
    "definition": "SDK means software development kit. It is a toolkit of ready-made code, examples, and instructions for a service or platform. Developers can use these tools instead of building every connection from scratch.",
    "steps": [
      "The panel on the left represents the developer’s code. It calls a ready-made function with the question.",
      "The box in the middle represents the SDK toolkit. Its code prepares the message and handles parts of the connection.",
      "The object on the right represents the service receiving the request. The toolkit gives the reply back to the developer’s code."
    ],
    "example": "A ready-made model toolkit can give a developer an ask function, instead of making them write every detail of the request.",
    "misconception": "Installing the toolkit does not necessarily install or start the service it calls. An Ollama client still needs a running Ollama service.",
    "code": "from ollama import chat\nresponse = chat(model='your-local-model',\n                messages=messages)",
    "labels": [
      "Write your request",
      "Use the toolkit",
      "Call the service"
    ],
    "source": "https://docs.ollama.com/api/introduction",
    "questions": [
      {
        "prompt": "What is an SDK?",
        "options": [
          "A collection of tools for working with a platform",
          "The model’s space limit",
          "A computer’s graphics card"
        ],
        "answer": 0,
        "explanation": "An SDK supplies tools such as ready-made functions, examples, and instructions for a platform."
      },
      {
        "prompt": "An Ollama client library still needs…",
        "options": [
          "A public code repository",
          "A running Ollama service",
          "A moving avatar"
        ],
        "answer": 1,
        "explanation": "The client library sends requests to Ollama, so the Ollama service still needs to be available."
      }
    ],
    "exam": {
      "prompt": "You replace hand-written requests with a toolkit’s ready-made calling function. What are you using?",
      "options": [
        "An embedding",
        "An SDK",
        "A Git branch"
      ],
      "answer": 1,
      "explanation": "An SDK can provide ready-made functions that prepare requests and handle service replies."
    },
    "analogy": "Think of an SDK as a prepared tool bag: it gives you useful tools so you do not have to make them yourself.",
    "whyItMatters": "It saves developers time when they connect their app to a service.",
    "takeaway": "An SDK provides tools that make a service easier to use from code.",
    "terms": [
      {
        "term": "SDK",
        "meaning": "Software Development Kit: a collection of tools for building software with a platform."
      },
      {
        "term": "Client library",
        "meaning": "Reusable code that helps your program call a service."
      },
      {
        "term": "API",
        "meaning": "The agreed way to ask another program to do something."
      }
    ],
    "visualGuide": [
      "The left panel represents your code asking to send a question.",
      "The middle tool box represents ready-made code that prepares the request.",
      "The right object represents the service being called. It still has to be running."
    ]
  },
  {
    "id": "pytorch",
    "title": "PyTorch",
    "chapter": 1,
    "kind": "network",
    "tagline": "Build models that learn from examples.",
    "definition": "PyTorch gives developers tools to build and train AI models. During training, a model tries an example, its mistake is measured, and its internal numbers are adjusted. Repeating this can improve its results.",
    "steps": [
      "The number grid on the left represents an example given to the model. The connected dots in the middle represent calculations inside the model.",
      "The screen on the right compares the model’s result with the expected result. The difference is measured by a number called loss.",
      "The changing bars in the middle represent weights being adjusted. Training repeats this process over many examples."
    ],
    "example": "A developer could use labelled cat and dog photos to train a model to tell them apart. You can also use an already-trained model.",
    "misconception": "PyTorch is a developer’s tool, not a ready-made chat assistant. Running a trained model and training a model are different jobs.",
    "code": "prediction = model(inputs)\nloss = criterion(prediction, target)\nloss.backward()\noptimizer.step()",
    "labels": [
      "Try an example",
      "Measure the mistake",
      "Adjust the model"
    ],
    "source": "https://pytorch.org/tutorials/beginner/basics/intro.html",
    "questions": [
      {
        "prompt": "In PyTorch, what is a tensor?",
        "options": [
          "A collection of numbers",
          "A button click",
          "A website review"
        ],
        "answer": 0,
        "explanation": "A tensor is numerical information arranged as a list, a table, or a structure with more dimensions."
      },
      {
        "prompt": "During training, what is adjusted inside the model?",
        "options": [
          "The website address",
          "The model’s weights",
          "The screen’s colours"
        ],
        "answer": 1,
        "explanation": "Training adjusts learned numbers called weights to try to improve results on the examples."
      }
    ],
    "exam": {
      "prompt": "You want tools to train a specialist AI model from examples. Which library can help?",
      "options": [
        "Next.js",
        "npm",
        "PyTorch"
      ],
      "answer": 2,
      "explanation": "PyTorch supplies calculations and training tools for building and adjusting AI models."
    },
    "analogy": "Think of training as practice with feedback: try an example, measure the mistake, then adjust how you do the task.",
    "whyItMatters": "It helps developers teach a model a task using examples.",
    "takeaway": "PyTorch helps developers train AI models and use them after training.",
    "terms": [
      {
        "term": "Tensor",
        "meaning": "A collection of numbers, arranged as a list, a table, or more dimensions."
      },
      {
        "term": "Weights",
        "meaning": "Numbers inside a model that affect how it produces a result."
      },
      {
        "term": "Loss",
        "meaning": "A number that measures how far a training result is from the expected result."
      },
      {
        "term": "Optimizer",
        "meaning": "The training tool that adjusts weights to try to reduce the mistake."
      }
    ],
    "visualGuide": [
      "The left grid contains numbers representing an example. The model in the middle calculates a result.",
      "The right screen compares that result with the expected answer and measures the mistake.",
      "The changing middle bars represent adjustments inside the model to improve later results."
    ]
  },
  {
    "id": "ollama",
    "title": "Ollama",
    "chapter": 2,
    "kind": "local",
    "tagline": "Run a model on your own computer.",
    "definition": "Ollama is software for running supported AI models on your own computer. After you download a model, an app can ask it a question and receive a response. Your computer needs enough memory and speed for the chosen model.",
    "steps": [
      "The page on the left represents the model files. You usually download these during setup, which requires an internet connection.",
      "The transparent computer in the middle represents your own machine. Ollama loads the model there to run it.",
      "The screen on the right represents the generated answer. An app on the same computer can request it through a local connection."
    ],
    "example": "An everyday helper sends “Suggest a simple dinner” to a model running through Ollama on your computer.",
    "misconception": "Opening a website on your phone does not automatically connect it to Ollama on your PC. The devices need an intentionally configured connection.",
    "code": "ollama run your-model-name\n# Default local API: http://localhost:11434",
    "labels": [
      "Get model files",
      "Run on your PC",
      "Receive the answer"
    ],
    "source": "https://docs.ollama.com/api/introduction",
    "questions": [
      {
        "prompt": "What does Ollama help you do?",
        "options": [
          "Store project code online",
          "Run supported models on your own computer",
          "Draw the 3D avatar"
        ],
        "answer": 1,
        "explanation": "Ollama loads and runs supported models on the machine where it is installed."
      },
      {
        "prompt": "Does opening a website on your phone automatically connect it to Ollama on your PC?",
        "options": [
          "Yes, every website can do that",
          "Only if the answer has tokens",
          "No, the devices need a configured connection"
        ],
        "answer": 2,
        "explanation": "The phone and PC are different devices. A connection to the PC’s local service must be set up deliberately."
      }
    ],
    "exam": {
      "prompt": "You want a supported model to answer questions on your PC. Which software can run it there?",
      "options": [
        "GitHub",
        "Ollama",
        "Vercel website hosting"
      ],
      "answer": 1,
      "explanation": "Ollama can run supported models on local hardware, subject to that computer’s resources."
    },
    "analogy": "Think of Ollama as a workshop at home: you install the model there and use it on that computer.",
    "whyItMatters": "It offers a way to run a supported AI model locally on your computer.",
    "takeaway": "Ollama runs a supported model on the computer where Ollama is installed.",
    "terms": [
      {
        "term": "Model",
        "meaning": "A trained system of calculations that produces outputs from inputs."
      },
      {
        "term": "Local",
        "meaning": "Running on your own device rather than another company’s remote computer."
      },
      {
        "term": "Model weights",
        "meaning": "The learned numbers stored in a model’s files."
      }
    ],
    "visualGuide": [
      "The left page represents the model files downloaded during setup.",
      "The model is inside the computer in the middle. It represents the model running on your own machine.",
      "The right screen displays an answer returned by that local model."
    ]
  },
  {
    "id": "llm",
    "title": "LLM",
    "chapter": 2,
    "kind": "predict",
    "tagline": "Generate text from learned language patterns.",
    "definition": "LLM means large language model. It is AI software trained on many examples of text. It uses learned patterns to generate a reply, one text piece at a time. A reply can sound natural and still contain a mistake.",
    "steps": [
      "The page on the left represents the prompt: your question plus any instructions and recipe book passages.",
      "The bars in the middle show possible next pieces of text. Taller bars mean the model gives those choices a higher probability.",
      "The screen on the right represents generated text. The model selects another piece and repeats to build a longer reply."
    ],
    "example": "You ask “Help me write a friendly birthday message.” An LLM drafts a message that you can read and change.",
    "misconception": "An LLM does not automatically know your private files or guarantee a true answer. Give it useful information and check claims that matter.",
    "code": "Input: 'Write a friendly birthday message.'\nOutput: a draft message you can review",
    "labels": [
      "Give it information",
      "Compare next pieces",
      "Build the reply"
    ],
    "source": "https://huggingface.co/learn/llm-course/chapter1/1",
    "questions": [
      {
        "prompt": "How does an LLM build a reply?",
        "options": [
          "Select successive pieces of text",
          "Automatically open every private PDF",
          "Record the website’s history"
        ],
        "answer": 0,
        "explanation": "An LLM repeatedly calculates and selects the next text piece based on the supplied information."
      },
      {
        "prompt": "An answer sounds confident and natural. Does that prove it is correct?",
        "options": [
          "Yes, confident wording proves it",
          "Yes, if the avatar moves",
          "No, it still needs to be checked"
        ],
        "answer": 2,
        "explanation": "A model can produce fluent text containing mistakes, so important claims need supporting evidence."
      }
    ],
    "exam": {
      "prompt": "An AI reply sounds confident. What is a good way to check a factual claim?",
      "options": [
        "Trust it because it sounds confident",
        "Check a reliable source for evidence",
        "Make the avatar move faster"
      ],
      "answer": 1,
      "explanation": "A confident reply is not proof. Comparing a factual claim with a reliable source helps you check it."
    },
    "analogy": "Think of the text suggestions on your phone, expanded into a system that can draft a whole message or explanation.",
    "whyItMatters": "It can help draft messages, summarize text, and explain information.",
    "takeaway": "An LLM generates text; a confident answer still needs supporting evidence.",
    "terms": [
      {
        "term": "LLM",
        "meaning": "Large Language Model: an AI model trained to work with language."
      },
      {
        "term": "Token",
        "meaning": "A piece of text a model processes, such as a word or part of a word."
      },
      {
        "term": "Prompt",
        "meaning": "The instructions, question, and other information supplied to the model."
      },
      {
        "term": "Probability",
        "meaning": "A measure of how likely an option is according to the model."
      }
    ],
    "visualGuide": [
      "The left page is the question and information given to the model.",
      "The middle bars show possible next pieces of text. Their heights represent the model’s estimates of likelihood.",
      "The right screen shows a reply built one piece at a time."
    ]
  },
  {
    "id": "tokens",
    "title": "Tokens",
    "chapter": 2,
    "kind": "tokens",
    "tagline": "Understand the pieces a model reads.",
    "definition": "AI text models work with smaller pieces of text called tokens. One token may be a whole word, part of a word, or punctuation. This is why counting tokens is different from simply counting words.",
    "steps": [
      "The sentence above the tiles represents ordinary text you type. You can read its words normally.",
      "The separated tiles show one possible split into smaller pieces. Here, chocolate is shown as choco and late.",
      "The numbers below the tiles are labels for those pieces. The model works with these labels, then its reply becomes readable text again."
    ],
    "example": "The word “chocolate” could take more than one token. The exact split depends on the model’s text-splitting tool.",
    "misconception": "These splits and numbers are examples, not the output of a real tokenizer. Different models can split the same sentence differently.",
    "code": "Illustrative only:\n'chocolate cake' → ['choco', 'late', ' cake']\n→ token IDs → model",
    "labels": [
      "Start with text",
      "Split into pieces",
      "Give pieces numbers"
    ],
    "source": "https://huggingface.co/learn/llm-course/chapter2/4",
    "questions": [
      {
        "prompt": "Is one token always one whole word?",
        "options": [
          "Yes",
          "No",
          "Only in Python"
        ],
        "answer": 1,
        "explanation": "A token can be a word, part of a word, punctuation, or another unit defined by the tokenizer."
      },
      {
        "prompt": "How can you find the actual token count for a model?",
        "options": [
          "Count the spaces",
          "Use that model’s tokenizer",
          "Count the recipe book pages"
        ],
        "answer": 1,
        "explanation": "The model’s tokenizer defines how the text is split and gives the actual token count."
      }
    ],
    "exam": {
      "prompt": "A recipe includes a long ingredient name. How do you find its actual token count?",
      "options": [
        "Treat every character as exactly one token",
        "Count only the sentences",
        "Use the selected model’s tokenizer"
      ],
      "answer": 2,
      "explanation": "Long or unusual words can be split into several pieces. The selected model’s tokenizer gives the actual count."
    },
    "analogy": "Think of tokens as tiles used to build a sentence: some tiles hold a whole word and others hold only part of one.",
    "whyItMatters": "Token counts help measure how much text a model can work with.",
    "takeaway": "Tokens are text pieces, and one token is not always one word.",
    "terms": [
      {
        "term": "Token",
        "meaning": "One unit of text processed by a model."
      },
      {
        "term": "Tokenizer",
        "meaning": "The tool that splits text into tokens and converts them into numbered labels."
      },
      {
        "term": "Token ID",
        "meaning": "The numbered label assigned to a particular token."
      }
    ],
    "visualGuide": [
      "Read the sentence above the tiles: “Bake the chocolate cake.”",
      "The tiles separate into example pieces. Chocolate is shown as two pieces.",
      "A number appears under each tile. It is a label the model uses for that piece."
    ]
  },
  {
    "id": "context",
    "title": "Context windows",
    "chapter": 2,
    "kind": "context",
    "tagline": "Fit the useful information into limited space.",
    "definition": "A context window is the limited amount of text a model can work with for one request. Your question, instructions, earlier messages, and useful source text share that space. The reply also needs room.",
    "steps": [
      "The purple blocks represent the instructions and question. The transparent container represents the model’s limited available space.",
      "The green blocks are useful recipe sections. Choose the information needed for this question instead of unrelated pages.",
      "The amber section represents room reserved for the answer. If everything will not fit, choose fewer passages or shorten the input."
    ],
    "example": "To ask about a cake, provide its recipe rather than a whole cookbook. This leaves more room for your question and the reply.",
    "misconception": "A larger context window does not guarantee a better answer. A saved chat history is not automatically all available to the model in every request.",
    "code": "Budget = instructions + history + passages + output\nKeep the total within the model’s supported limit.",
    "labels": [
      "Keep the instructions",
      "Add useful pages",
      "Leave answer space"
    ],
    "source": "https://huggingface.co/docs/transformers/llm_tutorial",
    "questions": [
      {
        "prompt": "What is a context window?",
        "options": [
          "The model’s permanent memory",
          "A limited space for a request’s information",
          "A pop-up on the website"
        ],
        "answer": 1,
        "explanation": "The context window limits the token information the model can use for a particular request."
      },
      {
        "prompt": "Why leave room for the answer?",
        "options": [
          "The generated text also needs capacity",
          "Git needs another branch",
          "The avatar needs more colours"
        ],
        "answer": 0,
        "explanation": "Instructions, source passages, and generated output must fit the limits supported by the model and software."
      }
    ],
    "exam": {
      "prompt": "A whole cookbook leaves too little space for your question and reply. What helps?",
      "options": [
        "Add more unrelated pages",
        "Include fewer useful passages and leave answer space",
        "Change the website’s colours"
      ],
      "answer": 1,
      "explanation": "Choosing the relevant recipe uses the limited space better than sending an entire cookbook."
    },
    "analogy": "Think of the context window as a desk with limited space: keep the pages needed for this question within reach.",
    "whyItMatters": "It explains why a short, relevant set of information can be more useful than sending everything.",
    "takeaway": "A context window holds information for the current request; it is limited and is not permanent memory.",
    "terms": [
      {
        "term": "Context",
        "meaning": "The information supplied for the model’s current request."
      },
      {
        "term": "Context window",
        "meaning": "The model’s limit on how much token information it can use for a request."
      },
      {
        "term": "Token budget",
        "meaning": "The amount of the available space assigned to instructions, evidence, and an answer."
      }
    ],
    "visualGuide": [
      "The purple blocks are instructions and the question. The container has a fixed amount of space.",
      "The green blocks are useful recipe book passages added to that space.",
      "The amber section is kept for the answer. Too many passages can crowd it out."
    ]
  },
  {
    "id": "inference",
    "title": "Inference",
    "chapter": 2,
    "kind": "network",
    "tagline": "Use a model that is already trained.",
    "definition": "Inference means using a model that has already been trained. Give it new information, and it produces a result using its existing learned settings. Answering a new question is inference; it does not normally retrain the model.",
    "steps": [
      "The panel on the left represents the new question and any useful passages. The model has already been trained before this request.",
      "The connected dots in the middle represent the model’s calculations. It uses its existing learned numbers, called weights.",
      "The blocks on the right represent pieces of the generated answer. They appear one after another as the model runs."
    ],
    "example": "A trained photo model sees a new apple picture and labels it “apple”. Using its learned skill for this new picture is inference.",
    "misconception": "A normal question does not automatically change the model permanently. Using information for one answer is different from training on it.",
    "code": "answer = model.generate(prompt)\n# Uses trained weights; does not train on this prompt.",
    "labels": [
      "Provide a question",
      "Use the trained model",
      "Generate an answer"
    ],
    "source": "https://pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html",
    "questions": [
      {
        "prompt": "What happens during ordinary inference?",
        "options": [
          "The model is retrained on every message",
          "The existing trained model produces a result",
          "A new online repository is created"
        ],
        "answer": 1,
        "explanation": "Inference uses the model’s already-learned settings to produce an output from new input."
      },
      {
        "prompt": "You include a recipe book passage with a question. What is that normally doing?",
        "options": [
          "Automatically retraining the model",
          "Giving the model information for this request",
          "Installing a new package"
        ],
        "answer": 1,
        "explanation": "The supplied passage can guide this reply without changing the model’s learned settings."
      }
    ],
    "exam": {
      "prompt": "Ollama uses an already-trained model to generate an answer to a new question. What is this called?",
      "options": [
        "Inference",
        "Fine-tuning",
        "Git merging"
      ],
      "answer": 0,
      "explanation": "Inference is using an already-trained model to produce a result from new information."
    },
    "analogy": "Think of inference as using a skill after practice: training prepared the model, and inference puts it to use.",
    "whyItMatters": "It is the step where a trained model does the job you ask it to do.",
    "takeaway": "Inference uses the model’s existing learned settings to produce a new result.",
    "terms": [
      {
        "term": "Training",
        "meaning": "Adjusting a model using examples."
      },
      {
        "term": "Inference",
        "meaning": "Using a trained model on new input to produce an output."
      },
      {
        "term": "Weights",
        "meaning": "Learned numbers inside the model that affect its results."
      },
      {
        "term": "Prompt",
        "meaning": "The question, instructions, and other information supplied to the model."
      }
    ],
    "visualGuide": [
      "The left panel supplies a new question and useful information to an already-trained model.",
      "The middle network represents calculations using the model’s existing learned settings.",
      "The blocks on the right appear one after another, representing pieces of the answer."
    ]
  },
  {
    "id": "rag",
    "title": "RAG",
    "chapter": 3,
    "kind": "rag",
    "tagline": "Find the right pages before answering.",
    "definition": "RAG means finding useful information before asking a model to write an answer. Search finds a relevant page, then the model receives that page with your question. Its answer can point back to the page it used.",
    "steps": [
      "The recipe book pages on the left represent the document collection. Search selects a passage relevant to the question.",
      "The moving passage enters the middle container beside the question. Both are now part of the information supplied to the model.",
      "The avatar and source card on the right represent the reply with a citation. The citation lets you open the original page and check the explanation."
    ],
    "example": "You ask “How long should this cake bake?” Search finds the recipe page, and the model explains its baking time with a link to that page.",
    "misconception": "RAG does not retrain the model or guarantee a correct answer. Search may find an outdated page or the wrong recipe.",
    "code": "passages = retrieve(question)\nprompt = question + format_sources(passages)\nanswer = local_model(prompt)",
    "labels": [
      "Find the passage",
      "Supply the evidence",
      "Answer with a source"
    ],
    "source": "https://huggingface.co/docs/transformers/model_doc/rag",
    "questions": [
      {
        "prompt": "How does RAG supply useful information?",
        "options": [
          "Retrain the model for every question",
          "Find passages and include them with the question",
          "Change the avatar’s shape"
        ],
        "answer": 1,
        "explanation": "RAG retrieves relevant source passages and provides them to the model for the current answer."
      },
      {
        "prompt": "Why include the recipe book title and page with a passage?",
        "options": [
          "So the reader can check the source",
          "So the avatar moves faster",
          "So version history is unnecessary"
        ],
        "answer": 0,
        "explanation": "Source details let the user open the original passage and check the explanation against it."
      }
    ],
    "exam": {
      "prompt": "Your recipe collection changes often. How can a model use its current pages without retraining every time?",
      "options": [
        "RAG with updated searchable documents",
        "A larger avatar",
        "Training again for every question"
      ],
      "answer": 0,
      "explanation": "RAG searches the updated collection and supplies useful pages for the answer without changing the model’s learned settings."
    },
    "analogy": "Think of opening the right cookbook page before answering a question about a recipe.",
    "whyItMatters": "It lets a model use information from your chosen sources without training it again.",
    "takeaway": "RAG finds useful information first, then supplies it to the model.",
    "terms": [
      {
        "term": "RAG",
        "meaning": "Retrieval-Augmented Generation: search for useful information, then use it when generating a reply."
      },
      {
        "term": "Retrieval",
        "meaning": "Finding and bringing back relevant information."
      },
      {
        "term": "Citation",
        "meaning": "A source reference, such as the recipe book title and page number."
      },
      {
        "term": "Chunk",
        "meaning": "A short passage taken from a longer document."
      }
    ],
    "visualGuide": [
      "The left stack contains recipe books. One useful passage is selected for the question.",
      "The selected page moves into the middle container with the question.",
      "The avatar gives an answer on the right, with a source card so you can check the recipe book."
    ]
  },
  {
    "id": "embeddings",
    "title": "Embeddings",
    "chapter": 3,
    "kind": "vectors",
    "tagline": "Compare meanings using lists of numbers.",
    "definition": "An embedding represents something, such as a sentence, as a list of numbers. Software compares these lists to find similar meanings. This can connect “quick dinner” with “easy evening meal” even though the words differ.",
    "steps": [
      "The page on the left represents a recipe book passage. An embedding model converts its text into a list of numbers.",
      "The dots in the middle represent passages arranged by their number lists. Related passages may appear nearby in this simplified view.",
      "The amber object is the question’s number list. The question and source text use the same embedding model, so their lists can be compared."
    ],
    "example": "You search for “quick dinner”. Embeddings can help find a recipe described as an “easy evening meal”.",
    "misconception": "The dots are a simplified picture. Real embeddings are lists of numbers, and a similar meaning does not prove a result is correct.",
    "code": "vector = embed('quick dinner')\n# Example shape: [0.12, -0.34, 0.08, …]",
    "labels": [
      "Read a passage",
      "Represent its meaning",
      "Compare the question"
    ],
    "source": "https://www.sbert.net/docs/sentence_transformer/usage/semantic_textual_similarity.html",
    "questions": [
      {
        "prompt": "What is an embedding?",
        "options": [
          "A list of numbers representing content",
          "A readable copy of the full recipe book",
          "A website address"
        ],
        "answer": 0,
        "explanation": "An embedding represents content numerically so a computer can compare it with other content."
      },
      {
        "prompt": "For a simple, consistent setup, create the question and passage number lists using…",
        "options": [
          "Unrelated models chosen at random",
          "The same embedding model",
          "A different list length every time"
        ],
        "answer": 1,
        "explanation": "Using the same embedding model gives the question and passages number lists that can be meaningfully compared."
      }
    ],
    "exam": {
      "prompt": "You ask for “quick dinner”, but a recipe says “easy evening meal”. What can help connect these meanings?",
      "options": [
        "Exact-word matching alone",
        "Embeddings",
        "Project history"
      ],
      "answer": 1,
      "explanation": "Embeddings can make related meanings comparable even when the question and passage use different words."
    },
    "analogy": "Think of embeddings as placing books near related subjects on a shelf, even when their titles use different words.",
    "whyItMatters": "They help search find related ideas, even when the wording is different.",
    "takeaway": "Embeddings represent content with numbers that help compare similarity of meaning.",
    "terms": [
      {
        "term": "Embedding",
        "meaning": "A list of numbers representing content in a form a computer can compare."
      },
      {
        "term": "Vector",
        "meaning": "An ordered list of numbers."
      },
      {
        "term": "Similarity",
        "meaning": "A measure of how closely two representations match."
      },
      {
        "term": "Projection",
        "meaning": "A simplified picture of information that has more dimensions than we can show."
      }
    ],
    "visualGuide": [
      "The left page is a recipe book passage being converted into a list of numbers.",
      "The middle dots represent passage meanings. Nearby dots illustrate more similar meanings.",
      "The amber object represents the question. Its numbers are compared with the passage numbers."
    ]
  },
  {
    "id": "vector-db",
    "title": "Vector databases",
    "chapter": 3,
    "kind": "search",
    "tagline": "Store and find meaning-based matches.",
    "definition": "A vector database stores embeddings: lists of numbers representing items such as recipes or photos. It finds lists similar to the one made from your question. It can also keep source details and apply filters to narrow results.",
    "steps": [
      "The cylinder on the left represents saved information and its number lists. Each item can also keep details such as a recipe category.",
      "The amber marker represents your question. Highlighted connections point to items with similar number lists.",
      "The page on the right is a matching result. A filter can narrow the choices, such as returning only vegetarian recipes."
    ],
    "example": "You search for “quick dinner” and choose a vegetarian filter. The database looks for related recipes within that category.",
    "misconception": "A vector database finds information; it does not write the final answer. A similar result may still need a filter to suit your needs.",
    "code": "matches = index.search(question_vector,\n    filter={'category': 'vegetarian'}, top_k=3)",
    "labels": [
      "Store the passages",
      "Find nearby meanings",
      "Return useful matches"
    ],
    "source": "https://qdrant.tech/documentation/concepts/search/",
    "questions": [
      {
        "prompt": "What does a vector database mainly do?",
        "options": [
          "Write the final answer",
          "Store number lists and find similar ones",
          "Animate the avatar"
        ],
        "answer": 1,
        "explanation": "It stores vectors and associated information, then returns records with similar vectors."
      },
      {
        "prompt": "Why use a vegetarian filter when searching for dinner recipes?",
        "options": [
          "To limit results to the recipe category you want",
          "To train the website layout",
          "To make tokens bigger"
        ],
        "answer": 0,
        "explanation": "A filter narrows the collection first, so similar results also belong to the category you need."
      }
    ],
    "exam": {
      "prompt": "Search finds dinner recipes that contain meat. What can narrow it to vegetarian recipes?",
      "options": [
        "A faster animation",
        "More installed packages",
        "A filter for the vegetarian category"
      ],
      "answer": 2,
      "explanation": "A category filter limits the records considered so the returned recipes fit your chosen category."
    },
    "analogy": "Think of a vector database as a filing cabinet that can find related subjects, not just exact labels.",
    "whyItMatters": "It helps find related items in a large collection.",
    "takeaway": "A vector database stores number lists and finds similar items.",
    "terms": [
      {
        "term": "Vector",
        "meaning": "An ordered list of numbers, often used to represent a passage’s meaning."
      },
      {
        "term": "Database",
        "meaning": "An organized collection of information that a program can store and search."
      },
      {
        "term": "Filter",
        "meaning": "A rule that narrows results, such as only showing vegetarian recipes."
      },
      {
        "term": "Index",
        "meaning": "A structure that helps a program find stored items more quickly."
      }
    ],
    "visualGuide": [
      "The cylinder on the left represents saved passages, number lists, and source details.",
      "The amber marker is your question. Lines highlight stored passages with similar meaning.",
      "The right page is a matching result, returned with details that identify its source."
    ]
  },
  {
    "id": "mcp",
    "title": "MCP",
    "chapter": 3,
    "kind": "mcp",
    "tagline": "Give different AI apps a common tool connection.",
    "definition": "MCP means Model Context Protocol. It is a shared way for compatible AI apps to connect to tools and information. For example, an app could connect to a recipe search or a calendar tool. The app still controls what access is allowed.",
    "steps": [
      "The assistant on the left needs a tool. It can find out what a connected recipe-search tool offers.",
      "The plug in the middle represents the shared MCP message rules. The app uses those rules to ask the tool for a search.",
      "The panels on the right represent available tools. The chosen tool performs the search and returns the result to the assistant."
    ],
    "example": "Two compatible assistant apps could use the same recipe-search tool through MCP, instead of needing two separate custom connections.",
    "misconception": "MCP is not an AI model and does not grant unlimited permission. The app still needs to control which tools and information it allows.",
    "code": "Tool: search_recipes\nArguments: { query: 'quick dinner' }\nResult: matching recipes and source links",
    "labels": [
      "Ask for a tool",
      "Use a common connection",
      "Get the tool result"
    ],
    "source": "https://modelcontextprotocol.io/docs/learn/architecture",
    "questions": [
      {
        "prompt": "What does MCP provide a common way to connect?",
        "options": [
          "Model training examples",
          "AI apps with tools and information",
          "3D shapes with lights"
        ],
        "answer": 1,
        "explanation": "MCP supplies shared message rules for compatible AI applications and tool-providing programs."
      },
      {
        "prompt": "Who still needs to decide which tools and data are allowed?",
        "options": [
          "The app offering the assistant",
          "The dots in the animation",
          "No one"
        ],
        "answer": 0,
        "explanation": "A standard connection does not grant unlimited access; the assistant app still controls its permissions."
      }
    ],
    "exam": {
      "prompt": "Several compatible AI apps should use one recipe-search tool through a shared connection. Which standard can help?",
      "options": [
        "TypeScript alone",
        "MCP",
        "Website animation code"
      ],
      "answer": 1,
      "explanation": "MCP provides shared connection rules so compatible applications can use offered tools and information."
    },
    "analogy": "Think of MCP as a common plug shape: compatible apps and tools can connect without a different custom connector for each pair.",
    "whyItMatters": "It helps compatible AI apps connect to tools in a common way.",
    "takeaway": "MCP standardizes tool connections; the app still controls access.",
    "terms": [
      {
        "term": "MCP",
        "meaning": "Model Context Protocol: a standard for connecting AI apps to tools and information."
      },
      {
        "term": "Protocol",
        "meaning": "Agreed rules for exchanging messages."
      },
      {
        "term": "Tool",
        "meaning": "An operation an app can call, such as searching a recipe book."
      },
      {
        "term": "Server",
        "meaning": "A program that offers information or tools to other programs."
      }
    ],
    "visualGuide": [
      "The assistant on the left needs help from a tool, such as recipe book search.",
      "The middle plug represents the standard connection used to send that tool request.",
      "The panels on the right represent tools that do the job and return their results."
    ]
  },
  {
    "id": "agents",
    "title": "Agents",
    "chapter": 3,
    "kind": "agent",
    "tagline": "Let an assistant choose its next step.",
    "definition": "An AI agent uses a model to choose steps toward a goal. It can use an allowed tool, read the result, then choose whether to continue or finish. The app sets its tools, permissions, and limits.",
    "steps": [
      "The assistant chooses an allowed action. For a dinner plan, it might start by searching for an easy recipe.",
      "The returned page is the result of that action. The assistant checks whether it has enough information to continue.",
      "The assistant finishes, tries another allowed step, or stops at its limit. It must stay within the app’s permissions."
    ],
    "example": "You ask for an easy dinner and a shopping list. An agent can find a recipe, check the ingredients, and draft the list.",
    "misconception": "An agent can choose the wrong action or repeat itself. The app should give it limited tools and a clear rule for when to stop.",
    "code": "for step in range(max_steps):\n    action = choose_allowed_action(context)\n    if action.is_final: break\n    context += run_tool(action)",
    "labels": [
      "Choose a useful action",
      "Read the result",
      "Answer or try again"
    ],
    "source": "https://huggingface.co/docs/smolagents/conceptual_guides/intro_agents",
    "questions": [
      {
        "prompt": "What makes this an agent workflow?",
        "options": [
          "It only has more space for text",
          "It chooses actions and uses their results toward a goal",
          "It has a moving character"
        ],
        "answer": 1,
        "explanation": "An agent can choose a tool, inspect its result, and use that information to decide what to do next."
      },
      {
        "prompt": "What helps keep an agent’s actions within limits?",
        "options": [
          "Unlimited repeated searches",
          "Every available permission",
          "A step limit and a small set of allowed tools"
        ],
        "answer": 2,
        "explanation": "A step limit and narrow tools define what the agent can do and when it needs to stop."
      }
    ],
    "exam": {
      "prompt": "An assistant keeps searching without ever answering. What design change helps?",
      "options": [
        "Remove its stopping rules",
        "Add a step limit and a clear way to finish",
        "Make its avatar larger"
      ],
      "answer": 1,
      "explanation": "An agent needs a limit and a rule for answering or reporting that it lacks enough evidence."
    },
    "analogy": "Think of a helper following a small plan: do a useful step, check what happened, then decide what to do next.",
    "whyItMatters": "It can help with a task that needs several steps rather than one reply.",
    "takeaway": "An agent chooses actions and uses their results, within limits set by the app.",
    "terms": [
      {
        "term": "Agent",
        "meaning": "A system that uses a model to choose actions toward a goal."
      },
      {
        "term": "Tool",
        "meaning": "An allowed action, such as searching recipes or reading a calendar."
      },
      {
        "term": "Observation",
        "meaning": "The result returned after an action is performed."
      },
      {
        "term": "Step limit",
        "meaning": "A maximum number of actions before the agent must finish or stop."
      }
    ],
    "visualGuide": [
      "The assistant chooses an allowed action, such as Search recipes.",
      "It checks the returned result to see what information it has found.",
      "It finishes, tries another allowed step, or stops when it reaches its limit."
    ]
  },
  {
    "id": "finetuning",
    "title": "Fine-tuning",
    "chapter": 3,
    "kind": "training",
    "tagline": "Adjust a trained model with new examples.",
    "definition": "Fine-tuning means giving an already-trained model extra training on selected examples. This changes its learned settings to adapt its behaviour. Separate new examples are then used to check whether the extra training helped.",
    "steps": [
      "The pages on the left represent reviewed examples of the desired response. Good examples matter more than simply adding many pages.",
      "The changing bars in the middle represent learned numbers being updated during training. This changes the model’s behaviour across future requests.",
      "The page on the right represents a new test case, not a training example. It helps check whether the model improved beyond its practice examples."
    ],
    "example": "A developer trains a model on reviewed examples of short, friendly customer replies, then tests it on messages it has not practised.",
    "misconception": "Giving a model a cookbook page for one answer is not fine-tuning. Fine-tuning changes the model through additional training.",
    "code": "base model + curated examples\n→ training → adapted weights\n→ held-out evaluation",
    "labels": [
      "Prepare examples",
      "Adjust the model",
      "Test a new case"
    ],
    "source": "https://huggingface.co/docs/peft/index",
    "questions": [
      {
        "prompt": "What does fine-tuning change?",
        "options": [
          "Learned settings inside the model",
          "Only the website address",
          "Only the information in one question"
        ],
        "answer": 0,
        "explanation": "Fine-tuning uses additional training to adjust the model’s learned weights or other trainable settings."
      },
      {
        "prompt": "Why test with examples kept out of training?",
        "options": [
          "To practise the same answers again",
          "To check how the model handles new cases",
          "To install website packages"
        ],
        "answer": 1,
        "explanation": "Separate test examples help reveal whether the training improved performance beyond familiar examples."
      }
    ],
    "exam": {
      "prompt": "You want a model to follow a consistent answer style across requests. What can adapt its learned behaviour?",
      "options": [
        "Only updating a search index",
        "Fine-tuning on reviewed examples",
        "Changing the code repository’s privacy"
      ],
      "answer": 1,
      "explanation": "Fine-tuning can adjust the model’s behaviour through training on reviewed examples of the desired responses."
    },
    "analogy": "Think of fine-tuning as extra practice for a specific job after the basic training is complete.",
    "whyItMatters": "It can help adapt a model to a particular response style or task.",
    "takeaway": "Fine-tuning changes the model through training, rather than adding information to one question.",
    "terms": [
      {
        "term": "Fine-tuning",
        "meaning": "More training of an existing model on selected examples."
      },
      {
        "term": "Weights",
        "meaning": "Learned numbers inside the model that affect its results."
      },
      {
        "term": "Held-out example",
        "meaning": "A test example kept out of training so you can check a new situation."
      },
      {
        "term": "Overfitting",
        "meaning": "Doing well on the practice examples but poorly on new examples."
      }
    ],
    "visualGuide": [
      "The left pages contain reviewed examples used for additional training.",
      "The changing middle bars represent learned settings being adjusted inside the model.",
      "The right page is a separate test case that was not used during training."
    ]
  },
  {
    "id": "git",
    "title": "Git",
    "chapter": 4,
    "kind": "git",
    "tagline": "Save a useful history of your project.",
    "definition": "Git records versions of project files, like named save points. A recorded version is called a commit. A branch gives an experiment a separate line of work, so changes can be compared before they are combined.",
    "steps": [
      "The page on the left represents edited files. The developer chooses which changes to include in the next recorded version.",
      "The dots on the main line represent commits: recorded versions with a description of what changed.",
      "The purple line represents an experiment branch. It can rejoin the main line when the changes are ready, although conflicting edits may need to be resolved."
    ],
    "example": "Save a working website, then try a new button colour on a branch. Compare the result before adding it to the main version.",
    "misconception": "A Git commit is a local recorded version. It does not automatically upload your files or publish your website.",
    "code": "git add .\ngit commit -m 'Add source citations'\ngit switch -c avatar-animation",
    "labels": [
      "Choose your changes",
      "Record a version",
      "Experiment and combine"
    ],
    "source": "https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control",
    "questions": [
      {
        "prompt": "What does a Git commit record?",
        "options": [
          "A version of project files and its history",
          "A piece of model text",
          "A public website address"
        ],
        "answer": 0,
        "explanation": "A commit records a snapshot of chosen project files along with a message and history."
      },
      {
        "prompt": "Does making a local commit automatically publish the website?",
        "options": [
          "Yes",
          "No",
          "Only when Python is used"
        ],
        "answer": 1,
        "explanation": "A local commit records changes. Uploading and publishing need a separate command or configured workflow."
      }
    ],
    "exam": {
      "prompt": "You want to try a new avatar animation while preserving the main version. Which Git feature helps?",
      "options": [
        "Tokenization",
        "A branch",
        "A context window"
      ],
      "answer": 1,
      "explanation": "A branch provides a separate line of work that you can compare and later combine with the main version."
    },
    "analogy": "Think of Git as named save points and a separate practice copy for experiments.",
    "whyItMatters": "It helps developers try changes and keep a useful history of their work.",
    "takeaway": "Git records project history and lets you experiment on separate branches.",
    "terms": [
      {
        "term": "Commit",
        "meaning": "A recorded snapshot of project files, with a message and history."
      },
      {
        "term": "Branch",
        "meaning": "A separate line of work in the project’s history."
      },
      {
        "term": "Merge",
        "meaning": "Combining changes from different lines of work."
      },
      {
        "term": "Stage",
        "meaning": "Choose which file changes to include in the next commit."
      }
    ],
    "visualGuide": [
      "The left page represents file changes chosen for the next save point.",
      "Each dot on the main line is a recorded version of the project, called a commit.",
      "The purple line is an experiment branch. It rejoins the main history when changes are combined."
    ]
  },
  {
    "id": "github",
    "title": "GitHub",
    "chapter": 4,
    "kind": "github",
    "tagline": "Keep and review project code online.",
    "definition": "GitHub stores Git projects online and helps people work on them together. Developers can upload saved versions and review proposed changes. A connected hosting service can then publish the accepted website code.",
    "steps": [
      "The page on the left represents recorded versions on a computer. A push sends those commits to GitHub.",
      "The transparent box in the middle represents the online repository. It stores the project’s files and history.",
      "The panel on the right represents a pull request: a proposal for review. Accepted changes can be combined and sent to a connected website hosting service."
    ],
    "example": "This course’s code is kept in a private GitHub project. Vercel can read it with permission and publish the course website.",
    "misconception": "A private code repository can produce a public website. Who can read the source code and who can open the finished site are separate settings.",
    "code": "git remote add origin <repository-url>\ngit push -u origin main",
    "labels": [
      "Upload saved versions",
      "Store the project",
      "Review the changes"
    ],
    "source": "https://docs.github.com/en/get-started/start-your-journey/about-github-and-git",
    "questions": [
      {
        "prompt": "What is GitHub?",
        "options": [
          "An online service for project repositories and review",
          "A JavaScript runtime",
          "A model for comparing text meaning"
        ],
        "answer": 0,
        "explanation": "GitHub stores Git repositories online and adds tools for sharing work and reviewing changes."
      },
      {
        "prompt": "Can a private GitHub project provide source files for a public Vercel website?",
        "options": [
          "No",
          "Yes",
          "Only if a paid AI model is used"
        ],
        "answer": 1,
        "explanation": "Source-code access and published website access are separate settings, so this is possible."
      }
    ],
    "exam": {
      "prompt": "You want the code to stay private but the finished course to be public. Is that possible?",
      "options": [
        "No, both settings must match",
        "Only if Git is removed",
        "Yes, use private source and public hosting"
      ],
      "answer": 2,
      "explanation": "An authorized hosting service can build private source code and publish the resulting website publicly."
    },
    "analogy": "Think of GitHub as a shared project room where code is stored and proposed changes can be checked.",
    "whyItMatters": "It gives a project an online home where changes can be shared and reviewed.",
    "takeaway": "GitHub hosts the project and supports review; Git records the versions.",
    "terms": [
      {
        "term": "Repository",
        "meaning": "The project’s files and their recorded history."
      },
      {
        "term": "Push",
        "meaning": "Sending local commits to an online repository."
      },
      {
        "term": "Pull request",
        "meaning": "A proposal to review and combine changes."
      },
      {
        "term": "Merge",
        "meaning": "Combining the accepted changes into another line of work."
      }
    ],
    "visualGuide": [
      "The left page is the project history saved on a computer. It is uploaded to GitHub.",
      "The middle box represents the online repository holding the files and history.",
      "The right panel represents a proposed change being reviewed before it is accepted."
    ]
  },
  {
    "id": "npm",
    "title": "npm",
    "chapter": 4,
    "kind": "packages",
    "tagline": "Add reusable tools to a JavaScript project.",
    "definition": "npm installs reusable JavaScript code and tools called packages. A project file lists which packages it needs. npm can also run a project’s commands, such as preparing its finished website files.",
    "steps": [
      "The page on the left represents package.json, the project’s list of tools and commands. It can list Three.js as a required package.",
      "The rotating boxes represent installed packages. The lock represents a lockfile that records their chosen versions.",
      "The screen on the right represents the prepared website. The project’s build command creates the files that hosting will serve."
    ],
    "example": "This course uses npm to install Three.js. Its build command prepares the files that Vercel publishes.",
    "misconception": "npm and Node.js are different tools. npm does not publish a site to Vercel unless the project has explicitly set up a command that does that.",
    "code": "npm install three\nnpm run build\n# package.json defines what the build script does.",
    "labels": [
      "List the tools",
      "Install the packages",
      "Prepare the website"
    ],
    "source": "https://docs.npmjs.com/about-npm",
    "questions": [
      {
        "prompt": "What can package.json list?",
        "options": [
          "The project’s packages and commands",
          "Only model weights",
          "Only the 3D camera position"
        ],
        "answer": 0,
        "explanation": "The package.json file describes required packages and named commands such as the build command."
      },
      {
        "prompt": "What is a lockfile useful for?",
        "options": [
          "Remembering your exam score",
          "Recording exact package versions",
          "Increasing the model’s context space"
        ],
        "answer": 1,
        "explanation": "A lockfile records chosen package versions so later installations can use the same resolved versions."
      }
    ],
    "exam": {
      "prompt": "You see npm run build in the publishing settings. Where is that job defined?",
      "options": [
        "In the model’s tokenizer",
        "In repository privacy settings",
        "In package.json’s build command"
      ],
      "answer": 2,
      "explanation": "npm runs the command the project defines under the build name in its package.json file."
    },
    "analogy": "Think of npm as a tool supplier and checklist: get the tools the project needs, then run the agreed preparation job.",
    "whyItMatters": "It helps developers get the reusable tools their project needs.",
    "takeaway": "npm installs packages and runs the commands defined by the project.",
    "terms": [
      {
        "term": "Package",
        "meaning": "A bundle of reusable code or development tools."
      },
      {
        "term": "package.json",
        "meaning": "A project file listing packages and named commands."
      },
      {
        "term": "Lockfile",
        "meaning": "A record of the exact package versions chosen for installation."
      },
      {
        "term": "Build",
        "meaning": "Preparing source files into the files used by the finished website."
      }
    ],
    "visualGuide": [
      "The left page lists the packages and commands the project needs.",
      "The middle boxes are packages. The lock stands for a record of their exact versions.",
      "The right screen represents the finished files prepared by the project’s build command."
    ]
  },
  {
    "id": "vercel",
    "title": "Vercel",
    "chapter": 4,
    "kind": "github",
    "tagline": "Make the finished website available online.",
    "definition": "Vercel hosts websites at an online address. With permission, it can read a GitHub project, prepare the website files, and publish them. Visitors can then open the address on a phone, tablet, or computer.",
    "steps": [
      "The panel on the left represents the course’s GitHub source files. Vercel reads them when an allowed update is published.",
      "The object in the middle represents the build and publishing job. It prepares the files and makes that website version available online.",
      "The phone and computer on the right represent visitors opening the address. The public website needs to be checked after publishing."
    ],
    "example": "You open this course’s address on your phone. Vercel sends the website files, and your browser shows the lessons and quizzes.",
    "misconception": "Publishing this course does not also publish an Ollama model running on your PC. Website hosting and access to a local model are separate jobs.",
    "code": "Source in GitHub → npm run build → dist/\nVercel serves dist/ at a public HTTPS URL.",
    "labels": [
      "Get project files",
      "Prepare and publish",
      "Open on your device"
    ],
    "source": "https://vercel.com/docs/deployments",
    "questions": [
      {
        "prompt": "What is a deployment?",
        "options": [
          "A version of a website published to hosting",
          "A piece of model text",
          "A table of training numbers"
        ],
        "answer": 0,
        "explanation": "A deployment is a prepared version of the project published so visitors can open it."
      },
      {
        "prompt": "What should be checked after publishing?",
        "options": [
          "Only the change description",
          "The public address and its working controls",
          "Only the name of the source file"
        ],
        "answer": 1,
        "explanation": "Checking the real website confirms that publishing succeeded and its buttons and pages work."
      }
    ],
    "exam": {
      "prompt": "The course builds successfully on your computer. Is that enough to say the public website is live?",
      "options": [
        "Yes, a local build proves it",
        "No, check the published website first",
        "Only if the source project is public"
      ],
      "answer": 1,
      "explanation": "A local build does not prove publishing succeeded. Verify the finished public website at its address."
    },
    "analogy": "Think of Vercel as giving your finished website a home and an address where people can visit it.",
    "whyItMatters": "It makes a website available to visitors on different devices.",
    "takeaway": "Vercel publishes the website at an address people can open.",
    "terms": [
      {
        "term": "Hosting",
        "meaning": "Keeping website files available for visitors to load."
      },
      {
        "term": "Deployment",
        "meaning": "A prepared version of a website published to hosting."
      },
      {
        "term": "Build",
        "meaning": "Turning the project’s source into finished website files."
      },
      {
        "term": "URL",
        "meaning": "The web address used to open a page or website."
      }
    ],
    "visualGuide": [
      "The left panel is the website project stored in GitHub.",
      "The middle object represents preparing and publishing the finished website files.",
      "The phone and computer on the right open the published website address."
    ]
  }
];
