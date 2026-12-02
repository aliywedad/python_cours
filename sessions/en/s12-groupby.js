/* Class 13 · Group and join — English */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's12',
    intro: '"What is the average **per city**?" "How much did we sell **per category**?" These questions need **groups**. And when the information is in two files, you **join** them.',
    goals: ['summarise per group with `groupby`', 'compute several statistics at once with `agg`', 'build a two-way table with `pivot_table`', 'combine two tables with `merge`, and check the keys'],
    parts: [
      {title: 'groupby', steps: [
        {title: 'Split, compute, combine', blocks: [
          text('`groupby` answers every question of the form "**… per …**": the mean grade per city, the total sales per month, the number of students per age. It does three things:',
            '1. **split** the table into groups, one per value of the key column (one group per city);', '2. **compute** something on each group (a mean, a sum, a count);', '3. **combine** the results into a new, small table: one row per group.'),
          code(py`
            import pandas as pd
            df = pd.DataFrame({"city": ["Rosso", "Atar", "Rosso", "Atar", "Rosso"],
                               "math": [12, 8, 15, 10, 9]})
            print(df)
            print()
            print(df.groupby("city")["math"].mean())`, {title: 'A tiny example', note: 'Rosso: (12 + 15 + 9) / 3 = 12. Atar: (8 + 10) / 2 = 9.'}),
          text('Read `df.groupby("city")["math"].mean()` as: "group by city, take the math column, compute the mean of each group".'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.groupby("city")["math"].mean().round(2)`, {title: 'On the real table'}),
          note('pip', 'Remember the "average per city" exercise of class 6, with two dicts and two loops? This is the same thing, in one line.')
        ]},
        {title: 'Sorting and counting groups', blocks: [
          text('The result of a `groupby` is a Series (one value per group): you can sort it like any Series. `.size()` counts the **rows** of each group.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print(df.groupby("city")["math"].mean().sort_values(ascending=False).round(1))
            print()
            print(df.groupby("city").size())`)
        ]},
        {title: 'Several statistics: agg', blocks: [
          text('`.agg([...])` computes several statistics at once. With **named results**, `new_name=("column", "function")`, you choose the names of the columns of the result.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.groupby("city")["math"].agg(["count", "mean", "min", "max"]).round(1)`),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.groupby("gender").agg(
                students=("name", "count"),
                math=("math", "mean"),
                french=("french", "mean"),
                hours=("study_hours", "mean"),
            ).round(1)`, {title: 'Named results'}),
          note('bug', 'A small group gives a fragile average. In `students.csv`, Atar has only **1** student: its "average" is one person. Always look at the `count` next to a mean.')
        ]},
        {title: 'Two keys and pivot tables', blocks: [
          text('You can group by **two** columns: one group per **combination** (city and gender). `pd.pivot_table` shows the same result as a **grid**, like a pivot table in a spreadsheet: one key in rows, the other in columns.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.groupby(["city", "gender"])["math"].mean().round(1)`),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            pd.pivot_table(df, values="math", index="city", columns="gender", aggfunc="mean").round(1)`, {title: 'pivot_table', note: '`NaN` = no student in that box. `fill_value=0` would put 0 instead, but careful: 0 is not "nobody".'})
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            df = pd.DataFrame({"city": ["A", "B", "A", "B", "A"], "x": [1, 2, 3, 4, 5]})
            print(df.groupby("city")["x"].sum()["A"])`,
            options: [{t: '9', ok: true, why: 'Group A has x = 1, 3, 5: their sum is 9.'}, {t: '15', why: 'That is the sum of all rows.'}, {t: '3', why: 'That is the number of rows of A (`size`).'}]}),
          quiz({q: '"How many students per city?" Which line?', options: [
            {t: '`df.groupby("city").size()`', ok: true, why: 'One count of rows per city. `df["city"].value_counts()` gives the same, sorted.'},
            {t: '`df.groupby("city")["math"].mean()`', why: 'That is the mean grade per city.'},
            {t: '`df["city"].sum()`', why: 'Summing city names makes no sense.'}
          ]}),
          quiz({q: 'One city has a mean of 18 / 20 with a `count` of 1. What do you conclude?', options: [
            {t: 'It is the best city', why: 'With one student, it is one person’s grade, not a city average.'},
            {t: 'The result is fragile: one student only', ok: true, why: 'Always read the count next to a mean.'},
            {t: 'There is an error', why: 'No error, just a very small group.'}
          ]})
        ]}
      ]},

      {title: 'Joining two tables', steps: [
        {title: 'Information in two files', blocks: [
          text('Real data is often split into several tables, to avoid repeating information. Our shop has:', '- `sales.csv`: one row per **order** (date, product_id, city, quantity);', '- `products.csv`: one row per **product** (name, category, unit price).',
            '`sales` knows **which** product was ordered, but not its price or category. The column they share, `product_id`, is the **key** that links them.'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            print(sales.head(3))
            print()
            print(products.head(3))`)
        ]},
        {title: 'merge', blocks: [
          text('`sales.merge(products, on="product_id", how="left")` goes through every row of `sales`, finds the row of `products` with the same `product_id`, and adds its columns. The result has as many rows as `sales`, with more columns.'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            full = sales.merge(products, on="product_id", how="left")
            full["revenue"] = full["quantity"] * full["unit_price"]
            full.head()`)
        ]},
        {title: 'When keys do not match', blocks: [
          text('What if an order has a `product_id` that is not in `products`? With `how="left"`, the order is kept, but the new columns are **empty** (`NaN`).'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            full = sales.merge(products, on="product_id", how="left")
            print(full["product"].isna().sum(), "order(s) without product info")
            full[full["product"].isna()]`),
          note('bug', 'Product `P13` is in `sales` but not in `products`. **Always** check for missing values after a merge: they reveal keys that do not match (typos, missing products…).')
        ]},
        {title: 'Types of join', blocks: [
          text('The `how` parameter decides which rows are kept:',
            '| `how=` | keeps |', '|---|---|', '| `"left"` | all rows of the left table (+ matches) |', '| `"inner"` | only rows with a match in both tables |', '| `"right"` | all rows of the right table |', '| `"outer"` | everything from both tables |'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            print(len(sales.merge(products, on="product_id", how="left")))
            print(len(sales.merge(products, on="product_id", how="inner")))`),
          note('ele', 'In doubt, use `how="left"` from the main table (here the sales), then look for `NaN`.')
        ]},
        {title: 'Merge, then group', blocks: [
          text('Once the tables are joined, all the tools work together: we can compute a revenue, then group by a column that came from the other table.'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            full = sales.merge(products, on="product_id", how="left")
            full["revenue"] = full["quantity"] * full["unit_price"]
            full.groupby("category")["revenue"].sum().sort_values(ascending=False)`, {title: 'Revenue per category'}),
          note('ele', 'The classic chain of data analysis: **merge** → **compute** a column → **group** → **sort**.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            print(len(sales), len(sales.merge(products, on="product_id", how="inner")))`,
            options: [{t: '110 110', why: 'One order has no matching product.'}, {t: '110 109', ok: true, why: '`inner` drops the order with `P13`.'}, {t: '110 12', why: 'A merge does not reduce to one row per product.'}]}),
          quiz({q: 'After a left merge, some prices are `NaN`. Why?', options: [
            {t: 'Those products are free', why: 'NaN means missing, not 0.'}, {t: 'Some `product_id` of the left table do not exist in the right one', ok: true, why: 'The rows are kept, but there is nothing to add.'}, {t: 'merge always creates NaN', why: 'Only when keys do not match.'}]}),
          quiz({q: '"Which category earns the most?" Which order of operations?', options: [
            {t: 'group → merge → sort', why: 'You cannot group by category before you have it: it is in the other file.'},
            {t: 'merge → revenue column → group by category → sort', ok: true, why: 'First bring the category and price in, then compute, then summarise.'},
            {t: 'sort → merge → group', why: 'Sorting first does not help.'}]})
        ]}
      ]},

      {title: 'Practice', steps: [
        {title: 'Your turn', blocks: [
          exercise({title: 'Average per city', level: 1,
            task: ['Create `avg_city`: the mean **english** grade per city (a Series), sorted from best to worst.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              exp = d.groupby("city")["english"].mean().sort_values(ascending=False)
              check(list(avg_city.index) == list(exp.index), "Cities in the right order (best first)")
              check(((avg_city - exp).abs() < 1e-9).all(), "Values are the mean english grade")`,
            hint: '`df.groupby("city")["english"].mean().sort_values(ascending=False)`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              avg_city = df.groupby("city")["english"].mean().sort_values(ascending=False)
              avg_city`}),
          exercise({title: 'A summary table', level: 2,
            task: ['Create `summary`: one row per city with 3 columns: `students` (count), `avg_math` and `avg_hours` (mean study hours).'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(set(["students", "avg_math", "avg_hours"]) <= set(summary.columns), "Columns students, avg_math, avg_hours")
              check(int(summary.loc["Nouakchott", "students"]) == int((d.city == "Nouakchott").sum()), "students is the count per city")
              check(abs(summary.loc["Rosso", "avg_math"] - d[d.city == "Rosso"].math.mean()) < 1e-9, "avg_math is correct")`,
            hint: '`df.groupby("city").agg(students=("name", "count"), avg_math=("math", "mean"), avg_hours=("study_hours", "mean"))`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              summary = df.groupby("city").agg(
                  students=("name", "count"),
                  avg_math=("math", "mean"),
                  avg_hours=("study_hours", "mean"),
              )
              summary.round(1)`}),
          exercise({title: 'Revenue per city', level: 3,
            task: ['Merge `sales.csv` with `products.csv`, compute the revenue of each order (quantity × unit price), then store in `rev_city` the **total revenue per city**, biggest first.'],
            starter: 'import pandas as pd\nsales = pd.read_csv("sales.csv")\nproducts = pd.read_csv("products.csv")\n',
            check: py`
              import pandas as pd
              s = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")
              s["r"] = s.quantity * s.unit_price
              exp = s.groupby("city")["r"].sum().sort_values(ascending=False)
              check(list(rev_city.index) == list(exp.index), "Cities in the right order")
              check(((rev_city - exp).abs() < 1e-6).all(), "Totals are correct")`,
            hint: 'merge → `full["revenue"] = …` → `groupby("city")["revenue"].sum()` → `sort_values(ascending=False)`',
            solution: py`
              import pandas as pd
              sales = pd.read_csv("sales.csv")
              products = pd.read_csv("products.csv")
              full = sales.merge(products, on="product_id", how="left")
              full["revenue"] = full["quantity"] * full["unit_price"]
              rev_city = full.groupby("city")["revenue"].sum().sort_values(ascending=False)
              rev_city`}),
          exercise({title: 'A pivot table', level: 3,
            task: ['With the merged sales, build `grid`: a pivot table with **cities as rows**, **categories as columns**, and the **total quantity** in each box. Fill empty boxes with 0.'],
            starter: 'import pandas as pd\nfull = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")\n',
            check: py`
              import pandas as pd
              f = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")
              exp = pd.pivot_table(f, values="quantity", index="city", columns="category", aggfunc="sum", fill_value=0)
              check(sorted(grid.index) == sorted(exp.index), "One row per city")
              check(sorted(grid.columns) == sorted(exp.columns), "One column per category")
              check(int(grid.loc["Nouakchott", "Food"]) == int(exp.loc["Nouakchott", "Food"]), "Values are total quantities")
              check(int(grid.isna().sum().sum()) == 0, "No empty boxes (fill_value=0)")`,
            hint: '`pd.pivot_table(full, values="quantity", index="city", columns="category", aggfunc="sum", fill_value=0)`',
            solution: py`
              import pandas as pd
              full = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")
              grid = pd.pivot_table(full, values="quantity", index="city", columns="category", aggfunc="sum", fill_value=0)
              grid`})
        ]}
      ]},

      {title: 'Wrap-up', steps: [
        {title: 'What you take away', blocks: [
          note('ele', '- `df.groupby("key")["col"].mean()`: split, compute, combine; one result per group.', '- `.size()` counts rows per group; `.agg(name=("col", "func"), …)` for several statistics. Check the `count`!',
            '- `pd.pivot_table(df, values=, index=, columns=, aggfunc=)` for a grid.', '- `a.merge(b, on="key", how="left")`; then look for `NaN` (keys without a match).')
        ]},
        {title: 'Homework', blocks: [
          exercise({homework: true, title: 'Three questions, three groupbys', level: 2,
            task: ['Answer with `groupby` on `students.csv`:', '- `q1`: the city with the **highest mean** study hours', '- `q2`: the **gender** with the highest mean in french (`"F"` or `"M"`)', '- `q3`: the age with the **most students**'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(q1 == d.groupby("city").study_hours.mean().idxmax(), "q1 is correct")
              check(q2 == d.groupby("gender").french.mean().idxmax(), "q2 is correct")
              check(q3 == d.groupby("age").size().idxmax(), "q3 is correct")`,
            hint: 'Each is `df.groupby(…)[…].mean().idxmax()` or `.size().idxmax()`.',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              q1 = df.groupby("city")["study_hours"].mean().idxmax()
              q2 = df.groupby("gender")["french"].mean().idxmax()
              q3 = df.groupby("age").size().idxmax()
              print(q1, q2, q3)`})
        ]}
      ]}
    ]
  });
})();
