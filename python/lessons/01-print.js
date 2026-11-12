// Lesson format (the same in every file of this folder):
//   learn   {kind, title, text: [paragraphs], code, inputs?, ask?, tryIt?}
//   predict {kind, title, text?, code, inputs?, options: [what it might print], answer: index, why}
//   write   {kind, title, task: [paragraphs], starter, solution, hints: [two], after,
//            fix? (the starter has a bug), inputs? | cases? [{inputs}], tests?, mustUse?}
// In texts, `backticks` mark code. An exercise is checked by running it and the solution and
// comparing what they print (tests/python-course.test.mjs proves every example and answer).
export default {
  id: 'print',
  title: 'Your first line of Python',
  goal: 'Make the computer show words and numbers with print().',
  steps: [
    {
      kind: 'learn',
      title: 'Tell the computer to show something',
      text: [
        'A program is a list of instructions. Python reads them from top to bottom, one line at a time, and does exactly what each line says.',
        'The first instruction to learn is `print()`. It shows something on the screen. Whatever you put between the brackets appears in the output.',
        'Words go inside quotes, like `"Hello!"`. The quotes tell Python: this is text, show it exactly as I wrote it. The quotes themselves are not shown.'
      ],
      code: `print("Hello!")
print("I am learning Python.")`,
      tryIt: 'Press “Step through it” and watch the output box. Then change the words inside the quotes and run it again.'
    },
    {
      kind: 'predict',
      title: 'What will this print?',
      text: ['Read the three lines like Python does: from the top, one line at a time.'],
      code: `print("Tea")
print("Milk")
print("Tea")`,
      options: ['Tea\nMilk\nTea', 'Tea Milk Tea', 'Tea\nMilk'],
      answer: 0,
      why: 'Every `print()` starts a new line in the output. Python runs each line in order and does not skip a line just because it looks the same as an earlier one.'
    },
    {
      kind: 'write',
      title: 'Write two lines yourself',
      task: ['Write a program that shows these two lines, exactly like this:', '`Good morning`', '`Time to code`'],
      starter: `# Write your two print() lines under this line
`,
      solution: `print("Good morning")
print("Time to code")`,
      hints: [
        'Each line of output needs its own `print()`. The words go inside quotes: `print("Good morning")`.',
        'The second line is `print("Time to code")`. Check the capital letters and the spaces: Python shows exactly what is between the quotes.'
      ],
      after: 'You wrote a working program. A line that starts with `#` is a comment: a note for people. Python skips it.'
    },
    {
      kind: 'learn',
      title: 'Numbers need no quotes',
      text: [
        'Numbers are written without quotes. Then Python knows they are numbers and can calculate with them.',
        'Look at the difference: `3 + 4` without quotes is a sum, so Python works it out and shows `7`. With quotes, `"3 + 4"` is just text, so Python shows it as it is.'
      ],
      code: `print(7)
print(3 + 4)
print("3 + 4")`,
      tryIt: 'Change the numbers, or put quotes around the first 7. Does the output look different?'
    },
    {
      kind: 'predict',
      title: 'Text or number?',
      code: `print("2 + 2")
print(2 + 2)`,
      options: ['2 + 2\n4', '4\n4', '2 + 2\n2 + 2', '"2 + 2"\n4'],
      answer: 0,
      why: 'Line 1 has quotes, so it is text and is shown exactly, without the quotes. Line 2 has no quotes, so Python does the sum first and shows the result.'
    },
    {
      kind: 'learn',
      title: 'Several things in one print()',
      text: [
        'You can give `print()` more than one thing. Put a comma between them.',
        'Python shows them on the same line and puts one space between them for you. This is handy for mixing words and numbers.'
      ],
      code: `print("I have", 3, "apples")
print("2 + 3 =", 2 + 3)`,
      tryIt: 'Add a fourth thing to the first line, for example `, "today"` just before the closing bracket.'
    },
    {
      kind: 'write',
      fix: true,
      title: 'Fix the three mistakes',
      task: [
        'This program should show three lines, but each line has one mistake. Mistakes in code are called bugs, and every programmer makes them all the time.',
        'Press “Run and check”. Python stops at the first mistake and tells you the line. Fix it, run again, and repeat until all three lines work.'
      ],
      starter: `print("Welcome)
Print("to Python")
print "Have fun"`,
      solution: `print("Welcome")
print("to Python")
print("Have fun")`,
      hints: [
        'Line 1: a text needs a quote at the start and at the end. Line 2: Python cares about capital letters, and the instruction is `print`, all small.',
        'Line 3: `print` always needs brackets around what it shows: `print("Have fun")`.'
      ],
      after: 'Reading the message, going to that line and fixing one thing at a time is how all programmers work. Python is strict: one missing quote or one capital letter is enough to stop it.'
    },
    {
      kind: 'write',
      title: 'A tiny receipt',
      task: [
        'Show these three lines:',
        '`Shop receipt`',
        '`Apples: 5 Pears: 7`',
        '`Total: 12`',
        'For the last line, do not type 12 yourself. Let Python add `5 + 7` for you.'
      ],
      starter: `print("Shop receipt")
`,
      solution: `print("Shop receipt")
print("Apples:", 5, "Pears:", 7)
print("Total:", 5 + 7)`,
      mustUse: ['+'],
      hints: [
        'The second line can be one text: `print("Apples: 5 Pears: 7")`. Or use commas: `print("Apples:", 5, "Pears:", 7)`.',
        'For the last line, give `print()` two things with a comma between them: the text `"Total:"` and the sum `5 + 7`.'
      ],
      after: 'Text in quotes is shown as it is. A sum without quotes is worked out first. With a comma you can put both on one line.'
    }
  ],
  recap: [
    '`print("Hello")` shows text. The quotes mark where the text starts and ends.',
    '`print(3 + 4)` works out the sum first and shows `7`.',
    '`print("Total:", 12)` shows several things on one line, with a space between them.',
    'Python runs lines from top to bottom and stops at the first mistake, telling you the line.',
    'A line that starts with `#` is a comment. Python skips it.'
  ]
};
