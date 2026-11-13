export default {
  id: 'lists',
  title: 'Lists: many values in one place',
  goal: 'Keep several values in one list, then read, change and count them.',
  steps: [
    {
      kind: 'learn',
      title: 'A list: many values under one name',
      text: [
        'A variable holds one value. A list holds many values in order, all under one name. You write them between square brackets with commas between them, and each value in a list is called an item.',
        'Picture a row of boxes with a number on each box. That number is the position of the item, also called its index, and the counting starts at 0, as it did with the letters of a text. So `fruits[0]` is the first item and `fruits[1]` is the second.',
        '`fruits[-1]` is a shortcut for the last item. `len(fruits)` tells you how many items the list has.',
        'When you print a whole list, Python shows the square brackets and puts single quotes around each text. That is only how Python displays a list.'
      ],
      code: `fruits = ["apple", "pear", "plum"]
print(fruits)
print(fruits[0])
print(fruits[1])
print(fruits[-1])
print(len(fruits))`,
      tryIt: 'Add a fourth fruit to the list. Remember the comma and the quotes. Which lines of the output change?'
    },
    {
      kind: 'predict',
      title: 'Which item is number 1?',
      code: `colors = ["red", "green", "blue"]
print(colors[1])
print(len(colors))`,
      options: ['red\n3', 'green\n2', 'green\n3', 'red\n2'],
      answer: 2,
      why: 'Counting starts at 0, so `colors[1]` is the second item. `len()` counts the items the normal way and gives 3, even though the last position number is 2.'
    },
    {
      kind: 'write',
      fix: true,
      title: 'First and last pet',
      task: [
        'This program should print the first and the last pet in the list:',
        '`First pet: cat`',
        '`Last pet: fish`',
        'Run it and read the message. Then fix the two position numbers.'
      ],
      starter: `pets = ["cat", "dog", "fish"]
print("First pet:", pets[1])
print("Last pet:", pets[3])`,
      solution: `pets = ["cat", "dog", "fish"]
print("First pet:", pets[0])
print("Last pet:", pets[-1])`,
      hints: [
        'The list has 3 items, but their position numbers are 0, 1 and 2. There is no number 3.',
        'The first item is `pets[0]`. The last one is `pets[2]`, or `pets[-1]`, which always means the last item.'
      ],
      after: 'Python stopped at line 3 because position 3 does not exist. Line 2 was wrong too, but it gave no error. It only showed the wrong pet. Using a position that is one too high is among the most common mistakes in programming.'
    },
    {
      kind: 'learn',
      title: 'Add an item, replace an item',
      text: [
        'A list can change while the program runs. `guests.append("Lena")` adds a new item at the end of the list. The dot means: do this with this list.',
        'To replace an item, write its position on the left of `=`, the same way you give a variable a new value. `guests[0] = "Maya"` takes out the old first item and puts `"Maya"` in its place.',
        'A list can also start empty and be filled later. An empty list is written `[]`.'
      ],
      code: `guests = ["Mia", "Omar"]
guests.append("Lena")
print(guests)
guests[0] = "Maya"
print(guests)
print(len(guests))`,
      tryIt: 'Press “Step through it” and watch the list change in the Memory box. Then append one more guest.'
    },
    {
      kind: 'write',
      title: 'Build a shopping list',
      task: [
        'The shopping list starts empty. Add `"milk"`, then `"bread"`, then `"eggs"` with `.append()`. Then print the list, and on a second line how many items it has.',
        'The output should be:',
        '`[\'milk\', \'bread\', \'eggs\']`',
        '`Items: 3`'
      ],
      starter: `shopping = []
# Add the three things, then print
`,
      solution: `shopping = []
shopping.append("milk")
shopping.append("bread")
shopping.append("eggs")
print(shopping)
print("Items:", len(shopping))`,
      mustUse: ['append', 'len'],
      hints: [
        'Each `.append()` adds one thing, so you need three lines like `shopping.append("milk")`. They must be in the right order.',
        'After the three appends, print the list with `print(shopping)`. The last line is `print("Items:", len(shopping))`.'
      ],
      after: 'You built a list piece by piece. An empty list that grows with `.append()` is a pattern you will meet in almost every program.'
    },
    {
      kind: 'learn',
      title: 'Take items out',
      text: [
        'There are two common ways to take something out of a list. `.remove("homework")` looks for that value and takes it out. The items after it move one place to the left, so their position numbers change.',
        '`.pop()` takes out the last item and hands it to you, so you can save it in a variable or print it.'
      ],
      code: `todo = ["wash up", "homework", "call grandma"]
todo.remove("homework")
print(todo)
done = todo.pop()
print(done)
print(todo)`,
      tryIt: 'Try to remove something that is not in the list, such as `"sleep"`, and read the message.'
    },
    {
      kind: 'predict',
      title: 'Who is on the team at the end?',
      text: ['Follow the list line by line. It can help to write it down after each change.'],
      code: `team = ["Ana", "Ben"]
team.append("Cleo")
team.append("Dan")
team.remove("Ben")
print(team)
print(team[1])`,
      options: [
        "['Ana', 'Cleo', 'Dan']\nBen",
        "['Ana', 'Cleo', 'Dan']\nCleo",
        "['Ana', 'Ben', 'Cleo', 'Dan']\nBen",
        "['Cleo', 'Dan', 'Ana']\nDan"
      ],
      answer: 1,
      why: '`.append()` adds at the end, so the list grows to Ana, Ben, Cleo, Dan. Then Ben is taken out and the others move one place to the left. Now Cleo is at position 1.'
    },
    {
      kind: 'learn',
      title: 'Is it in the list?',
      text: [
        'The word `in` asks a question: is this value somewhere in the list? The answer is `True` or `False`, so it fits right into an `if`.',
        'The value must match exactly. For Python, `"lena"` with a small letter is not the same as `"Lena"`.'
      ],
      code: `guests = ["Mia", "Omar", "Lena"]
print("Omar" in guests)
print("Zoe" in guests)
name = input("Your name: ")
if name in guests:
    print("Welcome,", name)
else:
    print("Sorry, you are not on the list.")`,
      inputs: ['Lena'],
      ask: true,
      tryIt: 'Run it again and type a name that is not on the list. Then try `lena` with a small letter.'
    },
    {
      kind: 'learn',
      title: 'Lists of numbers',
      text: [
        'A list can hold numbers too, and Python has ready-made tools for such lists. `sum()` adds up all the items, `min()` gives the smallest one and `max()` gives the biggest one.',
        '`sorted()` gives you a new list with the items in order, from small to big. The list itself stays as it was.',
        'The average is the sum divided by the number of items: `sum(prices) / len(prices)`.'
      ],
      code: `prices = [4, 12, 7, 9]
print(sum(prices))
print(min(prices))
print(max(prices))
print(sorted(prices))
print(sum(prices) / len(prices))`,
      tryIt: 'Add the price 3 to the list and run it again. Which answers change?'
    },
    {
      kind: 'write',
      title: 'Highest, lowest and average mark',
      task: [
        'Here are the marks of one student. Print the highest mark, the lowest mark and the average, like this:',
        '`Highest: 91`',
        '`Lowest: 48`',
        '`Average: 70.0`',
        'Do not work the numbers out yourself. Let Python get all three from the list with `max()`, `min()` and `sum()`.'
      ],
      starter: `marks = [72, 48, 91, 65, 74]
`,
      solution: `marks = [72, 48, 91, 65, 74]
print("Highest:", max(marks))
print("Lowest:", min(marks))
print("Average:", sum(marks) / len(marks))`,
      mustUse: ['max', 'min', 'sum'],
      hints: [
        '`max(marks)` gives the highest mark and `min(marks)` the lowest. Print each one after its label, with a comma between them: `print("Highest:", max(marks))`.',
        'The average is the sum divided by the number of marks. The last line is `print("Average:", sum(marks) / len(marks))`.'
      ],
      after: 'With `len(marks)` in the average, the three lines work for any list of marks, long or short, because `len()` counts the items for you. Division with `/` always gives a decimal number, which is why the average shows as `70.0`.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Three sports',
      task: [
        'Make a list named `sports` with these three items, in this order: `"football"`, `"tennis"`, `"swimming"`. Then print the whole list, the first item, and the number of items.',
        'The output should be:',
        "`['football', 'tennis', 'swimming']`",
        '`football`',
        '`3`',
        'Get the first item and the number from the list. Do not type them again.'
      ],
      starter: `# Make the list, then print three things
`,
      solution: `sports = ["football", "tennis", "swimming"]
print(sports)
print(sports[0])
print(len(sports))`,
      mustUse: ['sports', '[0]', 'len'],
      hints: [
        'A list is written in square brackets with commas between the items, and each text has its own quotes. The first item is at position 0, and `len()` counts the items.',
        'Line 1 is `sports = ["football", "tennis", "swimming"]`. Then come `print(sports)`, `print(sports[0])` and `print(len(sports))`.'
      ],
      after: 'The square brackets in line 1 make the list, and the square brackets in `sports[0]` pick one item out of it. `[0]` is the first item because positions start at 0, while `len()` counts the normal way and gives 3.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'A change of travel plans',
      task: [
        'Your trip goes through three cities. Start with the list `stops = ["Rome", "Paris", "Vienna"]`.',
        'Then the plan changes. Replace Paris with Madrid by using its position, and add Lisbon at the end with `.append()`. Print the list and the last stop:',
        "`['Rome', 'Madrid', 'Vienna', 'Lisbon']`",
        '`Last stop: Lisbon`'
      ],
      starter: `# Start with the three stops, then change them
`,
      solution: `stops = ["Rome", "Paris", "Vienna"]
stops[1] = "Madrid"
stops.append("Lisbon")
print(stops)
print("Last stop:", stops[-1])`,
      mustUse: ['append'],
      hints: [
        'Paris is the second item, so its position is 1. To replace an item, write its position on the left of `=`. `.append()` adds a new item at the end.',
        'The two changes are `stops[1] = "Madrid"` and `stops.append("Lisbon")`. The last line is `print("Last stop:", stops[-1])`.'
      ],
      after: '`stops[1] = "Madrid"` names one position on the left of `=`, so only that box gets a new value and the other items stay. `stops[-1]` always means the last item, and after the `.append()` that is Lisbon.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Tidy up the playlist',
      task: [
        'A playlist has four songs. Start with the list `playlist = ["Hello", "Yellow", "Happy", "Believer"]`.',
        'Take out the song `"Yellow"` with `.remove()`. Then take out the last song with `.pop()` and save it in a variable, because that song is played now. Print these three lines:',
        '`Now playing: Believer`',
        "`['Hello', 'Happy']`",
        '`Songs left: 2`'
      ],
      starter: `# Start with the four songs, then take two out
`,
      solution: `playlist = ["Hello", "Yellow", "Happy", "Believer"]
playlist.remove("Yellow")
song = playlist.pop()
print("Now playing:", song)
print(playlist)
print("Songs left:", len(playlist))`,
      mustUse: ['remove', 'pop', 'len'],
      hints: [
        '`.remove("Yellow")` looks for that value and takes it out. `.pop()` takes out the last item and hands it to you, so you can save it: `song = playlist.pop()`.',
        'After the two changes come three prints: `print("Now playing:", song)`, `print(playlist)` and `print("Songs left:", len(playlist))`.'
      ],
      after: '`.remove()` needs the value in its brackets, because it has to know what to look for. `.pop()` needs nothing there, because it always takes the last item, and `song =` in front of it keeps what was taken out.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Pack the school bag',
      task: [
        'Your school bag is a list. Start with `bag = ["pencil", "ruler", "eraser"]`. Then ask the user what they need for school.',
        'Check with `in` whether the thing is in the bag. When it is not, put it in with `.append()`. At the end, always print the bag.',
        'For the answer ruler:',
        '`Already packed: ruler`',
        "`['pencil', 'ruler', 'eraser']`",
        'For the answer glue:',
        '`Now packed: glue`',
        "`['pencil', 'ruler', 'eraser', 'glue']`"
      ],
      starter: `# Make the bag, ask for a thing, check the bag
`,
      solution: `bag = ["pencil", "ruler", "eraser"]
thing = input("What do you need? ")
if thing in bag:
    print("Already packed:", thing)
else:
    bag.append(thing)
    print("Now packed:", thing)
print(bag)`,
      cases: [{inputs: ['ruler']}, {inputs: ['glue']}],
      mustUse: ['in', 'append'],
      hints: [
        '`thing in bag` is a question with the answer `True` or `False`, so it can stand right after `if`. The `.append()` belongs in the `else` block.',
        'The check is `if thing in bag:` with the first `print()` under it. Under `else:` come two pushed-in lines: `bag.append(thing)` and the second `print()`. The line `print(bag)` starts at the left edge.'
      ],
      after: '`thing in bag` looks through the whole list for you and answers `True` or `False`. The `.append()` is pushed in under `else`, so the list grows only when the thing was missing, and `print(bag)` is at the left edge, so it runs in both cases.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'A new high score?',
      task: [
        'The scores of a game are kept in a list. Start with `scores = [120, 95, 140]`. Ask the user for their new score and add it to the list as a whole number.',
        'Print the scores in order from small to big. Then compare the new score with the biggest score in the list.',
        'For the answer 150:',
        '`[95, 120, 140, 150]`',
        '`That is a new high score.`',
        'For the answer 100:',
        '`[95, 100, 120, 140]`',
        '`High score to beat: 140`'
      ],
      starter: `# Add the new score, sort, then compare
`,
      solution: `scores = [120, 95, 140]
new_score = int(input("Your new score? "))
scores.append(new_score)
print(sorted(scores))
if new_score == max(scores):
    print("That is a new high score.")
else:
    print("High score to beat:", max(scores))`,
      cases: [{inputs: ['150']}, {inputs: ['100']}],
      hints: [
        'The new score must be a number, so wrap the `input()` in `int()`, then `.append()` it to the list. `sorted()` gives the list in order, and `max()` gives the biggest item.',
        'After `scores.append(new_score)` comes `print(sorted(scores))`. The check is `if new_score == max(scores):`. The `else` block prints `"High score to beat:"` and `max(scores)`.'
      ],
      after: 'The new score is appended first, so `max(scores)` looks at it together with the old scores, and when the two are equal, nobody was better. `sorted()` only shows the list in order and leaves `scores` as it was.'
    }
  ],
  recap: [
    'A list keeps many values in order: `fruits = ["apple", "pear", "plum"]`.',
    'Positions start at 0. `fruits[0]` is the first item, `fruits[-1]` is the last, and `len(fruits)` counts the items.',
    '`fruits[1] = "kiwi"` replaces the item at position 1.',
    '`.append(x)` adds at the end, `.remove(x)` takes a value out, and `.pop()` takes the last item out.',
    '`x in fruits` asks whether a value is in the list. The answer is `True` or `False`.',
    '`sum()`, `min()`, `max()` and `sorted()` work on lists of numbers. The average is `sum(x) / len(x)`.'
  ]
};
