/* Class 8 · Files, modules, mini-project — English
   Mini-project: analyse bac.csv in pure Python (redone with pandas in class 10). */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, html, py} = B;

  Course.session({
    id: 's07',
    intro: 'Real data lives in **files**. Today you open one, read it, and answer real questions about the Mauritanian bac, with only the Python you already know.',
    goals: ['use a module with `import`', 'read a text file and a CSV file (`csv.DictReader`)', 'convert the text values to numbers', 'protect code with `try / except`', 'finish a small data analysis in pure Python'],
    parts: [
      {title: 'Modules', steps: [
        {title: 'import: borrowing tools', blocks: [
          text('Python comes with hundreds of ready-made tools, grouped in **modules**: `math` for mathematics, `statistics` for statistics, `random` for chance, `csv` for CSV files… They are not loaded by default. `import` makes a module available, then you use its tools with a **dot**: `module.tool`.'),
          code(py`
            import math
            print(math.sqrt(81))          # square root
            print(math.pi)
            print(math.ceil(4.1), math.floor(4.9))   # round up, round down`),
          code(py`
            import statistics
            grades = [12, 8, 15, 10, 17, 9]
            print(statistics.mean(grades))
            print(statistics.median(grades))`, {note: '`statistics.median` gives 11, like **your** `median()` from last class. You now know what happens inside.'})
        ]},
        {title: 'Other ways to import', blocks: [
          text('Three forms you will meet:', '- `import math` → you write `math.sqrt(16)`', '- `from math import sqrt` → you write `sqrt(16)` directly', '- `import statistics as st` → a **nickname**: `st.mean(…)`'),
          code(py`
            from statistics import mean, median
            print(mean([1, 2, 3]), median([1, 2, 3, 10]))

            import random
            random.seed(1)                 # the same "random" numbers every time
            print(random.randint(1, 6))    # a die
            print(random.choice(["Rosso", "Atar", "Kiffa"]))`),
          note('ele', 'In data analysis you will write these lines at the top of nearly every notebook: `import pandas as pd`, `import numpy as np`, `import matplotlib.pyplot as plt`.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'After `import math`, how do you call the square root?', options: [
            {t: '`sqrt(16)`', why: 'With `import math`, write the module name first.'},
            {t: '`math.sqrt(16)`', ok: true, why: 'Module, dot, function.'},
            {t: '`math(sqrt(16))`', why: '`math` is not a function.'}
          ]}),
          quiz({q: 'What does `import pandas as pd` do?', options: [
            {t: 'It installs pandas', why: '`import` only loads a module that is already installed.'}, {t: 'It loads pandas under the short name `pd`', ok: true, why: 'Then you write `pd.read_csv(…)` instead of `pandas.read_csv(…)`.'}, {t: 'It creates a variable pd = "pandas"', why: 'It gives access to the whole module.'}]}),
          predict({code: py`
            import math
            print(math.floor(7.9) + math.ceil(0.1))`,
            options: [{t: '8', ok: true, why: 'floor(7.9) = 7 and ceil(0.1) = 1.'}, {t: '9', why: '`floor` goes down: 7.'}, {t: '8.0', why: 'floor and ceil give whole numbers.'}]})
        ]}
      ]},

      {title: 'Reading a file', steps: [
        {title: 'What is a CSV file?', blocks: [
          text('**CSV** means Comma-Separated Values. It is a plain **text** file where:', '- each **line** is a **row** of the table;', '- **commas** separate the **columns**;', '- the **first line** usually holds the column names (the **header**).',
            'You can open a CSV in a spreadsheet or in a text editor. Here are the first lines of `bac.csv`, the real Mauritanian bac results:'),
          html('<pre class="csv-preview" dir="ltr">year,candidates,admitted,rate\n2015,41986,3134,7.5\n2016,45026,2667,5.9\n2017,49993,3975,8.0</pre>'),
          note('pip', 'This file is ready inside the browser’s Python. On your own computer, put the CSV in the same folder as your notebook. The **Data** page lets you download it.')
        ]},
        {title: 'Opening and reading a file', blocks: [
          text('`open("name")` opens a file. The best way is with a `with` block: the file is **closed automatically** at the end of the block, even if there is an error. `f.read()` gives the whole content as **one string**.'),
          code(py`
            with open("bac.csv") as f:
                content = f.read()
            print(content)
            print(type(content), len(content), "characters")`),
          text('A file can also be read **line by line**, with a `for` loop: each turn gives one line (a string, with its `\\n` at the end). `.strip()` removes it, `.split(",")` cuts the line at each comma.'),
          code(py`
            with open("bac.csv") as f:
                for line in f:
                    parts = line.strip().split(",")
                    print(parts)`)
        ]},
        {title: 'csv.DictReader: rows as dicts', blocks: [
          text('Splitting by hand works, but it breaks easily (a comma inside a name…). The `csv` module does it properly. `csv.DictReader` reads the header and turns **every row into a dict**, with the column names as keys. Remember: a list of dicts is a table!'),
          code(py`
            import csv
            with open("bac.csv") as f:
                rows = list(csv.DictReader(f))

            print(len(rows), "rows")
            print(rows[0])
            print(rows[0]["admitted"], type(rows[0]["admitted"]))`),
          note('bug', 'Everything read from a text file is **text**: `"3134"`, not `3134`. Before calculating, **convert**.'),
          code(py`
            import csv
            with open("bac.csv") as f:
                rows = list(csv.DictReader(f))

            for r in rows:
                r["year"] = int(r["year"])
                r["candidates"] = int(r["candidates"])
                r["admitted"] = int(r["admitted"])
                r["rate"] = float(r["rate"])
            print(rows[-1])`, {title: 'Convert once, at the start', note: 'Good habit: convert all columns right after reading, then work with real numbers.'})
        ]},
        {title: 'Writing a file', blocks: [
          text('`open("name", "w")` opens a file for **writing** (it is created, or **replaced** if it exists). `f.write(text)` writes text; add `\\n` yourself to go to the next line. `"a"` (append) adds at the end instead of replacing.'),
          code(py`
            with open("report.txt", "w") as f:
                f.write("Bac report\n")
                f.write("Best rate: 22.1 % in 2024\n")

            with open("report.txt") as f:
                print(f.read())`)
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({q: 'Every value read from a file is…', code: py`
            with open("bac.csv") as f:
                lines = f.readlines()
            year = lines[1].split(",")[0]
            print(type(year))`,
            options: [{t: "<class 'int'>", why: 'A file is text. Python does not guess.'}, {t: "<class 'str'>", ok: true, why: 'Everything in a text file is text. Convert with `int(year)`.'}], mono: true}),
          predict({code: py`print("2024,47217,10422".split(","))`,
            options: [{t: "['2024', '47217', '10422']", ok: true, why: '`split(",")` cuts at each comma and gives a list of strings.'}, {t: '[2024, 47217, 10422]', why: 'The pieces are still text.'}, {t: "['2024,47217,10422']", why: 'The text is cut at each comma.'}]}),
          quiz({q: 'What does `open("data.txt", "w")` do if `data.txt` already exists?', options: [
            {t: 'It adds at the end', why: 'That is `"a"`.'}, {t: 'It replaces the content', ok: true, why: '`"w"` starts from an empty file. Careful!'}, {t: 'It raises an error', why: 'No error: the old content is lost.'}]}),
          quiz({q: 'With `csv.DictReader`, each row is…', options: [
            {t: 'a dict whose keys are the column names', ok: true, why: 'So you write `row["rate"]` instead of `row[3]`.'}, {t: 'a list of numbers', why: 'The values are strings, and the row is a dict.'}, {t: 'one long string', why: 'That is what `f.read()` gives.'}]})
        ]}
      ]},

      {title: 'When things go wrong: try / except', steps: [
        {title: 'Catching an error', blocks: [
          text('Real data is messy: an empty cell, `"n/a"`, a typo. Normally, one bad value stops the whole program with an error. `try / except` lets you **catch** the error and decide what to do:',
            '- the code in `try:` is attempted;', '- if an error of the named type happens, Python jumps to `except …:` instead of stopping.'),
          code(py`
            values = ["12", "15.5", "n/a", "", "9"]
            numbers = []
            for v in values:
                try:
                    numbers.append(float(v))
                except ValueError:
                    print("skipped:", repr(v))
            print(numbers)`, {note: '`repr(v)` shows the value with its quotes, so you can see an empty string `\'\'`.'}),
          note('bug', 'Do not write a bare `except:` that hides **every** error: you would also hide your own typos. Name the error you expect: `except ValueError:`.')
        ]},
        {title: 'Asking until it is right', blocks: [
          text('`while condition:` repeats a block **as long as** the condition is true. `while True:` repeats forever… until a `break` leaves the loop. Together with `try`, it makes a robust question:'),
          code(py`
            while True:
                answer = input("A grade between 0 and 20: ")
                try:
                    grade = float(answer)
                    if 0 <= grade <= 20:
                        break              # leave the loop
                    print("Out of range, again.")
                except ValueError:
                    print("That is not a number, again.")
            print("OK:", grade)`, {inputs: ['hello', '25', '14.5'], title: 'A while loop', note: 'This cell answers `hello`, then `25`, then `14.5`.'})
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            try:
                x = int("abc")
                print("converted")
            except ValueError:
                print("not a number")`,
            options: [{t: 'not a number', ok: true, why: '`int("abc")` fails: Python jumps to `except`, the `print("converted")` never runs.'}, {t: 'converted', why: 'The conversion fails first.'}, {t: 'ValueError', why: 'The error is caught by `except`.'}]}),
          quiz({q: 'Why is `except ValueError:` better than a bare `except:`?', options: [
            {t: 'It is faster', why: 'Speed is not the point.'}, {t: 'It catches only the expected error, and still shows your other mistakes', ok: true, why: 'A bare `except` would also hide a `NameError` caused by a typo.'}, {t: 'A bare except is forbidden', why: 'It is allowed, but dangerous.'}]}),
          predict({code: py`
            n = 0
            while n < 3:
                n += 1
            print(n)`,
            options: [{t: '3', ok: true, why: 'The loop stops when `n < 3` becomes false, that is when n = 3.'}, {t: '2', why: 'n is incremented one last time when it is 2.'}, {t: '0', why: 'The loop runs before the print.'}]})
        ]}
      ]},

      {title: 'Mini-project: the bac, 2015–2025', steps: [
        {title: 'The questions', blocks: [
          text('You are a data analyst for a newspaper. With **only** `csv`, loops, dicts and your functions, answer:',
            '1. How many years are in the file?', '2. What is the **average** admission rate?', '3. Which year had the **best** rate? The worst?', '4. How many candidates in total over the 11 years?', '5. Write a short report into `report.txt`.'),
          note('owl', 'Before computing: look at the file. Which year do you **guess** was the best? Write your guess down, then check.'),
          teacher('Let students work in pairs for about 40 minutes. This mini-project is graded (20 %). In class 10 they redo it in pandas in about 5 lines: the contrast is the point.')
        ]},
        {title: 'Step 1 · Load and convert', blocks: [
          exercise({title: 'Load the table', level: 1,
            task: ['Read `bac.csv` into a list of dicts `rows`, and convert `year`, `candidates`, `admitted` to `int` and `rate` to `float`.'],
            starter: 'import csv\n\n',
            check: py`
              check(len(rows) == 11, "rows has 11 rows")
              check(all(isinstance(r["year"], int) and isinstance(r["admitted"], int) for r in rows), "year and admitted are int")
              check(all(isinstance(r["rate"], float) for r in rows), "rate is float")`,
            hint: 'Copy the pattern of the "csv.DictReader" step.',
            solution: py`
              import csv
              with open("bac.csv") as f:
                  rows = list(csv.DictReader(f))
              for r in rows:
                  r["year"] = int(r["year"])
                  r["candidates"] = int(r["candidates"])
                  r["admitted"] = int(r["admitted"])
                  r["rate"] = float(r["rate"])
              print(rows[0])`})
        ]},
        {title: 'Step 2 · Answer the questions', blocks: [
          exercise({title: 'The analysis', level: 3,
            task: ['Create these variables:', '- `n_years`: number of years', '- `avg_rate`: average of the `rate` column', '- `best_year`, `worst_year`', '- `total_candidates`', 'Print a short sentence for each.'],
            starter: py`
              import csv
              with open("bac.csv") as f:
                  rows = list(csv.DictReader(f))
              for r in rows:
                  r["year"] = int(r["year"])
                  r["candidates"] = int(r["candidates"])
                  r["admitted"] = int(r["admitted"])
                  r["rate"] = float(r["rate"])

              # your analysis here
              `,
            check: py`
              check(n_years == 11, "n_years is 11")
              check(abs(avg_rate - 12.0) < 0.001, "avg_rate is 12.0")
              check(best_year == 2024, "best_year is 2024")
              check(worst_year == 2016, "worst_year is 2016")
              check(total_candidates == 520586, "total_candidates is 520 586")`,
            hint: ['- `n_years = len(rows)`', '- one loop with accumulators for the total rate and the total candidates', '- the "best so far" pattern for the best and worst year, comparing `r["rate"]`'],
            solution: py`
              import csv
              with open("bac.csv") as f:
                  rows = list(csv.DictReader(f))
              for r in rows:
                  r["year"] = int(r["year"])
                  r["candidates"] = int(r["candidates"])
                  r["admitted"] = int(r["admitted"])
                  r["rate"] = float(r["rate"])

              n_years = len(rows)
              total_rate = 0
              total_candidates = 0
              best = rows[0]
              worst = rows[0]
              for r in rows:
                  total_rate += r["rate"]
                  total_candidates += r["candidates"]
                  if r["rate"] > best["rate"]:
                      best = r
                  if r["rate"] < worst["rate"]:
                      worst = r
              avg_rate = total_rate / n_years
              best_year = best["year"]
              worst_year = worst["year"]

              print(f"{n_years} years of data")
              print(f"Average rate: {avg_rate:.1f} %")
              print(f"Best year: {best_year} ({best['rate']} %)")
              print(f"Worst year: {worst_year} ({worst['rate']} %)")
              print(f"Total candidates: {total_candidates}")`,
            explain: ['Notice: the average of the yearly rates (12.0 %) is not exactly total admitted / total candidates (63 222 / 520 586 = 12.1 %). Years with more candidates should weigh more. Here the gap is small, but it can be big. Good question for the class: which one is "the" average rate?']})
        ]},
        {title: 'Step 3 · Write the report', blocks: [
          exercise({title: 'report.txt', level: 2,
            task: ['Write a file `report.txt` with at least 3 lines summarising your findings (best year, worst year, average rate). Then read it back and print it.'],
            starter: '',
            check: py`
              txt = open("report.txt").read()
              check(len([l for l in txt.split("\n") if l.strip()]) >= 3, "report.txt has at least 3 lines")
              check("2024" in txt and "2016" in txt, "The best (2024) and worst (2016) years are in the report")`,
            hint: '`with open("report.txt", "w") as f:` then `f.write("...\\n")` three times.',
            solution: py`
              with open("report.txt", "w") as f:
                  f.write("Bac report 2015-2025\n")
                  f.write("Best year: 2024 (22.1 %)\n")
                  f.write("Worst year: 2016 (5.9 %)\n")
                  f.write("Average rate: 12.0 %\n")
              print(open("report.txt").read())`})
        ]}
      ]},

      {title: 'Wrap-up', steps: [
        {title: 'What you take away', blocks: [
          note('ele', '- `import module` then `module.tool()`. `from module import tool`. `as` gives a nickname.', '- `with open("file") as f:` reads a file; `"w"` writes (replaces), `"a"` appends.',
            '- `csv.DictReader` → a list of dicts. **Everything is text**: convert first.', '- `try / except ValueError:` survives bad values. `while` repeats as long as a condition is true.'),
          note('pip', 'You just did a whole analysis with loops: many lines for simple questions. Next class, **NumPy** and then **pandas** do the same in a few lines. But now you know what they do inside.')
        ]},
        {title: 'Homework', blocks: [
          exercise({homework: true, title: 'Students file: who studies the most?', level: 3,
            task: ['Read `students.csv` (40 imaginary students). Compute:', '- `avg_math`: the average math grade', '- `top_student`: the **name** of the student with the most `study_hours` (the first one if there is a tie)', '- `city_counts`: a dict with the number of students per city'],
            starter: 'import csv\n\n',
            check: py`
              import csv
              with open("students.csv") as f:
                  rs = list(csv.DictReader(f))
              m = sum(float(r["math"]) for r in rs) / len(rs)
              check(abs(avg_math - m) < 1e-6, "avg_math is correct")
              best = max(rs, key=lambda r: int(r["study_hours"]))
              check(top_student == best["name"], "top_student is the right name")
              cc = {}
              for r in rs:
                  cc[r["city"]] = cc.get(r["city"], 0) + 1
              check(city_counts == cc, "city_counts is correct")`,
            hint: 'Same pattern as the mini-project. Convert `math` with `float()` and `study_hours` with `int()`.',
            solution: py`
              import csv
              with open("students.csv") as f:
                  rows = list(csv.DictReader(f))

              total = 0
              best = rows[0]
              city_counts = {}
              for r in rows:
                  total += float(r["math"])
                  if int(r["study_hours"]) > int(best["study_hours"]):
                      best = r
                  city_counts[r["city"]] = city_counts.get(r["city"], 0) + 1
              avg_math = total / len(rows)
              top_student = best["name"]
              print(avg_math, top_student, city_counts)`})
        ]}
      ]}
    ]
  });
})();
