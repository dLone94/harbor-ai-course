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
      tryIt: 'Step through it once. Then add one more `"milk"` to the cart and work out the new total in your head before you run it.'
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
      why: 'For each mark Python takes the first branch that is True and skips the others, so 80 and 91 count as high and not again as passed. The marks 72, 58 and 50 are passed, because `>=` includes 50 itself, and 45 and 30 are failed.'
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
      tryIt: 'Add a part 4 that prints the average number of steps per day: the total divided by `len(steps)`.'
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
        'Round the average to 1 digit after the point. Count the days with a loop.'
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
      after: 'This report combined a list with `max()`, `min()`, `sum()` and `len()` from the lists lesson, `round()` from the numbers lesson, and a loop with an `if` and a counter from the loops lesson.'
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
      why: 'Each turn prints the mark and then what `grade` returns for it. 62 is less than 70, so it falls to the next branch and gets a C, while 70 gets a B because `>=` includes 70 itself. This program combined a function with `return`, a list and a loop.'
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
      after: 'The two kinds of bugs need different tools: when Python stops, read the message and go to that line, and when the result is wrong, read the code or step through it. This program combined a dictionary, a loop over its pairs, a running total and an `if` that remembers the best value so far.'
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
      after: 'This game combined `input()` with `int()`, a `while` loop with `break`, a counter, and `if`, `elif` and `else`. It is a complete small game in 13 lines.'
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
      mustUse: ['for'],
      hints: [
        'Part 1 is the counting pattern from the dictionaries lesson. Go through `words`. For each word, take the count so far with `counts.get(word, 0)`, add 1 and save it back under the same key.',
        'Part 1: `for word in words:` with `counts[word] = counts.get(word, 0) + 1` inside. Part 2: `for word, count in counts.items():` with `print(word, count)` inside. Part 3: `print("Different words:", len(counts))`.'
      ],
      after: 'Two loops, one after the other: the first builds the dictionary and the second reads it. You combined a list, the counting pattern with `.get()`, a loop over `.items()` and `len()`.'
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
      mustUse: ['def', 'return', 'for'],
      hints: [
        'Build it part by part and run it after each part. For part 1, write `def result(mark):` with an `if` and an `else` inside, each with its own `return`. Test it with `print(result(82))` before you go on.',
        'Part 2: set `passed = 0` and `total = 0`, then `for name, mark in marks.items():`. Inside: `print(f"{name}: {mark} {result(mark)}")`, then `total += mark`, then `if result(mark) == "pass":` with `passed += 1`. Part 3: `print("Passed:", passed)` and `print("Average:", total / len(marks))`.'
      ],
      after: 'You wrote a program of about 20 lines with a function, a dictionary, a loop, a counter, a running total and an f-string. These few patterns are what most programs are made of. With them you can read and write real Python.'
    }
  ],
  recap: [
    'To read a program: find the data, find the loop and what it does with one item, then find what is printed at the end.',
    'To write a program: put the plan in comments, fill in one part at a time, and run it after every part.',
    'When Python stops, read the message and go to that line. When the result is wrong, step through the code.',
    'Most programs are made of a few patterns: a running total, a counter with `if`, a lookup in a dictionary, a function that returns a result.'
  ]
};
