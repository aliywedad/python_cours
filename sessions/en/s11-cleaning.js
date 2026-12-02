/* Class 12 · Cleaning data — English */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's11',
    intro: 'Real data is **never** clean. Analysts often say they spend most of their time cleaning. Today you get a deliberately messy file and make it usable, step by step.',
    goals: ['**diagnose** a table: types, missing values, duplicates, spellings', 'handle **missing values** (`isna`, `dropna`, `fillna`)', 'fix **types** (`to_numeric`) and clean **text** with `.str`', 'remove **duplicates** and impossible values', 'work with **dates**'],
    parts: [
      {title: 'Diagnose first', steps: [
        {title: 'Why cleaning matters', blocks: [
          text('A calculation on dirty data gives a **wrong answer that looks right**. Some examples:',
            '- the same city written `Rosso`, `ROSSO` and ` rosso`: `value_counts` shows three cities instead of one;', '- a grade typed `12,5` (comma): the whole column becomes text, and the mean is impossible;',
            '- a row copied twice: that student counts double;', '- a grade of 25 out of 20: the mean goes up.',
            'Cleaning means **finding** these problems, **fixing** them, and **writing down** what you changed.')
        ]},
        {title: 'Meet the messy file', blocks: [
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            raw.head(10)`, {title: 'students_dirty.csv'}),
          note('owl', 'Look carefully at the first rows. How many **different problems** can you spot? Write them down before continuing.')
        ]},
        {title: 'The diagnosis checklist', blocks: [
          text('Five checks find almost every problem:',
            '1. `shape`: how many rows and columns?', '2. `dtypes` (or `info()`): is each column of the right type?', '3. `isna().sum()`: how many missing values per column?',
            '4. `duplicated().sum()`: how many rows are exact copies?', '5. `unique()` on text columns: are the categories written the same way?'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print(raw.shape)
            print()
            print(raw.dtypes)
            print()
            print("Missing values per column:")
            print(raw.isna().sum())
            print()
            print("Duplicated rows:", raw.duplicated().sum())`),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print(raw["city"].unique())
            print(raw["gender"].unique())
            print(raw["age"].unique())`)
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'Why is the `age` column of type `object` (text) and not a number?', options: [
            {t: 'Because ages are text', why: 'Ages are numbers… unless one value is not.'},
            {t: 'Because one value is "17 ans"', ok: true, why: 'One single non-numeric value is enough: pandas stores the **whole column** as text. Same for `french` with `"12,5"`.'},
            {t: 'Because of the missing value', why: 'A missing value alone gives a float column (NaN is a float).'}
          ]}),
          quiz({q: 'Which check shows that `Rosso` is written in several ways?', options: [
            {t: '`raw.shape`', why: 'Only the size.'}, {t: '`raw["city"].unique()`', ok: true, why: 'It lists every different spelling.'}, {t: '`raw.isna().sum()`', why: 'Only the missing values.'}]}),
          quiz({q: '`raw.duplicated().sum()` gives 2. What does it mean?', options: [
            {t: '2 rows are exact copies of an earlier row', ok: true, why: 'Every value is identical to a previous row.'}, {t: '2 columns have the same name', why: '`duplicated` looks at rows.'}, {t: '2 values are missing', why: 'That is `isna`.'}]})
        ]}
      ]},

      {title: 'Missing values', steps: [
        {title: 'NaN: Not a Number', blocks: [
          text('pandas marks a missing value with `NaN` ("Not a Number"). An empty cell in a CSV becomes `NaN` when it is read.',
            'Most calculations **skip** missing values silently: the mean is computed on the values that exist. Practical, but dangerous if many values are missing.'),
          code(py`
            import pandas as pd
            import numpy as np
            s = pd.Series([10, np.nan, 20])
            print(s)
            print("mean:", s.mean())
            print("count:", s.count(), "of", len(s))`)
        ]},
        {title: 'Finding the missing values', blocks: [
          text('`isna()` gives True where a value is missing. With `.sum()` you count them; inside `df[…]` you see the rows concerned.'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print(raw["math"].isna().sum(), "missing math grades")
            raw[raw["math"].isna()]`)
        ]},
        {title: 'Drop or fill?', blocks: [
          text('Two options:', '- **drop** the rows: `dropna()` (all columns) or `dropna(subset=["math"])` (only where math is missing);', '- **fill** the gaps: `fillna(value)`, for example with the median.'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print(len(raw), "rows")
            print(len(raw.dropna()), "rows without any missing value")
            print(len(raw.dropna(subset=["math"])), "rows with a math grade")`),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            filled = raw.copy()
            filled["math"] = filled["math"].fillna(filled["math"].median())
            print(filled["math"].isna().sum(), "missing now")`, {title: 'Filling with the median', note: '`.copy()` keeps the raw table untouched: always keep the original data.'}),
          text('There is no perfect rule: it depends on **why** the value is missing. Whatever you choose, **write it down** in your report.'),
          note('bug', '`fillna(0)` is often wrong. A missing grade is not a zero, a missing price is not free.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            import numpy as np
            s = pd.Series([10, np.nan, 20])
            print(s.mean())`,
            options: [{t: '15.0', ok: true, why: 'pandas ignores NaN: (10 + 20) / 2.'}, {t: '10.0', why: 'That would treat NaN as 0: (10 + 0 + 20) / 3.'}, {t: 'nan', why: 'pandas skips missing values by default.'}]}),
          quiz({q: 'A student has no math grade because they were **absent**. What should you do for the class average?', options: [
            {t: 'Fill with 0', why: 'That pretends they took the exam and got 0.'},
            {t: 'Fill with the mean', why: 'This invents a grade, and hides that the student was absent.'},
            {t: 'Leave it missing (or drop that row for this calculation), and say so', ok: true, why: 'It depends on why the value is missing; write your choice down.'}
          ]}),
          predict({code: py`
            import pandas as pd
            import numpy as np
            df = pd.DataFrame({"a": [1, np.nan, 3], "b": [4, 5, np.nan]})
            print(len(df.dropna()))`,
            options: [{t: '1', ok: true, why: 'Only the first row has no missing value.'}, {t: '2', why: 'Rows 2 and 3 each have one NaN.'}, {t: '3', why: '`dropna` removes the rows with a NaN.'}]})
        ]}
      ]},

      {title: 'Types, text, duplicates', steps: [
        {title: 'Fixing number columns', blocks: [
          text('A number column stored as text must be **converted**. Two steps:', '1. fix the text with `.str.replace` (comma → dot, remove a word);', '2. convert with `pd.to_numeric`. With `errors="coerce"`, anything that still cannot be a number becomes `NaN` instead of crashing.'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            df = raw.copy()

            df["french"] = pd.to_numeric(df["french"].str.replace(",", "."))
            df["age"] = pd.to_numeric(df["age"].str.replace(" ans", ""), errors="coerce")

            print(df.dtypes[["french", "age"]])
            print(df["french"].mean().round(2))`),
          note('ele', '`pd.to_numeric(col, errors="coerce")`: the safe way to turn a text column into numbers.')
        ]},
        {title: 'Cleaning text with .str', blocks: [
          text('A text column has a `.str` accessor: every string method of class 3, applied to **the whole column** at once: `.str.strip()`, `.str.lower()`, `.str.upper()`, `.str.title()`, `.str.replace()`, `.str.contains()`…'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            df = raw.copy()
            print("before:", df["city"].nunique(), "cities")
            df["city"] = df["city"].str.strip().str.title()
            df["gender"] = df["gender"].str.upper()
            print("after: ", df["city"].nunique(), "cities")
            print(df["city"].value_counts())`)
        ]},
        {title: 'Duplicates', blocks: [
          text('`duplicated()` marks the rows that are exact copies of an earlier row; `drop_duplicates()` removes them. With `subset=["student_id"]` you can look only at one column (an id should be unique).'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print("duplicates:", raw.duplicated().sum())
            df = raw.drop_duplicates()
            print(len(raw), "→", len(df), "rows")
            print(df["student_id"].duplicated().sum(), "repeated ids left")`)
        ]},
        {title: 'Impossible values', blocks: [
          text('Some values are the right type but **impossible**: a grade above 20, a negative age, a date in the future. They are usually typing errors. Do not keep them, do not guess them: mark them as missing.'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print(raw[raw["math"] > 20][["name", "math"]])
            df = raw.copy()
            df.loc[df["math"] > 20, "math"] = float("nan")
            print("max now:", df["math"].max())`, {note: '`df.loc[condition, "column"] = value` changes only the cells where the condition is true.'})
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            s = pd.Series([" rosso", "ROSSO ", "Rosso"])
            print(s.str.strip().str.title().nunique())`,
            options: [{t: '3', why: 'After cleaning, are they still different?'}, {t: '1', ok: true, why: 'All three become "Rosso".'}]}),
          predict({code: py`
            import pandas as pd
            s = pd.Series(["12", "13,5", "abs"])
            print(pd.to_numeric(s.str.replace(",", "."), errors="coerce").isna().sum())`,
            options: [{t: '1', ok: true, why: '"12" and "13.5" convert; "abs" becomes NaN.'}, {t: '0', why: '"abs" cannot be a number.'}, {t: 'ValueError', why: '`errors="coerce"` prevents the error.'}]}),
          quiz({q: 'What should you do with a grade of 25 / 20?', options: [
            {t: 'Keep it', why: 'It is impossible: it would push the mean up.'}, {t: 'Replace it by 20', why: 'That is a guess.'}, {t: 'Mark it as missing (NaN), and note it', ok: true, why: 'It is a typing error; we cannot know the real value.'}]})
        ]}
      ]},

      {title: 'Dates', steps: [
        {title: 'Text that should be a date', blocks: [
          text('In a CSV, a date like `2026-01-03` is read as **text**. You cannot compute with it (difference in days, month…). `pd.to_datetime` converts it to a real date; `parse_dates=[…]` does it while reading.',
            'Then the `.dt` accessor (like `.str` for text) gives the parts of the date: `.dt.year`, `.dt.month`, `.dt.day`, `.dt.day_name()`…'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            print(sales["date"].dtype)
            sales["date"] = pd.to_datetime(sales["date"])
            print(sales["date"].dtype)
            sales["month"] = sales["date"].dt.month
            sales["weekday"] = sales["date"].dt.day_name()
            sales.head()`)
        ]},
        {title: 'Computing with dates', blocks: [
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv", parse_dates=["date"])
            print(sales["date"].min(), "→", sales["date"].max())
            print((sales["date"].max() - sales["date"].min()).days, "days")
            print(sales["date"].dt.month.value_counts().sort_index())`, {title: 'Orders per month'}),
          text('The difference of two dates is a duration; `.days` gives it in days. `value_counts().sort_index()` counts per month and puts the months in order.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'After `pd.read_csv("sales.csv")` without `parse_dates`, the `date` column is…', options: [
            {t: 'text', ok: true, why: 'A CSV is text: dates stay text until you convert them.'}, {t: 'a date', why: 'Only with `parse_dates` or `pd.to_datetime`.'}, {t: 'a number', why: '`2026-01-03` is not a number.'}]}),
          predict({code: py`
            import pandas as pd
            d = pd.to_datetime(pd.Series(["2026-03-15"]))
            print(d.dt.month[0])`,
            options: [{t: '3', ok: true, why: 'March is month 3.'}, {t: '15', why: 'That is the day.'}, {t: '2026', why: 'That is the year.'}]})
        ]}
      ]},

      {title: 'Practice', steps: [
        {title: 'Your turn', blocks: [
          exercise({title: 'Count the problems', level: 1,
            task: ['For `students_dirty.csv`, store in:', '- `n_missing`: the **total** number of missing values in the whole table', '- `n_dup`: the number of duplicated rows'],
            starter: 'import pandas as pd\nraw = pd.read_csv("students_dirty.csv")\n',
            check: py`
              check(n_missing == 4, "n_missing is 4")
              check(n_dup == 2, "n_dup is 2")`,
            hint: '`raw.isna().sum().sum()`: the first sum counts per column, the second adds the columns.',
            solution: py`
              import pandas as pd
              raw = pd.read_csv("students_dirty.csv")
              n_missing = raw.isna().sum().sum()
              n_dup = raw.duplicated().sum()
              print(n_missing, n_dup)`}),
          exercise({title: 'Clean the cities', level: 2,
            task: ['Clean the `city` column of `df` so that there are only **5** different cities, properly written (`Nouakchott`, `Rosso`…).'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students_dirty.csv")\n',
            check: py`
              check(df["city"].nunique() == 5, "Only 5 different cities")
              check(set(df["city"]) <= {"Nouakchott", "Nouadhibou", "Rosso", "Kiffa", "Kaédi", "Atar"}, "Names are written like 'Nouakchott'")`,
            hint: '`df["city"] = df["city"].str.strip().str.title()`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students_dirty.csv")
              df["city"] = df["city"].str.strip().str.title()
              print(df["city"].value_counts())`}),
          exercise({title: 'The full cleaning', level: 3,
            task: ['Write the whole cleaning of `students_dirty.csv` into a table `clean`:', '1. remove duplicated rows', '2. clean `city` (spaces, capitals) and `gender` (capitals)', '3. convert `age` and `french` to numbers', '4. set impossible grades (> 20) to missing', 'Do **not** drop the rows with missing values.'],
            starter: 'import pandas as pd\nraw = pd.read_csv("students_dirty.csv")\nclean = raw.copy()\n',
            check: py`
              import pandas as pd
              check(len(clean) == 24, "24 rows (duplicates removed, nothing else)")
              check(clean["city"].nunique() == 5, "5 clean cities")
              check(set(clean["gender"]) == {"F", "M"}, "gender is only F or M")
              check(pd.api.types.is_numeric_dtype(clean["age"]) and pd.api.types.is_numeric_dtype(clean["french"]), "age and french are numbers")
              check((clean[["math", "physics", "french", "english"]].max() <= 20).all(), "No grade above 20")
              check(12.5 in list(clean["french"]), "12,5 became 12.5")`,
            hint: ['- `clean = clean.drop_duplicates()`', '- `.str.strip().str.title()` and `.str.upper()`', '- `pd.to_numeric(clean["age"].str.replace(" ans", ""), errors="coerce")`', '- `clean.loc[clean["math"] > 20, "math"] = float("nan")`'],
            solution: py`
              import pandas as pd
              raw = pd.read_csv("students_dirty.csv")
              clean = raw.copy()
              clean = clean.drop_duplicates()
              clean["city"] = clean["city"].str.strip().str.title()
              clean["gender"] = clean["gender"].str.upper()
              clean["age"] = pd.to_numeric(clean["age"].str.replace(" ans", ""), errors="coerce")
              clean["french"] = pd.to_numeric(clean["french"].str.replace(",", "."), errors="coerce")
              for col in ["math", "physics", "french", "english"]:
                  clean.loc[clean[col] > 20, col] = float("nan")
              clean.info()`}),
          exercise({title: 'Sales per weekday', level: 2,
            task: ['Read `sales.csv` with dates, and store in `busiest_day` the **name of the weekday** with the most orders (for example `"Monday"`).'],
            starter: 'import pandas as pd\n',
            check: py`
              import pandas as pd
              s = pd.read_csv("sales.csv", parse_dates=["date"])
              check(busiest_day == s["date"].dt.day_name().value_counts().idxmax(), "busiest_day is correct")`,
            hint: '`parse_dates=["date"]`, then `.dt.day_name().value_counts().idxmax()`',
            solution: py`
              import pandas as pd
              sales = pd.read_csv("sales.csv", parse_dates=["date"])
              busiest_day = sales["date"].dt.day_name().value_counts().idxmax()
              print(busiest_day)`})
        ]}
      ]},

      {title: 'Wrap-up', steps: [
        {title: 'What you take away', blocks: [
          note('ele', '- **Diagnose**: `shape`, `dtypes`, `isna().sum()`, `duplicated().sum()`, `unique()`.', '- Missing: `dropna`, `fillna`… and **write down** your choice. Never `fillna(0)` without thinking.',
            '- Types: `pd.to_numeric(..., errors="coerce")`, `pd.to_datetime` / `parse_dates`, then `.dt`.', '- Text: `.str.strip() .str.title() .str.replace()`.', '- `drop_duplicates()`; impossible values → NaN. Keep the raw data untouched (`.copy()`).')
        ]},
        {title: 'Homework', blocks: [
          exercise({homework: true, title: 'A cleaning report', level: 2,
            task: ['Print a short **cleaning report** for `students_dirty.csv`: one line per problem with its count, like `Duplicated rows: 2`. At least 4 lines.'],
            starter: 'import pandas as pd\nraw = pd.read_csv("students_dirty.csv")\n',
            check: py`
              lines = [l for l in OUTPUT.split("\n") if ":" in l and any(c.isdigit() for c in l)]
              check(len(lines) >= 4, "At least 4 lines like 'Problem: number'")
              check("2" in OUTPUT, "The number of duplicates (2) is reported")`,
            hint: 'Count: duplicates, missing values, city spellings, ages that are not numbers, grades above 20.',
            solution: py`
              import pandas as pd
              raw = pd.read_csv("students_dirty.csv")
              print("Duplicated rows:", raw.duplicated().sum())
              print("Missing values:", raw.isna().sum().sum())
              print("City spellings:", raw["city"].nunique(), "for", raw["city"].str.strip().str.title().nunique(), "real cities")
              bad_age = pd.to_numeric(raw["age"], errors="coerce").isna() & raw["age"].notna()
              print("Ages written as text:", bad_age.sum())
              print("Grades above 20:", (raw[["math", "physics", "english"]] > 20).sum().sum())`})
        ]}
      ]}
    ]
  });
})();
