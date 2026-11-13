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
      why: 'In line 1 the quotes make `"3"` and `"4"` texts, and `+` joins texts, so the 4 is glued behind the 3. In line 2 there are no quotes, so they are numbers and `+` adds them.',
      math: {
        ideas: ['signs'],
        steps: [
          'Line 1 has quotes, so `"3"` and `"4"` are texts. No sum is done. The 4 is glued behind the 3, and that gives `34`.',
          'That `34` is not the amount thirty-four. It is the character 3 with the character 4 next to it.',
          'Line 2 has no quotes, so it is a real sum: 3 + 4 = 7.'
        ]
      }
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
      tryIt: 'Remove the `f` before the first quote in line 3 and run it. Without the `f`, Python shows the curly brackets as plain text.',
      math: {
        ideas: ['signs'],
        steps: [
          'In line 4 the curly brackets hold a sum, `age + 1`. Python works it out before it builds the sentence.',
          '`age` is 9, so the sum is 9 + 1 = 10.',
          'The 10 takes the place of the curly brackets: `Next year you will be 10.`',
          'The variable itself does not change. `age` is still 9, because no line saves a new value under that name.'
        ]
      }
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
      after: 'An f-string lets you write the sentence the way it should look and drop the values into it. If you change `city` or `degrees` at the top, both sentences follow.',
      math: {
        ideas: ['signs'],
        steps: [
          '“3 degrees warmer” means 3 more, so it is a plus sum: the degrees of today plus 3.',
          'Today it is 24 degrees: 24 + 3 = 27.',
          'You can count on from 24, three steps: 25, 26, 27.',
          'In Python the sum goes inside the curly brackets, with the name `degrees` in the place of the 24.'
        ]
      }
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
      tryIt: 'Add the line `print(name[4])` and read the message. The text has 4 characters, so their positions are 0, 1, 2 and 3.',
      math: {
        ideas: ['positions'],
        steps: [
          '`len()` counts every character, one by one. M, i, r, a: that is 4 characters.',
          '“ice cream” has 3 letters in “ice”, then 1 space, then 5 letters in “cream”: 3 + 1 + 5 = 9.',
          'Positions start at 0, so a position is always 1 less than the place in the row. The first letter, M, has position 1 - 1 = 0.',
          'The second letter, i, has position 2 - 1 = 1. So `name[1]` is `i`.',
          'The last of the 4 characters has position 4 - 1 = 3. That is why `name[4]` in the “Try it” does not exist.',
          '`name[-1]` counts from the end: 1 step back from the end is the last letter, `a`.'
        ]
      }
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
      why: 'Line 2 makes a copy in capital letters, but nothing saves it, so `word` stays the same. The text has 8 characters because the space counts. Counting starts at 0, so position 1 is the second character, `o`.',
      math: {
        ideas: ['positions'],
        steps: [
          'Count the characters of “Good day”: “Good” has 4 letters, the space is 1 character and “day” has 3 letters.',
          'Add them: 4 + 1 + 3 = 8. So `len(word)` is 8. Forgetting the space gives 4 + 3 = 7, and that is wrong.',
          'Positions start at 0: G has position 0 and the first o has position 1. So `word[1]` is `o`.',
          'The rule: a position is 1 less than the place in the row. The second character has position 2 - 1 = 1.'
        ]
      }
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
    },
    {
      kind: 'write',
      practice: true,
      title: 'Join two words',
      task: [
        'Make two variables: `color` with the text `"red"` and `animal` with the text `"panda"`. Join them with `+` and show:',
        '`red panda`',
        'Remember the space between the two words.'
      ],
      starter: `# Join the color and the animal, with a space between
`,
      solution: `color = "red"
animal = "panda"
print(color + " " + animal)`,
      mustUse: ['color', 'animal', '+'],
      hints: [
        'Text in a variable needs quotes: `color = "red"`. When you join with `+`, Python adds no space, so the space is a small text of its own: `" "`.',
        'After the two variables, write `print(color + " " + animal)`.'
      ],
      after: 'In `color + " " + animal` the `+` glues three texts together: the color, a space and the animal. The names have no quotes, so Python uses their values, and the space has quotes, because it is text you typed yourself.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'How long is the song?',
      task: [
        'Make a variable `song` with the text `"Yesterday"` and a variable `minutes` with the number 2. Join the pieces to show:',
        '`Yesterday lasts 2 minutes`',
        'Use `+` and `str()` this time, not commas.'
      ],
      starter: `# Join text and a number with + and str()
`,
      solution: `song = "Yesterday"
minutes = 2
print(song + " lasts " + str(minutes) + " minutes")`,
      mustUse: ['str', '+'],
      hints: [
        '`+` can only join text with text. The variable `minutes` holds a number, so turn it into text first with `str(minutes)`.',
        'The last line is `print(song + " lasts " + str(minutes) + " minutes")`. The spaces are inside the quotes.'
      ],
      after: '`str(minutes)` turns the number 2 into the text `"2"`, and then `+` can join it with the other texts. The spaces are typed inside `" lasts "` and `" minutes"`, because `+` never adds a space.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Points in a game',
      task: [
        'A player called Nia has 40 points in a game. Make a variable `player` with the text `"Nia"` and a variable `points` with the number 40. Then use f-strings to show:',
        '`Nia has 40 points.`',
        '`Double points: 80.`',
        'Do not type 80 yourself. Calculate it inside the curly brackets.'
      ],
      starter: `# Show the player and the points with f-strings
`,
      solution: `player = "Nia"
points = 40
print(f"{player} has {points} points.")
print(f"Double points: {points * 2}.")`,
      mustUse: ['f"', 'player', 'points'],
      hints: [
        'Start with `player = "Nia"` and `points = 40`. An f-string has an `f` before the first quote, and the names go in curly brackets.',
        'The two lines are `print(f"{player} has {points} points.")` and `print(f"Double points: {points * 2}.")`.'
      ],
      after: 'The `f` before the quote tells Python to look for curly brackets in the text and to put values in their place. Inside `{points * 2}` Python calculates first and then drops the result into the sentence.',
      math: {
        ideas: ['multiply'],
        steps: [
          'Double means the same amount 2 times: 40 points, taken twice.',
          'Written out as adding: 40 + 40 = 80. So 40 × 2 = 80.',
          'In Python, times is `*`. The sum goes inside the curly brackets, with the name `points` in the place of the 40.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'A team banner',
      task: [
        'Make a variable `team` with the text `"blue tigers"`, in small letters. Then show three lines made from that variable: the name in capital letters, the name with a capital first letter in every word, and the number of characters in it.',
        '`BLUE TIGERS`',
        '`Blue Tigers`',
        '`Characters: 11`'
      ],
      starter: `# Show the team name in three ways
`,
      solution: `team = "blue tigers"
print(team.upper())
print(team.title())
print("Characters:", len(team))`,
      mustUse: ['team', 'upper', 'title', 'len'],
      hints: [
        '`.upper()` and `.title()` come after the variable, with a dot: `team.upper()`. `len()` goes around it: `len(team)`.',
        'After `team = "blue tigers"`, the lines are `print(team.upper())`, `print(team.title())` and `print("Characters:", len(team))`.'
      ],
      after: '`team.upper()` and `team.title()` each hand back a changed copy for `print()` to show, and `team` itself stays in small letters. `len(team)` gives 11 and not 10, because the space is a character too.',
      math: {
        ideas: ['positions'],
        steps: [
          '`len()` counts every character, and a space is a character too.',
          '“blue” has 4 letters, then comes 1 space, and “tigers” has 6 letters.',
          'Add them: 4 + 1 + 6 = 11. Without the space it would be 4 + 6 = 10, and that is the mistake to watch for.',
          'You do not type the 11 yourself. `len(team)` does the counting for you.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'A luggage tag',
      task: [
        'You fly to Lisbon and your bag needs a tag. Make a variable `city` with the text `"lisbon"`, in small letters. Then show these two lines, built from the variable:',
        '`City: Lisbon`',
        '`Code: LN6`',
        'The code is the first and the last letter of the city in capital letters, followed by the number of letters. Do not type the letters or the 6 yourself.'
      ],
      starter: `# Make a luggage tag from the name of the city
`,
      solution: `city = "lisbon"
code = city[0] + city[-1]
print(f"City: {city.title()}")
print(f"Code: {code.upper()}{len(city)}")`,
      mustUse: ['[0]', 'len'],
      hints: [
        'The first letter is `city[0]` and the last is `city[-1]`. Join the two and save them: `code = city[0] + city[-1]`. Then `code.upper()` gives capital letters and `len(city)` counts the letters.',
        'The two lines are `print(f"City: {city.title()}")` and `print(f"Code: {code.upper()}{len(city)}")`.'
      ],
      after: '`city[0]` and `city[-1]` pick the first and the last letter whatever the city is, so the same lines make a tag for any name. In the last line the two pairs of curly brackets touch, so the letters and the number stand side by side with no space.',
      math: {
        ideas: ['positions'],
        steps: [
          'Count the letters of “lisbon”: l, i, s, b, o, n. That is 6 letters, and that is what `len(city)` gives.',
          'The first letter stands in place 1. Positions start at 0, so its position is 1 - 1 = 0.',
          'The last letter stands in place 6, so its position is 6 - 1 = 5. The shortcut `[-1]` finds it without any counting.',
          'So the code is the letters l and n as capital letters, followed by the 6: `LN6`.'
        ]
      }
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
