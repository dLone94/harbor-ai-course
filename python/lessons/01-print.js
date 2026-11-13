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
      tryIt: 'Change the numbers, or put quotes around the first 7. Does the output look different?',
      math: {
        ideas: ['signs'],
        steps: [
          'Line 2 has a sum without quotes, so Python works it out: 3 + 4 = 7.',
          'You can check it by counting on from 3, four steps: 4, 5, 6, 7.',
          'Line 3 has quotes around the same characters, so there is no sum to do. Python shows `3 + 4` as it is.'
        ]
      }
    },
    {
      kind: 'predict',
      title: 'Text or number?',
      code: `print("2 + 2")
print(2 + 2)`,
      options: ['2 + 2\n4', '4\n4', '2 + 2\n2 + 2', '"2 + 2"\n4'],
      answer: 0,
      why: 'Line 1 has quotes, so it is text and is shown exactly, without the quotes. Line 2 has no quotes, so Python does the sum first and shows the result.',
      math: {
        ideas: ['signs'],
        steps: [
          'Line 1 has quotes, so Python does not calculate. It shows the characters `2 + 2` as they are.',
          'Line 2 has no quotes, so it is a sum: 2 + 2 = 4.',
          'So the output is the text `2 + 2`, and under it the number `4`.'
        ]
      }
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
      tryIt: 'Add a fourth thing to the first line, for example `, "today"` just before the closing bracket.',
      math: {
        ideas: ['signs'],
        steps: [
          'In line 2 the first thing, `"2 + 3 ="`, is in quotes. It is text, so Python shows it as it is and does no sum there.',
          'After the comma comes a sum without quotes, so Python works it out: 2 + 3 = 5.',
          'Both are shown on one line: `2 + 3 = 5`. The left part was typed by a person, and the 5 was worked out by Python.'
        ]
      }
    },
    {
      kind: 'write',
      fix: true,
      title: 'Fix the three mistakes',
      task: [
        'Mistakes in code are called bugs, and every programmer makes them all the time. This program has one bug in each line. When all three are fixed, it shows:',
        '`Welcome`',
        '`to Python`',
        '`Have fun`',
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
        'Show these three lines. The first one, `Shop receipt`, is printed by your program too:',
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
        'For the last line, give `print()` two things with a comma between them: the text `"Total:"` and the sum `5 + 7`. Python puts the space after the colon itself, so type no space before the closing quote.'
      ],
      after: 'Text in quotes is shown as it is. A sum without quotes is worked out first. With a comma you can put both on one line.',
      math: {
        ideas: ['signs'],
        steps: [
          'The total is the apples and the pears together, so it is a plus sum: 5 + 7.',
          'To add in small moves, first fill up to 10: 5 + 5 = 10.',
          'That used 5 of the 7. What is still to add: 7 - 5 = 2.',
          'Add those 2: 10 + 2 = 12. So 5 + 7 = 12.',
          'In Python the plus sign is the same as on paper. The sum stands without quotes, after the comma: `5 + 7`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Two lines about a cat',
      task: ['Write a program that shows these two lines:', '`My cat is Luna`', '`She sleeps all day`'],
      starter: `# Show the two lines about the cat
`,
      solution: `print("My cat is Luna")
print("She sleeps all day")`,
      hints: [
        'Each line of output is one `print()` with the words in quotes, like `print("My cat is Luna")`.',
        'Write `print("My cat is Luna")` and under it `print("She sleeps all day")`. Check the capital letters.'
      ],
      after: '`print` is the instruction, the brackets hold what it should show, and the quotes say that the words are text. Two lines of output need two `print()` lines, because each one ends its line.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Pages read this weekend',
      task: [
        'You read 12 pages on Saturday and 9 pages on Sunday. Show a line of text, and under it how many pages that is together:',
        '`Pages this weekend`',
        '`21`',
        'Do not type 21 yourself. Let Python add the two numbers with `+`.'
      ],
      starter: `# Show the text, then the sum of 12 and 9
`,
      solution: `print("Pages this weekend")
print(12 + 9)`,
      mustUse: ['+'],
      hints: [
        'The first line is text, so it goes in quotes. The second line is a sum, and a sum has no quotes.',
        'The second line is `print(12 + 9)`. Without quotes Python works out the sum and shows the result.'
      ],
      after: '`print(12 + 9)` has no quotes, so Python sees two numbers, adds them and shows 21. With quotes it would show the characters `12 + 9` as they are.',
      math: {
        ideas: ['signs'],
        steps: [
          '“Together” means a plus sum: the pages of Saturday plus the pages of Sunday, 12 + 9.',
          'A handy way to add 9: add 10 first. 12 + 10 = 22.',
          'That was 1 too many, so take 1 away again: 22 - 1 = 21.',
          'So 12 + 9 = 21. In Python the sum is written the same way, without quotes: `12 + 9`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'A shopping note',
      task: [
        'Print a shopping note. It has three lines, and your program prints all three, the title `Shopping note` too:',
        '`Shopping note`',
        '`6 eggs`',
        '`2 lemons`',
        'In lines 2 and 3, give `print()` two things with a comma between them: first the number without quotes, then the word in quotes.'
      ],
      starter: `# Show the shopping note
`,
      solution: `print("Shopping note")
print(6, "eggs")
print(2, "lemons")`,
      mustUse: [','],
      hints: [
        'A comma inside the brackets lets one `print()` show two things on one line: `print(6, "eggs")`.',
        'The three lines are `print("Shopping note")`, `print(6, "eggs")` and `print(2, "lemons")`. Python puts the space between the number and the word.'
      ],
      after: 'In `print(6, "eggs")` the comma separates two things: the number 6 and the text `"eggs"`. Python shows them on one line and adds the space itself, so you do not type a space inside the quotes.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'The final score',
      task: [
        'The Lions scored 3 goals and the Tigers scored 2. Show the score and the number of goals in the match:',
        '`Lions 3 Tigers 2`',
        '`Goals in the match: 5`',
        'Do not type 5 yourself. Let Python add `3 + 2` in the second line.'
      ],
      starter: `# Show the score, then all the goals together
`,
      solution: `print("Lions", 3, "Tigers", 2)
print("Goals in the match:", 3 + 2)`,
      mustUse: ['+'],
      hints: [
        'The first line can be four things with commas between them: a team, its goals, the other team, its goals. The second line is a text and a sum.',
        'Write `print("Lions", 3, "Tigers", 2)` and then `print("Goals in the match:", 3 + 2)`.'
      ],
      after: 'In `print("Goals in the match:", 3 + 2)` the comma splits the line into a text, which is shown as it is, and a sum, which is worked out first. That is why the words and the colon stay inside the quotes and `3 + 2` stays outside.',
      math: {
        ideas: ['signs'],
        steps: [
          'The goals in the match are the goals of both teams together, so it is a plus sum.',
          'The Lions have 3 goals and the Tigers have 2: 3 + 2 = 5.',
          'You can count on from 3, two steps: 4, 5.',
          'In Python the sum stands outside the quotes, after the comma: `3 + 2`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'A fruit salad recipe',
      task: [
        'A fruit salad needs 2 apples and 3 bananas. Show these three lines. The title `Fruit salad` is the first line your program prints:',
        '`Fruit salad`',
        '`Apples and bananas: 2 + 3`',
        '`That makes 5 pieces`',
        'Line 2 shows the sum as text. In line 3, do not type 5 yourself. Let Python add `2 + 3`, with a text before the sum and a text after it.'
      ],
      starter: `# Show the title, the sum as text, then the answer
`,
      solution: `print("Fruit salad")
print("Apples and bananas: 2 + 3")
print("That makes", 2 + 3, "pieces")`,
      mustUse: ['+'],
      hints: [
        'Line 2 is one text, so everything goes inside the quotes, `2 + 3` too. Line 3 gives `print()` three things with commas between them.',
        'Line 3 is `print("That makes", 2 + 3, "pieces")`: a text, then the sum without quotes, then another text.'
      ],
      after: 'The same characters `2 + 3` do two different jobs here. Inside quotes they are text and are shown as written, and outside quotes they are a sum that Python works out before `print()` shows it.',
      math: {
        ideas: ['signs'],
        steps: [
          'Line 2 shows `2 + 3` inside quotes. That is text, so nothing is calculated there.',
          'Line 3 needs the real sum, the apples plus the bananas: 2 + 3 = 5.',
          'So in line 3 the sum stands without quotes, `2 + 3`, with a comma before it and a comma after it.'
        ]
      }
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
