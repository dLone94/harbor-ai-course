export default {
  id: 'dictionaries',
  title: 'Dictionaries: looking things up by name',
  goal: 'Store pairs like a name and its price in a dictionary, look them up, change them and count with them.',
  steps: [
    {
      kind: 'learn',
      title: 'Pairs: a key and its value',
      text: [
        'A list finds things by position number: item 0, item 1, item 2. Often you would rather look things up by name: the price of an apple, the age of Rex, the phone number of Ana.',
        'A dictionary does that: it stores pairs. Each pair has a key (the name you look up) and a value (what is saved for that name). It works like a real dictionary or a phone book: you look up a word and get what is written next to it.',
        'You write a dictionary in curly brackets. Each pair is written `key: value` with a colon in the middle, and commas separate the pairs. To read a value, put its key in square brackets: `prices["apple"]`.',
        'The last line shows the whole dictionary. Python shows text with single quotes there. That is normal and means the same as double quotes.'
      ],
      code: `prices = {"apple": 0.5, "bread": 2.2}
print(prices["apple"])
print(prices["bread"])
print(prices)`,
      tryIt: 'Add a third pair to the first line, for example `"milk": 1.2`, and print its price.'
    },
    {
      kind: 'learn',
      title: 'Adding and changing pairs',
      text: [
        'One line does both jobs: `ages["Bobo"] = 1`. If the key is not in the dictionary yet, Python adds a new pair, and if the key is already there, Python replaces its value. So a key can be in a dictionary only once.',
        'A value in a dictionary behaves like a variable. You can use it in a calculation and update it with `+=`.',
        '`len()` works too. For a dictionary it gives the number of pairs.'
      ],
      code: `ages = {"Rex": 3, "Mimi": 5}
ages["Bobo"] = 1
ages["Rex"] = 4
ages["Mimi"] += 1
print(ages)
print(len(ages))`,
      tryIt: 'Step through it and watch `ages` in the Memory box after every line. Which lines add a pair, and which lines change one?',
      math: {
        ideas: ['total'],
        steps: [
          'The dictionary starts with 2 pairs: Rex is 3 and Mimi is 5.',
          '`ages["Bobo"] = 1` adds a new pair. Count the pairs: 2 + 1 = 3.',
          '`ages["Rex"] = 4` replaces the 3 with 4. Nothing is added up here, and there are still 3 pairs.',
          '`ages["Mimi"] += 1` adds 1 to the value of Mimi: 5 + 1 = 6.',
          '`len(ages)` counts the pairs: Rex, Mimi and Bobo. That makes 3.'
        ]
      }
    },
    {
      kind: 'predict',
      title: 'What is in stock?',
      text: ['A shop keeps count of its things in a dictionary. Follow each line and keep track of the three values.'],
      code: `stock = {"pens": 10, "books": 4}
stock["pens"] = 8
stock["bags"] = 2
stock["books"] += 1
print(stock["pens"])
print(stock["books"])
print(len(stock))`,
      options: ['10\n4\n2', '18\n5\n3', '8\n5\n3', '8\n5\n2'],
      answer: 2,
      why: 'Line 2 replaces the 10 with 8, it does not add to it. Line 3 adds a new pair, so there are 3 pairs now. Line 4 makes the books one more: 5.',
      math: {
        ideas: ['total'],
        steps: [
          '`stock["pens"] = 8` replaces the 10 with 8. With `=` alone nothing is added up, so the pens are 8 and not 18.',
          '`stock["bags"] = 2` adds a new pair. The dictionary had 2 pairs, and now it has 2 + 1 = 3.',
          '`stock["books"] += 1` adds 1 to the books: 4 + 1 = 5.',
          'So the program prints 8 for the pens, 5 for the books, and 3 for the number of pairs.'
        ]
      }
    },
    {
      kind: 'write',
      title: 'Update the pets',
      task: [
        'The dictionary `pets` holds the names and ages of two pets. Do three things:',
        'Add a new pet named Bobo who is 1 year old. Change the age of Mimi to 6. Then print the whole dictionary.',
        'The output should be exactly:',
        '`{\'Rex\': 3, \'Mimi\': 6, \'Bobo\': 1}`',
        'Do not type the dictionary again. Add and change with square brackets.'
      ],
      starter: `pets = {"Rex": 3, "Mimi": 5}
# Add Bobo, change Mimi, then print pets
`,
      solution: `pets = {"Rex": 3, "Mimi": 5}
pets["Bobo"] = 1
pets["Mimi"] = 6
print(pets)`,
      mustUse: ['pets['],
      hints: [
        'Adding and changing look the same: the name of the dictionary, the key in square brackets, then `=` and the value. For Bobo: `pets["Bobo"] = 1`.',
        'You need three more lines: `pets["Bobo"] = 1`, then `pets["Mimi"] = 6`, then `print(pets)`.'
      ],
      after: 'The same kind of line added Bobo and changed Mimi. Python looked at the key: `"Bobo"` was new, so a pair was added. `"Mimi"` was already there, so its value was replaced.'
    },
    {
      kind: 'learn',
      title: 'When the key is not there',
      text: [
        'If you ask for a key that is not in the dictionary, Python stops with an error. Here `prices["milk"]` would give the message: This dictionary has no key “milk”.',
        'There are two ways to stay safe. The first is to ask before you read: `"milk" in prices` is True if the dictionary has that key, and False if not. It fits well into an `if`.',
        'The second way is `.get()`: in `prices.get("milk", 0)` you give the key and a default value. If the key is there, you get its value. If not, you get the default, here `0`, and no error.'
      ],
      code: `prices = {"apple": 0.5, "bread": 2.2}

if "milk" in prices:
    print(prices["milk"])
else:
    print("We do not sell milk")

print(prices.get("bread", 0))
print(prices.get("milk", 0))`,
      tryIt: 'Add the line `print(prices["milk"])` at the end and run it to see the error message. Then add milk to the dictionary in line 1.'
    },
    {
      kind: 'write',
      fix: true,
      title: 'Fix the keys',
      task: [
        'This program should show the age of three pets:',
        '`Rex is 3`',
        '`Mimi is 5`',
        '`Bobo is 1`',
        'Press “Run and check” and read the message. A key must be written exactly as it is in the dictionary. Two lines have a wrong key: fix one, run again, then fix the other.'
      ],
      starter: `ages = {"Rex": 3, "Mimi": 5, "Bobo": 1}
print("Rex is", ages["rex"])
print("Mimi is", ages["Mimi"])
print("Bobo is", ages["Bobbo"])`,
      solution: `ages = {"Rex": 3, "Mimi": 5, "Bobo": 1}
print("Rex is", ages["Rex"])
print("Mimi is", ages["Mimi"])
print("Bobo is", ages["Bobo"])`,
      hints: [
        'The message names the key that Python could not find. Compare it letter by letter with the keys in line 1. Capital and small letters are different letters for Python.',
        'Line 2 needs `ages["Rex"]` with a capital R. Line 4 needs `ages["Bobo"]` with one b in the middle.'
      ],
      after: 'For Python, `"rex"` and `"Rex"` are two different keys. When a dictionary says it has no such key, look for a wrong capital letter or a spelling mistake first.'
    },
    {
      kind: 'learn',
      title: 'Counting with a dictionary',
      text: [
        'A dictionary is a good tool for counting things: votes, words, letters. The key is the thing you count, and the value is how many times you have seen it.',
        'Start with an empty dictionary, `{}`, and go through the list. Read line 4 from the right side: `counts.get(color, 0)` asks “how many of this color so far?”. If the color was never seen, the answer is the default value 0.',
        'Then `+ 1` adds this vote, and the result is saved back under the same key. The first time a color shows up, the line adds a pair with the value 1. Every later time, it makes the value one bigger.'
      ],
      code: `votes = ["red", "blue", "red", "green", "red"]
counts = {}
for color in votes:
    counts[color] = counts.get(color, 0) + 1
print(counts)
print("red:", counts["red"])`,
      tryIt: 'Step through it and watch `counts` grow in the Memory box. Then add one more `"blue"` to the list.',
      math: {
        ideas: ['total'],
        steps: [
          'Counting means adding 1 each time. For every vote: take the count so far for that color, then add 1.',
          'Vote 1, `"red"`: never seen before, so `.get()` gives the default 0. Then 0 + 1 = 1.',
          'Vote 2, `"blue"`: never seen before, so again 0 + 1 = 1.',
          'Vote 3, `"red"`: the count so far is 1. Then 1 + 1 = 2.',
          'Vote 4, `"green"`, is new too: 0 + 1 = 1. Vote 5, the last one, is `"red"` again: 2 + 1 = 3.',
          'At the end `"red"` has 3, `"blue"` has 1 and `"green"` has 1. Check: 3 + 1 + 1 = 5, and the list has 5 votes.'
        ]
      }
    },
    {
      kind: 'predict',
      title: 'Count the pets',
      text: ['This is the same counting pattern with another list. The last line asks for the number of pairs in `counts`.'],
      code: `pets = ["cat", "dog", "cat", "fish", "cat"]
counts = {}
for pet in pets:
    counts[pet] = counts.get(pet, 0) + 1
print(counts["cat"])
print(counts["dog"])
print(len(counts))`,
      options: ['3\n1\n3', '3\n1\n5', '1\n1\n3', '3\n0\n3'],
      answer: 0,
      why: '`"cat"` is in the list three times and `"dog"` once. The dictionary has one pair for each different animal: cat, dog and fish. So `len(counts)` is 3, not 5.',
      math: {
        ideas: ['total'],
        steps: [
          'Go through the list and add 1 for every animal you meet.',
          '`"cat"` comes 3 times: 0 + 1 = 1, then 1 + 1 = 2, then 2 + 1 = 3.',
          '`"dog"` comes once: 0 + 1 = 1. `"fish"` comes once too: 0 + 1 = 1.',
          '`len(counts)` counts the pairs. There is one pair for each different animal: `"cat"`, `"dog"` and `"fish"`. That makes 3.',
          'The list has 5 items, but only 3 different animals. Check: 3 + 1 + 1 = 5.'
        ]
      }
    },
    {
      kind: 'learn',
      title: 'Going through all the pairs',
      text: [
        'A `for` loop can walk through a dictionary. `ages.items()` hands out the pairs one after the other, in the order in which they were added.',
        'Because every pair has two parts, the loop has two variables with a comma between them: `for name, age in ages.items():`. On every turn the first variable gets the key and the second one gets the value.',
        'You choose the two names yourself. Pick names that say what the key and the value are. This program prints the same three lines as the one you fixed before, but the loop does the work.'
      ],
      code: `ages = {"Rex": 3, "Mimi": 5, "Bobo": 1}
for name, age in ages.items():
    print(name, "is", age)
print("Pets:", len(ages))`,
      tryIt: 'Add a fourth pet to the dictionary. The loop needs no change. Step through it and watch `name` and `age` get new values on every turn.',
      math: {
        ideas: ['total'],
        steps: [
          'The dictionary has 3 pairs, so the loop runs 3 turns: one for Rex, one for Mimi and one for Bobo.',
          '`len(ages)` counts the pairs for you: 1 + 1 + 1 = 3.'
        ]
      }
    },
    {
      kind: 'write',
      title: 'A price list with a total',
      task: [
        'The dictionary `prices` is given. Use a `for` loop to print one line for every item, and add up the prices while you go. After the loop, print the total.',
        'The output should be exactly:',
        '`egg costs 0.5`',
        '`bread costs 2`',
        '`milk costs 1.5`',
        '`Total: 4.0`'
      ],
      starter: `prices = {"egg": 0.5, "bread": 2, "milk": 1.5}
# Print every pair and add up the prices
`,
      solution: `prices = {"egg": 0.5, "bread": 2, "milk": 1.5}
total = 0
for item, price in prices.items():
    print(item, "costs", price)
    total += price
print("Total:", total)`,
      mustUse: ['for'],
      hints: [
        'Before the loop, set `total = 0`. The loop line is `for item, price in prices.items():`. Inside the loop you have the name in `item` and the number in `price`.',
        'Inside the loop: `print(item, "costs", price)` and `total += price`. After the loop, not pushed in: `print("Total:", total)`.'
      ],
      after: 'You combined a dictionary, a loop over its pairs and a running total. The same loop would work for a price list with a hundred items.',
      math: {
        ideas: ['total', 'decimals'],
        steps: [
          'Keep a running total that starts at 0, and add one price on every turn.',
          'Turn 1, the egg: 0 + 0.5 = 0.5.',
          'Turn 2, the bread: 0.5 + 2 = 2.5.',
          'Turn 3, the milk: 2.5 + 1.5 = 4.',
          '0.5 is a half. Two halves make a whole: 0.5 + 0.5 = 1. That is why the last sum comes out even.',
          'Python shows the total as `4.0`, with a point, because some of the prices have a point.',
          'In Python, adding to a running total is written with `+=`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Goals of two players',
      task: [
        'Make a dictionary named `goals` with two pairs: the key `"Mia"` with the value 4 and the key `"Leo"` with the value 2.',
        'Then print three lines: the goals of Mia, the goals of Leo and the whole dictionary. The output should be exactly:',
        '`4`',
        '`2`',
        '`{\'Mia\': 4, \'Leo\': 2}`'
      ],
      starter: `# Make the dictionary goals, then print three lines
`,
      solution: `goals = {"Mia": 4, "Leo": 2}
print(goals["Mia"])
print(goals["Leo"])
print(goals)`,
      mustUse: ['goals'],
      hints: [
        'A dictionary stands in curly brackets. Each pair is `key: value` with a colon, and a comma separates the pairs. To read a value, write its key in square brackets after the name of the dictionary.',
        'The first line is `goals = {"Mia": 4, "Leo": 2}`. Then come `print(goals["Mia"])`, `print(goals["Leo"])` and `print(goals)`.'
      ],
      after: 'In `goals["Mia"]` the square brackets hold the key, and Python hands back the value that is saved for it. You look things up by name, so you do not need to know at which place the pair stands.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Songs you played',
      task: [
        'Make a dictionary `plays` that holds how often you played two songs: the key `"Yesterday"` with the value 3 and the key `"Imagine"` with the value 5.',
        'Then you listen some more. Add 2 to the value of `"Imagine"`, and add a new song with the key `"Hello"` and the value 1. Print the number of songs with `len()`, and the new value of `"Imagine"`.',
        'The output should be exactly:',
        '`Songs: 3`',
        '`Imagine: 7`'
      ],
      starter: `# Make plays, change it, then print two lines
`,
      solution: `plays = {"Yesterday": 3, "Imagine": 5}
plays["Imagine"] += 2
plays["Hello"] = 1
print("Songs:", len(plays))
print("Imagine:", plays["Imagine"])`,
      mustUse: ['plays[', 'len'],
      hints: [
        'A value in a dictionary behaves like a variable, so `+=` works on it. A line with a new key in square brackets and `=` adds a pair.',
        'After the first line write `plays["Imagine"] += 2` and `plays["Hello"] = 1`. Then `print("Songs:", len(plays))` and `print("Imagine:", plays["Imagine"])`.'
      ],
      after: '`plays["Imagine"] += 2` reads the old value, adds 2 and saves the result under the same key. `plays["Hello"] = 1` uses a key that was not there yet, so Python adds a pair and `len(plays)` grows to 3.',
      math: {
        ideas: ['total'],
        steps: [
          '`"Imagine"` was played 5 times. You listen 2 more times: 5 + 2 = 7.',
          'The dictionary starts with 2 songs. One new song is added: 2 + 1 = 3.',
          '`len()` counts the pairs for you, so you do not type the 3 yourself.',
          'In Python, adding to a value that is already there is written with `+=`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Is it on the menu?',
      task: [
        'The dictionary `menu` holds the dishes of a small restaurant and their prices. Ask `Dish: ` and check whether the answer is a key of the dictionary.',
        'If it is, print the dish and its price. If the person types `pizza`, the output is:',
        '`pizza costs 9`',
        'If it is not, print a line like this one, which is the output for `fish`:',
        '`Sorry, no fish`'
      ],
      starter: `menu = {"soup": 4, "pizza": 9, "tea": 2, "cake": 3}
# Ask for a dish and look it up
`,
      solution: `menu = {"soup": 4, "pizza": 9, "tea": 2, "cake": 3}
dish = input("Dish: ")
if dish in menu:
    print(dish, "costs", menu[dish])
else:
    print("Sorry, no", dish)`,
      cases: [{inputs: ['pizza']}, {inputs: ['fish']}, {inputs: ['tea']}],
      hints: [
        'Save the answer in a variable. `dish in menu` is True when the dictionary has that key. Put it into an `if`, with an `else` for the other case.',
        'Write `dish = input("Dish: ")`, then `if dish in menu:` with `print(dish, "costs", menu[dish])` under it, then `else:` with `print("Sorry, no", dish)` under it.'
      ],
      after: 'The check `dish in menu` comes before `menu[dish]`, because reading a key that is not there stops the program with an error. In the square brackets stands the variable `dish` without quotes, so Python looks up whatever the person typed.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Who ran 10 laps or more?',
      task: [
        'The dictionary `laps` holds how many laps each runner ran. Go through all the pairs with a loop and print a line only for the runners with 10 laps or more.',
        'After the loop, print how many runners are in the dictionary. The output should be exactly:',
        '`Ana ran 12 laps`',
        '`Cleo ran 15 laps`',
        '`Runners: 4`'
      ],
      starter: `laps = {"Ana": 12, "Ben": 8, "Cleo": 15, "Dan": 9}
# Print the runners with 10 laps or more
`,
      solution: `laps = {"Ana": 12, "Ben": 8, "Cleo": 15, "Dan": 9}
for name, count in laps.items():
    if count >= 10:
        print(name, "ran", count, "laps")
print("Runners:", len(laps))`,
      mustUse: ['if'],
      hints: [
        '`laps.items()` hands out the pairs one by one, so the loop needs two variables: one for the name and one for the number. Inside the loop, an `if` decides whether the line is printed.',
        'Write `for name, count in laps.items():`, under it `if count >= 10:`, and under that `print(name, "ran", count, "laps")`. After the loop, at the left edge: `print("Runners:", len(laps))`.'
      ],
      after: 'The loop line has two variables because `.items()` hands out two things on every turn: the key goes to `name` and the value to `count`. The `if` is inside the loop, so the question is asked again for every runner.',
      math: {
        ideas: ['compare'],
        steps: [
          '“10 laps or more” includes 10 itself. In Python that is the sign `>=`.',
          'Ana: 12 is more than 10, so her line is printed.',
          'Ben: 8 is less than 10, so no line is printed.',
          'Cleo: 15 is more than 10, so her line is printed.',
          'Dan: 9 is less than 10, so no line is printed. 9 is close, but it is not 10 or more.',
          '`len(laps)` counts all the pairs, also the runners with no line: Ana, Ben, Cleo and Dan. That makes 4.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Count the weather',
      task: [
        'The list `days` holds the weather of five days. Count how many times each kind of weather appears. Start with an empty dictionary named `counts` and use `.get()` inside a loop.',
        'Then print three lines: the whole dictionary, the number of sun days and the number of snow days. There was no snow, so read that number with `.get()` and the default value 0.',
        'The output should be exactly:',
        '`{\'sun\': 3, \'rain\': 1, \'cloud\': 1}`',
        '`Sun days: 3`',
        '`Snow days: 0`'
      ],
      starter: `days = ["sun", "rain", "sun", "cloud", "sun"]
# Count each kind of weather in a dictionary
`,
      solution: `days = ["sun", "rain", "sun", "cloud", "sun"]
counts = {}
for day in days:
    counts[day] = counts.get(day, 0) + 1
print(counts)
print("Sun days:", counts["sun"])
print("Snow days:", counts.get("snow", 0))`,
      mustUse: ['.get('],
      hints: [
        'The counting line reads the count so far with `counts.get(day, 0)`, adds 1 and saves the result under the same key. For the last line, `counts["snow"]` would stop with an error, because that key is not there.',
        'Write `counts = {}` and `for day in days:` with `counts[day] = counts.get(day, 0) + 1` inside. After the loop: `print(counts)`, `print("Sun days:", counts["sun"])` and `print("Snow days:", counts.get("snow", 0))`.'
      ],
      after: '`counts.get(day, 0)` gives 0 the first time a kind of weather shows up, so `+ 1` always has a number to add to. The same default saves the last line: `"snow"` is not a key, and `.get("snow", 0)` answers 0 where square brackets would stop with an error.',
      math: {
        ideas: ['total'],
        steps: [
          'Counting means adding 1 each time: take the count so far for that kind of weather, then add 1.',
          'Day 1, `"sun"`: not seen before, so the count so far is 0. Then 0 + 1 = 1.',
          'Day 2, `"rain"`: not seen before, so again 0 + 1 = 1.',
          'Day 3, `"sun"`: the count so far is 1. Then 1 + 1 = 2.',
          'Day 4, `"cloud"`, is new: 0 + 1 = 1. Day 5, the last one, is `"sun"` again: 2 + 1 = 3.',
          '`"snow"` was never counted, so nothing is saved for it. With the default value the answer is 0.',
          'Check: 3 + 1 + 1 = 5, and the list has 5 days.'
        ]
      }
    }
  ],
  recap: [
    'A dictionary stores pairs of a key and a value in curly brackets: `{"apple": 0.5, "bread": 2.2}`.',
    '`prices["apple"]` reads a value. `prices["milk"] = 1.2` adds a pair or changes the value.',
    'A key that is not there gives an error. Check with `in` first, or use `.get(key, 0)`.',
    '`for item, price in prices.items():` goes through all the pairs.',
    '`counts[word] = counts.get(word, 0) + 1` counts how many times each thing appears.'
  ]
};
