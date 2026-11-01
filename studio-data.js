// The build studio: one app the learner grows in five steps with a pretend AI
// coding assistant. Replies are prepared; nothing is sent to an AI service.
// Each step: what the assistant says first, requests to choose from (vague ones
// get a question back, the clear one gets the feature built), its work log,
// and checks the learner proves by using the app preview.
export const studioSteps = {
  idea: {
    intro: 'Hi! I’m your pretend AI coding assistant. Tell me what to build. The clearer your request, the better my answer.',
    requests: [
      {text: 'Make me an app.', reply: 'Happy to help! But what should the app do, and how will you know it works? Right now I would have to guess.'},
      {text: 'Make something cool and modern.', reply: 'I can make it look modern, but I still don’t know what the app is for. Guessing would waste your time.'},
      {text: 'Build a small task organizer: I can add a task, mark it done, and still see it after reopening. Start with a short plan and three checks.', good: true, reply: 'That’s clear. Here’s my plan:'}
    ],
    work: ['1. A screen with a task box, an Add button and a list.', '2. Saving, so tasks are still there after reopening.', '3. A check for each part: add a task, mark it done, reopen and look.'],
    claim: 'I’ve set up your empty app. Give it a name, and we’ll build the screen next.',
    checks: [{id: 'plan', label: 'Ask clearly enough to get a plan'}, {id: 'name', label: 'Give your app a name'}]
  },
  screen: {
    intro: 'Your app has a name, but nothing works yet. What should I build?',
    requests: [
      {text: 'Make it look nicer.', reply: 'I changed the colors. But you didn’t say what the buttons should do, so the Add button still does nothing.'},
      {text: 'Add a task box, an Add button and a list. One press of Add should add one task, and each task needs a done checkbox. It must work on a phone.', good: true, reply: 'Clear. On it.'}
    ],
    work: ['Reading the app’s files…', 'Adding the task box and the Add button…', 'Connecting Add to the list and adding done checkboxes…'],
    claim: 'Done! You can now add tasks and mark them done.',
    tip: 'An AI saying “Done!” is not proof. Try your app yourself.',
    checks: [{id: 'add', label: 'Add a task in your app'}, {id: 'done', label: 'Mark a task as done'}]
  },
  save: {
    intro: 'Try this first: add a task, then press “Reopen app”. What happens to your task?',
    gate: 'lost',
    requests: [
      {text: 'Remember stuff.', reply: 'Remember what, and where? Only in this browser, or on a server so it works on all your devices?'},
      {text: 'Save the tasks so they are still there after I reopen the app. Use this browser’s storage for now, and refuse empty task names with a friendly message.', good: true, reply: 'Good: that says what to save, where, and what to refuse.'}
    ],
    work: ['Saving tasks in this browser’s storage…', 'Loading them again when the app opens…', 'Refusing empty task names…'],
    claim: 'Done! Your tasks now survive reopening.',
    checks: [{id: 'lost', label: 'See your task disappear when you reopen the app'}, {id: 'kept', label: 'After saving is added, reopen and find your task still there'}, {id: 'empty', label: 'Try to add an empty task and see it refused'}]
  },
  debug: {
    intro: 'I tidied up the code to make it faster. Everything should still work… but test it before you trust me!',
    gate: 'dupe',
    requests: [
      {text: 'It’s broken. Fix it.', reply: 'What exactly is broken? Tell me what you did, what you expected, and what happened instead.'},
      {text: 'Are you sure your code is correct?', reply: 'Yes, I’m sure everything works perfectly!', coach: 'Sounding sure is not evidence. An AI can be confidently wrong. Your test showed the problem.'},
      {text: 'When I press Add once with one task name, two identical tasks appear. I expected one. Please find the cause, fix it, and tell me how you checked.', good: true, reply: 'Thanks, that’s a great bug report.'}
    ],
    work: ['Reproducing: one press → 2 tasks ✕', 'Found it: Add runs the saving code twice.', 'Removed the extra call.', 'Checked again: one press → 1 task ✓'],
    claim: 'Fixed. Please check it yourself too.',
    checks: [{id: 'dupe', label: 'Find the bug: add one task and see two appear'}, {id: 'fixed', label: 'After the fix, add one task and see exactly one'}]
  },
  publish: {
    intro: 'Your app works on this computer. Ready to share it with other people?',
    requests: [
      {text: 'Put it online.', reply: 'Sure, but first: did all your checks pass? And where should I publish it?'},
      {text: 'Review the changes and run the checks. Then record them with Git, push to GitHub and publish with Vercel. Send me the link and test it on a phone-sized screen.', good: true, reply: 'Here we go.'}
    ],
    work: ['Running the checks… 3 passed ✓', 'git commit -m "Task organizer: add, done, save, fix duplicates"', 'git push → GitHub ✓', 'Vercel: building and publishing… ✓'],
    claim: 'Published! In this course the link is pretend, but these are the real steps.',
    checks: [{id: 'opened', label: 'Open your published app on a phone-sized screen'}, {id: 'download', label: 'Download your app and keep it'}]
  }
};

export const studioCopy = {
  vagueTip: 'Tip: a clear request says what to build, how it should behave, and how you will check it.',
  waitingFor: {lost: 'First, try it in your app: add a task and press “Reopen app”.', dupe: 'First, test your app: add one task and look closely.'}
};
