// Plain explanations, everyday examples, and decision-based questions.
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
    "example": "You ask “How long should tomato soup simmer?” and press Ask. Like a doorbell triggering a response, JavaScript shows “Searching recipes…” while the search works.",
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
        "prompt": "You tap Ask, like pressing a doorbell. What should JavaScript do first?",
        "options": [
          "Run the instructions connected to that tap",
          "Wait for you to refresh the whole website",
          "Change the button only after a new page opens"
        ],
        "answer": 0,
        "explanation": "The tap is an event. JavaScript can run its event-handling instructions immediately, including showing “Searching recipes…” while the search continues."
      },
      {
        "prompt": "Ask is tapped twice. Why put its response instructions in one reusable function?",
        "options": [
          "The second tap will need no instructions at all",
          "The same instructions can run for either tap",
          "The function will remember every earlier answer forever"
        ],
        "answer": 1,
        "explanation": "A function groups instructions that can be used again. Reusing it makes the response consistent; it does not give the website permanent memory."
      }
    ],
    "exam": {
      "prompt": "The recipe search takes a moment. Which website behaviour uses JavaScript well?",
      "options": [
        "Leave the screen unchanged because JavaScript cannot show waiting",
        "Reload the whole page each time the waiting message changes",
        "Show “Searching recipes…” after the tap, then update when the result arrives"
      ],
      "answer": 2,
      "explanation": "JavaScript can handle the tap and update the visible message without opening a new page. The search itself may still need time to finish."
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
    ],
    "oneSentence": "JavaScript tells the website how to respond to your actions."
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
    "code": "import {readFile} from 'node:fs/promises';\nconst list = await readFile('shopping-list.txt', 'utf8');",
    "labels": [
      "A question arrives",
      "Keep work moving",
      "Send the reply"
    ],
    "source": "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
    "questions": [
      {
        "prompt": "A shopping-list website needs a JavaScript program to read a saved file on its server. What would Node.js provide?",
        "options": [
          "Run it as a 3D drawing library inside the visitor’s browser",
          "A way to run that JavaScript outside the browser",
          "Translate it into a different programming language before it can run"
        ],
        "answer": 1,
        "explanation": "Node.js runs JavaScript outside a browser, where the program can read allowed files. The developer still writes the instructions and decides what visitors can access."
      },
      {
        "prompt": "One shopping-list request is waiting for a file to arrive. Another request is ready to continue. What can Node.js do?",
        "options": [
          "Continue the ready work while the file operation waits",
          "Finish the waiting file instantly by skipping the storage system",
          "Run every slow calculation at the same time with no extra setup"
        ],
        "answer": 0,
        "explanation": "Waiting for a file or network result can leave room for other ready work. This does not make every calculation parallel or remove the time needed by the file operation."
      }
    ],
    "exam": {
      "prompt": "The shopping list is returned correctly, but a character on the page does not wave. What does this reveal?",
      "options": [
        "The file-handling program and the 3D drawing code do different jobs",
        "Node.js must draw the wave before it can send any list",
        "A browser cannot show a list received from Node.js"
      ],
      "answer": 0,
      "explanation": "Node.js can handle the request behind the screen. Separate browser code, such as Three.js animation code, draws and moves the character."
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
    ],
    "oneSentence": "Node.js is a place for JavaScript to run outside the browser."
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
        "prompt": "The same 3D character is visible, but you want to look at it from the side. What should change?",
        "options": [
          "The camera viewpoint",
          "Only the brightness of the lights",
          "Only how shiny the character’s surface looks"
        ],
        "answer": 0,
        "explanation": "The camera controls the viewpoint used to draw the scene. Moving it changes the view without requiring a different AI reply or a new character shape."
      },
      {
        "prompt": "A character should wave instead of staying in one pose. What needs to happen?",
        "options": [
          "The same still pose is redrawn faster without changing it",
          "One new waving pose replaces the first picture and then stays still",
          "Its pose changes and Three.js draws the changing frames"
        ],
        "answer": 2,
        "explanation": "Movement comes from drawing new frames with changed poses. Drawing an unchanged pose repeatedly remains still; training a text model does not move the character."
      }
    ],
    "exam": {
      "prompt": "You see a polished waving character. What can you safely conclude about the assistant?",
      "options": [
        "The character’s confident appearance proves its answers are correct",
        "The graphics code can draw an animated character",
        "A moving character proves the AI understands like a person"
      ],
      "answer": 1,
      "explanation": "Three.js controls the character’s visible movement. A smooth animation does not establish that the language model is accurate or thinks like a person."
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
    ],
    "oneSentence": "Three.js draws 3D objects and their movement."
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
    "example": "Every recipe reply uses the same answer-card layout. A new reply replaces the words while the card keeps its familiar design.",
    "misconception": "React manages what the screen shows. Other code still does jobs such as searching a recipe book or producing an AI reply.",
    "code": "const [answer, setAnswer] = useState('');\nsetAnswer('Read the soup recipe’s simmering instructions.');",
    "labels": [
      "Reusable pieces",
      "New information",
      "Updated screen"
    ],
    "source": "https://react.dev/learn",
    "questions": [
      {
        "prompt": "Every recipe reply needs the same card layout but different words. Which React approach fits?",
        "options": [
          "Keep the answer text fixed inside the component’s design",
          "Reuse one answer-card component with different information",
          "Duplicate the whole card design for every reply and edit each separately"
        ],
        "answer": 1,
        "explanation": "A component is a reusable screen piece. Passing different information to the same answer-card component preserves its layout while changing its content."
      },
      {
        "prompt": "A new recipe answer arrives, but the screen still holds the old answer. What should the app update?",
        "options": [
          "The answer stored in the screen’s state",
          "Change a separate stored reply without updating the screen’s state",
          "Edit only the component’s starting answer while the current screen keeps its old state"
        ],
        "answer": 0,
        "explanation": "State is the information the screen currently holds. Updating the answer in that state lets React show the new words using the existing component."
      }
    ],
    "exam": {
      "prompt": "The answer card looks correct, but the recipe search returns no useful result. What should you investigate?",
      "options": [
        "Only whether the card can reuse its layout for different answers",
        "Whether the answer-card component contains every recipe the visitor might ask for",
        "The search code and its information, separately from the card layout"
      ],
      "answer": 2,
      "explanation": "React helps show information in reusable screen pieces. A separate search process must find the useful recipe; making the card attractive does not perform that search."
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
    ],
    "oneSentence": "React assembles reusable screen pieces and updates them when information changes."
  },
  {
    "id": "nextjs",
    "title": "Next.js",
    "chapter": 0,
    "kind": "routes",
    "tagline": "Organize the pages of a React website.",
    "definition": "Next.js helps organize a website built with React. It connects each web address to the right page and provides tools for preparing those pages. For example, /recipes/soup and /shopping open different parts of one site.",
    "steps": [
      "The address on the left asks for /recipes/soup. It works like choosing which room to visit.",
      "The stack in the middle represents available pages. Next.js chooses the soup page that belongs to that address.",
      "The screen on the right shows the chosen page. React builds its screen pieces, and its controls run in the browser."
    ],
    "example": "A recipe website opens the soup page at /recipes/soup and your ingredient list at /shopping.",
    "misconception": "Next.js uses React; it does not replace JavaScript. A small course like this can also be built with simple website files without Next.js.",
    "code": "// app/recipes/soup/page.jsx\nexport default function Soup() {\n  return <h1>Tomato soup recipe</h1>;\n}",
    "labels": [
      "Open an address",
      "Choose the page",
      "Show the page"
    ],
    "source": "https://nextjs.org/docs",
    "questions": [
      {
        "prompt": "A recipe site has /recipes and /shopping. What should visiting /shopping do?",
        "options": [
          "Open the most recently visited page regardless of the address",
          "Open the page connected to that address",
          "Open the first page built, because the other addresses only rename it"
        ],
        "answer": 1,
        "explanation": "A route connects a particular address to its page. Next.js can organize those routes so visiting /shopping opens the intended shopping page."
      },
      {
        "prompt": "The address is correct but opens the wrong recipe page. Which connection should the developer inspect?",
        "options": [
          "The route from that address to its page",
          "Only the browser’s list of previously visited addresses",
          "Only which answer text the current screen remembers"
        ],
        "answer": 0,
        "explanation": "The route determines which page belongs to the address. Context size and animation speed do not decide which page /recipes/soup opens."
      }
    ],
    "exam": {
      "prompt": "A recipe site uses Next.js and React. How do their jobs fit together?",
      "options": [
        "Next.js is a replacement language that runs instead of JavaScript",
        "React chooses every page address, and Next.js only stores the recipe text",
        "Next.js organizes page addresses; React builds the pieces shown on those pages"
      ],
      "answer": 2,
      "explanation": "Next.js builds on React. It adds page structure and other website tools, while React components provide the screen pieces within the pages."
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
      "The left panel holds the address /recipes/soup.",
      "The middle stack contains different pages. The address selects the soup page.",
      "The screen on the right displays that page and its controls."
    ],
    "oneSentence": "Next.js adds page structure and other website tools around React."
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
    "code": "type Citation = { title: string; page: number };\nconst citation: Citation = { title: 'Soup recipes', page: 12 };",
    "labels": [
      "Expected information",
      "Spot a mismatch",
      "Use checked code"
    ],
    "source": "https://www.typescriptlang.org/docs/",
    "questions": [
      {
        "prompt": "A recipe link expects page number 12, but the developer writes the text “twelve”. What can TypeScript catch?",
        "options": [
          "The recipe’s cooking time is factually wrong",
          "The code uses text where it declared a number",
          "The reader cannot reach that page on the internet"
        ],
        "answer": 1,
        "explanation": "TypeScript checks the kinds of values declared in code. It can flag text in place of a number; it cannot establish that a recipe fact or internet connection is correct."
      },
      {
        "prompt": "The code passed TypeScript checks. A different program now sends a malformed recipe reply. What should the running app do?",
        "options": [
          "Check the incoming information before relying on it",
          "Trust it because TypeScript checked the developer’s code",
          "Treat any incoming text as a valid page number"
        ],
        "answer": 0,
        "explanation": "TypeScript checks code before it runs, but a declared type does not validate every outside message. The running app needs checks for incoming information."
      }
    ],
    "exam": {
      "prompt": "A link uses a real number, 99, but the recipe is actually on page 12. What does this show about TypeScript?",
      "options": [
        "TypeScript automatically knows every cookbook’s page numbers",
        "Using numbers removes the need to check source links",
        "A value can have the expected kind and still be factually wrong"
      ],
      "answer": 2,
      "explanation": "Both 99 and 12 are numbers, so a type check alone cannot tell which page contains the recipe. The app still needs correct information and useful verification."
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
    ],
    "oneSentence": "TypeScript checks what kind of information your code expects before it runs."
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
        "prompt": "You want a cookbook divided into searchable recipe sections. What must a Python developer provide?",
        "options": [
          "Instructions for reading, dividing, and saving the text",
          "Install Python and assume it chooses how to divide the cookbook",
          "Rename the cookbook file as a Python script without writing the processing steps"
        ],
        "answer": 0,
        "explanation": "Python runs the instructions the developer writes. It does not decide the whole job from the file’s name, and preparing text does not verify all its claims."
      },
      {
        "prompt": "Why divide a cookbook into smaller useful sections before search?",
        "options": [
          "The shorter sections automatically become permanently learned facts",
          "A search can select the relevant section instead of the entire book",
          "Every recipe will need exactly the same number of words"
        ],
        "answer": 1,
        "explanation": "Useful sections let search retrieve a focused part of the book. This preparation does not train the AI model or require all recipes to have identical lengths."
      }
    ],
    "exam": {
      "prompt": "The program saved recipe sections but lost their original page numbers. What should be improved?",
      "options": [
        "Ask the model to guess the original page from the section’s wording",
        "Treat a similar-looking section as enough evidence of an exact page number",
        "Save source details alongside each section"
      ],
      "answer": 2,
      "explanation": "Keeping page details with each section lets a later answer point back to its source. A model should not have to guess where the section came from."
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
    ],
    "oneSentence": "Python is a language for writing instructions a computer can follow."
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
    "example": "A recipe website sends “Find tomato soup” to /ask. The Python program searches the recipes and sends its result back.",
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
        "prompt": "A website sends a recipe question to a Python program. What role can FastAPI play?",
        "options": [
          "Search the cookbook automatically just because the /ask address exists",
          "Receive the request, check expected details, and call the right Python code",
          "Replace the search code by declaring what the reply should look like"
        ],
        "answer": 1,
        "explanation": "FastAPI provides an entrance for requests and replies. The developer supplies the Python code that searches recipes or generates the answer."
      },
      {
        "prompt": "The /ask entrance requires a question, but the request has none. What is a useful response?",
        "options": [
          "Report that the required information is missing",
          "Reuse an earlier recipe answer without reporting the missing question",
          "Pass on a blank question as if all the expected details were present"
        ],
        "answer": 0,
        "explanation": "Checking required details lets the program report a malformed request clearly. It should not pretend an invented question was supplied by the visitor."
      }
    ],
    "exam": {
      "prompt": "The website calls /ask correctly, but the search code finds the wrong recipe. Where is the likely issue?",
      "options": [
        "Only whether the request arrived in the expected message format",
        "In the search work behind the request-handling entrance",
        "Only whether the returned answer matches the declared reply format"
      ],
      "answer": 1,
      "explanation": "FastAPI can route a valid request while the underlying search still performs poorly. Request checking and finding the right recipe are separate responsibilities."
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
    ],
    "oneSentence": "FastAPI gives a Python program a doorway for requests and replies."
  },
  {
    "id": "api",
    "title": "API",
    "chapter": 1,
    "kind": "api",
    "tagline": "Let programs ask each other for something.",
    "definition": "An API is an agreed way for one program to ask another for something. It says what can be requested, what details to send, and what comes back. A recipe app can use an API to ask a service for tomato soup.",
    "steps": [
      "The screen on the left is a recipe app asking for tomato soup. It sends the dish name in the format the service expects.",
      "The service on the right receives the request and searches its recipes. The agreed message format helps both sides communicate.",
      "The returning path represents the reply. The app shows the soup recipe, or explains the problem if the service reports an error."
    ],
    "example": "Like ordering soup from a menu, a recipe app requests tomato soup through a service’s API and receives a recipe or a clear error.",
    "misconception": "An API is a way to connect software, not automatically an AI system. APIs can connect programs on one computer or across a network.",
    "code": "const reply = await fetch('/recipes?dish=tomato-soup');\nconst recipe = await reply.json();",
    "labels": [
      "Ask for something",
      "Do the job",
      "Send a reply"
    ],
    "source": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction",
    "questions": [
      {
        "prompt": "A recipe service asks for the dish name in an agreed format. Why should your app follow that format?",
        "options": [
          "So every well-formatted request is guaranteed to succeed",
          "So the service can understand the request and return the expected reply",
          "So the app can skip checking whether the reply reports an error"
        ],
        "answer": 1,
        "explanation": "An API defines the available requests and their expected details. Following it makes communication possible, but the app still needs to handle failed requests."
      },
      {
        "prompt": "The recipe API reports “dish not found” instead of returning tomato soup. What should the app do?",
        "options": [
          "Use an old cached soup result and present it as a successful fresh search",
          "Treat the error as a valid recipe result and show no explanation",
          "Explain the problem and let you try another search"
        ],
        "answer": 2,
        "explanation": "A response can report an error rather than a recipe. The app should handle that response honestly and help the visitor adjust the request."
      }
    ],
    "exam": {
      "prompt": "You want to order soup ingredients, but the recipe service only searches recipes. What is the sensible next step?",
      "options": [
        "Find an authorized service or operation that supports ordering",
        "Treat a recipe-search reply as proof that ingredients were ordered",
        "Assume installing the recipe SDK adds ordering operations to the service"
      ],
      "answer": 0,
      "explanation": "An API offers specified operations. A recipe-search request cannot place an order if the service has no such operation; ordering also needs the appropriate authorization."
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
    ],
    "oneSentence": "An API defines how one piece of software asks another piece for help."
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
    "example": "A recipe-service toolkit offers findRecipe(dish), handling connection details so the developer can focus on what the app should show.",
    "misconception": "Installing the toolkit does not necessarily install or start the service it calls. A recipe-service toolkit still needs access to that recipe service.",
    "code": "const recipe = await recipeKit.findRecipe('tomato soup');\n// The toolkit still needs a working recipe service.",
    "labels": [
      "Write your request",
      "Use the toolkit",
      "Call the service"
    ],
    "source": "https://docs.ollama.com/api/introduction",
    "questions": [
      {
        "prompt": "A ready-made recipe toolkit offers findRecipe(dish). What work can this SDK save?",
        "options": [
          "Preparing some of the service’s request and response details",
          "Choosing the visitor’s intended dish without receiving their request",
          "Making the real recipe service unnecessary whenever the toolkit is installed"
        ],
        "answer": 0,
        "explanation": "An SDK can wrap connection details in reusable helper functions. The developer still chooses the request, and the service still needs to be available."
      },
      {
        "prompt": "You use the toolkit’s soup-search function, but the service is unavailable. What should you expect?",
        "options": [
          "The toolkit must find the real source recipe with no service",
          "The request can still fail and needs error handling",
          "Installing the toolkit permanently downloads every future recipe"
        ],
        "answer": 1,
        "explanation": "The SDK makes the service easier to call; it does not remove the service dependency. The app must still handle failures and unavailable services."
      }
    ],
    "exam": {
      "prompt": "A developer can already send valid recipe API requests by hand. Why might they choose its SDK?",
      "options": [
        "Because the API cannot be called directly without that toolkit",
        "To reuse supported helper code instead of writing every connection detail",
        "Because installing the SDK guarantees successful replies from the service"
      ],
      "answer": 1,
      "explanation": "An SDK is a convenience toolkit for working with the service. An API can often be used directly, and neither approach guarantees the truth of every returned fact."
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
    ],
    "oneSentence": "An SDK provides tools that make a service easier to use from code."
  },
  {
    "id": "pytorch",
    "title": "PyTorch",
    "chapter": 1,
    "kind": "network",
    "tagline": "Build models that learn from examples.",
    "definition": "PyTorch gives developers tools to build and train AI models. During training, a model tries an example, its mistake is measured, and its internal numbers are adjusted. Repeating this can improve its results.",
    "steps": [
      "The cat photo on the left is a practice example. The model tries to decide whether it shows a cat or a dog.",
      "The result on the right is compared with the correct label. A number called loss measures the mistake.",
      "The changing bars in the middle represent learned numbers being adjusted. Practice repeats, then separate new photos test the skill."
    ],
    "example": "A model guesses “dog” for a cat photo. PyTorch can compare the guess with the correct cat label and help adjust the model. New photos test whether the practice helped.",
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
        "prompt": "A practice model calls a cat photo “dog”. What does training need next?",
        "options": [
          "Compare it with the correct cat label and adjust the model",
          "Keep the wrong result because it was confidently produced",
          "Change the photo’s true label to dog to match the model"
        ],
        "answer": 0,
        "explanation": "Training uses the expected label to measure the mistake and guide changes to learned numbers. A confident prediction is not a reason to change the correct example."
      },
      {
        "prompt": "The model gets all its practice photos right. How should you check whether it learned a useful cat/dog skill?",
        "options": [
          "Show only the same practice photos again",
          "Test on different correctly labelled photos kept out of practice",
          "Check only that the training progress bar reached the end"
        ],
        "answer": 1,
        "explanation": "New test photos help check whether the model handles unfamiliar examples. Repeating the practice photos alone can hide memorization rather than a useful learned pattern."
      }
    ],
    "exam": {
      "prompt": "A cat/dog model has already been trained. What can a developer also use PyTorch for?",
      "options": [
        "Automatically make every new prediction correct",
        "Turn every prediction into another training update without setup",
        "Run the trained model on a new photo"
      ],
      "answer": 2,
      "explanation": "PyTorch supports using trained models as well as training them. Running a new prediction does not automatically update the model or guarantee correctness."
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
      "The left photo is a practice example. The middle model makes a cat-or-dog guess.",
      "The right panel compares the guess with the correct cat label.",
      "The changing bars show adjustments to learned numbers before another practice attempt."
    ],
    "oneSentence": "PyTorch helps developers train AI models and use them after training."
  },
  {
    "id": "ollama",
    "title": "Ollama",
    "chapter": 2,
    "kind": "local",
    "tagline": "Run a model on your own computer.",
    "definition": "Ollama is an app for running supported AI models on your own computer. Download a model, then ask it for a reply. The model is software, and your computer needs enough memory and speed to run it.",
    "steps": [
      "The page on the left represents downloaded model files. Ollama is installed software, not an extra device to buy.",
      "The laptop in the middle represents your computer running the model. It needs enough memory and computing power.",
      "The screen on the right shows the reply. Local use can work without internet once the required files are downloaded, unless an outside tool needs a connection."
    ],
    "example": "You install Ollama on your laptop, download a supported model, and send ‘Hello’. The laptop runs that model and returns a reply such as ‘Hi’.",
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
        "prompt": "You install Ollama and download a supported model on your laptop. Where does that local model run?",
        "options": [
          "Inside the website address opened on every visitor’s phone",
          "On the computer where you installed and run it",
          "Only on the server that supplied the download"
        ],
        "answer": 1,
        "explanation": "Ollama runs the downloaded model on your own computer. Other devices do not automatically receive or run that model just by opening a website."
      },
      {
        "prompt": "The model download is complete, and it needs no outside tools. Can a supported local model produce a reply without internet?",
        "options": [
          "No, every reply must download the whole model again",
          "Yes, even if the required model files are missing",
          "Yes, if the computer can run it and the required files are already present"
        ],
        "answer": 2,
        "explanation": "Once the supported model and needed software are present, local inference can work without internet. Initial downloads and any outside information tools are separate needs."
      }
    ],
    "exam": {
      "prompt": "A very large model runs slowly on your laptop. What is a reasonable next step?",
      "options": [
        "Keep the same model because running locally guarantees a fast reply",
        "Try a supported smaller model that fits the computer’s resources",
        "Assume publishing the website moves the laptop’s model to the website host"
      ],
      "answer": 1,
      "explanation": "Local models still need enough memory and computing power. A smaller supported model may fit better; website hosting does not upgrade the computer running Ollama."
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
      "The left page stands for software model files downloaded during setup.",
      "The model runs on the laptop in the middle, where Ollama is installed.",
      "The right screen displays a reply from that locally running model."
    ],
    "oneSentence": "Ollama runs a supported model on the computer where Ollama is installed."
  },
  {
    "id": "llm",
    "title": "LLM",
    "chapter": 2,
    "kind": "predict",
    "tagline": "Generate text from learned language patterns.",
    "definition": "LLM means large language model. It is AI software trained on many examples of text. It uses learned patterns to generate a reply, one text piece at a time. A reply can sound natural and still contain a mistake.",
    "steps": [
      "The page on the left represents your prompt, such as “Write a friendly birthday message”. Include any personal details you want the draft to use.",
      "The bars in the middle show possible next text pieces. Taller bars stand for choices the model estimates as more likely.",
      "The screen on the right shows the draft forming one piece at a time. Read it and check any names or personal claims before using it."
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
        "prompt": "An LLM drafts a friendly birthday message. How should you use the result?",
        "options": [
          "Read it, check personal details, and edit it for the recipient",
          "Assume it knows the recipient’s life without being told",
          "Send it without reading because fluent text cannot be wrong"
        ],
        "answer": 0,
        "explanation": "An LLM generates a draft from learned patterns and the information supplied. You still need to check names and details and make the message suitable for the person."
      },
      {
        "prompt": "You give the model no recipient name, but its birthday draft includes one. What should you conclude?",
        "options": [
          "The model has verified the recipient’s identity",
          "A natural-sounding name is proof that it searched your contacts",
          "The name may be invented rather than known"
        ],
        "answer": 2,
        "explanation": "Models can generate plausible details that were never supplied. A fluent draft does not prove access to your contacts or reliable knowledge of the recipient."
      }
    ],
    "exam": {
      "prompt": "The birthday draft is too formal. Which first step is most useful?",
      "options": [
        "Assume a different style always requires another round of model training",
        "Ask for a warmer, shorter version and review the new draft",
        "Keep the first draft because changing instructions cannot affect the reply"
      ],
      "answer": 1,
      "explanation": "Changing the instruction can guide the style of a new draft. This is ordinary use of the model, not a requirement to retrain it for every wording change."
    },
    "analogy": "Think of the text suggestions on your phone, expanded into a system that can draft a whole message or explanation.",
    "whyItMatters": "It can help draft messages, summarize text, and explain information.",
    "takeaway": "An LLM drafts text from learned patterns; read and check its reply.",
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
    ],
    "oneSentence": "An LLM drafts text from learned patterns; read and check its reply."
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
    "example": "In “Bake the chocolate cake.”, chocolate is shown as choco and late. This illustrates a possible split; real pieces depend on the model’s text-splitting system.",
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
        "prompt": "“Bake the chocolate cake.” has four words. Does that guarantee it uses exactly four tokens?",
        "options": [
          "Yes; every model uses exactly one token per word",
          "No; a word or punctuation can be split into separate text pieces",
          "No; tokens count only the letters and ignore word boundaries"
        ],
        "answer": 1,
        "explanation": "Tokens are pieces chosen by a model’s text-splitting system. A word may be split, and punctuation can count too, so word count does not determine the exact token count."
      },
      {
        "prompt": "The animation splits chocolate into choco and late. What does that illustrate?",
        "options": [
          "Every model must use those exact two pieces for chocolate",
          "One word can take more than one token",
          "The word loses its meaning whenever it is split"
        ],
        "answer": 1,
        "explanation": "The split shows the idea of smaller text pieces. It is an illustration rather than a guarantee of the exact split used by every model."
      }
    ],
    "exam": {
      "prompt": "Two models count the same cake sentence differently. What is the likely reason?",
      "options": [
        "One model is making a word count and calling it an exact token count",
        "Identical text must have an identical token count for every model",
        "They may use different systems for splitting text into tokens"
      ],
      "answer": 2,
      "explanation": "Different text-splitting systems can produce different token counts for the same text. That is why exact counts should be checked with the relevant model’s tokenizer."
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
    ],
    "oneSentence": "Tokens are text pieces, and one token is not always one word."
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
    "example": "To ask how long tomato soup should simmer, supply its recipe passage rather than the whole cookbook. Leave room for the question and reply.",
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
        "prompt": "You ask how long tomato soup should simmer. The model has limited working space. What should you include?",
        "options": [
          "Every page of every cookbook before including the question",
          "The question and the relevant soup passage, leaving reply space",
          "Only unrelated dessert pages because more text is always better"
        ],
        "answer": 1,
        "explanation": "A context window is limited working space. Relevant soup information uses it better than unrelated pages, and the reply also needs room within the model’s supported limits."
      },
      {
        "prompt": "Extra cookbook pages crowd out room for a useful soup reply. What should you try?",
        "options": [
          "Remove unrelated pages or shorten the supplied information",
          "Keep adding pages because more input creates unlimited space",
          "Expect the model to read pages that were never supplied or retrieved"
        ],
        "answer": 0,
        "explanation": "Choose the information needed for this request and leave room for the answer. The model cannot use missing pages simply because they exist somewhere else."
      }
    ],
    "exam": {
      "prompt": "A new request does not include an earlier soup detail. What should you expect?",
      "options": [
        "Every past detail is permanently learned just by chatting",
        "The model may need the detail supplied again",
        "Its working space automatically expands to contain all earlier chats"
      ],
      "answer": 1,
      "explanation": "The context window is information supplied for the current request, not guaranteed permanent memory. An app must retain or retrieve details if it wants to supply them again."
    },
    "analogy": "Think of the context window as a desk with limited space: keep the pages needed for this question within reach.",
    "whyItMatters": "It explains why a short, relevant set of information can be more useful than sending everything.",
    "takeaway": "A context window is limited working space for one request, not permanent memory.",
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
    ],
    "oneSentence": "A context window is limited working space for one request, not permanent memory."
  },
  {
    "id": "inference",
    "title": "Inference",
    "chapter": 2,
    "kind": "network",
    "tagline": "Use a model that is already trained.",
    "definition": "Inference means using a model that has already been trained. Give it new information, and it produces a result using its existing learned settings. Answering a new question is inference; it does not normally retrain the model.",
    "steps": [
      "The apple photo on the left is new information. The model has already learned its photo-recognition skill before this example arrives.",
      "The connected dots in the middle represent calculations using the model’s existing learned numbers, called weights.",
      "The result on the right labels the picture “apple”. Using a learned skill for a new result is inference; it does not normally change the model."
    ],
    "example": "A trained photo model sees a new apple picture and labels it “apple”. Using its learned skill for this new picture is inference.",
    "misconception": "A normal question does not automatically change the model permanently. Using information for one answer is different from training on it.",
    "code": "prediction = trained_model(apple_photo)\n# Uses learned settings; this call does not train the model.",
    "labels": [
      "Provide a new photo",
      "Use the trained model",
      "Get a prediction"
    ],
    "source": "https://pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html",
    "questions": [
      {
        "prompt": "A trained photo model sees a new apple picture and returns “apple”. Which part is inference?",
        "options": [
          "The earlier process of adjusting its learned numbers",
          "Using the learned model to produce that new prediction",
          "Collecting labels before any model is trained"
        ],
        "answer": 1,
        "explanation": "Inference puts an existing learned model to use on new information. Earlier practice and weight adjustment are training, a different stage."
      },
      {
        "prompt": "The apple prediction was wrong. Does merely producing the prediction normally correct the model?",
        "options": [
          "Yes; every wrong prediction automatically retrains the model",
          "No; learning from the mistake needs a training process",
          "Yes; reading the result alone changes all its learned settings"
        ],
        "answer": 1,
        "explanation": "Ordinary inference uses the model’s existing settings. Updating those settings from corrected examples needs a separate training process."
      }
    ],
    "exam": {
      "prompt": "The developer runs the same trained apple model on another new photo. What usually stays the same during this use?",
      "options": [
        "Its learned settings, unless a separate training process changes them",
        "Every result, regardless of what the new photo contains",
        "The new photo’s contents after the model sees them"
      ],
      "answer": 0,
      "explanation": "Inference uses existing learned settings to calculate a result for each input. Different photos can yield different results while the settings remain unchanged."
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
        "term": "Input",
        "meaning": "The new information supplied to a model, such as a photo or question."
      }
    ],
    "visualGuide": [
      "The left photo shows a new apple picture supplied to an already-trained model.",
      "The middle network uses its existing learned settings to calculate a result.",
      "The right card shows the prediction “apple”, rather than another training update."
    ],
    "oneSentence": "Inference uses the model’s existing learned settings to produce a new result."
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
    "example": "You ask “How long should this tomato soup simmer?” Search finds the soup recipe, and the model explains the instruction with a link to that page.",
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
        "prompt": "You ask how long this tomato soup should simmer. What is the RAG approach?",
        "options": [
          "Ask for a confident answer without giving the model any recipe information",
          "Find the soup passage and supply it with the question before generating the reply",
          "Train the model again on the whole cookbook for this one question"
        ],
        "answer": 1,
        "explanation": "RAG retrieves useful information, then gives it to the model for the current reply. Supplying the recipe is different from training the model on it."
      },
      {
        "prompt": "The reply cites a soup recipe, but the cited page describes a different dish. What should you do?",
        "options": [
          "Check the retrieved page and fix the source mismatch",
          "Trust the reply because any citation guarantees correctness",
          "Remove all sources so the mismatch is harder to notice"
        ],
        "answer": 0,
        "explanation": "A citation lets you check the evidence; it does not guarantee the right page was retrieved or used correctly. Verify that the source supports the soup answer."
      }
    ],
    "exam": {
      "prompt": "The cookbook’s soup instructions change. How can a RAG helper use the update?",
      "options": [
        "Update the searchable recipe information, then retrieve the new passage",
        "Keep the old search data because retrieval changes the model permanently",
        "Assume the model knows the edit without receiving or finding it"
      ],
      "answer": 0,
      "explanation": "RAG can use updated information by retrieving it. Keeping the search collection current is a separate job from changing the model’s learned settings."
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
    ],
    "oneSentence": "RAG finds useful information first, then supplies it to the model."
  },
  {
    "id": "embeddings",
    "title": "Embeddings",
    "chapter": 3,
    "kind": "vectors",
    "tagline": "Compare meanings using lists of numbers.",
    "definition": "An embedding represents something, such as a sentence, as a list of numbers. Software compares these lists to find similar meanings. This can connect “quick dinner” with “easy evening meal” even though the words differ.",
    "steps": [
      "The text on the left is “quick dinner”. An embedding model turns its meaning into a list of numbers.",
      "The nearby meal ideas in the middle represent similar number lists. “Easy evening meal” can be close even though its words differ.",
      "The question’s numbers are compared with recipe numbers made by the same embedding model. Similarity suggests a useful match, which still needs checking."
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
        "prompt": "A recipe says “easy evening meal”, while you search for “quick dinner”. Why might embeddings help?",
        "options": [
          "They can compare related meanings even when the exact words differ",
          "They guarantee the two phrases mean exactly the same thing in every situation",
          "They replace the recipe text with a complete written answer"
        ],
        "answer": 0,
        "explanation": "Embeddings represent content as number lists that can be compared. Related phrases can be close, but the result still needs checking for the particular request."
      },
      {
        "prompt": "A search finds a similar dinner recipe that takes two hours. What should you conclude?",
        "options": [
          "Any nearby embedding guarantees a quick cooking time",
          "Meaning similarity alone did not ensure that it met the time requirement",
          "Embeddings can only compare identical words"
        ],
        "answer": 1,
        "explanation": "A similar meaning can be a useful lead without satisfying every condition. Check the recipe’s time or use suitable filters before treating it as a quick dinner."
      }
    ],
    "exam": {
      "prompt": "You saved recipe embeddings with one model. Why should the question use a compatible embedding model?",
      "options": [
        "So the question must contain the recipe’s exact words",
        "So both number lists can be compared in the same representation",
        "So the model can skip reading the question entirely"
      ],
      "answer": 1,
      "explanation": "The question and saved items need compatible representations for meaningful comparison. Using the same embedding model is a common way to achieve that."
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
      "The left phrase “quick dinner” is represented by a list of numbers.",
      "“Easy evening meal” is placed nearby to illustrate a related meaning; “weekend gardening” is farther away.",
      "The question is compared with stored recipe meanings to find a possible match."
    ],
    "oneSentence": "Embeddings represent content with numbers that help compare similarity of meaning."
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
    "example": "You search for “tomato soup” and choose a vegetarian filter. The database finds related recipes within that category.",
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
        "prompt": "You have many soup recipes and their number lists. What useful job can a vector database do?",
        "options": [
          "Write every recipe answer without a language model or other code",
          "Find stored lists similar to the list made from your question",
          "Guarantee the first similar item satisfies every dietary condition"
        ],
        "answer": 1,
        "explanation": "A vector database stores embeddings and searches for similar ones. It retrieves candidates; the app must still check constraints and decide how to present an answer."
      },
      {
        "prompt": "You need vegetarian tomato soup. What helps prevent meat-based soups from appearing among similar results?",
        "options": [
          "Apply a vegetarian filter using the saved recipe details",
          "Assume the similarity score automatically proves every ingredient is vegetarian",
          "Remove all category information from the stored recipes"
        ],
        "answer": 0,
        "explanation": "Useful saved details can support filters such as vegetarian. Meaning similarity alone is not a reliable guarantee that every ingredient meets the requirement."
      }
    ],
    "exam": {
      "prompt": "A matching recipe is returned with no book title or page number. What should the stored record also include?",
      "options": [
        "Only a larger similarity score with no source information",
        "A promise that similar recipes never need verification",
        "Source details so the original recipe can be found and checked"
      ],
      "answer": 2,
      "explanation": "Keeping source details alongside the number list and text lets the app link back to the original. A similarity score alone cannot identify or verify the source."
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
    ],
    "oneSentence": "A vector database stores number lists and finds similar items."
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
    "code": "Tool: search_recipes\nArguments: { query: 'tomato soup' }\nResult: matching recipes and source links",
    "labels": [
      "Ask for a tool",
      "Use a common connection",
      "Get the tool result"
    ],
    "source": "https://modelcontextprotocol.io/docs/learn/architecture",
    "questions": [
      {
        "prompt": "Two compatible assistant apps need the same recipe-search tool. What can MCP help with?",
        "options": [
          "Making the apps share all private information automatically",
          "A shared way to describe and call that tool",
          "Ensuring the recipe tool returns the correct result every time"
        ],
        "answer": 1,
        "explanation": "MCP provides common message rules for compatible apps and tool providers. It does not automatically share private data or guarantee the quality of every tool result."
      },
      {
        "prompt": "A calendar tool is connected through MCP, but the app allows only reading events. What should happen to a request to delete one?",
        "options": [
          "It should be blocked by the app or tool’s access rules",
          "Treat permission to read events as permission to change them",
          "Assume the common connector overrides the app’s action restrictions"
        ],
        "answer": 0,
        "explanation": "Connection and permission are separate. A common protocol does not override the access rules enforced by the app and tool."
      }
    ],
    "exam": {
      "prompt": "A recipe tool and an assistant both claim MCP support, but one requires permission you have not granted. What is still needed?",
      "options": [
        "Treat a listed tool as available for use before its required access is granted",
        "The required authorized access before the tool can do that job",
        "Assume protocol compatibility automatically supplies the required credentials"
      ],
      "answer": 1,
      "explanation": "Compatibility helps the systems communicate, but required access still needs to be authorized. The protocol is not a permission bypass."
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
    ],
    "oneSentence": "MCP standardizes tool connections; the app still controls access."
  },
  {
    "id": "agents",
    "title": "Agents",
    "chapter": 3,
    "kind": "agent",
    "tagline": "Let an assistant choose its next step.",
    "definition": "An AI agent uses a model to choose steps toward a goal. It can use an allowed tool, read the result, then choose whether to continue or finish. The app sets its tools, permissions, and limits.",
    "steps": [
      "The assistant chooses an allowed action: search for a tomato-soup recipe.",
      "The returned soup page is the result of that action. The assistant reads it to see which ingredients the shopping list needs.",
      "The assistant drafts the list, tries another allowed step if needed, or stops at its limit. Drafting a list does not mean buying the ingredients."
    ],
    "example": "You ask for tomato soup and a shopping list. An agent can search for the soup recipe, read its ingredients, then draft the list using only allowed actions.",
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
        "prompt": "You ask a helper to find tomato soup and draft its shopping list. After searching, what should an agent do?",
        "options": [
          "Repeat the same search without looking at any result",
          "Read the result and decide which allowed step is useful next",
          "Buy ingredients automatically even when purchasing was not allowed"
        ],
        "answer": 1,
        "explanation": "An agent uses observations from its actions to decide what to do next. Its tools and permissions define whether it can search, draft a list, or perform other actions."
      },
      {
        "prompt": "The soup search returns no usable recipe. What is a sensible agent behaviour?",
        "options": [
          "Invent a source and claim the search found it",
          "Continue searching forever until the user closes the page",
          "Try an allowed alternative or explain the missing information, within its limit"
        ],
        "answer": 2,
        "explanation": "An agent should use results honestly and have a way to finish. It can try another permitted step or report what is missing, rather than inventing evidence or looping endlessly."
      }
    ],
    "exam": {
      "prompt": "The soup helper can search recipes and draft lists. You ask it to place a grocery order. What should its design enforce?",
      "options": [
        "Treat every new user goal as permission for every possible action",
        "Stay within those tools and request any separately required purchasing permission",
        "Assume drafting a list already completes a paid order"
      ],
      "answer": 1,
      "explanation": "An agent’s goal does not erase its tool and permission limits. Drafting a list and placing an order are different actions with different requirements."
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
      "The assistant chooses Search recipes to find tomato soup.",
      "It checks the soup page returned by the search and reads the ingredients.",
      "It finishes the draft shopping list or stops if it cannot complete the task within its limits."
    ],
    "oneSentence": "An agent chooses actions and uses their results, within limits set by the app."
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
        "prompt": "A model is given extra reviewed examples of short, friendly replies during training. What can fine-tuning change?",
        "options": [
          "The model’s learned settings and future response behaviour",
          "Only the extra text available in one current question",
          "Only the location of the website’s answer card"
        ],
        "answer": 0,
        "explanation": "Fine-tuning is additional training that changes learned settings. Providing extra text for a single reply or changing a screen layout is a different process."
      },
      {
        "prompt": "The adapted model follows every practice reply perfectly. What is the useful next check?",
        "options": [
          "Score only the replies it practised until the score is perfect",
          "Try new messages kept out of the extra training examples",
          "Assume perfect practice results guarantee all future behaviour"
        ],
        "answer": 1,
        "explanation": "Held-out messages help check whether the adaptation works beyond the familiar examples. Strong practice results alone may hide overfitting."
      }
    ],
    "exam": {
      "prompt": "A friendly customer reply needs today’s opening hours. Which first approach fits this factual need?",
      "options": [
        "Fine-tune only so the model guesses today’s hours from old examples",
        "Retrieve the current hours and supply them with the question",
        "Reuse an old practice reply because its friendly wording sounds reliable"
      ],
      "answer": 1,
      "explanation": "Retrieval can supply current facts for a particular customer reply. Fine-tuning adapts learned behaviour and is not a substitute for keeping changing information current."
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
    ],
    "oneSentence": "Fine-tuning changes the model through training, rather than adding information to one question."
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
    "code": "git add .\ngit commit -m 'Save the working button'\ngit switch -c button-colour",
    "labels": [
      "Choose your changes",
      "Record a version",
      "Experiment and combine"
    ],
    "source": "https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control",
    "questions": [
      {
        "prompt": "You want a clear save point before changing a website button. What should you do with Git?",
        "options": [
          "Record the chosen file changes in a commit",
          "Assume editing the files automatically records a commit",
          "Make a branch but leave the chosen changes unrecorded"
        ],
        "answer": 0,
        "explanation": "A commit records the changes you choose, with a useful description and history. Editing files alone does not automatically create that save point."
      },
      {
        "prompt": "You commit the button change on your laptop. What has definitely happened?",
        "options": [
          "The public website has already been updated",
          "The change is recorded in the local project history",
          "Every collaborator has automatically downloaded it"
        ],
        "answer": 1,
        "explanation": "A local commit records history on your computer. Sending it to GitHub and publishing the website require additional actions or a configured workflow."
      }
    ],
    "exam": {
      "prompt": "You want to compare a new button colour with the working version before combining it. What Git approach fits?",
      "options": [
        "Commit the experiment directly to the main line without separating it",
        "Try the change on a branch, review it, then combine it when ready",
        "Assume recording any commit automatically creates a separate experiment branch"
      ],
      "answer": 1,
      "explanation": "A branch is a separate line of work for the experiment. It can be reviewed and merged later; making the branch does not itself publish a website."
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
    ],
    "oneSentence": "Git records project history and lets you experiment on separate branches."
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
        "prompt": "A colleague needs to review your committed button change online. What can GitHub provide?",
        "options": [
          "An online project and a pull request showing the proposed change",
          "An uploaded project where all proposed changes are accepted automatically",
          "Only a finished hosted page without any way to inspect the source change"
        ],
        "answer": 0,
        "explanation": "GitHub can host the Git project and present proposed changes for review. A pull request supports inspection; it does not automatically mean the change has been approved."
      },
      {
        "prompt": "Your website source is private on GitHub, but you want visitors to use the finished course. Is that possible?",
        "options": [
          "No, public website visitors must also have access to private source history",
          "Yes, an authorized hosting service can publish the finished website publicly",
          "Yes, but every visitor must first be added to the private GitHub repository"
        ],
        "answer": 1,
        "explanation": "Source access and finished-site access are separate settings. Hosting can build authorized private source and make the resulting website available without exposing your account."
      }
    ],
    "exam": {
      "prompt": "The laptop has a new commit, but GitHub still shows the old project. What step is probably missing?",
      "options": [
        "Make another local commit but do not send either commit online",
        "Assume recording the commit locally has already uploaded it",
        "Push the recorded commit to the online repository"
      ],
      "answer": 2,
      "explanation": "Git records the version locally; a push sends it to GitHub. Another local save point alone does not send the existing change to the online project."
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
    ],
    "oneSentence": "GitHub hosts the project and supports review; Git records the versions."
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
        "prompt": "The website needs Three.js. What is npm’s relevant job?",
        "options": [
          "Install the reusable package listed by the project",
          "Run the package’s graphics automatically without the app using it",
          "Publish a new website version whenever any package is installed"
        ],
        "answer": 0,
        "explanation": "npm can install reusable packages such as Three.js. The app uses that package to draw graphics, and a separate hosting workflow publishes the website."
      },
      {
        "prompt": "Two developers should install the same resolved package versions. What helps?",
        "options": [
          "Let each installation choose whatever newer versions happen to be available",
          "Keep and use the project’s lockfile",
          "Copy only the package names and ignore their resolved versions"
        ],
        "answer": 1,
        "explanation": "A lockfile records the exact resolved versions selected for the project. Keeping it supports consistent installations rather than choosing unrelated versions each time."
      }
    ],
    "exam": {
      "prompt": "You type npm run build. How does npm know which preparation job to run?",
      "options": [
        "It performs the same universal build procedure for every project",
        "It uses the last package-install command as the build instructions",
        "It reads the build command defined in package.json"
      ],
      "answer": 2,
      "explanation": "The project defines a named build script in package.json. npm runs that script; the command does not independently invent a build process."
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
    ],
    "oneSentence": "npm installs packages and runs the commands defined by the project."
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
        "prompt": "A website works on your laptop, and you want your family to open it elsewhere. What can Vercel supply?",
        "options": [
          "Hosting and an address for the published website",
          "A website address that works elsewhere before any files are published",
          "A public copy of every app running on the developer’s laptop"
        ],
        "answer": 0,
        "explanation": "Vercel hosts the prepared website files at an address visitors can open. It publishes the configured project, not all files or local apps on the developer’s computer."
      },
      {
        "prompt": "The local build succeeds. What should you do before saying the course is live?",
        "options": [
          "Assume the local result proves the public address works",
          "Open the published address and check its actual pages and controls",
          "Check only that the project folder exists on your laptop"
        ],
        "answer": 1,
        "explanation": "A successful local build shows the files can be prepared. The real public address must also be checked to verify publishing and usable website behaviour."
      }
    ],
    "exam": {
      "prompt": "The course is public on Vercel, but its Ollama model is running only on your laptop. What follows?",
      "options": [
        "Every course visitor now runs your laptop’s model through Vercel",
        "Hosting the website did not automatically host that local model",
        "The laptop can be turned off while its local model continues running there"
      ],
      "answer": 1,
      "explanation": "Website hosting and running a local model are separate jobs. Publishing website files does not move an Ollama process from your laptop to the hosting service."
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
    ],
    "oneSentence": "Vercel publishes the website at an address people can open."
  },
  {
    id: 'frontend',
    title: 'Frontend',
    chapter: 0,
    kind: 'frontend',
    tagline: 'The part you see and use.',
    definition: 'The frontend is the part of an app you see and interact with: its text, pictures, buttons, and forms. On a website, your browser shows it. It can send requests to the work happening behind the screen.',
    steps: [
      'The café counter on the left shows a menu with Soup and Toast. It represents the choices an app presents to you.',
      'The highlighted Soup choice represents a click or tap. The frontend responds to your action and can send an order request.',
      'The visible order card shows Soup selected. It represents the screen showing your choice and, later, the result returned by the app.'
    ],
    example: 'A café ordering app shows Soup and Toast. You tap Soup and see it in your order. These visible choices and responses belong to the frontend.',
    misconception: 'A polished screen does not prove that the work behind it succeeded. Showing an order on screen is different from preparing or saving it.',
    code: 'Menu button → your tap → visible order card\nThe frontend can ask the backend to handle the order.',
    labels: ['See the choices', 'Choose an item', 'See your order'],
    source: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction',
    questions: [
      {
        prompt: 'You tap Soup and the order card updates. Which part of the app are you using?',
        options: ['The frontend that shows choices and responds on screen', 'Only the stored recipe records behind the app', 'Only the kitchen work that prepares the order'],
        answer: 0,
        explanation: 'The frontend is what you see and interact with. A changing order card is a visible response; preparing the order or storing it happens through other parts of the app.'
      },
      {
        prompt: 'The Soup button looks good, but tapping it does nothing. What should be checked first?',
        options: ['Whether merely displaying a button already handles its action', 'Whether the tap is connected to working frontend instructions', 'Whether the selected item is remembered without connecting the tap'],
        answer: 1,
        explanation: 'A visible button needs instructions connected to the tap. Its appearance alone does not make an action happen or prove that a request was sent.'
      }
    ],
    exam: {
      prompt: 'The screen says Soup selected. Does that alone prove the order was prepared?',
      options: ['Yes, a visible selection means every step behind it finished', 'Yes, the frontend performs all kitchen and storage work itself', 'No, check the result from the work behind the screen'],
      answer: 2,
      explanation: 'The frontend can show your selection before the backend finishes. A completed order needs confirmation from the work that actually handles it.'
    },
    analogy: 'Think of the frontend as the café counter and menu: the part customers can see and use.',
    whyItMatters: 'It makes an app understandable and gives you a way to ask it to do something.',
    takeaway: 'The frontend is the part of an app you see and use.',
    terms: [
      {term: 'Frontend', meaning: 'The visible, interactive part of an app.'},
      {term: 'Interface', meaning: 'The text, pictures, buttons, and controls you use.'},
      {term: 'Browser', meaning: 'The app that loads and shows websites on your device.'}
    ],
    visualGuide: [
      'The customer-facing counter shows the available Soup and Toast choices.',
      'Soup is selected, illustrating your tap on an app control.',
      'The order card visibly updates to show Soup selected.'
    ],
    oneSentence: 'The frontend is the part of an app you see and use.'
  },
  {
    id: 'backend',
    title: 'Backend',
    chapter: 1,
    kind: 'backend',
    tagline: 'The work behind the screen.',
    definition: 'The backend is code that does work behind an app’s visible screen. It can check requests, apply rules, read or save information, and return results. For a website, this work often runs on a server rather than in your browser.',
    steps: [
      'The Soup order arrives at the kitchen on the left. It represents a request sent from the customer-facing frontend.',
      'The ingredients and preparation in the middle represent backend work. The code checks the request and performs the needed steps.',
      'The prepared soup moves toward the counter on the right. It represents a result sent back for the frontend to show.'
    ],
    example: 'In a café app, the frontend takes your Soup choice. The backend checks the order, looks up needed information, and sends back its result.',
    misconception: 'The backend does not have to be a separate distant computer. Frontend and backend describe jobs; where those jobs run depends on the app.',
    code: 'Receive order → check details → do the work → return result\nThe frontend then shows the result.',
    labels: ['Receive the order', 'Prepare behind the scenes', 'Send the result'],
    source: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction',
    questions: [
      {
        prompt: 'The café app must check that Soup is available before confirming an order. Where does this rule belong?',
        options: ['Only in the visitor-side button, without checking the actual order', 'In the backend work that checks and handles the order', 'Only in a previously successful order used as the current result'],
        answer: 1,
        explanation: 'The backend can check availability and enforce the order rules. The frontend may also guide the visitor, but a visitor-side selection or earlier result is not the final check.'
      },
      {
        prompt: 'The backend reports Soup unavailable. What should the frontend do with that result?',
        options: ['Show the problem and let the customer choose again', 'Ignore it because the selection card already looks successful', 'Save an earlier successful order as this request’s result'],
        answer: 0,
        explanation: 'The frontend should reflect the actual backend result. A failed request must not be presented as successful just because the screen already showed a selection.'
      }
    ],
    exam: {
      prompt: 'The order screen works, but saved orders disappear. Which work should be investigated?',
      options: ['Only whether the frontend remembers its last selection while open', 'The backend’s saving process and the storage it uses', 'Only whether showing an order card makes it permanently saved'],
      answer: 1,
      explanation: 'A working visible selection does not prove that information was saved. Check the backend’s storage operation and the database or other storage behind it.'
    },
    analogy: 'Think of the backend as the café kitchen: the preparation happens behind the customer-facing counter.',
    whyItMatters: 'It handles the app’s rules and useful work behind what you see.',
    takeaway: 'The backend does the work behind an app’s visible screen.',
    terms: [
      {term: 'Backend', meaning: 'Code that handles work behind an app’s screen.'},
      {term: 'Request', meaning: 'A message asking a program to do a job.'},
      {term: 'Validation', meaning: 'Checking that information meets the expected rules.'}
    ],
    visualGuide: [
      'The Soup order enters the kitchen from the customer-facing counter.',
      'Preparation happens behind the scenes, representing checks and app rules.',
      'The prepared soup is returned to the counter, representing the result.'
    ],
    oneSentence: 'The backend does the work behind an app’s visible screen.'
  },
  {
    id: 'server',
    title: 'Server',
    chapter: 1,
    kind: 'server',
    tagline: 'Receive a request. Send a reply.',
    definition: 'A server provides information or services to other programs. The word can mean the serving software or the computer running it. A web server receives a browser’s request and returns a page, other information, or an error.',
    steps: [
      'The browser on the left requests the menu page. It represents a program asking a server for information.',
      'The waiter in the middle receives the request. The waiter is a comparison for server software running on a real computer.',
      'The menu page travels back to the browser on the right. It represents the server’s response, which could also report an error.'
    ],
    example: 'You open a café website’s menu address. A web server receives the request and sends the page files that your browser can show.',
    misconception: 'A server is a role, not necessarily a special giant machine. A laptop can run server software too. Serving a request and the backend’s detailed work are related but different jobs.',
    code: 'Browser: Please send /menu\nServer: Here is the menu page\nIf it cannot be found: return an error response.',
    labels: ['Ask for a page', 'Handle the request', 'Return the page'],
    source: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server',
    questions: [
      {
        prompt: 'You open the café menu address. What is the web server’s basic role?',
        options: ['Keep the requested page stored but never send a response', 'Show the page in the visitor’s browser without receiving its request', 'Receive the request and return the requested page or an error'],
        answer: 2,
        explanation: 'A web server handles incoming requests and sends responses. Your browser then displays the returned page; storing a page alone does not deliver it to the visitor.'
      },
      {
        prompt: 'Can a laptop be a server if it runs software that receives requests?',
        options: ['No, only a machine in a large data centre can serve requests', 'Yes, server describes a role the laptop’s software can perform', 'Yes, but only because any laptop automatically serves all its files'],
        answer: 1,
        explanation: 'Server software can run on different kinds of computers, including a laptop. The software and its configuration determine what it offers; it does not automatically publish every file.'
      }
    ],
    exam: {
      prompt: 'The browser receives a “page not found” reply for /menu. What has happened?',
      options: ['A server responded, but could not provide the requested page', 'The menu page was successfully returned because any reply means success', 'The server must be entirely unreachable because the reply reports an error'],
      answer: 0,
      explanation: 'An error response still shows that a server replied. It does not mean the requested page exists or was returned successfully.'
    },
    analogy: 'Think of a server as a waiter receiving a request and bringing back a response. The actual server is software on a computer.',
    whyItMatters: 'It lets one device or program ask another for pages, information, or useful work.',
    takeaway: 'A server receives requests and provides replies to other programs.',
    terms: [
      {term: 'Server', meaning: 'Software, or its computer, that serves other programs.'},
      {term: 'Client', meaning: 'A program asking a server for something, such as your browser.'},
      {term: 'Response', meaning: 'The reply to a request, including a result or error.'}
    ],
    visualGuide: [
      'The browser sends a request for the menu page.',
      'The waiter receives it, standing for server software handling a request.',
      'A menu page returns to the browser as the response.'
    ],
    oneSentence: 'A server receives requests and provides replies to other programs.'
  },
  {
    id: 'database',
    title: 'Database',
    chapter: 1,
    kind: 'database',
    tagline: 'Keep information organized and find it again.',
    definition: 'A database is organized information that software can save, find, and update. Think of recipe cards stored with names and cooking times. A program can ask for one record instead of searching through an unorganized pile.',
    steps: [
      'The Tomato soup card on the left is saved in the cabinet. Its title and 20-minute time stand for information kept in a record.',
      'The title is used to find the saved card in the middle. It represents a query: a request for particular information.',
      'The Tomato soup card is returned on the right. The program can read its saved details and use them in the app.'
    ],
    example: 'A recipe app saves Tomato soup with its cooking time. Later, you ask for that recipe, and the database returns the saved record.',
    misconception: 'A database keeps and retrieves information; it does not make every saved fact true. Someone still needs to check and update the records.',
    code: 'Save: {title: "Tomato soup", minutes: 20}\nFind a record where title is "Tomato soup"\nRead its saved minutes.',
    labels: ['Save a recipe', 'Find its record', 'Read the saved recipe'],
    source: 'https://developer.mozilla.org/en-US/docs/Glossary/Database',
    questions: [
      {
        prompt: 'You want the same soup recipe available after closing and reopening the app. What helps?',
        options: ['Save its information in persistent storage such as a database', 'Keep it only in the words currently shown on the screen', 'Assume displaying the recipe once permanently teaches it to every model'],
        answer: 0,
        explanation: 'Saving a record in persistent storage lets the app retrieve it later. A current display or ordinary model reply does not itself provide that storage.'
      },
      {
        prompt: 'The soup record says 20 minutes, but its trusted source has been corrected. What should happen?',
        options: ['Treat the old record as correct because it was saved successfully', 'Keep both conflicting times without showing which one is current', 'Check the correction and update the saved record appropriately'],
        answer: 2,
        explanation: 'A database can store old or mistaken information successfully. Correctness depends on checking sources and keeping the records up to date.'
      }
    ],
    exam: {
      prompt: 'The app needs the stored Tomato soup cooking time. Which job is a database query?',
      options: ['Invent a plausible cooking time from the recipe title', 'Ask for the saved Tomato soup record and read its time', 'Change the displayed time without consulting the saved record'],
      answer: 1,
      explanation: 'A query asks the database for particular stored information. Retrieving the saved record is different from generating a guess or editing only the screen.'
    },
    analogy: 'Think of a database as an organized recipe-card cabinet: save the card, find it by its details, and read it again.',
    whyItMatters: 'It lets an app keep useful information and retrieve the part it needs.',
    takeaway: 'A database organizes information so software can save, find, and update it.',
    terms: [
      {term: 'Record', meaning: 'One stored item, such as a recipe and its details.'},
      {term: 'Query', meaning: 'A request to find or work with particular stored information.'},
      {term: 'Persistent storage', meaning: 'Storage that keeps information beyond the current running session.'}
    ],
    visualGuide: [
      'The Tomato soup card, with its 20-minute detail, is saved in the cabinet.',
      'A request using the recipe title selects the saved record.',
      'The matching card returns with the details that were stored.'
    ],
    oneSentence: 'A database organizes information so software can save, find, and update it.'
  },
  {
    id: 'cloud',
    title: 'Cloud',
    chapter: 4,
    kind: 'cloud',
    tagline: 'Use remote computers through a network.',
    definition: 'Cloud services provide computing or storage through a network, often the internet. They run on real computers managed elsewhere. A photo-album app can store your pictures there so authorized devices can reach the same album.',
    steps: [
      'The laptop on the left sends an apple photo to remote storage. The computers in the middle are real machines, not a weather cloud.',
      'The phone asks for that album through a network. The service checks allowed access and retrieves the saved photo.',
      'The same apple photo appears on the laptop and phone. Both devices can use the remotely stored album when connected and authorized.'
    ],
    example: 'You save an apple photo in a cloud album on your laptop. Later, your phone uses the network and your allowed account access to open the same photo.',
    misconception: 'Cloud information still lives on physical computers. Access is not automatic for everyone, and reaching a remote copy needs a connection unless you already have a usable local copy.',
    code: 'Laptop → network → remote photo storage\nPhone → network → same allowed album',
    labels: ['Save a photo remotely', 'Request it on another device', 'Open the same album'],
    source: 'https://www.nist.gov/publications/nist-definition-cloud-computing',
    questions: [
      {
        prompt: 'Your laptop and phone open the same cloud album. Where is the shared remote copy stored?',
        options: ['Nowhere physical, because cloud means the photo has no stored copy', 'On real remote computers reached through a network', 'Only in the screen currently showing it on the laptop'],
        answer: 1,
        explanation: 'Cloud services run on physical computers. A network connection lets authorized devices use the remotely stored information rather than only one device’s current screen.'
      },
      {
        prompt: 'Your phone has no connection and no downloaded photo copy. Can it fetch a new cloud photo now?',
        options: ['Yes, being in the cloud removes the need for any connection', 'Yes, signing in once puts every future photo on the phone', 'No, it needs a connection to retrieve that remote copy'],
        answer: 2,
        explanation: 'Fetching remote information requires a working connection. An already downloaded local copy may be usable offline, but that is a different situation.'
      }
    ],
    exam: {
      prompt: 'Someone knows your cloud album’s service name. Does that alone let them read your private photos?',
      options: ['No, access still depends on the service’s permission rules', 'Yes, every cloud album is public by definition', 'Yes, remote storage automatically grants every device access'],
      answer: 0,
      explanation: 'Cloud describes how computing or storage is provided. Privacy and allowed access are separate controls; a remotely stored album can still be private.'
    },
    analogy: 'Think of a shared photo album kept on remote computers, with a network path from each allowed device.',
    whyItMatters: 'It can make information and services available across your authorized devices.',
    takeaway: 'Cloud services use real remote computers reached through a network.',
    terms: [
      {term: 'Cloud', meaning: 'Computing or storage services supplied through a network.'},
      {term: 'Remote', meaning: 'Running or stored on another computer rather than this device.'},
      {term: 'Permission', meaning: 'A rule deciding which access or actions are allowed.'}
    ],
    visualGuide: [
      'The laptop uploads an apple photo to the remote computer storage.',
      'The phone requests that photo over the network using allowed access.',
      'The same stored photo is shown on both devices.'
    ],
    oneSentence: 'Cloud services use real remote computers reached through a network.'
  },
  {
    id: 'frontier-model',
    title: 'Frontier model',
    chapter: 2,
    kind: 'frontier',
    tagline: 'Near the leading edge of AI capability.',
    definition: 'A frontier model is near the leading edge of AI capability for its time. Researchers test difficult tasks to assess that capability. The label is relative: as models improve, which ones lead can change.',
    steps: [
      'The challenge cards on the left represent difficult tasks, such as planning, explaining, and checking. They are examples, not a real model ranking.',
      'The result cards in the middle represent tested performance. Capability is judged from what models can do, rather than a name or a decorative badge.',
      'The marker on the right moves when a newer model performs better on challenging tests. The leading edge can advance over time.'
    ],
    example: 'Imagine testing models on difficult planning, explanation, and checking tasks. A later model handles more of these challenges, so the leading edge of capability moves.',
    misconception: 'Frontier does not mean perfect, best at every task, or permanently leading. It is not a fixed brand or a guarantee that a particular reply is correct.',
    code: 'Challenging tasks → tested results → compare capability\nRecheck as models and tests improve.',
    labels: ['Test challenging tasks', 'Compare results', 'Recheck as models improve'],
    source: 'https://www.nvidia.com/en-us/glossary/frontier-models/',
    questions: [
      {
        prompt: 'A newer model performs better on relevant difficult tests. What can happen to the capability frontier?',
        options: ['The old leading model keeps that position forever because it was labelled frontier', 'The leading edge can advance as model capabilities improve', 'The new test results do not matter if both models have familiar names'],
        answer: 1,
        explanation: 'Frontier describes a relative leading edge of capability. It can move as stronger models and better evidence arrive; an earlier label is not a permanent position.'
      },
      {
        prompt: 'A frontier model gives a confident recipe answer. What should you do with important factual details?',
        options: ['Check them against a reliable source despite the model’s strong capabilities', 'Trust them automatically because frontier models cannot make factual mistakes', 'Treat the frontier label as proof that the model read the recipe'],
        answer: 0,
        explanation: 'Advanced capability does not remove factual errors or prove that a source was consulted. Important claims still need appropriate evidence and checking.'
      }
    ],
    exam: {
      prompt: 'A model is called frontier, but it struggles with your actual task. How should you assess its suitability?',
      options: ['Ignore the failures because the frontier label settles the decision', 'Judge only its name or parameter count instead of testing the task', 'Use relevant task results rather than relying on the label alone'],
      answer: 2,
      explanation: 'Frontier is a broad capability description. A model can lead in some evaluations and still be unsuitable for a particular job, so relevant results matter.'
    },
    analogy: 'Think of a moving boundary of difficult challenges that today’s leading models can handle. The boundary can move as technology improves.',
    whyItMatters: 'It helps explain why descriptions of leading AI change over time.',
    takeaway: 'A frontier model is near the leading edge of current AI capability.',
    terms: [
      {term: 'Capability', meaning: 'What a model is able to do.'},
      {term: 'Evaluation', meaning: 'Testing results to learn how well a model performs.'},
      {term: 'Frontier', meaning: 'The leading edge of capability, which can move over time.'}
    ],
    visualGuide: [
      'The PLAN, EXPLAIN, and CHECK cards stand for challenging evaluation tasks.',
      'The model’s result cards show which example challenges it handles.',
      'A newer result moves the capability marker, illustrating a changing frontier.'
    ],
    oneSentence: 'A frontier model is near the leading edge of current AI capability.'
  },
  {
    id: 'multimodal',
    title: 'Multimodal',
    chapter: 2,
    kind: 'multimodal',
    tagline: 'Work with more than one kind of information.',
    definition: 'Multimodal AI works with more than one kind of information, such as text, pictures, or audio. A supported model might combine a written question with an apple photo and a spoken description. Its reply can still contain a mistake.',
    steps: [
      'The cards on the left show the text What is this?, an apple photo, and spoken words about the apple. These are different kinds of input.',
      'The middle model receives the formats it supports. Combining formats can supply useful clues, but a model may not support every type of media.',
      'The reply on the right identifies an apple. Check whether that reply fits the actual photo and audio rather than assuming it is correct.'
    ],
    example: 'You send “What is this?” with an apple photo and an audio description. A model supporting those inputs combines the clues and replies in text.',
    misconception: 'Multimodal does not mean perfect understanding or support for every format. A model can misread a picture or audio, and its supported input and output types can differ.',
    code: 'Written question + apple photo + supported audio\n→ model → reply to check',
    labels: ['Add different inputs', 'Use supported formats', 'Check the reply'],
    source: 'https://ai.google.dev/gemini-api/docs/text-generation#multimodal-inputs',
    questions: [
      {
        prompt: 'A model accepts your question and an apple photo, then replies only in text. Is that multimodal?',
        options: ['Yes, it works with both text and image input', 'No, every reply must contain both a picture and audio', 'No, text output means the model could not use the picture'],
        answer: 0,
        explanation: 'A model can be multimodal through the types of input it handles. It does not have to generate every media type in its reply.'
      },
      {
        prompt: 'The app rejects your audio file. What should you check?',
        options: ['Whether the word multimodal guarantees every audio format will work', 'Which input types and file formats this model and app support', 'Whether changing the written question automatically converts any audio file'],
        answer: 1,
        explanation: 'Supported media types and file formats vary. Multimodal is a capability description, not a promise that every app accepts every picture, recording, or file format.'
      }
    ],
    exam: {
      prompt: 'The photo shows an apple, but the model’s reply describes a pear. What follows?',
      options: ['The confident reply proves the photo must really show a pear', 'Multimodal systems cannot make this kind of mistake', 'The model may have misread the input, so check the actual evidence'],
      answer: 2,
      explanation: 'Processing a picture does not guarantee correctly identifying it. Compare the reply with the actual input and correct the mismatch rather than trusting confidence alone.'
    },
    analogy: 'Think of getting clues from a written note, a photo, and a voice recording about the same apple.',
    whyItMatters: 'It lets supported AI tools use information beyond typed words.',
    takeaway: 'Multimodal AI works with more than one kind of information.',
    terms: [
      {term: 'Modality', meaning: 'A kind of information, such as text, images, or audio.'},
      {term: 'Input', meaning: 'Information supplied to a model.'},
      {term: 'Supported format', meaning: 'A type of file or information the particular app can accept.'}
    ],
    visualGuide: [
      'The left cards show written words, an apple photo, and an audio waveform.',
      'The model combines the supported inputs as clues about the apple.',
      'The right card shows an apple reply, which should be checked against those inputs.'
    ],
    oneSentence: 'Multimodal AI works with more than one kind of information.'
  },
  {
    id: 'open-weights',
    title: 'Open weights',
    chapter: 2,
    kind: 'openweights',
    tagline: 'Published learned settings you can obtain.',
    definition: 'An open-weight model makes its trained numerical settings available to obtain. With suitable software and hardware, you may be able to run it yourself. The release’s licence still matters, and available weights do not automatically include training data or code.',
    steps: [
      'The published package on the left contains model-number files. These are learned settings, not necessarily the examples used to train the model.',
      'The licence card in the middle represents the terms for using the release. Downloadable files do not automatically mean unrestricted use.',
      'The laptop on the right runs the model with compatible software. It still needs enough resources, and some models require additional setup files.'
    ],
    example: 'A model’s trained-number files are published with a licence. You check the terms, then use compatible software and a capable computer to run that release.',
    misconception: 'Open weights and open source are not interchangeable promises. Publishing weights alone does not guarantee unrestricted rights or reveal the full training data and code.',
    code: 'Published model weights + required setup files\n+ compatible software + suitable hardware\n→ run according to the release’s licence',
    labels: ['Get published model files', 'Read the licence', 'Run with suitable software'],
    source: 'https://opensource.org/ai/open-source-ai-definition',
    questions: [
      {
        prompt: 'You can download a model’s weights. What should you check before using the release in a project?',
        options: ['Assume download access gives unrestricted rights for every use', 'Assume weights include all private examples from training', 'Read its licence and check the required software and resources'],
        answer: 2,
        explanation: 'Available weights describe access to learned settings. The release’s terms and practical requirements still determine how you can use and run it.'
      },
      {
        prompt: 'The weight files are published, but the training examples are not. Is that possible?',
        options: ['No, weight files are simply a copy of every training document', 'Yes, weights and training data are different parts of a model release', 'No, open weights always means every training file must be public'],
        answer: 1,
        explanation: 'Weights are learned numerical settings, not the training collection itself. Different releases publish different parts; weights alone do not establish a fully open-source system.'
      }
    ],
    exam: {
      prompt: 'A large open-weight model will not fit your laptop’s memory. What does this show?',
      options: ['Access to weights does not remove software and hardware requirements', 'Published weights guarantee that any device can run the model', 'The model must be closed because the laptop cannot run it'],
      answer: 0,
      explanation: 'Openness and resource needs are different properties. A downloadable model can still need more memory or suitable software than a particular laptop provides.'
    },
    analogy: 'Think of a published package of learned number settings, with terms attached. It still needs the right software and computer to use it.',
    whyItMatters: 'It helps you distinguish downloadable models from access available only through a hosted service.',
    takeaway: 'Open-weight models publish learned settings; the licence still defines allowed use.',
    terms: [
      {term: 'Weights', meaning: 'Learned numbers that affect a model’s results.'},
      {term: 'Licence', meaning: 'The terms describing allowed use of a release.'},
      {term: 'Open source', meaning: 'A broader openness claim involving defined freedoms and more than available weight files.'}
    ],
    visualGuide: [
      'The left package contains published learned-number files, rather than a stack of training examples.',
      'The licence beside the files reminds you to check the release’s terms.',
      'The laptop loads the model using compatible software and sufficient resources.'
    ],
    oneSentence: 'Open-weight models publish learned settings; the licence still defines allowed use.'
  },
  {
    id: 'parameters',
    title: 'Parameters',
    chapter: 2,
    kind: 'parameters',
    tagline: 'The learned numbers inside a model.',
    definition: 'Model parameters are numbers learned during training, including weights. They affect how a model turns new information into a result. The three controls in this picture are a teaching comparison: real models can contain many more learned numbers.',
    steps: [
      'The three number controls around the model represent settings learned during earlier practice. They are simplified examples, not the model’s complete contents.',
      'The apple photo enters the model in the middle. Its calculations use those existing learned numbers to produce a label.',
      'The training feedback changes the controls. Ordinary use normally keeps parameters fixed; a separate training process changes learned settings.'
    ],
    example: 'A trained picture model uses learned numbers to label a new apple photo. Additional training can adjust those numbers after practice with corrected examples.',
    misconception: 'Parameter count is not a word limit or a context-window size. More parameters alone do not guarantee a better result; model design, training, and the task also matter.',
    code: 'Learned numbers + new apple photo → prediction\nTraining can update learned numbers.\nParameter count ≠ context-window size.',
    labels: ['Start with learned numbers', 'Use them for a prediction', 'Change them through training'],
    source: 'https://developers.google.com/machine-learning/glossary#parameter',
    questions: [
      {
        prompt: 'The model labels a new apple photo without training. What are its parameters doing?',
        options: ['Counting how many words your question may contain', 'Providing the existing learned numbers used in its calculations', 'Automatically becoming a copy of every new photo it sees'],
        answer: 1,
        explanation: 'Inference uses the model’s existing learned parameters to calculate a result. It does not normally store a photo in the weights or count the available context space.'
      },
      {
        prompt: 'A model has more parameters than another. Does that alone prove it is better for your task?',
        options: ['Yes, parameter count settles quality for every possible task', 'Yes, it guarantees both a larger context window and correct answers', 'No, relevant performance also depends on design, training, and the task'],
        answer: 2,
        explanation: 'Parameter count describes learned numbers, not a complete quality score. Different designs and training can perform differently, so relevant task results still matter.'
      }
    ],
    exam: {
      prompt: 'You want the picture model’s learned numbers to change after corrected practice examples. Which process does that?',
      options: ['Training that updates the model’s parameters', 'Only increasing the text space for one question', 'Only asking for another prediction with the same fixed model'],
      answer: 0,
      explanation: 'Training updates learned parameters using examples and feedback. A larger context window or another ordinary prediction does not by itself change those learned numbers.'
    },
    analogy: 'Think of learned number settings that affect a machine’s calculations. The pictured controls stand for software numbers, not physical knobs inside a laptop.',
    whyItMatters: 'It helps separate a model’s learned settings from its input and text limits.',
    takeaway: 'Parameters are learned numbers that shape a model’s calculations.',
    terms: [
      {term: 'Parameter', meaning: 'A numerical setting learned during model training.'},
      {term: 'Weight', meaning: 'A learned number affecting part of a model’s calculation.'},
      {term: 'Parameter count', meaning: 'How many learned numerical settings a model contains.'}
    ],
    visualGuide: [
      'The three controls stand for learned numbers, simplified for teaching.',
      'The apple photo is processed using those numbers to produce an apple label.',
      'Training feedback adjusts the controls; a normal prediction does not do that automatically.'
    ],
    oneSentence: 'Parameters are learned numbers that shape a model’s calculations.'
  },
  {
    id: 'hallucinations',
    title: 'Hallucinations',
    chapter: 3,
    kind: 'hallucinations',
    tagline: 'A fluent reply can still be wrong.',
    definition: 'An AI hallucination is generated information that sounds plausible but is false or unsupported. A model can confidently give a wrong fact or invented source. Fluency is how naturally a reply reads; it is not proof of accuracy.',
    steps: [
      'The soup recipe on the left says 20 minutes. This is the example source information available to check.',
      'The confident reply in the middle says 5 minutes. It sounds definite but disagrees with the source.',
      'The check on the right compares the reply with the original page and highlights the mismatch. Evidence, rather than confident wording, reveals the error.'
    ],
    example: 'In this teaching example, a tomato-soup page says 20 minutes, but the assistant confidently says 5. Reading the page reveals that the reply is unsupported.',
    misconception: 'A repeated answer, a citation, or a frontier-model label does not guarantee truth. Checking the actual supporting source is different from asking the model to sound more certain.',
    code: 'Example source: 20 minutes\nGenerated claim: 5 minutes\nCheck the source → detect the mismatch.',
    labels: ['Read the source', 'Notice a confident claim', 'Check for a mismatch'],
    source: 'https://openai.com/index/why-language-models-hallucinate/',
    questions: [
      {
        prompt: 'The recipe page says 20 minutes, but the confident reply says 5. What should you trust first?',
        options: ['The confident tone because it shows the model is certain', 'The shorter time because generated replies always improve the source', 'The checked source rather than the unsupported generated claim'],
        answer: 2,
        explanation: 'Compare the claim with its evidence. In this example, the reply conflicts with the source; confident wording does not turn the unsupported 5-minute claim into a fact.'
      },
      {
        prompt: 'You ask again and receive the same 5-minute claim. Does repetition verify it?',
        options: ['No, a repeated error is still an error without supporting evidence', 'Yes, giving the same answer twice proves the source agrees', 'Yes, consistency means a model cannot be inventing information'],
        answer: 0,
        explanation: 'Consistency is different from accuracy. A model can repeat a plausible mistake, so independent supporting evidence is still needed to check the claim.'
      }
    ],
    exam: {
      prompt: 'A soup reply includes a citation. What is the useful next check?',
      options: ['Assume the citation’s presence guarantees the quoted time is correct', 'Open the source and confirm that it supports the particular claim', 'Ask for a more confident tone instead of looking at the page'],
      answer: 1,
      explanation: 'A source link is useful because you can inspect it. The page might be wrong for the question, or the reply might misrepresent it, so check whether it supports the actual claim.'
    },
    analogy: 'Think of a confident helper misquoting a recipe. The original page lets you compare the claim with the evidence.',
    whyItMatters: 'It reminds you to check important facts rather than judging a reply by its confidence.',
    takeaway: 'An AI hallucination is a plausible reply containing false or unsupported information.',
    terms: [
      {term: 'Hallucination', meaning: 'False or unsupported information generated as a plausible reply.'},
      {term: 'Fluency', meaning: 'How natural and readable the words sound.'},
      {term: 'Evidence', meaning: 'Information that supports or contradicts a particular claim.'}
    ],
    visualGuide: [
      'The original Tomato soup page clearly shows 20 minutes.',
      'The confident answer shows 5 minutes, conflicting with that page.',
      'The source check highlights the mismatch so the answer can be corrected.'
    ],
    oneSentence: 'An AI hallucination is a plausible reply containing false or unsupported information.'
  }
];
