// Math help for the Python course. Many learners are unsure about math, and code with numbers in it
// should not stop them. Each idea below is explained in plain words with small numbers. A step of a
// lesson names the ideas it needs (`math.ideas`) and can add the calculation of that very task,
// worked out in small steps (`math.steps`), so that only the Python is left to do.
// In texts, `backticks` mark code. Sums use the signs people write by hand (× and ÷); the Python sign is named next to them.
export const MATH = {
  signs: {
    title: 'Plus, minus, times, divided by',
    text: [
      'There are four basic sums. Plus puts amounts together, minus takes an amount away, times repeats an amount, and divided by shares an amount out in equal parts.',
      'On paper, times is written × and divided by is written ÷. A keyboard has no such keys, so Python uses `*` for times and `/` for divided by. Plus `+` and minus `-` stay the same.'
    ],
    example: ['8 + 2 = 10', '8 - 2 = 6', '8 × 2 = 16, in Python `8 * 2`', '8 ÷ 2 = 4, in Python `8 / 2`']
  },
  multiply: {
    title: 'Times means: the same amount, several times',
    text: [
      'Multiplying is a short way of adding the same number again and again. 3 × 4 means: take 4 three times.',
      'It is useful whenever something is the same for each item: 3 tickets that each cost 4 euros, 7 days with 24 hours each.'
    ],
    example: ['3 × 4 = 4 + 4 + 4 = 12', '2 × 5 = 5 + 5 = 10']
  },
  order: {
    title: 'Which part is worked out first',
    text: [
      'When a sum has several signs, it is not done from left to right. Times and divided by are done first. Plus and minus come after that.',
      'Brackets change this: whatever stands in brackets is done before everything else. When you are not sure, put brackets around the part you want first. Extra brackets never hurt.'
    ],
    example: ['1 + 2 × 5: first 2 × 5 = 10, then 1 + 10 = 11', '(1 + 2) × 5: first 1 + 2 = 3, then 3 × 5 = 15']
  },
  sharing: {
    title: 'Whole groups, and what is left over',
    text: [
      'Sometimes a division does not come out even. Share 17 sweets between 5 children: each child gets 3 sweets, because 5 × 3 = 15. Then 17 - 15 = 2 sweets are left over.',
      'Python has a sign for each of the two answers. `17 // 5` gives the whole part, 3. `17 % 5` gives what is left over, 2. The left-over part is also called the remainder.',
      'To find them by hand: count how many times the small number fits into the big one without going over. Multiply back, and subtract to see what is left.'
    ],
    example: ['17 // 5: 5 fits 3 times, because 5 × 3 = 15 and 5 × 4 = 20 is too much', '17 % 5: 17 - 15 = 2 is left over', '20 % 5 = 0, because 5 fits exactly 4 times and nothing is left']
  },
  power: {
    title: 'To the power of',
    text: ['A power multiplies a number by itself. The small second number says how many times the first number appears. In Python it is written with two stars: `2 ** 3`.'],
    example: ['2 ** 3 = 2 × 2 × 2 = 8', '5 ** 2 = 5 × 5 = 25']
  },
  decimals: {
    title: 'Numbers with a point, and rounding',
    text: [
      'A number with a decimal point stands between two whole numbers: 2.5 is halfway between 2 and 3. The digits after the point are tenths, hundredths and so on. Python writes the point as a dot, never as a comma.',
      'Rounding shortens a number to the nearest neat value. Look at the first digit you cut off: 5 or more rounds up, 4 or less rounds down. `round(3.14159, 2)` keeps 2 digits after the point.',
      'Dividing with `/` always gives a number with a point in Python, even when it comes out even: `8 / 2` is `4.0`.'
    ],
    example: ['15.666... rounded to 2 digits is 15.67, because the next digit is 6', '3.333... rounded to 2 digits is 3.33, because the next digit is 3', '7.8 rounded to a whole number is 8']
  },
  average: {
    title: 'The average',
    text: [
      'The average is the one number that stands for a whole group of numbers. Think of pouring everything into one pot and sharing it out equally.',
      'It takes two steps. First add all the numbers. Then divide that sum by how many numbers there are.',
      'In Python the sum needs brackets, or a variable of its own, because dividing is done before adding.'
    ],
    example: ['The average of 4, 8 and 9:', 'Add them: 4 + 8 + 9 = 21', 'There are 3 numbers', 'Divide: 21 ÷ 3 = 7']
  },
  percent: {
    title: 'Percent',
    text: [
      'Percent means “out of 100”. 20 percent of something is 20 parts when the whole is cut into 100 equal parts.',
      'To find a percent of an amount: multiply the amount by the percent, then divide by 100. To add a percent on top, work out that part first and then add it to the amount.'
    ],
    example: ['20 percent of 50: 50 × 20 = 1000, then 1000 ÷ 100 = 10', '50 plus 20 percent: 50 + 10 = 60', '10 percent of 30: 30 × 10 ÷ 100 = 3']
  },
  area: {
    title: 'The area of a rectangle',
    text: ['The area says how much flat space something covers. For a rectangle, such as a wall or a floor, multiply the width by the height. Picture rows of squares: 4 squares in each row, 3 rows.'],
    example: ['A wall 4 wide and 3 high: 4 × 3 = 12', 'A wall 4 wide and 2.5 high: 4 × 2.5 = 10']
  },
  compare: {
    title: 'Bigger, smaller, “or more”',
    text: [
      'Comparing asks a yes-or-no question about two numbers. `>` means bigger than, `<` means smaller than. The open side of the sign points at the bigger number.',
      'Watch the words “or more” and “at least”: they include the number itself, so they need `>=`. “18 or more” is `age >= 18`, and 18 itself counts. “More than 18” is `age > 18`, and 18 does not count.',
      'The same goes for “or less” and “at most”, written `<=`.'
    ],
    example: ['18 >= 18 is True, 17 >= 18 is False', '18 > 18 is False, 19 > 18 is True', '5 <= 10 is True']
  },
  even: {
    title: 'Even and odd numbers',
    text: ['An even number can be split into two equal whole parts: 2, 4, 6, 8, 10. An odd number has one left over: 1, 3, 5, 7. So divide by 2 and look at what is left. In Python: `number % 2 == 0` is True for even numbers.'],
    example: ['8 % 2 = 0, so 8 is even', '7 % 2 = 1, so 7 is odd']
  },
  total: {
    title: 'Adding up as you go, and counting',
    text: [
      'To add many numbers, people keep a running total: start at 0, then add one number at a time and remember the new total each time. In Python one such step is written `total += price`.',
      'Counting works the same way, but you add 1 each time instead of the number itself: `count += 1`.'
    ],
    example: ['Prices 3, 8 and 2:', 'Start: 0', '0 + 3 = 3', '3 + 8 = 11', '11 + 2 = 13']
  },
  units: {
    title: 'Changing units',
    text: [
      'Units come in fixed packs: 60 minutes in an hour, 60 seconds in a minute, 24 hours in a day, 7 days in a week, 100 cents in a euro.',
      'From a big unit to a small one, multiply by the size of the pack: 2 hours is 2 × 60 = 120 minutes. From a small unit to a big one, divide, and what is left over stays in the small unit.'
    ],
    example: ['135 minutes: 60 fits 2 times (2 × 60 = 120), so 2 hours', '135 - 120 = 15 minutes are left', '3 hours = 3 × 60 = 180 minutes']
  },
  difference: {
    title: 'How much is left, how much more',
    text: ['Subtracting answers two kinds of questions. “How much is left?”: take what you used away from what you had. “How much more?”: take the smaller number away from the bigger one.'],
    example: ['You pay 14 with a 20 euro note: 20 - 14 = 6 comes back', 'Team A has 5 goals and team B has 3: 5 - 3 = 2 more']
  },
  positions: {
    title: 'Counting characters, and positions that start at 0',
    text: [
      '`len()` counts every character of a text: letters, digits, signs and also the spaces between words. Count them one by one with a finger and you get the same number.',
      'A position says where a character stands. Python starts counting positions at 0, not at 1. So the position is always one less than the place you would say out loud: the 1st character is at position 0, the 2nd at position 1.',
      'The last position is therefore one less than the count. A text of 4 characters has the positions 0, 1, 2 and 3.'
    ],
    example: ['"Mira" has 4 characters: M, i, r, a', 'Positions: M is 0, i is 1, r is 2, a is 3', 'The last position: 4 - 1 = 3', '"ice cream" has 9 characters: 3 + 1 + 5 = 9, the space counts']
  },
  range: {
    title: 'Which numbers range() gives',
    text: [
      '`range(5)` counts five numbers, but it starts at 0, so they are 0, 1, 2, 3 and 4. The number in the brackets says how many numbers you get. It is not the last one.',
      'With two numbers, `range(1, 6)` starts at the first and stops just before the second: 1, 2, 3, 4, 5. To end at a certain number, write one more than it: to end at 10, write 11.'
    ],
    example: ['range(3) gives 0, 1, 2: that is 3 numbers', 'range(1, 4) gives 1, 2, 3: it stops before 4', 'To get 1 up to 10: range(1, 11), because 10 + 1 = 11']
  },
  formula: {
    title: 'Following a formula',
    text: ['A formula is a recipe for a calculation: it tells you which sums to do and in which order. You do not need to know why it works. Put your number in the place of the name, and do the steps one at a time.'],
    example: ['Formula: fahrenheit = celsius × 9 ÷ 5 + 32', 'For 20 degrees: 20 × 9 = 180', '180 ÷ 5 = 36', '36 + 32 = 68']
  }
};

// The ideas and worked steps of one step of a lesson, with unknown ideas left out: {ideas: [{id, ...}], steps: [...]}.
export function mathOf(step) {
  const ideas = (step?.math?.ideas || []).filter((id) => MATH[id]).map((id) => ({id, ...MATH[id]}));
  const steps = step?.math?.steps || [];
  return ideas.length || steps.length ? {ideas, steps} : null;
}

// Every sum written out in a help text, such as "2 × 60 = 120": [{sum, result}]. Used by the tests to prove the help itself.
export function sumsIn(text) {
  const found = [];
  for (const match of String(text).replace(/`/g, '').matchAll(/(?<![\w.])((?:\(?-?\d+(?:\.\d+)?\)?\s*(?:\*\*|\/\/|[+\-×÷*/%])\s*)+\(?-?\d+(?:\.\d+)?\)?)\s*=\s*(-?\d+(?:\.\d+)?)(?![\d.]*\.\.)(?!\s*(?:\*\*|\/\/|[+\-×÷*/%]))/g)) {
    // A sum that sits inside a sentence's own brackets, like "(2 × 60 = 120)", loses the bracket that is not part of it.
    let sum = match[1].trim();
    const open = (text) => text.split('(').length - text.split(')').length;
    while (open(sum) > 0 && sum.startsWith('(')) sum = sum.slice(1).trim();
    while (open(sum) < 0 && sum.endsWith(')')) sum = sum.slice(0, -1).trim();
    found.push({sum, result: Number(match[2])});
  }
  return found;
}
