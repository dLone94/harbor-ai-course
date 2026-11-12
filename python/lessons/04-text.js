export default {
  id: 'text',
  title: 'Working with text',
  goal: 'Join pieces of text, put values into a sentence and pick out single letters.',
  steps: [
    {
      kind: 'learn',
      title: 'Text in a variable',
      text: [
        'So far your variables held numbers. A variable can hold text too. The quotes work the same way as in `print()`: they mark where the text starts and ends.',
        'Programmers call a piece of text a string, because it is a string of characters (letters, digits, spaces and other signs), like beads on a thread. When you meet the word string, think: text.',
        'With numbers, `+` adds. With two texts, `+` joins them into one longer text, and Python adds no space for you. If you want a space between the words, put it there yourself as a small text: `" "`.'
      ],
      code: `first_name = "Mira"
last_name = "Petrova"
print(first_name + last_name)
print(first_name + " " + last_name)`,
      tryIt: 'Put your own names in lines 1 and 2 and run it again.'
    },
    {
      kind: 'predict',
      title: 'Join or add?',
      text: ['Both lines use `+`. Look closely at the quotes.'],
      code: `print("3" + "4")
print(3 + 4)`,
      options: ['7\n7', '3 4\n7', '34\n34', '34\n7'],
      answer: 3,
      why: 'In line 1 the quotes make `"3"` and `"4"` texts, and `+` joins texts, so the 4 is glued behind the 3. In line 2 there are no quotes, so they are numbers and `+` adds them.'
    },
    {
      kind: 'learn',
      title: 'Text and numbers do not mix with +',
      text: [
        'The sign `+` has two jobs: it adds numbers and it joins texts. With one text and one number, Python cannot know which job you want. So it stops with an error.',
        'The command `str()` turns a number into text: `str(9)` gives `"9"`. Now both sides are text and `+` can join them. That is what line 3 does.',
        'Line 4 shows the other way, which you know from the first lesson: commas in `print()`. Commas work with any mix and add the spaces for you. Use `+` when you want to decide about the spaces yourself.'
      ],
      code: `name = "Mira"
age = 9
print(name + " is " + str(age))
print(name, "is", age)`,
      tryIt: 'In line 3, change `str(age)` to `age` and run it. Read the message, then put `str()` back.'
    },
    {
      kind: 'write',
      fix: true,
      title: 'Fix the sentence about Rex',
      task: [
        'This program should show one line:',
        '`Rex has 4 legs`',
        'Press “Run and check” and read the message. Then change line 3 so that it works. Lines 1 and 2 are fine.'
      ],
      starter: `pet = "Rex"
legs = 4
print(pet + " has " + legs + " legs")`,
      solution: `pet = "Rex"
legs = 4
print(pet + " has " + str(legs) + " legs")`,
      hints: [
        'The variable `legs` holds the number 4, and `+` cannot join text with a number. Which command turns a number into text?',
        'Wrap the number in `str()`. Line 3 becomes `print(pet + " has " + str(legs) + " legs")`.'
      ],
      after: 'When you join with `+`, every piece must be text, so a number needs `str()` first. Commas would work here too: `print(pet, "has", legs, "legs")`.'
    },
    {
      kind: 'learn',
      title: 'f-strings: values inside a sentence',
      text: [
        'Joining many pieces with `+` and `str()` gets hard to read. An f-string is a shorter way. Write the letter `f` right before the first quote, and put variable names in curly brackets `{ }` inside the text.',
        'Python replaces each pair of curly brackets with the value of the variable inside it. Numbers need no `str()` here, and you see the spaces exactly as they will appear.',
        'You can also calculate inside the curly brackets. `{age + 1}` shows the result of the sum.'
      ],
      code: `name = "Mira"
age = 9
print(f"Hello {name}, you are {age}.")
print(f"Next year you will be {age + 1}.")`,
      tryIt: 'Remove the `f` before the first quote in line 3 and run it. Without the `f`, Python shows the curly brackets as plain text.'
    },
    {
      kind: 'write',
      title: 'A weather report',
      task: [
        'The two variables are already there. Add two lines that use f-strings to show:',
        '`In Sofia it is 24 degrees.`',
        '`Tomorrow: 27 degrees.`',
        'Tomorrow is 3 degrees warmer than today. Do not type 27 yourself. Calculate it inside the curly brackets.'
      ],
      starter: `city = "Sofia"
degrees = 24
`,
      solution: `city = "Sofia"
degrees = 24
print(f"In {city} it is {degrees} degrees.")
print(f"Tomorrow: {degrees + 3} degrees.")`,
      mustUse: ['f"'],
      hints: [
        'An f-string has an `f` before the first quote, and the variable names go in curly brackets: `print(f"In {city} it is ...")`.',
        'The first line is `print(f"In {city} it is {degrees} degrees.")`. The second is `print(f"Tomorrow: {degrees + 3} degrees.")`.'
      ],
      after: 'An f-string lets you write the sentence the way it should look and drop the values into it. If you change `city` or `degrees` at the top, both sentences follow.'
    },
    {
      kind: 'learn',
      title: 'Capital and small letters',
      text: [
        'Text comes with its own commands. You write them after the text or the variable, with a dot in between: `name.upper()`. The brackets at the end are needed, even when they are empty.',
        '`.upper()` gives the text in capital letters. `.lower()` gives it in small letters. `.title()` gives every word a capital first letter.',
        'These commands do not change the original. They hand you a changed copy, and the last line proves it: `name` is still the same. To keep the copy, save it under a name: `name = name.title()`.'
      ],
      code: `name = "mira PETROVA"
print(name.upper())
print(name.lower())
print(name.title())
print(name)`,
      tryIt: 'Add the line `name = name.title()` above the last line and run it again. Now the last line shows the changed name.'
    },
    {
      kind: 'learn',
      title: 'Counting characters and picking one',
      text: [
        '`len()` counts the characters in a text. Letters, digits, signs and spaces are all characters. That is why `len("ice cream")` is 9 and not 8.',
        'Every character has a position number, also called an index, and counting starts at 0, not at 1. So the first letter is `name[0]` and the second is `name[1]`. The position goes in square brackets right after the name.',
        'There is a shortcut for the last character: `name[-1]`. It works for a text of any length.'
      ],
      code: `name = "Mira"
print(len(name))
print(len("ice cream"))
print(name[0])
print(name[1])
print(name[-1])`,
      tryIt: 'Add the line `print(name[4])` and read the message. The text has 4 characters, so their positions are 0, 1, 2 and 3.'
    },
    {
      kind: 'predict',
      title: 'Three small traps',
      text: ['Three things from this lesson are hidden in this code. Take the lines one at a time.'],
      code: `word = "Good day"
word.upper()
print(word)
print(len(word))
print(word[1])`,
      options: ['GOOD DAY\n8\no', 'Good day\n7\no', 'Good day\n8\no', 'Good day\n8\nG'],
      answer: 2,
      why: 'Line 2 makes a copy in capital letters, but nothing saves it, so `word` stays the same. The text has 8 characters because the space counts. Counting starts at 0, so position 1 is the second character, `o`.'
    },
    {
      kind: 'write',
      title: 'A name badge',
      task: [
        'Somebody typed a name without capital letters. Make a name badge from it. Show these two lines:',
        '`Name: Ada Lovelace`',
        '`Initials: AL`',
        'Initials are the first letters of the names. Build both lines from the two variables. Do not type the name or the letters again.'
      ],
      starter: `first_name = "ada"
last_name = "lovelace"
`,
      solution: `first_name = "ada"
last_name = "lovelace"
first = first_name.title()
last = last_name.title()
print(f"Name: {first} {last}")
print(f"Initials: {first[0]}{last[0]}")`,
      hints: [
        'First save copies with a capital letter: `first = first_name.title()`, and the same for the last name. The first letter of a text is at position 0.',
        'The two lines are `print(f"Name: {first} {last}")` and `print(f"Initials: {first[0]}{last[0]}")`. In the second one the curly brackets touch, so the letters stand side by side.'
      ],
      after: 'You used four things from this lesson together: text in variables, a changed copy from `.title()`, one letter picked with `[0]`, and an f-string to build the lines.'
    }
  ],
  recap: [
    '`+` joins texts and adds no space. `"3" + "4"` is `"34"`, because both are texts.',
    'Text + number is an error. `str(9)` turns the number into text first.',
    'An f-string puts values straight into text: `f"Hello {name}, you are {age}"`.',
    '`.upper()`, `.lower()` and `.title()` give a changed copy. Save it to keep it: `name = name.title()`.',
    '`len(name)` counts the characters, and spaces count too.',
    '`name[0]` is the first character, because counting starts at 0. `name[-1]` is the last one.'
  ]
};
