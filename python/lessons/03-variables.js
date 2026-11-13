export default {
  id: 'variables',
  title: 'Variables: giving values a name',
  goal: 'Save numbers under names, use them in sums and change them later.',
  steps: [
    {
      kind: 'learn',
      title: 'A name for a value',
      text: [
        'A variable is a name for a value. Picture a box with a label on it: the label is the name, and the value is what you keep inside.',
        'The line `age = 9` makes a variable. Read it as: save 9 under the name `age`. The name is always on the left and the value is on the right.',
        'In Python the sign `=` does not mean “is equal to” like in math. It means “save this under that name”. From that line on, you can write `age` and Python will use 9.',
        'Look at the quotes in the last two lines. `print(age)` shows what is in the box. `print("age")` shows the word itself, because quotes mean text.'
      ],
      code: `age = 9
print(age)
print("age")`,
      tryIt: 'Press “Step through it” and watch the Memory box: it shows the name and its value. Then change 9 to your own age and run it again.'
    },
    {
      kind: 'learn',
      title: 'Use the name instead of the number',
      text: [
        'Wherever you can write a number, you can write the name of a variable. Python looks in the box and uses the value it finds there.',
        'So `price * amount` means: take the value of `price`, take the value of `amount`, and multiply them. Here that is 3 times 4.',
        'Why not write `3 * 4`? Because names say what the numbers mean. And when the price changes, you change one line at the top and every sum below it is right again.'
      ],
      code: `price = 3
amount = 4
print("One costs", price)
print("Total:", price * amount)`,
      tryIt: 'Change the price to 5 on line 1 and run it again. Both output lines change, and you only touched one number.'
    },
    {
      kind: 'write',
      title: 'Count your savings',
      task: [
        'You save 5 euros every week for 8 weeks. The first variable is already there.',
        'Make a second variable called `weeks` with the value 8. Then show how much you saved, exactly like this:',
        '`Saved: 40`',
        'Do not type 40 yourself. Let Python multiply the two variables.'
      ],
      starter: `# You save 5 euros every week for 8 weeks
per_week = 5
`,
      solution: `per_week = 5
weeks = 8
print("Saved:", per_week * weeks)`,
      mustUse: ['weeks', '*'],
      hints: [
        'A variable is made with a name, then `=`, then the value: `weeks = 8`. Put it on its own line under `per_week = 5`.',
        'The last line gives `print()` two things with a comma between them: `print("Saved:", per_week * weeks)`.'
      ],
      after: 'You made a variable and used two variables in a sum. The names `per_week` and `weeks` tell a reader what the numbers 5 and 8 mean.'
    },
    {
      kind: 'learn',
      title: 'A variable can change',
      text: [
        'A variable keeps only one value: the latest one. When you save a new value under the same name, the old value is gone.',
        'Line 5 looks impossible in math: `score = score + 1`. But `=` means save. Python first works out the right side with the old value, 5 plus 1, and then saves the result, 6, under the name `score`.',
        'Adding to a variable happens so often that there is a short form. `score += 1` means the same as `score = score + 1`.'
      ],
      code: `score = 0
print(score)
score = 5
print(score)
score = score + 1
print(score)
score += 1
print(score)`,
      tryIt: 'Step through it and watch the value of `score` change in the Memory box. Then change the last `+= 1` to `+= 10`.'
    },
    {
      kind: 'predict',
      title: 'Follow the score',
      text: ['Go through the lines one at a time and keep the latest value of `score` in your head.'],
      code: `score = 10
score = score + 5
score += 1
print(score)`,
      options: ['10', '15', '16', '10\n15\n16'],
      answer: 2,
      why: 'Line 2 takes the old value 10, adds 5 and saves 15. Line 3 adds 1 more, which makes 16. Only the last line prints, so only the latest value is shown.'
    },
    {
      kind: 'predict',
      title: 'A copy, then a change',
      text: ['Line 2 copies a value from one variable to another. Then the first variable changes. What happens to the second one?'],
      code: `a = 5
b = a
a = 8
print(a)
print(b)`,
      options: ['8\n8', '8\n5', '5\n5', '5\n8'],
      answer: 1,
      why: '`b = a` looks at the value `a` has at that moment, which is 5, and saves that 5 under `b`. The two boxes are not tied together. Changing `a` later does not change `b`.'
    },
    {
      kind: 'learn',
      title: 'First give a value, then use the name',
      text: [
        'Python reads your program from top to bottom. When it reaches a name, it must already know that name. So the line that gives a name its value has to come first, higher up in the program.',
        'If you use a name too early, Python stops and says: I don’t know the name. The same happens when you spell a name differently in two places.',
        'Capital letters count. For Python, `apples` and `Apples` are two different names. Often Python can guess what you meant, and then it asks: Did you mean “apples”?'
      ],
      code: `apples = 6
pears = 5
fruit = apples + pears
print("Fruit in the bowl:", fruit)`,
      tryIt: 'Move the last line to the very top and run it. Read the message, then move the line back.'
    },
    {
      kind: 'write',
      fix: true,
      title: 'Fix the two names',
      task: [
        'This program adds up the points of two teams. It should show these two lines:',
        '`Points together: 15`',
        '`With bonus: 20`',
        'It has two bugs, and both are about names. Press “Run and check” and read the message. Fix one bug, run again, then fix the other.'
      ],
      starter: `red_team = 7
blue_team = 8
points = Red_team + blue_team
print("Points together:", points)
print("With bonus:", total)
total = points + 5`,
      solution: `red_team = 7
blue_team = 8
points = red_team + blue_team
print("Points together:", points)
total = points + 5
print("With bonus:", total)`,
      hints: [
        'Line 3: compare the names letter by letter with lines 1 and 2. Capital letters count, so `Red_team` is not the same name as `red_team`.',
        'Line 5 uses `total`, but `total` gets its value one line later. Swap the last two lines so that `total = points + 5` comes first.'
      ],
      after: 'Two messages, two different causes. A name spelled differently is fixed by making both places match. A name used too early is fixed by moving the line that gives it a value higher up.'
    },
    {
      kind: 'learn',
      title: 'Rules for names',
      text: [
        'You choose the names of your variables, but there are a few rules. A name may contain letters, digits and the underscore `_`. It may not contain spaces, and it may not start with a digit.',
        'So `total_price` and `player2` are fine. `total price` and `2player` are not. The underscore is how you join two words into one name.',
        'Choose names that say what is inside. `total_price` tells you more than `t` or `x`. Python does not care, but you will, when you read your program a week later.'
      ],
      code: `total_price = 12
player2 = 7
score = 3
Score = 50
print(total_price, player2)
print(score, Score)`,
      tryIt: 'Change the name on line 1 to `total price`, with a space, and run it. Python stops, because a name can’t have a space in it. Then change it back.'
    },
    {
      kind: 'write',
      title: 'A trip to the cinema',
      task: [
        'A cinema ticket costs 9 euros and a box of popcorn costs 4 euros. Three friends each buy one ticket and one popcorn.',
        'Write a program with a variable for each of the three numbers: `ticket`, `popcorn` and `friends`. Use the variables to show these two lines:',
        '`Each pays: 13`',
        '`Together: 39`'
      ],
      starter: `# Ticket 9 euros, popcorn 4 euros, 3 friends
`,
      solution: `ticket = 9
popcorn = 4
friends = 3
each = ticket + popcorn
print("Each pays:", each)
print("Together:", each * friends)`,
      mustUse: ['ticket', 'popcorn', 'friends'],
      hints: [
        'Start with three lines that save the numbers: `ticket = 9`, `popcorn = 4`, `friends = 3`. What one friend pays is `ticket + popcorn`.',
        'Save that sum in a fourth variable: `each = ticket + popcorn`. Then print `"Each pays:"` with `each`, and `"Together:"` with `each * friends`.'
      ],
      after: 'This is how most programs begin: save the facts under clear names at the top, then calculate with the names. If the ticket price changes, you change one line.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'A variable for the pages',
      task: [
        'A book has 120 pages. Make a variable called `pages` with the value 120. Then show it with a text in front:',
        '`Pages: 120`',
        'Use the variable in `print()`. Do not type 120 a second time.'
      ],
      starter: `# Save 120 under the name pages, then show it
`,
      solution: `pages = 120
print("Pages:", pages)`,
      mustUse: ['pages'],
      hints: [
        'A variable is made with the name, then `=`, then the value: `pages = 120`. That line must come before the `print()` line.',
        'The second line is `print("Pages:", pages)`. The name has no quotes, so Python shows the value in the box.'
      ],
      after: '`pages = 120` saves the number under the name, and the name always stands on the left of `=`. In the second line `"Pages:"` is in quotes, so it is text, and `pages` has no quotes, so Python looks up its value.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Pizza slices',
      task: [
        'A pizza has 8 slices and you eat 3 of them. Make two variables: `slices` with the value 8 and `eaten` with the value 3. Then show how many slices are left:',
        '`Left: 5`',
        'Do not type 5 yourself. Let Python work it out from the two variables with a minus sign.'
      ],
      starter: `# A pizza has 8 slices and you eat 3
`,
      solution: `slices = 8
eaten = 3
print("Left:", slices - eaten)`,
      mustUse: ['slices', 'eaten', '-'],
      hints: [
        'Start with two lines: `slices = 8` and `eaten = 3`. What is left is the first value minus the second.',
        'The last line is `print("Left:", slices - eaten)`.'
      ],
      after: 'In `slices - eaten` Python replaces each name with its value, so it calculates 8 minus 3. The names make the line readable: anyone can see what is taken away from what.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Count your steps',
      task: [
        'A step counter shows 2000 steps in the morning. During the day you walk 3500 more.',
        'Make a variable `steps` with the value 2000 and show it. Then add 3500 to the same variable with `+=` and show it again:',
        '`Morning: 2000`',
        '`Evening: 5500`'
      ],
      starter: `# 2000 steps in the morning, 3500 more during the day
`,
      solution: `steps = 2000
print("Morning:", steps)
steps += 3500
print("Evening:", steps)`,
      mustUse: ['steps', '+='],
      hints: [
        'You need four lines: make `steps`, show it, change it, show it again. The line that changes it is `steps += 3500`.',
        'Write `steps = 2000`, then `print("Morning:", steps)`, then `steps += 3500`, then `print("Evening:", steps)`.'
      ],
      after: '`steps += 3500` takes the old value, adds 3500 and saves the result under the same name. Both `print()` lines use the name `steps`, but they show different numbers, because each one shows the value at the moment it runs.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'The ticket price goes up',
      task: [
        'A bus ticket costs 2 euros and you buy 3 tickets. Later the price goes up to 3 euros.',
        'Make the variables `price` and `tickets`. Show what the tickets cost, then give `price` its new value and show the cost again:',
        '`Before: 6`',
        '`After: 9`',
        'Let Python multiply both times.'
      ],
      starter: `# 3 bus tickets: first 2 euros each, later 3 euros each
`,
      solution: `price = 2
tickets = 3
print("Before:", price * tickets)
price = 3
print("After:", price * tickets)`,
      mustUse: ['price', 'tickets', '*'],
      hints: [
        'The cost is `price * tickets`. To change the price, save a new value under the same name: `price = 3`.',
        'After `price = 2` and `tickets = 3`, write `print("Before:", price * tickets)`, then `price = 3`, then `print("After:", price * tickets)`.'
      ],
      after: 'Both `print()` lines hold the same sum, `price * tickets`, but `price = 3` stands between them. Python works out a sum with the values the names have at that moment, so the second answer is different.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Homework time',
      task: [
        'Your homework is 45 minutes of math and 40 minutes of reading. Make the variables `math` and `reading`, and a third variable `total` that is the sum of the two.',
        'Then show the total, and how many whole hours and left over minutes that is:',
        '`Minutes: 85`',
        '`Hours: 1`',
        '`Left over: 25`',
        'Use `//` for the whole hours and `%` for the minutes that are left over.'
      ],
      starter: `# Math 45 minutes, reading 40. One hour is 60 minutes
`,
      solution: `math = 45
reading = 40
total = math + reading
print("Minutes:", total)
print("Hours:", total // 60)
print("Left over:", total % 60)`,
      mustUse: ['total', '//', '%'],
      hints: [
        'Save the sum once: `total = math + reading`. Then use `total` in all three `print()` lines. The whole hours are `total // 60`.',
        'The three lines are `print("Minutes:", total)`, `print("Hours:", total // 60)` and `print("Left over:", total % 60)`.'
      ],
      after: '`total = math + reading` does the sum once and saves the answer, so the three lines below it can all use the name `total`. If one of the times changes, you change one number at the top and all three lines follow.'
    }
  ],
  recap: [
    '`age = 9` saves the value 9 under the name `age`. The sign `=` means “save”, not “is equal to”.',
    'Use the name wherever you would use the value: `print(age)`, `price * amount`.',
    'A variable keeps only its latest value. `score += 1` is short for `score = score + 1`.',
    'Give a name a value before you use it, and spell it the same every time. Capital letters count.',
    'Names use letters, digits and `_`, with no spaces and no digit at the start. Clear names like `total_price` help you read your code.'
  ]
};
