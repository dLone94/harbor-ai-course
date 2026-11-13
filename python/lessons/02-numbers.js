export default {
  id: 'numbers',
  title: 'Numbers and math',
  goal: 'Use Python as a calculator: add, multiply, divide and round.',
  steps: [
    {
      kind: 'learn',
      title: 'Python as a calculator',
      text: [
        'Python can calculate. Plus and minus look the way you expect. Times is written `*` and divided by is written `/`.',
        'Look at the last line of the output: `8 / 2` shows `4.0`, not `4`. Division always gives a number with a decimal point, because many divisions do not come out even. For example, `7 / 2` is `3.5`.'
      ],
      code: `print(8 + 2)
print(8 - 2)
print(8 * 2)
print(8 / 2)`,
      tryIt: 'Change the last line to `print(7 / 2)` and run it again.'
    },
    {
      kind: 'predict',
      title: 'Which part is done first?',
      text: ['Python follows the same order as school math: times and divide come before plus and minus. Brackets always go first.'],
      code: `print(2 + 3 * 4)
print((2 + 3) * 4)`,
      options: ['14\n20', '20\n20', '14\n14', '20\n14'],
      answer: 0,
      why: 'In line 1, Python does `3 * 4` first (12) and then adds 2, which makes 14. In line 2 the brackets force `2 + 3` to happen first (5), and 5 times 4 is 20.'
    },
    {
      kind: 'learn',
      title: 'Whole divisions and what is left over',
      text: [
        'Imagine you share 17 sweets between 5 children. Each child gets 3 sweets, and 2 sweets are left over.',
        'Python has a sign for each of these two answers. `17 // 5` asks: how many whole times does 5 fit into 17? The answer is `3`. And `17 % 5` asks: how much is left over? The answer is `2`.',
        'One more sign: `**` means “to the power of”. `2 ** 3` is 2 times 2 times 2.'
      ],
      code: `print(17 / 5)
print(17 // 5)
print(17 % 5)
print(2 ** 3)`,
      tryIt: 'Try `20 % 5`. What is left over when a division comes out even?'
    },
    {
      kind: 'predict',
      title: 'Share 10 between 3',
      code: `print(10 // 3)
print(10 % 3)`,
      options: ['3\n1', '3.33\n1', '1\n3', '3\n0'],
      answer: 0,
      why: '3 fits into 10 three whole times, because 3 times 3 is 9. One is left over, so `10 % 3` is 1.'
    },
    {
      kind: 'write',
      title: 'Minutes into hours',
      task: [
        'A film is 135 minutes long. Show two lines: first how many whole hours that is, then how many minutes are left over. Show only the two numbers, with no words:',
        '`2`',
        '`15`',
        'Do not type 2 and 15 yourself. Let Python work them out with `//` and `%`.'
      ],
      starter: `# A film is 135 minutes long. One hour is 60 minutes.
`,
      solution: `print(135 // 60)
print(135 % 60)`,
      mustUse: ['//', '%'],
      hints: [
        'How many whole times does 60 fit into 135? In Python that question is `135 // 60`. Put it inside `print()`.',
        'The minutes left over are `135 % 60`. Give each answer its own `print()` line.'
      ],
      after: '135 minutes is 2 hours and 15 minutes. The pair `//` and `%` appears whenever you turn small units into bigger ones: minutes into hours, cents into euros, days into weeks.'
    },
    {
      kind: 'learn',
      title: 'Decimals and rounding',
      text: [
        'A number with a decimal point, like `2.5`, is called a float. A whole number, like `7`, is called an int (short for integer). You write the decimal point as a dot, never a comma.',
        'Divisions often give long decimals. `round(number, 2)` shortens a number to 2 digits after the point. `round(number)` with nothing else gives the nearest whole number.'
      ],
      code: `print(2.5 * 2)
print(10 / 3)
print(round(10 / 3, 2))
print(round(7.8))`,
      tryIt: 'Change the 2 inside `round()` to 1 or 4 and see how many digits you get.'
    },
    {
      kind: 'write',
      title: 'Split the bill',
      task: [
        'Three friends share a restaurant bill of 47 euros. Show how much each friend pays, rounded to 2 digits after the point. Show only the number:',
        '`15.67`',
        'Do not type 15.67 yourself. Let Python divide with `/`, and round the result with `round()`.'
      ],
      starter: `# 47 euros, shared by 3 friends
`,
      solution: 'print(round(47 / 3, 2))',
      mustUse: ['round', '/'],
      hints: [
        'First the division: `47 / 3`. Print it once to see the long number it gives.',
        'Now wrap the division in round with 2 digits: `round(47 / 3, 2)`. That whole thing goes inside `print()`.'
      ],
      after: 'You put one instruction inside another: Python first divides, then rounds the result, then prints it. It always works from the inside out.'
    },
    {
      kind: 'write',
      fix: true,
      title: 'Fix the average',
      task: [
        'This line should show the average of 4, 8 and 9. The average is the sum divided by how many numbers there are, so the right answer is `7.0`.',
        'Run it. It prints a different number. Find out why and fix it.'
      ],
      starter: `print(4 + 8 + 9 / 3)`,
      solution: `print((4 + 8 + 9) / 3)`,
      hints: [
        'Python divides before it adds. Which number is divided by 3 right now? Only the 9.',
        'Brackets go first. Put the whole sum in brackets: `(4 + 8 + 9) / 3`.'
      ],
      after: 'Nothing was wrong with the way the code was written, so Python gave no error. It just calculated something different from what was meant. Brackets make the order clear.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Four answers with 20 and 5',
      task: [
        'Show four lines with the numbers 20 and 5: first 20 plus 5, then 20 minus 5, then 20 times 5, then 20 divided by 5.',
        '`25`',
        '`15`',
        '`100`',
        '`4.0`',
        'Let Python do every calculation.'
      ],
      starter: `# Plus, minus, times and divided by, with 20 and 5
`,
      solution: `print(20 + 5)
print(20 - 5)
print(20 * 5)
print(20 / 5)`,
      mustUse: ['+', '-', '*', '/'],
      hints: [
        'Each line is one `print()` with a calculation inside, like `print(20 + 5)`. Times is `*` and divided by is `/`.',
        'The four lines are `print(20 + 5)`, `print(20 - 5)`, `print(20 * 5)` and `print(20 / 5)`.'
      ],
      after: 'The calculation stands inside the brackets of `print()`, so Python works it out first and then shows the result. The last line shows `4.0` and not `4`, because `/` always gives a number with a decimal point.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Seconds in a day',
      task: [
        'A day has 24 hours, an hour has 60 minutes and a minute has 60 seconds. Show how many seconds there are in a day, like this:',
        '`Seconds in a day: 86400`',
        'Do not type 86400 yourself. Let Python multiply.'
      ],
      starter: `# 24 hours, 60 minutes in an hour, 60 seconds in a minute
`,
      solution: `print("Seconds in a day:", 24 * 60 * 60)`,
      mustUse: ['*'],
      hints: [
        'You can multiply three numbers in one go: `24 * 60 * 60`. The text and the calculation go in one `print()` with a comma between them.',
        'The line is `print("Seconds in a day:", 24 * 60 * 60)`.'
      ],
      after: 'Writing `24 * 60 * 60` instead of 86400 shows a reader where the number comes from: hours times minutes times seconds. Python does the multiplying, so no mistake can slip in from doing it in your head.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Teams for a game',
      task: [
        '23 children want to play a game. A team has 5 players. Show how many full teams they can make and how many children are left over:',
        '`Teams: 4`',
        '`Left over: 3`',
        'Use `//` for the teams and `%` for the children who are left over.'
      ],
      starter: `# 23 children, 5 players in a team
`,
      solution: `print("Teams:", 23 // 5)
print("Left over:", 23 % 5)`,
      mustUse: ['//', '%'],
      hints: [
        'How many whole times does 5 fit into 23? That is `23 // 5`. What is left over after that is `23 % 5`.',
        'The two lines are `print("Teams:", 23 // 5)` and `print("Left over:", 23 % 5)`.'
      ],
      after: 'A team with a part of a child does not exist, so `/` is the wrong sign here: it would give 4.6. `//` keeps only the whole teams, and `%` tells you how many children did not fit.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Change from a 20 euro note',
      task: [
        'A sandwich costs 4 euros and a juice costs 3 euros. You buy both for yourself and both for a friend, and you pay with a 20 euro note. Show the change you get back:',
        '`Change: 6`',
        'Write the whole calculation in one line, with the numbers 20, 4, 3 and 2. Let Python work it out.'
      ],
      starter: `# Sandwich 4, juice 3, for 2 people. You pay with 20
`,
      solution: `print("Change:", 20 - (4 + 3) * 2)`,
      mustUse: ['-', '*'],
      hints: [
        'One lunch costs `4 + 3`. Two lunches cost that sum times 2. Brackets make Python do the sum first: `(4 + 3) * 2`.',
        'Take the cost away from the 20 euros: `print("Change:", 20 - (4 + 3) * 2)`.'
      ],
      after: 'The brackets in `20 - (4 + 3) * 2` make Python add `4 + 3` first. Without them Python would do `3 * 2` first, because times goes before plus and minus, and the change would come out wrong.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Flour for cookies',
      task: [
        'A recipe uses 250 grams of flour for 12 cookies. Show how much flour one cookie needs, rounded to 2 digits after the point. Then show how much flour 30 cookies need, rounded to a whole number.',
        '`One cookie: 20.83`',
        '`30 cookies: 625`',
        'Do not type the two numbers yourself. Let Python calculate them, and use `round()` both times.'
      ],
      starter: `# 250 grams of flour make 12 cookies
`,
      solution: `print("One cookie:", round(250 / 12, 2))
print("30 cookies:", round(250 / 12 * 30))`,
      mustUse: ['round', '/'],
      hints: [
        'Flour for one cookie is `250 / 12`. For 30 cookies, multiply that by 30. Each calculation goes inside `round()`.',
        'The lines are `print("One cookie:", round(250 / 12, 2))` and `print("30 cookies:", round(250 / 12 * 30))`. With no second number, `round()` gives a whole number.'
      ],
      after: '`round(250 / 12, 2)` works from the inside out: first the division, then the rounding to 2 digits, then `print()` shows it. In the second line `round()` has no second number, so it gives a whole number: 625 and not `625.0`.'
    }
  ],
  recap: [
    '`+` `-` `*` `/` are plus, minus, times and divided by. Division with `/` always gives a decimal number, like `4.0`.',
    '`//` gives the whole part of a division and `%` gives what is left over.',
    '`**` means “to the power of”.',
    'Times and divide go before plus and minus. Brackets go first of all.',
    '`round(number, 2)` keeps 2 digits after the point.'
  ]
};
