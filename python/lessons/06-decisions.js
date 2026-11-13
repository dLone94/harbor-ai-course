export default {
  id: 'decisions',
  title: 'Making decisions: if, elif, else',
  goal: 'Make a program choose what to do by asking questions with if, elif and else.',
  steps: [
    {
      kind: 'learn',
      title: 'Questions with the answer True or False',
      text: [
        'So far your programs did the same thing every time. Before a program can choose, it has to ask a question. In Python a question is a comparison: you compare two values, and the answer is always `True` or `False`.',
        'There are six comparison signs. `>` is greater than, `<` is less than, `>=` is greater than or equal to, and `<=` is less than or equal to. `==` is equal to and `!=` is not equal to.',
        'Look closely at `==`. It has two equals signs and asks “are these two equal?”. One `=` does something else: it saves a value under a name, as in `age = 12`.',
        'You can compare text as well as numbers. For text, capital and small letters count as different.'
      ],
      code: `age = 12
print(age > 10)
print(age == 12)
print(age != 12)
print(age <= 11)
name = "Mia"
print(name == "Mia")
print(name == "mia")`,
      tryIt: 'Change the first line to `age = 9`. Guess the first four answers, then run it.',
      math: {
        ideas: ['compare'],
        steps: [
          '`age` is 12. Each line asks a yes-or-no question about that number.',
          '`age > 10` asks: is 12 bigger than 10? Yes, so `True`.',
          '`age == 12` asks: is 12 equal to 12? Yes, so `True`.',
          '`age != 12` asks: is 12 a different number than 12? No, it is the same number, so `False`.',
          '`age <= 11` asks: is 12 smaller than 11, or equal to 11? No, 12 is one more than 11, so `False`.',
          'The open side of `>` and `<` points at the bigger number. In `12 > 10` it points at 12.'
        ]
      }
    },
    {
      kind: 'learn',
      title: 'if: only when the answer is True',
      text: [
        'With `if` your program can decide. You write `if`, then a comparison, then a colon `:`. The comparison in an `if` line is called the condition.',
        'The lines under it that start with 4 spaces belong to the `if`. Pushing lines in like this is called indentation, and the pushed-in lines together are called a block. The block runs only when the condition is `True`, and when it is `False` Python jumps over it.',
        'The first line that starts at the left edge again is not part of the `if`. It runs every time, whatever the answer was.',
        'In the editor on this page, the Tab key types the 4 spaces for you.'
      ],
      code: `temperature = 30
if temperature > 25:
    print("It is hot today.")
    print("Drink some water.")
print("Have a nice day.")`,
      tryIt: 'Change 30 to 18 and press “Step through it”. Watch Python jump from line 2 straight to line 5.',
      math: {
        ideas: ['compare'],
        steps: [
          '`temperature` is 30. The condition `temperature > 25` asks: is 30 bigger than 25?',
          'Yes. 30 is 5 more than 25, because 30 - 25 = 5. The answer is `True`, so the two pushed-in lines run.',
          'With 18 the question is: is 18 bigger than 25? No, 18 is smaller. The answer is `False`, so the block is skipped.',
          'With exactly 25 the answer is `False` too. A number is not bigger than itself.',
          '`>` means “more than 25”. The first whole number that passes is 26, because 25 + 1 = 26.'
        ]
      }
    },
    {
      kind: 'predict',
      title: 'Which lines run?',
      text: ['One `print` is pushed in under the `if`. The other one starts at the left edge.'],
      code: `score = 40
if score >= 50:
    print("You passed.")
print("Thanks for playing.")`,
      options: ['You passed.\nThanks for playing.', 'Thanks for playing.', 'You passed.'],
      answer: 1,
      why: '40 is not 50 or more, so the condition is `False` and Python skips the pushed-in line. The last line starts at the left edge, so it is not part of the `if` and it always runs.',
      math: {
        ideas: ['compare'],
        steps: [
          '`score` is 40. The condition `score >= 50` asks: is 40 equal to 50, or bigger?',
          'No. 40 is smaller than 50. It is 10 points short, because 50 - 40 = 10.',
          'The answer is `False`, so the pushed-in line is skipped. Only the last line is printed.',
          '`>=` means “50 or more”. A score of exactly 50 would pass, and so would 51. A score of 49 would not.'
        ]
      }
    },
    {
      kind: 'learn',
      title: 'else: what to do otherwise',
      text: [
        'Often you want one thing when the condition is `True` and a different thing when it is `False`. For that, add `else:` after the `if` block. It means “otherwise”.',
        '`else` has no condition of its own, only a colon. It starts at the left edge, lined up with its `if`, and its own lines are pushed in with 4 spaces too.',
        'Python always runs one of the two blocks and never both.',
        'This program asks for your age. Remember that `input()` gives back text, so `int()` turns the answer into a number that can be compared with 18.'
      ],
      code: `age = int(input("How old are you? "))
if age >= 18:
    print("You can vote.")
else:
    print("You are too young to vote.")
print("Thank you.")`,
      inputs: ['15'],
      ask: true,
      tryIt: 'Run it three times: with an age under 18, with an age over 18, and with exactly 18.',
      math: {
        ideas: ['compare'],
        steps: [
          'With the answer 15: the condition `age >= 18` asks: is 15 equal to 18, or bigger?',
          'No. 15 is smaller than 18. It is 3 years short, because 18 - 15 = 3. The answer is `False`, so the `else` block runs.',
          'With exactly 18: 18 is equal to 18, so `age >= 18` is `True`. “18 or more” includes 18 itself.',
          'With 17: 17 is smaller than 18, so the answer is `False`. 17 is the last age that is too young.',
          'With `>` in place of `>=`, an age of 18 would give `False`, because 18 is not bigger than 18.'
        ]
      }
    },
    {
      kind: 'write',
      fix: true,
      title: 'Fix the quiz',
      task: [
        'This program asks one quiz question. For the answer 42 it should print:',
        '`Correct.`',
        '`The quiz is over.`',
        'For any other answer it should print:',
        '`Not quite.`',
        '`The quiz is over.`',
        'The program has three mistakes. Press “Run and check”, read the message, fix that line and run again.'
      ],
      starter: `answer = int(input("What is 6 * 7? "))
if answer = 42
    print("Correct.")
else:
print("Not quite.")
print("The quiz is over.")`,
      solution: `answer = int(input("What is 6 * 7? "))
if answer == 42:
    print("Correct.")
else:
    print("Not quite.")
print("The quiz is over.")`,
      cases: [{inputs: ['42']}, {inputs: ['40']}],
      hints: [
        'Line 2 has two mistakes. To ask “is it equal?” you need `==`, and every `if` line ends with a colon.',
        'Line 2 should be `if answer == 42:`. Then push line 5 in with 4 spaces, so that it belongs to `else`. The last line stays at the left edge, because it should always run.'
      ],
      after: 'These are the three most common mistakes with `if`: one `=` where `==` is needed, a missing colon, and a line that is not pushed in. Python names the line each time, so you can fix them one by one.',
      math: {
        ideas: ['multiply', 'compare'],
        steps: [
          'The quiz asks for 6 times 7. That means: take 7 six times. 6 × 7 = 42.',
          'A way to see it: 5 × 7 = 35, and one more 7 makes 35 + 7 = 42.',
          'With the answer 42: is 42 equal to 42? Yes. The program should print `Correct.`',
          'With the answer 40: is 40 equal to 42? No, 40 is 2 less, because 42 - 40 = 2. The program should print `Not quite.`',
          'In Python the question “is it equal?” is written with two equals signs: `==`.'
        ]
      }
    },
    {
      kind: 'learn',
      title: 'elif: more than two choices',
      text: [
        'Sometimes there are more than two possibilities. Then you put `elif` between `if` and `else`. It is short for “else if”, and it has a condition of its own.',
        'Python checks the conditions from the top, one after another. As soon as one is `True`, it runs that block and skips everything below it. The `else` block runs only when no condition was `True`.',
        'You can use as many `elif` lines as you need.'
      ],
      code: `temperature = 14
if temperature >= 25:
    print("Wear a T-shirt.")
elif temperature >= 15:
    print("Wear a sweater.")
elif temperature >= 5:
    print("Wear a jacket.")
else:
    print("Wear a warm coat.")`,
      tryIt: 'Try 30, 20 and 0. Step through it each time and count how many conditions Python checks before it stops.',
      math: {
        ideas: ['compare'],
        steps: [
          '`temperature` is 14. Python asks the questions from the top and stops at the first `True`.',
          'First question: is 14 equal to 25, or bigger? No, 14 is smaller than 25. Go on.',
          'Second question: is 14 equal to 15, or bigger? No, 14 is one less than 15. Go on.',
          'Third question: is 14 equal to 5, or bigger? Yes, 14 is bigger than 5. Python prints `Wear a jacket.` and skips the rest.',
          'With exactly 15 the second question is `True`, because “15 or more” includes 15 itself.',
          'So the four groups are: 25 and up, 15 to 24, 5 to 14, and everything below 5.'
        ]
      }
    },
    {
      kind: 'predict',
      title: 'Two conditions fit. Which one wins?',
      text: ['The score 95 is 50 or more, and it is also 90 or more.'],
      code: `score = 95
if score >= 50:
    print("Pass")
elif score >= 90:
    print("Excellent")
else:
    print("Try again")`,
      options: ['Excellent', 'Pass\nExcellent', 'Pass', 'Pass\nExcellent\nTry again'],
      answer: 2,
      why: 'Python starts at the top and takes only the first condition that is `True`. After that it skips the rest, so the `elif` line is never checked. To make this program print “Excellent”, the check `score >= 90` has to come first.',
      math: {
        ideas: ['compare'],
        steps: [
          '`score` is 95. Python asks the questions from the top.',
          'First question, `score >= 50`: is 95 equal to 50, or bigger? Yes, 95 is bigger than 50. The answer is `True`.',
          'Python prints `Pass` and skips everything below. The second question is never asked.',
          '95 is also 90 or more, but that check comes too late.',
          'When number checks go from the top, put the biggest limit first: 90 before 50. Then 95 stops at 90, and 60 goes on to 50.'
        ]
      }
    },
    {
      kind: 'write',
      title: 'Ticket price by age',
      task: [
        'A cinema has three ticket prices. The first line already asks for the age. Add the lines that print the right ticket.',
        'For an age under 12:',
        '`Child ticket: 5 euros`',
        'For an age from 12 to 64:',
        '`Adult ticket: 9 euros`',
        'For an age of 65 or more:',
        '`Senior ticket: 6 euros`'
      ],
      starter: `age = int(input("How old are you? "))
# Write your if, elif and else under this line
`,
      solution: `age = int(input("How old are you? "))
if age < 12:
    print("Child ticket: 5 euros")
elif age < 65:
    print("Adult ticket: 9 euros")
else:
    print("Senior ticket: 6 euros")`,
      cases: [{inputs: ['8']}, {inputs: ['12']}, {inputs: ['40']}, {inputs: ['65']}],
      hints: [
        'Start with the youngest group: `if age < 12:` and under it, pushed in, the print for the child ticket. Then add an `elif` line for the next group.',
        'After the first check you already know that the age is 12 or more, so `elif age < 65:` is enough for adults. Everyone who is left is 65 or older, so finish with `else:`.'
      ],
      after: 'Python stops at the first condition that is `True`. So each `elif` only has to check what the lines above it have not already ruled out, and that keeps the conditions short.',
      math: {
        ideas: ['compare'],
        steps: [
          'There are two limits, 12 and 65. They cut the ages into three groups: 0 to 11, 12 to 64, and 65 and up.',
          'With the answer 8: is 8 smaller than 12? Yes. That is the `Child ticket`.',
          'With the answer 12: is 12 smaller than 12? No, a number is not smaller than itself. “Under 12” ends at 11, so 12 gets the `Adult ticket`.',
          'With the answer 40: 40 is not smaller than 12, but it is smaller than 65. That is the `Adult ticket` too.',
          'With the answer 65: is 65 smaller than 65? No. “65 or more” includes 65 itself, so 65 gets the `Senior ticket`.',
          '“Under 12” leaves 12 out, so it is written with `<`: `age < 12`. “65 or more” takes 65 in, the way `>=` does.'
        ]
      }
    },
    {
      kind: 'learn',
      title: 'and, or, not: two questions at once',
      text: [
        'Sometimes one question is not enough. With `and` and `or` you join two conditions into one.',
        '`and` gives `True` only when both sides are `True`. `or` gives `True` when at least one side is `True`. `not` turns an answer around, so `not True` is `False`.',
        'Read the last two lines out loud. They sound almost like a normal sentence: if the age is 8 or more and the height is 130 or more, you can ride.'
      ],
      code: `age = 10
height = 135
print(age >= 8 and height >= 140)
print(age >= 8 or height >= 140)
print(not age >= 8)
if age >= 8 and height >= 130:
    print("You can ride the roller coaster.")`,
      tryIt: 'Change `age` to 6. Which lines of the output change, and is the last line still printed?',
      math: {
        ideas: ['compare'],
        steps: [
          '`age` is 10 and `height` is 135. Answer each small question first, then join the answers.',
          '`age >= 8`: is 10 equal to 8, or bigger? Yes, so `True`.',
          '`height >= 140`: is 135 equal to 140, or bigger? No, it is 5 short, because 140 - 135 = 5. So `False`.',
          '`and` needs both answers to be `True`. One of them is `False`, so line 3 prints `False`.',
          '`or` needs only one `True`. The age question is `True`, so line 4 prints `True`.',
          '`not` turns the answer of `age >= 8` around: `True` becomes `False`. That is line 5.',
          '`height >= 130`: is 135 equal to 130, or bigger? Yes. Both questions in the `if` line are `True`, so the last line is printed.'
        ]
      }
    },
    {
      kind: 'write',
      title: 'Can you go outside?',
      task: [
        'The first two lines are ready. They ask for the temperature in degrees and whether it is raining. The second answer is the text `yes` or `no`.',
        'When it is 15 degrees or warmer and the answer about rain is `no`, print:',
        '`Go outside and play.`',
        'In every other case print:',
        '`Stay inside today.`'
      ],
      starter: `temperature = int(input("How many degrees? "))
rain = input("Is it raining (yes or no)? ")
`,
      solution: `temperature = int(input("How many degrees? "))
rain = input("Is it raining (yes or no)? ")
if temperature >= 15 and rain == "no":
    print("Go outside and play.")
else:
    print("Stay inside today.")`,
      cases: [{inputs: ['20', 'no']}, {inputs: ['20', 'yes']}, {inputs: ['10', 'no']}, {inputs: ['15', 'no']}],
      hints: [
        'You need one `if` with two conditions joined by `and`. The first compares `temperature` with 15. The second asks whether `rain` is equal to `"no"`.',
        'The line is `if temperature >= 15 and rain == "no":`. Put the first print under it, then `else:` with the second print under that.'
      ],
      after: 'With `and`, both conditions must be `True`, so cold weather or rain alone is enough to keep you inside. The answer about rain is text, which is why you compare it with `"no"` in quotes.',
      math: {
        ideas: ['compare'],
        steps: [
          '“15 degrees or warmer” means that 15 itself counts too. That needs `>=`.',
          'With the answers 20 and `no`: is 20 equal to 15, or bigger? Yes. Is it dry? Yes. Both are true, so go outside.',
          'With the answers 20 and `yes`: the temperature is fine, but it rains. One of the two is false, so stay inside.',
          'With the answers 10 and `no`: is 10 equal to 15, or bigger? No, it is 5 degrees short, because 15 - 10 = 5. Stay inside.',
          'With the answers 15 and `no`: 15 is equal to 15, so “15 or warmer” is true. It is dry too, so go outside.',
          'The number part of the condition is `temperature >= 15`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Is the water boiling?',
      task: [
        'Water boils at 100 degrees. Write a program that asks how hot the water in the pot is. When the answer is 100 or more, it prints a line about that. The last line is printed every time.',
        'For the answer 100, and for anything above it:',
        '`The water is boiling.`',
        '`Check finished.`',
        'For a lower answer, such as 80:',
        '`Check finished.`'
      ],
      starter: `# Ask how hot the water is, then check it
`,
      solution: `degrees = int(input("How hot is the water? "))
if degrees >= 100:
    print("The water is boiling.")
print("Check finished.")`,
      cases: [{inputs: ['100']}, {inputs: ['80']}, {inputs: ['120']}],
      mustUse: ['if'],
      hints: [
        'You need one `if` with a comparison: is the number 100 or more? Only the line about boiling belongs to the `if`. The line that is printed every time must not be pushed in.',
        'Line 2 is `if degrees >= 100:`. Under it, pushed in with 4 spaces, comes `print("The water is boiling.")`. The last `print()` starts at the left edge.'
      ],
      after: 'The first `print()` is pushed in, so it belongs to the `if` and runs only when the condition is `True`, while the second one starts at the left edge and runs every time. The sign is `>=` and not `>`, so that exactly 100 counts as boiling too.',
      math: {
        ideas: ['compare'],
        steps: [
          '“100 or more” includes 100 itself, so the comparison needs `>=`.',
          'With the answer 100: is 100 equal to 100, or bigger? Yes, it is equal. The water is boiling.',
          'With the answer 80: is 80 equal to 100, or bigger? No, it is 20 degrees short, because 100 - 80 = 20. No line about boiling.',
          'With the answer 120: 120 is bigger than 100, so the water is boiling.',
          'With `>` in place of `>=`, exactly 100 would be left out, because 100 is not bigger than 100.',
          'In Python the comparison looks like `degrees >= 100`, with the name of your own variable.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Enough money for the game?',
      task: [
        'A board game costs 15 euros. Write a program that asks how much money you have and tells you whether that is enough.',
        'For 15 euros or more, such as the answer 20:',
        '`You can buy the game.`',
        'For less than 15 euros, such as the answer 9:',
        '`Keep saving.`'
      ],
      starter: `# Ask for your money, then compare it with 15
`,
      solution: `money = int(input("How much money do you have? "))
if money >= 15:
    print("You can buy the game.")
else:
    print("Keep saving.")`,
      cases: [{inputs: ['20']}, {inputs: ['9']}, {inputs: ['15']}],
      hints: [
        'There are two possible outputs, so you need `if` and `else`. The condition asks whether `money` is 15 or more.',
        'After the question, write `if money >= 15:` with the first `print()` pushed in under it. Then write `else:` at the left edge, with the second `print()` pushed in under it.'
      ],
      after: '`else:` has no condition of its own, because it takes every case that the `if` did not take. That is why exactly one of the two `print()` lines runs, whatever the answer is.',
      math: {
        ideas: ['compare', 'difference'],
        steps: [
          'The game costs 15 euros. You have enough when your money is 15 or more, and that includes exactly 15.',
          'With the answer 20: is 20 equal to 15, or bigger? Yes. You even keep 20 - 15 = 5 euros.',
          'With the answer 9: is 9 equal to 15, or bigger? No. You are 15 - 9 = 6 euros short.',
          'With the answer 15: 15 is equal to 15, so it is enough. Nothing is left over, because 15 - 15 = 0.',
          'The program does not need these subtractions. It only compares, and “15 or more” is written `money >= 15`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'The traffic light',
      task: [
        'Write a program that asks for the color of a traffic light and says what to do. Use `if`, `elif` and `else`.',
        'For the answer green:',
        '`Go.`',
        'For the answer yellow:',
        '`Slow down.`',
        'For any other answer, such as red:',
        '`Stop.`'
      ],
      starter: `# Ask for the color, then say what to do
`,
      solution: `color = input("Which color is the light? ")
if color == "green":
    print("Go.")
elif color == "yellow":
    print("Slow down.")
else:
    print("Stop.")`,
      cases: [{inputs: ['green']}, {inputs: ['yellow']}, {inputs: ['red']}],
      mustUse: ['elif'],
      hints: [
        'The answer is a word, so it needs no `int()`. Compare it with a text in quotes, like `color == "green"`, and remember the two equals signs.',
        'The three checks are `if color == "green":`, then `elif color == "yellow":`, then `else:`. Each one has its own `print()` pushed in under it.'
      ],
      after: '`color == "green"` has two equals signs because it asks a question, and `"green"` is in quotes because the answer from `input()` is text. The `else` at the end catches every other answer, so an unknown color means stop.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Is it the weekend?',
      task: [
        'Write a program that asks which day it is. On Saturday and on Sunday there is no school. Join the two checks with `or` in one `if` line.',
        'For the answer Saturday, and also for Sunday:',
        '`No school today.`',
        'For any other answer, such as Monday:',
        '`School day.`'
      ],
      starter: `# Ask for the day, then check for the weekend
`,
      solution: `day = input("Which day is it? ")
if day == "Saturday" or day == "Sunday":
    print("No school today.")
else:
    print("School day.")`,
      cases: [{inputs: ['Saturday']}, {inputs: ['Sunday']}, {inputs: ['Monday']}],
      mustUse: ['or'],
      hints: [
        '`or` joins two complete comparisons. Each side needs its own `day ==`, so `day == "Saturday" or "Sunday"` is not enough.',
        'Line 2 is `if day == "Saturday" or day == "Sunday":`. Under it comes the first `print()`, then `else:` with the second `print()` under it.'
      ],
      after: '`or` gives `True` when at least one side is `True`, so either day leads to the first `print()`. Both sides are complete questions with `day ==` in them, because Python does not guess what a lone `"Sunday"` should be compared with.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Who won the match?',
      task: [
        'Write a program that asks for the goals of the home team and then for the goals of the away team. It prints who won and by how many goals, or that nobody won.',
        'For the answers 3 and 1:',
        '`The home team wins by 2.`',
        'For the answers 0 and 2:',
        '`The away team wins by 2.`',
        'For two equal answers, such as 1 and 1:',
        '`It is a tie.`'
      ],
      starter: `# Ask for both scores, then compare them
`,
      solution: `home = int(input("Goals of the home team? "))
away = int(input("Goals of the away team? "))
if home > away:
    print(f"The home team wins by {home - away}.")
elif away > home:
    print(f"The away team wins by {away - home}.")
else:
    print("It is a tie.")`,
      cases: [{inputs: ['3', '1']}, {inputs: ['0', '2']}, {inputs: ['1', '1']}],
      hints: [
        'One number can be bigger than the other, smaller, or equal to it. That makes three cases: `if home > away:`, then `elif away > home:`, then `else:` for the tie.',
        'An f-string puts the difference right before the dot: `print(f"The home team wins by {home - away}.")`. In the `elif` block the subtraction is the other way around: `{away - home}`.'
      ],
      after: 'The `else` needs no condition: when neither team has more goals, the two numbers must be equal. In each block the bigger number comes first in the subtraction, so the difference is never below zero.',
      math: {
        ideas: ['compare', 'difference'],
        steps: [
          'With the answers 3 and 1: is 3 bigger than 1? Yes, so the home team wins.',
          'By how many goals? Take the smaller number away from the bigger one: 3 - 1 = 2.',
          'With the answers 0 and 2: is 0 bigger than 2? No. Is 2 bigger than 0? Yes, so the away team wins, by 2 - 0 = 2.',
          'With the answers 1 and 1: neither number is bigger. They are equal, so it is a tie and nothing is subtracted.',
          'Always put the bigger number first. The other way around gives a number below zero: 1 - 3 = -2.',
          'In Python the difference for a home win is `home - away`.'
        ]
      }
    }
  ],
  recap: [
    'A comparison such as `age >= 18` is a question. The answer is `True` or `False`.',
    '`==` asks “are these equal?”. One `=` saves a value.',
    '`if condition:` runs the pushed-in lines under it only when the condition is `True`.',
    '`else:` runs when no condition above it was `True`.',
    '`elif` adds more conditions. Python goes from the top and runs only the first block whose condition is `True`.',
    '`and` needs both sides to be `True`, `or` needs at least one, and `not` turns the answer around.'
  ]
};
