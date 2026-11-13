export default {
  id: 'projects',
  title: 'Putting it all together',
  goal: 'Read and write programs of 10 to 20 lines that combine lists, loops, decisions, functions and dictionaries.',
  steps: [
    {
      kind: 'learn',
      title: 'How to read a longer program',
      text: [
        'This lesson has no new Python. You will read and write longer programs that put together what you already know. A longer program is not harder line by line, but you need a way to read it.',
        'First, find the data. It is usually at the top. Here it is a dictionary with prices and a list named `cart` with the things someone is buying.',
        'Second, find the loop and ask: what does it do with one item? Here it looks up the price of the item, prints a line and adds the price to `total`. Third, find what is printed at the end: the total.',
        'When you are not sure what a line does, do not guess. Step through the program and watch the Memory box.'
      ],
      code: `prices = {"tea": 2.2, "milk": 1.5, "egg": 0.3}
cart = ["tea", "egg", "egg", "milk"]

total = 0
for item in cart:
    price = prices[item]
    print(f"{item}: {price:.2f}")
    total += price

print(f"Total: {total:.2f}")`,
      tryIt: 'Step through it once. Then add one more `"milk"` to the cart and work out the new total in your head before you run it.',
      math: {
        ideas: ['total', 'decimals'],
        steps: [
          'The cart has 4 things. For each one the loop looks up the price and adds it to a running total that starts at 0.',
          'Turn 1, `"tea"`: 0 + 2.2 = 2.2.',
          'Turn 2, `"egg"`: 2.2 + 0.3 = 2.5.',
          'Turn 3, `"egg"` again: 2.5 + 0.3 = 2.8. The egg is in the cart twice, so its price is added twice.',
          'Turn 4, the last one, `"milk"`: 2.8 + 1.5 = 4.3.',
          '`:.2f` shows every amount with 2 digits after the point, the way money is written. So 2.2 is shown as `2.20` and 4.3 as `4.30`.'
        ]
      }
    },
    {
      kind: 'predict',
      title: 'Read a marks program',
      text: ['Read it in the same three parts: the data, the loop, the end. For each mark, only one of the three branches runs.'],
      code: `marks = [72, 45, 80, 58, 30, 91, 50]
high = 0
passed = 0
failed = 0
for mark in marks:
    if mark >= 80:
        high += 1
    elif mark >= 50:
        passed += 1
    else:
        failed += 1
print("High:", high)
print("Passed:", passed)
print("Failed:", failed)`,
      options: [
        'High: 2\nPassed: 5\nFailed: 2',
        'High: 2\nPassed: 3\nFailed: 2',
        'High: 1\nPassed: 3\nFailed: 3',
        'High: 2\nPassed: 2\nFailed: 3'
      ],
      answer: 1,
      why: 'For each mark Python takes the first branch that is True and skips the others, so 80 and 91 count as high and not again as passed. The marks 72, 58 and 50 are passed, because `>=` includes 50 itself, and 45 and 30 are failed.',
      math: {
        ideas: ['compare', 'total'],
        steps: [
          'Each mark gets up to two questions, in this order: is it 80 or more? If not, is it 50 or more? `>=` includes the number itself.',
          '72 is not 80 or more, but it is 50 or more: `passed`. 45 is less than 50: `failed`. 80 is 80 or more, because 80 itself counts: `high`.',
          '58 is 50 or more: `passed`. 30 is less than 50: `failed`. 91 is 80 or more: `high`. 50 is 50 or more, because 50 itself counts: `passed`.',
          'Count each group. `high`: 80 and 91, so 2. `passed`: 72, 58 and 50, so 3. `failed`: 45 and 30, so 2.',
          'Check: 2 + 3 + 2 = 7, and the list has 7 marks.'
        ]
      }
    },
    {
      kind: 'learn',
      title: 'How to write a longer program',
      text: [
        'Writing a longer program has the same three parts as reading one. Before you write any code, say in plain words what you have, what should happen with each item, and what should be shown at the end.',
        'Write this plan down as comments, then fill in the code under each comment, one part at a time. Run the program after every part, even when it is not finished. A mistake is found fast when you have only added three lines.',
        'This program counts the steps someone walked on five days. Part 2 uses two patterns from the loops lesson: a running total, and a counter with an `if`.'
      ],
      code: `# 1. The data
steps = [4200, 8100, 10500, 3900, 12000]

# 2. Go through the days and count
total = 0
good_days = 0
for count in steps:
    total += count
    if count >= 8000:
        good_days += 1

# 3. Show the results
print("Total steps:", total)
print("Good days:", good_days)`,
      tryIt: 'Add a part 4 that prints the average number of steps per day: the total divided by `len(steps)`.',
      math: {
        ideas: ['total', 'compare', 'average'],
        steps: [
          'The running total starts at 0. Turn 1: 0 + 4200 = 4200. Turn 2: 4200 + 8100 = 12300.',
          'Turn 3: 12300 + 10500 = 22800. Turn 4: 22800 + 3900 = 26700.',
          'Turn 5, the last one: 26700 + 12000 = 38700.',
          'A good day has 8000 steps or more. 4200 and 3900 are less than 8000, so they are not counted.',
          '8100, 10500 and 12000 are 8000 or more, so the counter goes 0 + 1 = 1, then 1 + 1 = 2, then 2 + 1 = 3.',
          'The average would be the total divided by the number of days. There are 5 days: 38700 ÷ 5 = 7740. Python shows it as `7740.0`.'
        ]
      }
    },
    {
      kind: 'write',
      title: 'A temperature report',
      task: [
        'The list `temps` holds the temperature at noon on seven days. Finish the report. The plan is already written as comments.',
        'The output should be exactly:',
        '`Highest: 25`',
        '`Lowest: 16`',
        '`Average: 20.9`',
        '`Days above 20: 4`',
        'Round the average to 1 digit after the point. Count the days with a `for` loop.'
      ],
      starter: `temps = [18, 21, 24, 19, 25, 16, 23]

# 1. The highest and the lowest

# 2. The average, rounded to 1 digit

# 3. Count the days above 20
`,
      solution: `temps = [18, 21, 24, 19, 25, 16, 23]

# 1. The highest and the lowest
print("Highest:", max(temps))
print("Lowest:", min(temps))

# 2. The average, rounded to 1 digit
average = sum(temps) / len(temps)
print("Average:", round(average, 1))

# 3. Count the days above 20
warm_days = 0
for temp in temps:
    if temp > 20:
        warm_days += 1
print("Days above 20:", warm_days)`,
      mustUse: ['for'],
      hints: [
        'Part 1 needs `max(temps)` and `min(temps)`. For part 2, the average is `sum(temps) / len(temps)`, and `round(average, 1)` keeps 1 digit. Part 3 is a counter that starts at 0 and a loop with an `if` inside.',
        'Part 3: `warm_days = 0`, then `for temp in temps:` with `if temp > 20:` and `warm_days += 1` inside. After the loop: `print("Days above 20:", warm_days)`.'
      ],
      after: 'This report combined a list with `max()`, `min()`, `sum()` and `len()` from the lists lesson, `round()` from the numbers lesson, and a loop with an `if` and a counter from the loops lesson.',
      math: {
        ideas: ['average', 'decimals', 'compare'],
        steps: [
          'Highest and lowest: the biggest number in the list is 25 and the smallest is 16. `max()` and `min()` find them for you.',
          'The average, step 1: add all seven. 18 + 21 = 39, 39 + 24 = 63, 63 + 19 = 82, 82 + 25 = 107, 107 + 16 = 123, 123 + 23 = 146.',
          'Step 2: divide the sum by the number of days, 7. 7 fits into 146 a bit more than 20 times, because 7 × 20 = 140. Exactly: 146 ÷ 7 = 20.857...',
          'Round to 1 digit after the point: keep 20.8 and look at the next digit, 5. 5 or more rounds up, so the average is 20.9.',
          'Days above 20: “above 20” means more than 20, and 20 itself would not count. 21, 24, 25 and 23 are above 20. That makes 4 days.',
          '18, 19 and 16 are less than 20, so they are not counted. Check: 4 + 3 = 7 days.',
          'In Python the sum is `sum(temps)`, the number of days is `len(temps)`, ÷ is `/`, and “more than” is `>`.'
        ]
      }
    },
    {
      kind: 'predict',
      title: 'A function inside a loop',
      text: ['This time the program starts with a function. Remember that the `def` block only runs when the function is called. The loop at the bottom calls it once for each mark.'],
      code: `def grade(mark):
    if mark >= 90:
        return "A"
    elif mark >= 70:
        return "B"
    elif mark >= 50:
        return "C"
    else:
        return "F"

marks = [95, 62, 70, 41]
for mark in marks:
    print(mark, grade(mark))`,
      options: ['A\nC\nB\nF', '95 A\n62 C\n70 C\n41 F', '95 A\n62 C\n70 B\n41 F'],
      answer: 2,
      why: 'Each turn prints the mark and then what `grade` returns for it. 62 is less than 70, so it falls to the next branch and gets a C, while 70 gets a B because `>=` includes 70 itself. This program combined a function with `return`, a list and a loop.',
      math: {
        ideas: ['compare'],
        steps: [
          'Each mark gets up to three questions, in this order: 90 or more? 70 or more? 50 or more? The first yes decides the letter.',
          '95 is 90 or more, so it gets an A.',
          '62 is not 90 or more and not 70 or more. But 62 is 50 or more, so it gets a C.',
          '70 is not 90 or more. But 70 is 70 or more, because `>=` includes 70 itself, so it gets a B.',
          '41 is less than 90, less than 70 and less than 50. No question gets a yes, so it gets an F.'
        ]
      }
    },
    {
      kind: 'write',
      fix: true,
      title: 'Two bugs in the score board',
      task: [
        'This program should add up the points of three players and find the best player. The output should be:',
        '`Total points: 34`',
        '`Best player: Cleo`',
        'It has two bugs. The first bug stops Python, so the message tells you where to look. After you fix it, the program runs, but one number is wrong: read the loop line by line to find the second bug.'
      ],
      starter: `scores = {"Ana": 12, "Ben": 7, "Cleo": 15}
total = 0
best_name = ""
best_score = 0
for name, score in scores.items():
    total = score
    if score > best_score
        best_name = name
        best_score = score
print("Total points:", total)
print("Best player:", best_name)`,
      solution: `scores = {"Ana": 12, "Ben": 7, "Cleo": 15}
total = 0
best_name = ""
best_score = 0
for name, score in scores.items():
    total += score
    if score > best_score:
        best_name = name
        best_score = score
print("Total points:", total)
print("Best player:", best_name)`,
      hints: [
        'First bug: every `if` line ends with a colon. Second bug: the wrong number in the output is the score of one player, so `total` is not adding up. Which line changes `total`?',
        'Line 7 needs a colon: `if score > best_score:`. Line 6 replaces `total` on every turn. It should add to it: `total += score`.'
      ],
      after: 'The two kinds of bugs need different tools: when Python stops, read the message and go to that line, and when the result is wrong, read the code or step through it. This program combined a dictionary, a loop over its pairs, a running total and an `if` that remembers the best value so far.',
      math: {
        ideas: ['total', 'compare'],
        steps: [
          'The total should be the points of all three players added up: 0 + 12 = 12, then 12 + 7 = 19, then 19 + 15 = 34.',
          'After the first fix the program shows 15 where 34 should be. 15 is only the last score, so the adding up is not happening.',
          'The best player: start with a best score of 0 and compare every score with the best so far.',
          'Ana: 12 is more than 0, so Ana is the best so far, with 12.',
          'Ben: 7 is not more than 12, so nothing changes.',
          'Cleo: 15 is more than 12, so Cleo is the best now, with 15.'
        ]
      }
    },
    {
      kind: 'write',
      title: 'A number guessing game',
      task: [
        'Write a guessing game. The secret number is 7. Ask `Guess: ` again and again until the person types the right number, and count the tries.',
        'After a wrong guess, print `Too low` or `Too high`. After the right guess, print `Correct` and the number of tries.',
        'If the person types 3, then 9, then 7, the output is:',
        '`Too low`',
        '`Too high`',
        '`Correct`',
        '`Tries: 3`'
      ],
      starter: `secret = 7
tries = 0
# Ask until the guess is equal to secret
`,
      solution: `secret = 7
tries = 0
while True:
    guess = int(input("Guess: "))
    tries += 1
    if guess == secret:
        break
    elif guess < secret:
        print("Too low")
    else:
        print("Too high")
print("Correct")
print("Tries:", tries)`,
      cases: [{inputs: ['3', '9', '7']}, {inputs: ['7']}, {inputs: ['12', '1', '8', '6', '7']}],
      mustUse: ['while'],
      hints: [
        'Use a `while` loop, because nobody knows how many guesses the person needs. Inside the loop, turn the answer into a number with `int(input("Guess: "))`, add 1 to `tries`, and compare the guess with `secret` using `if`, `elif` and `else`.',
        'One way: `while True:`. Inside it: `guess = int(input("Guess: "))`, then `tries += 1`, then `if guess == secret:` with `break`, then `elif guess < secret:` with `print("Too low")`, then `else:` with `print("Too high")`. After the loop: `print("Correct")` and `print("Tries:", tries)`.'
      ],
      after: 'This game combined `input()` with `int()`, a `while` loop with `break`, a counter, and `if`, `elif` and `else`. It is a complete small game in 13 lines.',
      math: {
        ideas: ['compare', 'total'],
        steps: [
          'With the answers 3, 9 and 7: compare each guess with the secret number 7, and count every guess.',
          'The person guesses 3: the counter goes 0 + 1 = 1. 3 is less than 7, so it is too low.',
          'The person guesses 9: the counter goes 1 + 1 = 2. 9 is more than 7, so it is too high.',
          'The person guesses 7: the counter goes 2 + 1 = 3. 7 is equal to 7, so the loop stops.',
          'In Python “less than” is `<`, “more than” is `>`, and “equal to” is `==`, with two signs.',
          'The counter starts at 0 here, because every guess is asked for inside the loop, also the first one.'
        ]
      }
    },
    {
      kind: 'write',
      title: 'A word counter',
      task: [
        'The list `words` holds the words of a sentence. Count how many times each word appears, using the dictionary `counts`. Then print one line for every different word, and at the end the number of different words.',
        'The output should be exactly:',
        '`to 2`',
        '`be 2`',
        '`or 1`',
        '`not 1`',
        '`Different words: 4`'
      ],
      starter: `words = ["to", "be", "or", "not", "to", "be"]
counts = {}

# 1. Count every word

# 2. Print every word with its count

# 3. Print how many different words there are
`,
      solution: `words = ["to", "be", "or", "not", "to", "be"]
counts = {}

# 1. Count every word
for word in words:
    counts[word] = counts.get(word, 0) + 1

# 2. Print every word with its count
for word, count in counts.items():
    print(word, count)

# 3. Print how many different words there are
print("Different words:", len(counts))`,
      mustUse: ['counts['],
      hints: [
        'Part 1 is the counting pattern from the dictionaries lesson. Go through `words`. For each word, take the count so far with `counts.get(word, 0)`, add 1 and save it back under the same key.',
        'Part 1: `for word in words:` with `counts[word] = counts.get(word, 0) + 1` inside. Part 2: `for word, count in counts.items():` with `print(word, count)` inside. Part 3: `print("Different words:", len(counts))`.'
      ],
      after: 'Two loops, one after the other: the first builds the dictionary and the second reads it. You combined a list, the counting pattern with `.get()`, a loop over `.items()` and `len()`.',
      math: {
        ideas: ['total'],
        steps: [
          'Counting means adding 1 each time: take the count so far for the word, then add 1.',
          'Word 1, `"to"`: not seen before, so the count so far is 0. Then 0 + 1 = 1.',
          'Word 2, `"be"`: not seen before, so again 0 + 1 = 1. The words `"or"` and `"not"` are new too, and each gets 0 + 1 = 1.',
          'Word 5, `"to"` again: the count so far is 1. Then 1 + 1 = 2.',
          'Word 6, the last one, `"be"` again: 1 + 1 = 2.',
          'There are 4 different words, and `len(counts)` counts them. Check: 2 + 2 + 1 + 1 = 6, and the list has 6 words.'
        ]
      }
    },
    {
      kind: 'write',
      title: 'A class report',
      task: [
        'The last program of the course is a class report. The dictionary `marks` holds the mark of each student. Write the program in three parts.',
        'Part 1: a function `result(mark)` that returns the text `"pass"` if the mark is 50 or more, and `"fail"` if it is less.',
        'Part 2: a loop that prints one line for every student with the name, the mark and what `result` returns. While you go, count the students who passed and add up the marks.',
        'Part 3: print how many students passed, and the average mark. The output should be exactly:',
        '`Ana: 82 pass`',
        '`Ben: 47 fail`',
        '`Cleo: 66 pass`',
        '`Passed: 2`',
        '`Average: 65.0`'
      ],
      starter: `marks = {"Ana": 82, "Ben": 47, "Cleo": 66}

# 1. The function result(mark)

# 2. A line for every student

# 3. How many passed, and the average
`,
      solution: `marks = {"Ana": 82, "Ben": 47, "Cleo": 66}

# 1. The function result(mark)
def result(mark):
    if mark >= 50:
        return "pass"
    else:
        return "fail"

# 2. A line for every student
passed = 0
total = 0
for name, mark in marks.items():
    print(f"{name}: {mark} {result(mark)}")
    total += mark
    if result(mark) == "pass":
        passed += 1

# 3. How many passed, and the average
print("Passed:", passed)
print("Average:", total / len(marks))`,
      mustUse: ['def', 'return'],
      hints: [
        'Build it part by part and run it after each part. For part 1, write `def result(mark):` with an `if` and an `else` inside, each with its own `return`. Test it with `print(result(82))` before you go on.',
        'Part 2: set `passed = 0` and `total = 0`, then `for name, mark in marks.items():`. Inside: `print(f"{name}: {mark} {result(mark)}")`, then `total += mark`, then `if result(mark) == "pass":` with `passed += 1`. Part 3: `print("Passed:", passed)` and `print("Average:", total / len(marks))`.'
      ],
      after: 'You wrote a program of about 20 lines with a function, a dictionary, a loop, a counter, a running total and an f-string. These few patterns are what most programs are made of. With them you can read and write real Python.',
      math: {
        ideas: ['average', 'compare', 'total'],
        steps: [
          '“50 or more” includes 50 itself: the sign `>=`. 82 is 50 or more: `"pass"`. 47 is less than 50: `"fail"`. 66 is 50 or more: `"pass"`.',
          'Count the students who passed, Ana and Cleo: 0 + 1 = 1, then 1 + 1 = 2.',
          'Add up the marks with a running total: 0 + 82 = 82, then 82 + 47 = 129, then 129 + 66 = 195.',
          'The average is the sum divided by how many marks there are. There are 3 marks: 195 ÷ 3 = 65.',
          'Dividing with `/` always gives a number with a point in Python, so the average is shown as `65.0`.',
          'In Python the number of marks is `len(marks)`, so you do not type the 3 yourself.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'How many even numbers?',
      task: [
        'The list `numbers` is given. Count how many of the numbers are even. A number is even when dividing it by 2 leaves nothing over, so `number % 2 == 0` is True for it.',
        'The plan is already written as comments. The output should be exactly:',
        '`Even numbers: 4`'
      ],
      starter: `numbers = [4, 7, 10, 3, 8, 15, 6]

# 1. Start a counter at 0

# 2. Count the even numbers with a loop

# 3. Print the counter
`,
      solution: `numbers = [4, 7, 10, 3, 8, 15, 6]

# 1. Start a counter at 0
even = 0

# 2. Count the even numbers with a loop
for number in numbers:
    if number % 2 == 0:
        even += 1

# 3. Print the counter
print("Even numbers:", even)`,
      mustUse: ['if'],
      hints: [
        'This is the counter pattern: a variable that starts at 0, a `for` loop over the list, and an `if` inside the loop that adds 1 only for the even numbers.',
        'Write `even = 0`, then `for number in numbers:` with `if number % 2 == 0:` and `even += 1` inside. After the loop: `print("Even numbers:", even)`.'
      ],
      after: '`even = 0` stands before the loop, so it runs once, at the start. `even += 1` stands under the `if`, so it runs only for the numbers that pass the test `number % 2 == 0`.',
      math: {
        ideas: ['even', 'sharing', 'total'],
        steps: [
          'A number is even when it splits into two equal whole parts with nothing left over. `%` gives what is left over after dividing.',
          'The number 4: 2 fits into 4 exactly 2 times, because 2 × 2 = 4. Nothing is left, so 4 % 2 = 0 and 4 is even.',
          'The number 7: 2 fits into 7 only 3 times, because 3 × 2 = 6 and 4 × 2 = 8 is too much. 7 - 6 = 1 is left, so 7 % 2 = 1 and 7 is odd.',
          '10 is even, because 5 × 2 = 10 and nothing is left. 3 is odd, because 1 × 2 = 2 and 3 - 2 = 1 is left.',
          '8 is even, because 4 × 2 = 8. 15 is odd, because 7 × 2 = 14 and 15 - 14 = 1 is left. 6 is even, because 3 × 2 = 6.',
          'The even numbers are 4, 10, 8 and 6. The counter goes 0 + 1 = 1, then 1 + 1 = 2, then 2 + 1 = 3, then 3 + 1 = 4.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'The longest word',
      task: [
        'The list `words` is given. Find the longest word with a loop: remember the longest word seen so far, and replace it whenever a longer one comes.',
        'After the loop, print the word and its number of letters. The output should be exactly:',
        '`Longest word: mandarin`',
        '`Letters: 8`'
      ],
      starter: `words = ["kiwi", "banana", "fig", "mandarin", "plum"]

# 1. Start with an empty text as the longest word

# 2. Keep every word that is longer than the longest

# 3. Print the longest word and its number of letters
`,
      solution: `words = ["kiwi", "banana", "fig", "mandarin", "plum"]

# 1. Start with an empty text as the longest word
longest = ""

# 2. Keep every word that is longer than the longest
for word in words:
    if len(word) > len(longest):
        longest = word

# 3. Print the longest word and its number of letters
print("Longest word:", longest)
print("Letters:", len(longest))`,
      mustUse: ['if'],
      hints: [
        'Start with `longest = ""`, a text with 0 letters, so the first word is sure to be longer. Inside the loop, compare `len(word)` with `len(longest)`.',
        'The loop is `for word in words:` with `if len(word) > len(longest):` and `longest = word` inside. After the loop: `print("Longest word:", longest)` and `print("Letters:", len(longest))`.'
      ],
      after: '`longest` remembers the best word so far, and `longest = word` replaces it only when the `if` finds a longer one. It is the same idea as the best player in the score board: compare every item with the best so far.',
      math: {
        ideas: ['compare'],
        steps: [
          '`len()` counts the letters of a word. The loop compares that number with the letters of the longest word so far.',
          'At the start the longest word is the empty text, with 0 letters.',
          '`"kiwi"` has 4 letters. 4 is more than 0, so it is the longest so far.',
          '`"banana"` has 6 letters. 6 is more than 4, so it takes the place of `"kiwi"`.',
          '`"fig"` has 3 letters. 3 is not more than 6, so nothing changes.',
          '`"mandarin"` has 8 letters. 8 is more than 6, so it takes the place of `"banana"`.',
          '`"plum"` has 4 letters. 4 is not more than 8, so `"mandarin"` stays the longest, with 8 letters.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'A bill with a tip',
      task: [
        'The list `prices` holds what four friends ate in a restaurant. Add up the prices with a loop. If the food costs more than 25 euros, the tip is 10 percent of it: `food * 10 / 100`. If not, the tip is 0.',
        'Print three lines with f-strings and `:.2f`, so that every amount has two digits after the point. The output should be exactly:',
        '`Food: 30.50`',
        '`Tip: 3.05`',
        '`To pay: 33.55`'
      ],
      starter: `prices = [8.5, 12, 3.2, 6.8]

# 1. Add up the prices with a loop

# 2. The tip: 10 percent if the food costs over 25

# 3. Print the food, the tip and what to pay
`,
      solution: `prices = [8.5, 12, 3.2, 6.8]

# 1. Add up the prices with a loop
food = 0
for price in prices:
    food += price

# 2. The tip: 10 percent if the food costs over 25
if food > 25:
    tip = food * 10 / 100
else:
    tip = 0

# 3. Print the food, the tip and what to pay
print(f"Food: {food:.2f}")
print(f"Tip: {tip:.2f}")
print(f"To pay: {food + tip:.2f}")`,
      mustUse: ['if'],
      hints: [
        'Part 1 is a running total: `food = 0`, then a loop that adds every price. Part 2 is an `if` with an `else`, and both branches give the variable `tip` a value.',
        'Part 2: `if food > 25:` with `tip = food * 10 / 100`, then `else:` with `tip = 0`. Part 3: `print(f"Food: {food:.2f}")`, `print(f"Tip: {tip:.2f}")` and `print(f"To pay: {food + tip:.2f}")`.'
      ],
      after: 'Both branches of the `if` give `tip` a value, so the print lines after it can use `tip` in every case. `:.2f` inside the curly brackets shows each amount with two digits after the point, the way money is written.',
      math: {
        ideas: ['percent', 'total', 'decimals'],
        steps: [
          'Add up the prices with a running total: 0 + 8.5 = 8.5, then 8.5 + 12 = 20.5, then 20.5 + 3.2 = 23.7, then 23.7 + 6.8 = 30.5.',
          'Is the food more than 25 euros? 30.5 is more than 25, so there is a tip.',
          '10 percent of the food: multiply by 10, then divide by 100. 30.5 × 10 = 305, then 305 ÷ 100 = 3.05.',
          'To pay: the food plus the tip. 30.5 + 3.05 = 33.55.',
          '`:.2f` shows 2 digits after the point, so 30.5 is shown as `30.50`. The other two amounts already have 2 digits.',
          'In Python × is `*` and ÷ is `/`, so the tip is `food * 10 / 100`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Celsius to Fahrenheit',
      task: [
        'You travel to a country that measures temperature in Fahrenheit. The list `celsius` holds four temperatures in degrees Celsius. To turn Celsius into Fahrenheit, multiply by 9, divide by 5 and add 32.',
        'Part 1: write a function `to_fahrenheit` with one parameter that returns the result of that calculation. Part 2: go through the list and print one line for every temperature, using your function. Part 3: print the warmest temperature in Fahrenheit, using `max()` and your function again.',
        'The output should be exactly:',
        '`0 C is 32.0 F`',
        '`10 C is 50.0 F`',
        '`25 C is 77.0 F`',
        '`35 C is 95.0 F`',
        '`Warmest: 95.0 F`'
      ],
      starter: `celsius = [0, 10, 25, 35]

# 1. A function that turns Celsius into Fahrenheit

# 2. Print one line for every temperature

# 3. Print the warmest one in Fahrenheit
`,
      solution: `celsius = [0, 10, 25, 35]

# 1. A function that turns Celsius into Fahrenheit
def to_fahrenheit(degrees):
    return degrees * 9 / 5 + 32

# 2. Print one line for every temperature
for degrees in celsius:
    print(degrees, "C is", to_fahrenheit(degrees), "F")

# 3. Print the warmest one in Fahrenheit
print("Warmest:", to_fahrenheit(max(celsius)), "F")`,
      mustUse: ['def', 'return'],
      hints: [
        'The function needs two lines: the `def` line with one parameter, and a `return` line with the calculation `degrees * 9 / 5 + 32`. The loop then calls the function once for each item of the list.',
        'Part 1: `def to_fahrenheit(degrees):` with `return degrees * 9 / 5 + 32` under it. Part 2: `for degrees in celsius:` with `print(degrees, "C is", to_fahrenheit(degrees), "F")` inside. Part 3: `print("Warmest:", to_fahrenheit(max(celsius)), "F")`.'
      ],
      after: 'The calculation is written once, inside the function, and the program uses it five times: four times in the loop and once for the warmest temperature. The results end in `.0` because `/` always gives a decimal number.',
      math: {
        ideas: ['formula', 'order', 'decimals'],
        steps: [
          'The formula is a recipe with three steps, in this order: multiply by 9, divide by 5, add 32.',
          '0 degrees: 0 × 9 = 0, then 0 ÷ 5 = 0, then 0 + 32 = 32.',
          '10 degrees: 10 × 9 = 90, then 90 ÷ 5 = 18, then 18 + 32 = 50.',
          '25 degrees: 25 × 9 = 225, then 225 ÷ 5 = 45, then 45 + 32 = 77.',
          '35 degrees: 35 × 9 = 315, then 315 ÷ 5 = 63, then 63 + 32 = 95.',
          'The warmest: the biggest number in the list is 35, and you already know that 35 degrees Celsius is 95 Fahrenheit.',
          'In Python × is `*` and ÷ is `/`. Dividing gives a number with a point, so the results are shown as `32.0`, `50.0` and so on.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'A stock check',
      task: [
        'A small shop keeps its stock in the dictionary `stock`: the name of each thing and how many are left. Go through all the pairs with a loop.',
        'If the number is 0, print that the item is sold out. If it is less than 5, print that it is low, with the number. In both cases, also add the name to a list named `to_order`. For 5 or more, do nothing.',
        'After the loop, print the list and how many items are in it. The output should be exactly:',
        '`milk is low: 2`',
        '`bread is sold out`',
        '`rice is low: 4`',
        '`Order: [\'milk\', \'bread\', \'rice\']`',
        '`Items to order: 3`'
      ],
      starter: `stock = {"milk": 2, "bread": 0, "eggs": 30, "rice": 4}

# 1. An empty list for the things to order

# 2. Check every item: sold out, low, or fine

# 3. Print the list and how many items are in it
`,
      solution: `stock = {"milk": 2, "bread": 0, "eggs": 30, "rice": 4}

# 1. An empty list for the things to order
to_order = []

# 2. Check every item: sold out, low, or fine
for item, count in stock.items():
    if count == 0:
        print(item, "is sold out")
        to_order.append(item)
    elif count < 5:
        print(item, "is low:", count)
        to_order.append(item)

# 3. Print the list and how many items are in it
print("Order:", to_order)
print("Items to order:", len(to_order))`,
      mustUse: ['if'],
      hints: [
        'Start with `to_order = []`. The loop is `for item, count in stock.items():`. Inside it, check `count == 0` first and `count < 5` in an `elif`, because 0 is also less than 5 and only the first branch that is True runs.',
        'Under `if count == 0:` write `print(item, "is sold out")` and `to_order.append(item)`. Under `elif count < 5:` write `print(item, "is low:", count)` and `to_order.append(item)`. After the loop: `print("Order:", to_order)` and `print("Items to order:", len(to_order))`.'
      ],
      after: 'The order of the checks matters: `count == 0` comes first, because 0 would also pass `count < 5` and Python takes only the first branch that is True. There is no `else`, so the items with 5 or more are skipped without a word.',
      math: {
        ideas: ['compare', 'total'],
        steps: [
          'Each number gets up to two questions, in this order: is it equal to 0? If not, is it less than 5?',
          '`"milk"`: 2 is not 0, but 2 is less than 5, so it is low.',
          '`"bread"`: 0 is equal to 0, so it is sold out. 0 is less than 5 too, but the first yes decides.',
          '`"eggs"`: 30 is not 0 and not less than 5, so nothing happens.',
          '`"rice"`: 4 is not 0, but 4 is less than 5, so it is low.',
          'Three names went into the list: 0 + 1 = 1, then 1 + 1 = 2, then 2 + 1 = 3. `len(to_order)` counts them for you.',
          'In Python “equal to” is `==` and “less than” is `<`. 5 itself is not less than 5, so a count of 5 is fine.'
        ]
      }
    }
  ],
  recap: [
    'To read a program: find the data, find the loop and what it does with one item, then find what is printed at the end.',
    'To write a program: put the plan in comments, fill in one part at a time, and run it after every part.',
    'When Python stops, read the message and go to that line. When the result is wrong, step through the code.',
    'Most programs are made of a few patterns: a running total, a counter with `if`, a lookup in a dictionary, a function that returns a result.'
  ]
};
