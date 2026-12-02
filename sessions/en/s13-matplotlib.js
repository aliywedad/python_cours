/* Class 14 · Charts with Matplotlib — English */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's13',
    intro: 'A table answers precise questions. A **chart** shows the shape of the data in one second: a trend, a gap, an outlier. Today: the four charts you will use 90 % of the time.',
    goals: ['draw a **line**, a **bar** chart, a **histogram** and a **scatter** plot', 'add a title, axis labels and a source', 'choose the right chart for the question', 'draw directly from pandas, and put several charts side by side'],
    parts: [
      {title: 'Your first chart', steps: [
        {title: 'Why charts?', blocks: [
          text('Look at the 11 bac rates: `7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8`. Is the rate going up? With numbers, you must read and compare in your head. With a chart, the eye sees the **shape** at once.',
            '**Matplotlib** is the basic chart library of Python (pandas and Seaborn use it inside). By convention: `import matplotlib.pyplot as plt`. The recipe is always the same:', '1. draw (`plt.plot`, `plt.bar`…);', '2. decorate (title, labels…);', '3. show (`plt.show()`).')
        ]},
        {title: 'A line over time', blocks: [
          text('`plt.plot(x, y)` draws a **line** through the points (x, y): perfect for something that changes **over time**.'),
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("bac.csv")
            plt.plot(df["year"], df["rate"])
            plt.show()`, {title: 'The bac admission rate', note: 'The chart appears under the code. The first import of matplotlib takes a few seconds.'}),
          note('owl', 'What do you **see** in two seconds? Write one sentence before continuing.')
        ]},
        {title: 'A chart must explain itself', blocks: [
          text('A chart without explanations forces the reader to guess. Every chart needs:',
            '- a **title**: ideally the **message** ("…almost tripled…"), not only the topic;', '- **axis labels**, with **units** (%, MRU, students…);', '- an **honest axis**: for amounts and rates, the y axis usually starts at **0**;', '- the **source** of the data.'),
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("bac.csv")
            plt.figure(figsize=(8, 4))
            plt.plot(df["year"], df["rate"], marker="o", color="#3776ab")
            plt.title("The bac admission rate almost tripled between 2015 and 2024")
            plt.xlabel("Year")
            plt.ylabel("Admitted (% of candidates)")
            plt.ylim(0, 25)
            plt.grid(alpha=0.3)
            plt.figtext(0.01, -0.04, "Source: rimdata, national bac results", fontsize=8, color="gray")
            plt.show()`),
          text('`figsize=(width, height)` sets the size in inches; `marker="o"` draws the points; `ylim(0, 25)` fixes the axis; `grid` adds light lines.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'Why `plt.ylim(0, 25)`?', options: [
            {t: 'To make the chart prettier', why: 'It is about honesty, not beauty.'},
            {t: 'So the axis starts at 0 and changes are shown at their real size', ok: true, why: 'Without it, Matplotlib zooms in on the data, which can make a small change look huge.'},
            {t: 'Because rates cannot be above 25', why: 'They could; 25 just leaves room above the highest value.'}
          ]}),
          quiz({q: 'Which is the best chart **title**?', options: [
            {t: '"Chart 1"', why: 'Says nothing.'}, {t: '"Bac rate"', why: 'The topic only.'}, {t: '"The bac admission rate almost tripled between 2015 and 2024"', ok: true, why: 'The title states what to see; the chart proves it.'}]}),
          quiz({q: 'What does `plt.plot(x, y)` draw?', options: [
            {t: 'Bars', why: 'That is `plt.bar`.'}, {t: 'A line through the points (x, y)', ok: true, why: 'Ideal for a change over time.'}, {t: 'Separate points only', why: 'That is `plt.scatter` (or `plot` with `linestyle="none"`).'}]})
        ]}
      ]},

      {title: 'Four charts', steps: [
        {title: 'Bar chart: compare categories', blocks: [
          text('`plt.bar(categories, values)` draws vertical bars; `plt.barh` horizontal ones, easier to read when the names are long. **Sort** the bars: the ranking becomes obvious.'),
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            avg = df.groupby("city")["math"].mean().sort_values()

            plt.figure(figsize=(7, 4))
            plt.barh(avg.index, avg.values, color="#3776ab")
            plt.title("Mean math grade per city")
            plt.xlabel("Grade out of 20")
            plt.xlim(0, 20)
            plt.show()`)
        ]},
        {title: 'Histogram: how values are spread', blocks: [
          text('A **histogram** cuts the values into intervals called **bins** (0–2, 2–4…) and draws a bar with the count of each bin. It shows the **shape** of a distribution: centred? spread? two groups?'),
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            plt.figure(figsize=(7, 4))
            plt.hist(df["math"], bins=range(0, 22, 2), color="#f2c230", edgecolor="white")
            plt.axvline(10, color="#d6453d", linestyle="--", label="pass mark")
            plt.title("Distribution of math grades")
            plt.xlabel("Grade out of 20")
            plt.ylabel("Number of students")
            plt.legend()
            plt.show()`),
          note('bug', 'A bar chart compares **categories**; a histogram shows the spread of **one number column**. They look alike but answer different questions.')
        ]},
        {title: 'Scatter plot: is there a relationship?', blocks: [
          text('`plt.scatter(x, y)` draws one **point** per row, with two number columns. It answers: "do these two things go together?"',
            'The **correlation** (between -1 and 1) measures it in one number: close to 1 = they go up together; close to 0 = no link; close to -1 = one goes up when the other goes down.'),
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            plt.figure(figsize=(6, 4))
            plt.scatter(df["study_hours"], df["math"], alpha=0.7, color="#3776ab")
            plt.title("Students who study more tend to have better grades")
            plt.xlabel("Study hours per week")
            plt.ylabel("Math grade")
            plt.show()

            print("correlation:", df["study_hours"].corr(df["math"]).round(2))`),
          note('bug', '**Correlation is not causation.** Maybe students who study more also have more support at home. A chart shows a link, not a reason.')
        ]},
        {title: 'Which chart?', blocks: [
          text('Choose the chart from the **question**:',
            '| Question | Chart |', '|---|---|', '| How does it change **over time**? | line |', '| How do **categories** compare? | bar (sorted) |', '| How are the values **spread**? | histogram |', '| Do two numbers **go together**? | scatter |')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'You want to show the **number of orders per city** in `sales.csv`. Which chart?', options: [
            {t: 'Line', why: 'Cities have no time order: a line between them means nothing.'},
            {t: 'Bar', ok: true, why: 'Comparing categories → bars, ideally sorted.'},
            {t: 'Scatter', why: 'Scatter needs two number columns.'},
            {t: 'Histogram', why: 'A histogram is for the spread of one number column.'}
          ]}),
          quiz({q: 'You want to know whether **older students** have **better grades**. Which chart?', options: [
            {t: 'Scatter: age vs grade', ok: true, why: 'Two number columns, looking for a relationship.'},
            {t: 'Line of the grades', why: 'Students are not in time order.'},
            {t: 'Bar per student', why: '40 bars: impossible to read the link.'}
          ]}),
          quiz({q: 'A correlation of 0.5 between study hours and grades means…', options: [
            {t: 'Studying causes good grades', why: 'Correlation is not causation.'}, {t: 'Students who study more tend to have better grades', ok: true, why: 'A positive link, described honestly.'}, {t: 'There is no link', why: '0.5 is a clear positive link.'}]})
        ]}
      ]},

      {title: 'Charts from pandas, and several charts', steps: [
        {title: 'df.plot()', blocks: [
          text('pandas has a shortcut: `series.plot(kind=…)` or `df.plot(kind=…)` draws with Matplotlib directly, using the index as x. `kind` can be `"line"`, `"bar"`, `"barh"`, `"hist"`, `"scatter"`.'),
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            sales = pd.read_csv("sales.csv", parse_dates=["date"])
            per_month = sales.groupby(sales["date"].dt.month)["quantity"].sum()
            per_month.plot(kind="bar", color="#3776ab", figsize=(7, 3.5), title="Items sold per month (2026)")
            plt.xlabel("Month")
            plt.ylabel("Items")
            plt.show()`)
        ]},
        {title: 'Several charts side by side', blocks: [
          text('`fig, (ax1, ax2) = plt.subplots(1, 2)` creates a figure with **1 row and 2 columns** of charts. Each chart is an "axes" object: you draw with `ax1.plot(…)`, `ax1.bar(…)`, and decorate with `ax1.set_title(…)`, `ax1.set_ylim(…)`.'),
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("bac.csv")
            fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 3.5))
            ax1.bar(df["year"], df["candidates"], color="#b9c0cc")
            ax1.set_title("Candidates")
            ax2.plot(df["year"], df["rate"], marker="o", color="#3776ab")
            ax2.set_title("Admission rate (%)")
            ax2.set_ylim(0, 25)
            plt.tight_layout()
            plt.show()`),
          note('pip', 'Candidates stay around 45 000–53 000, while the rate moves a lot. Two charts, two different stories.')
        ]},
        {title: 'Saving a chart', blocks: [
          text('`plt.savefig("name.png")` saves the chart as an image, to put in a report or a presentation. Call it **before** `plt.show()`.'),
          code(py`
            import matplotlib.pyplot as plt
            plt.plot([1, 2, 3], [2, 4, 3])
            plt.title("Test")
            plt.savefig("my_chart.png", dpi=150, bbox_inches="tight")
            print("saved")`, {note: 'On your computer, the PNG appears next to your notebook.'})
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: '`fig, (a, b, c) = plt.subplots(1, 3)` creates…', options: [
            {t: '3 charts side by side', ok: true, why: '1 row, 3 columns.'}, {t: '3 charts on top of each other', why: 'That would be `plt.subplots(3, 1)`.'}, {t: 'One chart with 3 lines', why: '`subplots` creates several separate charts.'}]}),
          quiz({q: 'With an axes object `ax`, how do you set the title?', options: [
            {t: '`ax.title("…")`', why: 'For axes objects, the method starts with `set_`.'}, {t: '`ax.set_title("…")`', ok: true, why: '`set_title`, `set_xlabel`, `set_ylim`…'}, {t: '`plt.title(ax, "…")`', why: '`plt.title` takes only the text.'}]})
        ]}
      ]},

      {title: 'Practice', steps: [
        {title: 'Your turn', blocks: [
          exercise({title: 'Candidates over time', level: 1,
            task: ['Draw a **line** chart of the number of `candidates` per year from `bac.csv`, with a **title** and both **axis labels**.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\ndf = pd.read_csv("bac.csv")\n',
            check: py`
              import matplotlib.pyplot as plt
              ax = plt.gca()
              check(len(ax.get_lines()) >= 1, "There is a line on the chart")
              check((ax.get_title() + ax.get_title("left")) != "", "The chart has a title")
              check(ax.get_xlabel() != "" and ax.get_ylabel() != "", "Both axes have a label")`,
            hint: '`plt.plot(...)`, `plt.title(...)`, `plt.xlabel(...)`, `plt.ylabel(...)`.',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("bac.csv")
              plt.plot(df["year"], df["candidates"], marker="o")
              plt.title("Number of bac candidates, 2015-2025")
              plt.xlabel("Year")
              plt.ylabel("Candidates")`}),
          exercise({title: 'Orders per city', level: 2,
            task: ['Draw a **bar** chart with the number of orders per city in `sales.csv`, sorted, with a title.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\nsales = pd.read_csv("sales.csv")\n',
            check: py`
              import matplotlib.pyplot as plt
              ax = plt.gca()
              check(len(ax.patches) == 5, "5 bars (one per city)")
              check((ax.get_title() + ax.get_title("left")) != "", "The chart has a title")`,
            hint: '`counts = sales["city"].value_counts()` then `plt.bar(counts.index, counts.values)` (or `plt.barh`).',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              sales = pd.read_csv("sales.csv")
              counts = sales["city"].value_counts().sort_values()
              plt.barh(counts.index, counts.values, color="#3776ab")
              plt.title("Nouakchott places most of the orders")
              plt.xlabel("Number of orders")`}),
          exercise({title: 'English grades', level: 2,
            task: ['Draw a **histogram** of the english grades from `students.csv`, with bins of 2 points (0–2, 2–4, … 18–20), a title and axis labels.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import matplotlib.pyplot as plt
              ax = plt.gca()
              check(len(ax.patches) == 10, "10 bins of 2 points")
              check((ax.get_title() + ax.get_title("left")) != "" and ax.get_xlabel() != "", "Title and x label")`,
            hint: '`plt.hist(df["english"], bins=range(0, 22, 2))`',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("students.csv")
              plt.hist(df["english"], bins=range(0, 22, 2), edgecolor="white")
              plt.title("Distribution of english grades")
              plt.xlabel("Grade out of 20")
              plt.ylabel("Students")`}),
          exercise({title: 'French vs english', level: 3,
            task: ['Draw a **scatter** plot of `french` (x) against `english` (y), with labels. Then compute their correlation in `r`.', 'Do students who are good in one language tend to be good in the other?'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              d = pd.read_csv("students.csv")
              ax = plt.gca()
              check(len(ax.collections) >= 1, "There is a scatter plot")
              check(ax.get_xlabel() != "" and ax.get_ylabel() != "", "Both axes have a label")
              check(abs(r - d.french.corr(d.english)) < 1e-9, "r is the correlation")`,
            hint: '`plt.scatter(df["french"], df["english"])` and `df["french"].corr(df["english"])`',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("students.csv")
              plt.scatter(df["french"], df["english"], alpha=0.7)
              plt.xlabel("French grade")
              plt.ylabel("English grade")
              r = df["french"].corr(df["english"])
              plt.title(f"French and english grades (r = {r:.2f})")`})
        ]}
      ]},

      {title: 'Wrap-up', steps: [
        {title: 'What you take away', blocks: [
          note('ele', '- `import matplotlib.pyplot as plt`; `plt.plot`, `plt.bar` / `barh`, `plt.hist`, `plt.scatter`; then `plt.show()`.', '- Always: a title (the message), axis labels with units, an honest axis, the source.',
            '- Time → line. Categories → bar (sorted). Spread → histogram. Relationship → scatter.', '- `plt.subplots(1, n)` for several charts; `ax.set_title`. `plt.savefig` to save.', '- Correlation is **not** causation.')
        ]},
        {title: 'Homework', blocks: [
          exercise({homework: true, title: 'Three charts, one dataset', level: 2,
            task: ['With `sales.csv` merged with `products.csv`, make **three different** charts (for example: revenue per category, items per month, quantity distribution), side by side with `plt.subplots(1, 3)`. Each needs a title.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\nfull = pd.read_csv("sales.csv", parse_dates=["date"]).merge(pd.read_csv("products.csv"), on="product_id", how="left")\nfull["revenue"] = full["quantity"] * full["unit_price"]\n',
            check: py`
              import matplotlib.pyplot as plt
              axes = plt.gcf().get_axes()
              check(len(axes) >= 3, "At least 3 charts in the figure")
              check(all((a.get_title() + a.get_title("left")) != "" for a in axes), "Every chart has a title")`,
            hint: '`fig, (a1, a2, a3) = plt.subplots(1, 3, figsize=(14, 4))`, then `a1.bar(...)`, `a1.set_title(...)`…',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              full = pd.read_csv("sales.csv", parse_dates=["date"]).merge(pd.read_csv("products.csv"), on="product_id", how="left")
              full["revenue"] = full["quantity"] * full["unit_price"]

              fig, (a1, a2, a3) = plt.subplots(1, 3, figsize=(14, 4))
              rev = full.groupby("category")["revenue"].sum().sort_values()
              a1.barh(rev.index, rev.values)
              a1.set_title("Revenue per category (MRU)")
              per_month = full.groupby(full["date"].dt.month)["quantity"].sum()
              a2.plot(per_month.index, per_month.values, marker="o")
              a2.set_title("Items sold per month")
              a3.hist(full["quantity"], bins=10)
              a3.set_title("Items per order")
              plt.tight_layout()`})
        ]}
      ]}
    ]
  });
})();
