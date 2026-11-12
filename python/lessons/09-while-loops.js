export default {
  id: 'while-loops',
  title: 'Repeating until something changes: while',
  goal: 'Repeat lines with while until a condition changes, and stop a loop with break.',
  steps: [
    {
      kind: 'learn',
      title: 'Repeat as long as something is true',
      text: [
        'A `for` loop repeats its lines once for each item. But sometimes you do not know how many rounds you need. You only know when to stop: when the money is gone, when the answer is right, when a counter passes 3.',
        'For that there is `while`. Read `while count <= 3:` as “as long as count is 3 or less, keep going”. It looks like an `if`, but the indented lines under it run again and again, as long as the condition is True.',
        'Python checks the condition again before every round. When the condition is False, Python skips the indented lines and goes on with the first line after the loop.',
        'Each round ends with `count += 1`, so `count` goes 1, 2, 3, 4. At 4 the condition is False and the loop is over.'
      ],
      code: `count = 1
while count <= 3:
    print("Round", count)
    count += 1
print("Done")`,
      tryIt: 'Press “Step through it” and watch `count` in the Memory box. See how Python goes back up to the `while` line after every round. Then change the 3 to 5.'
    },
    {
      kind: 'predict',
      title: 'A countdown',
      text: [
        'A counter can also go down. `number -= 1` is the opposite of `+=`: it makes `number` smaller by 1.',
        'Go through the rounds in your head. Before every round, ask: is `number > 0` still True?'
      ],
      code: `number = 3
while number > 0:
    print(number)
    number -= 1
print("Go!")`,
      options: ['3\n2\n1\n0\nGo!', '3\n2\n1\nGo!', '3\nGo!', '2\n1\n0\nGo!'],
      answer: 1,
      why: 'The loop prints 3, 2 and 1. After that `number` is 0, and `0 > 0` is False, so the loop stops before it can print 0. Then the line after the loop prints `Go!` once.'
    },
    {
      kind: 'write',
      title: 'Your own countdown',
      task: [
        'Write a countdown with `while` that starts at 5. The output should be exactly:',
        '`5`',
        '`4`',
        '`3`',
        '`2`',
        '`1`',
        '`Go!`'
      ],
      starter: `# Start with a variable that holds 5
`,
      solution: `number = 5
while number > 0:
    print(number)
    number -= 1
print("Go!")`,
      mustUse: ['while'],
      hints: [
        'You need three things: a variable that starts at 5, a `while` line with a condition that is True for 5, 4, 3, 2 and 1, and a line inside the loop that makes the variable smaller.',
        'Start with `number = 5` and `while number > 0:`. Inside the loop, print `number` and then write `number -= 1`. The line `print("Go!")` comes after the loop and is not indented.'
      ],
      after: 'Every `while` loop you write has the same three parts: a starting value, a condition, and a line inside the loop that changes the value.'
    },
    {
      kind: 'learn',
      title: 'A loop must be able to stop',
      text: [
        'Here `while` is used for a real question: you have 20 euros and a ride costs 6. How many rides can you take? You do not know the number of rounds before you start. You only know when to stop: when the money is not enough for one more ride.',
        'The line `money -= ticket` is the important one. It makes `money` smaller in every round, so the condition `money >= ticket` becomes False at some point.',
        'If nothing inside the loop changes what the condition looks at, the condition stays True forever and the loop never ends. On this page such a program is stopped with the message: Your program ran for too long. Check that every loop can stop.'
      ],
      code: `money = 20
ticket = 6
rides = 0
while money >= ticket:
    money -= ticket
    rides += 1
print("Rides:", rides)
print("Money left:", money)`,
      tryIt: 'Give yourself 50 euros and run it again. Then step through it and watch `money` go down round by round.'
    },
    {
      kind: 'write',
      fix: true,
      title: 'Fix the loop that never ends',
      task: [
        'This program should print the first five numbers of the 3 times table:',
        '`3`',
        '`6`',
        '`9`',
        '`12`',
        '`15`',
        'Press “Run and check”. The program is stopped because the loop never ends. Find out what is missing and fix it.'
      ],
      starter: `number = 1
while number <= 5:
    print(number * 3)`,
      solution: `number = 1
while number <= 5:
    print(number * 3)
    number += 1`,
      mustUse: ['while'],
      hints: [
        'Look at the condition `number <= 5`. Does anything inside the loop change `number`? If it stays 1, the condition is True forever.',
        'Add one more line inside the loop, indented like the `print` line: `number += 1`.'
      ],
      after: 'A loop that never ends is one of the most common bugs with `while`. When you see it, ask: which line inside the loop changes what the condition checks?'
    },
    {
      kind: 'predict',
      title: 'How many rounds?',
      text: ['Count the rounds one by one. Write down `number` after every round if that helps. The last line prints two things: the number of rounds and the final number.'],
      code: `number = 5
rounds = 0
while number < 100:
    number = number * 2
    rounds += 1
print(rounds, number)`,
      options: ['4 80', '5 100', '5 160', '6 320'],
      answer: 2,
      why: 'The number goes 10, 20, 40, 80, 160. After the fourth round it is 80, which is still less than 100, so one more round runs. After five rounds it is 160, the condition is False and the loop stops.'
    },
    {
      kind: 'learn',
      title: 'Asking again until the answer is right',
      text: [
        'Now you can choose between two loops. Use `for` when you know the rounds before you start: once for each item of a list, or a fixed number of times. Use `while` when you repeat until something happens.',
        'A good example is a question for a person. Nobody knows how many tries the person will need. So the program asks once, and then repeats “as long as the answer is wrong, ask again”.',
        '`!=` means “is not equal to”. The answer is compared with `"42"` in quotes, because `input()` always gives back text.',
        'The line inside the loop that makes the loop able to stop is the second `input()`. It gives `answer` a new value in every round.'
      ],
      code: `answer = input("What is 6 times 7? ")
while answer != "42":
    print("Not yet. Try again.")
    answer = input("What is 6 times 7? ")
print("Correct")`,
      inputs: ['36', '48', '42'],
      ask: true,
      tryIt: 'Run it and give a few wrong answers before the right one. Then run it again and answer 42 at once: the loop does not run even one round.'
    },
    {
      kind: 'write',
      title: 'Password, please',
      task: [
        'Write a program that asks `Password: ` again and again until the person types `sesame`. Count how many times the person had to type.',
        'When the password is right, print two lines. If the person types `apple`, then `sesam`, then `sesame`, the output is:',
        '`Welcome`',
        '`Tries: 3`',
        'If the first try is already right, it prints `Tries: 1`.'
      ],
      starter: `# Ask for the password, then repeat while it is wrong
`,
      solution: `password = input("Password: ")
tries = 1
while password != "sesame":
    password = input("Password: ")
    tries += 1
print("Welcome")
print("Tries:", tries)`,
      cases: [{inputs: ['apple', 'sesam', 'sesame']}, {inputs: ['sesame']}],
      mustUse: ['while'],
      hints: [
        'Ask once before the loop and set `tries = 1`. The loop repeats while the password is not equal to `"sesame"`. Inside the loop, ask again and add 1 to `tries`.',
        'The loop is `while password != "sesame":` with two indented lines: `password = input("Password: ")` and `tries += 1`. After the loop come `print("Welcome")` and `print("Tries:", tries)`.'
      ],
      after: 'Your program did two things in one loop: it asked again, and it counted. Many real programs work like this, for example a login page that asks until the password is right.'
    },
    {
      kind: 'learn',
      title: 'Leaving a loop with break',
      text: [
        'In the last programs you had to write the `input()` line twice: once before the loop and once inside it. There is another way to write such a loop.',
        '`while True:` is a loop whose condition is always True, so it would run forever. The word `break` is the way out: it leaves the loop at once, and Python goes on with the first line after the loop.',
        'So the pattern is: repeat forever, ask inside the loop, and `break` when it is time to stop. Here the loop collects names in a list until the person types `done`.'
      ],
      code: `guests = []
while True:
    name = input("Guest (or done): ")
    if name == "done":
        break
    guests.append(name)
print(len(guests), "guests:", guests)`,
      inputs: ['Ana', 'Ben', 'done'],
      ask: true,
      tryIt: 'Step through it and watch what happens on the `break` line: the line with `append` is skipped and the loop is over. Then run it with more names.'
    },
    {
      kind: 'write',
      title: 'Add numbers until 0',
      task: [
        'Write a program that asks `Number: ` again and again and adds up the whole numbers the person types. When the person types `0`, the program stops asking and prints the total.',
        'If the person types 4, then 10, then 6, then 0, the output is:',
        '`Total: 20`',
        'If the person types 0 right away, the output is `Total: 0`.'
      ],
      starter: `total = 0
# Ask for numbers and add them until the number is 0
`,
      solution: `total = 0
while True:
    number = int(input("Number: "))
    if number == 0:
        break
    total += number
print("Total:", total)`,
      cases: [{inputs: ['4', '10', '6', '0']}, {inputs: ['0']}, {inputs: ['7', '0']}],
      mustUse: ['while'],
      hints: [
        'Use `while True:`. Inside the loop, ask for a number with `int(input("Number: "))`. If the number is 0, leave the loop with `break`. If not, add it to `total`.',
        'Inside the loop: `number = int(input("Number: "))`, then `if number == 0:` with `break` under it, then `total += number`. After the loop: `print("Total:", total)`.'
      ],
      after: 'You combined `while`, `input()`, `if`, `break` and a running total. This is the shape of many programs: keep taking input until the person says stop.'
    }
  ],
  recap: [
    '`while condition:` repeats the indented lines as long as the condition is True. Python checks it before every round.',
    'Something inside the loop must change what the condition checks, or the loop never ends.',
    'Use `for` for “once for each item” or a known number of times. Use `while` for “until something happens”.',
    'To ask again and again, put `input()` inside a `while` loop.',
    '`break` leaves a loop at once. It is often used with `while True:`.'
  ]
};
