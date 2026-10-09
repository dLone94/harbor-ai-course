// Each lesson starts with plain language, a concrete analogy, and a guide to what the animation shows.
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
    "subtitle": "Search manuals and use tools",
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
    "definition": "JavaScript is a language for giving a computer instructions. On a website, it makes things respond when you tap, type, or choose an answer. In our ship assistant, it turns a tap on Ask into a search and a change on the screen.",
    "steps": [
      "You press Ask on the left screen. That click is an event: something the website can respond to.",
      "The middle object represents a function, a set of instructions. JavaScript runs it to read your question and start the search.",
      "The right screen changes to Searching manuals. JavaScript can change what you see without opening a new page."
    ],
    "example": "You type “Where is the pump inspection checklist?” and press Ask. JavaScript shows “Searching manuals…” while the answer is being prepared.",
    "misconception": "JavaScript and Java are different languages with similar names. JavaScript can also run outside a browser, using a tool such as Node.js.",
    "code": "askButton.addEventListener('click', () => {\n  status.textContent = 'Searching manuals…';\n});",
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
          "A manual page number"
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
    "whyItMatters": "It makes the assistant’s buttons, questions, and status messages work.",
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
    "definition": "Node.js lets a computer run JavaScript outside a web browser. That means JavaScript can read files or handle questions arriving from a website. While it waits for a file or a reply, it can keep other waiting work moving.",
    "steps": [
      "The left panel represents questions waiting to be handled. A Node.js program can receive them from the website.",
      "The moving blocks around the middle ring represent waiting tasks. When one task is waiting for a file, Node.js can handle other ready work.",
      "The file and network panels represent the work finishing. The program can then send the result back to the person who asked."
    ],
    "example": "A Node.js program on your PC could receive “Find the pump checklist”, ask a local search service for it, and send the result to the website.",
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
          "Automatically find every manual"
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
    "analogy": "Think of Node.js as a coordinator who takes new requests while someone else fetches a file.",
    "whyItMatters": "It can connect the assistant’s screen to files and other services running on a computer.",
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
    "definition": "Three.js is a ready-made set of JavaScript tools for drawing 3D objects. You give it shapes, surfaces, lights, and a camera viewpoint. It draws a picture, then draws another when something moves, creating the avatar animation you see.",
    "steps": [
      "The rotating shape on the left shows geometry: the shape of an object. Its surface appearance is called its material.",
      "The camera in the middle represents the viewpoint. Lights and a camera help turn 3D objects into a picture you can see.",
      "The avatar on the right is made from 3D shapes. Changing its pose and drawing the next picture makes it appear to move."
    ],
    "example": "When the assistant displays an answer, Three.js can turn the avatar’s head toward you. Separate software generates the words.",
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
          "The manual page",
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
        "Manual search",
        "Three.js animation code",
        "GitHub account settings"
      ],
      "answer": 1,
      "explanation": "The code that changes the avatar’s pose and draws its frames controls its movement."
    },
    "analogy": "Think of Three.js as a tiny film studio: build the character, place the camera, and take pictures fast enough to show movement.",
    "whyItMatters": "It lets the ship assistant show a 3D avatar that moves while an answer is displayed.",
    "takeaway": "Three.js draws and animates the avatar; it does not write the answer.",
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
    "definition": "React helps build website screens from smaller reusable pieces called components. A question box, an answer card, and an avatar panel can each be a component. When the answer changes, React updates the parts of the screen that need to show the new information.",
    "steps": [
      "The panels on the left represent separate screen pieces. One can be a question box, another an answer card, and another the avatar area.",
      "The middle object represents state: the information currently held by the screen. A new answer changes that information.",
      "The screen on the right shows the pieces together. React updates the answer card to display the new answer."
    ],
    "example": "Every ship-manual answer can use the same answer-card layout, with an explanation at the top and the manual page below.",
    "misconception": "React manages the screen. You still need other software to search manuals or run the AI model.",
    "code": "const [answer, setAnswer] = useState('');\nsetAnswer('See pump manual, section 4.');",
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
    "whyItMatters": "It helps keep the assistant’s question boxes, answers, and source links consistent.",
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
    "definition": "Next.js gives a React website tools and a clear structure for its pages. It connects addresses such as /chat and /manuals to the right page. It can also prepare pages before they reach the browser, helping developers build a complete website.",
    "steps": [
      "The address on the left asks for a particular page. For example, /manuals/pump could open the pump manual page.",
      "The stack in the middle represents the available pages. Next.js uses the address to choose the correct one.",
      "The screen on the right shows the chosen page. The browser then runs the code that makes its buttons and controls work."
    ],
    "example": "In a larger assistant website, /chat could open the conversation and /manuals could open the document library.",
    "misconception": "Next.js uses React; it does not replace JavaScript. A small course like this can also be built with simple website files without Next.js.",
    "code": "// app/manuals/page.jsx\nexport default function Manuals() {\n  return <h1>Ship manuals</h1>;\n}",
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
      "prompt": "Your React assistant needs separate /chat and /manuals pages. Which framework can organize them?",
      "options": [
        "npm",
        "TypeScript alone",
        "Next.js"
      ],
      "answer": 2,
      "explanation": "Next.js provides routing, so different website addresses can open the appropriate React pages."
    },
    "analogy": "Think of Next.js as the signs and floor plan of a building: each address leads to the right room.",
    "whyItMatters": "It can organize an assistant with separate chat, manual-library, and settings pages.",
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
      "The panel on the left holds a website address, like /manuals/pump.",
      "The page stack in the middle represents the choices. The address selects the right page.",
      "The screen on the right displays the selected page and its controls."
    ]
  },
  {
    "id": "typescript",
    "title": "TypeScript",
    "chapter": 0,
    "kind": "types",
    "tagline": "Catch wrong kinds of values early.",
    "definition": "TypeScript adds checks to JavaScript while you write it. You can say that a manual page must be a number, such as 12, rather than text, such as “twelve”. It spots many of these mistakes before the code is turned into JavaScript and run.",
    "steps": [
      "The different shapes on the left represent different kinds of values. Your code can say that a citation needs a numeric page number.",
      "The gate in the middle represents a check. A wrong kind of value is diverted, so the developer can fix the mistake.",
      "The panel on the right represents the resulting JavaScript code. It can run after the code has passed its checks."
    ],
    "example": "You want an answer to link to page 12. TypeScript can flag code that accidentally uses “twelve” where a page number is expected.",
    "misconception": "TypeScript does not automatically check every message arriving from another program. The running app still needs to check incoming data.",
    "code": "type Citation = { title: string; page: number };\nconst citation: Citation = { title: 'Pump', page: 12 };",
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
    "whyItMatters": "It can catch mistakes in the information used to build the assistant’s answer cards.",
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
    "definition": "Python is a language for writing computer instructions. It is often used to process documents and work with AI tools. In our ship assistant, a Python program could read manual text, split it into short passages, and prepare those passages for searching.",
    "steps": [
      "The page on the left represents text read from a manual. A Python program can work through that text.",
      "The little pages on the conveyor represent chunks: shorter passages. Splitting a manual makes it easier to retrieve just the useful section.",
      "The number grid on the right represents prepared search information. The app stores it with the original text and page details."
    ],
    "example": "Before the assistant is used, a Python script reads the pump manual and saves its inspection section as searchable passages.",
    "misconception": "Python is a language. FastAPI and PyTorch are tools that can be used from Python; Python by itself is not a chat model.",
    "code": "chunks = split_text(manual_text)\nfor chunk in chunks:\n    store(chunk, embed(chunk))",
    "labels": [
      "Read the manual",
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
          "A searchable manual"
        ],
        "answer": 0,
        "explanation": "Python is a language for giving a computer instructions, including document-processing jobs."
      },
      {
        "prompt": "Reading and preparing manuals before search is called…",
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
      "prompt": "You need a program to read manual text and divide it into short passages. Which option is a suitable language?",
      "options": [
        "GitHub",
        "MCP",
        "Python"
      ],
      "answer": 2,
      "explanation": "Python can be used to write the instructions that read text and split it into searchable passages."
    },
    "analogy": "Think of a Python program as a recipe: read the manual, divide it into useful portions, and put them where search can find them.",
    "whyItMatters": "It can prepare the manuals and coordinate the search and AI parts of the assistant.",
    "takeaway": "Python is a programming language used to build the assistant’s document and AI workflow.",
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
      "The page on the left represents the manual text the program reads.",
      "The moving little pages are shorter passages cut from that manual.",
      "The number grid on the right represents information prepared for later searches."
    ]
  },
  {
    "id": "fastapi",
    "title": "FastAPI",
    "chapter": 1,
    "kind": "api",
    "tagline": "Let a website ask a Python program.",
    "definition": "FastAPI helps a Python program receive requests from a website and send replies. You define an address, such as /ask, and the information it expects. FastAPI checks that information and passes it to the Python instructions that do the work.",
    "steps": [
      "The panel on the left represents the website sending a question to /ask. The message must contain the details the service expects.",
      "The gate in the middle represents checking those details. FastAPI then calls the Python function that handles the question.",
      "The screen on the right represents the reply. It can include the answer, the manual title, and the page number."
    ],
    "example": "Your browser sends “Find the pump checklist” to /ask. The Python program searches the manuals and returns an answer with a page link.",
    "misconception": "FastAPI handles the connection and checks the message. The developer still writes the instructions that search the manual or call the AI model.",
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
          "A manual’s file name"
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
    "whyItMatters": "It can let the assistant’s website send questions to Python search and AI code.",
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
    "definition": "An API is an agreed way for one program to ask another program to do something. It describes what to send and what reply to expect. In the assistant, the website can use an API to request a manual search and receive the matching passages.",
    "steps": [
      "The screen on the left represents the website. It sends a request, such as a question to search for in the manuals.",
      "The service on the right receives the request and does the job. The agreed message format helps both sides understand each other.",
      "The returning path represents the response. The website shows the result, or explains the problem if the service returns an error."
    ],
    "example": "The website sends “cooling pump inspection” to a search API. The reply includes matching manual passages and their page numbers.",
    "misconception": "An API is a way to connect software, not automatically an AI system. APIs can connect programs on one computer or across a network.",
    "code": "POST /search\n{ \"query\": \"cooling pump\" }\n→ { \"passages\": [...] }",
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
    "whyItMatters": "It connects the assistant’s screen to its search and model services.",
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
    "definition": "An SDK is a toolkit that helps developers work with a particular service or platform. It often provides ready-made functions, examples, and instructions. Instead of building every request by hand, the developer can call one of those functions.",
    "steps": [
      "The panel on the left represents the developer’s code. It calls a ready-made function with the question.",
      "The box in the middle represents the SDK toolkit. Its code prepares the message and handles parts of the connection.",
      "The object on the right represents the service receiving the request. The toolkit gives the reply back to the developer’s code."
    ],
    "example": "An Ollama client library lets Python code ask a local model for an answer through a convenient function.",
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
    "whyItMatters": "It can make the assistant’s code easier to connect to a local model service.",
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
    "definition": "PyTorch is a set of tools for building and training AI models. A model takes in numbers and produces a result. During training, PyTorch helps compare that result with an expected result and adjust the model to reduce the mistake.",
    "steps": [
      "The number grid on the left represents an example given to the model. The connected dots in the middle represent calculations inside the model.",
      "The screen on the right compares the model’s result with the expected result. The difference is measured by a number called loss.",
      "The changing bars in the middle represent weights being adjusted. Training repeats this process over many examples."
    ],
    "example": "A developer could train a model to recognize types of machinery in pictures. Our text assistant can instead use an existing model without training one.",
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
    "whyItMatters": "A developer could use it to train a specialist model, though the assistant can also use a model that is already trained.",
    "takeaway": "PyTorch helps developers calculate, train, and run AI models.",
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
    "definition": "Ollama is software that loads and runs supported AI models on your computer. Your app sends it a question and receives the model’s answer. The model files are separate from Ollama, and your computer’s memory and speed limit which models it can run comfortably.",
    "steps": [
      "The page on the left represents the model files. You usually download these during setup, which requires an internet connection.",
      "The transparent computer in the middle represents your own machine. Ollama loads the model there to run it.",
      "The screen on the right represents the generated answer. An app on the same computer can request it through a local connection."
    ],
    "example": "On a suitable PC, the ship assistant can send a question and relevant manual passages to an Ollama model. With everything prepared locally, that workflow can work offline.",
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
    "analogy": "Think of Ollama as a local workshop: the model is set up there, ready to do work on your own computer.",
    "whyItMatters": "It can let the ship assistant generate answers locally rather than sending its passages to a cloud model.",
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
    "definition": "An LLM is an AI model trained on large amounts of text. Given a question and other information, it calculates likely next pieces of text and builds a reply piece by piece. Its reply can sound convincing even when it contains a mistake.",
    "steps": [
      "The page on the left represents the prompt: your question plus any instructions and manual passages.",
      "The bars in the middle show possible next pieces of text. Taller bars mean the model gives those choices a higher probability.",
      "The screen on the right represents generated text. The model selects another piece and repeats to build a longer reply."
    ],
    "example": "You provide the pump inspection passage and ask, “Explain this in plain language.” The LLM can draft a simpler explanation that you can check against the passage.",
    "misconception": "An LLM does not automatically know your private manuals. Give it the relevant passages, and check important instructions against the original source.",
    "code": "Input: 'Based on this passage, explain the alarm.'\nOutput: a generated explanation + source citation",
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
      "prompt": "The assistant gives a valve setting without a supporting source. What should you do?",
      "options": [
        "Trust the confident wording",
        "Check the original manual and require evidence",
        "Make the avatar move faster"
      ],
      "answer": 1,
      "explanation": "A confident reply is not proof. Technical instructions should be supported and checked against the correct manual."
    },
    "analogy": "Think of an LLM as a much more capable text-completion system that can build a whole response from patterns learned during training.",
    "whyItMatters": "It can turn a retrieved manual passage into an explanation that is easier to read.",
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
    "definition": "A model reads text in smaller pieces called tokens. A token may be a whole word, part of a word, or punctuation. Each piece has a number that the model uses internally, so the number of tokens can differ from the number of words.",
    "steps": [
      "The sentence above the tiles represents the question you type. At this point, you see ordinary words.",
      "The separated tiles show an example of splitting text into smaller pieces. Here, seawater is shown as sea and water.",
      "The numbers below the tiles represent token IDs. The model processes those IDs and converts its output back into readable text."
    ],
    "example": "A long equipment name may use several tokens. The assistant counts them when deciding which manual passages will fit beside your question.",
    "misconception": "These splits and numbers are examples, not the output of a real tokenizer. Different models can split the same sentence differently.",
    "code": "Illustrative only:\n'seawater pump' → ['sea', 'water', ' pump']\n→ token IDs → model",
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
          "Count the manual pages"
        ],
        "answer": 1,
        "explanation": "The model’s tokenizer defines how the text is split and gives the actual token count."
      }
    ],
    "exam": {
      "prompt": "A manual uses unusual equipment names. How can you find how many tokens those passages use?",
      "options": [
        "Treat every character as exactly one token",
        "Count only the sentences",
        "Use the selected model’s tokenizer"
      ],
      "answer": 2,
      "explanation": "Unusual words can split into several pieces. The selected model’s tokenizer gives the actual count."
    },
    "analogy": "Think of tokens as tiles used to build a sentence: some tiles hold a whole word and others hold only part of one.",
    "whyItMatters": "Token counts help decide how much manual text can be sent with a question.",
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
      "Read the sentence above the tiles: “Check the seawater pump.”",
      "The tiles separate into example text pieces. Seawater is shown as two pieces, not one.",
      "A number appears under each tile. It represents the piece’s internal label."
    ]
  },
  {
    "id": "context",
    "title": "Context windows",
    "chapter": 2,
    "kind": "context",
    "tagline": "Fit the useful information into limited space.",
    "definition": "A context window is the limited amount of information a model can work with for one request. Your instructions, question, earlier messages, and manual passages use that space. You also need to allow room for the answer, so sending an entire manual may not be useful.",
    "steps": [
      "The purple blocks represent the instructions and question. The transparent container represents the model’s limited available space.",
      "The green blocks represent selected manual passages. Include useful evidence rather than filling the space with unrelated pages.",
      "The amber section represents room reserved for the answer. If everything will not fit, choose fewer passages or shorten the input."
    ],
    "example": "For a pump question, the assistant includes the relevant inspection section rather than the whole engine manual. That leaves room for a clear answer.",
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
      "prompt": "A whole manual leaves too little space for the question and answer. What helps?",
      "options": [
        "Add more unrelated pages",
        "Include fewer useful passages and leave answer space",
        "Change the website’s colours"
      ],
      "answer": 1,
      "explanation": "Choosing relevant passages uses limited context space more effectively than sending an entire manual."
    },
    "analogy": "Think of the context window as a desk with limited space: keep the pages needed for this question within reach.",
    "whyItMatters": "It explains why the assistant chooses a few useful passages instead of sending every manual page.",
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
      "The green blocks are useful manual passages added to that space.",
      "The amber section is kept for the answer. Too many passages can crowd it out."
    ]
  },
  {
    "id": "inference",
    "title": "Inference",
    "chapter": 2,
    "kind": "network",
    "tagline": "Use a model that is already trained.",
    "definition": "Inference means using an already-trained model to produce a result from new information. In a chat assistant, that information is the question and any supplied passages. The model uses what it learned during training to generate an answer; ordinary inference does not retrain it.",
    "steps": [
      "The panel on the left represents the new question and any useful passages. The model has already been trained before this request.",
      "The connected dots in the middle represent the model’s calculations. It uses its existing learned numbers, called weights.",
      "The blocks on the right represent pieces of the generated answer. They appear one after another as the model runs."
    ],
    "example": "Ollama uses a trained model to answer “What does this pump alarm mean?” using the passage supplied with the question.",
    "misconception": "A normal conversation does not automatically change the model permanently. Giving it a manual passage for one answer is different from training it on that passage.",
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
        "prompt": "You include a manual passage with a question. What is that normally doing?",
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
    "whyItMatters": "Every time the local model generates an answer, it is performing inference.",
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
    "definition": "RAG means finding useful information and giving it to a model before asking for an answer. For our assistant, search retrieves relevant manual passages. The model receives those passages with your question and can draft an answer supported by the supplied evidence.",
    "steps": [
      "The manual pages on the left represent the document collection. Search selects a passage relevant to the question.",
      "The moving passage enters the middle container beside the question. Both are now part of the information supplied to the model.",
      "The avatar and source card on the right represent the reply with a citation. The citation lets you open the original page and check the explanation."
    ],
    "example": "For “Where is the pump reset procedure?”, search finds the correct pump manual section. The model explains that passage and shows where it came from.",
    "misconception": "RAG does not retrain the model or guarantee a correct answer. An outdated manual or the wrong retrieved passage can still lead to a bad explanation.",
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
        "prompt": "Why include the manual title and page with a passage?",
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
      "prompt": "Manuals are updated often. You want the assistant to use them without retraining every time. What fits?",
      "options": [
        "RAG with updated searchable documents",
        "A larger avatar",
        "Training again for every question"
      ],
      "answer": 0,
      "explanation": "RAG can use newly indexed manuals as evidence without changing the model’s learned settings."
    },
    "analogy": "Think of RAG as opening the right manual page before explaining the answer to someone.",
    "whyItMatters": "It lets the assistant use your current manuals without retraining the model after every document change.",
    "takeaway": "RAG searches for evidence first, then gives that evidence to the model.",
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
        "meaning": "A source reference, such as the manual title and page number."
      },
      {
        "term": "Chunk",
        "meaning": "A short passage taken from a longer document."
      }
    ],
    "visualGuide": [
      "The left stack contains manuals. One useful passage is selected for the question.",
      "The selected page moves into the middle container with the question.",
      "The avatar gives an answer on the right, with a source card so you can check the manual."
    ]
  },
  {
    "id": "embeddings",
    "title": "Embeddings",
    "chapter": 3,
    "kind": "vectors",
    "tagline": "Compare meanings using lists of numbers.",
    "definition": "An embedding is a list of numbers that represents an item such as a text passage. An embedding model creates these lists so related meanings can often be compared, even when the words differ. This helps search find a passage about cooling water when you ask about seawater circulation.",
    "steps": [
      "The page on the left represents a manual passage. An embedding model converts its text into a list of numbers.",
      "The dots in the middle represent passages arranged by their number lists. Related passages may appear nearby in this simplified view.",
      "The amber object on the right represents the question’s number list. Use the same embedding model for questions and passages so their lists can be compared. Comparing the lists helps find related information."
    ],
    "example": "You ask about “seawater circulation”, but the manual calls it “cooling water flow”. Embeddings can help search connect those related phrases.",
    "misconception": "The dots are an illustration, not real locations. Similar meaning is a useful clue, not proof that a passage is correct or about the right equipment.",
    "code": "vector = embed('cooling pump inspection')\n# Example shape: [0.12, -0.34, 0.08, …]",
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
          "A readable copy of the full manual",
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
      "prompt": "You ask about “seawater circulation”, but the manual says “cooling water flow”. What can help connect the meanings?",
      "options": [
        "Exact-word matching alone",
        "Embeddings",
        "Project history"
      ],
      "answer": 1,
      "explanation": "Embeddings can make related meanings comparable even when the question and passage use different words."
    },
    "analogy": "Think of embeddings as placing books near related subjects on a shelf, even when their titles use different words.",
    "whyItMatters": "They help the assistant search by meaning instead of requiring exactly matching words.",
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
      "The left page is a manual passage being converted into a list of numbers.",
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
    "definition": "A vector database stores embeddings: number lists representing passages or other items. It can quickly find lists similar to the one made from your question. It also keeps useful details, such as the passage text, equipment name, and manual page.",
    "steps": [
      "The stacked cylinder on the left represents stored passages and their number lists. Source details are stored with them.",
      "The amber marker in the middle represents your question. The highlighted connections show passages with similar number lists.",
      "The page on the right represents a returned match. Filters can help ensure it comes from the correct equipment and manual version."
    ],
    "example": "The assistant searches for pump inspection passages, while a filter limits the results to the pump model actually installed on the ship.",
    "misconception": "A vector database retrieves information; it does not write the final answer. A similar passage can still be for the wrong machine, so source details matter.",
    "code": "matches = index.search(question_vector,\n    filter={'equipment': 'pump-A'}, top_k=3)",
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
        "prompt": "Why limit search results to the installed pump model?",
        "options": [
          "To avoid using the wrong equipment manual",
          "To train the website layout",
          "To make tokens bigger"
        ],
        "answer": 0,
        "explanation": "A passage can sound relevant while describing a different pump, so equipment filters help narrow the search."
      }
    ],
    "exam": {
      "prompt": "Search returns a passage about the wrong pump model. What can help prevent that?",
      "options": [
        "A faster animation",
        "More installed packages",
        "A filter for the correct equipment"
      ],
      "answer": 2,
      "explanation": "An equipment filter limits the records considered so results match the installed equipment."
    },
    "analogy": "Think of a vector database as a filing cabinet that can find related subjects, not just exact labels.",
    "whyItMatters": "It lets the assistant find matching passages in a large collection of manuals.",
    "takeaway": "A vector database stores number lists and returns similar records with their source details.",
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
        "meaning": "A rule that limits results, such as only showing the installed pump model."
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
    "definition": "MCP is an agreed way for AI applications to connect to tools and information. A manual-search tool can offer an MCP connection so different compatible assistants can use it. The app still decides which tools it allows and what those tools may access.",
    "steps": [
      "The assistant on the left represents the app that needs a tool. It can find out what the connected manual-search tool offers.",
      "The plug in the middle represents the shared MCP message rules. The app uses those rules to ask the tool for a search.",
      "The panels on the right represent available tools. The chosen tool performs the search and returns the result to the assistant."
    ],
    "example": "A developer can expose read-only manual search through MCP. Two compatible assistant apps could then use that same search connection.",
    "misconception": "MCP is not an AI model and does not grant unlimited permission. The app still needs to control which tools and information it allows.",
    "code": "Tool: search_manuals\nArguments: { query: 'pump inspection', equipment: 'A' }\nResult: passages + source metadata",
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
      "prompt": "Several compatible AI apps should use the same manual-search tool through an agreed connection. Which standard can help?",
      "options": [
        "TypeScript alone",
        "MCP",
        "Website animation code"
      ],
      "answer": 1,
      "explanation": "MCP provides shared connection rules so compatible applications can use offered tools and information."
    },
    "analogy": "Think of MCP as a common plug shape: compatible apps and tools can connect without a different custom connector for each pair.",
    "whyItMatters": "It can let several compatible assistants use the same ship-manual search tool.",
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
        "meaning": "An operation an app can call, such as searching a manual."
      },
      {
        "term": "Server",
        "meaning": "A program that offers information or tools to other programs."
      }
    ],
    "visualGuide": [
      "The assistant on the left needs help from a tool, such as manual search.",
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
    "definition": "An AI agent uses a model to choose actions toward a goal. It may search a manual, inspect the result, and decide whether to search again or answer. The surrounding app provides the tools, permissions, and limits; a model alone is not the whole agent.",
    "steps": [
      "The assistant and Search manuals panel represent choosing an allowed action. The goal might be to find both an alarm description and an inspection checklist.",
      "The Observe result panel represents reading what the search found. The assistant checks whether it has enough relevant evidence.",
      "The Answer or repeat panel represents the next decision. It answers, searches again, or stops when the app’s limit is reached."
    ],
    "example": "For “Explain the alarm and find its inspection checklist”, an agent could make two searches, compare the passages, and provide an answer with sources.",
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
        "prompt": "What helps keep an agent’s actions bounded?",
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
    "analogy": "Think of an agent as an assistant following a small plan: choose a useful action, inspect what happened, then decide the next action.",
    "whyItMatters": "It can handle a question that needs several searches rather than a single fixed search.",
    "takeaway": "An agent chooses actions and uses their results, within limits set by the app.",
    "terms": [
      {
        "term": "Agent",
        "meaning": "A system that uses a model to choose actions toward a goal."
      },
      {
        "term": "Tool",
        "meaning": "An allowed operation, such as searching manuals."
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
      "The assistant chooses an allowed action, such as the Search manuals tool.",
      "It reads the returned result to see whether it has enough useful information.",
      "It answers, tries another allowed step, or stops when it reaches the limit."
    ]
  },
  {
    "id": "finetuning",
    "title": "Fine-tuning",
    "chapter": 3,
    "kind": "training",
    "tagline": "Adjust a trained model with new examples.",
    "definition": "Fine-tuning means continuing to train an existing model on selected examples. It changes learned numbers inside the model to adapt how it responds. It can help with a particular style or task, but you need separate test examples to check whether the changes helped.",
    "steps": [
      "The pages on the left represent reviewed examples of the desired response. Good examples matter more than simply adding many pages.",
      "The changing bars in the middle represent learned numbers being updated during training. This changes the model’s behaviour across future requests.",
      "The page on the right represents a new test case, not a training example. It helps check whether the model improved beyond its practice examples."
    ],
    "example": "You could fine-tune a model on reviewed examples that always explain an answer first, then list sources in a consistent format.",
    "misconception": "Adding a manual page to one question is not fine-tuning. Frequently changing manual facts are usually better supplied through search than repeated retraining.",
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
    "whyItMatters": "It could help a model use a consistent answer format; manual search is usually a better way to provide frequently changing facts.",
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
    "definition": "Git records versions of your project files so you can inspect changes and return to an earlier version. Each recorded version is called a commit. A branch lets you experiment separately before deciding whether to combine those changes with the main version.",
    "steps": [
      "The page on the left represents edited files. The developer chooses which changes to include in the next recorded version.",
      "The dots on the main line represent commits: recorded versions with a description of what changed.",
      "The purple line represents an experiment branch. It can rejoin the main line when the changes are ready, although conflicting edits may need to be resolved."
    ],
    "example": "Save the working assistant, then create a branch to try a new avatar animation. You can compare the experiment with the original before accepting it.",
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
    "whyItMatters": "It helps you change the avatar without losing a working version of the manual search.",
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
    "definition": "GitHub is a service for storing Git projects online and working on them with other people. You can upload recorded versions and ask for a review of proposed changes. A connected hosting service can then build and publish the accepted website code.",
    "steps": [
      "The page on the left represents recorded versions on a computer. A push sends those commits to GitHub.",
      "The transparent box in the middle represents the online repository. It stores the project’s files and history.",
      "The panel on the right represents a pull request: a proposal for review. Accepted changes can be combined and sent to a connected website hosting service."
    ],
    "example": "Harbor’s code is stored in a private GitHub project. Vercel is allowed to read that project and publish the resulting course website.",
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
    "whyItMatters": "It stores the course’s code and supplies accepted changes to the website hosting service.",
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
    "definition": "npm helps install reusable code and tools in JavaScript projects. Those bundles of code are called packages. A project file lists the packages it needs, and npm can run commands that prepare the finished website from its source files.",
    "steps": [
      "The page on the left represents package.json, the project’s list of tools and commands. It can list Three.js as a required package.",
      "The rotating boxes represent installed packages. The lock represents a lockfile that records their chosen versions.",
      "The screen on the right represents the prepared website. The project’s build command creates the files that hosting will serve."
    ],
    "example": "Harbor uses npm to install Three.js for 3D scenes. Running its build command prepares the course files for Vercel.",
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
    "whyItMatters": "It installs Three.js and the tools used to prepare this course for publishing.",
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
    "definition": "Vercel is a service that prepares and hosts websites. It can read an authorized GitHub project, run its build command, and publish the finished files at a web address. People can then open that address on a phone, tablet, or computer.",
    "steps": [
      "The panel on the left represents the course’s GitHub source files. Vercel reads them when an allowed update is published.",
      "The object in the middle represents the build and publishing job. It prepares the files and makes that website version available online.",
      "The phone and computer on the right represent visitors opening the address. The public website needs to be checked after publishing."
    ],
    "example": "You open the Harbor website address on your phone. Vercel sends the course files, and your browser runs the lessons and quizzes.",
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
    "analogy": "Think of Vercel as the place that turns the project files into a website and puts it where visitors can reach it.",
    "whyItMatters": "It lets you open this course on different devices without copying its files to each one.",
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
