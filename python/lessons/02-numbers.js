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
      tryIt: 'Change the last line to `print(7 / 2)` and run it again.',
      math: {
        ideas: ['signs', 'multiply', 'decimals'],
        steps: [
          'Line 1 puts 8 and 2 together: 8 + 2 = 10.',
          'Line 2 takes 2 away from 8: 8 - 2 = 6.',
          'Line 3 is times, written `*` in Python. 8 times 2 means two eights: 8 + 8 = 16. So 8 × 2 = 16.',
          'Line 4 is divided by, written `/` in Python. It shares 8 into 2 equal parts: 4 + 4 = 8, so each part is 4. That means 8 ÷ 2 = 4.',
          'Python shows that last answer as `4.0`. It is the same amount as 4. The `.0` only tells you the number came from a division.',
          'For the “Try it”: 7 ÷ 2 = 3.5, three and a half. Check: 3.5 + 3.5 = 7.'
        ]
      }
    },
    {
      kind: 'predict',
      title: 'Which part is done first?',
      text: ['Python follows the same order as school math: times and divide come before plus and minus. Brackets always go first.'],
      code: `print(2 + 3 * 4)
print((2 + 3) * 4)`,
      options: ['14\n20', '20\n20', '14\n14', '20\n14'],
      answer: 0,
      why: 'In line 1, Python does `3 * 4` first (12) and then adds 2, which makes 14. In line 2 the brackets force `2 + 3` to happen first (5), and 5 times 4 is 20.',
      math: {
        ideas: ['order', 'multiply'],
        steps: [
          'Line 1 is `2 + 3 * 4`. Times is done before plus, so start with the part 3 × 4.',
          '3 × 4 means three fours: 4 + 4 + 4 = 12.',
          'Now the plus: 2 + 12 = 14. Line 1 shows 14.',
          'Line 2 is `(2 + 3) * 4`. Brackets go first: 2 + 3 = 5.',
          'Then the times. 5 × 4 means five fours: 4 + 4 + 4 + 4 + 4 = 20. Line 2 shows 20.',
          'The numbers are the same in both lines. Only the brackets changed which part was done first.'
        ]
      }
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
      tryIt: 'Try `20 % 5`. What is left over when a division comes out even?',
      math: {
        ideas: ['sharing', 'power', 'decimals'],
        steps: [
          'Share 17 sweets between 5 children. Try 3 sweets each: 5 × 3 = 15. That fits, because 15 is not more than 17.',
          'Try 4 sweets each: 5 × 4 = 20. That is more than 17, so it is too much. Each child gets 3. This is `17 // 5`.',
          'Now what is left over: the 17 sweets minus the 15 you gave out. 17 - 15 = 2. This is `17 % 5`.',
          'Line 1 uses the plain `/`. It shares out the 2 left-over sweets as well, in pieces. Each child gets 3 and a bit: 17 ÷ 5 = 3.4.',
          'Line 4 is a power. `2 ** 3` means: write 2 three times, with a times sign in between. 2 × 2 × 2 = 8.',
          'In two moves: 2 × 2 = 4, then 4 × 2 = 8. It is not 2 × 3 = 6.',
          'For the “Try it”: 5 fits into 20 exactly 4 times, because 5 × 4 = 20. Nothing is left: 20 - 20 = 0. So `20 % 5` is 0.'
        ]
      }
    },
    {
      kind: 'predict',
      title: 'Share 10 between 3',
      code: `print(10 // 3)
print(10 % 3)`,
      options: ['3\n1', '3.33\n1', '1\n3', '3\n0'],
      answer: 0,
      why: '3 fits into 10 three whole times, because 3 times 3 is 9. One is left over, so `10 % 3` is 1.',
      math: {
        ideas: ['sharing'],
        steps: [
          'How many whole times does 3 fit into 10? Try 3 times: 3 × 3 = 9. That fits, because 9 is not more than 10.',
          'Try 4 times: 3 × 4 = 12. That is more than 10, so it is too much. The whole part is 3, and `10 // 3` shows 3.',
          'Now what is left over: take the 9 away from the 10. 10 - 9 = 1. So `10 % 3` shows 1.',
          'Check: 3 groups of 3 and the 1 left over make 10 again. 3 × 3 + 1 = 10.',
          'The plain `/` would give 3.333..., a number with a point. `//` keeps only the whole part of it, the 3.'
        ]
      }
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
      after: '135 minutes is 2 hours and 15 minutes. The pair `//` and `%` appears whenever you turn small units into bigger ones: minutes into hours, cents into euros, days into weeks.',
      math: {
        ideas: ['units', 'sharing'],
        steps: [
          'One hour is 60 minutes. The question is: how many whole times does 60 fit into 135?',
          'Try 1 hour: 1 × 60 = 60. Try 2 hours: 2 × 60 = 120. Both fit, because they are not more than 135.',
          'Try 3 hours: 3 × 60 = 180. That is more than 135, so it is too much. The film has 2 whole hours.',
          'Now the minutes left over. The 2 hours are 120 minutes. Take them away from the 135: 135 - 120 = 15.',
          'Check: 2 × 60 + 15 = 135. So the film is 2 hours and 15 minutes long.',
          'In Python, `//` gives the whole times (the 2) and `%` gives what is left over (the 15). Both stand between 135 and 60.'
        ]
      }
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
      tryIt: 'Change the 2 inside `round()` to 1 or 4 and see how many digits you get.',
      math: {
        ideas: ['decimals', 'multiply'],
        steps: [
          'Line 1: 2.5 is two and a half. Times 2 means two of them: 2.5 + 2.5 = 5. Python shows `5.0`, because a number with a point was used.',
          'Line 2: share 10 into 3 equal parts. 3 × 3 = 9, so each part gets 3 and 1 is left. Sharing that 1 too gives 3.333... with threes that never end.',
          'Python stops after a long row of threes. The 5 at the very end is a tiny inaccuracy of the computer. You can ignore it.',
          'Line 3: `round(10 / 3, 2)` keeps 2 digits after the point, 3.33, and looks at the first digit it cuts off. That digit is 3.',
          'A cut-off digit of 4 or less leaves the number as it is. So the answer is 3.33.',
          'Line 4: `round(7.8)` looks for the nearest whole number. 7.8 lies between 7 and 8, and the digit after the point is 8.',
          'A digit of 5 or more means: go up. So 7.8 becomes 8. It is also the nearer one: 8 - 7.8 = 0.2, but 7.8 - 7 = 0.8.'
        ]
      }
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
      after: 'You put one instruction inside another: Python first divides, then rounds the result, then prints it. It always works from the inside out.',
      math: {
        ideas: ['decimals', 'sharing'],
        steps: [
          'Sharing a bill equally is a division: 47 euros divided by 3 friends.',
          'First the whole euros. 3 × 15 = 45 fits into 47, and 3 × 16 = 48 is too much. So each friend pays 15 euros and a bit.',
          'What is left: 47 - 45 = 2 euros. They are shared out too, in cents. That gives the long number 15.666... with sixes that never end.',
          'Now round to 2 digits after the point. Keep 15.66 and look at the first digit that is cut off. It is 6.',
          'A cut-off digit of 5 or more means: the last digit you keep goes up by 1. So 15.66 becomes 15.67.',
          'In Python, divided by is `/`. `round()` does the rounding: the division goes inside it, then a comma, then the 2.'
        ]
      }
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
      after: 'Nothing was wrong with the way the code was written, so Python gave no error. It just calculated something different from what was meant. Brackets make the order clear.',
      math: {
        ideas: ['average', 'order'],
        steps: [
          'What the average should be: first add the three numbers. 4 + 8 = 12, then 12 + 9 = 21.',
          'There are 3 numbers, so divide the sum by 3: 21 ÷ 3 = 7. Check: 7 + 7 + 7 = 21.',
          'What the broken line does: dividing is done before adding, so Python starts with 9 ÷ 3 = 3. Only the 9 gets divided.',
          'Then it adds the rest: 4 + 8 = 12, then 12 + 3 = 15. That is why the line prints `15.0`.',
          'For the average, the whole sum has to be ready before the dividing starts. Brackets do that, because brackets go first.',
          'Python shows `7.0` and not `7`, because `/` always gives a number with a point. It is the same amount.'
        ]
      }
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
      after: 'The calculation stands inside the brackets of `print()`, so Python works it out first and then shows the result. The last line shows `4.0` and not `4`, because `/` always gives a number with a decimal point.',
      math: {
        ideas: ['signs', 'multiply', 'decimals'],
        steps: [
          'Plus puts the two amounts together: 20 + 5 = 25.',
          'Minus takes 5 away from 20: 20 - 5 = 15.',
          'Times, written `*` in Python. 20 times 5 means five twenties: 20 + 20 + 20 + 20 + 20 = 100. So 20 × 5 = 100.',
          'Divided by, written `/` in Python. How many fives make 20? 5 + 5 + 5 + 5 = 20, which is 4 fives. So 20 ÷ 5 = 4.',
          'Python shows the last answer as `4.0`, because `/` always gives a number with a point. It is the same amount as 4.'
        ]
      }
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
      after: 'Writing `24 * 60 * 60` instead of 86400 shows a reader where the number comes from: hours times minutes times seconds. Python does the multiplying, so no mistake can slip in from doing it in your head.',
      math: {
        ideas: ['units', 'multiply'],
        steps: [
          'Go from the big unit to the small one in two moves. Each move is a times sum.',
          'First the minutes in a day: 24 hours with 60 minutes each. 24 × 60 = 1440.',
          'If that sum is hard, do it in parts: 20 × 60 = 1200 and 4 × 60 = 240. Together: 1200 + 240 = 1440.',
          'Then the seconds: each of the 1440 minutes has 60 seconds. 1440 × 60 = 86400.',
          'Both moves in one sum: 24 × 60 × 60 = 86400.',
          'You do not have to work this out in your head. Write the sum with `*` for times and Python multiplies.'
        ]
      }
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
      after: 'A team with a part of a child does not exist, so `/` is the wrong sign here: it would give 4.6. `//` keeps only the whole teams, and `%` tells you how many children did not fit.',
      math: {
        ideas: ['sharing'],
        steps: [
          'A team needs 5 children. The question is: how many whole times does 5 fit into 23?',
          'Try 4 teams: 4 × 5 = 20. That fits, because 20 is not more than 23.',
          'Try 5 teams: 5 × 5 = 25. That is more than 23, so it is too much. They can make 4 full teams.',
          'Now the children left over. The 4 teams use 20 children: 23 - 20 = 3.',
          'Check: 4 × 5 + 3 = 23.',
          'In Python, `//` gives the whole teams (the 4) and `%` gives the children left over (the 3).'
        ]
      }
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
      after: 'The brackets in `20 - (4 + 3) * 2` make Python add `4 + 3` first. Without them Python would do `3 * 2` first, because times goes before plus and minus, and the change would come out wrong.',
      math: {
        ideas: ['order', 'difference', 'multiply'],
        steps: [
          'First the price of one lunch, a sandwich and a juice: 4 + 3 = 7.',
          'You buy it for 2 people, so the 7 is taken 2 times: 7 × 2 = 14. That is the same as 7 + 7 = 14.',
          'The change is what is left of the 20 euros after paying the 14: 20 - 14 = 6.',
          'All of it in one line: 20 - (4 + 3) × 2 = 6. The brackets make the plus happen first.',
          'Without the brackets Python would start with 3 × 2 = 6, because times goes before plus and minus.',
          'Then it would go on from the left: 20 - 4 = 16, then 16 + 6 = 22. That change is wrong.',
          'In Python, times is written `*`. The minus sign and the brackets stay the same.'
        ]
      }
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
      after: '`round(250 / 12, 2)` works from the inside out: first the division, then the rounding to 2 digits, then `print()` shows it. In the second line `round()` has no second number, so it gives a whole number: 625 and not `625.0`.',
      math: {
        ideas: ['decimals', 'multiply'],
        steps: [
          'Flour for one cookie: share the 250 grams between the 12 cookies. That is a division, 250 ÷ 12.',
          'Roughly: 12 × 20 = 240 fits into 250, and 12 × 21 = 252 is too much. So one cookie needs 20 grams and a bit.',
          'Exactly it is 20.8333... with threes that never end. Rounded to 2 digits: keep 20.83. The first cut-off digit is 3, so nothing changes.',
          'For 30 cookies, take the flour of one cookie 30 times. That is the same division, times 30.',
          'A check with whole numbers: 30 cookies are 2 full recipes and 6 cookies more, because 12 + 12 + 6 = 30.',
          'Two recipes need 250 + 250 = 500 grams. 6 cookies are half a recipe: 250 ÷ 2 = 125. Together: 500 + 125 = 625.',
          'In Python, divided by is `/` and times is `*`. `round()` with nothing after the calculation gives the whole number 625.'
        ]
      }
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
