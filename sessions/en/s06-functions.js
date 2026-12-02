/* Class 7 · Functions — English */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's06',
    intro: 'You already **use** functions: `print`, `len`, `round`. Today you **write** your own, and build a small statistics toolbox: mean, median, range.',
    goals: ['define a function with `def` and call it', 'pass **parameters** and **return** a result', 'know the difference between `print` and `return`', 'write `mean()`, `median()` and `stats()` yourself'],
    parts: [
      {title: 'Your own functions', steps: [
        {title: 'Why functions?', blocks: [
          text('Imagine you compute an admission rate in 10 places of your program. If the formula changes, you must fix it 10 times, and you will forget one. A **function** gives a **name** to a piece of code, so you write it **once** and use it everywhere.',
            'You have used functions since class 2: `print()`, `len()`, `round()`, `sum()`. Someone wrote them for you. Now you write your own.')
        ]},
        {title: 'def: define, then call', blocks: [
          text('A function is created with `def`:', '- the word `def`, the **name** of the function, **brackets**, and a colon `:`', '- the **body**: the indented lines that the function will run.',
            'Defining a function does **nothing visible**: it only teaches Python a new word. The code runs when you **call** the function, by writing its name with brackets.'),
          code(py`
            def say_welcome():
                print("Welcome to the Python course!")
                print("Today: functions.")

            say_welcome()      # first call
            say_welcome()      # second call: the same 2 lines again`)
        ]},
        {title: 'Parameters: giving information to a function', blocks: [
          text('Most functions need information to work. You list **parameters** between the brackets of `def`: they are variables that receive the values given at the call (the **arguments**).'),
          code(py`
            def greet(name):
                print(f"Hello, {name}! Welcome to the course.")

            greet("Aicha")      # name receives "Aicha"
            greet("Oumar")      # name receives "Oumar"`),
          code(py`
            def show_rate(year, admitted, candidates):
                rate = admitted / candidates * 100
                print(f"{year}: {rate:.1f} %")

            show_rate(2024, 10422, 47217)
            show_rate(2025, 10002, 53148)`, {title: 'Several parameters', note: 'The arguments are given **in the same order** as the parameters.'})
        ]},
        {title: 'return: giving a result back', blocks: [
          text('A function can **send a value back** to the code that called it, with `return`. The call is then **replaced by that value**: you can store it, print it, or use it in a calculation.'),
          code(py`
            def rate(admitted, candidates):
                return admitted / candidates * 100

            r2024 = rate(10422, 47217)
            r2025 = rate(10002, 53148)
            print(round(r2024, 1), round(r2025, 1))
            print("Change:", round(r2025 - r2024, 1), "points")`, {title: 'Real bac data'}),
          note('ele', 'Think of a function as a machine: values go **in** through the parameters, a result comes **out** through `return`.')
        ]},
        {title: 'print is not return', blocks: [
          text('This is the most important distinction of the session:', '- `print` **shows** a value on the screen, for a human. The program cannot use it afterwards.', '- `return` **gives** a value back to the program, which can keep working with it.',
            'A function **without** `return` gives back `None`, a special value meaning "nothing".'),
          code(py`
            def double_print(x):
                print(x * 2)

            def double_return(x):
                return x * 2

            a = double_print(5)     # shows 10, but a receives None
            b = double_return(5)    # shows nothing, b receives 10
            print("a =", a, " b =", b)
            print(double_return(5) + 1)`),
          note('bug', 'If you see `None` where you expected a number, you probably wrote `print` instead of `return` in your function.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            def double_print(x):
                print(x * 2)

            def double_return(x):
                return x * 2

            a = double_print(5)
            b = double_return(5)
            print(a, b)`,
            options: [
              {t: '10\n10 10', why: 'What does a function give back without `return`?'},
              {t: '10\nNone 10', ok: true, why: '`double_print` shows 10 but returns `None`. `double_return` gives back 10.'},
              {t: 'None 10', why: '`double_print(5)` still prints 10 when it is called.'}
            ]}),
          quiz({q: 'You wrote `def hello(): print("Hi")` and nothing appears. Why?', options: [
            {t: 'The function has an error', why: 'There is no error.'}, {t: 'The function was defined but never called', ok: true, why: 'Add `hello()` on a new line to run it.'}, {t: '`print` does not work in a function', why: 'It does.'}]}),
          predict({code: py`
            def add(a, b):
                return a + b

            print(add(2, 3) * 10)`,
            options: [{t: '50', ok: true, why: '`add(2, 3)` is replaced by 5, then 5 × 10.'}, {t: '23', why: '`add` returns a number, not text.'}, {t: '5', why: 'The result is multiplied by 10.'}]})
        ]}
      ]},

      {title: 'More about functions', steps: [
        {title: 'Default values and named arguments', blocks: [
          text('A parameter can have a **default value**: if the caller does not give it, the default is used. And you can pass arguments **by name**, in any order.'),
          code(py`
            def percent(part, total, decimals=1):
                return round(part / total * 100, decimals)

            print(percent(10002, 53148))              # decimals = 1 (default)
            print(percent(10002, 53148, 3))           # decimals = 3
            print(percent(total=53148, part=10002))   # by name, any order`),
          note('pip', 'You already used this: `round(x, 1)`, `sorted(lst, reverse=True)`. `reverse` is a named argument with a default value.')
        ]},
        {title: 'Variables live inside their function', blocks: [
          text('A variable created **inside** a function is **local**: it exists only while the function runs, and disappears afterwards. The rest of the program cannot see it.',
            'This is a good thing: functions do not mess with each other’s variables. Everything comes **in** through parameters and goes **out** through `return`.'),
          code(py`
            def f():
                inside = 42
                return inside

            result = f()          # the right way to get the value out
            print(result)
            print(inside)         # NameError: inside only existed in f`, {expectError: true})
        ]},
        {title: 'return stops the function', blocks: [
          text('As soon as a `return` runs, the function **ends immediately**: the lines after it are not run. This makes some functions very short:'),
          code(py`
            def level(grade):
                if grade >= 16:
                    return "Very good"
                if grade >= 14:
                    return "Good"
                if grade >= 12:
                    return "Fairly good"
                if grade >= 10:
                    return "Pass"
                return "Fail"

            for g in [17, 13, 9.5, 14]:
                print(g, level(g))`, {note: 'No `elif` needed: the first `return` that runs ends the function.'})
        ]},
        {title: 'Returning several values', blocks: [
          text('A function can return **several values** separated by commas. Python packs them in a tuple, that you can **unpack** into several variables.'),
          code(py`
            def min_max(values):
                return min(values), max(values)

            low, high = min_max([12, 8, 15, 10, 17, 9])
            print("from", low, "to", high)`)
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            def f():
                inside = 42
                return inside

            f()
            print(inside)`,
            options: [{t: '42', why: '`inside` only exists **while** `f` runs.'}, {t: 'NameError', ok: true, why: 'A variable created in a function is local. Get it out with `x = f()`.'}], mono: true}),
          predict({code: py`
            def f(x):
                return x + 1
                print("hi")

            print(f(1))`,
            options: [{t: '2', ok: true, why: 'The `print("hi")` is after `return`: it never runs.'}, {t: 'hi\n2', why: '`return` ends the function immediately.'}, {t: 'None', why: 'There is a `return x + 1`.'}]}),
          predict({code: py`
            def power(x, n=2):
                return x ** n

            print(power(3), power(2, 5))`,
            options: [{t: '9 32', ok: true, why: '`power(3)` uses n = 2: 3² = 9. `power(2, 5)` = 2⁵ = 32.'}, {t: '6 10', why: '`**` is a power, not a multiplication.'}, {t: '9 25', why: 'In `power(2, 5)`, x = 2 and n = 5.'}]})
        ]}
      ]},

      {title: 'A statistics toolbox', steps: [
        {title: 'mean()', blocks: [
          text('The **mean** (average) is the sum of the values divided by how many there are. Let us put the accumulator of class 5 inside a function, to reuse it on any list.'),
          code(py`
            def mean(values):
                total = 0
                for v in values:
                    total += v
                return total / len(values)

            print(mean([12, 8, 15, 10, 17, 9]))
            print(mean([7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]))`)
        ]},
        {title: 'median(): the middle value', blocks: [
          text('The **median** is the value **in the middle** once the list is sorted: half the values are below it, half above.',
            '- **Odd** number of values: it is the one exactly in the middle. `[3, 5, 9]` → 5.', '- **Even** number: there are two values in the middle; the median is their mean. `[3, 5, 9, 11]` → (5 + 9) / 2 = 7.',
            'In Python, with `s` sorted and `n = len(s)`, the middle position is `n // 2`.'),
          code(py`
            def median(values):
                s = sorted(values)          # a sorted copy: the original list is not changed
                n = len(s)
                mid = n // 2
                if n % 2 == 1:              # odd
                    return s[mid]
                return (s[mid - 1] + s[mid]) / 2   # even

            print(median([3, 9, 5]))
            print(median([12, 8, 15, 10, 17, 9]))`, {note: 'Even case: sorted is `[8, 9, 10, 12, 15, 17]`, the two middle values are 10 and 12, the median is 11.'})
        ]},
        {title: 'When mean and median disagree', blocks: [
          text('Why two measures of the "centre"? Because the mean is **pulled by extreme values**, and the median is not.',
            'Salaries in a small shop, in thousand MRU: `[30, 32, 35, 38, 400]`. The last one is the owner.'),
          code(py`
            salaries = [30, 32, 35, 38, 400]
            print("mean:  ", sum(salaries) / len(salaries))
            s = sorted(salaries)
            print("median:", s[len(s) // 2])`),
          text('The mean, 107, describes **nobody** in the shop. The median, 35, describes a typical employee. That is why reports use the **median** salary or income.'),
          note('ele', 'Big outliers in the data? Look at the **median**, not only the mean.')
        ]},
        {title: 'Bonus: list comprehensions', blocks: [
          text('A short way to build a list from another one, that you will often see in other people’s code: `[expression for x in list]`, optionally with `if condition`.'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            bonus = [g + 1 for g in grades]
            passed = [g for g in grades if g >= 10]
            print(bonus)
            print(passed)`),
          note('pip', 'Read `[g + 1 for g in grades]` as: "g + 1, **for each** g in grades". It is the empty-list-plus-append pattern in one line.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'Salaries: `[30, 32, 35, 38, 400]`. Which number describes **a typical employee** best?', options: [
            {t: 'The mean: 107', why: 'The owner’s 400 pulls the mean up. Nobody earns around 107.'},
            {t: 'The median: 35', ok: true, why: 'The median is not moved by one extreme value.'}
          ]}),
          predict({code: py`
            s = sorted([7, 1, 4, 10])
            print((s[1] + s[2]) / 2)`,
            options: [{t: '5.5', ok: true, why: 'Sorted: [1, 4, 7, 10]. The two middle values are 4 and 7.'}, {t: '2.5', why: 'Sort first!'}, {t: '5.0', why: '(4 + 7) / 2 = 5.5.'}]}),
          predict({code: py`print([x * 2 for x in [1, 2, 3] if x != 2])`,
            options: [{t: '[2, 6]', ok: true, why: '2 is skipped by the `if`; 1 and 3 are doubled.'}, {t: '[2, 4, 6]', why: 'The `if` removes x = 2.'}, {t: '[1, 3]', why: 'The values are doubled.'}]})
        ]}
      ]},

      {title: 'Practice', steps: [
        {title: 'Your turn', blocks: [
          exercise({title: 'Area of a rectangle', level: 1,
            task: ['Write a function `area(length, width)` that **returns** the area.'],
            starter: 'def area(length, width):\n    \n',
            check: py`
              check(area(8.5, 6) == 51, "area(8.5, 6) returns 51")
              check(area(2, 3) == 6, "area(2, 3) returns 6")`,
            hint: 'One line in the body: `return length * width`.',
            solution: py`
              def area(length, width):
                  return length * width`}),
          exercise({title: 'Your own mean()', level: 2,
            task: ['Write `mean(values)` that returns the average of a list, **without** using `sum()`.'],
            starter: 'def mean(values):\n    \n',
            check: py`
              check("sum(" not in CODE, "No sum(): use a loop")
              check(mean([12, 8, 15, 10, 17, 9]) == 71 / 6, "mean([12, 8, 15, 10, 17, 9]) is correct")
              check(mean([5]) == 5, "mean([5]) returns 5")`,
            hint: 'Accumulator `total = 0`, a loop, then `return total / len(values)`.',
            solution: py`
              def mean(values):
                  total = 0
                  for v in values:
                      total += v
                  return total / len(values)`}),
          exercise({title: 'Grade level as a function', level: 2,
            task: ['Write `level(grade)` that returns `"Very good"` (≥ 16), `"Good"` (≥ 14), `"Fairly good"` (≥ 12), `"Pass"` (≥ 10) or `"Fail"`.'],
            starter: 'def level(grade):\n    \n',
            check: py`
              check(level(17) == "Very good" and level(14) == "Good", "17 → Very good, 14 → Good")
              check(level(12.5) == "Fairly good" and level(10) == "Pass" and level(3) == "Fail", "12.5 → Fairly good, 10 → Pass, 3 → Fail")`,
            hint: 'One `if … return` per level, from the highest to the lowest, and a last `return "Fail"`.',
            solution: py`
              def level(grade):
                  if grade >= 16:
                      return "Very good"
                  if grade >= 14:
                      return "Good"
                  if grade >= 12:
                      return "Fairly good"
                  if grade >= 10:
                      return "Pass"
                  return "Fail"`}),
          exercise({title: 'median()', level: 3,
            task: ['Write `median(values)`. It must work with an **odd** and an **even** number of values, and must **not** change the original list.'],
            starter: 'def median(values):\n    \n',
            check: py`
              check(median([3, 1, 2]) == 2, "median([3, 1, 2]) is 2")
              check(median([12, 8, 15, 10, 17, 9]) == 11, "median([12, 8, 15, 10, 17, 9]) is 11")
              data = [5, 1, 4]
              median(data)
              check(data == [5, 1, 4], "The original list is not changed (use sorted(), not .sort())")`,
            hint: '`s = sorted(values)` makes a sorted **copy**. Then use `len(s) // 2` and `% 2`.',
            solution: py`
              def median(values):
                  s = sorted(values)
                  n = len(s)
                  mid = n // 2
                  if n % 2 == 1:
                      return s[mid]
                  return (s[mid - 1] + s[mid]) / 2`}),
          exercise({title: 'The full toolbox: stats()', level: 3,
            task: ['Write `stats(values)` that returns a **dict** with the keys `"min"`, `"max"`, `"mean"` and `"median"`.', 'You may define `mean` and `median` in the same cell and reuse them.'],
            starter: 'def stats(values):\n    \n',
            check: py`
              r = stats([12, 8, 15, 10, 17, 9])
              check(isinstance(r, dict), "stats() returns a dict")
              check(r.get("min") == 8 and r.get("max") == 17, "min is 8 and max is 17")
              check(abs(r.get("mean", 0) - 71 / 6) < 1e-9, "mean is correct")
              check(r.get("median") == 11, "median is 11")`,
            hint: '`return {"min": min(values), "max": max(values), "mean": mean(values), "median": median(values)}`',
            solution: py`
              def mean(values):
                  return sum(values) / len(values)

              def median(values):
                  s = sorted(values)
                  mid = len(s) // 2
                  if len(s) % 2 == 1:
                      return s[mid]
                  return (s[mid - 1] + s[mid]) / 2

              def stats(values):
                  return {"min": min(values), "max": max(values), "mean": mean(values), "median": median(values)}

              print(stats([12, 8, 15, 10, 17, 9]))`})
        ]}
      ]},

      {title: 'Wrap-up', steps: [
        {title: 'What you take away', blocks: [
          note('ele', '- `def name(params):` + indented body. Nothing happens until you **call** it: `name(args)`.', '- `return` gives a value back and stops the function. No `return` → `None`. `print` only shows.',
            '- Default values `def f(x, n=2)`, named arguments `f(n=3, x=1)`.', '- Variables inside a function are **local**.', '- The mean is pulled by extreme values; the **median** is not.')
        ]},
        {title: 'Homework', blocks: [
          exercise({homework: true, title: 'Prime numbers', level: 3,
            task: ['1. Write `is_prime(n)` that returns `True` if `n` is a prime number (only divisible by 1 and itself), `False` otherwise. 1 is not prime.', '2. Build the list `primes` of all prime numbers below 50.'],
            starter: 'def is_prime(n):\n    \n',
            check: py`
              check(is_prime(7) is True and is_prime(9) is False and is_prime(1) is False and is_prime(2) is True, "is_prime works for 1, 2, 7 and 9")
              check(primes == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47], "primes is the list of the 15 primes below 50")`,
            hint: 'Try all divisors `d` from 2 to n - 1: if `n % d == 0`, return `False`. After the loop, return `True`.',
            solution: py`
              def is_prime(n):
                  if n < 2:
                      return False
                  for d in range(2, n):
                      if n % d == 0:
                          return False
                  return True

              primes = [n for n in range(50) if is_prime(n)]
              print(primes)`})
        ]}
      ]}
    ]
  });
})();
