import {coreLessons} from "./core-lessons.js";
import {lessonFramework} from "./lesson-framework.js";
import { mcpQuestions, mcpExam } from "./mcp-content.js";
// Beginner explanations and practical AI coding scenarios. Quiz revision 4.
export const chapters = [
  {
    "name": "The interface",
    "subtitle": "Understand the screen and the tools behind it",
    "color": "mint"
  },
  {
    "name": "Behind the screen",
    "subtitle": "Follow requests, code, and saved information",
    "color": "blue"
  },
  {
    "name": "Inside the model",
    "subtitle": "Understand what an AI model does",
    "color": "lilac"
  },
  {
    "name": "Knowledge & action",
    "subtitle": "Find evidence, use tools, and check results",
    "color": "amber"
  },
  {
    "name": "Build & share",
    "subtitle": "Record changes and publish a working app",
    "color": "rose"
  }
];

export const lessons = [
  {
    "id": "javascript",
    "title": "JavaScript",
    "chapter": 0,
    "kind": "event",
    "tagline": "JavaScript gives a website instructions for responding to your actions.",
    "definition": "JavaScript is a programming language: a way to write instructions a computer follows. In a Notes website, it can respond when you press Save and update the visible note list.",
    "steps": [
      "A code editor visibly gains the Save button handler. Insert a click handler in app.js.",
      "A pointer presses Save; the handler line lights up and a new note card slides in. Click Save with Meeting ideas in the input.",
      "The preview shows Meeting ideas and a check marks the expected screen change. Confirm the saved note is displayed."
    ],
    "example": "Codex or Claude Code can write the Save-button instructions, inspect the changed file, and run a check that the new note appears.",
    "misconception": "A button can look finished while its instructions are missing. A generated change needs to be applied and checked in the actual app.",
    "code": "saveButton.addEventListener('click', () => {\n  addNote(titleInput.value);\n});",
    "labels": [
      "Write the response",
      "Press Save",
      "Check the screen"
    ],
    "source": "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    "questions": [
      {
        "prompt": "Codex adds a Save button, but pressing it changes nothing. What should you ask it to inspect?",
        "options": [
          "The code connected to the button press",
          "The style rule controlling the button colour",
          "The saved notes shown when the page opens"
        ],
        "answer": 0,
        "explanation": "A click handler contains the instructions that should run when Save is pressed.",
        "optionFeedback": [
          "A click handler contains the instructions that should run when Save is pressed.",
          "A colour rule changes appearance; it does not tell Save what action to perform.",
          "The opening list can be correct even when the Save button has no working click handler."
        ]
      },
      {
        "prompt": "Claude Code changes the Save handler. Which check best verifies the requested screen behaviour?",
        "options": [
          "Review the changed handler without opening the page",
          "Confirm the page loads without a startup error",
          "Enter Meeting ideas, press Save, and inspect the note"
        ],
        "answer": 2,
        "explanation": "This performs the requested action and checks the result the visitor should see.",
        "optionFeedback": [
          "Reading code can catch mistakes, but it does not demonstrate the visible result.",
          "Loading successfully checks startup, not what happens after Save is pressed.",
          "This performs the requested action and checks the result the visitor should see."
        ]
      }
    ],
    "exam": {
      "prompt": "You want a waiting message while a note is being saved. What should the coding helper implement?",
      "options": [
        "Show Saved as soon as the button is pressed",
        "Show Saving for a fixed two-second delay",
        "Show Saving until the actual save result arrives"
      ],
      "answer": 2,
      "explanation": "Following the real operation lets the screen show success or failure at the right time.",
      "optionFeedback": [
        "The save could fail after the tap, so this can report success too early.",
        "A fixed timer can finish before the request, or keep waiting after it finishes.",
        "Following the real operation lets the screen show success or failure at the right time."
      ]
    },
    "analogy": "An AI coding helper wires the Notes app Save button to instructions that add a note.",
    "whyItMatters": "Connect visible controls to useful app behaviour.",
    "takeaway": "JavaScript gives a website instructions for responding to your actions.",
    "terms": [
      {
        "term": "Event",
        "meaning": "Something that happens, such as pressing Save."
      },
      {
        "term": "Function",
        "meaning": "A reusable set of instructions."
      },
      {
        "term": "Event listener",
        "meaning": "Code that waits for an event and runs instructions in response."
      }
    ],
    "visualGuide": [
      "A code editor visibly gains the Save button handler.",
      "A pointer presses Save; the handler line lights up and a new note card slides in.",
      "The preview shows Meeting ideas and a check marks the expected screen change."
    ],
    "oneSentence": "JavaScript gives a website instructions for responding to your actions.",
    "aiPrompt": "Make the Notes app Save button add the typed note to the list. Explain the click handler and test the visible result.",
    "aiUse": "Codex or Claude Code can write the Save-button instructions, inspect the changed file, and run a check that the new note appears.",
    "pictureCaption": "An AI coding helper wires the Notes app Save button to instructions that add a note.",
    "pictureGuide": [
      "Insert a click handler in app.js.",
      "Click Save with Meeting ideas in the input.",
      "Confirm the saved note is displayed."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Identify the instructions that make a screen respond to a click.",
    "aiExample": "Ask a coding helper to make a Show password checkbox reveal and hide the password, then try both states."
  },
  {
    "id": "nodejs",
    "title": "Node.js",
    "chapter": 0,
    "kind": "runtime",
    "tagline": "Node.js runs JavaScript outside a browser to perform computer-side work.",
    "definition": "Node.js is software that runs JavaScript outside a web browser. A notes service can use it to read an allowed file, receive a request, and send back saved records.",
    "steps": [
      "Terminal command starts server.js and a running badge appears. Run the Node.js notes service.",
      "A request card reaches the service; the notes file opens and its record moves into a reply. Handle a notes request and read notes.json.",
      "The app preview receives and displays the returned Meeting ideas record. Send the saved list back."
    ],
    "example": "Codex or Claude Code can build and run a Node.js notes service when the project has the required tools and access.",
    "misconception": "Node.js runs the instructions; it does not automatically create the service or draw a 3D preview. The developer still writes and checks those separate jobs.",
    "code": "import {readFile} from 'node:fs/promises';\nconst notes = await readFile('notes.json', 'utf8');",
    "labels": [
      "Start the service",
      "Read the file",
      "Return the notes"
    ],
    "source": "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
    "questions": [
      {
        "prompt": "You ask Codex to read notes.json with JavaScript outside the page. What needs to be set up?",
        "options": [
          "A browser page that displays the file's name",
          "Node.js plus code that reads the allowed file",
          "A Three.js scene that displays the file's contents"
        ],
        "answer": 1,
        "explanation": "Node.js runs the JavaScript program; its file-reading instructions perform the task.",
        "optionFeedback": [
          "Showing a filename on a page does not run a file-reading program outside the browser.",
          "Node.js runs the JavaScript program; its file-reading instructions perform the task.",
          "Three.js draws graphics. It does not supply the outside-browser runtime for this job."
        ]
      },
      {
        "prompt": "Claude Code’s notes service waits for one file read. What can Node.js often do meanwhile?",
        "options": [
          "Handle other ready work while the file read waits",
          "Wait for the file before handling any other request",
          "Move every calculation onto a separate processor"
        ],
        "answer": 0,
        "explanation": "With a non-blocking file read, Node.js can handle other ready work during the wait.",
        "optionFeedback": [
          "With a non-blocking file read, Node.js can handle other ready work during the wait.",
          "That describes a blocking approach; an asynchronous read can let other work continue.",
          "File waiting and parallel calculations are different. Parallel calculation needs additional setup."
        ]
      }
    ],
    "exam": {
      "prompt": "The Node.js notes reply is correct, but the 3D card stays still. What should you ask the helper to check?",
      "options": [
        "The service's file-reading instructions",
        "The browser's animation and drawing code",
        "The format of the already-correct notes reply"
      ],
      "answer": 1,
      "explanation": "The browser must change the card and draw new frames, separately from receiving notes.",
      "optionFeedback": [
        "The service already returns the expected data; it is not responsible for each drawn frame.",
        "The browser must change the card and draw new frames, separately from receiving notes.",
        "A correct reply supplies data but does not establish that animation frames are updating."
      ]
    },
    "analogy": "The helper builds a JavaScript service that reads saved notes outside the browser.",
    "whyItMatters": "Handle JavaScript service and file work outside the page.",
    "takeaway": "Node.js runs JavaScript outside a browser to perform computer-side work.",
    "terms": [
      {
        "term": "Runtime",
        "meaning": "Software that runs a programming language’s instructions."
      },
      {
        "term": "Request",
        "meaning": "A message asking a program to do a job."
      },
      {
        "term": "Waiting operation",
        "meaning": "Work such as a file read whose result is not ready yet."
      }
    ],
    "visualGuide": [
      "Terminal command starts server.js and a running badge appears.",
      "A request card reaches the service; the notes file opens and its record moves into a reply.",
      "The app preview receives and displays the returned Meeting ideas record."
    ],
    "oneSentence": "Node.js runs JavaScript outside a browser to perform computer-side work.",
    "aiPrompt": "Create a small Node.js service that reads notes.json and returns the saved notes. Explain what runs outside the browser and verify a request.",
    "aiUse": "Codex or Claude Code can build and run a Node.js notes service when the project has the required tools and access.",
    "pictureCaption": "The helper builds a JavaScript service that reads saved notes outside the browser.",
    "pictureGuide": [
      "Run the Node.js notes service.",
      "Handle a notes request and read notes.json.",
      "Send the saved list back."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Explain why JavaScript can run a file-processing job outside a browser.",
    "aiExample": "Ask a coding helper for a Node.js script that lists image files in a folder before you build a gallery."
  },
  {
    "id": "threejs",
    "title": "Three.js",
    "chapter": 0,
    "kind": "avatar",
    "tagline": "Three.js helps JavaScript draw and animate 3D objects in a website.",
    "definition": "Three.js is a JavaScript library for drawing 3D scenes. It supplies tools for shapes, surfaces, lights, and camera views. Changing an object and drawing new frames can make it visibly move.",
    "steps": [
      "A flat note card gains depth, surface styling and the title Meeting ideas. Create a note-card shape with a readable surface.",
      "A camera visibly moves to frame the card; a light changes its surface shading. Place a camera and lights.",
      "The note card continuously turns between front and side views in the live preview. Rotate the card and draw new frames."
    ],
    "example": "Codex or Claude Code can add a Three.js note-card preview and check whether the card actually rotates in the browser.",
    "misconception": "A still 3D scene is not an animation. Three.js controls graphics; a convincing graphic does not prove an AI-generated answer or code change is correct.",
    "code": "noteCard.rotation.y += 0.01;\nrenderer.render(scene, camera);",
    "labels": [
      "Build the 3D card",
      "Choose the view",
      "Animate the card"
    ],
    "source": "https://threejs.org/manual/#en/fundamentals",
    "questions": [
      {
        "prompt": "Codex builds a 3D note card, but it never turns. What should you ask it to verify?",
        "options": [
          "Its pose changes over time and new frames are drawn",
          "Its geometry contains the intended three-dimensional shape",
          "Its material responds to the lights in the scene"
        ],
        "answer": 0,
        "explanation": "Movement needs changing object properties and repeated drawing of the resulting frames.",
        "optionFeedback": [
          "Movement needs changing object properties and repeated drawing of the resulting frames.",
          "Geometry gives the card its shape; a correctly shaped card can still remain motionless.",
          "Lighting can make the surface look convincing without changing its position or rotation."
        ]
      },
      {
        "prompt": "The card moves but important text is off screen. What is a useful next task for Claude Code?",
        "options": [
          "Increase the number of polygons in the card",
          "Adjust the camera and check the smaller-screen view",
          "Increase the light brightness around the card"
        ],
        "answer": 1,
        "explanation": "Camera framing determines what fits in view; checking small screens catches clipping.",
        "optionFeedback": [
          "More polygons can smooth a shape, but do not bring clipped text into the camera's view.",
          "Camera framing determines what fits in view; checking small screens catches clipping.",
          "Brighter lighting does not fix text that lies outside the visible frame."
        ]
      }
    ],
    "exam": {
      "prompt": "You ask a coding helper for Pause in the 3D preview. What demonstrates that it works?",
      "options": [
        "The button label changes to Resume",
        "The scene stays still until Resume is pressed",
        "The card returns to its starting position"
      ],
      "answer": 1,
      "explanation": "A stable scene followed by resumed motion verifies the control's intended behaviour.",
      "optionFeedback": [
        "The label is useful feedback, but does not prove the scene actually stopped changing.",
        "A stable scene followed by resumed motion verifies the control's intended behaviour.",
        "Returning to the start demonstrates resetting, which is different from pausing in place."
      ]
    },
    "analogy": "The helper adds an actual rotating 3D note card to a browser preview.",
    "whyItMatters": "Make 3D previews visibly move and remain usable.",
    "takeaway": "Three.js helps JavaScript draw and animate 3D objects in a website.",
    "terms": [
      {
        "term": "Geometry",
        "meaning": "The shape of a 3D object."
      },
      {
        "term": "Camera",
        "meaning": "The viewpoint used to draw a scene."
      },
      {
        "term": "Frame",
        "meaning": "One drawn picture in an animation."
      }
    ],
    "visualGuide": [
      "A flat note card gains depth, surface styling and the title Meeting ideas.",
      "A camera visibly moves to frame the card; a light changes its surface shading.",
      "The note card continuously turns between front and side views in the live preview."
    ],
    "oneSentence": "Three.js helps JavaScript draw and animate 3D objects in a website.",
    "aiPrompt": "Add a simple readable 3D note card with Three.js. Animate its rotation, include Pause, and check the result on a phone-sized screen.",
    "aiUse": "Codex or Claude Code can add a Three.js note-card preview and check whether the card actually rotates in the browser.",
    "pictureCaption": "The helper adds an actual rotating 3D note card to a browser preview.",
    "pictureGuide": [
      "Create a note-card shape with a readable surface.",
      "Place a camera and lights.",
      "Rotate the card and draw new frames."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Describe what must change between frames for a 3D object to move.",
    "aiExample": "Ask a coding helper for a 3D product preview that turns slowly and stops when you press Pause."
  },
  {
    "id": "react",
    "title": "React",
    "chapter": 0,
    "kind": "components",
    "tagline": "React builds reusable screen pieces and updates them when information changes.",
    "definition": "React is a library for building a screen from reusable components. A NoteCard can show different notes using one layout. When the app’s state changes, React can update the displayed list.",
    "steps": [
      "One NoteCard layout supplies the shape for the first two visible cards.",
      "Meeting ideas is added to the notes state, increasing the count from two to three.",
      "The new state produces a third card. The earlier cards stay in place."
    ],
    "example": "Codex or Claude Code can create a reusable NoteCard and connect it to the notes the screen currently remembers.",
    "misconception": "Showing a note with React does not automatically save it permanently. The app needs a separate storage process if notes must survive closing it.",
    "code": "const [notes, setNotes] = useState([]);\nsetNotes([...notes, {title: 'Meeting ideas'}]);",
    "labels": [
      "Make a reusable card",
      "Change the information",
      "Update the screen"
    ],
    "source": "https://react.dev/learn",
    "questions": [
      {
        "prompt": "You ask Claude Code for the same layout on every note. Which approach fits React?",
        "options": [
          "Maintain a separate copy of the card layout for each note",
          "Pass each note's information into one NoteCard component",
          "Put all note information into the page's style rules"
        ],
        "answer": 1,
        "explanation": "A component reuses the same layout while its supplied information varies.",
        "optionFeedback": [
          "Copies can work, but future layout changes must be repeated and can drift apart.",
          "A component reuses the same layout while its supplied information varies.",
          "Style rules control appearance, rather than providing the note records a component displays."
        ]
      },
      {
        "prompt": "Codex adds a note to storage, but the displayed list stays old. What should it inspect?",
        "options": [
          "Whether the note-card border style was saved",
          "Whether the displayed notes state receives the new data",
          "Whether the stored record has a different file size"
        ],
        "answer": 1,
        "explanation": "React needs updated state or supplied data before its displayed list can change.",
        "optionFeedback": [
          "A border style affects appearance, not the list of notes React is asked to display.",
          "React needs updated state or supplied data before its displayed list can change.",
          "Storage may change successfully while the screen still holds the previous list."
        ]
      }
    ],
    "exam": {
      "prompt": "The new React note appears, but disappears after reopening the app. What needs attention?",
      "options": [
        "How the app saves notes and loads them on reopening",
        "How the note component chooses its border colour",
        "How many times the screen redraws after each click"
      ],
      "answer": 0,
      "explanation": "Temporary React state needs a separate saving and loading process to survive reopening.",
      "optionFeedback": [
        "Temporary React state needs a separate saving and loading process to survive reopening.",
        "Colour changes do not retain note data after the current session ends.",
        "Redrawing the current state does not make it persistent across sessions."
      ]
    },
    "analogy": "The helper reuses a NoteCard component and updates the visible list when note state changes.",
    "whyItMatters": "Reuse note layouts while keeping displayed information current.",
    "takeaway": "React builds reusable screen pieces and updates them when information changes.",
    "terms": [
      {
        "term": "Component",
        "meaning": "A reusable piece of a screen."
      },
      {
        "term": "State",
        "meaning": "The information the screen currently remembers."
      },
      {
        "term": "Rendering",
        "meaning": "Preparing what will appear on screen."
      }
    ],
    "visualGuide": [
      "One NoteCard layout supplies the shape for the first two visible cards.",
      "Meeting ideas is added to the notes state, increasing the count from two to three.",
      "The new state produces a third card. The earlier cards stay in place."
    ],
    "oneSentence": "React builds reusable screen pieces and updates them when information changes.",
    "aiPrompt": "Create one reusable React NoteCard component. Add a new card when the notes state changes, and test that existing cards keep their layout.",
    "aiUse": "Codex or Claude Code can create a reusable NoteCard and connect it to the notes the screen currently remembers.",
    "pictureCaption": "The helper reuses a NoteCard component and updates the visible list when note state changes.",
    "pictureGuide": [
      "Author one NoteCard component.",
      "Add Meeting ideas to the notes state.",
      "Render the new card from changed state."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Distinguish a reusable screen component from the information it displays.",
    "aiExample": "Ask a coding helper to build one reusable ProfileCard, then show three people with that same layout."
  },
  {
    "id": "nextjs",
    "title": "Next.js",
    "chapter": 0,
    "kind": "routes",
    "tagline": "Next.js adds page structure and website tools around React.",
    "definition": "Next.js is a framework built around React. It can organize page addresses and how pages are prepared. In a Notes site, /notes and /settings can lead to different screens.",
    "steps": [
      "The Notes and Settings page files appear under their addresses.",
      "The /settings address moves to its matching page route.",
      "The visible page changes from Notes to Settings, showing its appearance and notes options."
    ],
    "example": "Codex or Claude Code can add the page files, connect navigation, and check that each address opens the intended screen.",
    "misconception": "Next.js uses React and JavaScript; it is not a replacement language. An address existing in a link does not prove the correct page is connected to it.",
    "code": "app/notes/page.jsx → /notes\napp/settings/page.jsx → /settings",
    "labels": [
      "Create the pages",
      "Open an address",
      "Show the right page"
    ],
    "source": "https://nextjs.org/docs",
    "questions": [
      {
        "prompt": "Codex adds a Settings link, but /settings opens Notes. What should it inspect?",
        "options": [
          "The page connected to the /settings route",
          "The spacing between the navigation links",
          "The title of the project in package.json"
        ],
        "answer": 0,
        "explanation": "The route determines which page is prepared for that address. A correctly labelled link can still open the wrong page.",
        "optionFeedback": [
          "The route determines which page is prepared for that address. A correctly labelled link can still open the wrong page.",
          "Spacing can improve navigation appearance, but does not determine the destination page.",
          "A project title is not the mapping from /settings to its screen."
        ]
      },
      {
        "prompt": "Claude Code builds the Settings screen with React. What can Next.js add around it?",
        "options": [
          "A new language used instead of JavaScript",
          "Page routing and structure around React screens",
          "A database that retains every screen's information"
        ],
        "answer": 1,
        "explanation": "Next.js adds website structure, including routes, around React's screen components.",
        "optionFeedback": [
          "Next.js is a framework using React and JavaScript, not a replacement programming language.",
          "Next.js adds website structure, including routes, around React's screen components.",
          "The framework does not automatically provide lasting storage for every piece of screen data."
        ]
      }
    ],
    "exam": {
      "prompt": "The helper says both pages are ready. Which check best supports that claim?",
      "options": [
        "Open both addresses directly and inspect their screens",
        "Check that both link labels appear in the navigation",
        "Check that two appropriately named source files exist"
      ],
      "answer": 0,
      "explanation": "Directly opening both addresses verifies the pages visitors actually receive.",
      "optionFeedback": [
        "Directly opening both addresses verifies the pages visitors actually receive.",
        "A link can be labelled correctly while pointing to a missing or wrong page.",
        "Files are necessary evidence, but their names alone do not verify working routes."
      ]
    },
    "analogy": "The helper organizes a React Notes site into /notes and /settings pages.",
    "whyItMatters": "Give each app page a clear working address.",
    "takeaway": "Next.js adds page structure and website tools around React.",
    "terms": [
      {
        "term": "Framework",
        "meaning": "Tools and a suggested structure for building an app."
      },
      {
        "term": "Route",
        "meaning": "The connection between an address and its page or operation."
      },
      {
        "term": "Page",
        "meaning": "The content shown for a particular website address."
      }
    ],
    "visualGuide": [
      "The Notes and Settings page files appear under their addresses.",
      "The /settings address moves to its matching page route.",
      "The visible page changes from Notes to Settings, showing its appearance and notes options."
    ],
    "oneSentence": "Next.js adds page structure and website tools around React.",
    "aiPrompt": "Add /notes and /settings pages to this Next.js app. Keep the navigation clear, explain the page files, and verify both addresses.",
    "aiUse": "Codex or Claude Code can add the page files, connect navigation, and check that each address opens the intended screen.",
    "pictureCaption": "The helper organizes a React Notes site into /notes and /settings pages.",
    "pictureGuide": [
      "Add Notes and Settings page files.",
      "Navigate the browser to /settings.",
      "Render the Settings screen."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Explain how a page address is connected to a React screen.",
    "aiExample": "Ask a coding helper to add an /account page and make sure opening that address directly shows account settings."
  },
  {
    "id": "typescript",
    "title": "TypeScript",
    "chapter": 0,
    "kind": "types",
    "tagline": "TypeScript checks the kinds of values your code expects before it runs.",
    "definition": "TypeScript adds checks to JavaScript for the kinds of values the code expects. A task record can require a text title and a true-or-false done value. The checker can flag text such as yes where a boolean, meaning true or false, is expected.",
    "steps": [
      "A Task type appears beside a record with title and done fields. Define title as text and done as true/false.",
      "The wrong text value receives a clear type error underline and explanation. Check a record using done:'yes'.",
      "The record changes to done:true, the error disappears and a type-check result passes. Change done to true and rerun the check."
    ],
    "example": "Codex or Claude Code can inspect a type error, change the incorrect value, and rerun the project’s check.",
    "misconception": "A value can have the right type and still be wrong for the task. Incoming information from another program also needs checks while the app runs.",
    "code": "type Task = { title: string; done: boolean };\nconst task: Task = { title: 'Meeting ideas', done: true };",
    "labels": [
      "Declare expected values",
      "Catch the mismatch",
      "Fix and check again"
    ],
    "source": "https://www.typescriptlang.org/docs/",
    "questions": [
      {
        "prompt": "Claude Code sees done:\"yes\" where done must be true or false. What can TypeScript report?",
        "options": [
          "Text was supplied where a boolean was expected",
          "The task's real-world completion status is wrong",
          "The task record has already been saved twice"
        ],
        "answer": 0,
        "explanation": "TypeScript can catch text such as yes where the declared type expects true or false.",
        "optionFeedback": [
          "TypeScript can catch text such as yes where the declared type expects true or false.",
          "The type checker does not observe whether a person completed the actual task.",
          "Duplicate saving is application behaviour; this particular error concerns the value's type."
        ]
      },
      {
        "prompt": "Codex’s code passes a type check, but an outside service sends malformed task data. What is still needed?",
        "options": [
          "Check the received data while the app runs",
          "Repeat the same type check without examining the reply",
          "Mark the received data as the expected type"
        ],
        "answer": 0,
        "explanation": "Runtime validation checks the actual outside message, including missing or malformed values.",
        "optionFeedback": [
          "Runtime validation checks the actual outside message, including missing or malformed values.",
          "Repeating a source-code check does not inspect an unexpected message arriving later.",
          "Declaring or asserting a type does not repair or validate the actual received information."
        ]
      }
    ],
    "exam": {
      "prompt": "The record uses done:true, but the task is unfinished. Does passing TypeScript prove the value is correct?",
      "options": [
        "It checks the value's kind, so the fact still needs checking",
        "It checks the value's kind and therefore confirms the task",
        "It checks that the record was saved and restored correctly"
      ],
      "answer": 0,
      "explanation": "True is a boolean, but it can still be the wrong value for an unfinished task.",
      "optionFeedback": [
        "True is a boolean, but it can still be the wrong value for an unfinished task.",
        "A valid type does not establish that the value accurately describes the real situation.",
        "Saving and restoring are behaviours to test separately; passing types does not verify them."
      ]
    },
    "analogy": "The helper catches done:'yes' where a task record expects a true/false value.",
    "whyItMatters": "Catch mismatched values before running the app.",
    "takeaway": "TypeScript checks the kinds of values your code expects before it runs.",
    "terms": [
      {
        "term": "Type",
        "meaning": "The expected kind of a value, such as text or true/false."
      },
      {
        "term": "Boolean",
        "meaning": "A value that is true or false."
      },
      {
        "term": "Runtime check",
        "meaning": "A check performed while the program is running."
      }
    ],
    "visualGuide": [
      "A Task type appears beside a record with title and done fields.",
      "The wrong text value receives a clear type error underline and explanation.",
      "The record changes to done:true, the error disappears and a type-check result passes."
    ],
    "oneSentence": "TypeScript checks the kinds of values your code expects before it runs.",
    "aiPrompt": "Define a TypeScript Task with title:string and done:boolean. Fix any mismatched values, explain the error, and run the type check.",
    "aiUse": "Codex or Claude Code can inspect a type error, change the incorrect value, and rerun the project’s check.",
    "pictureCaption": "The helper catches done:'yes' where a task record expects a true/false value.",
    "pictureGuide": [
      "Define title as text and done as true/false.",
      "Check a record using done:'yes'.",
      "Change done to true and rerun the check."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Separate checking a value's kind from checking whether the value is true.",
    "aiExample": "Ask a coding helper to flag a price entered as text where the code expects a number, then test incoming form data too."
  },
  {
    "id": "python",
    "title": "Python",
    "chapter": 1,
    "kind": "pipeline",
    "tagline": "Python is a language for writing instructions a computer follows.",
    "definition": "Python is a programming language used for many computer tasks. A script can read a notes file, check its rows, and save clean records. The program follows the instructions its developer writes.",
    "steps": [
      "The terminal runs import_notes.py and CSV rows appear in an input panel. Open notes.csv with the Python script.",
      "Valid rows become note records; the blank row is visibly flagged instead of silently accepted. Convert rows and skip a blank title.",
      "A new JSON file appears with the valid notes and a checked record count. Write imported_notes.json and inspect it."
    ],
    "example": "Codex or Claude Code can write a notes-import script, run it on a small sample, and inspect the saved output.",
    "misconception": "Installing Python does not choose the import rules. A successful command also does not prove every imported record is correct; inspect the useful result.",
    "code": "for row in read_csv(\"notes.csv\"):\n    if row[\"title\"].strip():\n        save_note(row)",
    "labels": [
      "Read the notes file",
      "Follow the instructions",
      "Save the result"
    ],
    "source": "https://docs.python.org/3/tutorial/",
    "questions": [
      {
        "prompt": "You ask Codex to import notes.csv. What must its Python script define?",
        "options": [
          "How to read, validate, and save each input row",
          "How to display the file's name in the interface",
          "How to package the unchanged CSV with the app"
        ],
        "answer": 0,
        "explanation": "The script needs explicit processing rules, including how to handle invalid rows.",
        "optionFeedback": [
          "The script needs explicit processing rules, including how to handle invalid rows.",
          "Displaying the source file's name does not import the records inside it.",
          "Copying the file into a package does not apply the requested import rules."
        ]
      },
      {
        "prompt": "Claude Code’s script finishes without crashing. How should you check the import?",
        "options": [
          "Check whether the process returned a success code",
          "Confirm the expected output file was created",
          "Compare the resulting records with the sample input"
        ],
        "answer": 2,
        "explanation": "Comparing inputs and results checks that the program performed the intended transformation.",
        "optionFeedback": [
          "A successful exit shows no reported process failure, but records may still be missing or wrong.",
          "An output file can exist while containing incomplete or incorrect imported information.",
          "Comparing inputs and results checks that the program performed the intended transformation."
        ]
      }
    ],
    "exam": {
      "prompt": "The importer silently turns blank titles into valid-looking notes. What should you ask the helper to improve?",
      "options": [
        "Count every input row as a completed import",
        "Replace blank titles with an unreported default title",
        "Report or reject blank titles using a tested rule"
      ],
      "answer": 2,
      "explanation": "An explicit rule makes invalid rows visible and gives you a behaviour to test.",
      "optionFeedback": [
        "Counting all rows can hide invalid records instead of handling them correctly.",
        "A default may be an agreed feature, but silently inventing titles changes the source information.",
        "An explicit rule makes invalid rows visible and gives you a behaviour to test."
      ]
    },
    "analogy": "The helper writes a Python script that imports a small notes CSV into clean records.",
    "whyItMatters": "Automate file processing with explicit checked instructions.",
    "takeaway": "Python is a language for writing instructions a computer follows.",
    "terms": [
      {
        "term": "Script",
        "meaning": "A file of instructions the computer can run."
      },
      {
        "term": "CSV",
        "meaning": "A text format representing rows and columns."
      },
      {
        "term": "Record",
        "meaning": "One structured item, such as a note and its details."
      }
    ],
    "visualGuide": [
      "The terminal runs import_notes.py and CSV rows appear in an input panel.",
      "Valid rows become note records; the blank row is visibly flagged instead of silently accepted.",
      "A new JSON file appears with the valid notes and a checked record count."
    ],
    "oneSentence": "Python is a language for writing instructions a computer follows.",
    "aiPrompt": "Write a Python script to import notes.csv. Reject blank titles, save clean records as JSON, and check the output on a small sample.",
    "aiUse": "Codex or Claude Code can write a notes-import script, run it on a small sample, and inspect the saved output.",
    "pictureCaption": "The helper writes a Python script that imports a small notes CSV into clean records.",
    "pictureGuide": [
      "Open notes.csv with the Python script.",
      "Convert rows and skip a blank title.",
      "Write imported_notes.json and inspect it."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Describe a script as explicit instructions and check its useful output.",
    "aiExample": "Ask a coding helper for a Python script that renames a sample of photos, showing proposed names before making changes."
  },
  {
    "id": "fastapi",
    "title": "FastAPI",
    "chapter": 1,
    "kind": "api",
    "tagline": "FastAPI gives Python code an entrance for requests and replies.",
    "definition": "FastAPI is a framework for making APIs with Python. A /notes operation can receive a title, check the expected details, and call code that saves a note. It then returns a result or error.",
    "steps": [
      "The app sends a request containing title:Meeting ideas to a Python route. POST a title to /notes.",
      "The title field passes a check; a blank-title alternative visibly receives an error. Validate the required title and call save_note.",
      "A reply card contains the note id/title and the preview displays it. Send saved-note data back to the app."
    ],
    "example": "Codex or Claude Code can write the route and request checks, while separate application code performs the actual saving.",
    "misconception": "A route and a reply format do not save notes by themselves. The app still needs storage code, meaningful checks, and suitable access rules.",
    "code": "@app.post('/notes')\ndef create_note(request: NoteRequest):\n    return save_note(request.title)",
    "labels": [
      "Send a note request",
      "Check the details",
      "Return a reply"
    ],
    "source": "https://fastapi.tiangolo.com/",
    "questions": [
      {
        "prompt": "Codex creates /notes, but never calls saving code. What is missing?",
        "options": [
          "A clearer success description in the API documentation",
          "A response field containing the submitted title",
          "A call to the code that stores the validated record"
        ],
        "answer": 2,
        "explanation": "The endpoint must connect request handling to the actual saving operation.",
        "optionFeedback": [
          "Documentation can describe saving without any saving operation actually taking place.",
          "Echoing the submitted title proves it was received, not that it was stored.",
          "The endpoint must connect request handling to the actual saving operation."
        ]
      },
      {
        "prompt": "Claude Code’s /notes endpoint receives a blank title. What should a useful implementation do?",
        "options": [
          "Save an empty record and return its new identifier",
          "Return an input error that the visitor can correct",
          "Return a success message without creating a record"
        ],
        "answer": 1,
        "explanation": "Validation should reject the missing required information and explain the correction needed.",
        "optionFeedback": [
          "If a title is required, storing a blank title violates the application's rule.",
          "Validation should reject the missing required information and explain the correction needed.",
          "Reporting success would hide the rejected input and mislead the visitor."
        ]
      }
    ],
    "exam": {
      "prompt": "The request format is correct, but the saved note cannot be retrieved. Where should the helper investigate next?",
      "options": [
        "The rule checking whether the title is text",
        "The response's formatting as structured text",
        "The code storing and later retrieving the record"
      ],
      "answer": 2,
      "explanation": "Tracing the save and read operations checks the missing behaviour behind the endpoint.",
      "optionFeedback": [
        "A title can pass its input check while the later saving operation fails.",
        "A well-formatted reply does not prove information reached lasting storage.",
        "Tracing the save and read operations checks the missing behaviour behind the endpoint."
      ]
    },
    "analogy": "The helper adds a Python /notes entrance that checks a request before saving a note.",
    "whyItMatters": "Let a Python service receive and answer app requests.",
    "takeaway": "FastAPI gives Python code an entrance for requests and replies.",
    "terms": [
      {
        "term": "Endpoint",
        "meaning": "An address for a particular service operation."
      },
      {
        "term": "Validation",
        "meaning": "Checking information against expected rules."
      },
      {
        "term": "JSON",
        "meaning": "A text format for exchanging structured information."
      }
    ],
    "visualGuide": [
      "The app sends a request containing title:Meeting ideas to a Python route.",
      "The title field passes a check; a blank-title alternative visibly receives an error.",
      "A reply card contains the note id/title and the preview displays it."
    ],
    "oneSentence": "FastAPI gives Python code an entrance for requests and replies.",
    "aiPrompt": "Add a FastAPI create-note endpoint that requires a nonblank title. Save valid notes, return clear errors, and test both cases.",
    "aiUse": "Codex or Claude Code can write the route and request checks, while separate application code performs the actual saving.",
    "pictureCaption": "The helper adds a Python /notes entrance that checks a request before saving a note.",
    "pictureGuide": [
      "POST a title to /notes.",
      "Validate the required title and call save_note.",
      "Send saved-note data back to the app."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Explain the difference between handling a request and doing its requested work.",
    "aiExample": "Ask a coding helper to create a Python API that receives feedback, rejects empty messages, and stores accepted ones."
  },
  {
    "id": "api",
    "title": "API",
    "chapter": 1,
    "kind": "api",
    "tagline": "An API defines how one program asks another to do something.",
    "definition": "An API is an agreed interface between programs. It describes supported operations, the details to send, and the replies to expect. A Notes app can use an API to ask a service to save a title.",
    "steps": [
      "The app sends a Create note request toward the notes service.",
      "The service accepts the required title according to the agreed request format.",
      "The saved note ID travels back to the app as the reply."
    ],
    "example": "Codex or Claude Code can connect Save to the documented operation and handle the service’s success or error reply.",
    "misconception": "A well-formatted request can still fail. The app must interpret the actual response rather than assume any reply means the note was saved.",
    "code": "POST /notes\n{title: 'Meeting ideas'}\n→ saved record or a clear error",
    "labels": [
      "Prepare the request",
      "Follow the agreement",
      "Handle the reply"
    ],
    "source": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction",
    "questions": [
      {
        "prompt": "Codex connects Save to an API requiring a title. Why follow the documented message format?",
        "options": [
          "So the app can confirm saving before the reply arrives",
          "So the screen and service can use identical layouts",
          "So the service can interpret the operation and details"
        ],
        "answer": 2,
        "explanation": "The agreed format tells the receiving program how to understand the request.",
        "optionFeedback": [
          "The documented format permits communication, but the actual response still determines success.",
          "Programs can exchange information through an API while having completely different interfaces.",
          "The agreed format tells the receiving program how to understand the request."
        ]
      },
      {
        "prompt": "The API returns Missing title. What should you ask Claude Code to show?",
        "options": [
          "A confirmation that the request reached the service",
          "The note in the list before checking whether it saved",
          "The input error and a way to supply a title"
        ],
        "answer": 2,
        "explanation": "This respects the failed result and helps the visitor send a valid request.",
        "optionFeedback": [
          "Arrival is only part of the process; this reply says the save itself was rejected.",
          "Showing the note as saved would misrepresent the service's actual error response.",
          "This respects the failed result and helps the visitor send a valid request."
        ]
      }
    ],
    "exam": {
      "prompt": "The API supports saving notes but not deleting them. What should the helper do for a Delete feature?",
      "options": [
        "Hide the note on screen while keeping the stored record",
        "Use or add a supported operation that deletes the record",
        "Send the save operation with an empty title"
      ],
      "answer": 1,
      "explanation": "The service needs a real delete operation with appropriate rules for who may use it.",
      "optionFeedback": [
        "Hiding a note locally does not delete the record held by the service.",
        "The service needs a real delete operation with appropriate rules for who may use it.",
        "An undocumented empty-title save may fail or change the record; it is not a delete agreement."
      ]
    },
    "analogy": "The app and its service exchange a notes request and reply using agreed details.",
    "whyItMatters": "Connect app parts using supported requests and honest replies.",
    "takeaway": "An API defines how one program asks another to do something.",
    "terms": [
      {
        "term": "API",
        "meaning": "An agreed way to use another program’s capabilities."
      },
      {
        "term": "Request",
        "meaning": "The message asking for an operation."
      },
      {
        "term": "Response",
        "meaning": "The returned result or reported error."
      }
    ],
    "visualGuide": [
      "The app sends a Create note request toward the notes service.",
      "The service accepts the required title according to the agreed request format.",
      "The saved note ID travels back to the app as the reply."
    ],
    "oneSentence": "An API defines how one program asks another to do something.",
    "aiPrompt": "Connect Save to the documented notes API. Send its required fields and show honest success or error feedback after the response.",
    "aiUse": "Codex or Claude Code can connect Save to the documented operation and handle the service’s success or error reply.",
    "pictureCaption": "The app and its service exchange a notes request and reply using agreed details.",
    "pictureGuide": [
      "Send the supported create-note operation with title.",
      "The service reads the expected message.",
      "Show the saved note or a reported error."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Identify the request and response when two programs communicate.",
    "aiExample": "Ask a coding helper to connect a weather screen to an API, then show a helpful message when the request fails."
  },
  {
    "id": "sdk",
    "title": "SDK",
    "chapter": 1,
    "kind": "sdk",
    "tagline": "An SDK supplies ready-made code for working with a service or platform.",
    "definition": "SDK means software development kit. It is ready-made code and guidance for using a platform. A coding-agent SDK can let a developer’s script start a task and read its result.",
    "steps": [
      "A short script calls a labelled SDK run function with the coding task. A script requests Add a Notes page and test it.",
      "The toolkit's message fields populate and a coding-task request reaches the configured agent. The SDK handles supported request details.",
      "Changed-file and test-result cards arrive; an unavailable-service alternative is shown as an error. Return the agent's result to the script."
    ],
    "example": "The Codex SDK can automate coding tasks. Claude’s Agent SDK can also expose coding-agent capabilities; the interfaces and setup are not identical.",
    "misconception": "An SDK makes a supported system easier to use; it does not remove runtime, access, or service requirements. Installing it does not guarantee a task succeeds.",
    "code": "// Codex SDK example, after setup:\nconst thread = codex.startThread();\nconst result = await thread.run('Add a Notes page and test it.');",
    "labels": [
      "Use a helper function",
      "Prepare the connection",
      "Read the task result"
    ],
    "source": "https://learn.chatgpt.com/docs/codex-sdk",
    "questions": [
      {
        "prompt": "You want a script to ask Codex for a Notes page. Why use a supported SDK?",
        "options": [
          "To run the task without setting up the underlying service",
          "To reuse supported code for starting and reading tasks",
          "To avoid handling failures returned by the service"
        ],
        "answer": 1,
        "explanation": "An SDK packages helper code for supported operations so you need less connection code.",
        "optionFeedback": [
          "The toolkit still relies on the platform and its required setup and access.",
          "An SDK packages helper code for supported operations so you need less connection code.",
          "Convenience code does not make every request succeed; error handling is still necessary."
        ]
      },
      {
        "prompt": "Claude Code helps write an SDK script, but the configured service is unavailable. What should the script do?",
        "options": [
          "Return the last task's result as this task's completion",
          "Treat installing the SDK as completion of the request",
          "Report the failed request and handle it appropriately"
        ],
        "answer": 2,
        "explanation": "The script should represent the actual failed request and offer an appropriate recovery path.",
        "optionFeedback": [
          "An old result is not evidence that the current requested task was performed.",
          "Installation provides the toolkit, not a successful response from an unavailable service.",
          "The script should represent the actual failed request and offer an appropriate recovery path."
        ]
      }
    ],
    "exam": {
      "prompt": "A developer already follows an API directly. What does adding its SDK mainly offer?",
      "options": [
        "A separate service with its own supported operations",
        "Helper code for requests and results the platform supports",
        "A hosting location for the finished application"
      ],
      "answer": 1,
      "explanation": "The SDK reduces repeated connection work while using the platform's existing capabilities.",
      "optionFeedback": [
        "An SDK normally helps use the platform; it does not create an independent replacement service.",
        "The SDK reduces repeated connection work while using the platform's existing capabilities.",
        "A development toolkit and a place to host the resulting website serve different purposes."
      ]
    },
    "analogy": "A ready-made coding-agent SDK starts a coding task from a developer's script.",
    "whyItMatters": "Automate supported coding tasks with reusable platform helpers.",
    "takeaway": "An SDK supplies ready-made code for working with a service or platform.",
    "terms": [
      {
        "term": "SDK",
        "meaning": "A toolkit of code and guidance for developers."
      },
      {
        "term": "Helper function",
        "meaning": "Reusable code handling part of a job."
      },
      {
        "term": "Integration",
        "meaning": "Connecting software so the parts work together."
      }
    ],
    "visualGuide": [
      "A short script calls a labelled SDK run function with the coding task.",
      "The toolkit's message fields populate and a coding-task request reaches the configured agent.",
      "Changed-file and test-result cards arrive; an unavailable-service alternative is shown as an error."
    ],
    "oneSentence": "An SDK supplies ready-made code for working with a service or platform.",
    "aiPrompt": "Show a minimal coding-agent SDK example that asks for a Notes page and tests. Explain its setup and error handling without calling a paid service.",
    "aiUse": "The Codex SDK can automate coding tasks. Claude’s Agent SDK can also expose coding-agent capabilities; the interfaces and setup are not identical.",
    "pictureCaption": "A ready-made coding-agent SDK starts a coding task from a developer's script.",
    "pictureGuide": [
      "A script requests Add a Notes page and test it.",
      "The SDK handles supported request details.",
      "Return the agent's result to the script."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Explain how an SDK helps code use an existing platform.",
    "aiExample": "Ask a coding helper to compare writing a service request directly with using that service's official SDK helper."
  },
  {
    "id": "pytorch",
    "title": "PyTorch",
    "chapter": 1,
    "kind": "network",
    "tagline": "PyTorch supplies tools for training models and using trained models.",
    "definition": "PyTorch is a framework for building, training, and running machine-learning models. Training compares predictions with examples and adjusts learned numbers. A separate demo can classify note text as Bug or Feature.",
    "steps": [
      "In a separate experiment, a model incorrectly predicts Feature for the input Fix Save.",
      "The prediction is compared with the correct Bug label so the mistake can be measured.",
      "Training changes a sample learned number, then a new Save crashes example checks the result."
    ],
    "example": "Codex or Claude Code can help write this experiment’s code. That does not mean the experiment trains the coding assistant’s own model.",
    "misconception": "Training and using a model are different jobs. Good results on practice notes alone do not establish that the classifier handles new notes well.",
    "code": "prediction = model(note_input)\nloss = compare(prediction, correct_label)\nloss.backward()\noptimizer.step()",
    "labels": [
      "Try a labelled example",
      "Measure the error",
      "Adjust and test"
    ],
    "source": "https://pytorch.org/tutorials/beginner/basics/intro.html",
    "questions": [
      {
        "prompt": "Codex’s separate classifier calls Fix Save a Feature instead of Bug. What should training use?",
        "options": [
          "The number of words in the assistant's explanation",
          "The classifier's confidence without the correct label",
          "The correct Bug label compared with the prediction"
        ],
        "answer": 2,
        "explanation": "Comparing prediction and target provides an error signal to guide a training update.",
        "optionFeedback": [
          "Explanation length does not measure the classifier's error on the labelled example.",
          "Confidence alone cannot tell training that this prediction should have been Bug.",
          "Comparing prediction and target provides an error signal to guide a training update."
        ]
      },
      {
        "prompt": "Claude Code’s experiment gets every practice note right. What is the useful next check?",
        "options": [
          "Run the same training examples in a different order",
          "Check labelled examples excluded from training",
          "Increase training time before measuring new examples"
        ],
        "answer": 1,
        "explanation": "Held-out examples test whether learned patterns work beyond the practice data.",
        "optionFeedback": [
          "Reordering familiar examples still measures performance on cases the model practised.",
          "Held-out examples test whether learned patterns work beyond the practice data.",
          "More training might help or overfit; new examples are needed to measure general usefulness."
        ]
      }
    ],
    "exam": {
      "prompt": "The helper edits your project files to add PyTorch training code for your classifier. What has it actually changed?",
      "options": [
        "The project's training instructions in its source files",
        "The separate classifier's already-trained weight files",
        "The coding assistant's underlying learned settings"
      ],
      "answer": 0,
      "explanation": "The stated action is a file edit; the separate training process must run to update model weights.",
      "optionFeedback": [
        "The stated action is a file edit; the separate training process must run to update model weights.",
        "Writing training code does not itself execute training or update the classifier's weights.",
        "Editing your experiment is not training the model that powers the coding assistant."
      ]
    },
    "analogy": "A coding helper writes a separate training experiment that classifies note text as Bug or Feature.",
    "whyItMatters": "Understand a separate model experiment and its checks.",
    "takeaway": "PyTorch supplies tools for training models and using trained models.",
    "terms": [
      {
        "term": "Training",
        "meaning": "Adjusting a model with examples and feedback."
      },
      {
        "term": "Loss",
        "meaning": "A number measuring a training mistake."
      },
      {
        "term": "Held-out example",
        "meaning": "An example reserved for checking unfamiliar cases."
      }
    ],
    "visualGuide": [
      "In a separate experiment, a model incorrectly predicts Feature for the input Fix Save.",
      "The prediction is compared with the correct Bug label so the mistake can be measured.",
      "Training changes a sample learned number, then a new Save crashes example checks the result."
    ],
    "oneSentence": "PyTorch supplies tools for training models and using trained models.",
    "aiPrompt": "Write a small PyTorch Bug-or-Feature note-classifier example. Explain training feedback and test on held-out examples; do not claim to retrain the coding assistant.",
    "aiUse": "Codex or Claude Code can help write this experiment’s code. That does not mean the experiment trains the coding assistant’s own model.",
    "pictureCaption": "A coding helper writes a separate training experiment that classifies note text as Bug or Feature.",
    "pictureGuide": [
      "A demo model predicts Feature for Fix Save.",
      "Compare the prediction with Bug.",
      "Training updates learned numbers, then tries a held-out note."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Describe training as comparing examples and adjusting a model's learned numbers.",
    "aiExample": "Ask a coding helper to build a small PyTorch experiment that learns to label support requests as Bug or Feature."
  },
  {
    "id": "ollama",
    "title": "Ollama",
    "chapter": 2,
    "kind": "local",
    "tagline": "Ollama runs supported downloaded models on the computer where it is installed.",
    "definition": "Ollama is software for running supported AI models on your own computer. After downloading a model, your Notes app can send it a request through a local service. The chosen model needs suitable computing resources.",
    "steps": [
      "A laptop's software window shows the model download completing, without a physical cartridge. Download a supported model with installed Ollama.",
      "Selected notes move into a request aimed at localhost on the same computer. The Notes app sends a summarizing request to the local service.",
      "The app displays the returned summary; memory/resource requirements remain visible. Return a note summary to the app."
    ],
    "example": "Codex or Claude Code can help integrate your app with that separate local service. This does not say their own coding model runs through Ollama.",
    "misconception": "Publishing the website does not publish Ollama on your laptop. Other devices need a deliberately configured connection; local models still need enough memory and speed.",
    "code": "Selected notes → local Ollama service → summary\nYour app feature and your coding helper are separate systems.",
    "labels": [
      "Prepare the local model",
      "Call it from the app",
      "Use the local reply"
    ],
    "source": "https://docs.ollama.com/api/introduction",
    "questions": [
      {
        "prompt": "You ask Codex to add an Ollama summary feature. What must the app actually reach?",
        "options": [
          "A downloaded model file with no running service",
          "A running Ollama service with the selected model",
          "The website's static folder containing its screen files"
        ],
        "answer": 1,
        "explanation": "The app needs a reachable running service that can process requests with the model.",
        "optionFeedback": [
          "Model files are needed, but an active compatible runtime must load and use them.",
          "The app needs a reachable running service that can process requests with the model.",
          "Serving the interface files does not itself execute a separate local language model."
        ]
      },
      {
        "prompt": "Claude Code deploys the website, but Ollama runs only on your laptop. What follows?",
        "options": [
          "The laptop model remains a separate local service",
          "The model was included with the website's screen files",
          "Visitors connect to your laptop through their localhost"
        ],
        "answer": 0,
        "explanation": "Publishing website files does not move or expose the separate Ollama service automatically.",
        "optionFeedback": [
          "Publishing website files does not move or expose the separate Ollama service automatically.",
          "A website deployment does not normally bundle and run a laptop's active model process.",
          "Localhost points to the visitor's own device, not to the developer's laptop."
        ]
      }
    ],
    "exam": {
      "prompt": "The optional model is too large for the laptop’s resources. What should the helper investigate?",
      "options": [
        "A smaller compatible model and clear failure handling",
        "A larger context request for the same model",
        "A new website build without changing the model setup"
      ],
      "answer": 0,
      "explanation": "A suitable model and explicit unavailable handling address the practical resource limitation.",
      "optionFeedback": [
        "A suitable model and explicit unavailable handling address the practical resource limitation.",
        "Asking for more working context may increase resource demands rather than resolve them.",
        "Rebuilding the interface does not change the laptop resources available to the local model."
      ]
    },
    "analogy": "The helper integrates a separately installed local model into the user's Notes app.",
    "whyItMatters": "Connect an optional local model feature without confusing systems.",
    "takeaway": "Ollama runs supported downloaded models on the computer where it is installed.",
    "terms": [
      {
        "term": "Local",
        "meaning": "Running on this computer rather than a remote service."
      },
      {
        "term": "Model files",
        "meaning": "Software files containing learned settings and related setup."
      },
      {
        "term": "Service",
        "meaning": "A running program that responds to other programs."
      }
    ],
    "visualGuide": [
      "A laptop's software window shows the model download completing, without a physical cartridge.",
      "Selected notes move into a request aimed at localhost on the same computer.",
      "The app displays the returned summary; memory/resource requirements remain visible."
    ],
    "oneSentence": "Ollama runs supported downloaded models on the computer where it is installed.",
    "aiPrompt": "Add an optional Notes summary feature using a separately running Ollama service. Explain setup, local connection limits, and errors without changing the coding assistant’s model.",
    "aiUse": "Codex or Claude Code can help integrate your app with that separate local service. This does not say their own coding model runs through Ollama.",
    "pictureCaption": "The helper integrates a separately installed local model into the user's Notes app.",
    "pictureGuide": [
      "Download a supported model with installed Ollama.",
      "The Notes app sends a summarizing request to the local service.",
      "Return a note summary to the app."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Explain what an app needs to use a model running on your computer.",
    "aiExample": "Ask a coding helper to connect a draft-summary feature to a compatible local model and show an honest unavailable message when it stops."
  },
  {
    "id": "llm",
    "title": "LLM",
    "chapter": 2,
    "kind": "predict",
    "tagline": "An LLM generates language and code from learned text patterns.",
    "definition": "LLM means large language model. It learns patterns during training and uses them to generate text, including code, one piece at a time. It is the text-generating part of a coding assistant; other software gives the assistant tools to read or edit files. A convincing answer can still be wrong.",
    "steps": [
      "A prompt card and app.js excerpt enter the model's input panel. Supply Add a Save button and relevant app code.",
      "Readable code lines are typed steadily into a draft panel. Generate a proposed code change piece by piece.",
      "The draft becomes a proposed diff beside an actual Save-button test result. Review and test the generated change."
    ],
    "example": "In Codex or Claude Code, a model proposes what to do while the surrounding tools read files, apply changes, and run checks.",
    "misconception": "Generated code is not automatically applied or verified. A model’s wording does not prove that it inspected a file or ran a command.",
    "code": "Request + useful code → generated proposal\nTools apply files and run checks separately.",
    "labels": [
      "Give a clear request",
      "Draft the text",
      "Check the proposal"
    ],
    "source": "https://code.claude.com/docs/en/how-claude-code-works",
    "questions": [
      {
        "prompt": "Codex drafts a convincing Save-handler patch. What does the draft alone establish?",
        "options": [
          "The project file now contains the proposed change",
          "The changed app passed its relevant checks",
          "The model produced text proposing a change"
        ],
        "answer": 2,
        "explanation": "Generating a proposed patch is text generation. Applying and verifying it are separate steps.",
        "optionFeedback": [
          "A proposal alone does not show that a file-editing tool applied it.",
          "A draft is not a test result; the relevant checks must actually run.",
          "Generating a proposed patch is text generation. Applying and verifying it are separate steps."
        ]
      },
      {
        "prompt": "Claude Code claims it read app.js, but gives no file-based details. What is a useful request?",
        "options": [
          "Ask for a longer explanation using the filename alone",
          "Ask it to read the file and point to relevant contents",
          "Ask it to repeat the summary in simpler wording"
        ],
        "answer": 1,
        "explanation": "Reading the file grounds the explanation in the project rather than plausible language.",
        "optionFeedback": [
          "Extra detail can still be a guess if the explanation is not based on the actual file.",
          "Reading the file grounds the explanation in the project rather than plausible language.",
          "Simpler wording may improve readability, but does not establish that the file was inspected."
        ]
      }
    ],
    "exam": {
      "prompt": "The proposed Save code looks right but fails a real check. What should happen next?",
      "options": [
        "Keep the proposal and rewrite its comments",
        "Use the failing result to revise and check the code",
        "Accept the proposal after a second visual reading"
      ],
      "answer": 1,
      "explanation": "The failure supplies evidence for a targeted correction and a fresh verification.",
      "optionFeedback": [
        "Comments can explain code, but changing them does not repair observed behaviour.",
        "The failure supplies evidence for a targeted correction and a fresh verification.",
        "Another reading can help diagnose the issue, but cannot override the failed behaviour check."
      ]
    },
    "analogy": "The language model drafts a Save-button change from a plain-language request.",
    "whyItMatters": "Separate generated proposals from applied and verified work.",
    "takeaway": "An LLM generates language and code from learned text patterns.",
    "terms": [
      {
        "term": "LLM",
        "meaning": "A trained model that generates and works with language."
      },
      {
        "term": "Prompt",
        "meaning": "Instructions and information supplied to the model."
      },
      {
        "term": "Proposal",
        "meaning": "A suggested change that still needs application and checking."
      }
    ],
    "visualGuide": [
      "A prompt card and app.js excerpt enter the model's input panel.",
      "Readable code lines are typed steadily into a draft panel.",
      "The draft becomes a proposed diff beside an actual Save-button test result."
    ],
    "oneSentence": "An LLM generates language and code from learned text patterns.",
    "aiPrompt": "Explain the current Save code, then propose a small fix. Separate your proposed text from the files you actually edit and the checks you actually run.",
    "aiUse": "In Codex or Claude Code, a model proposes what to do while the surrounding tools read files, apply changes, and run checks.",
    "pictureCaption": "The language model drafts a Save-button change from a plain-language request.",
    "pictureGuide": [
      "Supply Add a Save button and relevant app code.",
      "Generate a proposed code change piece by piece.",
      "Review and test the generated change."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Distinguish text a model generates from actions a coding tool performs.",
    "aiExample": "Ask a coding helper to explain a confusing error, then compare its explanation with the actual error message and code."
  },
  {
    "id": "tokens",
    "title": "Tokens",
    "chapter": 2,
    "kind": "tokens",
    "tagline": "Tokens are the smaller text pieces a model processes and counts.",
    "definition": "Tokens are units a text model uses to process language and code. A piece might be a word, part of a word, or punctuation. A coding request’s word count therefore does not determine its exact token count.",
    "steps": [
      "The example request appears one text piece at a time.",
      "The pieces move apart so you can see five illustrative chunks, including punctuation.",
      "Each piece receives a sample number ID. Real splits and IDs depend on the model."
    ],
    "example": "When working with Codex or Claude Code, concise relevant code and instructions can use the available text space more effectively.",
    "misconception": "The five displayed pieces and their number labels are a teaching example, not a real tokenizer result. Different models can split identical text differently.",
    "code": "Illustrative: 'Add a Save button.'\n→ ['Add', 'a', 'Save', 'button', '.']\nActual token splits depend on the model.",
    "labels": [
      "Start with a request",
      "Split the text",
      "Count the pieces"
    ],
    "source": "https://huggingface.co/learn/llm-course/chapter2/4",
    "questions": [
      {
        "prompt": "Your Codex request has four words. Does that prove it uses exactly four tokens?",
        "options": [
          "Yes, spaces set the token boundaries for every model",
          "No, words and punctuation may split into smaller pieces",
          "Yes, code and ordinary text use the same word count"
        ],
        "answer": 1,
        "explanation": "The relevant tokenizer determines the pieces, so four words need not mean four tokens.",
        "optionFeedback": [
          "A tokenizer can divide inside a word; spaces are not a universal token boundary rule.",
          "The relevant tokenizer determines the pieces, so four words need not mean four tokens.",
          "Code and text are both tokenized; counting their words does not give an exact token total."
        ]
      },
      {
        "prompt": "Claude Code receives a long log. Which change can reduce unnecessary text usage?",
        "options": [
          "Send only the phrase It failed, without the error",
          "Paste the full log a second time for emphasis",
          "Keep the relevant error and remove repeated noise"
        ],
        "answer": 2,
        "explanation": "A focused excerpt preserves useful evidence while reducing unnecessary input.",
        "optionFeedback": [
          "This saves space but removes the evidence needed to investigate the failure.",
          "Repeating the same log uses additional space without adding new evidence.",
          "A focused excerpt preserves useful evidence while reducing unnecessary input."
        ]
      }
    ],
    "exam": {
      "prompt": "Two models count the same Save request differently. What should you conclude?",
      "options": [
        "One of them must have counted the app's files instead",
        "A higher token count means the request is harder",
        "Their tokenizers may divide the same text differently"
      ],
      "answer": 2,
      "explanation": "Each model's tokenization rules can produce a different number of pieces from identical text.",
      "optionFeedback": [
        "Token counts concern the supplied content, not a count of project files.",
        "Different splitting can change the count without changing the task's difficulty.",
        "Each model's tokenization rules can produce a different number of pieces from identical text."
      ]
    },
    "analogy": "The coding request Add a Save button. is divided into illustrative model text pieces.",
    "whyItMatters": "Understand text-piece limits when supplying code and instructions.",
    "takeaway": "Tokens are the smaller text pieces a model processes and counts.",
    "terms": [
      {
        "term": "Token",
        "meaning": "One text unit a model processes."
      },
      {
        "term": "Tokenizer",
        "meaning": "A system that divides text into tokens and number labels."
      },
      {
        "term": "Token count",
        "meaning": "The number of token pieces under a particular splitting system."
      }
    ],
    "visualGuide": [
      "The example request appears one text piece at a time.",
      "The pieces move apart so you can see five illustrative chunks, including punctuation.",
      "Each piece receives a sample number ID. Real splits and IDs depend on the model."
    ],
    "oneSentence": "Tokens are the smaller text pieces a model processes and counts.",
    "aiPrompt": "Explain tokens using the request Add a Save button. Label the split as illustrative and explain why exact counts depend on the model.",
    "aiUse": "When working with Codex or Claude Code, concise relevant code and instructions can use the available text space more effectively.",
    "pictureCaption": "The coding request Add a Save button. is divided into illustrative model text pieces.",
    "pictureGuide": [
      "Type Add a Save button.",
      "Separate the sentence into Add / a / Save / button / .",
      "Assign illustrative number labels and show five pieces."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Explain why a word count is not an exact model token count.",
    "aiExample": "Ask a coding helper to keep the useful error lines from a long build log while removing repeated noise."
  },
  {
    "id": "context",
    "title": "Context windows",
    "chapter": 2,
    "kind": "context",
    "tagline": "A context window is limited working space for one model request.",
    "definition": "A context window is the limited working space a model can use for a request. Your instructions, messages, file excerpts, and tool results can share that space. The model measures this content in tokens, small pieces of text. Generated output also uses tokens and has a limit; exact input and output limits depend on the model and service.",
    "steps": [
      "The task enters a box representing the model's limited working space.",
      "The relevant app.js file and Save test enter the same box.",
      "The proposed change enters the space reserved for the reply. Long logs also consume this limited space."
    ],
    "example": "Give Codex or Claude Code the current task, relevant app code, and the useful test failure rather than assuming all past information is automatically available.",
    "misconception": "Saved conversation history is not guaranteed permanent model memory or automatically included in every request. More input does not guarantee a better result.",
    "code": "Useful task + relevant files + error evidence + response room\nKeep the supplied information within the supported limit.",
    "labels": [
      "Keep the task",
      "Add useful evidence",
      "Leave reply space"
    ],
    "source": "https://huggingface.co/docs/transformers/llm_tutorial",
    "questions": [
      {
        "prompt": "Codex needs to fix Save. Which context is most useful first?",
        "options": [
          "The whole deployment log from an unrelated earlier build",
          "A screenshot of the homepage before the failure",
          "The task, current Save code, and observed failure"
        ],
        "answer": 2,
        "explanation": "Current instructions, code, and observed evidence directly support investigation of the requested fix.",
        "optionFeedback": [
          "Unrelated history can occupy space without explaining the current failure.",
          "A previous homepage image may help appearance work, but does not explain the failing Save path.",
          "Current instructions, code, and observed evidence directly support investigation of the requested fix."
        ]
      },
      {
        "prompt": "Claude Code’s working space is crowded by repeated logs. What should you try?",
        "options": [
          "Keep the relevant error and remove redundant material",
          "Remove the failure details but keep every normal log line",
          "Add every project file without selecting relevant sections"
        ],
        "answer": 0,
        "explanation": "Selective context leaves room for the information and response that matter to the task.",
        "optionFeedback": [
          "Selective context leaves room for the information and response that matter to the task.",
          "The failure details are the useful part; dropping them makes diagnosis harder.",
          "More volume can crowd the limited space rather than make the relevant evidence clearer."
        ]
      }
    ],
    "exam": {
      "prompt": "A new coding request omits an important earlier decision. What is a reasonable step?",
      "options": [
        "Retrieve the decision and include it in the new request",
        "Ask for the answer again without supplying the decision",
        "Add unrelated examples to make the request longer"
      ],
      "answer": 0,
      "explanation": "An omitted detail can guide the next response once it is retrieved and supplied.",
      "optionFeedback": [
        "An omitted detail can guide the next response once it is retrieved and supplied.",
        "Repeating the question does not ensure the missing decision becomes available.",
        "Unrelated examples consume space while leaving the necessary decision absent."
      ]
    },
    "analogy": "A coding helper receives the current task, relevant app file and failing test within limited working space.",
    "whyItMatters": "Give the helper the relevant evidence it can use.",
    "takeaway": "A context window is limited working space for one model request.",
    "terms": [
      {
        "term": "Context",
        "meaning": "Information available to the model for this request."
      },
      {
        "term": "Context window",
        "meaning": "The limit on the amount of supplied information it can use."
      },
      {
        "term": "Compaction",
        "meaning": "Summarizing earlier information to make room for continuing work."
      }
    ],
    "visualGuide": [
      "The task enters a box representing the model's limited working space.",
      "The relevant app.js file and Save test enter the same box.",
      "The proposed change enters the space reserved for the reply. Long logs also consume this limited space."
    ],
    "oneSentence": "A context window is limited working space for one model request.",
    "aiPrompt": "Diagnose the Save failure using app.js and this test error. Read the relevant files, ignore unrelated logs, and state what evidence supports your fix.",
    "aiUse": "Give Codex or Claude Code the current task, relevant app code, and the useful test failure rather than assuming all past information is automatically available.",
    "pictureCaption": "A coding helper receives the current task, relevant app file and failing test within limited working space.",
    "pictureGuide": [
      "Place Fix Save and its instructions in working space.",
      "Add app.js and the failing Save test.",
      "Keep space for the proposed change."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Choose the current evidence a model needs for a specific task.",
    "aiExample": "When asking a coding helper to fix a login error, supply the failing step, the exact error, and the relevant files."
  },
  {
    "id": "inference",
    "title": "Inference",
    "chapter": 2,
    "kind": "network",
    "tagline": "Inference uses a trained model’s existing settings to produce a new result.",
    "definition": "Inference is using a model after training. A new coding request produces a response from the model’s existing learned settings. Ordinary generation does not normally update those settings permanently.",
    "steps": [
      "A new Add a Save button request enters an already-trained model.",
      "The model calculates using its existing numerical settings; the displayed numbers stay fixed.",
      "A new code draft comes out. It still needs review and testing."
    ],
    "example": "Asking Codex or Claude Code for another Save proposal uses model inference; applying files and checking the app are separate tool actions.",
    "misconception": "Another request can change the supplied context and the reply without changing model weights. A fresh answer still needs evidence and useful checks.",
    "code": "Already-trained model + new coding request → new proposal\nThe ordinary request does not run a training update.",
    "labels": [
      "Send a new task",
      "Use learned settings",
      "Receive a proposal"
    ],
    "source": "https://pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html",
    "questions": [
      {
        "prompt": "Codex generates a new Save proposal. Which part is inference?",
        "options": [
          "Updating the model's learned settings with practice examples",
          "Using the trained model to generate the proposal",
          "Recording the applied change in the project's history"
        ],
        "answer": 1,
        "explanation": "Inference applies the trained model to the supplied input to produce a result.",
        "optionFeedback": [
          "Updating learned settings is training, rather than ordinary generation from fixed settings.",
          "Inference applies the trained model to the supplied input to produce a result.",
          "Recording project history is a Git action, separate from the model generating a proposal."
        ]
      },
      {
        "prompt": "You correct Claude Code’s proposal and ask again. What can change without retraining?",
        "options": [
          "The request's context and the resulting response",
          "The model's learned settings through a training update",
          "The saved source file before any editing action"
        ],
        "answer": 0,
        "explanation": "Your correction supplies new context that can guide another inference response.",
        "optionFeedback": [
          "Your correction supplies new context that can guide another inference response.",
          "A new prompt does not by itself run a separate process that updates learned settings.",
          "A revised response can still be only text until a tool or person applies the edit."
        ]
      }
    ],
    "exam": {
      "prompt": "The helper produced a new code draft, but the app is unchanged. What is still needed?",
      "options": [
        "Generate the same proposal again with clearer wording",
        "Record the proposal in a new conversation message",
        "Apply the intended file edit and check the app"
      ],
      "answer": 2,
      "explanation": "Editing and verification turn the proposed solution into a checked change in the app.",
      "optionFeedback": [
        "Another generated draft remains a proposal unless it is applied to the project.",
        "Conversation history can retain the proposal without changing the application's source.",
        "Editing and verification turn the proposed solution into a checked change in the app."
      ]
    },
    "analogy": "An already-trained model produces a new proposed code change without updating its learned numbers.",
    "whyItMatters": "Distinguish ordinary model use from permanent training changes.",
    "takeaway": "Inference uses a trained model’s existing settings to produce a new result.",
    "terms": [
      {
        "term": "Inference",
        "meaning": "Using a trained model to calculate a new result."
      },
      {
        "term": "Weights",
        "meaning": "Learned numbers used in the model’s calculations."
      },
      {
        "term": "Training",
        "meaning": "A separate process that adjusts learned settings."
      }
    ],
    "visualGuide": [
      "A new Add a Save button request enters an already-trained model.",
      "The model calculates using its existing numerical settings; the displayed numbers stay fixed.",
      "A new code draft comes out. It still needs review and testing."
    ],
    "oneSentence": "Inference uses a trained model’s existing settings to produce a new result.",
    "aiPrompt": "Propose a fix for this Save handler. Explain why generating this reply uses a trained model rather than automatically training it on my project.",
    "aiUse": "Asking Codex or Claude Code for another Save proposal uses model inference; applying files and checking the app are separate tool actions.",
    "pictureCaption": "An already-trained model produces a new proposed code change without updating its learned numbers.",
    "pictureGuide": [
      "Supply Add a Save button to a trained model.",
      "Calculate a response with existing numbers.",
      "Return a fresh code draft."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Distinguish using a trained model from training or editing files.",
    "aiExample": "Ask a coding helper for two alternative error messages; generating each new suggestion is inference."
  },
  {
    "id": "rag",
    "title": "RAG",
    "chapter": 3,
    "kind": "rag",
    "tagline": "RAG retrieves useful information and supplies it before generating a reply.",
    "definition": "RAG means retrieval-augmented generation: look up useful information, then give it to a model alongside the question. A project explanation can use the actual storage documentation instead of relying only on patterns the model learned earlier.",
    "steps": [
      "A search scans project documents and selects the Storage document.",
      "The relevant passage, Saved in browser storage, enters the explanation with its source filename.",
      "The answer appears together with the supporting storage.md reference."
    ],
    "example": "Codex or Claude Code can inspect relevant files before answering. This also explains a retrieval feature they can help build, without claiming every internal search uses a vector database.",
    "misconception": "Retrieval does not retrain the model or guarantee a correct reply. A found passage can be outdated, unrelated, or misinterpreted; check its support for the claim.",
    "code": "Find relevant project passage\n→ supply it with the question\n→ generate an answer linked to its source",
    "labels": [
      "Find relevant information",
      "Supply the source",
      "Answer with evidence"
    ],
    "source": "https://huggingface.co/docs/transformers/model_doc/rag",
    "questions": [
      {
        "prompt": "You ask Codex where Save stores notes. What is a useful evidence-based approach?",
        "options": [
          "Infer the storage location from the Save function's name",
          "Use the storage pattern from a different sample app",
          "Read relevant project code and documentation first"
        ],
        "answer": 2,
        "explanation": "Retrieving the actual evidence lets the model base its answer on this project's implementation.",
        "optionFeedback": [
          "A function's name is a clue, but does not establish where this implementation saves data.",
          "Another app's design may differ from the current project and cannot establish its behaviour.",
          "Retrieving the actual evidence lets the model base its answer on this project's implementation."
        ]
      },
      {
        "prompt": "Claude Code cites docs/storage.md, but the file describes a different app version. What should happen?",
        "options": [
          "Use the document because its filename is relevant",
          "Use the cited passage without checking its version",
          "Check current code and qualify or correct the answer"
        ],
        "answer": 2,
        "explanation": "Checking current evidence resolves the mismatch and prevents an outdated source from misleading the learner.",
        "optionFeedback": [
          "A relevant filename does not make outdated contents accurate for the current application.",
          "The passage's version matters when implementation has changed.",
          "Checking current evidence resolves the mismatch and prevents an outdated source from misleading the learner."
        ]
      }
    ],
    "exam": {
      "prompt": "The project’s storage implementation changes. How can a retrieval-based helper use that update?",
      "options": [
        "Continue using the previously retrieved passage",
        "Update the answer's wording while keeping the old evidence",
        "Read or index the updated source for later retrieval"
      ],
      "answer": 2,
      "explanation": "The retrieval process needs access to current information before it can supply that evidence.",
      "optionFeedback": [
        "The old passage may no longer describe the implementation after the change.",
        "New wording cannot make outdated evidence support a claim about the new code.",
        "The retrieval process needs access to current information before it can supply that evidence."
      ]
    },
    "analogy": "A coding helper looks up the project's storage documentation before explaining how Save works.",
    "whyItMatters": "Ground project explanations in actual retrieved information.",
    "takeaway": "RAG retrieves useful information and supplies it before generating a reply.",
    "terms": [
      {
        "term": "Retrieval",
        "meaning": "Finding and bringing back useful information."
      },
      {
        "term": "Source",
        "meaning": "The file or information supporting a claim."
      },
      {
        "term": "RAG",
        "meaning": "Using retrieved information when generating a reply."
      }
    ],
    "visualGuide": [
      "A search scans project documents and selects the Storage document.",
      "The relevant passage, Saved in browser storage, enters the explanation with its source filename.",
      "The answer appears together with the supporting storage.md reference."
    ],
    "oneSentence": "RAG retrieves useful information and supplies it before generating a reply.",
    "aiPrompt": "Explain how Save works by inspecting the relevant code and docs/storage.md. Cite the actual supporting file and distinguish evidence from assumptions.",
    "aiUse": "Codex or Claude Code can inspect relevant files before answering. This also explains a retrieval feature they can help build, without claiming every internal search uses a vector database.",
    "pictureCaption": "A coding helper looks up the project's storage documentation before explaining how Save works.",
    "pictureGuide": [
      "Search for Save storage behaviour.",
      "Put the documented storage passage beside the question.",
      "Explain Save and link to the supporting file."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Explain how looking up relevant information can ground a generated answer.",
    "aiExample": "Ask a coding helper to locate the project's installation instructions before explaining how to start it."
  },
  {
    "id": "embeddings",
    "title": "Embeddings",
    "chapter": 3,
    "kind": "vectors",
    "tagline": "Embeddings represent content with numbers that help compare related meanings.",
    "definition": "An embedding is a list of numbers representing content such as note text. Software compares these lists to find related meanings. A search for repair Save can match a note saying fix Save button.",
    "steps": [
      "Text is represented as numbers; the simplified map places a Save note apart from a layout note.",
      "The query repair Save moves near Fix Save button because their meanings are related.",
      "The nearby Save note becomes a candidate match. The map is a teaching sketch, not real model distances."
    ],
    "example": "Codex or Claude Code can help build this optional meaning-based search feature. This does not assume their own file search uses the same mechanism.",
    "misconception": "Similarity is a useful lead, not proof that a result satisfies every condition. The displayed short number lists are simplified examples.",
    "code": "embed('repair Save') ↔ embed('fix Save button')\nCompare compatible representations; check the returned note.",
    "labels": [
      "Represent the text",
      "Compare meanings",
      "Show a candidate match"
    ],
    "source": "https://www.sbert.net/docs/sentence_transformer/usage/semantic_textual_similarity.html",
    "questions": [
      {
        "prompt": "You ask Codex to match repair Save with fix Save button. Why consider embeddings?",
        "options": [
          "They can compare meaning across different wording",
          "They require the query to contain the exact stored words",
          "They produce the final written explanation by themselves"
        ],
        "answer": 0,
        "explanation": "Comparable embeddings can place differently worded but related content near each other.",
        "optionFeedback": [
          "Comparable embeddings can place differently worded but related content near each other.",
          "Exact wording is an approach for literal matching; embeddings are useful for related meanings too.",
          "Embeddings represent content as numbers; a separate process produces a written answer."
        ]
      },
      {
        "prompt": "Claude Code’s semantic search returns a layout note that is not about Save. What should it check?",
        "options": [
          "Whether the top score is displayed in a larger font",
          "Which candidates match and how similarity is applied",
          "Whether the result title can be renamed to mention Save"
        ],
        "answer": 1,
        "explanation": "Inspecting the actual candidates reveals whether the representation and search meet the request.",
        "optionFeedback": [
          "Making the score more prominent does not improve the relevance of the underlying content.",
          "Inspecting the actual candidates reveals whether the representation and search meet the request.",
          "Renaming a result does not change what its original contents are about."
        ]
      }
    ],
    "exam": {
      "prompt": "Stored note embeddings use one model, but the query uses an incompatible representation. What should the helper fix?",
      "options": [
        "Use compatible representations for queries and stored text",
        "Sort incompatible number lists by their first value",
        "Pad each number list so their lengths look identical"
      ],
      "answer": 0,
      "explanation": "The numbers must use compatible meanings. Using the same embedding model for queries and stored text is a common approach.",
      "optionFeedback": [
        "The numbers must use compatible meanings. Using the same embedding model for queries and stored text is a common approach.",
        "One number from an incompatible representation cannot establish a meaningful content match.",
        "Matching lengths alone cannot make numbers from different representation systems comparable."
      ]
    },
    "analogy": "The helper builds meaning-based note search matching repair Save with fix Save button.",
    "whyItMatters": "Find related notes even when their wording differs.",
    "takeaway": "Embeddings represent content with numbers that help compare related meanings.",
    "terms": [
      {
        "term": "Embedding",
        "meaning": "A number-list representation of content."
      },
      {
        "term": "Similarity",
        "meaning": "How closely two representations match."
      },
      {
        "term": "Compatible representation",
        "meaning": "Number lists made in a form that can meaningfully be compared."
      }
    ],
    "visualGuide": [
      "Text is represented as numbers; the simplified map places a Save note apart from a layout note.",
      "The query repair Save moves near Fix Save button because their meanings are related.",
      "The nearby Save note becomes a candidate match. The map is a teaching sketch, not real model distances."
    ],
    "oneSentence": "Embeddings represent content with numbers that help compare related meanings.",
    "aiPrompt": "Design meaning-based Notes search so repair Save can match fix Save button. Explain embeddings, use compatible representations, and check imperfect matches.",
    "aiUse": "Codex or Claude Code can help build this optional meaning-based search feature. This does not assume their own file search uses the same mechanism.",
    "pictureCaption": "The helper builds meaning-based note search matching repair Save with fix Save button.",
    "pictureGuide": [
      "Create number lists for saved note text.",
      "Represent repair Save with the compatible model.",
      "Return the related Save note."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Explain how number representations help find related wording.",
    "aiExample": "Ask a coding helper to make a support search match cannot sign in with login problem, while showing the original results."
  },
  {
    "id": "vector-db",
    "title": "Vector databases",
    "chapter": 3,
    "kind": "search",
    "tagline": "A vector database stores number lists and finds similar saved items.",
    "definition": "A vector database stores number representations called embeddings and helps search for similar ones. A note can also keep its original text, Bug tag, and source id. Filters use these details to narrow the results, such as returning only records tagged Bug.",
    "steps": [
      "Records keep their text, number list, ID, and tag together.",
      "The Bug filter removes the Feature record while the query searches for repair Save.",
      "The matching note-7 returns with its original source information."
    ],
    "example": "Codex or Claude Code can build a note-search feature that retrieves candidates with useful tags and source details.",
    "misconception": "The database retrieves information; it does not by itself write the final answer. A similar record still needs checking against the request.",
    "code": "Search: repair Save\nFilter: tag = Bug\nReturn: matching note text + source id",
    "labels": [
      "Store note records",
      "Search and filter",
      "Return the record"
    ],
    "source": "https://qdrant.tech/documentation/concepts/search/",
    "questions": [
      {
        "prompt": "You ask Claude Code for Bug-only semantic search. What should the stored records support?",
        "options": [
          "Only an embedding, without any category information",
          "Only a Bug label, without a meaning representation",
          "Compatible embeddings and reliable category tags"
        ],
        "answer": 2,
        "explanation": "Embeddings support similarity while stored category details enforce the requested filter.",
        "optionFeedback": [
          "Embeddings support related-meaning search, but do not reliably enforce the required Bug category.",
          "A category filter can select bugs, but alone does not provide semantic similarity search.",
          "Embeddings support similarity while stored category details enforce the requested filter."
        ]
      },
      {
        "prompt": "Codex returns a matching note without its id or text. What is missing for a useful result?",
        "options": [
          "A longer explanation of the database's search speed",
          "A larger display of the returned similarity score",
          "The source content and identifying record details"
        ],
        "answer": 2,
        "explanation": "Text and identifiers make a candidate useful and let the user check its relevance.",
        "optionFeedback": [
          "Search speed does not tell the user what the returned note actually says.",
          "A score alone does not let the user inspect or identify the underlying evidence.",
          "Text and identifiers make a candidate useful and let the user check its relevance."
        ]
      }
    ],
    "exam": {
      "prompt": "The first similar note is unrelated to the Save bug. What should the coding helper do?",
      "options": [
        "Use the top match because it has the highest rank",
        "Keep its text but label the result as the Save bug",
        "Inspect candidates and improve the search or filters"
      ],
      "answer": 2,
      "explanation": "Reviewing candidates helps find whether the data, comparison, or constraints need improvement.",
      "optionFeedback": [
        "Highest-ranked means most similar among the candidates, not necessarily correct for the task.",
        "Changing a label conceals the mismatch rather than retrieving the relevant information.",
        "Reviewing candidates helps find whether the data, comparison, or constraints need improvement."
      ]
    },
    "analogy": "The helper stores note embeddings and retrieves a related Bug record with its source details.",
    "whyItMatters": "Retrieve useful matches with filters and source details.",
    "takeaway": "A vector database stores number lists and finds similar saved items.",
    "terms": [
      {
        "term": "Vector",
        "meaning": "An ordered list of numbers."
      },
      {
        "term": "Filter",
        "meaning": "A rule narrowing eligible records."
      },
      {
        "term": "Source id",
        "meaning": "A reference that identifies the original stored item."
      }
    ],
    "visualGuide": [
      "Records keep their text, number list, ID, and tag together.",
      "The Bug filter removes the Feature record while the query searches for repair Save.",
      "The matching note-7 returns with its original source information."
    ],
    "oneSentence": "A vector database stores number lists and finds similar saved items.",
    "aiPrompt": "Show a small vector-search Notes design with text, embeddings, tags, and source ids. Apply a Bug filter and explain what retrieval does and does not guarantee.",
    "aiUse": "Codex or Claude Code can build a note-search feature that retrieves candidates with useful tags and source details.",
    "pictureCaption": "The helper stores note embeddings and retrieves a related Bug record with its source details.",
    "pictureGuide": [
      "Save note text, number list, Bug tag and source id.",
      "Compare repair Save within Bug-tagged records.",
      "Show a matching note with its id."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Separate similarity search from filtering records and generating an answer.",
    "aiExample": "Ask a coding helper to search support reports by meaning, limit results to open bugs, and link each original report."
  },
  {
    "id": "mcp",
    "title": "MCP",
    "chapter": 3,
    "kind": "mcp",
    "tagline": "MCP provides shared rules for connecting compatible AI apps and tools.",
    "definition": "MCP means Model Context Protocol. Compatible apps use its message rules to discover and call tools or access information. A configured browser tool can return observations about the Notes preview to a coding helper.",
    "steps": [
      "A configured tool server tells the AI helper that inspect_page is available.",
      "The helper sends the tool call and the Notes page address through the connection.",
      "The tool returns its observation: the Save button is missing."
    ],
    "example": "Codex and Claude Code support MCP connections. Tool availability and allowed access depend on the configured environment and permissions.",
    "misconception": "A common protocol is not unlimited permission or a guarantee of correct results. The tool must be configured and the requested access must be allowed.",
    "code": "Configured inspect_page tool\n→ allowed request for Notes preview\n→ observed page information",
    "labels": [
      "Discover the tool",
      "Make an allowed call",
      "Read the result"
    ],
    "source": "https://learn.chatgpt.com/docs/extend/mcp?surface=cli",
    "questions": [
      {
        "prompt": "Codex can see an MCP tool description. Does that alone grant every action the tool offers?",
        "options": [
          "Yes, listing a tool means every action is approved",
          "Yes, reading its description supplies service access",
          "No, setup and permission rules still determine access"
        ],
        "answer": 2,
        "explanation": "The protocol supports communication while the configured systems still enforce their access rules.",
        "optionFeedback": [
          "Discovery describes a capability; it is not unrestricted authorization to use it.",
          "A description does not create credentials or grant access to the connected service.",
          "The protocol supports communication while the configured systems still enforce their access rules."
        ]
      },
      {
        "prompt": "Claude Code calls a permitted page-inspection tool and sees Save missing. What does that result provide?",
        "options": [
          "A completed code edit that restores the missing button",
          "A successful interaction test of the absent button",
          "Evidence about the page to guide the next action"
        ],
        "answer": 2,
        "explanation": "The observation can inform a repair decision, which must then be applied and checked.",
        "optionFeedback": [
          "Inspection returns information; a separate editing operation would be needed to repair the page.",
          "Observing a missing button does not demonstrate a successful click on it.",
          "The observation can inform a repair decision, which must then be applied and checked."
        ]
      }
    ],
    "exam": {
      "prompt": "A browser tool for your coding task is not configured. What is a sensible next step?",
      "options": [
        "Use a permitted alternative or configure the needed tool",
        "Call its name anyway without a configured connection",
        "Treat a description of the page as an observed result"
      ],
      "answer": 0,
      "explanation": "Use capabilities that are actually available, or complete the required connection setup.",
      "optionFeedback": [
        "Use capabilities that are actually available, or complete the required connection setup.",
        "Knowing a tool's name is not enough to provide an executable connection to it.",
        "A generated description cannot substitute for a tool observation that never occurred."
      ]
    },
    "analogy": "A compatible coding helper calls a configured browser-inspection tool through MCP.",
    "whyItMatters": "Understand configured tool connections and allowed access.",
    "takeaway": "MCP provides shared rules for connecting compatible AI apps and tools.",
    "terms": [
      {
        "term": "Protocol",
        "meaning": "Agreed rules for exchanging messages."
      },
      {
        "term": "Tool",
        "meaning": "An operation an app can call."
      },
      {
        "term": "Permission",
        "meaning": "A rule deciding which access or actions are allowed."
      }
    ],
    "visualGuide": [
      "A configured tool server tells the AI helper that inspect_page is available.",
      "The helper sends the tool call and the Notes page address through the connection.",
      "The tool returns its observation: the Save button is missing."
    ],
    "oneSentence": "MCP provides shared rules for connecting compatible AI apps and tools.",
    "aiPrompt": "Inspect the Notes preview with an available permitted browser tool. Explain the tool result and what MCP contributes without assuming every tool is configured.",
    "aiUse": "Codex and Claude Code support MCP connections. Tool availability and allowed access depend on the configured environment and permissions.",
    "pictureCaption": "A compatible coding helper calls a configured browser-inspection tool through MCP.",
    "pictureGuide": [
      "List the configured inspect-page tool.",
      "Send the Notes preview address using the shared protocol.",
      "Return observed page information."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Explain why a shared tool connection still needs setup and permissions.",
    "aiExample": "Ask a coding helper to use an available, permitted tool connection to inspect a page, then explain what the observation shows."
  },
  {
    "id": "agents",
    "title": "Agents",
    "chapter": 3,
    "kind": "agent",
    "tagline": "An agent chooses actions and uses their results to pursue a task.",
    "definition": "An AI agent combines a model with tools and a process for working toward a goal. A coding agent can inspect a file, choose an edit, run a check, and use the result to decide its next step. What it can actually do depends on the available tools and allowed access.",
    "steps": [
      "The helper reads app.js and a failing Save test to find out what needs work.",
      "The edit replaces a missing handler with Save calls addNote.",
      "The helper runs the test. A failure sends it back to repair; a passing result supports finishing."
    ],
    "example": "Codex or Claude Code can work through a coding loop: inspect the Notes project, patch Save, run a check, and respond to the observed result.",
    "misconception": "Choosing an action can still be wrong. A coding helper needs relevant checks, tool limits, and a way to finish rather than repeat actions endlessly.",
    "code": "Read evidence → choose allowed edit → run check\nUse the result to finish or make another useful repair.",
    "labels": [
      "Inspect the project",
      "Make a focused change",
      "Verify and decide"
    ],
    "source": "https://huggingface.co/docs/smolagents/conceptual_guides/intro_agents",
    "questions": [
      {
        "prompt": "Codex’s Save test fails after a patch. What should its next step use?",
        "options": [
          "Read the failure and choose a targeted repair",
          "Repeat the same test without inspecting its failure",
          "Change unrelated code to increase the patch's coverage"
        ],
        "answer": 0,
        "explanation": "An agent should use the observed result to decide which action is useful next.",
        "optionFeedback": [
          "An agent should use the observed result to decide which action is useful next.",
          "A rerun can check a flaky result, but repeatedly ignoring the failure does not guide a repair.",
          "Unrelated edits add uncertainty without addressing the evidence from the failing test."
        ]
      },
      {
        "prompt": "Claude Code explains a patch but has not edited a file. Has it completed a request to fix the app?",
        "options": [
          "No, it must apply the requested edit and verify it",
          "Yes, a complete explanation fulfils a request for a fix",
          "Yes, a proposed patch is equivalent to the saved file"
        ],
        "answer": 0,
        "explanation": "The task asks for a working change; explanation alone has not changed or checked the app.",
        "optionFeedback": [
          "The task asks for a working change; explanation alone has not changed or checked the app.",
          "An explanation fulfils an explanation request, but this request specifically asks for a repair.",
          "A proposed patch can remain text until a tool or person actually applies it."
        ]
      }
    ],
    "exam": {
      "prompt": "The helper keeps searching without reaching a result. What would improve the agent workflow?",
      "options": [
        "Choose useful next steps and define when the task is done",
        "Repeat the broad search with the same terms each time",
        "Increase the length of the progress report after each search"
      ],
      "answer": 0,
      "explanation": "A clear completion condition and evidence-guided choices help the loop make purposeful progress.",
      "optionFeedback": [
        "A clear completion condition and evidence-guided choices help the loop make purposeful progress.",
        "An unchanged broad search can repeat the same unhelpful evidence without advancing the task.",
        "More narration does not supply a useful next action or establish completion."
      ]
    },
    "analogy": "The coding helper reads files, edits the Save handler and uses test feedback to decide what to do next.",
    "whyItMatters": "Judge coding progress through actions and observed results.",
    "takeaway": "An agent chooses actions and uses their results to pursue a task.",
    "terms": [
      {
        "term": "Agent",
        "meaning": "A system using a model to choose actions toward a task."
      },
      {
        "term": "Observation",
        "meaning": "Information returned by a tool or check."
      },
      {
        "term": "Work loop",
        "meaning": "Repeatedly inspecting, acting, and using results."
      }
    ],
    "visualGuide": [
      "The helper reads app.js and a failing Save test to find out what needs work.",
      "The edit replaces a missing handler with Save calls addNote.",
      "The helper runs the test. A failure sends it back to repair; a passing result supports finishing."
    ],
    "oneSentence": "An agent chooses actions and uses their results to pursue a task.",
    "aiPrompt": "Fix Save by reading the relevant files, making a focused change, and running an appropriate check. Use actual results and stop with a clear report.",
    "aiUse": "Codex or Claude Code can work through a coding loop: inspect the Notes project, patch Save, run a check, and respond to the observed result.",
    "pictureCaption": "The coding helper reads files, edits the Save handler and uses test feedback to decide what to do next.",
    "pictureGuide": [
      "Read app.js and the failing Save test.",
      "Apply the Save-handler patch.",
      "Run the test and finish or repair."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Recognize the observe, act, check cycle in an AI coding workflow.",
    "aiExample": "Ask a coding helper to reproduce a broken search, edit the relevant code, run a focused check, and report the result."
  },
  {
    "id": "finetuning",
    "title": "Fine-tuning",
    "chapter": 3,
    "kind": "training",
    "tagline": "Fine-tuning uses extra training to adapt an existing model’s learned settings.",
    "definition": "Fine-tuning is additional training of an already-trained model using selected examples. It changes learned settings to adapt behaviour. A separate code-review experiment might use example reviews to learn a consistent Summary and Tests format.",
    "steps": [
      "Reviewed examples pair code changes with desired Summary and Tests replies.",
      "Additional training changes the separate model's learned numbers.",
      "An unseen code-review case checks whether the adapted model works beyond its training examples."
    ],
    "example": "Codex or Claude Code can help prepare adaptation code and reviewed examples for a separate model. Ordinary prompts do not fine-tune their own coding model.",
    "misconception": "Extra training is different from supplying a file for one reply. Strong practice results can hide overfitting, so new evaluation cases matter.",
    "code": "Reviewed code-review examples → extra training\n→ adapted model → held-out review checks",
    "labels": [
      "Prepare reviewed examples",
      "Run extra training",
      "Test a new case"
    ],
    "source": "https://huggingface.co/docs/peft/index",
    "questions": [
      {
        "prompt": "You ask Codex for Summary and Tests headings in one reply. Is that automatically fine-tuning?",
        "options": [
          "No, it guides a reply without a training update",
          "Yes, because the requested format changes the response",
          "Yes, because the conversation retains the instruction"
        ],
        "answer": 0,
        "explanation": "A prompt supplies context; fine-tuning separately updates learned settings using training examples.",
        "optionFeedback": [
          "A prompt supplies context; fine-tuning separately updates learned settings using training examples.",
          "A changed response can result from changed input without changing the model's learned settings.",
          "Storing or supplying an instruction is different from a process that updates model weights."
        ]
      },
      {
        "prompt": "Claude Code prepares a model adaptation experiment. How should it check useful improvement?",
        "options": [
          "Evaluate review cases that were excluded from training",
          "Score the exact examples used for additional training",
          "Check only that the training job finished without errors"
        ],
        "answer": 0,
        "explanation": "New cases help show whether the adapted behaviour transfers beyond familiar examples.",
        "optionFeedback": [
          "New cases help show whether the adapted behaviour transfers beyond familiar examples.",
          "Practice examples can receive high scores through memorization without proving general improvement.",
          "A completed training job can still yield a model that performs poorly on new work."
        ]
      }
    ],
    "exam": {
      "prompt": "You need the current contents of app.js in a review. Which first approach fits that need?",
      "options": [
        "Read the current file and supply the relevant contents",
        "Train on older review examples before reading the file",
        "Request a consistent review style without providing the file"
      ],
      "answer": 0,
      "explanation": "Current file inspection supplies the facts needed for this particular review.",
      "optionFeedback": [
        "Current file inspection supplies the facts needed for this particular review.",
        "Older examples cannot reliably supply today's changing source contents.",
        "A style instruction controls presentation, not knowledge of the current file."
      ]
    },
    "analogy": "A coding helper prepares a separate model adaptation experiment for consistent code-review format.",
    "whyItMatters": "Separate model adaptation from one-request instructions and retrieval.",
    "takeaway": "Fine-tuning uses extra training to adapt an existing model’s learned settings.",
    "terms": [
      {
        "term": "Fine-tuning",
        "meaning": "Additional training of an existing model."
      },
      {
        "term": "Curated example",
        "meaning": "An example selected and checked for the intended behaviour."
      },
      {
        "term": "Overfitting",
        "meaning": "Good practice results that fail to carry over to new cases."
      }
    ],
    "visualGuide": [
      "Reviewed examples pair code changes with desired Summary and Tests replies.",
      "Additional training changes the separate model's learned numbers.",
      "An unseen code-review case checks whether the adapted model works beyond its training examples."
    ],
    "oneSentence": "Fine-tuning uses extra training to adapt an existing model’s learned settings.",
    "aiPrompt": "Design a separate fine-tuning experiment for concise Summary and Tests code reviews. Explain curated examples, held-out evaluation, and how this differs from prompting.",
    "aiUse": "Codex or Claude Code can help prepare adaptation code and reviewed examples for a separate model. Ordinary prompts do not fine-tune their own coding model.",
    "pictureCaption": "A coding helper prepares a separate model adaptation experiment for consistent code-review format.",
    "pictureGuide": [
      "Pair code changes with reviewed Summary/Tests replies.",
      "Update a separate model's learned settings.",
      "Review an unseen change and check quality."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Choose between instructions, current evidence, and additional model training.",
    "aiExample": "Ask a coding helper to try a clear review template first, then evaluate whether a separate fine-tuning experiment is justified."
  },
  {
    "id": "git",
    "title": "Git",
    "chapter": 4,
    "kind": "git",
    "tagline": "Git records project history and supports separate lines of work.",
    "definition": "Git is a version-control tool. A commit records chosen file changes with a message and history. A branch gives a Save-button experiment a separate line of work that can be compared and combined later.",
    "steps": [
      "The code diff shows what will change before a checkpoint is recorded.",
      "A new Fix Save node joins the local history line as a commit.",
      "An experiment branches away from the saved checkpoint, keeping a separate line of work."
    ],
    "example": "Codex or Claude Code can inspect a diff, record an authorized local checkpoint, and use a branch for a focused experiment.",
    "misconception": "A local commit does not automatically upload or deploy a website. Review which changes belong in the checkpoint before recording them.",
    "code": "git add app.js\ngit commit -m 'Make Save add a note'\ngit switch -c save-experiment",
    "labels": [
      "Choose changes",
      "Record a checkpoint",
      "Try a branch"
    ],
    "source": "https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control",
    "questions": [
      {
        "prompt": "You ask Claude Code for a checkpoint of the Save fix. What should it inspect first?",
        "options": [
          "The wording of the message without checking the files",
          "The diff and files intended for this checkpoint",
          "The total number of changed lines across the folder"
        ],
        "answer": 1,
        "explanation": "Reviewing the actual differences identifies which changes belong in the requested checkpoint.",
        "optionFeedback": [
          "A clear message cannot compensate for recording the wrong or unrelated files.",
          "Reviewing the actual differences identifies which changes belong in the requested checkpoint.",
          "A line count does not show whether the changes are correct or relevant."
        ]
      },
      {
        "prompt": "Codex makes a local commit. What has definitely happened?",
        "options": [
          "The change is visible on the public website",
          "The selected changes are recorded in local history",
          "The online repository has received the new commit"
        ],
        "answer": 1,
        "explanation": "A commit records the selected version in local Git history. Uploading it and publishing the website are separate operations.",
        "optionFeedback": [
          "Deployment is a separate action or configured workflow; a local commit alone does not publish.",
          "A commit records the selected version in local Git history. Uploading it and publishing the website are separate operations.",
          "The remote repository receives the commit only after an upload such as a push."
        ]
      }
    ],
    "exam": {
      "prompt": "You want to compare a Save experiment with the working app. Which Git approach helps?",
      "options": [
        "Use a branch and compare its diff before merging",
        "Edit the working version without a recorded starting point",
        "Keep only screenshots of the before and after screens"
      ],
      "answer": 0,
      "explanation": "A branch keeps a separate line of work that can be compared and combined through Git.",
      "optionFeedback": [
        "A branch keeps a separate line of work that can be compared and combined through Git.",
        "Without a recorded baseline, it is harder to isolate and review the experiment's changes.",
        "Screenshots show appearance, but do not preserve the source changes needed for comparison or merging."
      ]
    },
    "analogy": "The helper records a local code checkpoint and tests a Save-button experiment on a branch.",
    "whyItMatters": "Keep reviewable checkpoints and separate experiments.",
    "takeaway": "Git records project history and supports separate lines of work.",
    "terms": [
      {
        "term": "Commit",
        "meaning": "A recorded snapshot of chosen project changes."
      },
      {
        "term": "Branch",
        "meaning": "A separate line of work in project history."
      },
      {
        "term": "Diff",
        "meaning": "A comparison showing what changed."
      }
    ],
    "visualGuide": [
      "The code diff shows what will change before a checkpoint is recorded.",
      "A new Fix Save node joins the local history line as a commit.",
      "An experiment branches away from the saved checkpoint, keeping a separate line of work."
    ],
    "oneSentence": "Git records project history and supports separate lines of work.",
    "aiPrompt": "Review the Notes app diff, save the intended changes in a Git commit, and explain how an experiment branch differs from publishing the website.",
    "aiUse": "Codex or Claude Code can inspect a diff, record an authorized local checkpoint, and use a branch for a focused experiment.",
    "pictureCaption": "The helper records a local code checkpoint and tests a Save-button experiment on a branch.",
    "pictureGuide": [
      "Inspect the changed app.js diff and stage it.",
      "Create a local commit with a useful message.",
      "Create a separate Save-button experiment branch."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Explain what a commit records and why a branch helps isolate an experiment.",
    "aiExample": "Ask a coding helper to show the diff for a colour-theme change and record only that reviewed change in a commit."
  },
  {
    "id": "github",
    "title": "GitHub",
    "chapter": 4,
    "kind": "github",
    "tagline": "GitHub stores Git projects online and supports reviewing proposed changes.",
    "definition": "GitHub is an online service for Git repositories and collaboration. Recorded code can be pushed there, and a pull request presents changes for review. Website hosting is a separate connected process.",
    "steps": [
      "A local commit card reaches the online project history. Push local commits to the authorized repository.",
      "A proposed-change panel opens with Files changed and test feedback. Create a pull request with the Save diff and test results.",
      "The reviewed change is combined into the project, distinct from deployment. Inspect the diff and accept the prepared change."
    ],
    "example": "Codex or Claude Code can prepare a reviewable Save change, share authorized commits, and show the diff and relevant test evidence.",
    "misconception": "An online repository is not proof that a finished website is live. Source-code privacy and access to the deployed website are separate settings.",
    "code": "Local commits → authorized push → online repository\nPull request → review → accepted changes",
    "labels": [
      "Upload recorded code",
      "Open a review",
      "Review before combining"
    ],
    "source": "https://docs.github.com/en/get-started/start-your-journey/about-github-and-git",
    "questions": [
      {
        "prompt": "Claude Code has a new local Save commit, but GitHub shows the old code. What is probably missing?",
        "options": [
          "Pushing the intended commit to the correct remote branch",
          "Writing another message for the same local commit",
          "Refreshing the app's local preview in the browser"
        ],
        "answer": 0,
        "explanation": "A push transfers the local recorded work to the selected online repository branch.",
        "optionFeedback": [
          "A push transfers the local recorded work to the selected online repository branch.",
          "Changing local commit wording does not upload the work to GitHub.",
          "The local preview and GitHub repository are separate places; refreshing one does not update the other."
        ]
      },
      {
        "prompt": "Codex prepares a pull request. What makes it useful to review?",
        "options": [
          "A detailed title without the underlying file changes",
          "A screenshot with no explanation of behaviour or checks",
          "A clear purpose, inspectable diff, and relevant check results"
        ],
        "answer": 2,
        "explanation": "These let a reviewer understand the change, inspect it, and assess the supporting evidence.",
        "optionFeedback": [
          "The title gives context, but a reviewer needs to inspect the actual changes.",
          "A screenshot helps appearance review but leaves code behaviour and verification unclear.",
          "These let a reviewer understand the change, inspect it, and assess the supporting evidence."
        ]
      }
    ],
    "exam": {
      "prompt": "The Notes source is private on GitHub. Can authorized hosting still publish a public app?",
      "options": [
        "No, website visitors need access to the source repository",
        "Yes, an authorized host can publish a public build",
        "Only if the repository is made public before every build"
      ],
      "answer": 1,
      "explanation": "Repository access and access to the deployed website are separate settings.",
      "optionFeedback": [
        "Visitors can receive the published site without permission to browse its private source repository.",
        "Repository access and access to the deployed website are separate settings.",
        "A host with repository authorization can build private source without changing its visibility."
      ]
    },
    "analogy": "A reviewed code change is pushed online and presented as a pull request.",
    "whyItMatters": "Share and review recorded code with useful evidence.",
    "takeaway": "GitHub stores Git projects online and supports reviewing proposed changes.",
    "terms": [
      {
        "term": "Repository",
        "meaning": "Project files and their recorded history."
      },
      {
        "term": "Push",
        "meaning": "Sending local commits to an online project."
      },
      {
        "term": "Pull request",
        "meaning": "A proposed change presented for review and combination."
      }
    ],
    "visualGuide": [
      "A local commit card reaches the online project history.",
      "A proposed-change panel opens with Files changed and test feedback.",
      "The reviewed change is combined into the project, distinct from deployment."
    ],
    "oneSentence": "GitHub stores Git projects online and supports reviewing proposed changes.",
    "aiPrompt": "Prepare a clear pull request for the Notes Save fix with its diff and actual checks. Explain the difference between local commits, pushing, and deployment.",
    "aiUse": "Codex or Claude Code can prepare a reviewable Save change, share authorized commits, and show the diff and relevant test evidence.",
    "pictureCaption": "A reviewed code change is pushed online and presented as a pull request.",
    "pictureGuide": [
      "Push local commits to the authorized repository.",
      "Create a pull request with the Save diff and test results.",
      "Inspect the diff and accept the prepared change."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Distinguish a local commit, an uploaded project, and a published website.",
    "aiExample": "Ask a coding helper to prepare a pull request that explains a bug fix, shows its changed files, and includes test results."
  },
  {
    "id": "npm",
    "title": "npm",
    "chapter": 4,
    "kind": "packages",
    "tagline": "npm installs JavaScript packages and runs commands defined by the project.",
    "definition": "npm is a package-management tool for JavaScript projects. It installs reusable code and can run named scripts. package.json lists the project’s packages and commands, while a lockfile records resolved versions.",
    "steps": [
      "The project lists the packages and commands it needs in package.json.",
      "The packages are installed using the exact versions recorded in the lockfile.",
      "Running the project's build command produces the dist files shown in the result."
    ],
    "example": "Codex or Claude Code can inspect the project scripts, install required packages, and run the defined test or build command.",
    "misconception": "Installing a package does not automatically use it correctly or publish the app. npm run build executes the project’s defined command, not a universal magic procedure.",
    "code": "npm install\nnpm test\nnpm run build\n# package.json defines what these scripts do.",
    "labels": [
      "Read the project list",
      "Install chosen versions",
      "Run a defined command"
    ],
    "source": "https://docs.npmjs.com/about-npm",
    "questions": [
      {
        "prompt": "You ask Codex to check the project. How should it learn what npm run build does?",
        "options": [
          "Use the build command from a different project",
          "Read only the list of installed package names",
          "Read the build entry in package.json's scripts"
        ],
        "answer": 2,
        "explanation": "npm runs the command that this project defines for the named script. Different projects can define different build steps.",
        "optionFeedback": [
          "Projects define their own scripts, so another project's build steps may not apply.",
          "Dependencies show available packages, not the command assigned to the build script.",
          "npm runs the command that this project defines for the named script. Different projects can define different build steps."
        ]
      },
      {
        "prompt": "Claude Code installs Three.js. Does installation prove the Notes preview works?",
        "options": [
          "No, it must be integrated and the preview checked",
          "Yes, if the package appears in package.json",
          "Yes, if the installation completed without an error"
        ],
        "answer": 0,
        "explanation": "Installation supplies reusable code; the app still needs correct use of it and behaviour checks.",
        "optionFeedback": [
          "Installation supplies reusable code; the app still needs correct use of it and behaviour checks.",
          "A dependency entry establishes availability, not a working animated preview.",
          "A successful install verifies installation, not the correctness of the application's graphics."
        ]
      }
    ],
    "exam": {
      "prompt": "You want consistent package versions on another computer. What should the helper preserve and use?",
      "options": [
        "Only the package names and the latest available versions",
        "The lockfile and the project's intended install procedure",
        "Only the built website files from the last successful run"
      ],
      "answer": 1,
      "explanation": "The lockfile records resolved versions and supports a consistent installation process.",
      "optionFeedback": [
        "Selecting the latest versions can change dependencies from the versions used by this project.",
        "The lockfile records resolved versions and supports a consistent installation process.",
        "Built files let you serve a result but do not specify the dependencies needed to rebuild it."
      ]
    },
    "analogy": "The helper installs the Notes app's packages and runs its defined check/build commands.",
    "whyItMatters": "Run the project’s real setup and verification commands.",
    "takeaway": "npm installs JavaScript packages and runs commands defined by the project.",
    "terms": [
      {
        "term": "Package",
        "meaning": "A bundle of reusable code or tools."
      },
      {
        "term": "Lockfile",
        "meaning": "A record of exact resolved package versions."
      },
      {
        "term": "Build",
        "meaning": "Preparing source into files the finished app can use."
      }
    ],
    "visualGuide": [
      "The project lists the packages and commands it needs in package.json.",
      "The packages are installed using the exact versions recorded in the lockfile.",
      "Running the project's build command produces the dist files shown in the result."
    ],
    "oneSentence": "npm installs JavaScript packages and runs commands defined by the project.",
    "aiPrompt": "Inspect package.json and the lockfile. Explain the Notes app’s install, test, and build steps, then run the relevant existing checks.",
    "aiUse": "Codex or Claude Code can inspect the project scripts, install required packages, and run the defined test or build command.",
    "pictureCaption": "The helper installs the Notes app's packages and runs its defined check/build commands.",
    "pictureGuide": [
      "Inspect package.json packages and scripts.",
      "Install packages using the lockfile.",
      "Execute npm run build."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Explain the difference between installing a package and running a project command.",
    "aiExample": "Ask a coding helper to inspect package.json, identify the project's test command, and run that specific check."
  },
  {
    "id": "vercel",
    "title": "Vercel",
    "chapter": 4,
    "kind": "github",
    "tagline": "Vercel publishes website files at an address visitors can open.",
    "definition": "Vercel is a website hosting service. With the required authorization, it can build a project and publish the finished files. Visitors open the resulting address on a phone, tablet, or computer.",
    "steps": [
      "The project files and permitted hosting connection are shown together. Use the authorized code repository.",
      "Build status advances to a published deployment with a website address. Prepare and deploy the finished web files.",
      "A phone loads the public Notes app and verifies a Save interaction. Open the real address and try Save on a phone."
    ],
    "example": "Codex or Claude Code can help prepare deployment settings and verify the actual published Notes app when the necessary account access is available.",
    "misconception": "A successful local build does not prove deployment succeeded. Hosting the website does not automatically host a model running separately on your laptop.",
    "code": "Reviewed source → build → published deployment\nOpen the actual address → check the intended behaviour.",
    "labels": [
      "Provide the project",
      "Build and publish",
      "Check the live app"
    ],
    "source": "https://vercel.com/docs/deployments",
    "questions": [
      {
        "prompt": "Codex’s local Notes build passes. What is still needed before saying the app is live?",
        "options": [
          "Inspect the output folder on the development computer",
          "Verify deployment and the actual public version",
          "Confirm the project has a hosting configuration file"
        ],
        "answer": 1,
        "explanation": "Checking the deployment and public result establishes that the intended version is available.",
        "optionFeedback": [
          "The output folder confirms local preparation, not that visitors can reach those files online.",
          "Checking the deployment and public result establishes that the intended version is available.",
          "Configuration describes the intended setup but does not establish a successful deployment."
        ]
      },
      {
        "prompt": "Claude Code opens the deployed page, but Save fails there. What should it investigate?",
        "options": [
          "Re-read the previous successful local build log",
          "Check only the homepage title and its colours",
          "Trace the hosted Save action and its required services"
        ],
        "answer": 2,
        "explanation": "Following the action in the live environment reveals missing services, configuration, or handling.",
        "optionFeedback": [
          "The deployed environment can differ from the local one; the current failure needs investigation.",
          "Correct appearance does not prove a request or saving operation works.",
          "Following the action in the live environment reveals missing services, configuration, or handling."
        ]
      }
    ],
    "exam": {
      "prompt": "The Notes website is hosted, while its optional model runs only on your laptop. What should the helper report?",
      "options": [
        "The model moved with the site's static files",
        "The local service needs a usable connection or separate hosting",
        "Each visitor's localhost automatically connects to your laptop"
      ],
      "answer": 1,
      "explanation": "The website and model service are separate components whose actual connection must work.",
      "optionFeedback": [
        "Publishing interface files does not transfer and run the laptop's model process.",
        "The website and model service are separate components whose actual connection must work.",
        "Localhost refers to each visitor's own device, not to the developer's computer."
      ]
    },
    "analogy": "The helper prepares a reviewed Notes app deployment and checks its actual public address.",
    "whyItMatters": "Publish a website and verify its actual usable address.",
    "takeaway": "Vercel publishes website files at an address visitors can open.",
    "terms": [
      {
        "term": "Hosting",
        "meaning": "Keeping an app’s files and services available for visitors."
      },
      {
        "term": "Deployment",
        "meaning": "A prepared website version published to hosting."
      },
      {
        "term": "Public address",
        "meaning": "The website URL visitors can try to open."
      }
    ],
    "visualGuide": [
      "The project files and permitted hosting connection are shown together.",
      "Build status advances to a published deployment with a website address.",
      "A phone loads the public Notes app and verifies a Save interaction."
    ],
    "oneSentence": "Vercel publishes website files at an address visitors can open.",
    "aiPrompt": "Prepare the Notes app for Vercel using this authorized project. Run the build, then verify the real public address and Save on a phone-sized screen.",
    "aiUse": "Codex or Claude Code can help prepare deployment settings and verify the actual published Notes app when the necessary account access is available.",
    "pictureCaption": "The helper prepares a reviewed Notes app deployment and checks its actual public address.",
    "pictureGuide": [
      "Use the authorized code repository.",
      "Prepare and deploy the finished web files.",
      "Open the real address and try Save on a phone."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Distinguish a successful build from a verified public deployment.",
    "aiExample": "Ask a coding helper to deploy a portfolio and verify the new public version on a narrow phone-sized screen."
  },
  {
    "id": "frontend",
    "title": "Frontend",
    "chapter": 0,
    "kind": "frontend",
    "tagline": "The frontend is the visible, interactive part of an app.",
    "definition": "The frontend is the screen you see and use, including text, inputs, buttons, and results. In a Notes app, it lets you type a title, press Save, and read the returned feedback.",
    "steps": [
      "A notes screen gains an input, a Save button, and room for the note list.",
      "Meeting ideas appears in the input and the pointer presses Save.",
      "A visible Meeting ideas card appears so the person can see the result."
    ],
    "example": "Codex or Claude Code can build this interface and check whether the controls and result messages match the app’s actual behaviour.",
    "misconception": "A visible Saved message is not proof that the note was stored. The screen should reflect the actual result from the work behind it.",
    "code": "Input → Save control → request → actual feedback\nVisible controls are the frontend.",
    "labels": [
      "Build the visible screen",
      "Use the controls",
      "Show honest feedback"
    ],
    "source": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction",
    "questions": [
      {
        "prompt": "You ask Codex to make Save easier to use on a phone. Which task primarily changes the frontend?",
        "options": [
          "Change where saved records are stored",
          "Make the button readable and comfortable to tap",
          "Add a rule that rejects empty titles at the service"
        ],
        "answer": 1,
        "explanation": "Button size, readable text, and touch interaction are parts of the interface visitors use.",
        "optionFeedback": [
          "Choosing lasting storage concerns data handling behind the interface.",
          "Button size, readable text, and touch interaction are parts of the interface visitors use.",
          "A service-side input rule is backend work, even when the screen also shows its result."
        ]
      },
      {
        "prompt": "Claude Code's page shows Saved, but reopening loses the note. What does the visible message establish?",
        "options": [
          "The service stored the record in its database",
          "The screen displayed success, but persistence still needs checking",
          "The record is available from another signed-in device"
        ],
        "answer": 1,
        "explanation": "A frontend message can be shown incorrectly; saving and later retrieval need their own evidence.",
        "optionFeedback": [
          "A displayed success message alone does not prove the database write occurred.",
          "A frontend message can be shown incorrectly; saving and later retrieval need their own evidence.",
          "Cross-device access needs shared storage and access checks beyond one screen's message."
        ]
      }
    ],
    "exam": {
      "prompt": "A coding helper changes the mobile layout. Which check best verifies the frontend result?",
      "options": [
        "Confirm the source file contains the new style rule",
        "Read the successful build message",
        "Open a narrow screen and try the form controls"
      ],
      "answer": 2,
      "explanation": "Inspecting and using the narrow-screen interface checks the result visitors actually experience.",
      "optionFeedback": [
        "A rule existing in source does not establish that it produces the intended visible layout.",
        "A successful build does not test readability or the ability to tap the controls.",
        "Inspecting and using the narrow-screen interface checks the result visitors actually experience."
      ]
    },
    "analogy": "The helper builds the Notes app's visible input, Save button and note cards.",
    "whyItMatters": "Build a clear screen with functional controls and honest feedback.",
    "takeaway": "The frontend is the visible, interactive part of an app.",
    "terms": [
      {
        "term": "Frontend",
        "meaning": "The visible and interactive app interface."
      },
      {
        "term": "Feedback",
        "meaning": "Information shown about the result of an action."
      },
      {
        "term": "Accessible control",
        "meaning": "A control usable through appropriate input methods, including a keyboard."
      }
    ],
    "visualGuide": [
      "A notes screen gains an input, a Save button, and room for the note list.",
      "Meeting ideas appears in the input and the pointer presses Save.",
      "A visible Meeting ideas card appears so the person can see the result."
    ],
    "oneSentence": "The frontend is the visible, interactive part of an app.",
    "aiPrompt": "Build a clear Notes frontend with a title input, Save button, note list, and honest error feedback. Check keyboard use and a phone-sized layout.",
    "aiUse": "Codex or Claude Code can build this interface and check whether the controls and result messages match the app’s actual behaviour.",
    "pictureCaption": "The helper builds the Notes app's visible input, Save button and note cards.",
    "pictureGuide": [
      "Add input, Save and note list.",
      "Type Meeting ideas and press Save.",
      "Display a saved note or reported error."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Identify the screen and interaction work that belongs to the frontend.",
    "aiExample": "Ask a coding helper to make a sign-up form readable on a phone and show a clear error beside an invalid field."
  },
  {
    "id": "backend",
    "title": "Backend",
    "chapter": 1,
    "kind": "backend",
    "tagline": "The backend handles rules and work behind an app’s screen.",
    "definition": "The backend is code that handles work behind the visible interface. It can check a Notes request, save a record, and return a result. For a website, this work often runs on serving software outside the visitor’s browser.",
    "steps": [
      "A create-note message enters the work behind the screen.",
      "The backend checks that Meeting ideas is a valid title, then stores the record.",
      "The backend returns success to the frontend after saving note-7."
    ],
    "example": "Codex or Claude Code can connect Save to real validation and storage instead of returning a pretend successful message.",
    "misconception": "Backend describes responsibilities, not a requirement for a distant giant computer. A correctly formatted success reply is not enough if the required storage work never happened.",
    "code": "Receive title → validate → save record → return actual result",
    "labels": [
      "Receive the request",
      "Check and store",
      "Return the result"
    ],
    "source": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction",
    "questions": [
      {
        "prompt": "Codex’s backend returns Saved but stores no record. What needs fixing?",
        "options": [
          "Make the success reply include the submitted title",
          "Store the record and verify the result before reporting success",
          "Add a success animation beside the form"
        ],
        "answer": 1,
        "explanation": "The backend must perform the requested operation and represent its actual outcome.",
        "optionFeedback": [
          "Repeating the title in a reply does not establish that the backend stored it.",
          "The backend must perform the requested operation and represent its actual outcome.",
          "A frontend animation can make a false success look convincing without fixing the missing operation."
        ]
      },
      {
        "prompt": "Claude Code validates titles only in the visitor’s screen. What should a notes service also do?",
        "options": [
          "Validate the request again when the service receives it",
          "Accept requests because the normal screen checks titles",
          "Restrict the error message to the usual form"
        ],
        "answer": 0,
        "explanation": "Requests can bypass the usual screen, so the service must enforce its own required rules.",
        "optionFeedback": [
          "Requests can bypass the usual screen, so the service must enforce its own required rules.",
          "A sender can call the service directly without passing through the frontend's checks.",
          "Displaying an error in one interface does not enforce the backend's data rule."
        ]
      }
    ],
    "exam": {
      "prompt": "The app’s screen responds, but saved records disappear. Which evidence should the helper collect?",
      "options": [
        "Whether the button responds with a visible animation",
        "Whether the returned message has a success field",
        "Whether saving and later retrieval preserve the record"
      ],
      "answer": 2,
      "explanation": "Tracing the stored data and retrieving it verifies the persistence the user needs.",
      "optionFeedback": [
        "A button animation demonstrates a visible response, not lasting data storage.",
        "A reply can claim success even when the required saving operation is missing or broken.",
        "Tracing the stored data and retrieving it verifies the persistence the user needs."
      ]
    },
    "analogy": "The helper adds the work behind Save: check title, store note, return a result.",
    "whyItMatters": "Perform the checks and saving work the screen depends on.",
    "takeaway": "The backend handles rules and work behind an app’s screen.",
    "terms": [
      {
        "term": "Backend",
        "meaning": "Code performing work behind the interface."
      },
      {
        "term": "Validation",
        "meaning": "Checking information against required rules."
      },
      {
        "term": "Persistence",
        "meaning": "Keeping information available after the current session."
      }
    ],
    "visualGuide": [
      "A create-note message enters the work behind the screen.",
      "The backend checks that Meeting ideas is a valid title, then stores the record.",
      "The backend returns success to the frontend after saving note-7."
    ],
    "oneSentence": "The backend handles rules and work behind an app’s screen.",
    "aiPrompt": "Implement the Notes backend so valid titles are saved and blank titles are rejected. Return truthful results and test saving and retrieval.",
    "aiUse": "Codex or Claude Code can connect Save to real validation and storage instead of returning a pretend successful message.",
    "pictureCaption": "The helper adds the work behind Save: check title, store note, return a result.",
    "pictureGuide": [
      "Accept the app's create-note message.",
      "Validate the title and save a record.",
      "Send success or error to the frontend."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Identify the rules and data operations that happen behind the interface.",
    "aiExample": "Ask a coding helper to reject an empty feedback message on the server even if someone sends it without using the usual form."
  },
  {
    "id": "server",
    "title": "Server",
    "chapter": 1,
    "kind": "server",
    "tagline": "A server receives requests and returns replies to other programs.",
    "definition": "A server supplies information or services to other programs. The term can describe the serving software or its computer. A web server receives a browser request and returns page files, data, or an error.",
    "steps": [
      "A terminal starts the server and shows its listening address. Run the web-server program.",
      "The address-bar request enters the running server's request list. Browser asks for /notes.",
      "A response reaches the browser; valid page loads and alternate error remains clearly labelled. Return Notes files or a page-not-found error."
    ],
    "example": "Codex or Claude Code can start the Notes preview server and inspect whether it actually receives and answers a request.",
    "misconception": "Starting a process does not prove the intended page is reachable. A server error response is also different from a connection that never reaches the server.",
    "code": "Start serving software → browser requests /notes\n→ page response or a reported error",
    "labels": [
      "Start serving",
      "Receive the page request",
      "Send a response"
    ],
    "source": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server",
    "questions": [
      {
        "prompt": "Codex starts a preview command. What should it check before sharing the address?",
        "options": [
          "Whether the start command appears in the terminal history",
          "Whether a preview address appears in the README",
          "The listening address and a working response from it"
        ],
        "answer": 2,
        "explanation": "Startup information and an actual request verify which address serves the intended page.",
        "optionFeedback": [
          "A typed command can fail; terminal history does not establish a running service.",
          "Documentation can be outdated or describe an address different from this running instance.",
          "Startup information and an actual request verify which address serves the intended page."
        ]
      },
      {
        "prompt": "Claude Code gets a page-not-found response for /notes. What does that show?",
        "options": [
          "No server was able to receive any request",
          "A server answered but did not supply that page",
          "The requested page was successfully returned"
        ],
        "answer": 1,
        "explanation": "The connection reached a responding server, but the requested resource was not found.",
        "optionFeedback": [
          "A page-not-found response is itself evidence that a server answered a request.",
          "The connection reached a responding server, but the requested resource was not found.",
          "Receiving an error reply is different from receiving the intended page successfully."
        ]
      }
    ],
    "exam": {
      "prompt": "The preview works on the helper’s computer but not another device. What should be investigated?",
      "options": [
        "The styling of the locally displayed page",
        "The number of files in the source folder",
        "The address and network access from the other device"
      ],
      "answer": 2,
      "explanation": "A local server may only accept local access; another device needs a reachable address and allowed connection.",
      "optionFeedback": [
        "Local appearance does not explain whether another device can reach the serving address.",
        "A file count does not establish remote reachability or the correct listening address.",
        "A local server may only accept local access; another device needs a reachable address and allowed connection."
      ]
    },
    "analogy": "The helper starts serving software that receives a browser's /notes request and returns a page.",
    "whyItMatters": "Verify that serving software actually answers the browser.",
    "takeaway": "A server receives requests and returns replies to other programs.",
    "terms": [
      {
        "term": "Server",
        "meaning": "Software, or its computer, serving other programs."
      },
      {
        "term": "Client",
        "meaning": "A program asking for a service, such as a browser."
      },
      {
        "term": "Listening address",
        "meaning": "The network address where a server accepts requests."
      }
    ],
    "visualGuide": [
      "A terminal starts the server and shows its listening address.",
      "The address-bar request enters the running server's request list.",
      "A response reaches the browser; valid page loads and alternate error remains clearly labelled."
    ],
    "oneSentence": "A server receives requests and returns replies to other programs.",
    "aiPrompt": "Start this project’s Notes preview server. Report its actual address, open /notes, and explain any response error instead of assuming startup means success.",
    "aiUse": "Codex or Claude Code can start the Notes preview server and inspect whether it actually receives and answers a request.",
    "pictureCaption": "The helper starts serving software that receives a browser's /notes request and returns a page.",
    "pictureGuide": [
      "Run the web-server program.",
      "Browser asks for /notes.",
      "Return Notes files or a page-not-found error."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Explain how a server receives a request and supplies a response.",
    "aiExample": "Ask a coding helper to start a preview server, read the address it reports, and check the page at that exact address."
  },
  {
    "id": "database",
    "title": "Database",
    "chapter": 1,
    "kind": "database",
    "tagline": "A database organizes information that software can save, find, and update.",
    "definition": "A database stores organized information as records a program can work with. The Notes app can save id note-7 and title Meeting ideas, then query that record when it opens again.",
    "steps": [
      "The database receives a record with ID note-7 and title Meeting ideas.",
      "After the app reopens, it asks the database to find note-7.",
      "The same saved note returns. Closing the screen did not erase the stored record."
    ],
    "example": "Codex or Claude Code can implement saving and retrieval, then check that the same record survives reopening instead of remaining only on screen.",
    "misconception": "Stored information is not automatically true or current. A displayed note also does not prove a database write occurred; check the save and retrieval results.",
    "code": "Save {id: 'note-7', title: 'Meeting ideas'}\nQuery id 'note-7' → retrieve the saved record",
    "labels": [
      "Save a record",
      "Find it later",
      "Restore the note"
    ],
    "source": "https://developer.mozilla.org/en-US/docs/Glossary/Database",
    "questions": [
      {
        "prompt": "Codex’s note appears until you close the app, then disappears. What should it check?",
        "options": [
          "Whether the record is written to and read from lasting storage",
          "Whether the note card has the expected styling",
          "Whether the current screen variable contains the title"
        ],
        "answer": 0,
        "explanation": "The note must survive the session in storage and be loaded again when the app opens.",
        "optionFeedback": [
          "The note must survive the session in storage and be loaded again when the app opens.",
          "Styling controls appearance rather than how information survives closing the app.",
          "A temporary variable may hold the note now while losing it when the session ends."
        ]
      },
      {
        "prompt": "Claude Code retrieves note-7 with the wrong title. What should be investigated?",
        "options": [
          "The saved values and how the query selects note-7",
          "The colour applied to the note's title",
          "Whether the response contains validly formatted text"
        ],
        "answer": 0,
        "explanation": "The wrong stored value or wrong selected record can explain the incorrect title.",
        "optionFeedback": [
          "The wrong stored value or wrong selected record can explain the incorrect title.",
          "A colour change would not explain why a different text value was returned.",
          "Well-formatted text can still be the wrong record or title for this request."
        ]
      }
    ],
    "exam": {
      "prompt": "You want to verify persistence. Which test best matches the request?",
      "options": [
        "Press Save and watch the note appear once",
        "Save a known record, reopen, and compare its id and title",
        "Check the number of notes before closing the app"
      ],
      "answer": 1,
      "explanation": "Retrieving the same identified record after reopening checks the persistence requirement.",
      "optionFeedback": [
        "Immediate appearance can use temporary screen state without any lasting storage.",
        "Retrieving the same identified record after reopening checks the persistence requirement.",
        "Counting during the same session does not establish that those records will survive it."
      ]
    },
    "analogy": "The helper saves a Notes record and retrieves it after the app is reopened.",
    "whyItMatters": "Keep and retrieve identified notes beyond the current session.",
    "takeaway": "A database organizes information that software can save, find, and update.",
    "terms": [
      {
        "term": "Record",
        "meaning": "One stored item with its details."
      },
      {
        "term": "Query",
        "meaning": "A request for particular stored information."
      },
      {
        "term": "Stable id",
        "meaning": "An identifier used to find the same item again."
      }
    ],
    "visualGuide": [
      "The database receives a record with ID note-7 and title Meeting ideas.",
      "After the app reopens, it asks the database to find note-7.",
      "The same saved note returns. Closing the screen did not erase the stored record."
    ],
    "oneSentence": "A database organizes information that software can save, find, and update.",
    "aiPrompt": "Add persistent Notes storage with stable ids. Save Meeting ideas, reopen the app, and verify the same record is retrieved.",
    "aiUse": "Codex or Claude Code can implement saving and retrieval, then check that the same record survives reopening instead of remaining only on screen.",
    "pictureCaption": "The helper saves a Notes record and retrieves it after the app is reopened.",
    "pictureGuide": [
      "Insert id note-7 and title Meeting ideas.",
      "Query note-7 after reopening.",
      "Return the saved record to the app."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Describe lasting storage and a check that retrieves the same record later.",
    "aiExample": "Ask a coding helper to save a reading-list item, reopen the app, and confirm the same item is restored."
  },
  {
    "id": "cloud",
    "title": "Cloud",
    "chapter": 4,
    "kind": "cloud",
    "tagline": "Cloud services provide computing or storage through a network.",
    "definition": "Cloud services run on real computers and provide storage or computing over a network. A Notes app can use remote storage so an authorized laptop and phone can retrieve the same saved note.",
    "steps": [
      "A laptop saves Meeting ideas through a network path to a labelled remote service. Send a note from laptop to real remote computers.",
      "The phone's allowed request crosses the network and reads the saved record. An authorized phone asks for the note.",
      "Laptop and phone display the matching note; an offline request remains waiting or errors honestly. Open the same note on both devices."
    ],
    "example": "Codex or Claude Code can help connect an app to an authorized remote service and check real cross-device access.",
    "misconception": "Remote storage still lives on physical computers. A remote copy needs a usable connection and allowed access; a local display is not proof of cross-device sync.",
    "code": "Laptop → allowed network request → remote stored note\nPhone → allowed network request → same saved note",
    "labels": [
      "Store remotely",
      "Request from another device",
      "Show shared information"
    ],
    "source": "https://www.nist.gov/publications/nist-definition-cloud-computing",
    "questions": [
      {
        "prompt": "Codex saves a note only in the laptop browser. Does that establish phone sync?",
        "options": [
          "No, shared storage and phone access still need checking",
          "Yes, opening the same website shares its browser storage",
          "Yes, the laptop's browser storage belongs to the website host"
        ],
        "answer": 0,
        "explanation": "Local browser data is separate; cross-device access needs an implemented shared-data process.",
        "optionFeedback": [
          "Local browser data is separate; cross-device access needs an implemented shared-data process.",
          "The same URL can load the same app while each browser keeps its own local data.",
          "Saving in a browser does not automatically upload those records to the hosting service."
        ]
      },
      {
        "prompt": "Claude Code connects remote storage, but the phone has no connection or local copy. What should the app report?",
        "options": [
          "Show the laptop's last sync as the phone's fresh result",
          "Keep a loading message without explaining the missing connection",
          "Explain that the remote note cannot be fetched right now"
        ],
        "answer": 2,
        "explanation": "With no connection or local copy, the app should report that the requested record is unavailable now.",
        "optionFeedback": [
          "A different device's earlier sync does not establish that this phone has fetched the record.",
          "Indefinite waiting hides the useful explanation that the required connection is unavailable.",
          "With no connection or local copy, the app should report that the requested record is unavailable now."
        ]
      }
    ],
    "exam": {
      "prompt": "Someone knows the storage service’s address. Does that alone authorize reading private notes?",
      "options": [
        "Yes, knowing the address is sufficient permission",
        "Yes, a correctly formatted request authorizes the sender",
        "No, the service still needs to enforce access rules"
      ],
      "answer": 2,
      "explanation": "Remote delivery and permission are separate: private records require enforced access control.",
      "optionFeedback": [
        "Knowing where a service is does not grant rights to its private records.",
        "Message format lets the service understand a request; authorization determines whether it may perform it.",
        "Remote delivery and permission are separate: private records require enforced access control."
      ]
    },
    "analogy": "The helper connects a Notes app to remote computing/storage that authorized phone and laptop can reach.",
    "whyItMatters": "Understand shared remote information and cross-device access.",
    "takeaway": "Cloud services provide computing or storage through a network.",
    "terms": [
      {
        "term": "Cloud",
        "meaning": "Computing or storage supplied through a network."
      },
      {
        "term": "Remote",
        "meaning": "Running or stored on another computer."
      },
      {
        "term": "Sync",
        "meaning": "Keeping intended information consistent across connected devices."
      }
    ],
    "visualGuide": [
      "A laptop saves Meeting ideas through a network path to a labelled remote service.",
      "The phone's allowed request crosses the network and reads the saved record.",
      "Laptop and phone display the matching note; an offline request remains waiting or errors honestly."
    ],
    "oneSentence": "Cloud services provide computing or storage through a network.",
    "aiPrompt": "Design Notes sync between a laptop and phone using authorized remote storage. Explain connection and access requirements, and distinguish local-only saving.",
    "aiUse": "Codex or Claude Code can help connect an app to an authorized remote service and check real cross-device access.",
    "pictureCaption": "The helper connects a Notes app to remote computing/storage that authorized phone and laptop can reach.",
    "pictureGuide": [
      "Send a note from laptop to real remote computers.",
      "An authorized phone asks for the note.",
      "Open the same note on both devices."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Explain why shared remote data needs both a connection and permitted access.",
    "aiExample": "Ask a coding helper to distinguish bookmarks stored on one browser from bookmarks you can retrieve on another device."
  },
  {
    "id": "frontier-model",
    "title": "Frontier model",
    "chapter": 2,
    "kind": "frontier",
    "tagline": "A frontier model is near the leading edge of current AI capability.",
    "definition": "A frontier model is near the leading edge of AI capability for its time. Evaluations, meaning structured checks on tasks, help measure those capabilities. The leading edge moves as models improve. A leading model can still fail a particular coding job.",
    "steps": [
      "The comparison selects the same three challenges for both model samples.",
      "Checked results appear for the earlier sample, rather than assuming ability from its name.",
      "The later sample passes one more challenge. These invented results illustrate how the leading capability boundary can change."
    ],
    "example": "When using Codex or Claude Code, assess the available model through relevant project results rather than a permanent brand label or a promise of perfect work.",
    "misconception": "Frontier does not mean best at every task or free of errors. Labels, names, and parameter counts alone are not enough to establish suitability.",
    "code": "Representative coding tasks → checked outcomes\n→ compare current capability → recheck as systems improve",
    "labels": [
      "Give difficult coding tasks",
      "Compare checked outcomes",
      "Recheck the leading edge"
    ],
    "source": "https://www.nvidia.com/en-us/glossary/frontier-models/",
    "questions": [
      {
        "prompt": "An available coding model is called frontier but fails your Save checks. What should matter most?",
        "options": [
          "Its broad capability label without the project results",
          "Its ranking on a different type of task alone",
          "Its checked performance on this project's requirements"
        ],
        "answer": 2,
        "explanation": "Task-relevant evidence shows whether the model is useful for this particular coding job.",
        "optionFeedback": [
          "A broad label does not override observed failures on the task you need done.",
          "Performance on another task can inform a choice, but does not establish success on this one.",
          "Task-relevant evidence shows whether the model is useful for this particular coding job."
        ]
      },
      {
        "prompt": "A newer model handles more relevant checked coding cases. What can happen to the frontier?",
        "options": [
          "The leading capability boundary can move forward",
          "The earlier label fixes the boundary permanently",
          "A new name alone determines where the boundary moves"
        ],
        "answer": 0,
        "explanation": "Frontier describes a changing leading edge as demonstrated model capabilities improve.",
        "optionFeedback": [
          "Frontier describes a changing leading edge as demonstrated model capabilities improve.",
          "A model can lead at one time and be surpassed later.",
          "Changing a name is not evidence of improved capability; meaningful evaluations matter."
        ]
      }
    ],
    "exam": {
      "prompt": "Codex or Claude Code uses a strong model and claims Save is fixed. What should still be requested?",
      "options": [
        "The relevant file change and evidence from useful checks",
        "A summary of the model's general benchmark reputation",
        "A more detailed explanation of the proposed repair alone"
      ],
      "answer": 0,
      "explanation": "Even capable models can fail; project-specific changes and checks support the completion claim.",
      "optionFeedback": [
        "Even capable models can fail; project-specific changes and checks support the completion claim.",
        "General benchmarks cannot establish that this particular Save implementation now works.",
        "A detailed explanation can remain a proposal unless the change is applied and tested."
      ]
    },
    "analogy": "Models are compared on relevant code changes and tests; the leading capability boundary can move.",
    "whyItMatters": "Assess coding model capability through relevant checked tasks.",
    "takeaway": "A frontier model is near the leading edge of current AI capability.",
    "terms": [
      {
        "term": "Capability",
        "meaning": "What a model can do."
      },
      {
        "term": "Evaluation",
        "meaning": "Checking performance on relevant tasks."
      },
      {
        "term": "Frontier",
        "meaning": "The leading edge of capability, which can change over time."
      }
    ],
    "visualGuide": [
      "The comparison selects the same three challenges for both model samples.",
      "Checked results appear for the earlier sample, rather than assuming ability from its name.",
      "The later sample passes one more challenge. These invented results illustrate how the leading capability boundary can change."
    ],
    "oneSentence": "A frontier model is near the leading edge of current AI capability.",
    "aiPrompt": "Compare model suitability using representative Notes coding tasks and actual checks. Explain what frontier capability means without assuming it guarantees every result.",
    "aiUse": "When using Codex or Claude Code, assess the available model through relevant project results rather than a permanent brand label or a promise of perfect work.",
    "pictureCaption": "Models are compared on relevant code changes and tests; the leading capability boundary can move.",
    "pictureGuide": [
      "Test Save bug, data migration and page change cases.",
      "Use actual test results rather than a model name.",
      "A later model performs better on the relevant tests."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Explain why a leading model still needs checks on your actual task.",
    "aiExample": "Compare two available coding models on the same small bug, using the same instructions and checks rather than their names alone."
  },
  {
    "id": "multimodal",
    "title": "Multimodal",
    "chapter": 2,
    "kind": "multimodal",
    "tagline": "Multimodal models work with more than one kind of information.",
    "definition": "Multimodal AI can work with information types such as text and images. A written bug report and a Notes screenshot can supply different clues. Supported formats vary, and interpretation can still be mistaken.",
    "steps": [
      "A typed request and screenshot of the Notes screen appear together. Supply Save is missing with the actual page image.",
      "The missing button area is highlighted while the code excerpt is checked. Compare the screenshot with the relevant UI code.",
      "The revised screenshot includes Save, followed by an actual interaction check. Propose a repair and check the updated page."
    ],
    "example": "Codex or Claude Code can use supported screenshot inputs alongside a written request to help investigate a visible interface problem.",
    "misconception": "A model can misread a screenshot. Multimodal does not promise every input or output format, and a screenshot alone does not prove an interaction works.",
    "code": "Written bug report + supported screenshot\n→ investigate UI code → check the actual repaired screen",
    "labels": [
      "Provide words and screenshot",
      "Inspect supported inputs",
      "Verify the change"
    ],
    "source": "https://code.claude.com/docs/en/common-workflows#work-with-images",
    "questions": [
      {
        "prompt": "You give Claude Code words and a screenshot. It returns only text. Can that still be multimodal use?",
        "options": [
          "No, a multimodal reply must use several media types",
          "Yes, the task uses text and an image as inputs",
          "No, the screenshot must first become an audio recording"
        ],
        "answer": 1,
        "explanation": "Using supported text and image inputs is multimodal even when the result is text.",
        "optionFeedback": [
          "A system can accept several input types while generating a text-only response.",
          "Using supported text and image inputs is multimodal even when the result is text.",
          "An image is already a different modality from text; conversion to audio is unnecessary."
        ]
      },
      {
        "prompt": "Codex says Save is visible, but the screenshot shows it missing. What is a useful next check?",
        "options": [
          "Accept the interpretation because an image was supplied",
          "Rewrite the prompt without inspecting the disagreement",
          "Compare the image, current code, and actual page"
        ],
        "answer": 2,
        "explanation": "Comparing the evidence helps distinguish a misread screenshot from a current implementation issue.",
        "optionFeedback": [
          "Supported image input does not guarantee accurate interpretation of every detail.",
          "Prompt changes may help, but the conflicting evidence first needs to be checked.",
          "Comparing the evidence helps distinguish a misread screenshot from a current implementation issue."
        ]
      }
    ],
    "exam": {
      "prompt": "The screenshot shows Save after a repair. What additional check verifies its function?",
      "options": [
        "Compare only the before and after screenshots",
        "Press the control and check the intended saved result",
        "Confirm the screenshot file opens without an error"
      ],
      "answer": 1,
      "explanation": "An actual interaction and observed result verify function beyond the button's visible presence.",
      "optionFeedback": [
        "Pictures show appearance, but cannot establish what the control does when used.",
        "An actual interaction and observed result verify function beyond the button's visible presence.",
        "A readable image file does not test the application depicted in it."
      ]
    },
    "analogy": "The coding helper uses a written bug report and a Notes screenshot to diagnose a missing Save button.",
    "whyItMatters": "Use screenshot context while still verifying interpretations.",
    "takeaway": "Multimodal models work with more than one kind of information.",
    "terms": [
      {
        "term": "Modality",
        "meaning": "A kind of information, such as text or images."
      },
      {
        "term": "Screenshot",
        "meaning": "A picture showing a screen at one moment."
      },
      {
        "term": "Supported input",
        "meaning": "A format the particular model and app can accept."
      }
    ],
    "visualGuide": [
      "A typed request and screenshot of the Notes screen appear together.",
      "The missing button area is highlighted while the code excerpt is checked.",
      "The revised screenshot includes Save, followed by an actual interaction check."
    ],
    "oneSentence": "Multimodal models work with more than one kind of information.",
    "aiPrompt": "Use this Notes screenshot and the request Save is missing to inspect the relevant UI code. Explain what you observe, repair the issue, and verify the screen.",
    "aiUse": "Codex or Claude Code can use supported screenshot inputs alongside a written request to help investigate a visible interface problem.",
    "pictureCaption": "The coding helper uses a written bug report and a Notes screenshot to diagnose a missing Save button.",
    "pictureGuide": [
      "Supply Save is missing with the actual page image.",
      "Compare the screenshot with the relevant UI code.",
      "Propose a repair and check the updated page."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Explain how text and an image can provide different clues to one task.",
    "aiExample": "Give a coding helper a screenshot of overlapping buttons plus written steps to reproduce the layout problem, where image input is supported."
  },
  {
    "id": "open-weights",
    "title": "Open weights",
    "chapter": 2,
    "kind": "openweights",
    "tagline": "Open-weight releases make learned model settings available under their terms.",
    "definition": "An open-weight model makes its learned numerical settings obtainable. Suitable software and hardware can run a release. Its licence still governs use, and weights alone do not reveal all training data or establish full open-source status.",
    "steps": [
      "A software download finishes for an identified model release. Get the published learned-number files.",
      "Licence, compatible software and memory requirements are checked beside the files. Read licence and runtime requirements.",
      "The user's app sends notes to the separate local model and receives a summary. Use suitable local software to summarize notes."
    ],
    "example": "Codex or Claude Code can help integrate a separate downloadable model into your Notes app. This does not imply their own underlying models have open weights.",
    "misconception": "Downloadable weights do not mean unrestricted rights or that every laptop can run the model. Check the release’s terms, setup files, and resources.",
    "code": "Published weights + allowed use + compatible runtime\n→ separate Notes model feature",
    "labels": [
      "Obtain model files",
      "Check the release",
      "Run the app feature"
    ],
    "source": "https://opensource.org/ai/open-source-ai-definition",
    "questions": [
      {
        "prompt": "You ask Codex to integrate a downloadable model. What should be checked before using it?",
        "options": [
          "Its licence, compatible runtime, and computing needs",
          "Only whether the download button is visible",
          "Only whether the model name includes the word open"
        ],
        "answer": 0,
        "explanation": "Obtainable weights do not settle the release's terms or whether your setup can run them.",
        "optionFeedback": [
          "Obtainable weights do not settle the release's terms or whether your setup can run them.",
          "A download link establishes availability, not permitted uses or technical compatibility.",
          "A name is not enough to determine a release's actual permissions and resource requirements."
        ]
      },
      {
        "prompt": "Claude Code writes integration code for an open-weight model. Does that prove Claude Code’s own model is open-weight?",
        "options": [
          "Yes, an integration inherits the helper's model release",
          "No, the helper and the integrated model are separate",
          "Yes, generating an adapter publishes the helper's weights"
        ],
        "answer": 1,
        "explanation": "Writing integration code for a model does not disclose or change the coding helper's own model.",
        "optionFeedback": [
          "Two connected systems can have different models and release terms.",
          "Writing integration code for a model does not disclose or change the coding helper's own model.",
          "An adapter is application code; it does not contain or publish the assistant's learned weights."
        ]
      }
    ],
    "exam": {
      "prompt": "The model your coding helper integrates publishes weights but not training examples. Is that possible?",
      "options": [
        "No, weight files are the original examples stored as text",
        "No, downloadable weights require all training data to be public",
        "Yes, learned settings and source examples are different"
      ],
      "answer": 2,
      "explanation": "Availability of one part does not establish availability of every training resource or broader open-source status.",
      "optionFeedback": [
        "Weights are learned numerical settings, not simply a text archive of the training examples.",
        "A release can provide weights without disclosing its complete training collection.",
        "Availability of one part does not establish availability of every training resource or broader open-source status."
      ]
    },
    "analogy": "The helper can integrate a separately published model release into the Notes app after checking its terms.",
    "whyItMatters": "Distinguish downloadable model releases from the coding helper.",
    "takeaway": "Open-weight releases make learned model settings available under their terms.",
    "terms": [
      {
        "term": "Weights",
        "meaning": "Learned numerical settings of a model."
      },
      {
        "term": "Licence",
        "meaning": "The terms defining allowed use of a release."
      },
      {
        "term": "Open source",
        "meaning": "A broader claim about defined freedoms and accessible parts of a system."
      }
    ],
    "visualGuide": [
      "A software download finishes for an identified model release.",
      "Licence, compatible software and memory requirements are checked beside the files.",
      "The user's app sends notes to the separate local model and receives a summary."
    ],
    "oneSentence": "Open-weight releases make learned model settings available under their terms.",
    "aiPrompt": "Explain how a separate open-weight model could summarize Notes. Check its licence and runtime requirements; do not assume the coding assistant itself is open-weight.",
    "aiUse": "Codex or Claude Code can help integrate a separate downloadable model into your Notes app. This does not imply their own underlying models have open weights.",
    "pictureCaption": "The helper can integrate a separately published model release into the Notes app after checking its terms.",
    "pictureGuide": [
      "Get the published learned-number files.",
      "Read licence and runtime requirements.",
      "Use suitable local software to summarize notes."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Distinguish obtainable model weights from usage rights and running requirements.",
    "aiExample": "Ask a coding helper to check a downloadable model's licence and memory needs before adding it as a separate local feature."
  },
  {
    "id": "parameters",
    "title": "Parameters",
    "chapter": 2,
    "kind": "parameters",
    "tagline": "Parameters are learned numbers shaping a model’s calculations.",
    "definition": "Model parameters are numerical settings learned during training, including weights. A separate note classifier uses them to calculate a Bug or Feature result. The three displayed values are a teaching simplification, not a complete real model.",
    "steps": [
      "Three illustrative learned numbers appear for a separate small classifier.",
      "The classifier uses the unchanged numbers to label Fix Save as Bug.",
      "During training, feedback changes the numerical settings. This is separate from merely using the model."
    ],
    "example": "Codex or Claude Code can explain or write a classifier experiment. An ordinary coding request does not automatically change their underlying model’s learned numbers.",
    "misconception": "Parameter count is not a token budget or context-window size. More parameters alone do not establish better task results; design and training also matter.",
    "code": "Fixed learned settings + new note → prediction\nTraining feedback → changed learned settings",
    "labels": [
      "Load learned numbers",
      "Classify new note text",
      "Train with feedback"
    ],
    "source": "https://developers.google.com/machine-learning/glossary#parameter",
    "questions": [
      {
        "prompt": "Codex uses an already-trained classifier to label Fix Save as Bug. What do its parameters do?",
        "options": [
          "Set the maximum number of words in this request",
          "Provide learned values used to calculate the prediction",
          "Store this note as a new database record"
        ],
        "answer": 1,
        "explanation": "Inference uses the existing numerical settings in the model's calculations.",
        "optionFeedback": [
          "An input limit concerns context and tokens; it is not the job of the classifier's learned parameters.",
          "Inference uses the existing numerical settings in the model's calculations.",
          "Saving a new record is a separate storage operation, not the role of fixed learned settings."
        ]
      },
      {
        "prompt": "One coding model has more parameters. Does that alone prove it will fix your app better?",
        "options": [
          "No, design, training, and task results also matter",
          "Yes, parameter count is a direct score of coding accuracy",
          "Yes, more parameters guarantee room for more input text"
        ],
        "answer": 0,
        "explanation": "Parameter count describes size, while actual usefulness depends on several factors and relevant checks.",
        "optionFeedback": [
          "Parameter count describes size, while actual usefulness depends on several factors and relevant checks.",
          "Size is not a complete quality measurement and does not establish correctness on a coding task.",
          "Parameter count and supported context size describe different properties of a model."
        ]
      }
    ],
    "exam": {
      "prompt": "Claude Code prepares corrected classifier examples. Which process can change that classifier’s learned numbers?",
      "options": [
        "Running a prediction with the existing fixed model",
        "Running a training update using the corrected examples",
        "Saving the corrected examples in a folder only"
      ],
      "answer": 1,
      "explanation": "The separate training process can use feedback to adjust the classifier's learned values.",
      "optionFeedback": [
        "Ordinary inference uses the existing settings without performing a learning update.",
        "The separate training process can use feedback to adjust the classifier's learned values.",
        "Preparing or storing examples does not itself run the operation that updates parameters."
      ]
    },
    "analogy": "A separate note classifier uses fixed learned numbers for prediction, then training changes them.",
    "whyItMatters": "Separate learned model settings from inputs and text limits.",
    "takeaway": "Parameters are learned numbers shaping a model’s calculations.",
    "terms": [
      {
        "term": "Parameter",
        "meaning": "A numerical setting learned during model training."
      },
      {
        "term": "Prediction",
        "meaning": "The result calculated for a new input."
      },
      {
        "term": "Parameter count",
        "meaning": "How many learned numerical settings a model contains."
      }
    ],
    "visualGuide": [
      "Three illustrative learned numbers appear for a separate small classifier.",
      "The classifier uses the unchanged numbers to label Fix Save as Bug.",
      "During training, feedback changes the numerical settings. This is separate from merely using the model."
    ],
    "oneSentence": "Parameters are learned numbers shaping a model’s calculations.",
    "aiPrompt": "Explain parameters with a separate Bug-or-Feature Notes classifier. Show that ordinary predictions keep learned settings fixed while a training process can update them.",
    "aiUse": "Codex or Claude Code can explain or write a classifier experiment. An ordinary coding request does not automatically change their underlying model’s learned numbers.",
    "pictureCaption": "A separate note classifier uses fixed learned numbers for prediction, then training changes them.",
    "pictureGuide": [
      "Show the classifier's trained numerical settings.",
      "Use Fix Save to produce a Bug label.",
      "Correct an example and update learned settings."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Distinguish learned model settings from input size and stored records.",
    "aiExample": "Ask a coding helper to explain a small classifier's learned numbers without confusing them with its input text or saved examples."
  },
  {
    "id": "hallucinations",
    "title": "Hallucinations",
    "chapter": 3,
    "kind": "hallucinations",
    "tagline": "An AI hallucination is plausible generated information that is false or unsupported.",
    "definition": "An AI hallucination is a generated claim that sounds plausible but is false or unsupported. A coding helper can confidently state that tests passed when the actual output shows a failure. Natural wording is not evidence.",
    "steps": [
      "The helper's confident status claim appears without proof. See the generated statement All tests passed.",
      "The terminal clearly shows Save test FAILED and its error. Open the actual test command output.",
      "The incorrect claim is flagged; a fresh passing test supplies valid completion evidence. Repair the bug and rerun before reporting success."
    ],
    "example": "With Codex or Claude Code, ask for actual changed files and command results, and compare completion claims with that evidence.",
    "misconception": "A repeated claim, source-looking link, or strong model label does not guarantee correctness. Check the particular evidence supporting the particular statement.",
    "code": "Claim: All tests passed\nActual output: Save test FAILED\nInspect evidence → repair → rerun → report the checked result",
    "labels": [
      "Read the claim",
      "Inspect the evidence",
      "Correct the mismatch"
    ],
    "source": "https://openai.com/index/why-language-models-hallucinate/",
    "questions": [
      {
        "prompt": "Codex says All tests passed, but the terminal shows Save test FAILED. What should guide the next step?",
        "options": [
          "The completion summary because it was written last",
          "The planned test list rather than the actual output",
          "The failure output, followed by repair and a fresh check"
        ],
        "answer": 2,
        "explanation": "Observed failure is actionable evidence; repair and a new result are needed before reporting success.",
        "optionFeedback": [
          "A later confident summary can still contradict the actual evidence.",
          "A plan describes intended checks, not whether they ran successfully.",
          "Observed failure is actionable evidence; repair and a new result are needed before reporting success."
        ]
      },
      {
        "prompt": "Claude Code repeats that Save works without providing any observed result. Does repetition verify it?",
        "options": [
          "Yes, matching responses establish that the code works",
          "No, a relevant observed result is still needed",
          "Yes, repeating the answer counts as an independent test"
        ],
        "answer": 1,
        "explanation": "A claim about working behaviour needs evidence from the relevant code and actual checks.",
        "optionFeedback": [
          "Consistent generated wording can repeat the same unsupported assumption.",
          "A claim about working behaviour needs evidence from the relevant code and actual checks.",
          "Repeating text does not execute the program or independently measure its behaviour."
        ]
      }
    ],
    "exam": {
      "prompt": "A helper cites a test file as proof of success. What should you inspect?",
      "options": [
        "Whether the test file exists with a descriptive name",
        "Whether the relevant test ran and what it reported",
        "Whether the completion message links the test file"
      ],
      "answer": 1,
      "explanation": "Execution evidence and a relevant result establish what the test actually demonstrated.",
      "optionFeedback": [
        "A named test can exist without having run, or it may have failed.",
        "Execution evidence and a relevant result establish what the test actually demonstrated.",
        "A link helps inspection, but does not establish the test's outcome or relevance."
      ]
    },
    "analogy": "A coding helper confidently claims tests passed, but checked output shows a failure.",
    "whyItMatters": "Check completion claims against actual files and results.",
    "takeaway": "An AI hallucination is plausible generated information that is false or unsupported.",
    "terms": [
      {
        "term": "Hallucination",
        "meaning": "False or unsupported generated information presented plausibly."
      },
      {
        "term": "Evidence",
        "meaning": "Information supporting or contradicting a claim."
      },
      {
        "term": "Verification",
        "meaning": "Checking whether the result actually meets the request."
      }
    ],
    "visualGuide": [
      "The helper's confident status claim appears without proof.",
      "The terminal clearly shows Save test FAILED and its error.",
      "The incorrect claim is flagged; a fresh passing test supplies valid completion evidence."
    ],
    "oneSentence": "An AI hallucination is plausible generated information that is false or unsupported.",
    "aiPrompt": "Verify the Notes Save fix using actual command output and the working app. Separate confirmed results from assumptions, and correct any unsupported success claim.",
    "aiUse": "With Codex or Claude Code, ask for actual changed files and command results, and compare completion claims with that evidence.",
    "pictureCaption": "A coding helper confidently claims tests passed, but checked output shows a failure.",
    "pictureGuide": [
      "See the generated statement All tests passed.",
      "Open the actual test command output.",
      "Repair the bug and rerun before reporting success."
    ],
    "codingSources": [
      {
        "title": "Official Codex documentation",
        "url": "https://learn.chatgpt.com/docs/codex/cli"
      },
      {
        "title": "How Claude Code works",
        "url": "https://code.claude.com/docs/en/how-claude-code-works"
      }
    ],
    "learningOutcome": "Check a generated claim against evidence that actually supports it.",
    "aiExample": "If a coding helper suggests a library function, ask it to check that function in the relevant documentation and verify the call."
  }
];

// The MCP pilot tests the difference between the connection, the service API, and a developer toolkit.
Object.assign(lessons.find(lesson => lesson.id === "mcp"), {questions: mcpQuestions, exam: mcpExam});

// Preserve the original lesson order and quiz records; new full-review items append.
lessons.push(...coreLessons);
for (const lesson of lessons) {
  const learning = lessonFramework[lesson.id];
  if (!learning) throw new Error(`Missing four-part learning framework: ${lesson.id}`);
  Object.assign(lesson, {learning, oneSentence: learning.hook, tagline: learning.hook, whyItMatters: learning.whyItMatters});
}
Object.assign(lessons.find(lesson => lesson.id === 'api'), {
  definition: 'An API is an agreed way for one program to ask another for information or an action. An AI app sends a request containing your instructions and receives a response from the AI service. Many protected services require an API key to check who is calling. Keep real secret keys on a trusted server, never in public browser code.',
  misconception: 'An API describes how programs exchange requests and replies; it is not the AI model itself. A valid API key permits access within its limits but does not guarantee a correct answer or a successful request.'
});

// Familiar search aliases keep the compact lesson titles easy to discover.
const searchAliases = {
  llm: ['large language model', 'model', 'chatbot', 'text generation'],
  prompt: ['prompting', 'prompt engineering', 'instructions'],
  'system-prompts': ['system prompt', 'system instructions', 'developer instructions', 'house rules'],
  api: ['application programming interface', 'API key', 'request', 'response', 'HTTP'],
  'api-keys': ['API key', 'authentication', 'access token', 'credential', '401', '403'],
  tokens: ['tokenization', 'tokenisation', 'tokenizer', 'tokeniser', 'text splitting'],
  context: ['context window', 'context length', 'memory', 'working space'],
  embeddings: ['meaning maps', 'semantic search', 'vectors', 'similarity'],
  parameters: ['weights', 'model weights', 'learned settings'],
  attention: ['self-attention', 'self attention', 'transformers', 'transformer', 'attention heads'],
  pretraining: ['pre-training', 'pretraining', 'training', 'training versus inference'],
  inference: ['prediction', 'generation', 'pre-training vs inference'],
  finetuning: ['fine-tuning', 'fine tuning', 'finetuning', 'additional training'],
  temperature: ['creativity dial', 'sampling', 'variety', 'randomness'],
  hallucinations: ['hallucination', 'made-up facts', 'unsupported claims'],
  rag: ['retrieval-augmented generation', 'retrieval augmented generation', 'open-book AI', 'grounding'],
  agents: ['AI agents', 'tool calling', 'tool use', 'tools', 'function calling'],
  json: ['JSON', 'structured output', 'schema', 'fields', 'JavaScript Object Notation'],
  'vector-db': ['vector database', 'similarity search', 'retrieval'],
  mcp: ['Model Context Protocol', 'tool connection'],
  'open-weights': ['open weights', 'downloadable models'],
  multimodal: ['images', 'audio', 'vision', 'multiple modalities']
};
for (const lesson of lessons) lesson.searchTerms = searchAliases[lesson.id] || [];
