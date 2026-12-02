/* Class 16 · The full workflow — English */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's15',
    intro: 'Everything together. First the **method**, then a **complete guided analysis** from start to finish. Then you start **your own** final project.',
    goals: ['follow the 6 steps of an analysis: **question → load → clean → explore → chart → conclude**', 'write questions that data can answer', 'start your final project'],
    parts: [
      {title: 'The 6 steps', steps: [
        {title: 'A method, not a recipe', blocks: [
          text('Every data analysis, small or big, follows the same path:',
            '| Step | What you do | Tools |', '|---|---|---|',
            '| 1. Question | Write precisely what you want to know | a sentence |',
            '| 2. Load | Read the data and look at it | `read_csv`, `head`, `info` |',
            '| 3. Clean | Fix types, missing values, duplicates, text | class 12 |',
            '| 4. Explore | Filter, group, compute | classes 11, 13 |',
            '| 5. Chart | Show the answer | classes 14, 15 |',
            '| 6. Conclude | Answer in one sentence, with numbers, and say the limits | a sentence |'),
          text('It is a loop more than a line: while exploring, you often discover a new cleaning problem, or a better question. That is normal.')
        ]},
        {title: 'Good questions', blocks: [
          text('Everything starts with the question. A good analysis question is:',
            '- **precise**: you know when you have answered it;', '- **answerable** with the columns you have;', '- **useful** to someone (a teacher, a shop owner, a reader).',
            '| Too vague | Better |', '|---|---|',
            '| "What about the shop?" | "Which product category brings the most revenue, and is it the same in every city?" |',
            '| "Are students good?" | "What share of students has at least 10 in math, per city?" |',
            '| "Why do people buy tea?" | (The data cannot tell **why**: no information about motivations.) |'),
          note('ele', 'Data answers **what**, **how much**, **where**, **when**. It rarely answers **why**.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'Which is a **good** analysis question?', options: [
            {t: '"What about the shop?"', why: 'Too vague: you cannot know when you have answered it.'},
            {t: '"Which product category brings the most revenue, and is it the same in every city?"', ok: true, why: 'Precise, answerable with our columns, and the answer can be a number and a chart.'},
            {t: '"Why do people buy tea?"', why: 'The data cannot tell us why.'}
          ]}),
          quiz({q: 'You are exploring and you find a city written in two ways. What do you do?', options: [
            {t: 'Ignore it', why: 'Your counts per city would be wrong.'}, {t: 'Go back to the cleaning step, fix it, and note it', ok: true, why: 'The method is a loop: go back when you discover a problem.'}, {t: 'Delete that city', why: 'You would lose real data.'}]})
        ]}
      ]},

      {title: 'A guided analysis: the shop', steps: [
        {title: '1 · The question', blocks: [
          note('pip', '**Question:** "The shop owner wants to plan the stock for July. Which **categories** sell the most, how did sales **change** from January to June, and is **Nouakchott** different from the other cities?"'),
          teacher('Do this part live, about 30 minutes. Ask the class to predict each answer before running the cell.')
        ]},
        {title: '2 · Load and look', blocks: [
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv", parse_dates=["date"])
            products = pd.read_csv("products.csv")
            print(sales.shape, products.shape)
            print(sales.dtypes)
            sales.head()`)
        ]},
        {title: '3 · Clean and prepare', blocks: [
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv", parse_dates=["date"])
            products = pd.read_csv("products.csv")

            print("missing in sales:", sales.isna().sum().sum())
            print("duplicated orders:", sales["order_id"].duplicated().sum())

            full = sales.merge(products, on="product_id", how="left")
            print("orders without product info:", full["product"].isna().sum())
            print(full[full["product"].isna()])

            full = full.dropna(subset=["product"])           # 1 order out of 110: we drop it, and SAY it
            full["revenue"] = full["quantity"] * full["unit_price"]
            full["month"] = full["date"].dt.month
            full["area"] = full["city"].where(full["city"] == "Nouakchott", "Other cities")
            print(full.shape)`, {note: '`.where(condition, other)` keeps the value where the condition is true, and puts `other` elsewhere.'}),
          note('ele', 'Write down every decision: "1 order with an unknown product (P13) was removed."')
        ]},
        {title: '4 · Explore', blocks: [
          code(py`
            import pandas as pd
            full = pd.read_csv("sales.csv", parse_dates=["date"]).merge(pd.read_csv("products.csv"), on="product_id").assign(
                revenue=lambda d: d["quantity"] * d["unit_price"], month=lambda d: d["date"].dt.month)
            full["area"] = full["city"].where(full["city"] == "Nouakchott", "Other cities")

            by_cat = full.groupby("category")["revenue"].sum().sort_values(ascending=False)
            print((by_cat / by_cat.sum() * 100).round(1))
            print()
            print(full.groupby("month")["revenue"].sum())
            print()
            pd.pivot_table(full, values="revenue", index="category", columns="area", aggfunc="sum").round(0)`, {note: '`.assign(...)` creates columns inside a chain; `merge` without `how` is an inner join.'}),
          note('owl', 'Is the share of Food the same in Nouakchott and elsewhere? Compute it from the table before looking at the chart.')
        ]},
        {title: '5 · Chart', blocks: [
          code(py`
            import pandas as pd
            import matplotlib.pyplot as plt
            full = pd.read_csv("sales.csv", parse_dates=["date"]).merge(pd.read_csv("products.csv"), on="product_id").assign(
                revenue=lambda d: d["quantity"] * d["unit_price"], month=lambda d: d["date"].dt.month)

            fig, (a1, a2) = plt.subplots(1, 2, figsize=(11, 3.8))
            by_cat = full.groupby("category")["revenue"].sum().sort_values()
            a1.barh(by_cat.index, by_cat.values, color=["#3776ab" if c == "Food" else "#b9c0cc" for c in by_cat.index])
            a1.set_title("Food brings most of the revenue", loc="left", fontweight="bold")
            a1.set_xlabel("Revenue Jan-Jun 2026 (MRU)")

            per_month = full.groupby("month")["revenue"].sum()
            a2.plot(per_month.index, per_month.values, marker="o", color="#3776ab")
            a2.set_ylim(0, per_month.max() * 1.2)
            a2.set_xticks(range(1, 7), ["Jan", "Feb", "Mar", "Apr", "May", "Jun"])
            a2.set_title("Monthly revenue", loc="left", fontweight="bold")
            for a in (a1, a2):
                a.spines["top"].set_visible(False)
                a.spines["right"].set_visible(False)
            plt.tight_layout()
            plt.show()`)
        ]},
        {title: '6 · Conclude', blocks: [
          note('ele', '**Answer:** Food is **three quarters** of the revenue (75 %) in the first half of 2026, so it is the priority for July stock. This is true in Nouakchott (74 %) as in the other cities (78 %), and Nouakchott places about half of the orders. Monthly revenue jumps a lot (from about 5 600 MRU in May to 25 000 in April) with no clear trend.',
            '**Limits:** only 6 months, about 110 orders (a small sample), imaginary data; one order removed (unknown product).'),
          text('A good conclusion: one sentence per question, **with numbers**, then the **limits**: what could make the conclusion wrong, or less certain.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'Why write the **limits**?', options: [
            {t: 'To look modest', why: 'It is about honesty and usefulness.'},
            {t: 'So the reader knows how far the conclusion can be trusted', ok: true, why: 'With 110 orders over 6 months, a "trend" can be chance. Saying so is part of a good analysis.'},
            {t: 'Teachers like it', why: 'Readers need it, not only teachers.'}
          ]}),
          quiz({q: 'One order had an unknown product. What did we do?', options: [
            {t: 'We invented a price for it', why: 'Never invent data.'}, {t: 'We removed it and wrote it down', ok: true, why: '1 order out of 110: a small, documented decision.'}, {t: 'We kept it with a revenue of 0', why: 'That would hide the problem in the totals.'}]})
        ]}
      ]},

      {title: 'Your final project', steps: [
        {title: 'The brief', blocks: [
          text('Alone or in pairs, analyse **one dataset** and present it next class (5 minutes).',
            '### What you hand in', '1. **3 questions** about the data', '2. The **cleaning** you did (and why)', '3. The **answers**, with `groupby` / filters', '4. **3 to 4 charts** following the rules of class 15', '5. A **conclusion**: one sentence per question, with numbers, and the limits'),
          text('### Datasets you can use', '- `bac.csv` (real) + your own research on the bac', '- `students.csv` or `students_dirty.csv` (start from the messy one: more work, more points)', '- `sales.csv` + `products.csv`', '- any CSV you find (open data portals, your school, a club, a shop…), **check with the teacher first**'),
          teacher('Suggested grading (final project = 40 % of the course grade):', '| Criterion | Points |', '|---|---|', '| Clear, answerable questions | 3 |', '| Cleaning done and explained | 4 |', '| Correct analysis (filters, groupby, merge) | 5 |', '| Charts: right type, title = message, labels, honest axes | 5 |', '| Conclusion with numbers and limits | 3 |', '| **Total** | **20** |')
        ]},
        {title: 'Start here', blocks: [
          exercise({title: 'Project skeleton', level: 3,
            task: ['Fill this skeleton with **your** project. The checker only verifies the structure: at least 3 questions printed, a cleaning step, a `groupby`, and at least one chart with a title.', 'Your code is saved in this browser: come back and continue at home.'],
            starter: py`
              import pandas as pd
              import matplotlib.pyplot as plt

              # 1. QUESTIONS
              print("Q1: ...")
              print("Q2: ...")
              print("Q3: ...")

              # 2. LOAD
              df = pd.read_csv("students_dirty.csv")

              # 3. CLEAN (and print what you changed)

              # 4. EXPLORE (groupby, filters)

              # 5. CHART (title = message)

              # 6. CONCLUDE
              print("A1: ...")
              `,
            check: py`
              import matplotlib.pyplot as plt
              qs = [l for l in OUTPUT.split("\n") if l.strip().startswith("Q") and "..." not in l]
              check(len(qs) >= 3, "3 real questions are printed (lines starting with Q, without '...')")
              check(any(w in CODE for w in ["dropna", "fillna", "drop_duplicates", "to_numeric", ".str.", "to_datetime"]), "There is a cleaning step")
              check("groupby" in CODE or "pivot_table" in CODE, "There is a groupby or a pivot_table")
              axes = plt.gcf().get_axes()
              check(len(axes) >= 1 and any((a.get_title() + a.get_title("left")) for a in axes), "There is at least one chart with a title")`,
            hint: 'Re-use the guided analysis above as a model, step by step.',
            solution: py`
              import pandas as pd
              import matplotlib.pyplot as plt

              print("Q1: Which city has the best mean grade?")
              print("Q2: Do students who study more get better grades?")
              print("Q3: Is there a gap between girls and boys in french?")

              df = pd.read_csv("students_dirty.csv")
              n0 = len(df)
              df = df.drop_duplicates()
              df["city"] = df["city"].str.strip().str.title()
              df["gender"] = df["gender"].str.upper()
              df["french"] = pd.to_numeric(df["french"].str.replace(",", "."), errors="coerce")
              df.loc[df["math"] > 20, "math"] = float("nan")
              print(f"Cleaning: {n0 - len(df)} duplicates removed, cities and gender normalised, 1 impossible grade removed")

              df["average"] = df[["math", "physics", "french", "english"]].mean(axis=1)
              by_city = df.groupby("city")["average"].agg(["count", "mean"]).round(1)
              print(by_city)
              r = df["study_hours"].corr(df["average"])
              by_gender = df.groupby("gender")["french"].mean().round(1)

              plt.scatter(df["study_hours"], df["average"], color="#3776ab")
              plt.title("More study hours, better averages", loc="left")
              plt.xlabel("Study hours per week")
              plt.ylabel("Average / 20")

              print(f"A1: {by_city['mean'].idxmax()} has the best mean, but some cities have very few students.")
              print(f"A2: yes, correlation {r:.2f}.")
              print(f"A3: girls {by_gender['F']} vs boys {by_gender['M']} in french.")`})
        ]}
      ]}
    ]
  });
})();
