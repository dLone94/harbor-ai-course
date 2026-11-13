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
      tryIt: 'Press “Step through it” and watch `count` in the Memory box. See how Python goes back up to the `while` line after every turn. Then change the 3 to 5.',
      math: {
        ideas: ['compare', 'total'],
        steps: [
          '`count` starts at 1. Before every turn Python asks: is `count <= 3` True? That means “3 or less”, and 3 itself counts.',
          'Turn 1: 1 is 3 or less, so the loop runs. Then `count += 1` adds 1: 1 + 1 = 2.',
          'Turn 2: 2 is 3 or less, so the loop runs. Then 2 + 1 = 3.',
          'Turn 3: 3 is 3 or less, because `<=` includes 3 itself. The loop runs. Then 3 + 1 = 4.',
          'Now `count` is 4. 4 is more than 3, so `count <= 3` is False and the loop stops. It ran 3 turns.'
        ]
      }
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
      why: 'The loop prints 3, 2 and 1. After that `number` is 0, and `0 > 0` is False, so the loop stops before it can print 0. Then the line after the loop prints `Go!` once.',
      math: {
        ideas: ['compare', 'difference'],
        steps: [
          '`number` starts at 3. Before every turn Python asks: is `number > 0` True? That means “more than 0”, and 0 itself does not count.',
          'Turn 1: 3 is more than 0. The loop prints 3, then `number -= 1` takes 1 away: 3 - 1 = 2.',
          'Turn 2: 2 is more than 0. The loop prints 2, then 2 - 1 = 1.',
          'Turn 3: 1 is more than 0. The loop prints 1, then 1 - 1 = 0.',
          'Now `number` is 0. 0 is not more than 0, so `number > 0` is False. The loop stops, and 0 is never printed.'
        ]
      }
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
      after: 'Every `while` loop you write has the same three parts: a starting value, a condition, and a line inside the loop that changes the value.',
      math: {
        ideas: ['compare', 'difference'],
        steps: [
          'The counter starts at 5 and gets smaller by 1 on every turn: 5 - 1 = 4, then 4 - 1 = 3, and so on.',
          'The last number to print is 1. After that turn the counter becomes 1 - 1 = 0.',
          'So the loop must run for 5, 4, 3, 2 and 1, but not for 0.',
          '“More than 0” fits: it is True for 1 and False for 0, because 0 is not more than 0.',
          'In Python “more than” is the sign `>`, and taking 1 away from a variable is written with `-= 1`.'
        ]
      }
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
      tryIt: 'Give yourself 50 euros and run it again. Then step through it and watch `money` go down turn by turn.',
      math: {
        ideas: ['difference', 'compare', 'sharing'],
        steps: [
          'Before every turn Python asks: is the money enough for one more ticket? `money >= ticket` means “6 or more”.',
          'Turn 1: 20 is 6 or more. Pay for one ride: 20 - 6 = 14. Count the ride: 0 + 1 = 1.',
          'Turn 2: 14 is 6 or more. Pay: 14 - 6 = 8. Rides: 1 + 1 = 2.',
          'Turn 3: 8 is 6 or more. Pay: 8 - 6 = 2. Rides: 2 + 1 = 3.',
          'Now 2 euros are left. 2 is less than 6, so `money >= ticket` is False and the loop stops.',
          'The result: 3 rides, and 2 euros are left. Check: 3 × 6 = 18 for the rides, and 18 + 2 = 20.'
        ]
      }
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
      after: 'A loop that never ends is one of the most common bugs with `while`. When you see it, ask: which line inside the loop changes what the condition checks?',
      math: {
        ideas: ['multiply', 'compare', 'total'],
        steps: [
          'The 3 times table: `number * 3` multiplies the counter by 3. `*` is the Python sign for ×.',
          'With the counter at 1: 1 × 3 = 3. At 2: 2 × 3 = 6. At 3: 3 × 3 = 9.',
          'At 4: 4 × 3 = 12. At 5: 5 × 3 = 15. That is the last line you want.',
          'So the counter has to go 1, 2, 3, 4, 5. It must grow by 1 on every turn: 1 + 1 = 2, then 2 + 1 = 3, and so on.',
          'After the fifth turn the counter is 5 + 1 = 6. 6 is not “5 or less”, so `number <= 5` is False and the loop stops.',
          'In the broken program the counter stays 1. 1 is always 5 or less, so the loop prints 3 again and again.'
        ]
      }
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
      why: 'The number goes 10, 20, 40, 80, 160. After the fourth turn it is 80, which is still less than 100, so one more turn runs. After five turns it is 160, the condition is False and the loop stops.',
      math: {
        ideas: ['multiply', 'compare', 'total'],
        steps: [
          '`number` starts at 5. Every turn doubles it: `number * 2` is the number times 2. The loop runs as long as the number is less than 100.',
          'Turn 1: 5 is less than 100, so the loop runs. 5 × 2 = 10.',
          'Turn 2: 10 × 2 = 20. Turn 3: 20 × 2 = 40.',
          'Turn 4: 40 × 2 = 80. 80 is still less than 100, so one more turn runs.',
          'Turn 5: 80 × 2 = 160. 160 is not less than 100, so the loop stops.',
          '`turns` grew by 1 on every turn, so it is 5. The last line prints `5 160`.'
        ]
      }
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
      tryIt: 'Run it and give a few wrong answers before the right one. Then run it again and answer 42 at once: the loop does not run even one turn.',
      math: {
        ideas: ['multiply'],
        steps: [
          'The question is 6 times 7. That means: take 7 six times.',
          'Add 7 six times: 7 + 7 + 7 + 7 + 7 + 7 = 42. So 6 × 7 = 42.',
          'With the answers 36, 48 and 42: 36 is not 42, so the loop asks again. 48 is not 42, so it asks again.',
          '42 is the right answer, so the loop stops. It ran 2 turns, one for each wrong answer.'
        ]
      }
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
      after: 'Your program did two things in one loop: it asked again, and it counted. Many real programs work like this, for example a login page that asks until the password is right.',
      math: {
        ideas: ['total'],
        steps: [
          'With the answers `apple`, `sesam` and `sesame`: count every time the person types.',
          'The first answer is typed before the loop, so the counter starts at 1, not at 0.',
          '`apple` is wrong, so the person types again: 1 + 1 = 2.',
          '`sesam` is wrong, so the person types again: 2 + 1 = 3.',
          '`sesame` is right, so the loop stops. The counter is 3.',
          'In Python, adding 1 to a counter is written with `+= 1`.'
        ]
      }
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
      tryIt: 'Step through it and watch what happens on the `break` line: the line with `append` is skipped and the loop is over. Then run it with more names.',
      math: {
        ideas: ['total'],
        steps: [
          'With the answers `Ana`, `Ben` and `done`: the list starts empty, with 0 names.',
          '`Ana` is added: 0 + 1 = 1 name. `Ben` is added: 1 + 1 = 2 names.',
          '`done` is not added, because `break` leaves the loop before the line with `append`.',
          '`len(guests)` counts the names in the list: 2.'
        ]
      }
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
      after: 'You combined `while`, `input()`, `if`, `break` and a running total. This is the shape of many programs: keep taking input until the person says stop.',
      math: {
        ideas: ['total'],
        steps: [
          'With the answers 4, 10, 6 and 0: keep a running total that starts at 0.',
          'The person types 4: 0 + 4 = 4.',
          'The person types 10: 4 + 10 = 14.',
          'The person types 6: 14 + 6 = 20.',
          'The person types 0. That is the signal to stop, so nothing is added and the total stays 20.',
          'In Python, adding a number to a running total is written with `+=`.'
        ]
      }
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
      after: '`level += 1` is pushed in, so it runs on every turn and the condition `level <= 4` can become False. `print("You win")` stands at the left edge, so it runs once, when the loop is over.',
      math: {
        ideas: ['total', 'compare'],
        steps: [
          'The counter starts at 1 and grows by 1 on every turn: 1 + 1 = 2, then 2 + 1 = 3, then 3 + 1 = 4.',
          'The last level is 4. After that turn the counter becomes 4 + 1 = 5.',
          'So the loop must run for 1, 2, 3 and 4, but not for 5.',
          '“4 or less” fits: it is True for 4, because 4 itself counts, and False for 5.',
          'In Python “or less” is the sign `<=`, and adding 1 to a variable is written with `+= 1`.'
        ]
      }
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
      after: 'The condition is `minute < 60` and not `minute <= 60`, because minute 60 already belongs to the next hour. `minute += 15` sets the size of each step, and the condition says where the steps end.',
      math: {
        ideas: ['total', 'compare', 'units'],
        steps: [
          'The counter starts at 0 and grows by 15 on every turn.',
          'Turn 1 prints 0, then 0 + 15 = 15. Turn 2 prints 15, then 15 + 15 = 30.',
          'Turn 3 prints 30, then 30 + 15 = 45. Turn 4 prints 45, then 45 + 15 = 60.',
          'One hour has 60 minutes, so minute 60 already belongs to the next hour. The loop must stop there.',
          'So the loop runs for 45 but not for 60. “Less than 60” fits: it is True for 45 and False for 60.',
          'In Python “less than” is the sign `<`, and growing by 15 is written with `+= 15`.'
        ]
      }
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
      after: 'Nobody told you the number of turns, only when to stop, so `while` was the right loop. `height += 3` is the line that lets the loop stop: it changes the value that the condition `height < 30` checks.',
      math: {
        ideas: ['total', 'compare'],
        steps: [
          'The plant starts at 5 cm. Every turn of the loop is one week: it adds 3 cm and counts 1 more week.',
          'Week 1: 5 + 3 = 8. Week 2: 8 + 3 = 11. Week 3: 11 + 3 = 14.',
          'It goes on like this: 17, 20, 23, 26. In week 8 the plant reaches 26 + 3 = 29 cm.',
          '29 is still less than 30, so one more week is needed. Week 9: 29 + 3 = 32.',
          '32 is “30 or more”, so the loop stops: 9 weeks, 32 cm. The plant is never exactly 30 cm, because steps of 3 jump over it.',
          'The loop keeps going as long as the plant is under 30 cm. In Python “less than” is the sign `<`.'
        ]
      }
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
      after: 'The `input()` line is written twice for a reason: the first one gives `pizzas` its first value, and the one inside the loop gives it a new value on every turn, so the condition `pizzas < 1` can become False. The price line stands after the loop, so it only runs with a number that makes sense.',
      math: {
        ideas: ['compare', 'multiply'],
        steps: [
          'With the answers 0, -2 and 3: before every turn Python asks whether the number is less than 1.',
          'The answer 0 is less than 1, so the message is printed and the program asks again.',
          'The answer -2 is a number below zero. It is even smaller than 0, so it is less than 1 too. The program asks again.',
          'The answer 3 is not less than 1, so the loop stops.',
          'Now the price: 3 pizzas that cost 9 euros each. 3 × 9 = 27.',
          'In Python “less than” is the sign `<`, and × is written `*`.'
        ]
      }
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
      after: 'This loop has two ways to end: the condition `space > 0` ends it when the suitcase is full, and `break` ends it at once when an item does not fit. `space -= item` stands after the `if`, so it only runs for items that fit.',
      math: {
        ideas: ['difference', 'compare'],
        steps: [
          'With the answers 8, 7 and 9: the suitcase starts with space for 20 kg.',
          'Item 1 weighs 8 kg. 8 is not more than 20, so it fits. Take it away: 20 - 8 = 12 kg are left.',
          'Item 2 weighs 7 kg. 7 is not more than 12, so it fits: 12 - 7 = 5 kg are left.',
          'Item 3 weighs 9 kg. 9 is more than 5, so it does not fit. The loop ends here and nothing is taken away.',
          'So the space that is left stays 5 kg.',
          'With the answers 12 and 8 it goes: 20 - 12 = 8, then 8 - 8 = 0. 0 is not more than 0, so the loop stops by itself.',
          'In Python “more than” is the sign `>`, and taking an amount away from a variable is written with `-=`.'
        ]
      }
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
