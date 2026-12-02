/* Class 4 · Conditions — English */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's03',
    intro: 'Programs become interesting when they **decide**. Passed or failed? Big city or small? Today Python learns to choose.',
    goals: ['compare values with `== != < > <= >=`', 'write `if / elif / else` with correct indentation', 'combine conditions with `and`, `or`, `not`'],
    parts: [
      {title: 'True or False', steps: [
        {title: 'Comparison operators', blocks: [
          text('A **comparison** is a yes / no question about two values. Python answers with a boolean: `True` or `False` (remember the `bool` type from class 2).',
            '| Operator | Question | Example | Answer |', '|---|---|---|---|',
            '| `==` | equal? | `12 == 12` | `True` |', '| `!=` | different? | `12 != 10` | `True` |',
            '| `<` | smaller? | `8 < 10` | `True` |', '| `>` | bigger? | `8 > 10` | `False` |',
            '| `<=` | smaller or equal? | `10 <= 10` | `True` |', '| `>=` | bigger or equal? | `9.5 >= 10` | `False` |'),
          code(py`
            grade = 12
            print(grade >= 10)
            print(grade == 20)
            print(grade != 12)
            print(grade < 15)`),
          note('bug', '`=` **stores** a value, `==` **compares** two values. This is the most common confusion of beginners.')
        ]},
        {title: 'Comparing text', blocks: [
          text('`==` also works with strings. Two strings are equal only if **every character** is the same: capitals, spaces and accents included.'),
          code(py`
            print("Atar" == "Atar")
            print("Atar" == "atar")         # capital A vs small a
            print("Atar" == "Atar ")        # a space at the end
            print("atar ".strip() == "atar")`),
          text('That is why we **clean** text (`.strip()`, `.lower()`) before comparing it. You will see it again and again with real data.')
        ]},
        {title: 'A boolean is a value', blocks: [
          text('The result of a comparison can be **stored** in a variable, like any other value. It makes code easier to read.'),
          code(py`
            grade = 14.5
            passed = grade >= 10
            excellent = grade >= 16
            print("passed:", passed)
            print("excellent:", excellent)
            print(type(passed))`)
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            city = "Nouakchott "
            print(city == "Nouakchott")`,
            options: [
              {t: 'True', why: 'Look very closely at the end of the first string.'},
              {t: 'False', ok: true, why: 'There is a **space** at the end of `city`: the strings are not identical.'}
            ]}),
          predict({code: py`print(10 >= 10, 10 > 10)`,
            options: [{t: 'True True', why: '`>` is strict.'}, {t: 'True False', ok: true, why: '10 is equal to 10, so `>=` is true, but it is not strictly bigger.'}, {t: 'False False', why: '`>=` includes equality.'}]}),
          quiz({q: 'Which line **compares** `x` with 5?', options: [
            {t: '`x = 5`', why: 'This **stores** 5 in `x`.'}, {t: '`x == 5`', ok: true, why: 'Two `=` signs: a comparison, giving True or False.'}, {t: '`x := 5`', why: 'That is another kind of assignment, not a comparison.'}]})
        ]}
      ]},

      {title: 'if, elif, else', steps: [
        {title: 'if: do it only when…', blocks: [
          text('`if` runs some lines **only if** a condition is true. Its shape is always the same:',
            '- the word `if`, the condition, and a **colon** `:`', '- then the lines that depend on it, **indented** with 4 spaces: this is the **block**.',
            'When the condition is false, Python **skips** the whole block and continues after it.'),
          code(py`
            grade = 14
            if grade >= 10:
                print("Passed")
                print("Congratulations!")
            print("End of the program")`, {note: 'Change `grade` to 7 and run again: the two indented lines disappear, the last one stays.'}),
          note('ele', 'The **indentation** (spaces at the start of the line) is not decoration in Python: it says which lines belong to the `if`.')
        ]},
        {title: 'else: otherwise…', blocks: [
          text('`else` gives a second block that runs when the condition is **false**. Exactly one of the two blocks runs, never both.'),
          code(py`
            grade = 8
            if grade >= 10:
                print("Passed")
            else:
                print("Failed: see you at the next class")`),
          note('pip', '`else` has **no condition** and ends with a colon: it catches everything the `if` did not.')
        ]},
        {title: 'elif: more than two cases', blocks: [
          text('With more than two cases, add `elif` (else if). Python tests the conditions **from top to bottom** and runs **only the first block whose condition is true**. Then it jumps to the end.'),
          code(py`
            grade = 15
            if grade >= 16:
                print("Very good")
            elif grade >= 14:
                print("Good")
            elif grade >= 12:
                print("Fairly good")
            elif grade >= 10:
                print("Pass")
            else:
                print("Fail")`, {note: 'Try with 16, 11 and 3.'}),
          text('Here, 15 is not ≥ 16, but it is ≥ 14: Python prints "Good" and **stops**. It never checks `>= 12`, even though it is also true.'),
          note('bug', 'Because Python stops at the first true condition, **order matters**: put the strictest condition first. If you start with `>= 10`, everybody above 10 gets "Pass".')
        ]},
        {title: 'Indentation errors', blocks: [
          text('After a colon `:` Python **expects** an indented block. If it is missing, you get an `IndentationError`.'),
          code(py`
            age = 20
            if age >= 18:
            print("Adult")`, {expectError: true, title: 'Run it and read the error'}),
          note('pip', 'In this course, the Tab key inserts 4 spaces, and Enter after a `:` indents the next line for you.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({q: 'What is printed with `grade = 7`?', code: py`
            grade = 7
            if grade >= 10:
                print("Passed")
                print("Congratulations!")
            print("End of the program")`,
            options: [
              {t: 'End of the program', ok: true, why: 'The condition is false: the whole indented block is skipped. The last line is outside the block.'},
              {t: 'Congratulations!\nEnd of the program', why: '`Congratulations!` is inside the block.'},
              {t: '(nothing)', why: 'The last line is not indented: it always runs.'}
            ]}),
          predict({code: py`
            grade = 17
            if grade >= 10:
                print("Pass")
            elif grade >= 16:
                print("Very good")`,
            options: [
              {t: 'Pass', ok: true, why: '17 >= 10 is true, so Python stops there. Strictest condition first!'},
              {t: 'Very good', why: 'Python never gets there.'},
              {t: 'Pass\nVery good', why: 'With `elif`, at most **one** block runs.'}
            ]}),
          predict({code: py`
            x = 5
            if x > 3:
                print("A")
            if x > 4:
                print("B")
            else:
                print("C")`,
            options: [{t: 'A', why: 'There are **two separate** `if`s.'}, {t: 'A\nB', ok: true, why: 'Two independent `if`s: both are checked. The `else` belongs only to the second one.'}, {t: 'A\nC', why: '5 > 4 is true.'}]}),
          quiz({q: 'What is missing in `if grade >= 10` (on its own line)?', options: [
            {t: 'Brackets', why: 'Brackets are not needed around the condition.'}, {t: 'A colon `:` at the end', ok: true, why: 'Every `if`, `elif`, `else` line ends with `:`.'}, {t: 'The word `then`', why: 'Python has no `then`.'}]})
        ]}
      ]},

      {title: 'Combining conditions', steps: [
        {title: 'and, or, not', blocks: [
          text('Sometimes one condition is not enough. Three words combine them:',
            '| Operator | True when… | Example |', '|---|---|---|',
            '| `a and b` | **both** are true | grade ≥ 10 **and** present |', '| `a or b` | **at least one** is true | from Rosso **or** from Kaédi |', '| `not a` | `a` is false | **not** absent |'),
          code(py`
            age = 17
            has_id = True
            print(age >= 18 and has_id)    # False: one of the two is false
            print(age >= 18 or has_id)     # True: one of the two is true
            print(not has_id)              # False`),
          text('| a | b | a and b | a or b |', '|---|---|---|---|', '| True | True | True | True |', '| True | False | False | True |', '| False | True | False | True |', '| False | False | False | False |')
        ]},
        {title: 'Ranges and brackets', blocks: [
          text('To test if a value is **between** two limits, Python allows the maths notation `10 <= grade < 12`.'),
          code(py`
            grade = 13
            if grade >= 10 and grade < 12:
                print("Pass")
            if 12 <= grade < 14:          # same idea, shorter
                print("Fairly good")`),
          text('When you **mix** `and` and `or`, Python does `and` first (like × before +). Use **brackets** to say what you mean:'),
          code(py`
            avg = 12
            city = "Nouakchott"
            age = 17
            # Rule: average ≥ 14, AND (from outside Nouakchott OR under 18)
            print(avg >= 14 and city != "Nouakchott" or age < 18)     # wrong: True!
            print(avg >= 14 and (city != "Nouakchott" or age < 18))   # right: False`),
          note('bug', 'Mixing `and` and `or` without brackets is a classic bug. Always add them.')
        ]},
        {title: 'Two handy tests: even numbers and in', blocks: [
          text('Remember `%`, the remainder? A number is **even** when the remainder of its division by 2 is 0.'),
          code(py`
            n = 2026
            if n % 2 == 0:
                print(n, "is even")
            else:
                print(n, "is odd")`),
          text('`in` tests if a piece of text is **inside** another one. It gives a boolean too.'),
          code(py`
            answer = "yes, of course"
            print("yes" in answer)
            print("no" in answer)`)
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            a = True
            b = False
            print(a and b, a or b, not b)`,
            options: [{t: 'False True True', ok: true, why: '`and` needs both, `or` needs one, `not False` is True.'}, {t: 'True True False', why: '`and` needs both to be true.'}, {t: 'False False True', why: '`or` needs only one.'}]}),
          quiz({q: 'Scholarship rule: "average **at least 14**, and **either** from outside Nouakchott **or** under 18". Which condition is right?', options: [
            {t: '`avg >= 14 and city != "Nouakchott" or age < 18`', why: 'Without brackets, every student under 18 gets it, even with a bad average.'},
            {t: '`avg >= 14 and (city != "Nouakchott" or age < 18)`', ok: true, why: 'The brackets group the "either… or" part, like the sentence.'},
            {t: '`avg >= 14 or city != "Nouakchott" and age < 18`', why: 'Anyone with 14 gets it, whatever the rest.'}
          ]}),
          predict({code: py`print(15 % 2 == 0)`,
            options: [{t: 'True', why: '15 = 2 × 7 + 1.'}, {t: 'False', ok: true, why: 'The remainder is 1: 15 is odd.'}]}),
          predict({code: py`print("tea" in "green tea")`,
            options: [{t: 'True', ok: true, why: '"tea" appears inside "green tea".'}, {t: 'False', why: '`in` looks for the piece anywhere in the text.'}]})
        ]}
      ]},

      {title: 'Practice', steps: [
        {title: 'Your turn', blocks: [
          exercise({title: 'Positive, negative or zero', level: 1,
            task: ['For the number `n`, print **exactly one** of: `positive`, `negative`, `zero`.', 'The checker tries your code with `n = -4`.'],
            starter: 'n = -4\n',
            check: py`check(OUTPUT.strip() == "negative", "With n = -4, prints only: negative")`,
            hint: 'Three cases: `if n > 0:` … `elif n < 0:` … `else:`',
            solution: py`
              n = -4
              if n > 0:
                  print("positive")
              elif n < 0:
                  print("negative")
              else:
                  print("zero")`}),
          exercise({title: 'Passed or failed', level: 1,
            task: ['Ask for a grade out of 20 with `input()` (convert it to a `float`!). Print `Passed` if it is at least 10, `Failed` otherwise.', 'The checker answers **9.5**.'],
            inputs: ['9.5'], starter: '',
            check: py`check("Failed" in OUTPUT and "Passed" not in OUTPUT, "With 9.5, prints Failed (and not Passed)")`,
            hint: '`grade = float(input("Grade? "))`',
            solution: py`
              grade = float(input("Grade? "))
              if grade >= 10:
                  print("Passed")
              else:
                  print("Failed")`}),
          exercise({title: 'Bac grade levels (mention)', level: 2,
            task: ['Store in a variable `level` the right text for `grade`:', '- 16 and more → `"Very good"`', '- 14 to 16 → `"Good"`', '- 12 to 14 → `"Fairly good"`', '- 10 to 12 → `"Pass"`', '- under 10 → `"Fail"`', 'Then print `level`.'],
            starter: 'grade = 13.5\n',
            check: py`check(level == "Fairly good", "With grade = 13.5, level is 'Fairly good'")`,
            hint: 'Start with the highest: `if grade >= 16: level = "Very good"`, then `elif grade >= 14:` …',
            solution: py`
              grade = 13.5
              if grade >= 16:
                  level = "Very good"
              elif grade >= 14:
                  level = "Good"
              elif grade >= 12:
                  level = "Fairly good"
              elif grade >= 10:
                  level = "Pass"
              else:
                  level = "Fail"
              print(level)`}),
          exercise({title: 'Ticket price', level: 2,
            task: ['A museum ticket costs **200** MRU. Children **under 12** and people **65 or older** pay **100**. Create `price` for the variable `age` and print it.', 'The checker uses `age = 70`.'],
            starter: 'age = 70\n',
            check: py`check(price == 100, "With age = 70, price is 100")`,
            hint: 'One condition with `or`: `if age < 12 or age >= 65:`',
            solution: py`
              age = 70
              if age < 12 or age >= 65:
                  price = 100
              else:
                  price = 200
              print(price)`}),
          exercise({title: 'Was it a good bac year?', level: 3,
            task: ['In 2024: **47 217** candidates, **10 422** admitted.', 'Compute the admission `rate` in %. Then print `Good year` if the rate is **above 15 %**, `Average year` if between 10 and 15 %, `Hard year` otherwise.'],
            starter: 'candidates = 47217\nadmitted = 10422\n',
            check: py`
              check(abs(rate - 22.07) < 0.01, "rate is about 22.07")
              check("Good year" in OUTPUT, "Prints: Good year")`,
            hint: 'rate = admitted / candidates * 100',
            solution: py`
              candidates = 47217
              admitted = 10422
              rate = admitted / candidates * 100
              if rate > 15:
                  print("Good year")
              elif rate >= 10:
                  print("Average year")
              else:
                  print("Hard year")`})
        ]}
      ]},

      {title: 'Wrap-up', steps: [
        {title: 'What you take away', blocks: [
          note('ele', '- Comparisons `== != < > <= >=` give `True` or `False`. `==` compares, `=` stores.', '- `if condition:` then an **indented** block. `elif` for other cases, `else` for the rest.',
            '- Python stops at the **first** true condition: strictest first.', '- `and` (both), `or` (at least one), `not`. Mixing them? Use **brackets**.')
        ]},
        {title: 'Homework', blocks: [
          exercise({homework: true, title: 'Leap year', level: 3,
            task: ['A year is a **leap year** if it is divisible by 4, **except** years divisible by 100, **unless** they are divisible by 400.', 'Create `is_leap` (`True` or `False`) for the variable `year`, and print it. Examples: 2024 → True, 1900 → False, 2000 → True.'],
            starter: 'year = 1900\n',
            check: py`check(is_leap is False, "With 1900, is_leap is False")`,
            hint: '`is_leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0`',
            solution: py`
              year = 1900
              is_leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0
              print(is_leap)`})
        ]}
      ]}
    ]
  });
})();
