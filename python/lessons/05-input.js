export default {
  id: 'input',
  title: 'Asking the user: input()',
  goal: 'Write programs that ask for words and numbers and answer with them.',
  steps: [
    {
      kind: 'learn',
      title: 'Ask a question with input()',
      text: [
        'Until now, every value was written in the program itself. With `input()` the person using your program can type a value while it runs. That person is called the user.',
        '`input()` does three things, in this order. It shows the question you wrote between the brackets, and it waits until the person types an answer and presses Enter. Then it gives back what was typed, as text.',
        'The program saves that answer in a variable, here `name`. From then on, `name` works like any other variable. The space at the end of the question is there so that the answer does not stick to the question mark.'
      ],
      code: `name = input("What is your name? ")
print("Hello,", name)`,
      inputs: ['Mira'],
      ask: true,
      tryIt: 'Run it twice and type a different name each time. The same program now gives a different output.'
    },
    {
      kind: 'predict',
      title: 'Three plus four?',
      text: ['The person types 3 for the first question and 4 for the second. Remember: `input()` always gives back text, even when the person types digits.'],
      code: `first = input("First number? ")
second = input("Second number? ")
print(first + second)`,
      inputs: ['3', '4'],
      options: ['7', '34', '3 4', '3 + 4'],
      answer: 1,
      why: 'Both answers arrive as text: `"3"` and `"4"`. With two texts, `+` joins them, so the output is `34`. To add them as numbers, the program has to turn the texts into numbers first.',
      math: {
        ideas: ['signs'],
        steps: [
          'With the answers 3 and 4: as numbers, the sum would be 3 + 4 = 7.',
          'But `input()` always gives back text. The program holds `"3"` and `"4"`, and those are pieces of text, not numbers.',
          'With two texts, `+` does not add. It puts them side by side: `"3" + "4"` gives `"34"`.',
          'So the output is 34: the digit 3 with the digit 4 next to it. No sum was done.',
          'To get 7, each answer must first become a number. The next step shows how.'
        ]
      }
    },
    {
      kind: 'learn',
      title: 'From text to number: int() and float()',
      text: [
        '`int()` turns text into a whole number: `int("9")` gives the number 9. `float()` turns text into a decimal number: `float("1.5")` gives 1.5. They do the opposite of `str()` from the last lesson.',
        'Most of the time you wrap it right around the `input()`, like in line 1. Python works from the inside out: first `input()` asks and gives back text, then `int()` turns that text into a number, then the number is saved in `age`. Count the brackets at the end: `input(` and `int(` each need their own closing bracket.',
        'Use `int()` when the answer is a whole number, like an age or a number of people. Use `float()` when the answer may have a decimal point, like a height or a price.'
      ],
      code: `age = int(input("How old are you? "))
print("Next year you will be", age + 1)
height = float(input("Height in meters? "))
print("Half of that is", height / 2)`,
      inputs: ['9', '1.5'],
      ask: true,
      tryIt: 'Run it again and answer the first question with the word nine. Read the message: `int()` only understands digits.',
      math: {
        ideas: ['signs', 'decimals'],
        steps: [
          'With the answers 9 and 1.5: `int()` turns the first answer into the whole number 9.',
          'Next year you are one year older, so add 1 to the age: 9 + 1 = 10.',
          '`float()` turns the second answer into the number 1.5. That is one and a half meters.',
          'Half of something means dividing it by 2: 1.5 ÷ 2 = 0.75.',
          'A way to check: two halves must make the whole height again. 0.75 + 0.75 = 1.5.',
          'In Python ÷ is written `/`, so the program says `height / 2`.'
        ]
      }
    },
    {
      kind: 'predict',
      title: 'Is it a real number now?',
      text: ['The person types 6.'],
      code: `amount = int(input("How many apples? "))
print(amount * 2)
print(amount / 2)`,
      inputs: ['6'],
      options: ['12\n3.0', '12\n3', '66\n3.0'],
      answer: 0,
      why: '`int()` turned the typed text into the number 6, so `amount * 2` is a real multiplication and gives 12. Division with `/` always gives a decimal number, so the second line shows `3.0`.',
      math: {
        ideas: ['multiply', 'decimals'],
        steps: [
          'With the answer 6: `int()` turns the typed text into the number 6.',
          'Times 2 means: take 6 two times. 6 × 2 = 12, the same as 6 + 6 = 12. In Python × is written `*`.',
          'Divided by 2 means: share 6 into two equal parts. 6 ÷ 2 = 3. In Python ÷ is written `/`.',
          'Dividing with `/` always gives a number with a point in Python, so 3 is shown as `3.0`. It is the same amount.',
          'The wrong answer 66 would appear without `int()`. Then `"6" * 2` writes the text 6 two times and does no sum.'
        ]
      }
    },
    {
      kind: 'write',
      fix: true,
      title: 'Fix the sweets counter',
      task: [
        'This program asks how many sweets are in two bags and should add them up. When the answers are 12 and 30, it should show:',
        '`Together: 42`',
        'Press “Run and check” and look at what it shows instead. Then fix lines 1 and 2.'
      ],
      starter: `bag_one = input("Sweets in bag one? ")
bag_two = input("Sweets in bag two? ")
print("Together:", bag_one + bag_two)`,
      solution: `bag_one = int(input("Sweets in bag one? "))
bag_two = int(input("Sweets in bag two? "))
print("Together:", bag_one + bag_two)`,
      cases: [{inputs: ['12', '30']}, {inputs: ['5', '8']}],
      hints: [
        'The program shows 1230. The two answers were joined like texts, because `input()` gives back text. Which command turns text into a whole number?',
        'Wrap each `input()` in `int()`, like this: `bag_one = int(input("Sweets in bag one? "))`. Do the same on line 2, and count the closing brackets.'
      ],
      after: 'Python gave no error here, because joining two texts is allowed. The program ran and showed a wrong answer. When a sum with typed numbers looks strange, check for a missing `int()` first.',
      math: {
        ideas: ['signs'],
        steps: [
          'With the answers 12 and 30: “together” means adding the sweets of the two bags.',
          'Add the tens first: 10 + 30 = 40.',
          'Then add the 2 that is left from the 12: 40 + 2 = 42. So 12 + 30 = 42.',
          'The broken program shows 1230. That is not a sum. It is the text 12 with the text 30 written next to it.',
          'The sign `+` only adds when both sides are numbers. So each answer has to become a whole number first.',
          'The check also tries the answers 5 and 8: 5 + 8 = 13.'
        ]
      }
    },
    {
      kind: 'write',
      title: 'Next year',
      task: [
        'Write a program that asks two questions: first the name, then the age. After that it prints one sentence about next year.',
        'When the answers are Mira and 9, it prints exactly:',
        '`Mira will be 10 next year.`',
        'You can word the two questions any way you like. The check only compares what `print()` shows.'
      ],
      starter: `# Ask for the name first, then for the age
`,
      solution: `name = input("What is your name? ")
age = int(input("How old are you? "))
print(f"{name} will be {age + 1} next year.")`,
      cases: [{inputs: ['Mira', '9']}, {inputs: ['Alex', '34']}],
      hints: [
        'You need two variables. The name can stay text, but the age must become a number, because you will add 1 to it: `age = int(input("How old are you? "))`.',
        'An f-string builds the sentence, with the dot at the end: `print(f"{name} will be {age + 1} next year.")`.'
      ],
      after: 'The name stayed text and the age became a number with `int()`. For each answer, think about what you will do with it: only show it, or calculate with it.',
      math: {
        ideas: ['signs'],
        steps: [
          'With the answers Mira and 9: next year a person is one year older.',
          'One year older means adding 1 to the age: 9 + 1 = 10.',
          'The check also tries the answers Alex and 34: 34 + 1 = 35.',
          'Adding only works with a number. So the age must become a whole number, and the name can stay text.',
          'In Python the sum is `age + 1`. It can stand inside the curly brackets of an f-string.'
        ]
      }
    },
    {
      kind: 'write',
      title: 'The area of a wall',
      task: [
        'You want to paint a wall. Write a program that asks for the width of the wall and then for its height, both in meters. The answers may have a decimal point, so use `float()`.',
        'Then it prints the area, which is the width times the height. When the answers are 4 and 2.5, it prints exactly:',
        '`Area: 10.0`'
      ],
      starter: `# Ask for the width first, then for the height
`,
      solution: `width = float(input("Width in meters? "))
height = float(input("Height in meters? "))
print("Area:", width * height)`,
      cases: [{inputs: ['4', '2.5']}, {inputs: ['3', '3']}],
      hints: [
        'Each answer needs `float()` around its `input()`, for example `width = float(input("Width in meters? "))`.',
        'After the two questions, one line is left: `print("Area:", width * height)`.'
      ],
      after: '`float()` accepts both `4` and `2.5`, and the result is a decimal number. That is why the area is shown as `10.0`. With `int()` the program would stop at the answer 2.5.',
      math: {
        ideas: ['area', 'multiply', 'decimals'],
        steps: [
          'With the answers 4 and 2.5: the area is the width times the height, so 4 × 2.5.',
          'Take the 2 whole meters of the height first: 4 × 2 = 8.',
          'Then the half meter that is left: 4 × 0.5 = 2. Half of 4 is 2.',
          'Add the two parts: 8 + 2 = 10. So 4 × 2.5 = 10.',
          'Python shows `10.0`, because `float()` makes decimal numbers. 10 and 10.0 are the same amount.',
          'The check also tries the answers 3 and 3: 3 × 3 = 9, shown as `9.0`.',
          'In Python × is written `*`: `width * height`.'
        ]
      }
    },
    {
      kind: 'learn',
      title: 'Showing money: two digits after the point',
      text: [
        'A total of 22.5 euros looks odd. People write 22.50. An f-string can show a number that way: write `:.2f` after the value, inside the curly brackets.',
        'Read `{total:.2f}` as: show `total` with 2 digits after the point. A long number such as 3.33333 is rounded to 3.33, and a short one such as 22.5 gets a zero at the end.',
        'Only the way the number is shown changes. The value saved in `total` stays the same.'
      ],
      code: `price = float(input("Price of one ticket? "))
tickets = int(input("How many tickets? "))
total = price * tickets
print(f"Total: {total} euros")
print(f"Total: {total:.2f} euros")`,
      inputs: ['7.5', '3'],
      ask: true,
      tryIt: 'Run it again with a price of 1.1 and 3 tickets. The first output line shows a tiny error that computers make with decimal numbers. The second line hides it.',
      math: {
        ideas: ['decimals', 'multiply'],
        steps: [
          'With the answers 7.5 and 3: the total is the price of one ticket times the number of tickets, so 7.5 × 3.',
          'Take the whole euros first: 7 × 3 = 21.',
          'Then the half euros: 0.5 × 3 = 1.5.',
          'Add the two parts: 21 + 1.5 = 22.5. So 7.5 × 3 = 22.5.',
          '22.5 euros is 22 euros and 50 cents. People write that as 22.50.',
          '`:.2f` shows exactly 2 digits after the point. 22.5 has only one, so a zero is added at the end: `22.50`.',
          'The amount does not change. 22.5 and 22.50 are equal, the way 5 and 5.0 are equal.'
        ]
      }
    },
    {
      kind: 'predict',
      title: 'Two digits, always',
      code: `bill = 10
print(f"{bill / 4:.2f}")
print(f"{bill / 3:.2f}")`,
      options: ['2.5\n3.33', '2.50\n3.3333333333333335', '2.50\n3.34', '2.50\n3.33'],
      answer: 3,
      why: '`:.2f` always shows exactly 2 digits after the point. So 2.5 gets a zero and becomes `2.50`, and 3.3333333 is rounded to `3.33`.',
      math: {
        ideas: ['decimals', 'signs'],
        steps: [
          'First line: share 10 into 4 equal parts. 10 ÷ 4 = 2.5, because 4 × 2.5 = 10.',
          '`:.2f` wants 2 digits after the point. 2.5 has only one, so a zero is added: `2.50`.',
          'Second line: share 10 into 3 equal parts. 10 ÷ 3 = 3.3333... and the 3s never stop.',
          'To round to 2 digits, keep 3.33 and look at the next digit. It is a 3.',
          '4 or less rounds down, so the kept digits stay as they are: `3.33`.',
          'It would be `3.34` only if the next digit were 5 or more.'
        ]
      }
    },
    {
      kind: 'write',
      title: 'Split any bill',
      task: [
        'Write a program that asks for the amount of a restaurant bill and then for the number of people. It prints how much each person pays, with 2 digits after the point.',
        'When the answers are 47 and 3, it prints exactly:',
        '`Each person pays 15.67`',
        'The check also tries the answers 60 and 4. Then the output must be `Each person pays 15.00`, so use `:.2f` in an f-string.'
      ],
      starter: `# Ask for the bill, then how many people
`,
      solution: `bill = float(input("How much is the bill? "))
people = int(input("How many people? "))
print(f"Each person pays {bill / people:.2f}")`,
      cases: [{inputs: ['47', '3']}, {inputs: ['60', '4']}],
      hints: [
        'The bill may have a decimal point, so use `float()` for it. The number of people is a whole number, so use `int()`. One share is `bill / people`.',
        'The last line is `print(f"Each person pays {bill / people:.2f}")`. The division goes inside the curly brackets, and `:.2f` comes right after it.'
      ],
      after: 'This program has the shape of many real programs: ask, calculate, show. In the lesson about numbers, 47 and 3 were fixed in the code. Now the same program works for any bill and any group.',
      math: {
        ideas: ['decimals', 'signs'],
        steps: [
          'With the answers 47 and 3: each person pays the bill divided by the number of people, so 47 ÷ 3.',
          '3 fits into 47 fifteen times, because 3 × 15 = 45 and 3 × 16 = 48 is too much.',
          'So each person pays 15 whole euros, and 47 - 45 = 2 euros are still left to share.',
          'Those 2 euros shared by 3 people: 2 ÷ 3 = 0.666... each. Together that is 15.666... for each person.',
          'Round to 2 digits: keep 15.66 and look at the next digit. It is 6, and 5 or more rounds up, so the result is 15.67.',
          'With the answers 60 and 4: 60 ÷ 4 = 15, because 4 × 15 = 60. With 2 digits after the point it is shown as 15.00.',
          'You do not round by hand. In Python ÷ is `/`, and `:.2f` after the division does the rounding: `{bill / people:.2f}`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Good morning to a pet',
      task: [
        'Write a program that asks for the name of a pet and then says good morning to it.',
        'When the answer is Bella, it prints exactly:',
        '`Good morning, Bella`',
        'You can word the question any way you like. The check also tries another name.'
      ],
      starter: `# Ask for the name of the pet, then greet it
`,
      solution: `pet = input("What is your pet called? ")
print("Good morning,", pet)`,
      cases: [{inputs: ['Bella']}, {inputs: ['Max']}],
      hints: [
        '`input()` shows your question and gives back what the person typed. Save that answer in a variable, for example `pet`, and use the variable in the `print()` line.',
        'Two lines are enough: `pet = input("What is your pet called? ")` and then `print("Good morning,", pet)`.'
      ],
      after: '`input()` stands on the right of `=`, so Python asks first and then saves the answer under the name `pet`. The `print()` line uses that name and not a fixed word, which is why the program works for any pet.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Eggs for two cakes',
      task: [
        'You want to bake two cakes. Write a program that asks how many eggs one cake needs and prints how many eggs you need for two cakes.',
        'When the answer is 3, it prints exactly:',
        '`Eggs for two cakes: 6`'
      ],
      starter: `# Ask for the eggs of one cake, then double them
`,
      solution: `eggs = int(input("Eggs for one cake? "))
print("Eggs for two cakes:", eggs * 2)`,
      cases: [{inputs: ['3']}, {inputs: ['5']}],
      hints: [
        'What `input()` gives back is text, even when the person types a digit. You want to calculate with the answer, so it has to become a whole number first. Which command does that?',
        'Wrap the `input()` in `int()`: `eggs = int(input("Eggs for one cake? "))`. The second line is `print("Eggs for two cakes:", eggs * 2)`.'
      ],
      after: '`int()` is wrapped around `input()` because Python works from the inside out: first it asks, then it turns the typed text into a number. Without `int()` the answer would stay the text `"3"`, and `"3" * 2` gives `33`, not 6.',
      math: {
        ideas: ['multiply'],
        steps: [
          'With the answer 3: one cake needs 3 eggs, and you bake 2 cakes.',
          'The same amount two times is a multiplication: 3 × 2 = 6. It is the same as 3 + 3 = 6.',
          'The check also tries the answer 5: 5 × 2 = 10.',
          'Multiplying only works with a number, so the typed answer has to become a whole number first.',
          'In Python × is written `*`: `eggs * 2`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'How far did you run?',
      task: [
        'You run laps around a park. Write a program that asks for the length of one lap in kilometers and then for the number of laps. The length may have a decimal point.',
        'Then it prints the whole distance. When the answers are 2.5 and 3, it prints exactly:',
        '`Distance: 7.5 km`'
      ],
      starter: `# Ask for the lap length, then for the laps
`,
      solution: `lap = float(input("Length of one lap in km? "))
laps = int(input("How many laps? "))
print("Distance:", lap * laps, "km")`,
      cases: [{inputs: ['2.5', '3']}, {inputs: ['1.5', '4']}],
      hints: [
        'Use `float()` for the length, because it may have a decimal point, and `int()` for the number of laps. The distance is the length times the laps.',
        'After the two questions, give `print()` three things with commas between them: `print("Distance:", lap * laps, "km")`.'
      ],
      after: 'The length gets `float()` because an answer such as 2.5 has a decimal point, and `int()` would stop the program there. Laps are counted in whole numbers, so `int()` fits them.',
      math: {
        ideas: ['multiply', 'decimals'],
        steps: [
          'With the answers 2.5 and 3: you run the same lap 3 times, so the distance is the lap length times the laps, 2.5 × 3.',
          'Take the whole kilometers first: 2 × 3 = 6.',
          'Then the half kilometers: 0.5 × 3 = 1.5.',
          'Add the two parts: 6 + 1.5 = 7.5. So 2.5 × 3 = 7.5.',
          'A way to check by adding the three laps: 2.5 + 2.5 + 2.5 = 7.5.',
          'The check also tries the answers 1.5 and 4: 1.5 × 4 = 6, shown as `6.0`.',
          'In Python × is written `*`: `lap * laps`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Pocket money per day',
      task: [
        'Write a program that asks how much pocket money you get in a week. It prints how much that is for each of the 7 days, with 2 digits after the point.',
        'When the answer is 10, it prints exactly:',
        '`Per day: 1.43`',
        'The check also tries the answer 21. Then the output must be `Per day: 3.00`, so use `:.2f` in an f-string.'
      ],
      starter: `# Ask for the money of one week, show one day
`,
      solution: `money = float(input("Pocket money per week? "))
print(f"Per day: {money / 7:.2f}")`,
      cases: [{inputs: ['10']}, {inputs: ['21']}],
      hints: [
        'One day is the money of the week divided by 7. To show 2 digits after the point, put the division inside the curly brackets of an f-string, with `:.2f` right after it.',
        'Line 1 is `money = float(input("Pocket money per week? "))`. Line 2 is `print(f"Per day: {money / 7:.2f}")`.'
      ],
      after: 'In `{money / 7:.2f}` the part before the colon is the value and the part after it says how to show it. That is why 3.0 appears as `3.00` and 1.4285714 appears as `1.43`.',
      math: {
        ideas: ['decimals', 'signs'],
        steps: [
          'With the answer 10: a week has 7 days, so one day is the money divided by 7, which is 10 ÷ 7.',
          '7 fits into 10 one time, because 7 × 1 = 7 and 7 × 2 = 14 is too much.',
          'So each day gets 1 whole euro, and 10 - 7 = 3 euros are still left to share.',
          'Those 3 euros shared over 7 days: 3 ÷ 7 = 0.4285... a day. Together that is 1.4285... for each day.',
          'Round to 2 digits: keep 1.42 and look at the next digit. It is 8, and 5 or more rounds up, so the result is 1.43.',
          'With the answer 21: 21 ÷ 7 = 3, because 7 × 3 = 21. With 2 digits after the point it is shown as 3.00.',
          'You do not round by hand. In Python ÷ is `/`, and `:.2f` after the division does the rounding: `{money / 7:.2f}`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'A city trip',
      task: [
        'Plan a city trip. Write a program that asks three questions in this order: the city, the number of nights, and the price of the hotel for one night. The price may have a decimal point.',
        'It prints two lines. The hotel cost is the number of nights times the price, shown with 2 digits after the point. When the answers are Rome, 3 and 65, it prints exactly:',
        '`Trip to Rome: 3 nights`',
        '`Hotel: 195.00 euros`'
      ],
      starter: `# Ask for the city, the nights and the price
`,
      solution: `city = input("Which city? ")
nights = int(input("How many nights? "))
price = float(input("Price for one night? "))
print(f"Trip to {city}: {nights} nights")
print(f"Hotel: {nights * price:.2f} euros")`,
      cases: [{inputs: ['Rome', '3', '65']}, {inputs: ['Paris', '2', '80.5']}],
      hints: [
        'Think about what you do with each answer. The city is only shown, so it stays text. Nights are counted in whole numbers, so use `int()`. The price may have a decimal point, so use `float()`.',
        'The two print lines are `print(f"Trip to {city}: {nights} nights")` and `print(f"Hotel: {nights * price:.2f} euros")`.'
      ],
      after: 'The city stays text because you only show it, and the nights and the price become numbers because you multiply them. `:.2f` comes after the whole multiplication inside the curly brackets, so it shapes the result and not one of the two numbers.',
      math: {
        ideas: ['multiply', 'decimals'],
        steps: [
          'With the answers Rome, 3 and 65: every night costs the same, so the hotel cost is the nights times the price, 3 × 65.',
          'Split 65 into 60 and 5. First the 60: 3 × 60 = 180.',
          'Then the 5: 3 × 5 = 15.',
          'Add the two parts: 180 + 15 = 195. So 3 × 65 = 195.',
          '`:.2f` shows 2 digits after the point. 195 has none, so two zeros are added: `195.00`.',
          'The check also tries the answers Paris, 2 and 80.5: 2 × 80.5 = 161, shown as `161.00`.',
          'In Python × is written `*`: `nights * price`.'
        ]
      }
    }
  ],
  recap: [
    '`input("Question? ")` shows the question, waits for an answer and gives it back.',
    'What `input()` gives back is always text, even when the person types digits.',
    '`int()` turns text into a whole number and `float()` into a decimal number: `age = int(input("Age? "))`.',
    'A forgotten `int()` joins instead of adding: `"3" + "4"` is `"34"`.',
    'In an f-string, `{value:.2f}` shows a number with 2 digits after the point.'
  ]
};
