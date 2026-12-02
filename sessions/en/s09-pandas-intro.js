/* Class 10 · pandas 1 · Discover a table — English */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's09',
    intro: '**pandas** is the main tool of data analysis in Python. A table is a `DataFrame`. Today: load a file, look at it from every side, and pick the rows and columns you want.',
    goals: ['load a CSV with `pd.read_csv`', 'explore with `shape`, `head`, `info`, `describe`', 'select columns and rows with `[]`, `loc`, `iloc`', 'redo the class 8 mini-project in a few lines'],
    parts: [
      {title: 'Your first DataFrame', steps: [
        {title: 'What is pandas?', blocks: [
          text('**pandas** is a library for **tables**. It brings two objects:',
            '- a **DataFrame**: a whole table, with named **columns** and **rows**;', '- a **Series**: one single column (like a NumPy array with labels).',
            'Every row has a label called the **index** (by default 0, 1, 2…). pandas uses NumPy inside, so all the tricks of class 9 (calculations on whole columns, masks) work here too. By convention we import it as `pd`.')
        ]},
        {title: 'Loading a file', blocks: [
          text('`pd.read_csv("file.csv")` reads a CSV file and returns a DataFrame. pandas reads the header, splits the columns, and **guesses the types** (numbers become numbers).'),
          code(py`
            import pandas as pd

            df = pd.read_csv("bac.csv")
            df`, {title: 'The real bac file, again', note: 'The last line is just `df`: in a notebook, writing a variable alone **shows** it. Here it appears as a table.'}),
          note('pip', 'In class 8 this took a `with open`, a `DictReader`, and a loop to convert every column. pandas did it all in one line.')
        ]},
        {title: 'First look: shape, head, tail', blocks: [
          text('A real table can have thousands of rows: you never print it all. Three tools to get a first idea:',
            '- `df.shape`: the size, as **(rows, columns)**;', '- `df.head(n)`: the first n rows (5 by default);', '- `df.tail(n)`: the last n rows.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print(df.shape)
            df.head()`),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.tail(3)`)
        ]},
        {title: 'info(): types and missing values', blocks: [
          text('`df.info()` lists every column with:', '- the number of **non-missing** values (if it is lower than the number of rows, some values are missing);', '- the **type**: `int64` (whole numbers), `float64` (decimals), `object` (text).'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.info()`),
          note('bug', 'If a column of numbers shows `object`, it contains some **text** (for example `"12,5"` or `"absent"`). You will learn to fix that in class 12.')
        ]},
        {title: 'describe(): statistics in one line', blocks: [
          text('`df.describe()` computes, for every number column: `count`, `mean`, `std`, `min`, the **quartiles** `25%`, `50%`, `75%`, and `max`.',
            'The quartiles cut the sorted values in four equal parts: `25%` of the values are below the first quartile, `50%` below the second (this is the **median**), `75%` below the third.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.describe().round(1)`),
          note('ele', 'Always start an analysis with `shape`, `head()`, `info()` and `describe()`. Before answering a question, know **what is in the table**.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: '`df.shape` gives `(40, 10)`. What does it mean?', options: [
            {t: '40 columns, 10 rows', why: 'The order is always (rows, columns).'},
            {t: '40 rows, 10 columns', ok: true, why: '40 students (rows), 10 pieces of information each (columns).'},
            {t: '400 cells', why: 'That is 40 × 10, but `shape` gives the two sizes.'}
          ]}),
          quiz({q: 'In `describe()`, which line is the **median**?', options: [
            {t: '`mean`', why: 'That is the average.'}, {t: '`50%`', ok: true, why: 'Half the values are below: the median.'}, {t: '`std`', why: 'That is the spread.'}]}),
          quiz({q: '`info()` shows `math  38 non-null  float64` for a table of 40 rows. What does it tell you?', options: [
            {t: '2 math grades are missing', ok: true, why: '38 values out of 40 are present.'}, {t: 'The column has 38 different values', why: '"non-null" counts present values, not different ones.'}, {t: 'The column is text', why: '`float64` means decimal numbers.'}]}),
          predict({code: py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            print(len(df), len(df.columns))`,
            options: [{t: '11 4', ok: true, why: '11 years (rows), 4 columns: year, candidates, admitted, rate.'}, {t: '4 11', why: '`len(df)` counts the rows.'}, {t: '44', why: 'Two numbers are printed.'}]})
        ]}
      ]},

      {title: 'Selecting columns', steps: [
        {title: 'One column = a Series', blocks: [
          text('`df["name"]` gives one column, as a **Series**. All the NumPy summaries work on it: `.mean()`, `.median()`, `.std()`, `.min()`, `.max()`, `.sum()`…'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            math = df["math"]
            print(type(math))
            print(math.head())
            print("mean:", math.mean(), " max:", math.max())`),
          text('`df.math` is a shortcut for `df["math"]`. It does not work if the name has spaces or special characters, so `df["…"]` is the safe habit.')
        ]},
        {title: 'Several columns = a DataFrame', blocks: [
          text('To keep several columns, give a **list** of names: `df[["a", "b"]]`. The result is a smaller DataFrame.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df[["name", "city", "math"]].head()`),
          note('bug', 'Two pairs of brackets: the outer ones **select**, the inner ones make a **list**. `df["name", "city"]` gives a `KeyError`.')
        ]},
        {title: 'Column names and unique values', blocks: [
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print(df.columns)
            print(df["city"].unique())
            print(df["city"].nunique(), "different cities")`),
          text('`.unique()` lists the different values of a column, `.nunique()` counts them. Very useful on text columns, to see the categories (and spot spelling problems).')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'Which line gives a table with only the columns `name` and `math`?', options: [
            {t: '`df["name", "math"]`', why: 'One pair of brackets: pandas looks for a single column called ("name", "math").'},
            {t: '`df[["name", "math"]]`', ok: true, why: 'A list of names inside the brackets.'},
            {t: '`df.name.math`', why: 'This does not select two columns.'}
          ]}),
          predict({code: py`
            import pandas as pd
            s = pd.Series([12, 8, 15])
            print(s.mean(), s.max())`,
            options: [{t: '11.666666666666666 15', ok: true, why: '(12 + 8 + 15) / 3 and the biggest value.'}, {t: '35 15', why: '`.mean()` is the average, not the sum.'}, {t: '11.67 15', why: 'pandas does not round by itself.'}]}),
          quiz({q: 'What does `df["city"].nunique()` give?', options: [
            {t: 'The list of cities', why: 'That is `.unique()`.'}, {t: 'The number of different cities', ok: true, why: '"n" unique: the count.'}, {t: 'The number of rows', why: 'That is `len(df)`.'}]})
        ]}
      ]},

      {title: 'Selecting rows', steps: [
        {title: 'iloc: by position', blocks: [
          text('`df.iloc[…]` (integer location) selects rows by **position**, like a list: 0 is the first row, -1 the last, and slices work.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            print(df.iloc[0])          # the first row, as a Series
            df.iloc[-3:]               # the last 3 rows`)
        ]},
        {title: 'loc: by label and by condition', blocks: [
          text('`df.loc[rows, columns]` selects by **label**. The rows can be a **condition** (a mask, exactly like NumPy), and the columns a name or a list of names.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df.loc[df["year"] >= 2022, ["year", "rate"]]`),
          text('Read it as: "the rows **where** year ≥ 2022, the columns year and rate".')
        ]},
        {title: 'A meaningful index', blocks: [
          text('By default the index is 0, 1, 2… `set_index("column")` uses a column as the row labels instead. Then `loc` can find a row by its meaning.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df = df.set_index("year")       # the years become the row labels
            print(df.loc[2024])
            print(df.loc[2024, "rate"])`),
          note('ele', '`iloc` = **position** (0, 1, 2…). `loc` = **label** (or condition). With a default index, both look the same; after `set_index`, they are different.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'After `set_index("year")`, how do you get the rate of 2019?', options: [
            {t: '`df.iloc[2019, "rate"]`', why: '`iloc` uses positions, and there is no position 2019.'},
            {t: '`df.loc[2019, "rate"]`', ok: true, why: '`loc` uses labels: the year is now the label of the row.'},
            {t: '`df["rate"][4]`', why: 'Avoid mixing positions and labels like this.'}
          ]}),
          predict({code: py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            print(len(df.loc[df["rate"] > 15]))`,
            options: [{t: '2', ok: true, why: 'Only 2024 (22.1) and 2025 (18.8). 2023 is exactly 15.0.'}, {t: '3', why: '15.0 is not strictly greater than 15.'}, {t: '11', why: 'The condition keeps only matching rows.'}]}),
          quiz({q: 'Which line gives the **first row** of a DataFrame?', options: [
            {t: '`df.iloc[0]`', ok: true, why: 'Position 0.'}, {t: '`df[0]`', why: '`df[0]` looks for a **column** called 0.'}, {t: '`df.loc[-1]`', why: 'There is no label -1, and -1 would mean the last one anyway.'}]})
        ]}
      ]},

      {title: 'The mini-project, in pandas', steps: [
        {title: 'Class 8 in 6 lines', blocks: [
          text('Remember the mini-project of class 8: about 30 lines with `csv`, loops and accumulators. Here it is with pandas.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")

            print("Years:", len(df))
            print("Average rate:", df["rate"].mean().round(1))
            print("Best year:", df.loc[df["rate"].idxmax(), "year"])
            print("Worst year:", df.loc[df["rate"].idxmin(), "year"])
            print("Total candidates:", df["candidates"].sum())`),
          text('`.idxmax()` gives the **label** of the row where the max is (like `argmax` in NumPy, but with the index). Then `df.loc[that_label, "year"]` reads the year of that row.'),
          note('owl', 'Compare with your class 8 code. Same answers? How many lines did it take you?')
        ]}
      ]},

      {title: 'Practice', steps: [
        {title: 'Your turn', blocks: [
          exercise({title: 'Load and measure', level: 1,
            task: ['Load `students.csv` into `df`. Store the number of rows in `n_rows` and the number of columns in `n_cols`.'],
            starter: 'import pandas as pd\n',
            check: py`
              check(n_rows == 40, "n_rows is 40")
              check(n_cols == 10, "n_cols is 10")`,
            hint: '`n_rows, n_cols = df.shape`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              n_rows, n_cols = df.shape
              print(n_rows, n_cols)`}),
          exercise({title: 'Five numbers', level: 2,
            task: ['From `students.csv`, compute: `avg_math` (mean), `med_math` (median), `best_english` (max of english), `total_hours` (sum of study_hours), `n_cities` (number of different cities).'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(abs(avg_math - d.math.mean()) < 1e-9, "avg_math is correct")
              check(med_math == d.math.median(), "med_math is correct")
              check(best_english == d.english.max(), "best_english is correct")
              check(total_hours == d.study_hours.sum(), "total_hours is correct")
              check(n_cities == 6, "n_cities is 6")`,
            hint: '`df["math"].mean()`, `.median()`, `.max()`, `.sum()`, `.nunique()`.',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              avg_math = df["math"].mean()
              med_math = df["math"].median()
              best_english = df["english"].max()
              total_hours = df["study_hours"].sum()
              n_cities = df["city"].nunique()
              print(avg_math, med_math, best_english, total_hours, n_cities)`}),
          exercise({title: 'Pick a sub-table', level: 2,
            task: ['Create `small`: only the columns `name`, `city` and `math`, for the **first 10** students.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              check(list(small.columns) == ["name", "city", "math"], "small has the columns name, city, math (in this order)")
              check(len(small) == 10, "small has 10 rows")
              check(small.iloc[0]["name"] == "Aminata", "It starts with the first student")`,
            hint: '`df[["name", "city", "math"]].head(10)`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              small = df[["name", "city", "math"]].head(10)
              small`}),
          exercise({title: 'Students of Rosso', level: 2,
            task: ['With `loc`, create `rosso`: the rows of the students from **Rosso**, with only the columns `name` and `math`.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(list(rosso.columns) == ["name", "math"], "Only the columns name and math")
              check(len(rosso) == int((d.city == "Rosso").sum()), "One row per student from Rosso")`,
            hint: '`df.loc[df["city"] == "Rosso", ["name", "math"]]`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              rosso = df.loc[df["city"] == "Rosso", ["name", "math"]]
              rosso`}),
          exercise({title: 'Who is the best in math?', level: 3,
            task: ['Store in `best` the **name** of the student with the highest math grade (the first one if there is a tie).'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(best == d.loc[d.math.idxmax(), "name"], "best is the right name")`,
            hint: '`df.loc[df["math"].idxmax(), "name"]`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              best = df.loc[df["math"].idxmax(), "name"]
              print(best)`})
        ]}
      ]},

      {title: 'Wrap-up', steps: [
        {title: 'What you take away', blocks: [
          note('ele', '- `import pandas as pd`; `df = pd.read_csv("file.csv")`. A DataFrame = a table; a Series = a column.', '- Explore: `df.shape`, `df.head()`, `df.info()`, `df.describe()`.',
            '- A column: `df["col"]`. Several: `df[["a", "b"]]`. `.unique()`, `.nunique()`.', '- Rows: `df.iloc[pos]` (position), `df.loc[label_or_condition, columns]` (label).', '- `.idxmax()` / `.idxmin()` find **where** the max / min is.')
        ]},
        {title: 'Homework', blocks: [
          exercise({homework: true, title: '5 observations', level: 2,
            task: ['Explore `sales.csv` (orders of an imaginary shop) with `shape`, `head`, `info`, `describe`, `unique`…', 'Then **print 5 sentences** about the data, each with a number. Example: `There are 110 orders.`'],
            starter: 'import pandas as pd\nsales = pd.read_csv("sales.csv")\n',
            check: py`
              lines = [l for l in OUTPUT.split("\n") if l.strip() and any(c.isdigit() for c in l) and len(l.split()) >= 3]
              check(len(lines) >= 5, "At least 5 printed sentences contain a number (" + str(len(lines)) + " found)")`,
            hint: 'Ideas: number of orders, first and last date, number of cities, biggest quantity, average quantity.',
            solution: py`
              import pandas as pd
              sales = pd.read_csv("sales.csv")
              print(f"There are {len(sales)} orders.")
              print(f"Orders go from {sales['date'].min()} to {sales['date'].max()}.")
              print(f"Customers come from {sales['city'].nunique()} cities.")
              print(f"The biggest order has {sales['quantity'].max()} items.")
              print(f"On average an order has {sales['quantity'].mean():.1f} items.")`})
        ]}
      ]}
    ]
  });
})();
