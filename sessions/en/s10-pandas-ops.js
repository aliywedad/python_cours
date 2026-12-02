/* Class 11 · pandas 2 · Filter, sort, compute — English */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's10',
    intro: 'Now you can load and look at a table. Today you **ask it questions**: who? how many? which ones are the best? And you **create** new columns from the old ones.',
    goals: ['filter rows with conditions (`&`, `|`, `isin`)', 'sort with `sort_values`, `nlargest`', 'create columns from calculations, conditions and functions', 'count categories with `value_counts`'],
    parts: [
      {title: 'Filtering rows', steps: [
        {title: 'A condition selects rows', blocks: [
          text('Filtering in pandas works exactly like NumPy masks:', '1. a condition on a column, `df["city"] == "Rosso"`, gives a Series of True / False, one per row;', '2. put it inside `df[ … ]` and you keep only the rows where it is True.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            mask = df["city"] == "Rosso"
            print(mask.head())
            from_rosso = df[mask]
            print(len(from_rosso), "students from Rosso")
            from_rosso[["name", "city", "math"]]`),
          text('Read `df[df["city"] == "Rosso"]` as: "the rows of `df` **where** city equals Rosso". You can use any comparison: `==`, `!=`, `<`, `>=`…')
        ]},
        {title: 'Several conditions', blocks: [
          text('Same rules as NumPy: `&` (and), `|` (or), `~` (not), and **brackets** around each condition.',
            'For "one of these values", `.isin([...])` is shorter than many `|`.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            strong_girls = df[(df["gender"] == "F") & (df["math"] >= 15)]
            strong_girls[["name", "math"]]`),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            north = df[df["city"].isin(["Nouadhibou", "Atar"])]
            print(north["city"].unique(), len(north))`),
          note('bug', '`df[df.math > 10 and df.age < 18]` raises a `ValueError`. Write `df[(df.math > 10) & (df.age < 18)]`.')
        ]},
        {title: 'Counting with a filter', blocks: [
          text('Often we do not want the rows, only **how many** there are. The NumPy trick works: `.sum()` of a condition counts, `.mean()` gives the proportion.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print("Passed in math:", (df["math"] >= 10).sum())
            print("Share passed:", round((df["math"] >= 10).mean() * 100, 1), "%")
            print("Mean math in Nouakchott:", df[df["city"] == "Nouakchott"]["math"].mean().round(2))`),
          note('ele', 'Read chains from left to right: **filter** the rows, **take** a column, **compute**.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            print(len(df[df["rate"] > 15]))`,
            options: [{t: '2', ok: true, why: 'Only 2024 (22.1) and 2025 (18.8). 2023 is exactly 15.0, and `>` is strict.'}, {t: '3', why: '15.0 is not strictly greater than 15.'}, {t: '11', why: 'The filter keeps only matching rows.'}]}),
          quiz({q: 'Which line keeps the students from Atar **or** Kiffa?', options: [
            {t: '`df[df["city"] == "Atar" or "Kiffa"]`', why: '`or` does not work on columns, and the second part is not a comparison.'},
            {t: '`df[df["city"].isin(["Atar", "Kiffa"])]`', ok: true, why: '`.isin` = "is one of these values".'},
            {t: '`df[df["city"] == ["Atar", "Kiffa"]]`', why: 'You cannot compare a column with a list like this.'}
          ]}),
          quiz({q: '`df[df["city"] == "Atar"]["math"].mean()` gives…', options: [
            {t: 'The mean math grade of the whole class', why: 'The filter comes first.'}, {t: 'The mean math grade of the students from Atar', ok: true, why: 'Filter, take the column, compute.'}, {t: 'An error', why: 'This chain is valid.'}]})
        ]}
      ]},

      {title: 'Sorting', steps: [
        {title: 'sort_values', blocks: [
          text('`df.sort_values("column")` sorts the rows by a column, smallest first. Add `ascending=False` for the biggest first. With a **list** of columns, pandas sorts by the first one, then by the second one inside equal values.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df.sort_values("rate", ascending=False).head(3)`, {title: 'Top 3 bac years'}),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.sort_values(["city", "math"], ascending=[True, False])[["city", "name", "math"]].head(8)`, {note: 'Sort by city (A→Z), and inside each city by math (best first).'})
        ]},
        {title: 'Methods return a new table', blocks: [
          text('Like string methods, most pandas methods **do not change** the table: they **return a new one**. If you do not store the result, it is lost.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df.sort_values("rate")              # result lost
            print(df["year"].iloc[0])           # still 2015
            df = df.sort_values("rate")         # result stored
            print(df["year"].iloc[0])           # now 2016, the worst year`),
          note('bug', 'If "nothing happened" after a pandas method, you probably forgot `df = …`.')
        ]},
        {title: 'nlargest and nsmallest', blocks: [
          text('For "the top n" or "the bottom n", `nlargest(n, "column")` and `nsmallest(n, "column")` are shorter than sorting then `head`.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print(df.nlargest(3, "study_hours")[["name", "study_hours", "math"]])
            print(df.nsmallest(3, "math")[["name", "math"]])`)
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df.sort_values("rate")
            print(df.iloc[0]["year"])`,
            options: [
              {t: '2016.0', why: '`sort_values` does not change `df`…'},
              {t: '2015.0', ok: true, why: '`sort_values` returns a new table; `df` is unchanged. Write `df = df.sort_values("rate")` to keep it.'},
              {t: '2024.0', why: 'And anyway, without `ascending=False` the smallest comes first.'}
            ]}),
          quiz({q: 'Which line gives the 5 best english grades, best first?', options: [
            {t: '`df.sort_values("english").head(5)`', why: 'That sorts smallest first: these are the 5 worst.'},
            {t: '`df.nlargest(5, "english")`', ok: true, why: 'The 5 biggest values, best first. `sort_values("english", ascending=False).head(5)` also works.'},
            {t: '`df["english"].max(5)`', why: '`max` gives only one value.'}
          ]})
        ]}
      ]},

      {title: 'Creating columns', steps: [
        {title: 'Calculations on whole columns', blocks: [
          text('`df["new"] = …` adds a column (or replaces it if it exists). The calculation is done **row by row**, without a loop, like NumPy.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df["failed"] = df["candidates"] - df["admitted"]
            df["rate_check"] = (df["admitted"] / df["candidates"] * 100).round(1)
            df.tail(3)`)
        ]},
        {title: 'An average across several columns', blocks: [
          text('`.mean()` on several columns computes **one mean per column** by default (down the rows). With `axis=1`, it computes **one mean per row** (across the columns): perfect for the average of a student.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            subjects = ["math", "physics", "french", "english"]
            print(df[subjects].mean().round(2))           # one per subject
            df["average"] = df[subjects].mean(axis=1).round(2)   # one per student
            df[["name"] + subjects + ["average"]].head()`),
          note('ele', '`axis=0` (default) = down the rows, one result per **column**. `axis=1` = across the columns, one result per **row**.')
        ]},
        {title: 'A column from a condition', blocks: [
          text('A comparison gives a True / False column. `np.where(condition, if_true, if_false)` gives a column of two possible values: a vectorised `if / else`.'),
          code(py`
            import pandas as pd
            import numpy as np
            df = pd.read_csv("students.csv")
            df["passed"] = df["math"] >= 10
            df["result"] = np.where(df["math"] >= 10, "Pass", "Fail")
            df[["name", "math", "passed", "result"]].head()`)
        ]},
        {title: 'apply: your own function on every value', blocks: [
          text('For more than two cases, write a function (class 7) and `.apply()` it: pandas calls it on **every value** of the column and builds a new column with the results.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")

            def level(g):
                if g >= 16: return "Very good"
                if g >= 14: return "Good"
                if g >= 12: return "Fairly good"
                if g >= 10: return "Pass"
                return "Fail"

            df["level"] = df["math"].apply(level)
            df[["name", "math", "level"]].head(8)`, {note: 'Notice: `apply(level)`, without brackets after `level`. We give the function itself, pandas calls it.'})
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'Which line gives **each student’s** average of math and physics?', options: [
            {t: '`df[["math", "physics"]].mean()`', why: 'Without `axis=1`, you get one mean per subject.'},
            {t: '`df[["math", "physics"]].mean(axis=1)`', ok: true, why: '`axis=1`: across the columns, one result per row.'},
            {t: '`df["math"] + df["physics"] / 2`', why: 'Brackets! Only physics is divided.'}
          ]}),
          predict({code: py`
            import pandas as pd
            import numpy as np
            s = pd.Series([12, 8, 15])
            print(" ".join(np.where(s >= 10, "P", "F")))`,
            options: [{t: 'P F P', ok: true, why: '12 ≥ 10 → P, 8 → F, 15 → P.'}, {t: 'P P P', why: '8 is below 10.'}, {t: 'True False True', why: '`np.where` replaces True / False by the two values given.'}]}),
          predict({code: py`
            import pandas as pd
            df = pd.DataFrame({"price": [100, 250], "qty": [3, 2]})
            df["total"] = df["price"] * df["qty"]
            print(list(df["total"]))`,
            options: [{t: '[300, 500]', ok: true, why: 'Row by row: 100 × 3 and 250 × 2.'}, {t: '[800]', why: 'One result per row, not a total.'}, {t: '[350, 5]', why: '`*` multiplies, row by row.'}]})
        ]}
      ]},

      {title: 'Counting categories', steps: [
        {title: 'value_counts', blocks: [
          text('`column.value_counts()` counts how many times **each value** appears, sorted from the most frequent. It is the word-count dict of class 6, in one call.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df["city"].value_counts()`),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print(df["city"].value_counts(normalize=True).round(2))
            print(df["city"].value_counts().idxmax())`, {note: '`normalize=True` gives proportions; `.idxmax()` gives the most frequent value.'})
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'In `sales.csv`, which line answers "which product is ordered most often?"', options: [
            {t: '`sales["product_id"].max()`', why: '`max` of an id is the "biggest" text, not the most frequent.'},
            {t: '`sales["product_id"].value_counts().idxmax()`', ok: true, why: 'Count each product, then take the label of the biggest count.'},
            {t: '`sales["quantity"].sum()`', why: 'That is the total number of items sold.'}
          ]}),
          predict({code: py`
            import pandas as pd
            s = pd.Series(["tea", "rice", "tea", "tea"])
            print(s.value_counts()["tea"])`,
            options: [{t: '3', ok: true, why: '"tea" appears 3 times.'}, {t: '1', why: '`value_counts` counts all the occurrences.'}, {t: '0.75', why: 'That would be with `normalize=True`.'}]})
        ]}
      ]},

      {title: 'Practice', steps: [
        {title: 'Your turn', blocks: [
          exercise({title: 'Filter the bac years', level: 1,
            task: ['Create `recent`: the rows of `bac.csv` from **2020** onwards.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("bac.csv")\n',
            check: py`check(list(recent["year"]) == [2020, 2021, 2022, 2023, 2024, 2025], "recent has the years 2020 to 2025")`,
            hint: '`df[df["year"] >= 2020]`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("bac.csv")
              recent = df[df["year"] >= 2020]
              recent`}),
          exercise({title: 'Sort and top 5', level: 2,
            task: ['From `students.csv`, create `top5`: the **5 best students in english**, best first, with only the columns `name` and `english`.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(list(top5.columns) == ["name", "english"], "Only the columns name and english")
              check(len(top5) == 5, "5 rows")
              check(list(top5["english"]) == sorted(d["english"], reverse=True)[:5], "The 5 best grades, best first")`,
            hint: '`df.sort_values("english", ascending=False).head(5)[["name", "english"]]`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              top5 = df.sort_values("english", ascending=False).head(5)[["name", "english"]]
              top5`}),
          exercise({title: 'The average column', level: 2,
            task: ['Add a column `average` (mean of math, physics, french, english for each student). Then store in `n_above_12` how many students have an average of **at least 12**.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              a = d[["math", "physics", "french", "english"]].mean(axis=1)
              check("average" in df.columns, "df has an average column")
              check(((df["average"] - a).abs() < 0.01).all(), "average is correct for every student")
              check(n_above_12 == int((a >= 12).sum()), "n_above_12 is correct")`,
            hint: '`.mean(axis=1)` on the 4 columns. Then `(df["average"] >= 12).sum()`.',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              df["average"] = df[["math", "physics", "french", "english"]].mean(axis=1)
              n_above_12 = (df["average"] >= 12).sum()
              print(n_above_12)`}),
          exercise({title: 'Hard-working and successful', level: 3,
            task: ['How many students study **at least 8 hours** a week **and** have **at least 14** in math? Store the answer in `n`, and their names (a list) in `names`.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              sel = d[(d.study_hours >= 8) & (d.math >= 14)]
              check(n == len(sel), "n is correct")
              check(sorted(list(names)) == sorted(sel.name), "names is correct")`,
            hint: 'Two conditions with `&` and brackets. `list(selection["name"])` gives the names.',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              sel = df[(df["study_hours"] >= 8) & (df["math"] >= 14)]
              n = len(sel)
              names = list(sel["name"])
              print(n, names)`}),
          exercise({title: 'The most popular product', level: 2,
            task: ['In `sales.csv`, store in `top_product` the `product_id` that appears in the **most orders**.'],
            starter: 'import pandas as pd\nsales = pd.read_csv("sales.csv")\n',
            check: py`
              import pandas as pd
              s = pd.read_csv("sales.csv")
              check(top_product == s["product_id"].value_counts().idxmax(), "top_product is correct")`,
            hint: '`.value_counts().idxmax()`',
            solution: py`
              import pandas as pd
              sales = pd.read_csv("sales.csv")
              top_product = sales["product_id"].value_counts().idxmax()
              print(top_product)`})
        ]}
      ]},

      {title: 'Wrap-up', steps: [
        {title: 'What you take away', blocks: [
          note('ele', '- Filter: `df[df["col"] > x]`; combine with `&` `|` and brackets; `.isin([...])`.', '- Sort: `df.sort_values("col", ascending=False)`; `nlargest(n, "col")`.',
            '- New column: `df["new"] = calculation`; `.mean(axis=1)` across columns; `np.where(cond, a, b)`; `.apply(function)`.', '- Count categories: `.value_counts()`.', '- Methods return a **new** table: `df = df.…` to keep it.')
        ]},
        {title: 'Homework', blocks: [
          exercise({homework: true, title: 'Top and bottom', level: 2,
            task: ['With `students.csv` and an `average` column (mean of the 4 subjects):', '- `top5_names`: the names of the 5 best averages (best first)', '- `bottom5_names`: the names of the 5 lowest averages (lowest first)'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              d["a"] = d[["math", "physics", "french", "english"]].mean(axis=1)
              check(list(top5_names) == list(d.nlargest(5, "a")["name"]), "top5_names is correct")
              check(list(bottom5_names) == list(d.nsmallest(5, "a")["name"]), "bottom5_names is correct")`,
            hint: '`df.nlargest(5, "average")["name"]` and `nsmallest`.',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              df["average"] = df[["math", "physics", "french", "english"]].mean(axis=1)
              top5_names = list(df.nlargest(5, "average")["name"])
              bottom5_names = list(df.nsmallest(5, "average")["name"])
              print(top5_names)
              print(bottom5_names)`})
        ]}
      ]}
    ]
  });
})();
