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
      why: 'Both answers arrive as text: `"3"` and `"4"`. With two texts, `+` joins them, so the output is `34`. To add them as numbers, the program has to turn the texts into numbers first.'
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
      tryIt: 'Run it again and answer the first question with the word nine. Read the message: int() only understands digits.'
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
      why: '`int()` turned the typed text into the number 6, so `amount * 2` is a real multiplication and gives 12. Division with `/` always gives a decimal number, so the second line shows `3.0`.'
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
      after: 'Python gave no error here, because joining two texts is allowed. The program ran and showed a wrong answer. When a sum with typed numbers looks strange, check for a missing `int()` first.'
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
      after: 'The name stayed text and the age became a number with `int()`. For each answer, think about what you will do with it: only show it, or calculate with it.'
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
      after: '`float()` accepts both `4` and `2.5`, and the result is a decimal number. That is why the area is shown as `10.0`. With `int()` the program would stop at the answer 2.5.'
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
      tryIt: 'Run it again with a price of 1.1 and 3 tickets. The first output line shows a tiny error that computers make with decimal numbers. The second line hides it.'
    },
    {
      kind: 'predict',
      title: 'Two digits, always',
      code: `bill = 10
print(f"{bill / 4:.2f}")
print(f"{bill / 3:.2f}")`,
      options: ['2.5\n3.33', '2.50\n3.3333333333333335', '2.50\n3.34', '2.50\n3.33'],
      answer: 3,
      why: '`:.2f` always shows exactly 2 digits after the point. So 2.5 gets a zero and becomes `2.50`, and 3.3333333 is rounded to `3.33`.'
    },
    {
      kind: 'write',
      title: 'Split the bill',
      task: [
        'Write a program that asks for the amount of a restaurant bill and then for the number of people. It prints how much each person pays, with 2 digits after the point.',
        'When the answers are 47 and 3, it prints exactly:',
        '`Each person pays 15.67`',
        'The check also tries the answers 60 and 4. Then the output must be `Each person pays 15.00`, so use `:.2f` in an f-string.'
      ],
      starter: `# Ask for the bill first, then for the number of people
`,
      solution: `bill = float(input("How much is the bill? "))
people = int(input("How many people? "))
print(f"Each person pays {bill / people:.2f}")`,
      cases: [{inputs: ['47', '3']}, {inputs: ['60', '4']}],
      hints: [
        'The bill may have a decimal point, so use `float()` for it. The number of people is a whole number, so use `int()`. One share is `bill / people`.',
        'The last line is `print(f"Each person pays {bill / people:.2f}")`. The division goes inside the curly brackets, and `:.2f` comes right after it.'
      ],
      after: 'This program has the shape of many real programs: ask, calculate, show. In the lesson about numbers, 47 and 3 were fixed in the code. Now the same program works for any bill and any group.'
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
