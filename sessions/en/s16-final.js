/* Class 17 · Presentations and final quiz — English */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's16',
    intro: 'Last class! First you **present** your analysis. Then a **20-question quiz** on the whole course. The page counts the questions you get right at the first try.',
    goals: ['present an analysis in 5 minutes', 'review the whole course in 20 questions'],
    parts: [
      {title: 'Presenting your analysis', steps: [
        {title: '5 minutes, 4 parts', blocks: [
          text('A good presentation tells a short story: a question, the data, what you found, what it means.',
            '| Part | Time | What to say |', '|---|---|---|',
            '| Question | 30 s | What did you want to know, and why is it interesting? |',
            '| Data and cleaning | 1 min | Which file, how many rows, what you fixed |',
            '| Results | 3 min | One chart per question. Say the **message** first, then show the chart as proof |',
            '| Conclusion | 30 s | The answers in one sentence each, and the limits |'),
          note('ele', 'Start each chart with its message: "Food is three quarters of the revenue", **then** show the bars. The audience should never wonder what to look at.'),
          note('bug', 'Do not show your code on the slides. Show the **results**. Keep the code ready if someone asks.'),
          teacher('Timing for a class of 20: 5 min talk + 1 min question each ≈ 2 h. Split over the first part of the class, or ask for 3-minute talks. Suggested final grade: homework 20 %, mini-project 20 %, final project 40 %, final quiz 20 %.')
        ]}
      ]},

      {title: 'Final quiz · Python basics', steps: [
        {title: 'Questions 1–5', review: true, blocks: [
          predict({q: '**1.** What does this print?', code: py`
            x = "5"
            y = 3
            print(x * y)`,
            options: [{t: '15', why: '`x` is text.'}, {t: '555', ok: true, why: 'Text × number repeats the text.'}, {t: 'TypeError', why: '`str * int` is allowed (repetition). `str + int` is not.'}]}),
          predict({q: '**2.** What does this print?', code: py`print(17 // 5, 17 % 5)`,
            options: [{t: '3 2', ok: true, why: '17 = 5 × 3 + 2.'}, {t: '3.4 2', why: '`//` is whole division.'}, {t: '2 3', why: 'Quotient first, then remainder.'}]}),
          predict({q: '**3.** What does this print?', code: py`
            grade = 12
            if grade >= 16:
                print("Very good")
            elif grade >= 10:
                print("Pass")
            else:
                print("Fail")`,
            options: [{t: 'Very good', why: '12 < 16.'}, {t: 'Pass', ok: true, why: 'The first true condition is `grade >= 10`.'}, {t: 'Pass\nFail', why: 'Only one block of an if / elif / else runs.'}]}),
          predict({q: '**4.** What does this print?', code: py`
            x = [4, 8, 15, 16, 23, 42]
            print(x[1:3], x[-1])`,
            options: [{t: '[4, 8, 15] 42', why: 'Index 1 is 8.'}, {t: '[8, 15] 42', ok: true, why: 'Positions 1 and 2 (3 excluded), and the last value.'}, {t: '[8, 15, 16] 23', why: 'The end of a slice is excluded; -1 is the last.'}]}),
          predict({q: '**5.** What does this print?', code: py`
            total = 0
            for n in [2, 5, 1]:
                total += n
            print(total)`,
            options: [{t: '8', ok: true, why: 'An accumulator: 0 + 2 + 5 + 1.'}, {t: '1', why: '`+=` adds, it does not replace.'}, {t: '[2, 5, 1]', why: '`total` is a number.'}]})
        ]}
      ]},

      {title: 'Final quiz · Collections, functions, files', steps: [
        {title: 'Questions 6–10', review: true, blocks: [
          predict({q: '**6.** What does this print?', code: py`
            d = {"tea": 120, "rice": 1150}
            d["tea"] = 130
            print(d["tea"], len(d))`,
            options: [{t: '130 2', ok: true, why: 'Replacing a key does not add one.'}, {t: '120 2', why: 'The second line replaces the value.'}, {t: '130 3', why: 'Keys are unique.'}]}),
          quiz({q: '**7.** Which line counts how many times each word appears, in a dict `counts`?', options: [
            {t: '`counts[w] = counts.get(w, 0) + 1`', ok: true, why: 'Current count (or 0), plus one.'},
            {t: '`counts[w] = 1`', why: 'That always resets to 1.'},
            {t: '`counts.append(w)`', why: 'Dicts have no `append`.'}]}),
          predict({q: '**8.** What does this print?', code: py`
            def f(x):
                print(x * 2)

            r = f(4)
            print(r)`,
            options: [{t: '8\n8', why: '`f` has no `return`.'}, {t: '8\nNone', ok: true, why: '`f` prints 8 but returns `None`.'}, {t: 'None', why: '`f(4)` still prints 8.'}]}),
          quiz({q: '**9.** The median of `[3, 100, 5, 4, 6]` is…', options: [
            {t: '23.6', why: 'That is the mean, pulled up by 100.'}, {t: '5', ok: true, why: 'Sorted: 3, 4, **5**, 6, 100.'}, {t: '4', why: 'Sort first!'}]}),
          quiz({q: '**10.** You read a CSV with `csv.DictReader`. What is the type of `row["age"]`?', options: [
            {t: '`int`', why: 'Python does not guess types when reading a text file.'}, {t: '`str`', ok: true, why: 'Everything read from a file is text. Convert with `int()`.'}, {t: '`float`', why: 'Only if you convert it.'}]})
        ]}
      ]},

      {title: 'Final quiz · NumPy and pandas', steps: [
        {title: 'Questions 11–15', review: true, blocks: [
          predict({q: '**11.** What does this print?', code: py`
            import numpy as np
            a = np.array([4, 12, 15, 8])
            print((a >= 10).sum())`,
            options: [{t: '2', ok: true, why: 'True counts as 1: two values are ≥ 10.'}, {t: '27', why: 'We sum the mask, not the values.'}, {t: '39', why: 'That is the sum of all values.'}]}),
          quiz({q: '**12.** `df.shape` is `(250, 8)`. The table has…', options: [
            {t: '250 rows, 8 columns', ok: true, why: 'Always (rows, columns).'}, {t: '8 rows, 250 columns', why: 'Rows first.'}, {t: '2000 rows', why: 'That is the number of cells.'}]}),
          quiz({q: '**13.** Which line keeps the students from Rosso **with** math ≥ 12?', options: [
            {t: '`df[df["city"] == "Rosso" and df["math"] >= 12]`', why: '`and` does not work on columns: `ValueError`.'},
            {t: '`df[(df["city"] == "Rosso") & (df["math"] >= 12)]`', ok: true, why: '`&` with brackets around each condition.'},
            {t: '`df["Rosso"]["math"] >= 12`', why: '"Rosso" is a value, not a column.'}]}),
          quiz({q: '**14.** "Average math grade per city" in pandas is…', options: [
            {t: '`df.groupby("city")["math"].mean()`', ok: true, why: 'Split by city, compute the mean of math, combine.'},
            {t: '`df["city"].mean()`', why: 'You cannot average city names.'},
            {t: '`df.sort_values("city").mean()`', why: 'Sorting does not create groups.'}]}),
          predict({q: '**15.** What does this print?', code: py`
            import pandas as pd
            df = pd.DataFrame({"x": [3, 1, 2]})
            df.sort_values("x")
            print(list(df["x"]))`,
            options: [{t: '[1, 2, 3]', why: 'Was the result stored?'}, {t: '[3, 1, 2]', ok: true, why: '`sort_values` returns a new table; `df` is unchanged.'}]})
        ]}
      ]},

      {title: 'Final quiz · Cleaning and charts', steps: [
        {title: 'Questions 16–20', review: true, blocks: [
          quiz({q: '**16.** A column of grades has type `object` instead of `float`. The most likely reason?', options: [
            {t: 'There are missing values', why: 'NaN alone keeps a float column.'},
            {t: 'Some values are text, like "12,5" or "absent"', ok: true, why: 'One non-numeric value turns the whole column into text. Fix with `pd.to_numeric(..., errors="coerce")`.'},
            {t: 'The grades are too big', why: 'Size does not change the type.'}]}),
          quiz({q: '**17.** After `sales.merge(products, on="product_id", how="left")`, some prices are `NaN`. Why?', options: [
            {t: 'Those products are free', why: 'NaN means missing, not 0.'},
            {t: 'Some `product_id` in `sales` do not exist in `products`', ok: true, why: 'A left join keeps every sale; without a match, the new columns are empty.'},
            {t: 'merge always creates NaN', why: 'Only when keys do not match.'}]}),
          quiz({q: '**18.** You want to show how the bac rate **changed from 2015 to 2025**. Which chart?', options: [
            {t: 'Line', ok: true, why: 'Change over time → line.'}, {t: 'Pie', why: 'A pie shows parts of a whole, not time.'}, {t: 'Histogram', why: 'A histogram shows the spread of one variable.'}]}),
          quiz({q: '**19.** Which is the best chart **title**?', options: [
            {t: '"Revenue per category"', why: 'That is the topic.'}, {t: '"Food brings three quarters of the revenue"', ok: true, why: 'The title states the message; the chart proves it.'}, {t: '"Chart 1"', why: 'Says nothing.'}]}),
          quiz({q: '**20.** The scatter of study hours vs grades shows a correlation of 0.5. You can say…', options: [
            {t: 'Studying more **causes** better grades', why: 'Correlation is not causation.'},
            {t: 'Students who study more **tend** to have better grades', ok: true, why: 'A link, described honestly. Other factors may explain both.'},
            {t: 'There is no link', why: '0.5 is a clear positive link.'}]})
        ]}
      ]},

      {title: 'What next?', steps: [
        {title: 'You made it', blocks: [
          note('pip', 'In 17 classes you went from `print("Hello")` to a full analysis with pandas and charts. Look at the end of this page for your score.'),
          text('### Keep going', '- Install **Anaconda** or use **Google Colab**, and redo one exercise per day on your own computer.',
            '- Find open data: national statistics, the World Bank, open data portals. Ask your own questions.',
            '- Next topics: **interactive charts** (Plotly), **statistics** (scipy, statsmodels), **machine learning** (scikit-learn).'),
          exercise({title: 'Last challenge', level: 3,
            task: ['In one cell, using `bac.csv`: compute the number of **failed** candidates per year, find the year with the **most failed** candidates, and store it in `worst_failures`.'],
            starter: 'import pandas as pd\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("bac.csv")
              d["f"] = d.candidates - d.admitted
              check(worst_failures == d.loc[d.f.idxmax(), "year"], "worst_failures is correct")`,
            hint: 'A new column `failed = candidates - admitted`, then `.idxmax()` and `.loc`.',
            solution: py`
              import pandas as pd
              df = pd.read_csv("bac.csv")
              df["failed"] = df["candidates"] - df["admitted"]
              worst_failures = df.loc[df["failed"].idxmax(), "year"]
              print(worst_failures, df["failed"].max())`})
        ]}
      ]}
    ]
  });
})();
