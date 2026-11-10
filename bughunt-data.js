// Bug Hunt: twelve short levels. Each small app hides one bug. The player pokes the
// app until the bug shows, picks the bug report an AI assistant needs, then tests
// the AI's fix. Some fixes are only partial, so the player must check before shipping.
// Everything is prepared and local: no AI service is called.
//
// Level fields:
//   app       which mini app runs (tasks, shop, notes, weather)
//   start     the app's starting data
//   par       moves allowed to find the bug before losing a star
//   complaint what a user says (who + text)
//   hint      costs a star when shown
//   found     what the player just saw, shown once the bug appears
//   reports   one clear report (good) and two that waste the AI's time (reply explains why)
//   fix       the AI's claim after a clear report
//   partial   optional: the first fix misses a case ({claim, reveal, refix})
//   lesson    the takeaway
//   terms     lesson ids explained in this level
//   solve     moves that show the bug (tests use these; partialSolve shows the partial bug)

export const worlds = [
  {id: 'tasks', title: 'Task app', blurb: 'A to-do list with sneaky bugs.'},
  {id: 'shop', title: 'Cake shop', blurb: 'A shopping cart where the money goes wrong.'},
  {id: 'world', title: 'Out in the world', blurb: 'Search, phones, bad Wi-Fi and secrets.'}
];

export const levels = [
  {
    id: 'double-add', world: 'tasks', app: 'tasks', title: 'Two for one', par: 2,
    complaint: {who: 'Ana, a user', text: 'Something weird happens when I add a task.'},
    hint: 'Add one task and count how many appear.',
    found: 'You pressed Add once, and the same task appeared twice.',
    reports: [
      {text: 'It’s broken. Fix it.', reply: 'Broken how? I can’t see your screen. Tell me what you did, what you expected and what happened.'},
      {text: 'The list looks messy. Make the design cleaner.', reply: 'I made the list prettier! But you didn’t mention the doubles, so they’re still there.'},
      {text: 'When I type a task and press Add once, it appears twice. I expected one task.', good: true}
    ],
    fix: 'Found it: the Add button ran the saving code twice. Fixed!',
    lesson: 'A good bug report says what you did, what you expected, and what happened instead.',
    terms: ['prompt', 'agents'],
    solve: [['add', 'Buy milk']]
  },
  {
    id: 'empty-add', world: 'tasks', app: 'tasks', title: 'The invisible task', par: 2,
    complaint: {who: 'Ben, a user', text: 'My list keeps getting strange empty rows.'},
    hint: 'What happens if you press Add without typing anything?',
    found: 'You pressed Add without typing a name, and a task with no name appeared.',
    reports: [
      {text: 'Empty rows appear sometimes.', reply: 'Sometimes when? I need the exact steps to find it.'},
      {text: 'When I press Add with the task box empty, a task with no name is added. I expected a message asking me to type a name.', good: true},
      {text: 'Delete all empty rows every night.', reply: 'I can clean up every night, but empty tasks will keep appearing all day. Better to stop them at the start.'}
    ],
    fix: 'Fixed! Tasks without a name are refused now.',
    partial: {
      claim: 'Fixed! Empty tasks are refused now.',
      reveal: 'Ben writes back: “I typed only spaces and pressed Add. Another empty task!”',
      refix: 'You’re right: I only checked for completely empty text. Now names made of only spaces are refused too.'
    },
    lesson: 'When an AI says “Fixed!”, test again, including the cases right next to the bug.',
    terms: ['frontend', 'hallucinations'],
    solve: [['add', '']],
    partialSolve: [['add', '   ']]
  },
  {
    id: 'wrong-delete', world: 'tasks', app: 'tasks', title: 'Wrong target', par: 2,
    start: {tasks: ['Buy milk', 'Call mom', 'Walk the dog']},
    complaint: {who: 'Chloe, a user', text: 'I deleted one task and a different one vanished!'},
    hint: 'Delete a task that has another task below it. Which one disappears?',
    found: 'You deleted one task, but the task below it disappeared instead.',
    reports: [
      {text: 'When I press × on a task, the task below it is deleted instead. I expected the task I clicked to be deleted.', good: true},
      {text: 'Deleting is dangerous. Remove the delete button.', reply: 'Done, no more delete button! Now nobody can delete anything. That’s not what users want.'},
      {text: 'The delete button doesn’t work.', reply: 'It does delete something when I try it. Which task did you click, and which one disappeared?'}
    ],
    fix: 'Found it: the code counted one place too far, so it removed the next task. Fixed!',
    lesson: 'Name the exact item you clicked and what happened. Details lead straight to the cause.',
    terms: ['context', 'typescript'],
    solve: [['delete', 1]]
  },
  {
    id: 'lost-reopen', world: 'tasks', app: 'tasks', title: 'Gone tomorrow', par: 3,
    complaint: {who: 'Dev, a user', text: 'I close the app and all my tasks are gone!'},
    hint: 'Add a task, then press “Reopen app”.',
    found: 'You reopened the app, and every task was gone. Nothing was saved.',
    reports: [
      {text: 'Save my stuff.', reply: 'Save what, and where? Only on this device, or online on a server?'},
      {text: 'Make the app never close.', reply: 'I can’t stop people from closing apps! Saving the tasks is the real fix.'},
      {text: 'After I add tasks and press Reopen app, the list is empty. Please save tasks in this browser so they are still there after reopening.', good: true}
    ],
    fix: 'Fixed! Tasks and their checkmarks are saved in this browser now.',
    partial: {
      claim: 'Fixed! Tasks are saved in this browser now.',
      reveal: 'Dev writes back: “My tasks come back now, but every ✓ I added is gone!”',
      refix: 'Good catch. I saved the task names but forgot whether each one was done. Now both are saved.'
    },
    lesson: 'Check everything that should be saved, not just the first thing you see.',
    terms: ['database', 'backend'],
    solve: [['add', 'Buy milk'], ['reopen']],
    partialSolve: [['add', 'Buy milk'], ['toggle', 1], ['reopen']]
  },
  {
    id: 'total-stale', world: 'shop', app: 'shop', title: 'Stuck total', par: 2,
    start: {cart: {lemon: 1, brownie: 2}},
    complaint: {who: 'Eli, a customer', text: 'The total in my cart is wrong!'},
    hint: 'Take something out of the cart and watch the total.',
    found: 'You took something out of the cart, but the total didn’t change.',
    reports: [
      {text: 'The math is wrong.', reply: 'Which math? Adding, removing, the discount? I need the exact steps.'},
      {text: 'When I remove an item from the cart, the total stays the same. I expected it to go down by that item’s price.', good: true},
      {text: 'Round the total so it looks right.', reply: 'Rounding won’t help: the total isn’t recalculated after removing. That’s the real problem.'}
    ],
    fix: 'Fixed! The total is recalculated after every change.',
    partial: {
      claim: 'Fixed! The total updates when you remove an item.',
      reveal: 'Eli writes back: “Removing works now, but when I press − the total still doesn’t change!”',
      refix: 'Right, the − button had its own copy of the old code. Now every change updates the total.'
    },
    lesson: 'When one action is broken, test similar actions too. They often share the same mistake.',
    terms: ['react'],
    solve: [['remove', 'lemon']],
    partialSolve: [['dec', 'brownie']]
  },
  {
    id: 'negative-qty', world: 'shop', app: 'shop', title: 'Below zero', par: 3,
    start: {cart: {cookie: 1}},
    complaint: {who: 'Fay, a customer', text: 'My cart total went below zero. Do you owe me money?'},
    hint: 'Keep pressing − on an item.',
    found: 'You kept pressing −, and the amount went below zero, pulling the total down with it.',
    reports: [
      {text: 'When I press − on an item with amount 1, it goes to 0 and then −1, and money comes off the total. I expected the item to leave the cart at 0.', good: true},
      {text: 'Hide the minus sign on the total.', reply: 'I hid the minus sign. Now a negative total looks like a normal price. That’s even worse!'},
      {text: 'Customers are cheating the shop.', reply: 'Maybe! But what exactly did they do? Steps, please.'}
    ],
    fix: 'Found it: nothing stopped the amount at 0. Now an item leaves the cart when it reaches 0. Fixed!',
    lesson: 'Ask the AI to check values before using them, like refusing amounts below zero.',
    terms: ['fastapi'],
    solve: [['dec', 'cookie'], ['dec', 'cookie']]
  },
  {
    id: 'double-discount', world: 'shop', app: 'shop', title: 'Coupon trick', par: 3,
    start: {cart: {cheesecake: 1}},
    complaint: {who: 'Gia, the shop owner', text: 'We’re losing money on discount codes!'},
    hint: 'Try the discount code more than once.',
    found: 'You applied SWEET10 twice and got 20% off. A code should work only once.',
    reports: [
      {text: 'Turn off all discount codes.', reply: 'Done. Now loyal customers can’t use their codes either. Gia wanted codes to work, just once.'},
      {text: 'The discounts are wrong.', reply: 'Too high, too low, on the wrong item? Tell me what you did.'},
      {text: 'When I apply the code SWEET10 twice, I get 20% off instead of 10%. Each code should work only once per order.', good: true}
    ],
    fix: 'Found it: the app never remembered that the code was used. Now it works once. Fixed!',
    lesson: 'Rules like “only once” must be checked by the app every time, not left to people.',
    terms: ['server'],
    solve: [['code'], ['code']]
  },
  {
    id: 'sort-text', world: 'shop', app: 'shop', title: 'Upside-down prices', par: 2,
    complaint: {who: 'Hugo, a customer', text: 'Sorting by price is weird.'},
    hint: 'Press “Lowest price first” and read the prices in order.',
    found: 'You sorted by lowest price, but $12 came before $2. The prices were sorted like words, not numbers.',
    reports: [
      {text: 'When I press “Lowest price first”, I get $12, $2, $3, $4. I expected $2, $3, $4, $12.', good: true},
      {text: 'Sorting is weird.', reply: 'Weird how? Which order did you get, and which order did you expect?'},
      {text: 'Remove the expensive cake so the sorting looks right.', reply: 'That hides the problem and loses a cake. Let’s fix the sorting itself.'}
    ],
    fix: 'Fixed! Prices are sorted as numbers, lowest first.',
    partial: {
      claim: 'Fixed! Prices are sorted as numbers now.',
      reveal: 'Hugo writes back: “Now it shows $12, $4, $3, $2. That’s the highest price first!”',
      refix: 'Oops, I sorted in the wrong direction. Now it’s lowest price first.'
    },
    lesson: 'Compare the result with exactly what you expected, line by line.',
    terms: ['json'],
    solve: [['sort']],
    partialSolve: [['sort']]
  },
  {
    id: 'case-search', world: 'world', app: 'notes', title: 'Capital trouble', par: 2,
    complaint: {who: 'Iris, a user', text: 'Search can’t find my notes, but I know they’re there!'},
    hint: 'Search for “milk”, typed in small letters.',
    found: 'You searched for a word that is in a note, but the note wasn’t found. Search only matched the exact capital and small letters.',
    reports: [
      {text: 'When I search “milk”, nothing is found, even though there is a note “Buy Milk”. I expected search to ignore capital letters.', good: true},
      {text: 'Search is slow.', reply: 'It’s actually fast. It just finds nothing. What did you search for?'},
      {text: 'Rebuild search with AI.', reply: 'That’s a big change for a small bug. Let’s first find out why the word didn’t match.'}
    ],
    fix: 'Fixed! Search ignores capital letters now.',
    partial: {
      claim: 'Fixed! Searching “milk” finds “Buy Milk” now.',
      reveal: 'Iris writes back: “Now “milk” works, but “Milk” with a capital M finds nothing!”',
      refix: 'My mistake: I made the notes small letters but not your search words. Now both are, so capitals never matter.'
    },
    lesson: 'A fix can break something that used to work. Test the old cases too.',
    terms: ['embeddings', 'vector-db'],
    solve: [['search', 'milk']],
    partialSolve: [['search', 'Milk']]
  },
  {
    id: 'phone-layout', world: 'world', app: 'notes', title: 'Lost on a phone', par: 2,
    complaint: {who: 'Jade, a user', text: 'On my phone I can’t save notes!'},
    hint: 'Switch to phone view and look for the Save button.',
    found: 'In phone view the Save button is pushed off the screen, so nobody can press it.',
    reports: [
      {text: 'Phones are too small for this app.', reply: 'Most people use phones! The layout should fit small screens.'},
      {text: 'Save doesn’t work.', reply: 'On a computer it saves fine for me. Where and how did you try?'},
      {text: 'In phone view the Save button is pushed off the right edge of the screen, so I can’t save. I expected it to fit on small screens.', good: true}
    ],
    fix: 'Fixed! The Save button fits on phones and is easy to see in both color modes.',
    partial: {
      claim: 'Fixed! The Save button fits on phones now.',
      reveal: 'Jade writes back: “It fits now, but in dark mode the Save button is invisible!”',
      refix: 'Ah, I gave the button a dark color that disappears in dark mode. Now it’s easy to see in both modes.'
    },
    lesson: 'Test on a phone-sized screen and in dark mode. Many people use both.',
    terms: ['nextjs'],
    solve: [['phone']],
    partialSolve: [['phone'], ['dark']]
  },
  {
    id: 'spinner-forever', world: 'world', app: 'weather', title: 'The endless tunnel', par: 3,
    complaint: {who: 'Kai, a user', text: 'In a tunnel my weather app loads forever, even after the tunnel!'},
    hint: 'Turn Wi-Fi off, then press Refresh.',
    found: 'With Wi-Fi off, Refresh showed “Loading…” forever, and the button stayed stuck.',
    reports: [
      {text: 'The weather is wrong.', reply: 'The weather data was fine. Something went wrong while loading. What were you doing?'},
      {text: 'When I press Refresh with no internet, it shows Loading… forever and Refresh stays stuck. I expected an error message and a way to try again.', good: true},
      {text: 'Make the internet faster.', reply: 'I can’t control the internet. But the app can handle having no connection.'}
    ],
    fix: 'Fixed! With no internet you get a clear message, and Refresh works again once you’re back online.',
    partial: {
      claim: 'Fixed! With no internet, the app shows an error message now.',
      reveal: 'Kai writes back: “I see the error now, but after the tunnel I still can’t press Refresh!”',
      refix: 'Right: I showed the error but never turned the Refresh button back on. Now you can try again.'
    },
    lesson: 'Plan for things going wrong, like no internet, and make sure people can try again.',
    terms: ['api', 'cloud'],
    solve: [['wifi'], ['refresh']],
    partialSolve: [['wifi'], ['refresh'], ['wifi']]
  },
  {
    id: 'leaked-key', world: 'world', app: 'weather', title: 'Secret in plain sight', par: 2,
    complaint: {who: 'Lou, a security researcher', text: 'Anyone can see your app’s secret weather key!'},
    hint: 'Look at the app’s code with “View page source”.',
    found: 'The page source shows the secret API key. Anyone visiting could copy it and use your account.',
    reports: [
      {text: 'Hide the “View page source” button.', reply: 'People can still see the code with their browser’s own tools. The key must leave the page.'},
      {text: 'The page source shows the weather API key in the browser code. Please move the key to the server so the page never contains it.', good: true},
      {text: 'Rename the key so nobody understands it.', reply: 'A renamed key still works for anyone who copies it. It has to leave the page.'}
    ],
    fix: 'Fixed! The key lives on the server now, and the page only asks the server for the weather.',
    partial: {
      claim: 'Fixed! The secret key is hidden now.',
      reveal: 'Lou writes back: “You only renamed it. The key is still right there in the page!”',
      refix: 'You’re right, renaming isn’t hiding. The key now lives on the server, and the page only calls /api/weather.'
    },
    lesson: 'Secrets like API keys belong on a server, never in code that browsers download.',
    terms: ['api-keys', 'github', 'git'],
    solve: [['source']],
    partialSolve: [['source']]
  }
];

export const levelForLesson = (lessonId) => levels.find((level) => level.terms.includes(lessonId));
