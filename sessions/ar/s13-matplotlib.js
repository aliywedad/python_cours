/* الحصة 14 · الرسوم البيانية مع Matplotlib — العربية
   ملاحظة: نصوص الرسوم تبقى بالحروف اللاتينية لأن Matplotlib لا يربط الحروف العربية افتراضيًا. */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's13',
    intro: 'الجدول يجيب عن أسئلة دقيقة. أما **الرسم البياني** فيُظهر شكل البيانات في ثانية: اتجاهًا، أو فجوة، أو قيمة غريبة. اليوم: الرسوم الأربعة التي ستستعملها في 90 % من الوقت.',
    goals: ['رسم **خط** و**أعمدة** و**مدرج تكراري** و**سحابة نقاط**', 'إضافة عنوان وأسماء للمحاور ومصدر', 'اختيار الرسم المناسب للسؤال', 'الرسم مباشرة من pandas، ووضع عدة رسوم جنبًا إلى جنب'],
    parts: [
      {title: 'رسمك الأول', steps: [
        {title: 'لماذا الرسوم البيانية؟', blocks: [
          text('انظر إلى نسب الباكالوريا الإحدى عشرة: `7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8`. هل النسبة في ارتفاع؟ مع الأرقام يجب أن تقرأ وتقارن في ذهنك. مع الرسم ترى العين **الشكل** فورًا.',
            '**Matplotlib** هي مكتبة الرسوم الأساسية في بايثون (pandas وSeaborn تستعملانها من الداخل). بالعُرف: `import matplotlib.pyplot as plt`. الوصفة دائمًا نفسها:', '1. ارسم (`plt.plot` و`plt.bar`…)؛', '2. زيّن (العنوان، أسماء المحاور…)؛', '3. اعرض (`plt.show()`).'),
          note('bug', 'Matplotlib **لا يربط الحروف العربية** افتراضيًا: النص العربي في الرسم يظهر بحروف منفصلة ومقلوبة. لذلك نكتب نصوص الرسوم في هذا المقرر بالحروف اللاتينية (الإنجليزية أو الفرنسية).')
        ]},
        {title: 'خط عبر الزمن', blocks: [
          text('`plt.plot(x, y)` ترسم **خطًا** يمرّ بالنقاط (x, y): مثالي لشيء **يتغيّر عبر الزمن**.'),
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("bac.csv")
            plt.plot(df["year"], df["rate"])
            plt.show()`, {title: 'نسبة النجاح في الباكالوريا', note: 'يظهر الرسم تحت الشيفرة. أول استيراد لـ matplotlib يستغرق بضع ثوانٍ.'}),
          note('owl', 'ماذا **ترى** في ثانيتين؟ اكتب جملة واحدة قبل المتابعة.')
        ]},
        {title: 'الرسم يجب أن يشرح نفسه', blocks: [
          text('الرسم بلا شرح يُجبر القارئ على التخمين. كل رسم يحتاج إلى:',
            '- **عنوان**: الأفضل أن يكون **الرسالة** («…تضاعفت ثلاث مرات تقريبًا…») وليس الموضوع فقط؛', '- **أسماء المحاور** مع **الوحدات** (%، أوقية، تلاميذ…)؛', '- **محور صادق**: للمبالغ والنسب، يبدأ المحور y عادة من **0**؛', '- **مصدر** البيانات.'),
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
          text('`figsize=(العرض, الارتفاع)` يحدد الحجم بالبوصة؛ `marker="o"` يرسم النقاط؛ `ylim(0, 25)` يثبّت المحور؛ و`grid` يضيف خطوطًا خفيفة.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'لماذا `plt.ylim(0, 25)`؟', options: [
            {t: 'ليكون الرسم أجمل', why: 'المسألة مسألة صدق لا جمال.'},
            {t: 'ليبدأ المحور من 0 وتظهر التغيّرات بحجمها الحقيقي', ok: true, why: 'بدونه يقرّب Matplotlib على البيانات، فقد يبدو تغيّر صغير ضخمًا.'},
            {t: 'لأن النسبة لا يمكن أن تتجاوز 25', why: 'يمكنها ذلك؛ 25 تترك فقط مساحة فوق أعلى قيمة.'}
          ]}),
          quiz({q: 'ما أفضل **عنوان** لرسم؟', options: [
            {t: '«الرسم 1»', why: 'لا يقول شيئًا.'}, {t: '«نسبة الباكالوريا»', why: 'الموضوع فقط.'}, {t: '«تضاعفت نسبة النجاح في الباكالوريا ثلاث مرات تقريبًا بين 2015 و2024»', ok: true, why: 'العنوان يقول ما يجب رؤيته، والرسم يثبته.'}]}),
          quiz({q: 'ماذا ترسم `plt.plot(x, y)`؟', options: [
            {t: 'أعمدة', why: 'هذه `plt.bar`.'}, {t: 'خطًا يمرّ بالنقاط (x, y)', ok: true, why: 'مثالي لتغيّر عبر الزمن.'}, {t: 'نقاطًا منفصلة فقط', why: 'هذه `plt.scatter`.'}]})
        ]}
      ]},

      {title: 'أربعة رسوم', steps: [
        {title: 'الأعمدة: مقارنة الفئات', blocks: [
          text('`plt.bar(فئات, قيم)` ترسم أعمدة عمودية؛ و`plt.barh` أعمدة أفقية، أسهل قراءة عندما تكون الأسماء طويلة. **رتّب** الأعمدة: يصبح الترتيب واضحًا.'),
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
        {title: 'المدرج التكراري: كيف تتوزع القيم', blocks: [
          text('**المدرج التكراري** يقسم القيم إلى فترات تُسمّى **الفئات** (bins: 0–2، 2–4…) ويرسم عمودًا بعدد القيم في كل فئة. يُظهر **شكل** التوزيع: متمركز؟ منتشر؟ مجموعتان؟'),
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
          note('bug', 'رسم الأعمدة يقارن **فئات**؛ والمدرج التكراري يُظهر توزيع **عمود أعداد واحد**. يتشابهان لكنهما يجيبان عن أسئلة مختلفة.')
        ]},
        {title: 'سحابة النقاط: هل توجد علاقة؟', blocks: [
          text('`plt.scatter(x, y)` ترسم **نقطة** لكل صف بعمودي أعداد. تجيب عن: «هل يسير هذان الشيئان معًا؟»',
            '**معامل الارتباط** (بين -1 و1) يقيس ذلك في عدد واحد: قريب من 1 = يرتفعان معًا؛ قريب من 0 = لا علاقة؛ قريب من -1 = أحدهما يرتفع عندما ينخفض الآخر.'),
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

            print("معامل الارتباط:", df["study_hours"].corr(df["math"]).round(2))`),
          note('bug', '**الارتباط ليس سببية.** ربما التلاميذ الذين يراجعون أكثر لديهم أيضًا دعم أكبر في البيت. الرسم يُظهر علاقة لا سببًا.')
        ]},
        {title: 'أيّ رسم؟', blocks: [
          text('اختر الرسم انطلاقًا من **السؤال**:',
            '| السؤال | الرسم |', '|---|---|', '| كيف يتغيّر **عبر الزمن**؟ | خط |', '| كيف تتقارن **الفئات**؟ | أعمدة (مرتبة) |', '| كيف **تتوزع** القيم؟ | مدرج تكراري |', '| هل **يسير** عددان **معًا**؟ | سحابة نقاط |')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'تريد عرض **عدد الطلبيات في كل مدينة** في `sales.csv`. أيّ رسم؟', options: [
            {t: 'خط', why: 'المدن ليس لها ترتيب زمني: الخط بينها لا معنى له.'},
            {t: 'أعمدة', ok: true, why: 'مقارنة فئات ← أعمدة، ويُفضّل أن تكون مرتبة.'},
            {t: 'سحابة نقاط', why: 'تحتاج إلى عمودي أعداد.'},
            {t: 'مدرج تكراري', why: 'المدرج التكراري لتوزيع عمود أعداد واحد.'}
          ]}),
          quiz({q: 'تريد معرفة ما إذا كان **التلاميذ الأكبر سنًّا** يحصلون على **درجات أفضل**. أيّ رسم؟', options: [
            {t: 'سحابة نقاط: العمر مقابل الدرجة', ok: true, why: 'عمودا أعداد، ونبحث عن علاقة.'},
            {t: 'خط الدرجات', why: 'التلاميذ ليسوا في ترتيب زمني.'},
            {t: 'عمود لكل تلميذ', why: '40 عمودًا: يستحيل قراءة العلاقة.'}
          ]}),
          quiz({q: 'معامل ارتباط 0.5 بين ساعات المراجعة والدرجات يعني…', options: [
            {t: 'المراجعة تسبّب الدرجات الجيدة', why: 'الارتباط ليس سببية.'}, {t: 'التلاميذ الذين يراجعون أكثر يميلون إلى درجات أفضل', ok: true, why: 'علاقة موجبة موصوفة بصدق.'}, {t: 'لا توجد علاقة', why: '0.5 علاقة موجبة واضحة.'}]})
        ]}
      ]},

      {title: 'الرسم من pandas، وعدة رسوم', steps: [
        {title: 'df.plot()', blocks: [
          text('لدى pandas اختصار: `series.plot(kind=…)` أو `df.plot(kind=…)` ترسم مباشرة بـ Matplotlib مستعملة الفهرس كمحور x. يمكن أن تكون `kind`: `"line"` أو `"bar"` أو `"barh"` أو `"hist"` أو `"scatter"`.'),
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
        {title: 'عدة رسوم جنبًا إلى جنب', blocks: [
          text('`fig, (ax1, ax2) = plt.subplots(1, 2)` تُنشئ شكلًا فيه **صف واحد وعمودان** من الرسوم. كل رسم كائن «axes»: نرسم بـ `ax1.plot(…)` و`ax1.bar(…)`، ونزيّن بـ `ax1.set_title(…)` و`ax1.set_ylim(…)`.'),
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
          note('pip', 'عدد المترشحين يبقى بين 45 000 و53 000 تقريبًا، بينما تتحرك النسبة كثيرًا. رسمان، وقصتان مختلفتان.')
        ]},
        {title: 'حفظ رسم', blocks: [
          text('`plt.savefig("الاسم.png")` تحفظ الرسم كصورة لوضعه في تقرير أو عرض. استدعِها **قبل** `plt.show()`.'),
          code(py`
            import matplotlib.pyplot as plt
            plt.plot([1, 2, 3], [2, 4, 3])
            plt.title("Test")
            plt.savefig("my_chart.png", dpi=150, bbox_inches="tight")
            print("تم الحفظ")`, {note: 'على حاسوبك، يظهر ملف PNG بجانب دفترك.'})
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: '`fig, (a, b, c) = plt.subplots(1, 3)` تُنشئ…', options: [
            {t: '3 رسوم جنبًا إلى جنب', ok: true, why: 'صف واحد و3 أعمدة.'}, {t: '3 رسوم بعضها فوق بعض', why: 'هذا يكون `plt.subplots(3, 1)`.'}, {t: 'رسمًا واحدًا فيه 3 خطوط', why: '`subplots` تُنشئ عدة رسوم منفصلة.'}]}),
          quiz({q: 'مع كائن axes اسمه `ax`، كيف تضع العنوان؟', options: [
            {t: '`ax.title("…")`', why: 'مع كائنات axes تبدأ الطريقة بـ `set_`.'}, {t: '`ax.set_title("…")`', ok: true, why: '`set_title` و`set_xlabel` و`set_ylim`…'}, {t: '`plt.title(ax, "…")`', why: '`plt.title` تأخذ النص فقط.'}]})
        ]}
      ]},

      {title: 'تطبيق', steps: [
        {title: 'دورك الآن', blocks: [
          exercise({title: 'المترشحون عبر الزمن', level: 1,
            task: ['ارسم **خطًا** لعدد `candidates` في كل سنة من `bac.csv`، مع **عنوان** و**اسمي المحورين** (بالحروف اللاتينية).'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\ndf = pd.read_csv("bac.csv")\n',
            check: py`
              import matplotlib.pyplot as plt
              ax = plt.gca()
              check(len(ax.get_lines()) >= 1, "يوجد خط في الرسم")
              check((ax.get_title() + ax.get_title("left")) != "", "للرسم عنوان")
              check(ax.get_xlabel() != "" and ax.get_ylabel() != "", "للمحورين اسمان")`,
            hint: '`plt.plot(...)` و`plt.title(...)` و`plt.xlabel(...)` و`plt.ylabel(...)`.',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("bac.csv")
              plt.plot(df["year"], df["candidates"], marker="o")
              plt.title("Number of bac candidates, 2015-2025")
              plt.xlabel("Year")
              plt.ylabel("Candidates")`}),
          exercise({title: 'الطلبيات في كل مدينة', level: 2,
            task: ['ارسم **أعمدة** بعدد الطلبيات في كل مدينة من `sales.csv`، مرتبة، مع عنوان.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\nsales = pd.read_csv("sales.csv")\n',
            check: py`
              import matplotlib.pyplot as plt
              ax = plt.gca()
              check(len(ax.patches) == 5, "5 أعمدة (واحد لكل مدينة)")
              check((ax.get_title() + ax.get_title("left")) != "", "للرسم عنوان")`,
            hint: '`counts = sales["city"].value_counts()` ثم `plt.bar(counts.index, counts.values)` (أو `plt.barh`).',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              sales = pd.read_csv("sales.csv")
              counts = sales["city"].value_counts().sort_values()
              plt.barh(counts.index, counts.values, color="#3776ab")
              plt.title("Nouakchott places most of the orders")
              plt.xlabel("Number of orders")`}),
          exercise({title: 'درجات الإنجليزية', level: 2,
            task: ['ارسم **مدرجًا تكراريًا** لدرجات الإنجليزية في `students.csv` بفئات من نقطتين (0–2، 2–4، … 18–20)، مع عنوان واسمي المحورين.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import matplotlib.pyplot as plt
              ax = plt.gca()
              check(len(ax.patches) == 10, "10 فئات من نقطتين")
              check((ax.get_title() + ax.get_title("left")) != "" and ax.get_xlabel() != "", "عنوان واسم للمحور x")`,
            hint: '`plt.hist(df["english"], bins=range(0, 22, 2))`',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("students.csv")
              plt.hist(df["english"], bins=range(0, 22, 2), edgecolor="white")
              plt.title("Distribution of english grades")
              plt.xlabel("Grade out of 20")
              plt.ylabel("Students")`}),
          exercise({title: 'الفرنسية مقابل الإنجليزية', level: 3,
            task: ['ارسم **سحابة نقاط** لـ `french` (x) مقابل `english` (y) مع اسمي المحورين. ثم احسب معامل الارتباط بينهما في `r`.', 'هل يميل التلاميذ الجيدون في لغة إلى أن يكونوا جيدين في الأخرى؟'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              d = pd.read_csv("students.csv")
              ax = plt.gca()
              check(len(ax.collections) >= 1, "توجد سحابة نقاط")
              check(ax.get_xlabel() != "" and ax.get_ylabel() != "", "للمحورين اسمان")
              check(abs(r - d.french.corr(d.english)) < 1e-9, "r هو معامل الارتباط")`,
            hint: '`plt.scatter(df["french"], df["english"])` و`df["french"].corr(df["english"])`',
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

      {title: 'الخلاصة', steps: [
        {title: 'ما يجب تذكّره', blocks: [
          note('ele', '- `import matplotlib.pyplot as plt`؛ `plt.plot` و`plt.bar` / `barh` و`plt.hist` و`plt.scatter`؛ ثم `plt.show()`.', '- دائمًا: عنوان (الرسالة)، أسماء المحاور بالوحدات، محور صادق، المصدر.',
            '- الزمن ← خط. الفئات ← أعمدة (مرتبة). التوزيع ← مدرج تكراري. العلاقة ← سحابة نقاط.', '- `plt.subplots(1, n)` لعدة رسوم؛ `ax.set_title`. `plt.savefig` للحفظ.', '- الارتباط **ليس** سببية. ونصوص الرسوم بالحروف اللاتينية.')
        ]},
        {title: 'واجب منزلي', blocks: [
          exercise({homework: true, title: 'ثلاثة رسوم لمجموعة بيانات واحدة', level: 2,
            task: ['مع `sales.csv` مدموجًا بـ `products.csv`، اصنع **ثلاثة** رسوم **مختلفة** (مثلًا: رقم المعاملات حسب الفئة، القطع في كل شهر، توزيع الكميات)، جنبًا إلى جنب بـ `plt.subplots(1, 3)`. كل رسم يحتاج عنوانًا.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\nfull = pd.read_csv("sales.csv", parse_dates=["date"]).merge(pd.read_csv("products.csv"), on="product_id", how="left")\nfull["revenue"] = full["quantity"] * full["unit_price"]\n',
            check: py`
              import matplotlib.pyplot as plt
              axes = plt.gcf().get_axes()
              check(len(axes) >= 3, "3 رسوم على الأقل في الشكل")
              check(all((a.get_title() + a.get_title("left")) != "" for a in axes), "لكل رسم عنوان")`,
            hint: '`fig, (a1, a2, a3) = plt.subplots(1, 3, figsize=(14, 4))`، ثم `a1.bar(...)` و`a1.set_title(...)`…',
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
