/* Class 5 · Lists and loops — English */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's04',
    intro: 'Data is never one value: it is **many** values. Lists hold them, loops go through them. With these two tools you can already compute a total, an average, a maximum.',
    goals: ['create and change a **list**', 'read values by index and slice', 'repeat with `for` and `range()`', 'compute a sum, a count and a max **by hand** with an accumulator'],
    parts: [
      {title: 'Lists', steps: [
        {title: 'Many values in one variable', blocks: [
          text('Imagine the grades of a class of 30 students. 30 variables `g1`, `g2`… `g30`? Impossible to use. A **list** keeps many values together, **in order**, under one name.',
            'A list is written with **square brackets** `[ ]`, values separated by commas. It can hold numbers, strings, or a mix.'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            cities = ["Nouakchott", "Rosso", "Atar"]
            empty = []
            print(grades)
            print(cities)
            print(len(grades))      # how many values`),
          text('Like the characters of a string, each value has a position starting at **0**. `lst[0]` is the first, `lst[-1]` the last.'),
          code(py`
            cities = ["Nouakchott", "Rosso", "Atar"]
            print(cities[0])
            print(cities[2])
            print(cities[-1])`),
          note('bug', 'Asking for a position that does not exist (`cities[3]` here) raises an `IndexError`. The last valid position is `len(lst) - 1`.')
        ]},
        {title: 'Slicing', blocks: [
          text('Exactly like strings, `lst[a:b]` takes the values from position `a` **up to b, not included**. Leaving `a` or `b` empty means "from the start" or "to the end". A third number is the **step**.'),
          code(py`
            years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
            print(years[0:3])    # the first 3
            print(years[:3])     # same
            print(years[-3:])    # the last 3
            print(years[::2])    # one in two`),
          note('ele', 'Indexes and slices work the same way on strings and on lists: start at 0, end excluded.')
        ]},
        {title: 'Changing a list', blocks: [
          text('Unlike strings, lists **can change**: you can add, replace and remove values.',
            '| Operation | What it does |', '|---|---|', '| `lst.append(x)` | add `x` at the end |', '| `lst[i] = x` | replace the value at position `i` |',
            '| `lst.remove(x)` | remove the first `x` |', '| `x in lst` | is `x` in the list? (True / False) |'),
          code(py`
            cities = ["Nouakchott", "Rosso"]
            cities.append("Kiffa")
            print(cities)
            cities[1] = "Atar"
            print(cities)
            cities.remove("Nouakchott")
            print(cities)
            print("Kiffa" in cities, "Rosso" in cities)`),
          note('bug', '`lst.append(x)` changes the list and returns **nothing**. Writing `lst = lst.append(x)` destroys your list: it becomes `None`.')
        ]},
        {title: 'Built-in helpers', blocks: [
          text('Python has ready-made functions for lists of numbers:', '- `sum(lst)`: the total', '- `min(lst)`, `max(lst)`: the smallest and the biggest', '- `sorted(lst)`: a **new**, sorted copy (`reverse=True` for biggest first)'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            print(sum(grades), min(grades), max(grades))
            print(sum(grades) / len(grades))      # the average
            print(sorted(grades))
            print(sorted(grades, reverse=True))
            print(grades)                         # unchanged`),
          text('Today we will also rebuild `sum` and `max` **by hand** with loops. Not because Python needs it, but because that is how you learn to think like a programmer, and it will help you understand pandas later.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            x = [10, 20, 30, 40, 50]
            print(x[1:3])`,
            options: [
              {t: '[10, 20, 30]', why: 'Position 1 is 20.'},
              {t: '[20, 30]', ok: true, why: 'Positions 1 and 2. The end (3) is not included.'},
              {t: '[20, 30, 40]', why: 'The end of a slice is excluded.'}
            ]}),
          predict({code: py`
            x = [3, 1, 2]
            x.append(5)
            print(len(x), x[-1])`,
            options: [{t: '4 5', ok: true, why: '`append` adds 5 at the end: 4 values, the last is 5.'}, {t: '3 2', why: '`append` changed the list.'}, {t: '4 3', why: '`-1` is the last one.'}]}),
          quiz({q: 'You want the grades sorted from best to worst, **without changing** `grades`. Which line?', options: [
            {t: '`sorted(grades, reverse=True)`', ok: true, why: '`sorted` returns a new sorted list; `reverse=True` puts the biggest first.'},
            {t: '`grades[::-1]`', why: 'That reverses the order, but does not sort.'},
            {t: '`max(grades)`', why: 'That gives only the best one.'}
          ]}),
          quiz({q: 'For `cities = ["A", "B", "C"]`, what does `cities[3]` give?', options: [
            {t: '`"C"`', why: '"C" is at position 2.'}, {t: 'an `IndexError`', ok: true, why: 'Positions are 0, 1, 2. There is no position 3.'}, {t: '`None`', why: 'Python raises an error instead.'}]})
        ]}
      ]},

      {title: 'The for loop', steps: [
        {title: 'Do something for each value', blocks: [
          text('A **loop** repeats a block of code. The `for` loop repeats it **once for each value of a list**:'),
          code(py`
            cities = ["Nouakchott", "Nouadhibou", "Rosso"]
            for city in cities:
                print("Hello", city)
            print("Done")`),
          text('Read it as: "**for each** `city` **in** `cities`, do the indented block". How it works:',
            '1. `city` receives the first value, `"Nouakchott"`, and the block runs;', '2. `city` receives the second value, and the block runs again;', '3. … until the last value. Then Python continues after the loop.',
            'The name `city` is yours to choose: pick a name that describes **one** element (`city` for `cities`, `g` or `grade` for `grades`).'),
          note('ele', 'Same rules as `if`: a colon `:` at the end of the `for` line, and an indented block.')
        ]},
        {title: 'range(): counting', blocks: [
          text('To repeat something a number of times, or to count, use `range()`:',
            '- `range(5)` → 0, 1, 2, 3, 4 (5 values, **not** including 5)', '- `range(2, 6)` → 2, 3, 4, 5', '- `range(0, 20, 5)` → 0, 5, 10, 15 (a step of 5)'),
          code(py`
            for i in range(5):
                print("turn", i)`),
          code(py`
            for year in range(2020, 2026):
                print(year)`),
          note('pip', '`list(range(…))` turns a range into a list, to see all its values at once.')
        ]},
        {title: 'Position and value together', blocks: [
          text('Sometimes you need two lists that go together: years and rates. Three ways to loop over them:'),
          code(py`
            years = [2023, 2024, 2025]
            rates = [15.0, 22.1, 18.8]

            for i in range(len(years)):          # 1. with positions
                print(years[i], rates[i])

            for year, rate in zip(years, rates): # 2. zip: pairs of values
                print(f"{year}: {rate} %")

            for i, year in enumerate(years):     # 3. enumerate: position + value
                print(i, year)`),
          text('`zip` is the cleanest when you have two lists of the same length.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            for n in [3, 1, 2]:
                print(n * 10)`,
            options: [
              {t: '60', why: 'The block runs once **per value**.'},
              {t: '30\n10\n20', ok: true, why: 'The loop keeps the order of the list.'},
              {t: '10\n20\n30', why: 'A loop does not sort.'}
            ]}),
          predict({code: py`print(list(range(2, 10, 3)))`,
            options: [
              {t: '[2, 5, 8]', ok: true, why: 'Start at 2, add 3, stop **before** 10.'},
              {t: '[2, 5, 8, 11]', why: '11 is past 10.'},
              {t: '[2, 3, 4, 5, 6, 7, 8, 9]', why: 'The third number is the step.'}
            ]}),
          quiz({q: 'How many times does `for i in range(4):` run its block?', options: [
            {t: '3', why: '0, 1, 2, 3…'}, {t: '4', ok: true, why: 'i takes 0, 1, 2, 3: four times.'}, {t: '5', why: '4 is not included.'}]}),
          predict({code: py`
            for word in ["tea", "rice"]:
                print(word.upper())
            print("end")`,
            options: [{t: 'TEA\nRICE\nend', ok: true, why: 'The loop runs twice, then the last line (not indented) runs once.'}, {t: 'TEA\nend\nRICE\nend', why: '`print("end")` is outside the loop.'}, {t: 'tea\nrice\nend', why: '`.upper()` is applied.'}]})
        ]}
      ]},

      {title: 'Accumulators: computing by hand', steps: [
        {title: 'The total pattern', blocks: [
          text('How does `sum()` work inside? With an **accumulator**: a variable that collects a result as the loop goes.',
            '1. **Before** the loop, create the box with a starting value: `total = 0`.', '2. **Inside** the loop, update it with each value: `total = total + g`.', '3. **After** the loop, the box holds the result.'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            total = 0
            for g in grades:
                total = total + g
                print("after", g, "→ total =", total)
            print("Total:", total)
            print("Average:", total / len(grades))`, {note: 'The `print` inside the loop shows the box growing. Remove it once you understand.'}),
          note('bug', 'Put `total = 0` **before** the loop. Inside the loop it would go back to 0 at every turn.')
        ]},
        {title: 'Counting', blocks: [
          text('To **count** how many values respect a condition, the accumulator starts at 0 and increases by 1 only when the condition is true. `x += 1` is a shortcut for `x = x + 1`.'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            passed = 0
            for g in grades:
                if g >= 10:
                    passed += 1
            print(passed, "students passed out of", len(grades))`),
          text('Notice the **two levels** of indentation: the `if` is inside the `for`, and `passed += 1` is inside the `if`.')
        ]},
        {title: 'The maximum by hand', blocks: [
          text('Idea: keep the **best value so far**. Start with the first value of the list; then compare it with each value; if a value is bigger, it becomes the new best.'),
          code(py`
            rates = [7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]
            best = rates[0]
            for r in rates:
                if r > best:
                    best = r
            print("Best bac rate 2015–2025:", best, "%")`, {title: 'Real bac rates'}),
          text('Why start with `rates[0]` and not with 0? Because if all the values were negative, 0 would "win" even though it is not in the list.')
        ]},
        {title: 'Building a new list', blocks: [
          text('Last pattern: **filtering**. Start with an empty list, and `append` only the values you want to keep.'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            good = []
            for g in grades:
                if g >= 12:
                    good.append(g)
            print(good)`),
          note('pip', 'Keep these four patterns in mind (total, count, max, filter). pandas does each of them in one line, and you will understand what it does inside.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            count = 0
            for w in ["tea", "rice", "tea", "milk", "tea"]:
                if w == "tea":
                    count += 1
            print(count)`,
            options: [{t: '3', ok: true, why: '"tea" appears 3 times.'}, {t: '5', why: 'Only the words equal to "tea" are counted.'}, {t: '1', why: '`count` keeps growing, it is created before the loop.'}]}),
          predict({code: py`
            total = 0
            for i in range(1, 4):
                total += i
            print(total)`,
            options: [{t: '6', ok: true, why: '1 + 2 + 3 = 6.'}, {t: '10', why: '4 is not included.'}, {t: '3', why: '`total` adds every value.'}]}),
          predict({q: 'Where is the mistake? What does this print?', code: py`
            for g in [5, 7, 9]:
                total = 0
                total += g
            print(total)`,
            options: [{t: '21', why: 'Look where `total = 0` is.'}, {t: '9', ok: true, why: '`total` restarts at 0 at every turn: only the last value remains. Put `total = 0` before the loop.'}, {t: '0', why: 'The last turn adds 9.'}]}),
          quiz({q: 'Why start with `best = rates[0]` and not `best = 0`?', options: [
            {t: 'It is faster', why: 'Speed is not the point.'},
            {t: 'With only negative numbers, `best = 0` would give a wrong answer', ok: true, why: 'For `[-5, -2, -9]` the max is -2, not 0.'},
            {t: 'Python does not allow 0', why: 'It does, but it can be wrong.'}
          ]})
        ]}
      ]},

      {title: 'Practice', steps: [
        {title: 'Your turn', blocks: [
          exercise({title: 'Print every grade', level: 1,
            task: ['Print each grade of the list on its own line, with a `for` loop.'],
            starter: 'grades = [12, 8, 15, 10, 17, 9]\n',
            check: py`check(OUTPUT.split() == ["12", "8", "15", "10", "17", "9"], "The 6 grades are printed, one per line, in order")`,
            hint: '`for g in grades:` then `print(g)` indented.',
            solution: py`
              grades = [12, 8, 15, 10, 17, 9]
              for g in grades:
                  print(g)`}),
          exercise({title: 'Sum, average and max without help', level: 2,
            task: ['Compute `total`, `average` and `biggest` **without** `sum()` or `max()`: only a loop.'],
            starter: 'grades = [12, 8, 15, 10, 17, 9]\n',
            check: py`
              check("sum(" not in CODE and "max(" not in CODE, "No sum() or max(): only a loop")
              check(total == 71, "total is 71")
              check(abs(average - 71 / 6) < 1e-9, "average is total / 6")
              check(biggest == 17, "biggest is 17")`,
            hint: 'Two accumulators in the same loop: `total = 0` and `biggest = grades[0]` before the loop.',
            solution: py`
              grades = [12, 8, 15, 10, 17, 9]
              total = 0
              biggest = grades[0]
              for g in grades:
                  total = total + g
                  if g > biggest:
                      biggest = g
              average = total / len(grades)
              print(total, average, biggest)`}),
          exercise({title: 'How many passed?', level: 2,
            task: ['Count in `passed` how many students have **10 or more**, and print `4 / 6 passed`.'],
            starter: 'grades = [12, 8, 15, 10, 17, 9]\n',
            check: py`
              check(passed == 4, "passed is 4")
              check("4 / 6 passed" in OUTPUT, "Prints: 4 / 6 passed")`,
            hint: 'Counter at 0, `+= 1` inside an `if`. Use `len(grades)` for the 6.',
            solution: py`
              grades = [12, 8, 15, 10, 17, 9]
              passed = 0
              for g in grades:
                  if g >= 10:
                      passed += 1
              print(f"{passed} / {len(grades)} passed")`}),
          exercise({title: 'Above the average', level: 3,
            task: ['Build a list `above` with only the grades **strictly above the average** of the class.'],
            starter: 'grades = [12, 8, 15, 10, 17, 9]\n',
            check: py`check(above == [12, 15, 17], "above is [12, 15, 17]")`,
            hint: 'Two steps: first compute the average, then a loop that fills `above` with `append`.',
            solution: py`
              grades = [12, 8, 15, 10, 17, 9]
              average = sum(grades) / len(grades)
              above = []
              for g in grades:
                  if g > average:
                      above.append(g)
              print(above)`}),
          exercise({title: 'The best bac year', level: 3,
            task: ['With the two lists, find the **year** with the highest admission rate. Store it in `best_year`.'],
            starter: 'years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]\nrates = [7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]\n',
            check: py`check(best_year == 2024, "best_year is 2024")`,
            hint: 'Keep two "best so far" values: the best rate and its year. Loop with `zip(years, rates)`.',
            solution: py`
              years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
              rates = [7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]
              best_rate = rates[0]
              best_year = years[0]
              for y, r in zip(years, rates):
                  if r > best_rate:
                      best_rate = r
                      best_year = y
              print(best_year, best_rate)`})
        ]}
      ]},

      {title: 'Wrap-up', steps: [
        {title: 'What you take away', blocks: [
          note('ele', '- A list: `[a, b, c]`, `len()`, `lst[0]`, `lst[-1]`, `lst[a:b]` (b excluded).', '- `.append()`, `in`, `sum min max sorted`.',
            '- `for x in lst:` runs the block once per value. `range(n)` counts 0…n-1. `zip` walks two lists together.',
            '- Accumulator: create it **before** the loop, update it **inside**, read it **after**.')
        ]},
        {title: 'Homework', blocks: [
          exercise({homework: true, title: 'Multiplication table', level: 1,
            task: ['Print the multiplication table of `n` from 1 to 10, like `7 x 1 = 7` … `7 x 10 = 70`.'],
            starter: 'n = 7\n',
            check: py`
              lines = [l for l in OUTPUT.split("\n") if l.strip()]
              check(len(lines) == 10, "10 lines are printed")
              check("7 x 1 = 7" in OUTPUT and "7 x 10 = 70" in OUTPUT, "From 7 x 1 = 7 to 7 x 10 = 70")`,
            hint: '`for i in range(1, 11):` and an f-string.',
            solution: py`
              n = 7
              for i in range(1, 11):
                  print(f"{n} x {i} = {n * i}")`})
        ]}
      ]}
    ]
  });
})();
