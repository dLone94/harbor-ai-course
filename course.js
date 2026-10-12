// Beginner explanations and practical AI coding scenarios. Quiz revision 3.
export const chapters = [
  {
    "name": "The interface",
    "subtitle": "Build a clear Notes screen",
    "color": "mint"
  },
  {
    "name": "Behind the screen",
    "subtitle": "Requests, code, and saved information",
    "color": "blue"
  },
  {
    "name": "Inside the model",
    "subtitle": "Understand AI coding proposals",
    "color": "lilac"
  },
  {
    "name": "Knowledge & action",
    "subtitle": "Find evidence, act, and verify",
    "color": "amber"
  },
  {
    "name": "Build & share",
    "subtitle": "Check, record, and publish the app",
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
          "The instructions connected to the button press",
          "Only whether the button label says Save",
          "Whether showing a button automatically sends a save request"
        ],
        "answer": 0,
        "explanation": "The appearance and action are separate. The helper should inspect the click handler, make the required change, and check what actually happens when Save is pressed."
      },
      {
        "prompt": "Claude Code changes the Save handler. Which check best verifies the requested screen behaviour?",
        "options": [
          "Read the handler and assume its wording proves it works",
          "Check only that app.js now contains more lines",
          "Enter Meeting ideas, press Save, and check the displayed note"
        ],
        "answer": 2,
        "explanation": "A meaningful check performs the action and observes its result. More code or a plausible-looking handler is not evidence that the expected note appears."
      }
    ],
    "exam": {
      "prompt": "You want a waiting message while a note is being saved. What should the coding helper implement?",
      "options": [
        "Keep Saved visible even if the save operation fails",
        "Reload the page repeatedly instead of handling the response",
        "Show Saving after the tap, then update it from the actual result"
      ],
      "answer": 2,
      "explanation": "JavaScript can update the screen while a request is pending and when it finishes. The message should reflect the actual result, including a failure."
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
    ]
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
          "Only a browser button with the file name as its label",
          "A JavaScript runtime such as Node.js and file-reading code",
          "A different language because JavaScript can run only in browsers"
        ],
        "answer": 1,
        "explanation": "Node.js provides a place to run the JavaScript program outside the browser. The helper also needs the allowed file and the instructions that read it."
      },
      {
        "prompt": "Claude Code’s notes service waits for one file read. What can Node.js often do meanwhile?",
        "options": [
          "Continue other ready work while the file operation waits",
          "Make the file operation finish instantly",
          "Run every heavy calculation in parallel without any setup"
        ],
        "answer": 0,
        "explanation": "Node.js can keep other ready work moving during asynchronous waiting. This does not eliminate file delays or automatically make all calculations parallel."
      }
    ],
    "exam": {
      "prompt": "The Node.js notes reply is correct, but the 3D card stays still. What should you ask the helper to check?",
      "options": [
        "Only the file-reading program because Node.js must draw every frame",
        "The browser’s animation code as a separate responsibility",
        "Whether a successful reply guarantees the graphics are correct"
      ],
      "answer": 1,
      "explanation": "A service returning records and browser code drawing movement do different jobs. Check the animation and its changing frames rather than assuming the data reply proves it."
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
    ]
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
          "The card changes pose and new frames are drawn",
          "Only that Three.js appears in the package list",
          "Only that one still frame looks three-dimensional"
        ],
        "answer": 0,
        "explanation": "Installing a graphics library or drawing a single frame does not create motion. The helper must change the card over time and render those changes."
      },
      {
        "prompt": "The card moves but important text is off screen. What is a useful next task for Claude Code?",
        "options": [
          "Train the language model again to improve the camera",
          "Adjust the camera framing and verify the readable view",
          "Treat visible movement as proof that the layout is usable"
        ],
        "answer": 1,
        "explanation": "The camera controls the view of the scene. Check framing and readability as well as movement, including on smaller screens."
      }
    ],
    "exam": {
      "prompt": "You ask a coding helper for Pause in the 3D preview. What demonstrates that it works?",
      "options": [
        "The button says Paused while the card keeps rotating",
        "Successive frames stay unchanged until you resume",
        "The app stops accepting every unrelated control"
      ],
      "answer": 1,
      "explanation": "Pausing should stop the changing scene while leaving useful controls available. A changed button label alone is not proof that motion stopped."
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
    ]
  },
  {
    "id": "react",
    "title": "React",
    "chapter": 0,
    "kind": "components",
    "tagline": "React builds reusable screen pieces and updates them when information changes.",
    "definition": "React is a library for building a screen from reusable components. A NoteCard can show different notes using one layout. When the app’s state changes, React can update the displayed list.",
    "steps": [
      "A single component file opens and two note cards appear using the same layout. Author one NoteCard component.",
      "The state list gains one record, with the inserted row highlighted. Add Meeting ideas to the notes state.",
      "A third matching note card slides into the app preview. Render the new card from changed state."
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
          "Copy an unrelated layout into the project for every note",
          "Reuse one NoteCard component with different note information",
          "Fix every card’s words permanently inside its layout"
        ],
        "answer": 1,
        "explanation": "A component separates reusable layout from the particular information it displays. Different records can use the same NoteCard."
      },
      {
        "prompt": "Codex adds a note to storage, but the displayed list stays old. What should it inspect?",
        "options": [
          "Only whether the component file has a new name",
          "Whether the screen’s notes state is updated from the result",
          "Whether React automatically knows every change made in outside storage"
        ],
        "answer": 1,
        "explanation": "React renders the information supplied to its components. The app must update its state or receive new data; a separate storage change alone is not enough."
      }
    ],
    "exam": {
      "prompt": "The new React note appears, but disappears after reopening the app. What needs attention?",
      "options": [
        "Persistent saving and loading, beyond the visible component",
        "Only duplicating the component for more notes",
        "Whether a displayed card has permanently trained the model"
      ],
      "answer": 0,
      "explanation": "A working component can show temporary state. Keeping notes for later requires storage and retrieval, which are separate from React’s display role."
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
      "A single component file opens and two note cards appear using the same layout.",
      "The state list gains one record, with the inserted row highlighted.",
      "A third matching note card slides into the app preview."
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
    ]
  },
  {
    "id": "nextjs",
    "title": "Next.js",
    "chapter": 0,
    "kind": "routes",
    "tagline": "Next.js adds page structure and website tools around React.",
    "definition": "Next.js is a framework built around React. It can organize page addresses and how pages are prepared. In a Notes site, /notes and /settings can lead to different screens.",
    "steps": [
      "The project tree gains app/notes/page and app/settings/page. Add Notes and Settings page files.",
      "The address bar changes from /notes to /settings and the matching route lights up. Navigate the browser to /settings.",
      "The preview switches from note cards to the Settings page and back through navigation. Render the Settings screen."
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
          "The route connecting /settings to its page",
          "Only which address the user visited most recently",
          "Only whether the link contains the word Settings"
        ],
        "answer": 0,
        "explanation": "A route determines which page belongs to the address. A correctly worded link is not enough if the route or target page is wrong."
      },
      {
        "prompt": "Claude Code builds the Settings screen with React. What can Next.js add around it?",
        "options": [
          "A replacement for every JavaScript instruction",
          "Page routing and other website preparation tools",
          "Permanent model memory for the page’s information"
        ],
        "answer": 1,
        "explanation": "React supplies screen components; Next.js adds website structure and other capabilities around them. It does not replace the language or train an AI model."
      }
    ],
    "exam": {
      "prompt": "The helper says both pages are ready. Which check best supports that claim?",
      "options": [
        "Open /notes and /settings and inspect their actual screens",
        "Count the links without opening their destinations",
        "Assume naming two page files guarantees correct navigation"
      ],
      "answer": 0,
      "explanation": "Inspect both the addresses and their rendered content. That checks the page structure visitors actually use, rather than only the existence of files or links."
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
      "The project tree gains app/notes/page and app/settings/page.",
      "The address bar changes from /notes to /settings and the matching route lights up.",
      "The preview switches from note cards to the Settings page and back through navigation."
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
    ]
  },
  {
    "id": "typescript",
    "title": "TypeScript",
    "chapter": 0,
    "kind": "types",
    "tagline": "TypeScript checks the kinds of values your code expects before it runs.",
    "definition": "TypeScript adds type checks to JavaScript. A task record can require a text title and a true-or-false done value. The checker can flag text such as yes where a boolean is expected.",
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
          "The record uses the wrong kind of value",
          "The task has definitely been completed in real life",
          "The text title is necessarily factually incorrect"
        ],
        "answer": 0,
        "explanation": "TypeScript checks the declared kinds of values. It can catch text instead of a boolean, but it does not establish whether a task was actually done."
      },
      {
        "prompt": "Codex’s code passes a type check, but an outside service sends malformed task data. What is still needed?",
        "options": [
          "Validate that incoming data before relying on it",
          "Trust it because the code’s types were checked earlier",
          "Convert every missing value to completed:true"
        ],
        "answer": 0,
        "explanation": "Declared types are not automatic validation of all outside messages. The running app should check incoming information and handle missing or wrong values honestly."
      }
    ],
    "exam": {
      "prompt": "The record uses done:true, but the task is unfinished. Does passing TypeScript prove the value is correct?",
      "options": [
        "No, it has the expected kind but may represent the wrong fact",
        "Yes, true-or-false values are always correct once typed",
        "Yes, a type checker knows whether every task was performed"
      ],
      "answer": 0,
      "explanation": "Type checks and factual correctness are different. A boolean is the right kind of value, but the app still needs the right value for the actual situation."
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
    ]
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
          "How to read, check, and save the note rows",
          "Only a new filename, with no processing instructions",
          "A rule that every input row must be valid because it is in a file"
        ],
        "answer": 0,
        "explanation": "Python follows written instructions. The helper should make the intended import rules explicit, including what happens to missing or invalid information."
      },
      {
        "prompt": "Claude Code’s script finishes without crashing. How should you check the import?",
        "options": [
          "Assume a successful exit proves every title was imported correctly",
          "Check only that Python is installed",
          "Inspect the saved records and compare them with the sample input"
        ],
        "answer": 2,
        "explanation": "A command completing is useful evidence, but the output must also meet the request. Compare the records and the treatment of blank titles with the sample."
      }
    ],
    "exam": {
      "prompt": "The importer silently turns blank titles into valid-looking notes. What should you ask the helper to improve?",
      "options": [
        "Hide the invalid rows only in the output screenshot",
        "Treat every invented title as the original source information",
        "Explicitly reject or report invalid rows and test that behaviour"
      ],
      "answer": 2,
      "explanation": "The script should follow clear data rules and report or handle invalid rows. Invented valid-looking information is not a faithful import of the input."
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
    ]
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
          "Only a response description saying Saved",
          "A second route name that sounds more like storage",
          "The work that actually stores the validated note"
        ],
        "answer": 2,
        "explanation": "FastAPI provides request handling, but the developer must connect the required work. Describing a saved response is not equivalent to storing the note."
      },
      {
        "prompt": "Claude Code’s /notes endpoint receives a blank title. What should a useful implementation do?",
        "options": [
          "Invent a title and present it as the visitor’s original text",
          "Report the invalid request instead of claiming a note was saved",
          "Return an earlier saved note as this request’s successful result"
        ],
        "answer": 1,
        "explanation": "Check the expected details and return a clear error for invalid input. That keeps the result truthful and gives the app a way to explain the problem."
      }
    ],
    "exam": {
      "prompt": "The request format is correct, but the saved note cannot be retrieved. Where should the helper investigate next?",
      "options": [
        "Only whether FastAPI accepted the title’s kind",
        "Only whether the response is formatted as JSON",
        "The saving and retrieval work behind the request handler"
      ],
      "answer": 2,
      "explanation": "Request validation can succeed while application storage fails. Inspect the work behind the endpoint rather than treating a valid message as proof of correct persistence."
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
    ]
  },
  {
    "id": "api",
    "title": "API",
    "chapter": 1,
    "kind": "api",
    "tagline": "An API defines how one program asks another to do something.",
    "definition": "An API is an agreed interface between programs. It describes supported operations, the details to send, and the replies to expect. A Notes app can use an API to ask a service to save a title.",
    "steps": [
      "The browser forms POST /notes with a clearly labelled title field. Send the supported create-note operation with title.",
      "Matching request fields align with the service's documented required fields. The service reads the expected message.",
      "A success reply adds a note; an alternate error state displays Missing title honestly. Show the saved note or a reported error."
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
          "So every request is guaranteed to succeed regardless of its data",
          "So the app can stop checking the returned result",
          "So the service can understand the requested operation and details"
        ],
        "answer": 2,
        "explanation": "The agreement makes communication possible, but correctness and success still need checks. A valid format does not override missing data or service failures."
      },
      {
        "prompt": "The API returns Missing title. What should you ask Claude Code to show?",
        "options": [
          "A Saved message because the service sent some response",
          "An old saved note presented as a fresh successful result",
          "The error with a way to correct the input"
        ],
        "answer": 2,
        "explanation": "An error is a response, but it is not a successful save. The app should represent it honestly and help the visitor fix the request."
      }
    ],
    "exam": {
      "prompt": "The API supports saving notes but not deleting them. What should the helper do for a Delete feature?",
      "options": [
        "Send the save operation repeatedly and treat it as deletion",
        "Use or implement a supported delete operation with appropriate rules",
        "Assume adding a Delete button creates a new server operation"
      ],
      "answer": 1,
      "explanation": "A visible control cannot create an unsupported service capability. The app needs an actual operation that performs the requested work and enforces its rules."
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
      "The browser forms POST /notes with a clearly labelled title field.",
      "Matching request fields align with the service's documented required fields.",
      "A success reply adds a note; an alternate error state displays Missing title honestly."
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
    ]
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
          "To make the underlying agent and its access unnecessary",
          "To reuse the platform’s coding-task helper interface",
          "To guarantee every generated page will pass its tests"
        ],
        "answer": 1,
        "explanation": "An SDK offers reusable code for a supported workflow. Setup and permissions still matter, and the returned work still needs verification."
      },
      {
        "prompt": "Claude Code helps write an SDK script, but the configured service is unavailable. What should the script do?",
        "options": [
          "Invent a successful changed-file result",
          "Assume installing the toolkit downloaded every future answer",
          "Handle and report the failed task request"
        ],
        "answer": 2,
        "explanation": "A toolkit does not eliminate the system it calls. Meaningful error handling reports the actual failure instead of pretending work was completed."
      }
    ],
    "exam": {
      "prompt": "A developer already follows an API directly. What does adding its SDK mainly offer?",
      "options": [
        "New operations the underlying platform never offered",
        "Convenience code for supported requests and results",
        "Proof that all returned code is correct"
      ],
      "answer": 1,
      "explanation": "The toolkit can save connection work, but the platform determines supported operations. An SDK does not independently guarantee correctness or invent capabilities."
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
    ]
  },
  {
    "id": "pytorch",
    "title": "PyTorch",
    "chapter": 1,
    "kind": "network",
    "tagline": "PyTorch supplies tools for training models and using trained models.",
    "definition": "PyTorch is a framework for building, training, and running machine-learning models. Training compares predictions with examples and adjusts learned numbers. A separate demo can classify note text as Bug or Feature.",
    "steps": [
      "A labelled training example Fix Save / Bug enters a PyTorch experiment and a wrong Feature prediction appears. A demo model predicts Feature for Fix Save.",
      "The predicted and correct labels are compared, and the mistake indicator changes. Compare the prediction with Bug.",
      "The experiment updates number settings and a new test note is evaluated separately. Training updates learned numbers, then tries a held-out note."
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
          "The wrong prediction as proof that the example’s label should change",
          "Only the confidence of the prediction instead of the correct example",
          "The correct Bug label to measure the mistake and guide an update"
        ],
        "answer": 2,
        "explanation": "Training compares a prediction with the desired result. A confident mistake should inform an update, not replace the correct label."
      },
      {
        "prompt": "Claude Code’s experiment gets every practice note right. What is the useful next check?",
        "options": [
          "Repeat only the same practice notes until the score stays perfect",
          "Evaluate different labelled notes kept out of training",
          "Assume finishing the training command proves general accuracy"
        ],
        "answer": 1,
        "explanation": "Held-out examples check whether the model learned useful patterns beyond its practice cases. Perfect practice performance alone can hide memorization."
      }
    ],
    "exam": {
      "prompt": "The helper edits your project files to add PyTorch training code for your classifier. What has it actually changed?",
      "options": [
        "Your project’s experiment code, not automatically its own underlying model",
        "Its own coding model permanently through your ordinary request",
        "Every model installed on the computer without further work"
      ],
      "answer": 0,
      "explanation": "Editing the experiment code changes your project files. Updating a separate model requires running that training process; it is not the same as retraining the coding assistant."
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
      "A labelled training example Fix Save / Bug enters a PyTorch experiment and a wrong Feature prediction appears.",
      "The predicted and correct labels are compared, and the mistake indicator changes.",
      "The experiment updates number settings and a new test note is evaluated separately."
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
    ]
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
          "Only a label saying Local AI in the page",
          "A running compatible Ollama service with a suitable model",
          "The helper’s own model automatically renamed Ollama"
        ],
        "answer": 1,
        "explanation": "The app integration needs the real service, model files, and a usable connection. A new interface label does not supply them or change the coding assistant’s model."
      },
      {
        "prompt": "Claude Code deploys the website, but Ollama runs only on your laptop. What follows?",
        "options": [
          "The website deployment did not automatically host that local model",
          "Every visitor now has the laptop’s model running on the hosting service",
          "The local model continues on the laptop even when that computer is off"
        ],
        "answer": 0,
        "explanation": "Website files and a local model process are separate. Hosting the page does not move the Ollama service to the web host or keep an off computer running."
      }
    ],
    "exam": {
      "prompt": "The optional model is too large for the laptop’s resources. What should the helper investigate?",
      "options": [
        "A suitable smaller supported model and the app’s failure handling",
        "Whether a local label guarantees instant replies from any model",
        "Whether another website build automatically increases laptop memory"
      ],
      "answer": 0,
      "explanation": "A local model still has practical memory and computing needs. Choose a compatible setup and handle unavailable or slow responses honestly."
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
    ]
  },
  {
    "id": "llm",
    "title": "LLM",
    "chapter": 2,
    "kind": "predict",
    "tagline": "An LLM generates language and code from learned text patterns.",
    "definition": "LLM means large language model. It uses patterns learned during training to generate text, including code, one piece at a time. A natural or confident proposal can still contain a mistake.",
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
          "The file was certainly edited and all tests passed",
          "The model has permanently learned your app’s current files",
          "A proposed text change was generated"
        ],
        "answer": 2,
        "explanation": "A generated proposal is useful, but it is not evidence that tools applied it or ran tests. Check the actual changes and results."
      },
      {
        "prompt": "Claude Code claims it read app.js, but gives no file-based details. What is a useful request?",
        "options": [
          "Ask it to sound more confident without inspecting anything",
          "Inspect the actual file and ground the explanation in its contents",
          "Assume fluent descriptions prove access to the correct file"
        ],
        "answer": 1,
        "explanation": "Language can sound plausible without being grounded in the project. Actual file inspection provides the evidence needed for a reliable explanation."
      }
    ],
    "exam": {
      "prompt": "The proposed Save code looks right but fails a real check. What should happen next?",
      "options": [
        "Treat confident generated comments as stronger evidence than the failure",
        "Use the failure to repair the proposal and rerun the check",
        "Declare success because the model produced valid-looking text"
      ],
      "answer": 1,
      "explanation": "The check tests behaviour that a draft alone cannot establish. Use its feedback to improve the actual work and verify the result."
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
    ]
  },
  {
    "id": "tokens",
    "title": "Tokens",
    "chapter": 2,
    "kind": "tokens",
    "tagline": "Tokens are the smaller text pieces a model processes and counts.",
    "definition": "Tokens are units a text model uses to process language and code. A piece might be a word, part of a word, or punctuation. A coding request’s word count therefore does not determine its exact token count.",
    "steps": [
      "A large readable prompt appears as a full sentence. Type Add a Save button.",
      "Five clearly labelled text-piece cards move apart, with spaces explained as simplified. Separate the sentence into Add / a / Save / button / .",
      "Each piece receives an example number; a note says Actual splits depend on the model. Assign illustrative number labels and show five pieces."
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
          "Yes, every model uses precisely one token per word",
          "No, words and punctuation can be divided into different pieces",
          "No, tokens count only files and ignore the request text"
        ],
        "answer": 1,
        "explanation": "Tokens are model text pieces rather than a universal word count. The relevant tokenizer determines the actual split, including code and punctuation."
      },
      {
        "prompt": "Claude Code receives a long log. Which change can reduce unnecessary text usage?",
        "options": [
          "Remove the actual error and keep only the longest unrelated section",
          "Assume repeating the same log never uses additional token space",
          "Send the relevant error section instead of repeated unrelated lines"
        ],
        "answer": 2,
        "explanation": "Useful context matters more than repeated volume. A focused error excerpt can preserve needed evidence while removing irrelevant text."
      }
    ],
    "exam": {
      "prompt": "Two models count the same Save request differently. What should you conclude?",
      "options": [
        "The request must have secretly changed because exact text cannot differ in count",
        "One model is necessarily counting successful tests instead of text",
        "They may use different token-splitting systems"
      ],
      "answer": 2,
      "explanation": "Identical text can be split differently by different tokenizers. Exact counts should be checked with the system relevant to the model being used."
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
      "A large readable prompt appears as a full sentence.",
      "Five clearly labelled text-piece cards move apart, with spaces explained as simplified.",
      "Each piece receives an example number; a note says Actual splits depend on the model."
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
    ]
  },
  {
    "id": "context",
    "title": "Context windows",
    "chapter": 2,
    "kind": "context",
    "tagline": "A context window is limited working space for one model request.",
    "definition": "The context window is the limited information a model can use for a request. Instructions, messages, file excerpts, and tool results can share that space. The response also needs room within the supported limits.",
    "steps": [
      "A context panel receives the task and a compact instruction card. Place Fix Save and its instructions in working space.",
      "Relevant file and error excerpts enter; unrelated long logs remain outside. Add app.js and the failing Save test.",
      "The capacity meter shows reserved response room while irrelevant material is removed. Keep space for the proposed change."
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
          "Every unrelated log before including the failing code",
          "Only a claim that the project worked last month",
          "The current task, relevant app file, and actual failure details"
        ],
        "answer": 2,
        "explanation": "Specific current evidence helps the helper investigate the real problem. Unrelated volume or old claims can crowd out the information needed for the fix."
      },
      {
        "prompt": "Claude Code’s working space is crowded by repeated logs. What should you try?",
        "options": [
          "Keep the relevant error and remove redundant unrelated material",
          "Keep adding duplicates because context space expands without limit",
          "Expect omitted code to be available merely because it exists on disk"
        ],
        "answer": 0,
        "explanation": "The available space is limited. Relevant file inspection and focused excerpts preserve useful evidence; missing material must be read or supplied before it can be used."
      }
    ],
    "exam": {
      "prompt": "A new request omits an important earlier decision. What is a reasonable step?",
      "options": [
        "Supply or retrieve that decision again and check the helper uses it",
        "Assume ordinary conversation permanently changed the model’s learned settings",
        "Treat any generated guess about the decision as reliable memory"
      ],
      "answer": 0,
      "explanation": "Working context is different from permanent learned settings. The app can retain or retrieve information, but you should not assume an omitted detail is automatically available."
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
      "A context panel receives the task and a compact instruction card.",
      "Relevant file and error excerpts enter; unrelated long logs remain outside.",
      "The capacity meter shows reserved response room while irrelevant material is removed."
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
    ]
  },
  {
    "id": "inference",
    "title": "Inference",
    "chapter": 2,
    "kind": "network",
    "tagline": "Inference uses a trained model’s existing settings to produce a new result.",
    "definition": "Inference is using a model after training. A new coding request produces a response from the model’s existing learned settings. Ordinary generation does not normally update those settings permanently.",
    "steps": [
      "A new coding request enters a panel marked Already trained. Supply Add a Save button to a trained model.",
      "A processing indicator advances while the learned-settings panel remains fixed. Calculate a response with existing numbers.",
      "A new Save-handler draft appears, with a clear note that no training update happened. Return a fresh code draft."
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
          "Automatically rewriting the model’s learned settings for all future users",
          "Using the trained model to produce that response",
          "Saving app.js in Git history"
        ],
        "answer": 1,
        "explanation": "Inference uses existing learned settings for a new input. Editing a project file or recording a commit is a different kind of action."
      },
      {
        "prompt": "You correct Claude Code’s proposal and ask again. What can change without retraining?",
        "options": [
          "The supplied context and the resulting proposal",
          "The entire underlying model permanently for every user",
          "Every installed model’s weights merely because you read the reply"
        ],
        "answer": 0,
        "explanation": "New information can guide a different response in the current interaction. It does not imply a training update to the model’s permanent learned numbers."
      }
    ],
    "exam": {
      "prompt": "The helper produced a new code draft, but the app is unchanged. What is still needed?",
      "options": [
        "Assume generating a response automatically edits every relevant file",
        "Run model training instead of applying the app patch",
        "Apply the intended file change and verify the result"
      ],
      "answer": 2,
      "explanation": "A response from inference can propose code. The surrounding tools or developer must apply it and run appropriate checks before claiming the app changed."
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
      "A new coding request enters a panel marked Already trained.",
      "A processing indicator advances while the learned-settings panel remains fixed.",
      "A new Save-handler draft appears, with a clear note that no training update happened."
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
    ]
  },
  {
    "id": "rag",
    "title": "RAG",
    "chapter": 3,
    "kind": "rag",
    "tagline": "RAG retrieves useful information and supplies it before generating a reply.",
    "definition": "RAG means retrieval-augmented generation. It finds relevant information and supplies it to a model with the question. A project explanation can then use the actual storage documentation instead of an unsupported guess.",
    "steps": [
      "Search results select docs/storage.md rather than an unrelated file. Search for Save storage behaviour.",
      "The line Saved in browser storage enters the model input with the source filename. Put the documented storage passage beside the question.",
      "The reply says Save uses browser storage and cites docs/storage.md for checking. Explain Save and link to the supporting file."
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
          "Guess from the function name without reading its contents",
          "Train the model on the whole project for this one question",
          "Inspect the storage code and relevant documentation before answering"
        ],
        "answer": 2,
        "explanation": "Looking up relevant evidence can ground the reply in the actual project. It is different from retraining the model or guessing from a name."
      },
      {
        "prompt": "Claude Code cites docs/storage.md, but the file describes a different app version. What should happen?",
        "options": [
          "Trust any citation regardless of whether it supports the present claim",
          "Hide the source link so the mismatch is less visible",
          "Check current code and update or qualify the explanation"
        ],
        "answer": 2,
        "explanation": "A citation enables checking; it is not a guarantee. Verify that the retrieved information is current and supports the actual explanation."
      }
    ],
    "exam": {
      "prompt": "The project’s storage implementation changes. How can a retrieval-based helper use that update?",
      "options": [
        "Keep the old passage because one retrieval permanently taught the model",
        "Assume the model knows every file edit without inspecting it",
        "Read or index the updated information and supply the relevant part"
      ],
      "answer": 2,
      "explanation": "The updated information must become available to the retrieval and request process. Looking it up is separate from changing learned model settings."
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
      "Search results select docs/storage.md rather than an unrelated file.",
      "The line Saved in browser storage enters the model input with the source filename.",
      "The reply says Save uses browser storage and cites docs/storage.md for checking."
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
    ]
  },
  {
    "id": "embeddings",
    "title": "Embeddings",
    "chapter": 3,
    "kind": "vectors",
    "tagline": "Embeddings represent content with numbers that help compare related meanings.",
    "definition": "An embedding is a list of numbers representing content such as note text. Software compares these lists to find related meanings. A search for repair Save can match a note saying fix Save button.",
    "steps": [
      "The note Fix Save button becomes a labelled example number list. Create number lists for saved note text.",
      "The query and note number lists are compared, distinct from an unrelated layout note. Represent repair Save with the compatible model.",
      "The search highlights Fix Save button, with a reminder to check the match. Return the related Save note."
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
          "They can compare related meaning despite different wording",
          "They guarantee the phrases are identical in every situation",
          "They replace every stored note with a verified written answer"
        ],
        "answer": 0,
        "explanation": "Embeddings can connect related wording through comparable number lists. This supports candidate search rather than a guarantee of identity or correctness."
      },
      {
        "prompt": "Claude Code’s semantic search returns a layout note that is not about Save. What should it check?",
        "options": [
          "Whether every similar number list must be a correct result",
          "The candidate matches and how similarity is being used",
          "Whether changing the result label proves its meaning is right"
        ],
        "answer": 1,
        "explanation": "Similarity can produce imperfect candidates. Inspect actual results, representations, and useful constraints rather than treating a score as proof."
      }
    ],
    "exam": {
      "prompt": "Stored note embeddings use one model, but the query uses an incompatible representation. What should the helper fix?",
      "options": [
        "Use compatible embedding representations for query and stored notes",
        "Require every query to repeat the exact saved note words",
        "Assume all number lists mean the same thing regardless of their model"
      ],
      "answer": 0,
      "explanation": "Meaningful comparison needs compatible representations. A common approach uses the same embedding model for the stored content and the query."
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
      "The note Fix Save button becomes a labelled example number list.",
      "The query and note number lists are compared, distinct from an unrelated layout note.",
      "The search highlights Fix Save button, with a reminder to check the match."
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
    ]
  },
  {
    "id": "vector-db",
    "title": "Vector databases",
    "chapter": 3,
    "kind": "search",
    "tagline": "A vector database stores number lists and finds similar saved items.",
    "definition": "A vector database stores embeddings and searches for similar representations. A note record can also keep its text, Bug tag, and source id. Filters can narrow the search before records are returned.",
    "steps": [
      "A structured table visibly gains the Fix Save button record. Save note text, number list, Bug tag and source id.",
      "The query number list activates comparison rows while the Bug filter excludes Feature records. Compare repair Save within Bug-tagged records.",
      "The matching Fix Save button record returns with source id note-7. Show a matching note with its id."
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
          "Only a large similarity score with no category information",
          "A rule that every similar note must automatically be a Bug",
          "Compatible embeddings plus reliable Bug tags for filtering"
        ],
        "answer": 2,
        "explanation": "Representations support similarity, while useful record details support filters. A score alone does not establish that the note belongs to the requested category."
      },
      {
        "prompt": "Codex returns a matching note without its id or text. What is missing for a useful result?",
        "options": [
          "Only a more confident sentence declaring it correct",
          "Proof that vector storage generates the final reply automatically",
          "The original content and identifying details needed to inspect it"
        ],
        "answer": 2,
        "explanation": "A similarity match is useful when the app can retrieve and identify its actual content. Source details let the user inspect the candidate rather than trust a bare score."
      }
    ],
    "exam": {
      "prompt": "The first similar note is unrelated to the Save bug. What should the coding helper do?",
      "options": [
        "Treat the first similarity result as guaranteed correct",
        "Train its own underlying model by renaming the stored row",
        "Check candidates and improve retrieval or filters"
      ],
      "answer": 2,
      "explanation": "Retrieval can miss the desired information. Inspect the candidates and the search design; renaming a row or trusting rank alone does not resolve the mismatch."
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
      "A structured table visibly gains the Fix Save button record.",
      "The query number list activates comparison rows while the Bug filter excludes Feature records.",
      "The matching Fix Save button record returns with source id note-7."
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
    ]
  },
  {
    "id": "mcp",
    "title": "MCP",
    "chapter": 3,
    "kind": "mcp",
    "tagline": "MCP provides shared rules for connecting compatible AI apps and tools.",
    "definition": "MCP means Model Context Protocol. Compatible apps use its message rules to discover and call tools or access information. A configured browser tool can return observations about the Notes preview to a coding helper.",
    "steps": [
      "A tool panel describes inspect_page and its required page address. List the configured inspect-page tool.",
      "A clearly labelled MCP request travels from helper to permitted browser tool. Send the Notes preview address using the shared protocol.",
      "The tool returns Save button missing and a page snapshot to the coding helper. Return observed page information."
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
          "Yes, a listed tool overrides all access restrictions",
          "Yes, compatible messages automatically supply every required credential",
          "No, configuration and permission rules still apply"
        ],
        "answer": 2,
        "explanation": "MCP helps compatible systems communicate. It does not bypass required access or the rules enforced by the helper and tool."
      },
      {
        "prompt": "Claude Code calls a permitted page-inspection tool and sees Save missing. What does that result provide?",
        "options": [
          "Proof that the tool already edited and fixed the page",
          "A permanent training update to the helper’s model",
          "An observation to use when deciding the next coding step"
        ],
        "answer": 2,
        "explanation": "The tool returns information about the page. The helper can use that evidence to choose a repair, but inspection itself is not an edit or training operation."
      }
    ],
    "exam": {
      "prompt": "A browser tool for your coding task is not configured. What is a sensible next step?",
      "options": [
        "Use another available permitted check or set up the needed connection",
        "Claim the page was checked because the protocol exists",
        "Assume all tools using MCP are available in every session"
      ],
      "answer": 0,
      "explanation": "A protocol standard does not mean every tool is installed or accessible. Use actual available capabilities and report any required setup honestly."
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
      "A tool panel describes inspect_page and its required page address.",
      "A clearly labelled MCP request travels from helper to permitted browser tool.",
      "The tool returns Save button missing and a page snapshot to the coding helper."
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
    ]
  },
  {
    "id": "agents",
    "title": "Agents",
    "chapter": 3,
    "kind": "agent",
    "tagline": "An agent chooses actions and uses their results to pursue a task.",
    "definition": "An AI agent combines a model with tools and a work process. It can read files, make a change, inspect the result, and decide whether more work is needed. Allowed tools and limits shape what it can do.",
    "steps": [
      "The helper opens actual project files and the reported error. Read app.js and the failing Save test.",
      "A before/after diff appears and the app.js file receives the edit. Apply the Save-handler patch.",
      "Test feedback changes from failing to passing; a finish decision follows the checked result. Run the test and finish or repair."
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
          "The actual failure details to choose a focused repair",
          "Only its earlier promise that the patch would work",
          "Repeatedly rerun the same test without reading the result"
        ],
        "answer": 0,
        "explanation": "An agent’s actions should be guided by observations. The failure provides information for a repair; repeating actions without using feedback does not make useful progress."
      },
      {
        "prompt": "Claude Code explains a patch but has not edited a file. Has it completed a request to fix the app?",
        "options": [
          "No, it still needs to apply the authorized change and check it",
          "Yes, a good explanation necessarily changes the app",
          "Yes, describing a tool action proves it happened"
        ],
        "answer": 0,
        "explanation": "A proposed plan or explanation is different from an action in the project. Completion needs the intended file change and evidence that it works."
      }
    ],
    "exam": {
      "prompt": "The helper keeps searching without reaching a result. What would improve the agent workflow?",
      "options": [
        "A useful next-step rule, suitable limits, and a clear finishing condition",
        "Remove all limits and repeat the same search indefinitely",
        "Treat any longer response as proof the task is finished"
      ],
      "answer": 0,
      "explanation": "A good loop uses evidence to select productive steps and knows how to finish or report a genuine limitation. More repetition alone is not progress."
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
      "The helper opens actual project files and the reported error.",
      "A before/after diff appears and the app.js file receives the edit.",
      "Test feedback changes from failing to passing; a finish decision follows the checked result."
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
    ]
  },
  {
    "id": "finetuning",
    "title": "Fine-tuning",
    "chapter": 3,
    "kind": "training",
    "tagline": "Fine-tuning uses extra training to adapt an existing model’s learned settings.",
    "definition": "Fine-tuning is additional training of an already-trained model on selected examples. It changes learned settings to adapt behaviour. A separate code-review experiment might learn a consistent Summary and Tests format.",
    "steps": [
      "A training dataset shows a few curated code-review input/output pairs. Pair code changes with reviewed Summary/Tests replies.",
      "The training job advances and learned-number files change; it is labelled Your experiment. Update a separate model's learned settings.",
      "A held-out code change produces Summary/Tests output that is evaluated against expectations. Review an unseen change and check quality."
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
          "No, it is an instruction for the reply rather than a training update",
          "Yes, every formatting request permanently changes model settings",
          "Yes, a longer prompt always counts as extra model training"
        ],
        "answer": 0,
        "explanation": "A prompt can guide the current response without updating learned settings. Fine-tuning requires a separate additional training process."
      },
      {
        "prompt": "Claude Code prepares a model adaptation experiment. How should it check useful improvement?",
        "options": [
          "Evaluate new review cases kept out of training",
          "Judge only the examples used during the extra practice",
          "Assume completing the training job guarantees all future reviews"
        ],
        "answer": 0,
        "explanation": "Held-out cases help establish whether the adapted behaviour generalizes. Familiar examples alone can conceal memorization or degraded performance on new work."
      }
    ],
    "exam": {
      "prompt": "You need the current contents of app.js in a review. Which first approach fits that need?",
      "options": [
        "Read the actual file and supply its relevant contents",
        "Fine-tune only so the model guesses today’s file from old examples",
        "Assume a preferred writing style guarantees knowledge of every file edit"
      ],
      "answer": 0,
      "explanation": "Retrieval or file inspection supplies current facts. Fine-tuning changes learned behaviour and is not a substitute for reading changing project information."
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
      "A training dataset shows a few curated code-review input/output pairs.",
      "The training job advances and learned-number files change; it is labelled Your experiment.",
      "A held-out code change produces Summary/Tests output that is evaluated against expectations."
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
    ]
  },
  {
    "id": "git",
    "title": "Git",
    "chapter": 4,
    "kind": "git",
    "tagline": "Git records project history and supports separate lines of work.",
    "definition": "Git is a version-control tool. A commit records chosen file changes with a message and history. A branch gives a Save-button experiment a separate line of work that can be compared and combined later.",
    "steps": [
      "A code diff is selected for the next recorded checkpoint. Inspect the changed app.js diff and stage it.",
      "A new commit card appears on the project's history line. Create a local commit with a useful message.",
      "The branch gains an experimental commit and a comparison with the main line. Create a separate Save-button experiment branch."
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
          "Only the commit message before selecting any files",
          "The diff and which intended changes belong in the commit",
          "Assume every unrelated file edit should be included automatically"
        ],
        "answer": 1,
        "explanation": "A useful checkpoint records the intended work. Inspecting the diff helps separate the requested change from unrelated files before committing."
      },
      {
        "prompt": "Codex makes a local commit. What has definitely happened?",
        "options": [
          "The public website has necessarily been updated",
          "The chosen change is recorded in local project history",
          "Every collaborator has downloaded the files automatically"
        ],
        "answer": 1,
        "explanation": "Git records a local version. Uploading commits and deploying a site are additional operations or configured workflows."
      }
    ],
    "exam": {
      "prompt": "You want to compare a Save experiment with the working app. Which Git approach helps?",
      "options": [
        "Use a separate branch and review its changes before combining them",
        "Assume every local edit automatically creates an experiment branch",
        "Remove history so only the newest experimental file remains"
      ],
      "answer": 0,
      "explanation": "A branch keeps the experiment on a separate line of work. Its changes can be compared and merged later without discarding useful history."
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
      "A code diff is selected for the next recorded checkpoint.",
      "A new commit card appears on the project's history line.",
      "The branch gains an experimental commit and a comparison with the main line."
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
    ]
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
          "An authorized push of the recorded commit",
          "Another local commit with the same files but no upload",
          "A claim that local history and online history always match immediately"
        ],
        "answer": 0,
        "explanation": "A local commit is not automatically sent online. A push transfers the recorded work to the remote repository."
      },
      {
        "prompt": "Codex prepares a pull request. What makes it useful to review?",
        "options": [
          "Only a confident title declaring the change perfect",
          "Automatic acceptance before anyone inspects the change",
          "A clear diff, purpose, and actual relevant check results"
        ],
        "answer": 2,
        "explanation": "A pull request presents work for assessment. The actual changes and evidence let a reviewer judge it; confidence is not a substitute."
      }
    ],
    "exam": {
      "prompt": "The Notes source is private on GitHub. Can authorized hosting still publish a public app?",
      "options": [
        "No, every public visitor must join the private source repository",
        "Yes, source access and deployed-site access can be separate",
        "Yes, but only by giving visitors the owner’s credentials"
      ],
      "answer": 1,
      "explanation": "An authorized host can build private source into a public website. Visitors can use the result without receiving private repository or account access."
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
    ]
  },
  {
    "id": "npm",
    "title": "npm",
    "chapter": 4,
    "kind": "packages",
    "tagline": "npm installs JavaScript packages and runs commands defined by the project.",
    "definition": "npm is a package-management tool for JavaScript projects. It installs reusable code and can run named scripts. package.json lists the project’s packages and commands, while a lockfile records resolved versions.",
    "steps": [
      "Dependencies and test/build commands are highlighted in package.json. Inspect package.json packages and scripts.",
      "The terminal installation completes and exact resolved versions are shown. Install packages using the lockfile.",
      "The command produces dist files and a success or meaningful error result. Execute npm run build."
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
          "Assume every project uses the same universal build steps",
          "Use the last install command as the build instructions",
          "Read the build script defined in package.json"
        ],
        "answer": 2,
        "explanation": "npm runs the named command the project defines. Inspecting that script connects the check to the actual project rather than a generic assumption."
      },
      {
        "prompt": "Claude Code installs Three.js. Does installation prove the Notes preview works?",
        "options": [
          "No, the app must use it and the preview still needs checking",
          "Yes, an installed graphics package automatically creates correct animation",
          "Yes, package installation publishes the preview to every device"
        ],
        "answer": 0,
        "explanation": "Installation supplies code. The developer must integrate it, verify behaviour, and separately publish any intended website."
      }
    ],
    "exam": {
      "prompt": "You want consistent package versions on another computer. What should the helper preserve and use?",
      "options": [
        "Only package names while choosing arbitrary newer versions",
        "The project’s lockfile and intended installation process",
        "A build success message without its source configuration"
      ],
      "answer": 1,
      "explanation": "A lockfile records the resolved versions used by the project. Keeping it supports consistent setup instead of selecting unrelated versions each time."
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
      "Dependencies and test/build commands are highlighted in package.json.",
      "The terminal installation completes and exact resolved versions are shown.",
      "The command produces dist files and a success or meaningful error result."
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
    ]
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
          "Assume the build alone proves the public site is reachable",
          "Verify deployment and open the actual public address",
          "Check only that the source folder exists"
        ],
        "answer": 1,
        "explanation": "A local build checks preparation. Deployment and public reachability are separate results that need verification at the real address."
      },
      {
        "prompt": "Claude Code opens the deployed page, but Save fails there. What should it investigate?",
        "options": [
          "Only whether the local build previously passed",
          "Whether a reachable homepage guarantees every feature works",
          "The actual hosted behaviour and its request or storage requirements"
        ],
        "answer": 2,
        "explanation": "A page loading does not establish that its operations work. Check the deployed Save path and the services or storage it actually uses."
      }
    ],
    "exam": {
      "prompt": "The Notes website is hosted, while its optional model runs only on your laptop. What should the helper report?",
      "options": [
        "All visitors now run that laptop model automatically through Vercel",
        "The local-model feature needs a separately usable connection or hosting setup",
        "The local service was necessarily included just because the page was published"
      ],
      "answer": 1,
      "explanation": "Website files and a local model process are separate. Explain the real connection requirements rather than implying publishing moved every local service."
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
    ]
  },
  {
    "id": "frontend",
    "title": "Frontend",
    "chapter": 0,
    "kind": "frontend",
    "tagline": "The frontend is the visible, interactive part of an app.",
    "definition": "The frontend is the screen you see and use, including text, inputs, buttons, and results. In a Notes app, it lets you type a title, press Save, and read the returned feedback.",
    "steps": [
      "A blank app preview gains clear interactive screen elements. Add input, Save and note list.",
      "Text enters the input and the pointer activates the button. Type Meeting ideas and press Save.",
      "The preview presents the actual result without inventing a successful save. Display a saved note or reported error."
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
        "prompt": "Claude Code shows Saved immediately after every tap, even when storage fails. What should change?",
        "options": [
          "Keep the success message because the button responded",
          "Show feedback based on the actual save result",
          "Treat the visible title as proof of permanent storage"
        ],
        "answer": 1,
        "explanation": "The frontend should represent what happened honestly. A responding button is different from a confirmed save, so failures need useful feedback too."
      },
      {
        "prompt": "You ask Codex to verify the Notes screen. Which check is useful?",
        "options": [
          "Inspect only a still screenshot with no interactions",
          "Type a title, use Save, and inspect the actual displayed result",
          "Assume visually attractive controls are automatically functional"
        ],
        "answer": 1,
        "explanation": "A frontend is interactive. Trying the controls and observing their results checks behaviour that a still image cannot establish."
      }
    ],
    "exam": {
      "prompt": "The interface looks correct, but reopening the app loses notes. What should the helper investigate?",
      "options": [
        "Only whether the visible cards use the same spacing",
        "Whether any displayed title automatically creates a permanent record",
        "The saving and loading process as well as screen state"
      ],
      "answer": 2,
      "explanation": "Temporary display state and persistent storage are different. A complete fix needs to inspect how notes are saved and restored, not only their appearance."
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
      "A blank app preview gains clear interactive screen elements.",
      "Text enters the input and the pointer activates the button.",
      "The preview presents the actual result without inventing a successful save."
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
    ]
  },
  {
    "id": "backend",
    "title": "Backend",
    "chapter": 1,
    "kind": "backend",
    "tagline": "The backend handles rules and work behind an app’s screen.",
    "definition": "The backend is code that handles work behind the visible interface. It can check a Notes request, save a record, and return a result. For a website, this work often runs on serving software outside the visitor’s browser.",
    "steps": [
      "The incoming title request reaches the backend code panel. Accept the app's create-note message.",
      "A valid title passes a check and a note record is inserted; blank title is rejected. Validate the title and save a record.",
      "A truthful reply reaches the preview and determines its feedback. Send success or error to the frontend."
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
          "Only make the success message more detailed",
          "Perform and verify the storage operation before reporting success",
          "Assume a valid response format is equivalent to saving"
        ],
        "answer": 1,
        "explanation": "The backend must do the requested work. A reply describing success does not establish that a record was stored or can be retrieved later."
      },
      {
        "prompt": "Claude Code validates titles only in the visitor’s screen. What should a notes service also do?",
        "options": [
          "Enforce the required rules when handling its own requests",
          "Trust every request because the usual screen already checks it",
          "Treat a earlier valid title as validation for all later requests"
        ],
        "answer": 0,
        "explanation": "A service can receive requests that do not come through the expected screen. Its backend needs to enforce its own rules before performing the work."
      }
    ],
    "exam": {
      "prompt": "The app’s screen responds, but saved records disappear. Which evidence should the helper collect?",
      "options": [
        "Only whether the button gained a click animation",
        "Only whether the response contains a success-shaped message",
        "The actual save operation, stored data, and retrieval result"
      ],
      "answer": 2,
      "explanation": "Inspect the work and its lasting result. Visible activity or a successful-looking reply alone cannot verify persistence."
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
      "The incoming title request reaches the backend code panel.",
      "A valid title passes a check and a note record is inserted; blank title is rejected.",
      "A truthful reply reaches the preview and determines its feedback."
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
    ]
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
          "Only that a command was typed into the terminal",
          "Whether every started process serves the same default address",
          "The actual listening address and a working page response"
        ],
        "answer": 2,
        "explanation": "A command attempt is not a confirmed running service. Inspect startup output and request the intended page to verify the usable address."
      },
      {
        "prompt": "Claude Code gets a page-not-found response for /notes. What does that show?",
        "options": [
          "The server is necessarily completely unreachable",
          "A server replied, but did not provide the requested page",
          "The Notes page loaded successfully because any reply means success"
        ],
        "answer": 1,
        "explanation": "An error response establishes that a server answered. It does not mean the requested page exists or was served successfully."
      }
    ],
    "exam": {
      "prompt": "The preview works on the helper’s computer but not another device. What should be investigated?",
      "options": [
        "Assume starting locally automatically exposes the page everywhere",
        "Treat a different device’s failure as proof the local page cannot work",
        "The actual serving address and the connection allowed from that device"
      ],
      "answer": 2,
      "explanation": "Local service reachability and access from another device can differ. Check the actual address and connection setup rather than treating them as identical."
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
    ]
  },
  {
    "id": "database",
    "title": "Database",
    "chapter": 1,
    "kind": "database",
    "tagline": "A database organizes information that software can save, find, and update.",
    "definition": "A database stores organized information as records a program can work with. The Notes app can save id note-7 and title Meeting ideas, then query that record when it opens again.",
    "steps": [
      "A structured records table gains the note row. Insert id note-7 and title Meeting ideas.",
      "A query selects the stored row while the app's empty screen waits for the result. Query note-7 after reopening.",
      "The Meeting ideas note returns in the reopened preview with its original id. Return the saved record to the app."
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
          "Whether the record is actually saved and retrieved from lasting storage",
          "Only whether the title stays in a temporary screen variable",
          "Whether showing the note automatically made every model remember it"
        ],
        "answer": 0,
        "explanation": "Temporary screen state is different from lasting storage. Check the record write and the later retrieval that should restore it."
      },
      {
        "prompt": "Claude Code retrieves note-7 with the wrong title. What should be investigated?",
        "options": [
          "The stored record and the query used to identify it",
          "Only whether the response used a valid text value",
          "Assume every successfully stored value is factually correct"
        ],
        "answer": 0,
        "explanation": "A value can be stored and returned successfully while representing the wrong item or content. Inspect both the record and how it was selected."
      }
    ],
    "exam": {
      "prompt": "You want to verify persistence. Which test best matches the request?",
      "options": [
        "Count only how many times the Save button was pressed",
        "Save a known note, reopen, and compare the retrieved id and title",
        "Judge the visible note before any reload or reopening"
      ],
      "answer": 1,
      "explanation": "Persistence means information remains available beyond the current session. Reopening and retrieving the same identified item checks that useful behaviour."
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
      "A structured records table gains the note row.",
      "A query selects the stored row while the app's empty screen waits for the result.",
      "The Meeting ideas note returns in the reopened preview with its original id."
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
    ]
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
          "No, shared remote storage and a usable phone connection still need checking",
          "Yes, any local saved note is automatically stored in the cloud",
          "Yes, opening the same app address transfers all browser data"
        ],
        "answer": 0,
        "explanation": "Local browser storage does not automatically become a shared remote record. A cross-device feature needs the intended service and authorized access."
      },
      {
        "prompt": "Claude Code connects remote storage, but the phone has no connection or local copy. What should the app report?",
        "options": [
          "A successful sync because cloud storage removes all network requirements",
          "That signing in once downloaded every future note permanently",
          "It cannot fetch that remote note now, rather than claiming a fresh successful sync"
        ],
        "answer": 2,
        "explanation": "Fetching a new remote copy requires a connection. A previously stored local copy is a separate possibility and should not be confused with a fresh sync."
      }
    ],
    "exam": {
      "prompt": "Someone knows the storage service’s address. Does that alone authorize reading private notes?",
      "options": [
        "Yes, cloud information is public by definition",
        "Yes, any compatible network request overrides permissions",
        "No, the service must still enforce its access rules"
      ],
      "answer": 2,
      "explanation": "Cloud describes the delivery of computing and storage. Access control is a separate requirement that the app and service must enforce."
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
    ]
  },
  {
    "id": "frontier-model",
    "title": "Frontier model",
    "chapter": 2,
    "kind": "frontier",
    "tagline": "A frontier model is near the leading edge of current AI capability.",
    "definition": "A frontier model is near the leading edge of AI capability for its time. Relevant evaluations test difficult tasks. The leading edge can move as models improve, and a model can still fail a particular coding job.",
    "steps": [
      "Three specific coding-task cards enter a comparison workspace. Test Save bug, data migration and page change cases.",
      "Task result cards reveal passing/failing checks for each illustrative model. Use actual test results rather than a model name.",
      "A capability marker advances with the checked results, without implying perfection. A later model performs better on the relevant tests."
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
          "The label as a guarantee that the observed failures do not count",
          "Only whether its name is the newest one you recognize",
          "Its actual performance on the relevant project task"
        ],
        "answer": 2,
        "explanation": "A broad capability label does not override evidence from your task. Models can be advanced and still fail particular work."
      },
      {
        "prompt": "A newer model handles more relevant checked coding cases. What can happen to the frontier?",
        "options": [
          "The leading capability boundary can advance",
          "The earlier frontier label stays permanently decisive",
          "The new results cannot matter unless a model name changes"
        ],
        "answer": 0,
        "explanation": "Frontier is relative to capability for a time. Better relevant results can change which systems lead; a label is not a permanent certificate."
      }
    ],
    "exam": {
      "prompt": "Codex or Claude Code uses a strong model and claims Save is fixed. What should still be requested?",
      "options": [
        "The actual file change and relevant verification evidence",
        "No checks because frontier capability guarantees correct code",
        "A more confident completion message instead of testing"
      ],
      "answer": 0,
      "explanation": "Even strong models can make mistakes. File changes and useful checks establish what happened in this project more reliably than capability labels or confidence."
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
      "Three specific coding-task cards enter a comparison workspace.",
      "Task result cards reveal passing/failing checks for each illustrative model.",
      "A capability marker advances with the checked results, without implying perfection."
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
    ]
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
          "No, its reply must always include an image and audio",
          "Yes, it used more than one kind of input",
          "No, a text reply proves it ignored every image"
        ],
        "answer": 1,
        "explanation": "Multimodal capability can concern the input types used. A system does not have to generate every kind of media in its response."
      },
      {
        "prompt": "Codex says Save is visible, but the screenshot shows it missing. What is a useful next check?",
        "options": [
          "Trust the interpretation because image input guarantees perfect recognition",
          "Assume the screenshot changed merely because the reply disagrees",
          "Compare the actual image and current UI code, then verify the page"
        ],
        "answer": 2,
        "explanation": "Image interpretation can be mistaken. Inspect the evidence and the current page rather than treating a confident description as proof."
      }
    ],
    "exam": {
      "prompt": "The screenshot shows Save after a repair. What additional check verifies its function?",
      "options": [
        "Assume a still image proves that pressing it saves a note",
        "Use the actual control and observe the intended result",
        "Treat accepting an image as evidence the code was already tested"
      ],
      "answer": 1,
      "explanation": "A screenshot establishes visible appearance at a moment. Interaction behaviour requires actually using the control and checking the result."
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
    ]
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
          "Its licence, compatible software, and required resources",
          "Assume any download grants unrestricted use on every device",
          "Assume weight files contain every original training document"
        ],
        "answer": 0,
        "explanation": "Available weights are one property of a release. Rights and practical running requirements remain separate and need to be checked."
      },
      {
        "prompt": "Claude Code writes integration code for an open-weight model. Does that prove Claude Code’s own model is open-weight?",
        "options": [
          "Yes, writing the integration publishes all the helper’s model settings",
          "No, the app’s integrated model and the coding helper are separate systems",
          "Yes, every model mentioned in a project shares the same release terms"
        ],
        "answer": 1,
        "explanation": "A helper can write software connecting a separate model without sharing that model’s architecture, release terms, or underlying implementation."
      }
    ],
    "exam": {
      "prompt": "The model your coding helper integrates publishes weights but not training examples. Is that possible?",
      "options": [
        "No, weights are simply the full training collection in another file",
        "No, available weights alone guarantee every training step is public",
        "Yes, learned-number files and training data are different parts of a release"
      ],
      "answer": 2,
      "explanation": "Weights are learned settings rather than the original training collection. Available weights alone do not establish a fully open-source release."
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
    ]
  },
  {
    "id": "parameters",
    "title": "Parameters",
    "chapter": 2,
    "kind": "parameters",
    "tagline": "Parameters are learned numbers shaping a model’s calculations.",
    "definition": "Model parameters are numerical settings learned during training, including weights. A separate note classifier uses them to calculate a Bug or Feature result. The three displayed values are a teaching simplification, not a complete real model.",
    "steps": [
      "A model-settings panel displays three illustrative fixed numerical values. Show the classifier's trained numerical settings.",
      "New note text travels through the model while settings stay fixed and Bug appears. Use Fix Save to produce a Bug label.",
      "A separate Training action changes selected numbers and then tests a new note. Correct an example and update learned settings."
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
        "prompt": "Codex’s separate classifier labels Fix Save as Bug without training. What do its parameters do?",
        "options": [
          "Count how many words your coding request may contain",
          "Supply existing learned settings for the calculation",
          "Automatically become a copy of every new note"
        ],
        "answer": 1,
        "explanation": "Inference uses existing learned numerical settings. Those settings are different from an input-text limit or a database storing each new note."
      },
      {
        "prompt": "One coding model has more parameters. Does that alone prove it will fix your app better?",
        "options": [
          "No, relevant results also depend on design, training, and the task",
          "Yes, parameter count guarantees every generated change is correct",
          "Yes, more parameters necessarily means a larger usable context window"
        ],
        "answer": 0,
        "explanation": "Parameter count is one model property. It is not a complete quality measure or a context limit; relevant verified performance still matters."
      }
    ],
    "exam": {
      "prompt": "Claude Code prepares corrected classifier examples. Which process can change that classifier’s learned numbers?",
      "options": [
        "Only a normal prediction with the same fixed model",
        "A separate training update using the feedback",
        "Only displaying the corrected note on screen"
      ],
      "answer": 1,
      "explanation": "Training can update parameters using examples and feedback. A normal prediction or interface change does not by itself perform that update."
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
      "A model-settings panel displays three illustrative fixed numerical values.",
      "New note text travels through the model while settings stay fixed and Bug appears.",
      "A separate Training action changes selected numbers and then tests a new note."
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
    ]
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
          "The confident success wording instead of the command result",
          "The success claim merely because it was repeated twice",
          "The actual failure evidence, followed by repair and a fresh check"
        ],
        "answer": 2,
        "explanation": "The evidence contradicts the claim. Use the real failure to guide a repair, then rerun the check before reporting a successful result."
      },
      {
        "prompt": "Claude Code repeats that Save works without providing any observed result. Does repetition verify it?",
        "options": [
          "Yes, consistent wording proves the program was tested",
          "No, the claim still needs an actual relevant check",
          "Yes, repeated generated text permanently fixes the file"
        ],
        "answer": 1,
        "explanation": "Consistency is different from correctness. Repeating an unsupported claim does not execute a check or change the actual program."
      }
    ],
    "exam": {
      "prompt": "A helper cites a test file as proof of success. What should you inspect?",
      "options": [
        "Assume the existence of a test file means its latest run passed",
        "Whether the test actually ran and its result supports the claim",
        "Ask for a more confident tone instead of inspecting results"
      ],
      "answer": 1,
      "explanation": "A file can describe a test without establishing its execution or outcome. Verify the actual result and whether it checks the requested behaviour."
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
    ]
  }
];
