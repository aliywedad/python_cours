/* Class 15 · Seaborn and telling a story — English */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's14',
    intro: 'Seaborn draws statistical charts in one line. But a chart is not finished when it is drawn: it is finished when the reader **gets the message**. Today, both.',
    goals: ['draw with Seaborn: `barplot`, `boxplot`, `histplot`, `scatterplot`, `heatmap`', 'split a chart by group with `hue`', 'read a **boxplot**', 'turn a default chart into a clear one: **one message, declutter, highlight**'],
    parts: [
      {title: 'Seaborn', steps: [
        {title: 'What Seaborn adds', blocks: [
          text('**Seaborn** is built on Matplotlib. It takes a **DataFrame** and **column names**, and computes the statistics itself (means, counts, spreads). Its charts look good by default.',
            'The shape is always the same: `sns.kind(data=df, x="column", y="column", hue="column")`. By convention: `import seaborn as sns`. You can still use `plt.title`, `plt.xlabel`… on a Seaborn chart.')
        ]},
        {title: 'barplot: a mean per group, with its uncertainty', blocks: [
          code(py`
            import seaborn as sns
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            sns.barplot(data=df, x="city", y="math")
            plt.title("Mean math grade per city")
            plt.show()`, {note: 'The first `import seaborn` downloads it (about 10 s).'}),
          text('Seaborn computes the **mean per city** itself. The small black lines are the **uncertainty**: a long line means "with other students, this mean could be quite different". Small groups have long lines.'),
          note('pip', 'Look at Atar: one student, so no line at all. The chart reminds you that this bar is not reliable, exactly what we said about `count` in class 13.')
        ]},
        {title: 'boxplot: the spread of each group', blocks: [
          text('A **boxplot** summarises the distribution of a group in a few marks:',
            '- the **box** contains the middle 50 % of the values (from the 1st to the 3rd quartile);', '- the **line inside** the box is the **median**;', '- the **whiskers** go to the smallest and biggest usual values;', '- the **points** beyond are unusual values (outliers).',
            'It compares **spreads**, not only means.'),
          code(py`
            import seaborn as sns
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            sns.boxplot(data=df, x="gender", y="math", color="#f2c230")
            plt.title("Math grades by gender")
            plt.show()`)
        ]},
        {title: 'hue: one colour per group', blocks: [
          text('`hue="column"` colours the marks by group, and adds a legend. It adds a third piece of information to a two-axis chart.'),
          code(py`
            import seaborn as sns
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            sns.scatterplot(data=df, x="study_hours", y="math", hue="gender")
            plt.title("Study hours and math grade")
            plt.show()`),
          code(py`
            import seaborn as sns
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            sns.histplot(data=df, x="french", hue="gender", bins=range(0, 22, 2), multiple="dodge")
            plt.show()`, {note: '`multiple="dodge"` puts the bars of the two groups side by side.'})
        ]},
        {title: 'heatmap: all correlations at once', blocks: [
          text('`df.corr()` computes the correlation of **every pair** of number columns. `sns.heatmap` shows this table with colours: the darker, the stronger the link. `annot=True` writes the numbers.'),
          code(py`
            import seaborn as sns
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            corr = df[["math", "physics", "french", "english", "study_hours"]].corr()
            sns.heatmap(corr, annot=True, fmt=".2f", cmap="Blues", vmin=0, vmax=1)
            plt.title("Correlations")
            plt.show()`),
          note('owl', 'Which subject is the most linked to study hours? Which two subjects go together the most?')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'In a boxplot, the line in the middle of the box is…', options: [
            {t: 'the mean', why: 'Boxplots use the median.'}, {t: 'the median', ok: true, why: 'Half the values are below, half above.'}, {t: 'the maximum', why: 'The maximum is at the end of the upper whisker (or an outlier point).'}]}),
          quiz({q: 'What does `hue="gender"` do in a Seaborn chart?', options: [
            {t: 'Colours the marks by gender, with a legend', ok: true, why: 'One colour per group.'}, {t: 'Filters to keep one gender', why: 'All the rows are kept.'}, {t: 'Sorts by gender', why: 'It does not sort.'}]}),
          quiz({q: 'In a `barplot`, one bar has a very long black line. What does it mean?', options: [
            {t: 'That group has the best mean', why: 'The line is about uncertainty, not about the value.'}, {t: 'That mean is uncertain (few or very different values)', ok: true, why: 'Be careful before drawing conclusions from it.'}, {t: 'There is an error in the data', why: 'Not necessarily.'}]})
        ]}
      ]},

      {title: 'From a chart to a message', steps: [
        {title: 'The default chart', blocks: [
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("bac.csv")
            df.plot(x="year", y=["candidates", "admitted", "rate"], kind="bar")
            plt.show()`, {title: 'Before'}),
          note('owl', 'What is the message of this chart? Hard to say: the rate (≈ 20) is invisible next to the candidates (≈ 50 000), there are three colours, a legend to decode, and no title.')
        ]},
        {title: 'Three rules', blocks: [
          text('### 1. One chart, one message', 'Decide **what you want the reader to remember**, then show only that. Two messages? Two charts.',
            '### 2. Declutter', 'Remove what does not help: frame lines, extra colours, the legend if you can label directly, too many ticks.',
            '### 3. Highlight', 'Grey for the context, **one colour** for what matters. And make the **title the message**, not the topic.')
        ]},
        {title: 'The "after" chart', blocks: [
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("bac.csv")
            fig, ax = plt.subplots(figsize=(8, 4))
            ax.plot(df["year"], df["rate"], color="#b9c0cc", linewidth=2.5)
            ax.scatter([2015, 2024], [7.5, 22.1], color="#3776ab", s=60, zorder=3)
            ax.annotate("7.5 %", (2015, 7.5), xytext=(0, -18), textcoords="offset points", ha="center", color="#3776ab", fontweight="bold")
            ax.annotate("22.1 %", (2024, 22.1), xytext=(0, 10), textcoords="offset points", ha="center", color="#3776ab", fontweight="bold")
            ax.set_title("The bac admission rate almost tripled between 2015 and 2024", loc="left", fontsize=13, fontweight="bold")
            ax.set_ylim(0, 25)
            ax.set_ylabel("% of candidates admitted")
            for side in ["top", "right"]:
                ax.spines[side].set_visible(False)
            fig.text(0.01, -0.03, "Source: rimdata, national bac results 2015-2025", fontsize=8, color="gray")
            plt.show()`, {title: 'After'}),
          text('What changed: one series only (the rate), grey line for context, the two important points in **blue** with **direct labels** (no legend), a title that **states** the finding, no top and right frame lines, the source.'),
          note('ele', 'Grey context, one colour for the point, direct labels, a title that **states** the finding. The reader understands in 3 seconds.')
        ]},
        {title: 'An honest message', blocks: [
          text('A message title must be **true** for the data. Before writing "tripled", check: 7.5 → 22.1 is × 2.9, so "almost tripled" is fair.',
            'Be just as careful with **pie charts**: the eye compares angles badly. They can work with 2–3 very different parts; otherwise, sorted bars are clearer.'),
          note('bug', 'A truncated axis, a cherry-picked period, a 3D effect: classic ways to mislead, on purpose or not. Your chart must survive a sceptical reader.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'Which is the best title for the "after" chart?', options: [
            {t: '"Bac rate"', why: 'That is the topic: the reader still has to find the message.'},
            {t: '"Bac admission rate, 2015–2025"', why: 'Better, but still a topic.'},
            {t: '"The bac admission rate almost tripled between 2015 and 2024"', ok: true, why: 'It **says** what to see. The chart is the proof.'}
          ]}),
          quiz({q: 'You want to show that **Food** brings most of the revenue of the shop. Best choice?', options: [
            {t: 'A pie chart with 4 slices', why: 'Slices are hard to compare.'},
            {t: 'Sorted horizontal bars, Food in colour and the others in grey', ok: true, why: 'Easy to compare, and the highlight makes the message obvious.'},
            {t: 'A line per category over the months', why: 'That answers another question: how revenue changes.'}
          ]}),
          quiz({q: 'Why remove the legend and write labels directly next to the data?', options: [
            {t: 'Legends are forbidden', why: 'They are not; they just cost effort.'}, {t: 'The reader does not need to go back and forth between the legend and the chart', ok: true, why: 'Less effort, faster understanding.'}, {t: 'It makes the chart bigger', why: 'Size is not the point.'}]})
        ]}
      ]},

      {title: 'Practice', steps: [
        {title: 'Your turn', blocks: [
          exercise({title: 'A Seaborn boxplot', level: 1,
            task: ['Draw a **boxplot** of `study_hours` per `city` from `students.csv`, with a title.'],
            starter: 'import seaborn as sns\nimport matplotlib.pyplot as plt\nimport pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import matplotlib.pyplot as plt
              ax = plt.gca()
              check(len(ax.get_xticklabels()) == 6, "One box per city (6)")
              check((ax.get_title() + ax.get_title("left")) != "", "The chart has a title")`,
            hint: '`sns.boxplot(data=df, x="city", y="study_hours")` then `plt.title(...)`',
            solution: py`
              import seaborn as sns
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("students.csv")
              sns.boxplot(data=df, x="city", y="study_hours")
              plt.title("Weekly study hours per city")`}),
          exercise({title: 'Highlight one bar', level: 2,
            task: ['Draw the **revenue per category** of the shop as sorted horizontal bars. Colour **Food** in `"#3776ab"` and every other bar in grey `"#b9c0cc"`. Write a **message title**.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\nfull = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")\nfull["revenue"] = full["quantity"] * full["unit_price"]\nrev = full.groupby("category")["revenue"].sum().sort_values()\n',
            check: py`
              import matplotlib.pyplot as plt
              import matplotlib.colors as mc
              ax = plt.gca()
              bars = ax.patches
              check(len(bars) == 4, "4 bars")
              cols = [mc.to_hex(b.get_facecolor()) for b in bars]
              check(cols.count("#3776ab") == 1, "Exactly one bar is blue")
              check(cols.count("#b9c0cc") == 3, "The 3 others are grey")
              check(len(ax.get_title() + ax.get_title("left")) > 15, "A real message title (a sentence)")`,
            hint: 'Build a list of colours: `colors = ["#3776ab" if c == "Food" else "#b9c0cc" for c in rev.index]`, then `plt.barh(rev.index, rev.values, color=colors)`.',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              full = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")
              full["revenue"] = full["quantity"] * full["unit_price"]
              rev = full.groupby("category")["revenue"].sum().sort_values()
              colors = ["#3776ab" if c == "Food" else "#b9c0cc" for c in rev.index]
              plt.barh(rev.index, rev.values, color=colors)
              plt.title("Food brings three quarters of the revenue", loc="left")
              plt.xlabel("Revenue, Jan-Jun 2026 (MRU)")
              ax = plt.gca()
              ax.spines["top"].set_visible(False)
              ax.spines["right"].set_visible(False)`}),
          exercise({title: 'Fix the ugly chart', level: 3,
            task: ['The code below makes a bad chart of the **number of bac candidates**. Improve it:', '- a message title (a sentence)', '- y axis starting at **0**', '- remove the top and right frame lines', '- one colour, and a y label'],
            starter: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("bac.csv")
              plt.bar(df["year"], df["candidates"], color=["red", "green", "blue", "orange", "purple", "pink", "cyan", "brown", "gray", "olive", "gold"])
              plt.ylim(40000, 54000)
              `,
            check: py`
              import matplotlib.pyplot as plt
              import matplotlib.colors as mc
              ax = plt.gca()
              check(ax.get_ylim()[0] == 0, "The y axis starts at 0")
              check(len(set(mc.to_hex(b.get_facecolor()) for b in ax.patches)) == 1, "All bars have one colour")
              check(len(ax.get_title() + ax.get_title("left")) > 15, "A message title")
              check(not ax.spines["top"].get_visible() and not ax.spines["right"].get_visible(), "Top and right frame lines removed")
              check(ax.get_ylabel() != "", "A y label")`,
            hint: '`plt.ylim(0, 60000)`, one `color=`, `ax = plt.gca()` then `ax.spines["top"].set_visible(False)`.',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("bac.csv")
              plt.bar(df["year"], df["candidates"], color="#b9c0cc")
              plt.ylim(0, 60000)
              plt.title("Around 45 000 to 53 000 candidates every year", loc="left")
              plt.ylabel("Candidates")
              ax = plt.gca()
              ax.spines["top"].set_visible(False)
              ax.spines["right"].set_visible(False)`,
            explain: ['With the axis starting at 40 000, 2025 looked like **four times** 2015. From 0, you see the truth: the number of candidates is fairly **stable**. The story is in the **rate**, not in the number of candidates.']})
        ]}
      ]},

      {title: 'Wrap-up', steps: [
        {title: 'What you take away', blocks: [
          note('ele', '- Seaborn: `sns.barplot / boxplot / histplot / scatterplot(data=df, x=, y=, hue=)`, `sns.heatmap(df.corr())`.', '- Boxplot: box = middle 50 %, line = median, points = outliers.',
            '- One chart, one message. **Declutter**, **highlight** one thing, and make the **title the message**.', '- Check that the message is true and the axis honest.')
        ]},
        {title: 'Homework', blocks: [
          exercise({homework: true, title: 'One chart, one message', level: 3,
            task: ['Choose **one** question about `students.csv` or `sales.csv`. Make **one** chart that answers it, following the 3 rules. Print the question and the answer in one sentence each.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\n',
            check: py`
              import matplotlib.pyplot as plt
              ax = plt.gca()
              check(len(ax.get_title() + ax.get_title("left")) > 15, "The chart has a message title")
              check(len([l for l in OUTPUT.split("\n") if l.strip()]) >= 2, "The question and the answer are printed")`,
            hint: 'Example question: "Do students who study more get better math grades?" → scatter, highlight, title.',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("students.csv")
              print("Question: do students who study more get better math grades?")
              r = df["study_hours"].corr(df["math"])
              print(f"Answer: yes, the link is moderate (correlation {r:.2f}).")
              plt.scatter(df["study_hours"], df["math"], color="#3776ab", alpha=0.7)
              plt.title("More study hours, better math grades (on average)", loc="left")
              plt.xlabel("Study hours per week")
              plt.ylabel("Math grade / 20")
              ax = plt.gca()
              ax.spines["top"].set_visible(False)
              ax.spines["right"].set_visible(False)`})
        ]}
      ]}
    ]
  });
})();
