export default {
  id: 'while-loops',
  title: 'Repeating until something changes: while',
  goal: 'Repeat lines with while until a condition changes, and stop a loop with break.',
  steps: [
    {
      kind: 'learn',
      title: 'Repeat as long as something is true',
      text: [
        'A `for` loop repeats its lines once for each item. But sometimes you do not know how many turns you need. You only know when to stop: when the money is gone, when the answer is right, when a counter passes 3.',
        'For that there is `while`. Read `while count <= 3:` as “as long as count is 3 or less, keep going”. It looks like an `if`, but the pushed-in lines under it run again and again, as long as the condition is True.',
        'Python checks the condition again before every turn. When the condition is False, Python skips the pushed-in lines and goes on with the first line after the loop.',
        'Each turn ends with `count += 1`, so `count` goes 1, 2, 3, 4. At 4 the condition is False and the loop is over.'
      ],
      code: `count = 1
while count <= 3:
    print("Turn", count)
    count += 1
print("Done")`,
      tryIt: 'Press “Step through it” and watch `count` in the Memory box. See how Python goes back up to the `while` line after every turn. Then change the 3 to 5.'
    },
    {
      kind: 'predict',
      title: 'A countdown',
      text: [
        'A counter can also go down. `number -= 1` is the opposite of `+=`: it makes `number` smaller by 1.',
        'Go through the turns in your head. Before every turn, ask: is `number > 0` still True?'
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
        'Start with `number = 5` and `while number > 0:`. Inside the loop, print `number` and then write `number -= 1`. The line `print("Go!")` comes after the loop and is not pushed in.'
      ],
      after: 'Every `while` loop you write has the same three parts: a starting value, a condition, and a line inside the loop that changes the value.'
    },
    {
      kind: 'learn',
      title: 'A loop must be able to stop',
      text: [
        'Here `while` answers a real question: you have 20 euros and a ride costs 6, so how many rides can you take? You do not know the number of turns before you start. You only know when to stop: when the money is not enough for one more ride.',
        'The line `money -= ticket` is the important one. It makes `money` smaller on every turn, so the condition `money >= ticket` becomes False at some point.',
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
      tryIt: 'Give yourself 50 euros and run it again. Then step through it and watch `money` go down turn by turn.'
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
        'Add one more line inside the loop, pushed in like the `print` line: `number += 1`.'
      ],
      after: 'A loop that never ends is one of the most common bugs with `while`. When you see it, ask: which line inside the loop changes what the condition checks?'
    },
    {
      kind: 'predict',
      title: 'How many turns?',
      text: ['Count the turns one by one. Write down `number` after every turn if that helps. The last line prints two things: the number of turns and the final number.'],
      code: `number = 5
turns = 0
while number < 100:
    number = number * 2
    turns += 1
print(turns, number)`,
      options: ['4 80', '5 100', '5 160', '6 320'],
      answer: 2,
      why: 'The number goes 10, 20, 40, 80, 160. After the fourth turn it is 80, which is still less than 100, so one more turn runs. After five turns it is 160, the condition is False and the loop stops.'
    },
    {
      kind: 'learn',
      title: 'Asking again until the answer is right',
      text: [
        'Now you can choose between two loops. Use `for` when you know the number of turns before you start: once for each item of a list, or a fixed number of times. Use `while` when you repeat until something happens.',
        'A good example is a question for a person. Nobody knows how many tries the person will need. So the program asks once, and then repeats “as long as the answer is wrong, ask again”.',
        '`!=` means “is not equal to”. The answer is compared with `"42"` in quotes, because `input()` always gives back text.',
        'The line inside the loop that makes the loop able to stop is the second `input()`. It gives `answer` a new value on every turn.'
      ],
      code: `answer = input("What is 6 times 7? ")
while answer != "42":
    print("Not yet. Try again.")
    answer = input("What is 6 times 7? ")
print("Correct")`,
      inputs: ['36', '48', '42'],
      ask: true,
      tryIt: 'Run it and give a few wrong answers before the right one. Then run it again and answer 42 at once: the loop does not run even one turn.'
    },
    {
      kind: 'write',
      title: 'Password, please',
      task: [
        'Write a program that asks `Password: ` again and again until the person types `sesame`. Count how many times the person had to type.',
        'Print nothing after a wrong password. When the password is right, print two lines. If the person types `apple`, then `sesam`, then `sesame`, the output is:',
        '`Welcome`',
        '`Tries: 3`',
        'If the first try is already right, it prints `Tries: 1`.'
      ],
      starter: `# Ask, then repeat while the password is wrong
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
        'The loop is `while password != "sesame":` with two pushed-in lines: `password = input("Password: ")` and `tries += 1`. After the loop come `print("Welcome")` and `print("Tries:", tries)`.'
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
# Ask for numbers and add them until 0 comes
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
    },
    {
      kind: 'write',
      practice: true,
      title: 'Levels of a game',
      task: [
        'A game has 4 levels. Write a `while` loop with a counter that prints one line for every level, and one more line after the loop.',
        'The output should be exactly:',
        '`Level 1`',
        '`Level 2`',
        '`Level 3`',
        '`Level 4`',
        '`You win`'
      ],
      starter: `# Count the levels from 1 to 4 with while
`,
      solution: `level = 1
while level <= 4:
    print("Level", level)
    level += 1
print("You win")`,
      mustUse: ['while'],
      hints: [
        'This is the counter pattern: a variable that starts at 1, a `while` line that is True for 1, 2, 3 and 4, and a line inside the loop that adds 1.',
        'Start with `level = 1` and `while level <= 4:`. Inside the loop write `print("Level", level)` and `level += 1`. The line `print("You win")` comes after the loop and is not pushed in.'
      ],
      after: '`level += 1` is pushed in, so it runs on every turn and the condition `level <= 4` can become False. `print("You win")` stands at the left edge, so it runs once, when the loop is over.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'A bus every 15 minutes',
      task: [
        'A bus leaves at minute 0 of the hour and then every 15 minutes. Print the minutes at which a bus leaves during one hour. Use a `while` loop whose counter grows by 15 on every turn.',
        'The output should be exactly:',
        '`Bus at minute 0`',
        '`Bus at minute 15`',
        '`Bus at minute 30`',
        '`Bus at minute 45`'
      ],
      starter: `# Start at minute 0 and add 15 on every turn
`,
      solution: `minute = 0
while minute < 60:
    print("Bus at minute", minute)
    minute += 15`,
      mustUse: ['while'],
      hints: [
        'A counter does not have to grow by 1. Start it at 0, add 15 inside the loop, and choose a condition that is True for 45 but False for 60.',
        'Write `minute = 0` and `while minute < 60:`. Inside the loop: `print("Bus at minute", minute)` and then `minute += 15`.'
      ],
      after: 'The condition is `minute < 60` and not `minute <= 60`, because minute 60 already belongs to the next hour. `minute += 15` sets the size of each step, and the condition says where the steps end.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'How many weeks does the plant need?',
      task: [
        'A plant is 5 cm tall and grows 3 cm every week. How many weeks does it take until the plant is 30 cm tall or more?',
        'Let a `while` loop find out: on every turn the plant grows by 3 and one more week is counted. After the loop, print the number of weeks and the height.',
        'The output should be exactly:',
        '`Weeks: 9`',
        '`Height: 32`'
      ],
      starter: `# Let the plant grow until it is 30 cm or more
`,
      solution: `height = 5
weeks = 0
while height < 30:
    height += 3
    weeks += 1
print("Weeks:", weeks)
print("Height:", height)`,
      mustUse: ['while'],
      hints: [
        'You need two variables: `height` starts at 5 and `weeks` starts at 0. The loop repeats as long as the plant is still under 30 cm. Inside the loop both variables change.',
        'Write `while height < 30:` with two pushed-in lines: `height += 3` and `weeks += 1`. After the loop: `print("Weeks:", weeks)` and `print("Height:", height)`.'
      ],
      after: 'Nobody told you the number of turns, only when to stop, so `while` was the right loop. `height += 3` is the line that lets the loop stop: it changes the value that the condition `height < 30` checks.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'How many pizzas?',
      task: [
        'Ask `How many pizzas? ` and turn the answer into a whole number. As long as the number is less than 1, print `Please type 1 or more.` and ask again.',
        'One pizza costs 9 euros. When the number is 1 or more, print the price of all the pizzas. If the person types 0, then -2, then 3, the output is:',
        '`Please type 1 or more.`',
        '`Please type 1 or more.`',
        '`Price: 27`',
        'If the first answer is already 1 or more, only the price line is printed.'
      ],
      starter: `# Ask again while the number is less than 1
`,
      solution: `pizzas = int(input("How many pizzas? "))
while pizzas < 1:
    print("Please type 1 or more.")
    pizzas = int(input("How many pizzas? "))
print("Price:", pizzas * 9)`,
      cases: [{inputs: ['0', '-2', '3']}, {inputs: ['5']}],
      mustUse: ['while'],
      hints: [
        'Ask once before the loop. The loop repeats while the answer is not good, so its condition is `pizzas < 1`. Inside the loop, print the message and ask again.',
        'Before the loop: `pizzas = int(input("How many pizzas? "))`. Then `while pizzas < 1:` with `print("Please type 1 or more.")` and the same `input` line again under it. After the loop: `print("Price:", pizzas * 9)`.'
      ],
      after: 'The `input()` line is written twice for a reason: the first one gives `pizzas` its first value, and the one inside the loop gives it a new value on every turn, so the condition `pizzas < 1` can become False. The price line stands after the loop, so it only runs with a number that makes sense.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Pack the suitcase',
      task: [
        'A suitcase has space for 20 kg. Ask `Item weight: ` again and again, as long as there is space left. Each answer is a whole number of kilograms. Take it away from the space that is left.',
        'If an item is heavier than the space that is left, print `Too heavy` and stop asking, without packing that item. At the end, print the space that is left. If the person types 8, then 7, then 9, the output is:',
        '`Too heavy`',
        '`Space left: 5 kg`',
        'If the person types 12, then 8, the suitcase is full and the output is `Space left: 0 kg`.'
      ],
      starter: `# The suitcase has space for 20 kg
`,
      solution: `space = 20
while space > 0:
    item = int(input("Item weight: "))
    if item > space:
        print("Too heavy")
        break
    space -= item
print("Space left:", space, "kg")`,
      cases: [{inputs: ['8', '7', '9']}, {inputs: ['12', '8']}, {inputs: ['25']}],
      mustUse: ['while'],
      hints: [
        'Start with `space = 20`. The loop runs while `space > 0`. Inside the loop, ask for the weight with `int(input("Item weight: "))`. If the item is heavier than `space`, print the message and leave the loop with `break`. If not, make `space` smaller.',
        'Inside `while space > 0:` write `item = int(input("Item weight: "))`, then `if item > space:` with `print("Too heavy")` and `break` under it, then `space -= item`. After the loop: `print("Space left:", space, "kg")`.'
      ],
      after: 'This loop has two ways to end: the condition `space > 0` ends it when the suitcase is full, and `break` ends it at once when an item does not fit. `space -= item` stands after the `if`, so it only runs for items that fit.'
    }
  ],
  recap: [
    '`while condition:` repeats the pushed-in lines as long as the condition is True. Python checks it before every turn.',
    'Something inside the loop must change what the condition checks, or the loop never ends.',
    'Use `for` for “once for each item” or a known number of times. Use `while` for “until something happens”.',
    'To ask again and again, put `input()` inside a `while` loop.',
    '`break` leaves a loop at once. It is often used with `while True:`.'
  ]
};
