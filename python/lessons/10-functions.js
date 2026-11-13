export default {
  id: 'functions',
  title: 'Functions: your own instructions',
  goal: 'Write your own functions with def, give them values and get results back with return.',
  steps: [
    {
      kind: 'learn',
      title: 'Write a recipe, then use it',
      text: [
        'You already use functions that come with Python: `print()`, `len()`, `round()`. A function is a group of lines with a name. Now you will make your own.',
        'A function works like a recipe. `def greet():` and the pushed-in lines under it write the recipe down. Writing a recipe does not cook anything: Python only remembers these lines under the name `greet` and shows nothing yet.',
        '`greet()` with brackets uses the recipe. Python jumps into the function, runs its lines and comes back to where it was. Programmers say that you “call” the function, and you can call it as often as you like.'
      ],
      code: `def greet():
    print("Hello!")
    print("Nice to see you.")

print("Start")
greet()
greet()
print("End")`,
      tryIt: 'Press “Step through it” and watch Python jump into the function and back, two times. Then add a third `greet()` line.'
    },
    {
      kind: 'predict',
      title: 'Which line prints first?',
      text: ['Remember: the `def` lines only write the recipes down. Something is shown only when a function is called.'],
      code: `def say_morning():
    print("Good morning")

def say_night():
    print("Good night")

say_night()
say_morning()
say_night()`,
      options: [
        'Good night\nGood morning\nGood night',
        'Good morning\nGood night',
        'Good morning\nGood night\nGood night\nGood morning\nGood night',
        'Good morning\nGood night\nGood morning'
      ],
      answer: 0,
      why: 'The two `def` blocks print nothing. They only teach Python the two functions. The output follows the order of the three calls at the bottom, not the order in which the functions were written.'
    },
    {
      kind: 'learn',
      title: 'Giving a function something to work with',
      text: [
        'A recipe is more useful when it works for different things. A name inside the brackets of `def`, like `name` in `def greet(name):`, is a parameter: a variable that gets its value when the function is called.',
        'The value you put into the call, like `"Ana"` in `greet("Ana")`, is called an argument. Python saves it under the parameter name, runs the function, and forgets it again at the end.',
        'A function can have several parameters with commas between them. The arguments are matched in order: in `show_age("Ana", 12)` the first one goes to `name` and the second one to `age`.'
      ],
      code: `def greet(name):
    print(f"Hello, {name}!")

def show_age(name, age):
    print(name, "is", age, "years old")

greet("Ana")
greet("Ben")
show_age("Ana", 12)`,
      tryIt: 'Call `greet` with your own name. Then step through it and look at the Memory box while Python is inside the function.'
    },
    {
      kind: 'learn',
      title: 'return hands a result back',
      text: [
        'So far your functions only showed something with `print`. Often you want a function to work something out and give you the result, so that the program can keep using it.',
        '`return` does that. It ends the function and hands a value back to the line that called it. Python puts the value in the place of the call, so `room = rectangle_area(3, 4)` becomes `room = 12`.',
        'This is not the same as `print`. `print` only shows a value on the screen. `return` gives the value to your program, which can save it in a variable or calculate with it.',
        'Notice the variable `area`. It is made inside the function and lives only there: when the function ends, it is gone. `return` is the way to get a result out of a function.'
      ],
      code: `def rectangle_area(width, height):
    area = width * height
    return area

room = rectangle_area(3, 4)
hall = rectangle_area(2, 5)
print(room)
print("Both rooms:", room + hall)`,
      tryIt: 'Add `print(area)` as the last line and run it. Python does not know `area` outside the function.',
      math: {
        ideas: ['area', 'multiply'],
        steps: [
          'The function multiplies the width by the height. That gives the area of a rectangle, such as the floor of a room.',
          'First call, `rectangle_area(3, 4)`: `width` is 3 and `height` is 4. 3 × 4 = 12, so `room` is 12.',
          'Second call, `rectangle_area(2, 5)`: `width` is 2 and `height` is 5. 2 × 5 = 10, so `hall` is 10.',
          'The last line adds the two results: 12 + 10 = 22.',
          'In Python × is written `*`, so the function says `width * height`.'
        ]
      }
    },
    {
      kind: 'write',
      title: 'Write the function double',
      task: [
        'Write a function named `double` with one parameter `n`. It returns twice that number.',
        'Write only the function. The page adds two lines after your code that call it and print what it gives back. The output should be:',
        '`8`',
        '`20`',
        'Do not use `print` inside the function. Use `return`.'
      ],
      starter: `# Write the function double here
`,
      solution: `def double(n):
    return n * 2`,
      tests: `print(double(4))
print(double(10))`,
      mustUse: ['def', 'return'],
      hints: [
        'The first line is `def double(n):`. Do not forget the colon. The line under it is pushed in and starts with `return`.',
        'The whole function is two lines: `def double(n):` and under it, pushed in by 4 spaces, `return n * 2`.'
      ],
      after: 'Your function works for any number, not only for 4 and 10. Write it once, use it as often as you like.',
      math: {
        ideas: ['multiply'],
        steps: [
          '“Twice” a number means the number times 2.',
          'First test, `double(4)`: `n` is 4. 4 × 2 = 8.',
          'Second test, `double(10)`: `n` is 10. 10 × 2 = 20.',
          'In Python × is written `*`. Inside the function you do not know the number yet, so the name `n` stands in its place.'
        ]
      }
    },
    {
      kind: 'predict',
      title: 'print or return?',
      text: [
        'A function that has no `return` still hands something back: the special value `None`. It means “nothing”.',
        'One of these two functions shows the result. The other one returns it. Both are called inside `print()`.'
      ],
      code: `def get_double(n):
    return n * 2

def show_double(n):
    print(n * 2)

print(get_double(5))
print(show_double(5))`,
      options: ['10\n10', '10\nNone', '10\n10\nNone', '10\nNone\n10'],
      answer: 2,
      why: 'The first call returns 10, and `print` shows it. The second call shows 10 by itself, from inside the function. But it returns nothing, so the `print` around it has only `None` to show.',
      math: {
        ideas: ['multiply'],
        steps: [
          'Both functions work out the same sum. `n` is 5, and `n * 2` is 5 times 2: 5 × 2 = 10.',
          '`get_double(5)` hands the 10 back, and the `print` around it shows it. That is the first line.',
          '`show_double(5)` shows the 10 itself, from inside the function. That is the second line.',
          'It hands nothing back, so the `print` around it has no number to show and prints `None`.'
        ]
      }
    },
    {
      kind: 'write',
      fix: true,
      title: 'Fix the function that gives None',
      task: [
        'This function should return the average of a list of numbers. The two lines that the page adds after it should print:',
        '`7.0`',
        '`15.0`',
        'Press “Run and check”. Both lines print `None`. The calculation is right, so what is missing?'
      ],
      starter: `def average(numbers):
    total = sum(numbers)
    result = total / len(numbers)`,
      solution: `def average(numbers):
    total = sum(numbers)
    result = total / len(numbers)
    return result`,
      tests: `print(average([4, 8, 9]))
print(average([10, 20]))`,
      mustUse: ['def', 'return'],
      hints: [
        'The function works out `result`, but `result` lives only inside the function. How does a value get out of a function?',
        'Add a last line inside the function, pushed in like the lines above it: `return result`.'
      ],
      after: 'When you see `None` where you expected a value, check the function first: a `return` is probably missing. A result that stays inside the function is lost when the function ends.',
      math: {
        ideas: ['average', 'decimals'],
        steps: [
          'The average takes two steps: add all the numbers, then divide the sum by how many numbers there are.',
          'First test, `[4, 8, 9]`: `sum(numbers)` adds them. 4 + 8 + 9 = 21.',
          '`len(numbers)` counts them: there are 3. Divide the sum by 3: 21 ÷ 3 = 7.',
          'Second test, `[10, 20]`: 10 + 20 = 30. There are 2 numbers, so 30 ÷ 2 = 15.',
          'Dividing with `/` always gives a number with a point in Python, so the results are `7.0` and `15.0`.',
          'So the sums in the function are right. Only the way out of the function is missing.'
        ]
      }
    },
    {
      kind: 'write',
      title: 'Adult or not?',
      task: [
        'Write a function `is_adult` with one parameter `age`. It returns `True` if the age is 18 or more, and `False` if it is less.',
        'Write only the function. The page adds three lines after your code that test it with the ages 18, 12 and 40. The output should be:',
        '`True`',
        '`False`',
        '`True`'
      ],
      starter: `# Write the function is_adult here
`,
      solution: `def is_adult(age):
    return age >= 18`,
      tests: `print(is_adult(18))
print(is_adult(12))
print(is_adult(40))`,
      mustUse: ['def', 'return'],
      hints: [
        'Inside the function you can use `if age >= 18:` with `return True` under it, and `else:` with `return False` under it. A function may have more than one `return`. It ends at the first one it reaches.',
        'There is a shorter way. The comparison `age >= 18` is already True or False, so you can return it directly: `return age >= 18`.'
      ],
      after: 'A function that answers a yes or no question returns `True` or `False`. You can use it right inside an `if`, like `if is_adult(age):`.',
      math: {
        ideas: ['compare'],
        steps: [
          '“18 or more” includes 18 itself. In Python that is the sign `>=`.',
          'First test, age 18: 18 is “18 or more”, because 18 itself counts. The result is True.',
          'Second test, age 12: 12 is less than 18. The result is False.',
          'Third test, age 40: 40 is more than 18. The result is True.',
          'With `>` alone, the first test would give False, because 18 is not more than 18.'
        ]
      }
    },
    {
      kind: 'learn',
      title: 'A default value for a parameter',
      text: [
        'Sometimes a parameter has the same value almost every time. Then you can give it a default value in the `def` line: `greeting="Hello"`. A default is the value that is used when the call does not give one.',
        'So `greet("Ana")` uses `"Hello"`, and `greet("Ben", "Good evening")` uses the greeting from the call. Parameters with a default value come last in the brackets.',
        'Look at `welcome` too: it calls `greet`, a function you wrote yourself. A function can use any other function. This is how big programs are built from small pieces.'
      ],
      code: `def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

def welcome(name):
    print(greet(name))
    print("Come in.")

print(greet("Ana"))
print(greet("Ben", "Good evening"))
welcome("Cleo")`,
      tryIt: 'Change the default from `"Hello"` to `"Hi"` and see which lines of the output change.'
    },
    {
      kind: 'write',
      title: 'Price with tax',
      task: [
        'Write a function `price_with_tax` with two parameters: `price` and `percent`. The parameter `percent` has the default value 20.',
        'The function adds the tax to the price and returns the new price, rounded with `round()` to 2 digits after the point. The tax is `price * percent / 100`.',
        'Write only the function. The page adds three lines after your code that test it. The output should be:',
        '`60.0`',
        '`55.0`',
        '`23.99`'
      ],
      starter: `# Write the function price_with_tax here
`,
      solution: `def price_with_tax(price, percent=20):
    total = price + price * percent / 100
    return round(total, 2)`,
      tests: `print(price_with_tax(50))
print(price_with_tax(50, 10))
print(price_with_tax(19.99))`,
      mustUse: ['def', 'return'],
      hints: [
        'The first line is `def price_with_tax(price, percent=20):`. Inside, work out the new price first: `total = price + price * percent / 100`.',
        'The last line of the function rounds and returns the result: `return round(total, 2)`. Here your function uses another function, `round`.'
      ],
      after: 'The first test gives only the price, so the default of 20 percent is used. The second test gives its own percent. One function now handles every price and every tax.',
      math: {
        ideas: ['percent', 'decimals', 'order'],
        steps: [
          'Percent means “out of 100”. The tax is the price times the percent, divided by 100. Then add the tax to the price.',
          'First test, price 50. No percent is given, so the default 20 is used: 50 × 20 = 1000, then 1000 ÷ 100 = 10. With tax: 50 + 10 = 60.',
          'Second test, price 50 and 10 percent: 50 × 10 = 500, then 500 ÷ 100 = 5. With tax: 50 + 5 = 55.',
          'Third test, price 19.99 and the default 20 percent: 19.99 × 20 = 399.8, then 399.8 ÷ 100 = 3.998.',
          'With tax: 19.99 + 3.998 = 23.988. Rounded to 2 digits after the point it is 23.99, because the next digit is 8, and 5 or more rounds up.',
          'Dividing gives a number with a point, so the first two results are shown as `60.0` and `55.0`.',
          'In Python × is `*` and ÷ is `/`. Times and divided by are done before plus, so `price + price * percent / 100` needs no brackets.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Write the function square',
      task: [
        'Write a function named `square` with one parameter `n`. It returns the number multiplied by itself.',
        'Write only the function. The page adds two lines after your code that call it and print what it gives back. The output should be:',
        '`9`',
        '`100`'
      ],
      starter: `# Write the function square here
`,
      solution: `def square(n):
    return n * n`,
      tests: `print(square(3))
print(square(10))`,
      mustUse: ['def', 'return'],
      hints: [
        'The first line is `def square(n):`. The line under it is pushed in and starts with `return`.',
        'The whole function is two lines: `def square(n):` and under it, pushed in by 4 spaces, `return n * n`.'
      ],
      after: '`def square(n):` gives the recipe a name and one parameter. `return n * n` hands the result back to the line that called the function, which is why `print(square(3))` has a 9 to show.',
      math: {
        ideas: ['multiply', 'power'],
        steps: [
          '“Multiplied by itself” means the number times the same number.',
          'First test, `square(3)`: `n` is 3. 3 × 3 = 9.',
          'Second test, `square(10)`: `n` is 10. 10 × 10 = 100.',
          'In Python × is written `*`. In the function, the name `n` stands in the place of the number, on both sides of the sign.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'A function that shouts',
      task: [
        'Write a function `shout` with one parameter `word`. It returns the same text in capital letters, with `"!"` joined to the end.',
        'Write only the function. The page adds two lines after your code that test it. The output should be:',
        '`GOAL!`',
        '`WE WON!`'
      ],
      starter: `# Write the function shout here
`,
      solution: `def shout(word):
    return word.upper() + "!"`,
      tests: `print(shout("goal"))
print(shout("we won"))`,
      mustUse: ['def', 'return'],
      hints: [
        '`.upper()` gives a text in capital letters, and `+` joins two texts. Do both in the `return` line.',
        'The function is `def shout(word):` and under it, pushed in, `return word.upper() + "!"`.'
      ],
      after: '`word` gets its value from the call, so `word.upper() + "!"` works for any text. The function returns the new text and does not print it, so the line that called it decides what happens with it.'
    },
    {
      kind: 'write',
      practice: true,
      title: 'Hours and minutes as minutes',
      task: [
        'Write a function `total_minutes` with two parameters: `hours` and `minutes`. It returns the whole time in minutes. One hour has 60 minutes.',
        'Write only the function. The page adds three lines after your code that test it, and the last one adds two results together. The output should be:',
        '`90`',
        '`125`',
        '`105`'
      ],
      starter: `# Write the function total_minutes here
`,
      solution: `def total_minutes(hours, minutes):
    return hours * 60 + minutes`,
      tests: `print(total_minutes(1, 30))
print(total_minutes(2, 5))
print(total_minutes(0, 45) + total_minutes(1, 0))`,
      mustUse: ['def', 'return'],
      hints: [
        'Two parameters stand in the brackets of `def` with a comma between them. The arguments are matched in order: the first one goes to `hours` and the second one to `minutes`.',
        'The function is `def total_minutes(hours, minutes):` and under it, pushed in, `return hours * 60 + minutes`.'
      ],
      after: 'The arguments are matched in order, so in `total_minutes(1, 30)` the 1 goes to `hours` and the 30 to `minutes`. The last test adds two results, and that only works because `return` hands a number back: a function that only prints would hand back `None`.',
      math: {
        ideas: ['units', 'order', 'multiply'],
        steps: [
          'One hour has 60 minutes. So turn the hours into minutes with times 60, then add the minutes you already have.',
          'First test, 1 hour and 30 minutes: 1 × 60 = 60, then 60 + 30 = 90.',
          'Second test, 2 hours and 5 minutes: 2 × 60 = 120, then 120 + 5 = 125.',
          'Third test, first call, 0 hours and 45 minutes: 0 × 60 = 0, then 0 + 45 = 45.',
          'Third test, second call, 1 hour and 0 minutes: 1 × 60 = 60, then 60 + 0 = 60.',
          'The third test adds its two results: 45 + 60 = 105.',
          'In Python × is `*`. Times is done before plus, so `hours * 60 + minutes` needs no brackets.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Pasta for everyone',
      task: [
        'Write a function `pasta_grams` with two parameters: `people` and `per_person`. The parameter `per_person` has the default value 100.',
        'The function returns how many grams of pasta to cook: the number of people times the grams for one person.',
        'Write only the function. The page adds three lines after your code that test it. The output should be:',
        '`400`',
        '`500`',
        '`100`'
      ],
      starter: `# Write the function pasta_grams here
`,
      solution: `def pasta_grams(people, per_person=100):
    return people * per_person`,
      tests: `print(pasta_grams(4))
print(pasta_grams(4, 125))
print(pasta_grams(1))`,
      mustUse: ['def', 'return'],
      hints: [
        'A default value is written in the `def` line with `=`, like this: `per_person=100`. The parameter with the default comes last in the brackets.',
        'The function is `def pasta_grams(people, per_person=100):` and under it, pushed in, `return people * per_person`.'
      ],
      after: '`per_person=100` in the `def` line is the value that is used when a call gives only one argument, as in `pasta_grams(4)`. The call `pasta_grams(4, 125)` gives its own value, and that one wins over the default.',
      math: {
        ideas: ['multiply'],
        steps: [
          'Every person gets the same amount, so multiply: the number of people times the grams for one person.',
          'First test, 4 people. No second value is given, so the default 100 is used: 4 × 100 = 400.',
          'Second test, 4 people and 125 grams each: 4 × 125 = 500. Check by adding 125 four times: 125 + 125 + 125 + 125 = 500.',
          'Third test, 1 person and the default 100: 1 × 100 = 100.',
          'In Python × is written `*`.'
        ]
      }
    },
    {
      kind: 'write',
      practice: true,
      title: 'Points for a football team',
      task: [
        'A football team gets 3 points for a win, 1 point for a draw and 0 points for a loss. Write a function `points` with one parameter `results`: a list of texts like `"win"`, `"draw"` and `"loss"`.',
        'The function goes through the list, adds up the points and returns the total. The page adds three lines after your code that test it. The output should be:',
        '`4`',
        '`10`',
        '`0`'
      ],
      starter: `# Write the function points here
`,
      solution: `def points(results):
    total = 0
    for result in results:
        if result == "win":
            total += 3
        elif result == "draw":
            total += 1
    return total`,
      tests: `print(points(["win", "draw", "loss"]))
print(points(["win", "win", "draw", "win"]))
print(points(["loss", "loss"]))`,
      mustUse: ['def', 'return'],
      hints: [
        'Inside the function, use the running total pattern: `total = 0`, then a `for` loop over `results` with an `if` for `"win"` and an `elif` for `"draw"`. The `return` comes after the loop.',
        'Under `def points(results):` write `total = 0` and `for result in results:`. Inside the loop: `if result == "win":` with `total += 3`, then `elif result == "draw":` with `total += 1`. The last line is `return total`, pushed in by 4 spaces only.'
      ],
      after: '`return total` is pushed in by 4 spaces, so it belongs to the function but not to the loop: it runs after the last turn. Pushed in under the `for`, it would end the function on the first turn, because `return` leaves a function at once.',
      math: {
        ideas: ['total'],
        steps: [
          'Keep a running total that starts at 0. A win adds 3, a draw adds 1, and a loss adds nothing.',
          'First test, `"win"`, `"draw"`, `"loss"`: 0 + 3 = 3, then 3 + 1 = 4. The loss adds nothing, so the total is 4.',
          'Second test, `"win"`, `"win"`, `"draw"`, `"win"`: 0 + 3 = 3, then 3 + 3 = 6, then 6 + 1 = 7, then 7 + 3 = 10.',
          'Third test, `"loss"`, `"loss"`: nothing is added, so the total stays 0.',
          'In Python, adding to a running total is written with `+=`.'
        ]
      }
    }
  ],
  recap: [
    '`def name():` writes a function down. Nothing runs until you call it with `name()`.',
    'Parameters are the names in the brackets of `def`. They get their values from the arguments in the call.',
    '`return` hands a result back to the line that called the function. `print` only shows something.',
    'A function without `return` gives back `None`. Variables made inside a function live only there.',
    'A parameter can have a default value, like `percent=20`. It is used when the call does not give one.',
    'Functions can use other functions. Big programs are built from small pieces.'
  ]
};
