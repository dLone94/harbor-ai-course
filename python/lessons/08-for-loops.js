export default {
  id: 'for-loops',
  title: 'Repeating with for loops',
  goal: 'Repeat lines for each item in a list, or a number of times, with a for loop.',
  steps: [
    {
      kind: 'learn',
      title: 'Do something for each item',
      text: [
        'Imagine you want to greet every guest on a list. Writing one `print()` for each guest is a lot of work when there are 100 guests. A loop does it for you: a loop is code that runs again and again.',
        'The line `for name in names:` means: take each item of `names`, from the first to the last, and call it `name`. The pushed-in lines under it run once for each item. `name` is called the loop variable, and you choose its name yourself.',
        'After the last item the loop is finished. Python goes on with the first line that is back at the left edge, and that line runs only once.',
        'Press “Step through it” and watch the Memory box. You will see `name` change to the next item on every turn of the loop.'
      ],
      code: `names = ["Mia", "Omar", "Lena"]
for name in names:
    print("Hello,", name)
print("Everyone is here.")`,
      tryIt: 'Add a fourth name to the list and run it again. You do not have to change the loop at all.'
    },
    {
      kind: 'predict',
      title: 'Inside the loop or after it?',
      text: [
        'A `for` loop can also go through a text. Then the loop variable holds one letter at a time.',
        'Look at the two `print` lines. Which one is inside the loop, and which one comes after it?'
      ],
      code: `for letter in "sun":
    print(letter)
print("Done")`,
      options: ['sun\nDone', 's\nu\nn\nDone', 's\nDone\nu\nDone\nn\nDone', 's\nu\nn'],
      answer: 1,
      why: 'The loop takes the letters one at a time, and the pushed-in `print(letter)` runs once for each of them. `print("Done")` is back at the left edge, so it runs once, after the loop is finished.'
    },
    {
      kind: 'learn',
      title: 'range(): repeat a number of times',
      text: [
        'Sometimes you have no list and only want to repeat something a number of times, or you need the numbers 1, 2, 3 and so on. For that there is `range()`. It hands the loop a row of whole numbers, one for each turn.',
        '`range(3)` gives three numbers: 0, 1 and 2. It starts at 0, the way positions in a list do, and it stops before 3. The end number itself is not included.',
        'With two numbers you choose the start yourself. `range(1, 5)` gives 1, 2, 3 and 4. Again it stops before the end number.'
      ],
      code: `for number in range(3):
    print("Turn", number)
for number in range(1, 5):
    print("Page", number)`,
      tryIt: 'Change `range(1, 5)` so that the pages go from 1 to 10. Which end number do you need?',
      math: {
        ideas: ['range'],
        steps: [
          '`range(3)` starts counting at 0 and stops before 3. It gives 0, 1, 2. That is 3 numbers, so the loop makes 3 turns.',
          'The last number is always one less than the end number: 3 - 1 = 2.',
          '`range(1, 5)` starts at 1 and stops before 5. It gives 1, 2, 3, 4. The last number is 5 - 1 = 4.',
          'How many turns is that? Take the start number away from the end number: 5 - 1 = 4 turns.',
          'The rule the other way around: the end number is one more than the last number you want. For a last number of 4: 4 + 1 = 5.'
        ]
      }
    },
    {
      kind: 'predict',
      title: 'Where does range stop?',
      code: `for number in range(1, 4):
    print(number * 10)`,
      options: ['10\n20\n30\n40', '0\n10\n20\n30', '10\n20\n30', '1\n2\n3'],
      answer: 2,
      why: '`range(1, 4)` starts at 1 and stops before 4, so the loop runs for 1, 2 and 3. The end number is never included.',
      math: {
        ideas: ['range', 'multiply'],
        steps: [
          '`range(1, 4)` starts at 1 and stops before 4. The last number is 4 - 1 = 3, so the loop gets 1, 2 and 3.',
          'Turn 1: `number` is 1. 1 × 10 = 10.',
          'Turn 2: `number` is 2. 2 × 10 = 20.',
          'Turn 3, the last one: `number` is 3. 3 × 10 = 30.',
          'There is no turn for 4, so 40 is never printed. The loop starts at 1 and not at 0, so 0 is not printed.'
        ]
      }
    },
    {
      kind: 'write',
      title: 'The times table of 7',
      task: [
        'Print the times table of 7 from 1 to 10. That is ten lines, and they start like this:',
        '`7 x 1 = 7`',
        '`7 x 2 = 14`',
        '`7 x 3 = 21`',
        'The last line is:',
        '`7 x 10 = 70`',
        'Use a `for` loop with `range()`. Do not write ten print lines.'
      ],
      starter: `# Print the times table of 7 with a for loop
`,
      solution: `for number in range(1, 11):
    print("7 x", number, "=", 7 * number)`,
      mustUse: ['for'],
      hints: [
        'The loop needs the numbers 1 to 10. Remember that `range()` stops before its end number, so you need `range(1, 11)`.',
        'Inside the loop, print the pieces with commas between them: `print("7 x", number, "=", 7 * number)`. An f-string works too: `print(f"7 x {number} = {7 * number}")`.'
      ],
      after: 'Two lines of code made ten lines of output. Change the 11 to 101 and the same two lines print a hundred lines.',
      math: {
        ideas: ['range', 'multiply'],
        steps: [
          'The table needs the numbers 1 to 10. `range()` stops before its end number, so the end must be one more: 10 + 1 = 11.',
          'Turn 1: `number` is 1. 7 × 1 = 7.',
          'Turn 2: `number` is 2. 7 × 2 = 14. That is 7 more than before: 7 + 7 = 14.',
          'Turn 3: `number` is 3. 7 × 3 = 21. Again 7 more: 14 + 7 = 21.',
          'Last turn: `number` is 10. 7 × 10 = 70.',
          'You do not work these out yourself. In Python × is written `*`, so Python does it when you write `7 * number`.',
          'The `x` in the output is only a letter inside the text. It does no multiplying.'
        ]
      }
    },
    {
      kind: 'learn',
      title: 'A running total',
      text: [
        'Often you want one result from a whole list, such as the total price of a shopping basket. For that you use a variable that collects the result while the loop runs.',
        'Before the loop, make the variable and set it to 0: `total = 0`. Inside the loop, add the current item to it: `total += price`. After the loop, back at the left edge, print the result.',
        'Step through the example and watch `total` grow in the Memory box: 0, then 3, then 11, and so on.',
        'For adding numbers you already know the shortcut `sum()`. The pattern is still worth learning, because it also works for jobs that have no shortcut.'
      ],
      code: `prices = [3, 8, 2, 12]
total = 0
for price in prices:
    total += price
print("Total:", total)`,
      tryIt: 'Push the last line in with 4 spaces, so that it is inside the loop. Now you see the total after every item.',
      math: {
        ideas: ['total'],
        steps: [
          'Before the loop: `total` is 0.',
          'Turn 1: `price` is 3. 0 + 3 = 3. Now `total` is 3.',
          'Turn 2: `price` is 8. 3 + 8 = 11. Now `total` is 11.',
          'Turn 3: `price` is 2. 11 + 2 = 13. Now `total` is 13.',
          'Turn 4, the last one: `price` is 12. 13 + 12 = 25. Now `total` is 25.',
          'After the loop the program prints 25. `total += price` is a short way to write `total = total + price`.'
        ]
      }
    },
    {
      kind: 'predict',
      title: 'How much is saved at the end?',
      text: ['This time the variable does not start at 0. Follow `savings` through every turn of the loop.'],
      code: `savings = 10
gifts = [5, 20, 5]
for gift in gifts:
    savings += gift
print(savings)`,
      options: ['40', '30', '15\n35\n40', '15'],
      answer: 0,
      why: '`savings` starts at 10 and grows on every turn: 15, then 35, then 40. The `print` is at the left edge, so it runs once, after the loop, and shows only the final value.',
      math: {
        ideas: ['total'],
        steps: [
          'Before the loop: `savings` is 10, not 0.',
          'Turn 1: `gift` is 5. 10 + 5 = 15.',
          'Turn 2: `gift` is 20. 15 + 20 = 35.',
          'Turn 3, the last one: `gift` is 5. 35 + 5 = 40.',
          'The `print` line runs once, after the loop, so only 40 is shown.',
          'The answer 30 is the three gifts alone: 5 + 20 + 5 = 30. It forgets the 10 that was saved before.'
        ]
      }
    },
    {
      kind: 'write',
      fix: true,
      title: 'Fix the total',
      task: [
        'This program should add up the prices and print the total once, at the end:',
        '`Total: 23`',
        'Run it and look at what it prints. Two lines are in the wrong place. Step through it and watch `total` in the Memory box to see what goes wrong.'
      ],
      starter: `prices = [4, 12, 7]
for price in prices:
    total = 0
    total += price
    print("Total:", total)`,
      solution: `prices = [4, 12, 7]
total = 0
for price in prices:
    total += price
print("Total:", total)`,
      mustUse: ['for'],
      hints: [
        '`total = 0` is inside the loop, so the total is set back to 0 on every turn. Where should that line go so that it runs only once, at the start?',
        'Move `total = 0` above the `for` line, at the left edge. Then pull the `print` line back to the left edge too, so that it runs once, after the loop.'
      ],
      after: 'The place of a line decides how often it runs. Before the loop: once, at the start. Pushed in under `for`: once for each item. After the loop, at the left edge: once, at the end.',
      math: {
        ideas: ['total'],
        steps: [
          'A correct running total is set to 0 one time only, before the first turn.',
          'Turn 1: add the price 4. 0 + 4 = 4.',
          'Turn 2: add the price 12. 4 + 12 = 16.',
          'Turn 3, the last one: add the price 7. 16 + 7 = 23.',
          'The broken program goes back to 0 on every turn. So it works out 0 + 4 = 4, then 0 + 12 = 12, then 0 + 7 = 7.',
          'That is why it shows 4, 12 and 7, and never 23. Nothing is carried over from one turn to the next.'
        ]
      }
    },
    {
      kind: 'learn',
      title: 'An if inside a loop',
      text: [
        'A loop can have an `if` inside it. Python then asks the question again for every item, and the lines under the `if` run only for the items that pass.',
        'Look at the spaces. The `if` line is inside the loop, so it has 4 spaces. The lines that belong to the `if` are pushed in once more, so they have 8.',
        'The pattern from the running total is used twice here. `passed` starts at 0 and counts the marks of 50 or more. `good_marks` starts as an empty list and collects those marks with `.append()`.'
      ],
      code: `marks = [70, 45, 90, 30, 61]
passed = 0
good_marks = []
for mark in marks:
    if mark >= 50:
        passed += 1
        good_marks.append(mark)
print("Passed:", passed)
print(good_marks)`,
      tryIt: 'Change 50 to 80 and guess both lines of the output before you run it.',
      math: {
        ideas: ['total', 'compare'],
        steps: [
          'Before the loop: `passed` is 0.',
          'Turn 1: `mark` is 70. Is 70 equal to 50, or bigger? Yes. Count it: 0 + 1 = 1.',
          'Turn 2: `mark` is 45. Is 45 equal to 50, or bigger? No, it is smaller. `passed` stays 1.',
          'Turn 3: `mark` is 90. Yes, 90 is bigger than 50. Count it: 1 + 1 = 2.',
          'Turn 4: `mark` is 30. No, 30 is smaller than 50. `passed` stays 2.',
          'Turn 5, the last one: `mark` is 61. Yes, 61 is bigger than 50. Count it: 2 + 1 = 3.',
          'So 3 marks passed: 70, 90 and 61. A mark of exactly 50 would pass too, because `>=` means “50 or more”.'
        ]
      }
    },
    {
      kind: 'write',
      title: 'Count the long words',
      task: [
        'Go through the list of words and count the words that have more than 5 letters. Then print the result like this:',
        '`Long words: 3`',
        'Use a `for` loop with an `if` inside it. `len(word)` gives the number of letters in a word.'
      ],
      starter: `words = ["tiger", "elephant", "cat", "giraffe", "monkey"]
`,
      solution: `words = ["tiger", "elephant", "cat", "giraffe", "monkey"]
count = 0
for word in words:
    if len(word) > 5:
        count += 1
print("Long words:", count)`,
      mustUse: ['for', 'if'],
      hints: [
        'Start a counter before the loop: `count = 0`. Then write `for word in words:`, and inside the loop an `if` that checks `len(word) > 5`.',
        'Under the `if`, pushed in with 8 spaces, write `count += 1`. After the loop, at the left edge, write `print("Long words:", count)`.'
      ],
      after: 'You put three things together: a loop, a decision and a counter. Most programs that work through data are built from these same pieces.',
      math: {
        ideas: ['total', 'compare'],
        steps: [
          'Before the loop the counter is 0. “More than 5 letters” means 6 or more. Exactly 5 does not count.',
          'Turn 1: `"tiger"` has 5 letters. Is 5 bigger than 5? No, a number is not bigger than itself. The counter stays 0.',
          'Turn 2: `"elephant"` has 8 letters. Is 8 bigger than 5? Yes. Count it: 0 + 1 = 1.',
          'Turn 3: `"cat"` has 3 letters. Is 3 bigger than 5? No. The counter stays 1.',
          'Turn 4: `"giraffe"` has 7 letters. Is 7 bigger than 5? Yes. Count it: 1 + 1 = 2.',
          'Turn 5, the last one: `"monkey"` has 6 letters. Is 6 bigger than 5? Yes. Count it: 2 + 1 = 3.',
          '“More than 5” is written with `>` and no equals sign: `len(word) > 5`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Feed every pet',
      task: [
        'Make a list named `pets` with the names `"Bella"`, `"Max"` and `"Coco"`. Use a `for` loop to print one line for each pet. After the loop, print one last line.',
        'The output should be:',
        '`Time to feed Bella`',
        '`Time to feed Max`',
        '`Time to feed Coco`',
        '`All pets are fed.`'
      ],
      starter: `# Make the list, then loop over it
`,
      solution: `pets = ["Bella", "Max", "Coco"]
for pet in pets:
    print("Time to feed", pet)
print("All pets are fed.")`,
      mustUse: ['for'],
      hints: [
        'The loop line is `for pet in pets:`. The line that should run for every pet is pushed in under it. The last line is not pushed in.',
        'Under `for pet in pets:` write `print("Time to feed", pet)` with 4 spaces in front. Then, at the left edge, write `print("All pets are fed.")`.'
      ],
      after: '`for pet in pets:` hands each name in turn to the variable `pet`, and the pushed-in `print()` runs once for each of them. The last `print()` is at the left edge, so it waits until the loop is finished and runs once.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Laps around the track',
      task: [
        'One lap around a running track is 400 meters. Print how far you have run after each of 4 laps. Use a `for` loop with `range()` and let Python do the multiplying.',
        'The output should be:',
        '`Lap 1 done: 400 meters`',
        '`Lap 2 done: 800 meters`',
        '`Lap 3 done: 1200 meters`',
        '`Lap 4 done: 1600 meters`'
      ],
      starter: `# Print one line for each lap, from 1 to 4
`,
      solution: `for lap in range(1, 5):
    print("Lap", lap, "done:", lap * 400, "meters")`,
      mustUse: ['for', 'range'],
      hints: [
        'The laps are the numbers 1 to 4. `range()` stops before its end number, so you need `range(1, 5)`. The distance is the lap number times 400.',
        'The loop is `for lap in range(1, 5):`. Under it, pushed in, write `print("Lap", lap, "done:", lap * 400, "meters")`.'
      ],
      after: '`range(1, 5)` hands the loop the numbers 1, 2, 3 and 4, one for each turn, so `lap` is a number you can multiply. The end number is never used, which is why 4 laps need a 5 there.',
      math: {
        ideas: ['range', 'multiply'],
        steps: [
          'The laps are the numbers 1 to 4. `range()` stops before its end number, so the end must be one more: 4 + 1 = 5.',
          'Every lap is 400 meters long, so the distance is the lap number times 400.',
          'Turn 1: `lap` is 1. 1 × 400 = 400.',
          'Turn 2: `lap` is 2. 2 × 400 = 800. That is 400 more than before: 400 + 400 = 800.',
          'Turn 3: `lap` is 3. 3 × 400 = 1200.',
          'Turn 4, the last one: `lap` is 4. 4 × 400 = 1600.',
          'In Python × is written `*`: `lap * 400`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Save a little more every day',
      task: [
        'You save 1 euro on day 1, 2 euros on day 2, 3 euros on day 3 and so on, for 30 days. How much do you have at the end?',
        'Use a running total: a variable that starts at 0 and grows inside a `for` loop over `range()`. Print the result once, after the loop:',
        '`Saved after 30 days: 465`'
      ],
      starter: `# Add up the numbers 1 to 30 with a loop
`,
      solution: `total = 0
for day in range(1, 31):
    total += day
print("Saved after 30 days:", total)`,
      mustUse: ['for', 'range'],
      hints: [
        'Before the loop, write `total = 0`. The loop needs the numbers 1 to 30, so it is `for day in range(1, 31):`. Inside it, add the number of the day to the total.',
        'Inside the loop, pushed in, write `total += day`. After the loop, at the left edge, write `print("Saved after 30 days:", total)`.'
      ],
      after: '`total = 0` stands before the loop, so it runs once, and `total += day` is pushed in, so it runs 30 times and adds a bigger number each time. The `print()` is back at the left edge, so it shows only the final amount.',
      math: {
        ideas: ['range', 'total'],
        steps: [
          'The days are the numbers 1 to 30. `range()` stops before its end number, so the end must be one more: 30 + 1 = 31.',
          'Before the loop: the total is 0.',
          'Turn 1: add the 1 euro of day 1. 0 + 1 = 1.',
          'Turn 2: add the 2 euros of day 2. 1 + 2 = 3.',
          'Turn 3: add the 3 euros of day 3. 3 + 3 = 6.',
          'It goes on like this. After 29 turns the total is 435. Last turn: add the 30 euros of day 30. 435 + 30 = 465.',
          'Nobody has to do 30 sums by hand. The loop does one sum on each turn, with `total += day`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Count a letter',
      task: [
        'How many times is the letter a in the word banana? Save the word in a variable and go through it letter by letter with a `for` loop. Count the letters that are equal to `"a"`.',
        'Print the result like this:',
        '`Letter a: 3`'
      ],
      starter: `# Count the letter a in the word banana
`,
      solution: `word = "banana"
count = 0
for letter in word:
    if letter == "a":
        count += 1
print("Letter a:", count)`,
      mustUse: ['for', 'if'],
      hints: [
        'A `for` loop over a text gives you one letter on each turn. Start a counter at 0 before the loop, and inside the loop ask `if letter == "a":`.',
        'Under the `if`, pushed in with 8 spaces, write `count += 1`. After the loop, at the left edge, write `print("Letter a:", count)`.'
      ],
      after: 'The `if` is inside the loop, so Python asks the question again for every letter, and `count += 1` runs only for the letters that pass. Six letters go through the loop and three of them are equal to `"a"`.',
      math: {
        ideas: ['total'],
        steps: [
          'Before the loop the counter is 0. The word `"banana"` has 6 letters, so the loop makes 6 turns.',
          'Turn 1: the letter is `"b"`. It is not `"a"`, so the counter stays 0.',
          'Turn 2: the letter is `"a"`. Count it: 0 + 1 = 1.',
          'Turn 3: the letter is `"n"`. The counter stays 1.',
          'Turn 4: the letter is `"a"`. Count it: 1 + 1 = 2.',
          'Turn 5 is `"n"`, so nothing changes. Turn 6, the last one: the letter is `"a"`. Count it: 2 + 1 = 3.',
          'Counting means adding 1 each time. In Python that is `count += 1`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Souvenirs for 10 euros or less',
      task: [
        'A shop sells souvenirs, and their prices are already in the list. You buy every souvenir that costs 10 euros or less.',
        'Go through the prices with a `for` loop and collect the ones you pay in a new list, which starts empty. After the loop, print that list and what you pay in total:',
        '`You buy: [8, 5, 10]`',
        '`You pay: 23`'
      ],
      starter: `prices = [12, 8, 45, 5, 30, 10]
# Collect the prices up to 10, then add them up
`,
      solution: `prices = [12, 8, 45, 5, 30, 10]
cheap = []
for price in prices:
    if price <= 10:
        cheap.append(price)
print("You buy:", cheap)
print("You pay:", sum(cheap))`,
      mustUse: ['for', 'if'],
      hints: [
        'Make an empty list before the loop: `cheap = []`. Inside the loop, an `if` checks `price <= 10`, and `.append()` adds that price to the new list. `sum()` adds up a list of numbers.',
        'Under `if price <= 10:` write `cheap.append(price)` with 8 spaces in front. After the loop come `print("You buy:", cheap)` and `print("You pay:", sum(cheap))`.'
      ],
      after: '`cheap = []` stands before the loop, so the list is made once and then only grows. `cheap.append(price)` is under the `if`, so only the prices that pass get in, and `<=` lets the souvenir for exactly 10 euros in too.',
      math: {
        ideas: ['compare', 'total'],
        steps: [
          '“10 euros or less” includes 10 itself, so the comparison needs `<=`.',
          'Turn 1: the price is 12. Is 12 equal to 10, or smaller? No, it is 2 more, because 12 - 10 = 2. You do not buy it.',
          'Turn 2: the price is 8. Is 8 equal to 10, or smaller? Yes, it is smaller. It goes into the new list.',
          'The next three turns go the same way: 45 no, 5 yes, 30 no.',
          'Last turn: the price is 10. 10 is equal to 10, so it counts. The new list is 8, 5, 10.',
          'Now add up what you pay, one price at a time: 8 + 5 = 13, then 13 + 10 = 23.',
          'In Python the check is `price <= 10`, and `sum()` adds up the new list for you.'
        ]
      }
    }
  ],
  recap: [
    '`for name in names:` runs the pushed-in lines once for each item. `name` holds the current item.',
    'A line back at the left edge runs once, after the loop.',
    '`range(5)` gives 0, 1, 2, 3, 4 and `range(1, 6)` gives 1 to 5. The end number is not included.',
    'Running total: `total = 0` before the loop, `total += price` inside it, print after it.',
    'An `if` inside a loop picks out some items, to count them or to collect them with `.append()`.',
    'A loop over a text goes letter by letter.'
  ]
};
