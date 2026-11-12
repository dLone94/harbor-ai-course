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
      tryIt: 'Step through it and watch `ages` in the Memory box after every line. Which lines add a pair, and which lines change one?'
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
      why: 'Line 2 replaces the 10 with 8, it does not add to it. Line 3 adds a new pair, so there are 3 pairs now. Line 4 makes the books one more: 5.'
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
      tryIt: 'Step through it and watch `counts` grow in the Memory box. Then add one more `"blue"` to the list.'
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
      why: '`"cat"` is in the list three times and `"dog"` once. The dictionary has one pair for each different animal: cat, dog and fish. So `len(counts)` is 3, not 5.'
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
      tryIt: 'Add a fourth pet to the dictionary. The loop needs no change. Step through it and watch `name` and `age` get new values on every turn.'
    },
    {
      kind: 'write',
      title: 'A price list with a total',
      task: [
        'The dictionary `prices` is given. Use a loop to print one line for every item, and add up the prices while you go. After the loop, print the total.',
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
      after: 'You combined a dictionary, a loop over its pairs and a running total. The same loop would work for a price list with a hundred items.'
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
