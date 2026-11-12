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
        'A film is 135 minutes long. Show two lines: first how many whole hours that is, then how many minutes are left over.',
        'Do not work it out in your head. Let Python do it with `//` and `%`.'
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
        'Three friends share a restaurant bill of 47 euros. Show how much each friend pays, rounded to 2 digits after the point.',
        'The output should be one line: `15.67`'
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
