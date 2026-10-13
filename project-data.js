// Prepared lessons and simulated results. This course does not call an AI
// service, edit a real project, or publish an app on the learner's behalf.
export const missions = [
  {
    id: 'idea',
    title: 'Turn an idea into a clear request',
    goal: 'Describe a small app and how you will know it works.',
    summary: 'Build a personal Task organiser: add a task, mark it done, and find it again after reopening. Start by giving your coding assistant a clear brief.',
    terms: ['llm', 'context', 'tokens'],
    steps: [
      {title: 'Describe the result', text: 'Ask for a Task organiser with an Add button and a task list. The language model can propose a plan or code; the coding assistant uses available tools to act on that proposal.'},
      {title: 'Give useful context', text: 'Include the current project files and the rules that matter. This supplied information is context. It takes up tokens, the small pieces of text the model processes.'},
      {title: 'Define a useful check', text: 'Use a concrete example: enter Book dentist, press Add once, and expect one task. Also check marking it done and finding it after reopening.'}
    ],
    prompt: 'Help me build a small personal Task organiser in this project. I want to add a task, mark it done, and keep it after reopening. Inspect the existing files and explain the simplest approach. Use Book dentist as a sample task. First give me a short plan and three checks that will show the app works.',
    question: {
      prompt: 'Which request gives Codex or Claude Code the clearest starting point?',
      options: [
        'Add tasks, mark them done, and keep them after reopening; check one click creates one task.',
        'Build a professional organiser with a modern design and plenty of useful features.',
        'Use the newest framework for an organiser and decide its behaviour as you build.'
      ],
      answer: 0,
      optionFeedback: [
        'This names the required behaviour and an observable result, so the assistant can plan and check a focused task.',
        'The style goal is useful, but professional and useful do not tell the assistant which behaviours are required.',
        'A framework choice does not define what the organiser must do or how you will check it.'
      ]
    },
    outcome: 'You can give a coding assistant a focused request with a concrete check, and distinguish a generated proposal from an action on your files.'
  },
  {
    id: 'screen',
    title: 'Make the task screen respond',
    goal: 'Connect visible controls to the actions people expect.',
    summary: 'Create a place to type a task, an Add button, and a list. A clear screen is useful only when its controls produce the intended result.',
    terms: ['frontend', 'react', 'javascript'],
    steps: [
      {title: 'Build the visible parts', text: 'The input, Add button, and task list form the frontend. Use one clear layout that remains readable on a phone.'},
      {title: 'Connect the action', text: 'JavaScript instructions respond to Add and update the list. In a React project, one reusable TaskCard component can display each task with different information.'},
      {title: 'Try the actual controls', text: 'Enter Book dentist and press Add once. Check that one task appears and its done control changes that task. A screenshot alone cannot show these actions working.'}
    ],
    prompt: 'Build the Task organiser screen using this project’s existing tools. Add a labelled task input, an Add button, and a done control for each task. If the project uses React, reuse one TaskCard component. Check that one Add press creates one task and that the controls work with a keyboard and on a narrow phone screen.',
    question: {
      prompt: 'The new organiser looks good in a screenshot. What should you check next?',
      options: [
        'Check that the screenshot contains the input, button, and list.',
        'Enter a task, use Add, and try its done control in the app.',
        'Check that the source folder contains a file named TaskCard.'
      ],
      answer: 1,
      optionFeedback: [
        'The screenshot can confirm appearance, but it cannot show whether the controls respond correctly.',
        'Using the controls and observing the results checks the frontend behaviour the person needs.',
        'A component file can exist without being connected to the screen or its changing information.'
      ]
    },
    outcome: 'You can identify the frontend and explain how instructions and reusable components make its controls work.'
  },
  {
    id: 'save',
    title: 'Keep a task after reopening',
    goal: 'Distinguish a task shown on screen from a record saved for later.',
    summary: 'Follow a prepared example of a shared organiser. Its screen sends a request to a backend, which checks the title and saves an accepted task in a database. No real service is contacted here.',
    terms: ['api', 'backend', 'database', 'cloud'],
    steps: [
      {title: 'Send the task request', text: 'The frontend sends the task title using the API’s agreed message format. Sending a request is not yet proof that the task was saved.'},
      {title: 'Check the title', text: 'The backend checks the required information. Book dentist is a usable title; an empty title should return a helpful error instead of a Saved message.'},
      {title: 'Save and retrieve', text: 'For an accepted task, the database stores its record and the backend returns the result. Reopening should retrieve the same task. Browser-only storage can also keep tasks locally, but it does not by itself share them with another device.'}
    ],
    prompt: 'Make Task organiser tasks survive reopening. Use the simplest suitable storage already available in this project, and explain whether it stays in this browser or uses a shared backend. Reject empty titles and show the actual save result. Verify that Book dentist keeps the same details after reopening. Do not add paid services or new accounts.',
    question: {
      prompt: 'The prepared backend rejects an empty task title. What should the organiser show?',
      options: [
        'A Saved message because the request reached the backend.',
        'An empty task card because Add was pressed successfully.',
        'A helpful title error and a chance to correct the request.'
      ],
      answer: 2,
      optionFeedback: [
        'A responding backend can return an error. Reaching it does not establish that a record was saved.',
        'The click occurred, but the backend rejected the task; displaying it as saved would misrepresent the result.',
        'This reflects the actual failed result and helps the person supply the information required to save a task.'
      ]
    },
    outcome: 'You can follow request, validation, storage, and reply, and check that a saved task survives reopening.'
  },
  {
    id: 'debug',
    title: 'Fix the duplicate task bug',
    goal: 'Use an observed failure to guide a small, checked repair.',
    summary: 'One press of Add creates two copies of Book dentist. Follow the coding assistant as it observes the failure, repairs the instructions, and checks the result.',
    terms: ['agents', 'hallucinations', 'javascript'],
    steps: [
      {title: 'See the failure first', text: 'Start with an empty list and press Add once. The check expects one task but finds two. This failing result gives the coding agent a specific problem to investigate.'},
      {title: 'Repair the cause', text: 'In this prepared example, the button’s instructions call the task-adding function twice. Review the change that removes the extra call; describing that edit is different from applying it.'},
      {title: 'Run the check again', text: 'Repeat the same one-click check with an empty list. It now finds one task and passes. Use this actual result to support the fix; a confident Done message alone is not evidence.'}
    ],
    prompt: 'In Task organiser, one Add press creates duplicate tasks. Reproduce the problem with an empty list and record a check that expects one task but finds two. Inspect the cause, make a small targeted fix, then rerun the same check. Show the relevant file change and actual result. Also check that normal saving and the done control still work.',
    question: {
      prompt: 'The check finds two tasks after one Add press. What should the coding agent do next?',
      options: [
        'Inspect the Add instructions and use the failure to target a repair.',
        'Change the check to expect two tasks so the current result passes.',
        'Hide one copy on screen without investigating why two were created.'
      ],
      answer: 0,
      optionFeedback: [
        'The observed mismatch guides investigation of the cause while keeping the requested one-click behaviour intact.',
        'The requirement is one task per press. Changing the expected result would conceal the bug rather than repair it.',
        'Hiding a copy can leave duplicate records and the underlying faulty instructions unchanged.'
      ]
    },
    outcome: 'You can follow an agent’s observe, edit, and check cycle, and ask for evidence that a repair actually worked.'
  },
  {
    id: 'publish',
    title: 'Record and share the organiser',
    goal: 'Explain the steps between a local change and a working public app.',
    summary: 'Review the finished change, record it with Git, send it to GitHub, and publish through hosting such as Vercel. Each step has a different job.',
    terms: ['git', 'github', 'vercel'],
    steps: [
      {title: 'Record the checked change', text: 'Review the diff, which shows changed lines. A Git commit records the chosen version in local project history; it does not by itself upload or publish the app.'},
      {title: 'Upload and deploy', text: 'A push sends the commit to GitHub. With the required access, a connected host such as Vercel builds and publishes the app. A failed build needs fixing before the new version is available.'},
      {title: 'Verify the public result', text: 'Open the actual public address and check the intended version on a phone-sized screen. Try adding one task, marking it done, and reopening. Report any storage or connection limits honestly.'}
    ],
    prompt: 'Review the Task organiser changes and run the relevant checks. Record only the intended changes in Git, push to the authorized GitHub repository, and deploy with the project’s existing host. Verify the actual public version on a phone-sized screen, including adding, completing, and reopening a task. Report the working URL and any storage or connection limits.',
    question: {
      prompt: 'The local build succeeds. What is still needed before saying the organiser is ready to share?',
      options: [
        'Confirm that the local output folder contains the built files.',
        'Verify deployment and the intended behaviour at the public address.',
        'Confirm that the commit message describes the finished features.'
      ],
      answer: 1,
      optionFeedback: [
        'Built local files show preparation, but do not establish that the new version is available to visitors.',
        'Checking the real public version verifies both publication and the essential behaviour people will use.',
        'A commit message records an explanation of the work, not a successful deployment or live interaction check.'
      ]
    },
    outcome: 'You can distinguish a Git commit, a GitHub push, and a verified hosted app that someone else can open.'
  }
];

// A review of these five project missions, not a substitute for the full
// 36-concept course exam. Each item links back to the mission that taught it.
export const projectReview = [
  {
    missionId: 'idea',
    prompt: 'The model produces a plan for Task organiser. What has that result alone established?',
    options: [
      'The organiser’s source files now contain the proposed features.',
      'The proposed organiser already passes its three behaviour checks.',
      'A plan was generated; edits and checks are separate actions.'
    ],
    answer: 2,
    optionFeedback: [
      'A generated plan does not show that the assistant used a tool to edit the project files.',
      'Checks need to run on the application; a plan describes intended work rather than verified results.',
      'The model supplies a proposal. The assistant or developer must apply changes and check them to complete the work.'
    ]
  },
  {
    missionId: 'screen',
    prompt: 'The React organiser needs the same card layout for ten different tasks. Which approach fits?',
    options: [
      'Give each task’s information to one reusable TaskCard component.',
      'Keep a separate copy of the entire card layout for each task.',
      'Put the task titles into the page’s colour and spacing rules.'
    ],
    answer: 0,
    optionFeedback: [
      'A reusable component keeps the layout consistent while the supplied task information changes.',
      'Separate copies can drift apart and require repeating the same layout change in several places.',
      'Style rules control appearance; the task records are the information the screen component displays.'
    ]
  },
  {
    missionId: 'save',
    prompt: 'In the shared-organiser example, which part checks the title and calls the saving operation?',
    options: [
      'The frontend, simply by showing the Add button.',
      'The backend, after it receives the task request.',
      'The API message format, without any handling code.'
    ],
    answer: 1,
    optionFeedback: [
      'A visible button is part of the interface; the service must still enforce its rules and do the saving work.',
      'The backend handles the request, validates the title, and connects accepted input to the storage operation.',
      'An agreed format makes messages understandable, but code is still needed to validate and save the task.'
    ]
  },
  {
    missionId: 'debug',
    prompt: 'Which evidence best supports that the duplicate-task bug was fixed?',
    options: [
      'The assistant’s completion message now says the bug is fixed.',
      'A proposed diff shows one task-adding call instead of two.',
      'After the edit, the same one-click check finds one task and passes.'
    ],
    answer: 2,
    optionFeedback: [
      'A completion claim can be mistaken or unsupported; the relevant observed result still matters.',
      'The proposed change looks relevant, but it must be applied and checked in the actual app.',
      'The same check that exposed the mismatch now confirms the requested one-task result after the repair.'
    ]
  },
  {
    missionId: 'publish',
    prompt: 'The checked organiser change is committed locally, but GitHub still shows the old version. What is the next missing step?',
    options: [
      'Push the intended commit to the correct GitHub branch.',
      'Refresh the local preview without uploading the commit.',
      'Write a longer description for the local commit.'
    ],
    answer: 0,
    optionFeedback: [
      'A push transfers the recorded local work to the online repository; hosting can then use that version.',
      'Refreshing a local page does not transfer project history to GitHub.',
      'Changing the description locally does not upload the commit to the remote repository.'
    ]
  }
];

export const missionForLesson = lessonId => missions.find(mission => mission.terms.includes(lessonId));
