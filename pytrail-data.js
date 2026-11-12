// Python Trail: eighteen short levels in six worlds. The learner writes real Python to walk a
// robot to the flag. Each world adds one idea; early levels are built by tapping ready-made
// lines (mode 'blocks'), later ones are typed (mode 'type').
//
// Level fields:
//   map / maps  rows of characters (# rock, . floor, * star, F flag, G gate, > v < ^ robot start);
//               with `maps` the same program must work on every map
//   gates       what each gate (in reading order) wants printed: a value, {count: true} for the
//               number of stars collected, or {atLeast, yes, no} for a word that depends on it
//   par         lines of code for three stars
//   idea        the one new thing, with a tiny example
//   blocks      lines the learner can tap (blocks mode); starter: first lines of a typed level
//   chips       pieces a typing learner can tap in, to save phone keyboards
//   solution    a program that solves the level within par (the tests run it)

export const worlds = [
  {id: 'commands', title: 'Commands', blurb: 'Tell the robot what to do, one line at a time.'},
  {id: 'loops', title: 'Loops', blurb: 'Repeat lines without writing them again.'},
  {id: 'variables', title: 'Variables', blurb: 'Give a value a name, and let the robot speak.'},
  {id: 'decisions', title: 'Decisions', blurb: 'Do something only if it makes sense.'},
  {id: 'while', title: 'Keep going', blurb: 'Repeat until something changes.'},
  {id: 'functions', title: 'Your own commands', blurb: 'Teach the robot new tricks, and use lists.'}
];

export const levels = [
  {
    id: 'first-steps', world: 'commands', mode: 'blocks', title: 'First steps', par: 3,
    map: ['#####', '>..F#', '#####'],
    idea: {title: 'A command', text: 'A command is one instruction. Python runs your lines from top to bottom, one at a time.', code: 'move()'},
    goal: 'Walk the robot to the flag.',
    blocks: ['move()'],
    hints: ['Each move() takes one step forward.', 'The flag is three steps away, so you need three lines.'],
    solution: 'move()\nmove()\nmove()'
  },
  {
    id: 'turn-the-corner', world: 'commands', mode: 'blocks', title: 'Turn the corner', par: 6,
    map: ['###F', '###.', '>...'],
    idea: {title: 'Order matters', text: 'The robot only turns when you tell it to. Put the turn exactly where the path bends.', code: 'move()\nturn_left()\nmove()'},
    goal: 'Follow the path around the corner to the flag.',
    blocks: ['move()', 'turn_left()', 'turn_right()'],
    hints: ['Walk to the corner first: three steps.', 'At the corner the flag is on the robot’s left. Turn left, then take two steps.'],
    solution: 'move()\nmove()\nmove()\nturn_left()\nmove()\nmove()'
  },
  {
    id: 'grab-the-stars', world: 'commands', mode: 'blocks', title: 'Grab the stars', par: 6,
    map: ['######', '>*.*F#', '######'],
    idea: {title: 'More commands', text: 'collect() picks up the star the robot is standing on. It only works on a square with a star.', code: 'move()\ncollect()'},
    goal: 'Collect both stars, then reach the flag.',
    blocks: ['move()', 'collect()', 'turn_left()'],
    hints: ['Step onto a star first, then collect it.', 'move, collect, move, move, collect, move.'],
    solution: 'move()\ncollect()\nmove()\nmove()\ncollect()\nmove()'
  },
  {
    id: 'long-road', world: 'loops', mode: 'blocks', title: 'The long road', par: 2,
    map: ['##########', '>.......F#', '##########'],
    idea: {title: 'A for loop', text: 'A loop repeats the lines pushed in under it. range(8) means “do it 8 times”.', code: 'for i in range(8):\n    move()'},
    goal: 'Reach the flag in only two lines.',
    blocks: ['move()', 'for i in range(4):', 'for i in range(8):'],
    hints: ['Count the steps to the flag: eight.', 'Tap the loop line first, then tap move() so it sits inside the loop.'],
    solution: 'for i in range(8):\n    move()'
  },
  {
    id: 'star-row', world: 'loops', mode: 'blocks', title: 'A row of stars', par: 4,
    map: ['#######', '>****F#', '#######'],
    idea: {title: 'Two lines in a loop', text: 'Every line pushed in under the loop is repeated. A line pulled back out runs once, after the loop.', code: 'for i in range(4):\n    move()\n    collect()\nmove()'},
    goal: 'Collect all four stars and reach the flag.',
    blocks: ['move()', 'collect()', 'for i in range(4):', 'for i in range(5):'],
    hints: ['Inside the loop: step, then collect.', 'After the loop, pull the last move() back out with the ← button so it runs once.'],
    solution: 'for i in range(4):\n    move()\n    collect()\nmove()'
  },
  {
    id: 'staircase', world: 'loops', mode: 'blocks', title: 'Up the stairs', par: 5,
    map: ['###F', '##..', '#..#', '>.##'],
    idea: {title: 'Spot the pattern', text: 'Look for a group of steps that repeats. Write the group once and let the loop repeat it.', code: 'for i in range(3):\n    move()\n    turn_left()'},
    goal: 'Climb the stairs to the flag.',
    blocks: ['move()', 'turn_left()', 'turn_right()', 'for i in range(3):'],
    hints: ['One stair is: step, turn left, step, turn right.', 'There are three stairs, so repeat the stair three times.'],
    solution: 'for i in range(3):\n    move()\n    turn_left()\n    move()\n    turn_right()'
  },
  {
    id: 'say-the-word', world: 'variables', mode: 'type', title: 'Say the word', par: 6,
    map: ['######', '>.G.F#', '######'], gates: ['open'],
    idea: {title: 'A variable', text: 'A variable is a name for a value. print() makes the robot say it. Text goes inside quotes.', code: 'word = "hello"\nprint(word)'},
    goal: 'The gate opens when the robot stands in front of it and prints the word open.',
    starter: ['# Store the secret word in a variable', 'word = "open"', 'move()', '# Now print the word, then walk to the flag'],
    chips: ['print(word)', 'move()'],
    hints: ['After move() the robot faces the gate. Add a line: print(word)', 'When the gate is open, three more move() lines reach the flag.'],
    solution: 'word = "open"\nmove()\nprint(word)\nmove()\nmove()\nmove()'
  },
  {
    id: 'count-the-stars', world: 'variables', mode: 'type', title: 'Count the stars', par: 10,
    map: ['#########', '>***.G.F#', '#########'], gates: [{count: true}],
    idea: {title: 'A variable can change', text: 'Start a counter at 0 and add 1 each time something happens. The name stays; the value grows.', code: 'count = 0\ncount = count + 1'},
    goal: 'The gate asks how many stars you collected. Count them and print the number.',
    starter: ['count = 0', 'for i in range(3):', '    move()', '    collect()', '    # add 1 to count here', ''],
    chips: ['count = count + 1', 'print(count)', 'move()'],
    hints: ['Inside the loop, add the line: count = count + 1 (pushed in like the lines above it).', 'After the loop: move(), then print(count), then three more steps.'],
    solution: 'count = 0\nfor i in range(3):\n    move()\n    collect()\n    count = count + 1\nmove()\nprint(count)\nmove()\nmove()\nmove()'
  },
  {
    id: 'calculator-gate', world: 'variables', mode: 'type', title: 'The calculator gate', par: 3,
    map: ['#####', '>G.F#', '#####'], gates: [144],
    idea: {title: 'Python can do math', text: 'Use + - * for plus, minus and times. Python works out the answer before it prints.', code: 'print(3 + 4)\nprint(6 * 7)'},
    goal: 'The gate asks: what is 12 times 12? Let Python work it out.',
    starter: ['# Let Python do the math', ''],
    chips: ['print(12 * 12)', 'for i in range(3):', 'move()'],
    hints: ['Times is written with a star: 12 * 12', 'print(12 * 12) opens the gate. Then walk three steps.'],
    solution: 'print(12 * 12)\nfor i in range(3):\n    move()'
  },
  {
    id: 'only-if', world: 'decisions', mode: 'type', title: 'Only if there is a star', par: 4,
    maps: [['##########', '>.*..*.*F#', '##########'], ['##########', '>*..*.*.F#', '##########']],
    idea: {title: 'if', text: 'if runs the lines under it only when the answer is yes. star_here() answers: is there a star on this square?', code: 'if star_here():\n    collect()'},
    goal: 'Collect every star. Your program must work on two maps with stars in different places.',
    starter: ['for i in range(8):', '    move()', '    # collect only if there is a star here', ''],
    chips: ['if star_here():', 'collect()'],
    hints: ['collect() fails on an empty square, so ask first: if star_here():', 'The if line and the collect() under it both sit inside the loop. collect() is pushed in twice.'],
    solution: 'for i in range(8):\n    move()\n    if star_here():\n        collect()'
  },
  {
    id: 'wall-or-way', world: 'decisions', mode: 'type', title: 'Wall or way', par: 5,
    map: ['F...', '###.', '>...'],
    idea: {title: 'if and else', text: 'else is the other choice: the lines under it run when the answer is no. path_ahead() answers: can I step forward?', code: 'if path_ahead():\n    move()\nelse:\n    turn_left()'},
    goal: 'Follow the path to the flag. Step when the way is clear; otherwise turn left.',
    starter: ['for i in range(10):', '    # step if the path is clear, else turn left', ''],
    chips: ['if path_ahead():', 'move()', 'else:', 'turn_left()'],
    hints: ['Inside the loop: if path_ahead(): then move() under it.', 'Line up else: with the if, and put turn_left() under it.'],
    solution: 'for i in range(10):\n    if path_ahead():\n        move()\n    else:\n        turn_left()'
  },
  {
    id: 'many-or-few', world: 'decisions', mode: 'type', title: 'Many or few', par: 12,
    maps: [['#########', '>***.G.F#', '#########'], ['#########', '>.*..G.F#', '#########']],
    gates: [{atLeast: 3, yes: 'many', no: 'few'}],
    idea: {title: 'Compare numbers', text: 'Use >= for “at least”, == for “equals”, < for “less than”. The answer is yes or no, so it fits an if.', code: 'if count >= 3:\n    print("many")\nelse:\n    print("few")'},
    goal: 'At the gate, print many if you collected 3 or more stars, and few if not. It runs on two maps.',
    starter: ['count = 0', 'for i in range(4):', '    move()', '    if star_here():', '        collect()', '        count = count + 1', '# Now choose what to print, then walk to the flag', ''],
    chips: ['if count >= 3:', 'print("many")', 'else:', 'print("few")', 'move()'],
    hints: ['After the loop: if count >= 3: and under it print("many").', 'Add else: with print("few") under it. Then three move() lines.'],
    solution: 'count = 0\nfor i in range(4):\n    move()\n    if star_here():\n        collect()\n        count = count + 1\nif count >= 3:\n    print("many")\nelse:\n    print("few")\nfor i in range(3):\n    move()'
  },
  {
    id: 'as-far-as-it-goes', world: 'while', mode: 'type', title: 'As far as it goes', par: 2,
    maps: [['#########', '>......F#', '#########'], ['######', '>...F#', '######']],
    idea: {title: 'A while loop', text: 'while repeats as long as the answer is yes. Use it when you don’t know how many times.', code: 'while path_ahead():\n    move()'},
    goal: 'Reach the flag at the end of the hall. The hall is a different length on each map.',
    starter: ['# Keep stepping while the path is clear', ''],
    chips: ['while path_ahead():', 'move()'],
    hints: ['A for loop needs a number. Here the number changes, so use while.', 'while path_ahead(): and under it move().'],
    solution: 'while path_ahead():\n    move()'
  },
  {
    id: 'until-the-flag', world: 'while', mode: 'type', title: 'Until the flag', par: 5,
    map: ['#....', '#F##.', '####.', '>....'],
    idea: {title: 'not', text: 'not flips yes and no. “while not at_flag()” means: keep going until the robot is on the flag.', code: 'while not at_flag():\n    move()'},
    goal: 'Follow the winding path until the robot is on the flag.',
    starter: ['while not at_flag():', '    # step if the path is clear, else turn left', ''],
    chips: ['if path_ahead():', 'move()', 'else:', 'turn_left()'],
    hints: ['Inside the while loop, use the same if and else you wrote for “Wall or way”.', 'if path_ahead(): move()  else: turn_left(). All of it pushed in under the while.'],
    solution: 'while not at_flag():\n    if path_ahead():\n        move()\n    else:\n        turn_left()'
  },
  {
    id: 'sweep-the-hall', world: 'while', mode: 'type', title: 'Sweep the hall', par: 4,
    maps: [['#########', '>*.**..F#', '#########'], ['######', '>..*F#', '######']],
    idea: {title: 'Loops and ifs together', text: 'You can put an if inside a while. Each time around, the robot steps and then decides.', code: 'while path_ahead():\n    move()\n    if star_here():\n        collect()'},
    goal: 'Collect every star on the way to the flag. It runs on two halls.',
    starter: ['', ''],
    chips: ['while path_ahead():', 'move()', 'if star_here():', 'collect()'],
    hints: ['Start with while path_ahead(): and move() under it.', 'After move(), still inside the loop: if star_here(): and collect() under it.'],
    solution: 'while path_ahead():\n    move()\n    if star_here():\n        collect()'
  },
  {
    id: 'new-trick', world: 'functions', mode: 'type', title: 'Teach a new trick', par: 12,
    map: ['###F', '##**', '#**#', '>*##'],
    idea: {title: 'def makes a command', text: 'def gives a name to a group of lines. After that, the name works like any other command.', code: 'def grab():\n    move()\n    collect()\n\ngrab()'},
    goal: 'Every stair has a star. Make a grab() command and use it to collect them all.',
    starter: ['def grab():', '    move()', '    collect()', '', '# Use grab() to climb the stairs', ''],
    chips: ['grab()', 'turn_left()', 'turn_right()', 'for i in range(2):', 'move()'],
    hints: ['One stair is now: grab(), turn_left(), grab(), turn_right().', 'Repeat that twice in a loop. Then grab(), turn_left(), and one move() to the flag.'],
    solution: 'def grab():\n    move()\n    collect()\n\nfor i in range(2):\n    grab()\n    turn_left()\n    grab()\n    turn_right()\ngrab()\nturn_left()\nmove()'
  },
  {
    id: 'walk-n', world: 'functions', mode: 'type', title: 'A command with a number', par: 8,
    map: ['#F....', '#####.', '#####.', '>.....'],
    idea: {title: 'Parameters', text: 'A function can take a value in its brackets. Inside, that value has a name you choose, like n.', code: 'def walk(n):\n    for i in range(n):\n        move()\n\nwalk(5)'},
    goal: 'Make walk(n) take n steps. Then use it for each part of the path.',
    starter: ['def walk(n):', '    for i in range(n):', '        move()', '', 'walk(5)', ''],
    chips: ['turn_left()', 'walk(3)', 'walk(4)'],
    hints: ['After walk(5) the robot is at the corner. Turn left.', 'Then walk(3), turn left again, and walk(4).'],
    solution: 'def walk(n):\n    for i in range(n):\n        move()\n\nwalk(5)\nturn_left()\nwalk(3)\nturn_left()\nwalk(4)'
  },
  {
    id: 'list-of-words', world: 'functions', mode: 'type', title: 'A list of words', par: 6,
    map: ['#########', '>G.G.G.F#', '#########'], gates: ['red', 'green', 'blue'],
    idea: {title: 'A list', text: 'A list holds several values in order, inside [ ]. A for loop can go through them one by one.', code: 'colors = ["red", "green", "blue"]\nfor color in colors:\n    print(color)'},
    goal: 'Three gates want red, green and blue, in that order. Go through the list.',
    starter: ['colors = ["red", "green", "blue"]', 'for color in colors:', '    # print the color, then walk to the next gate', ''],
    chips: ['print(color)', 'move()'],
    hints: ['Inside the loop: print(color), then two move() lines.', 'After the loop, one more move() reaches the flag.'],
    solution: 'colors = ["red", "green", "blue"]\nfor color in colors:\n    print(color)\n    move()\n    move()\nmove()'
  }
];
