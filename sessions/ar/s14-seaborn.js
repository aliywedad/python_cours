/* الحصة 15 · Seaborn ورواية قصة بالبيانات — العربية
   نصوص الرسوم بالحروف اللاتينية (Matplotlib لا يربط الحروف العربية افتراضيًا). */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's14',
    intro: 'Seaborn ترسم رسومًا إحصائية في سطر واحد. لكن الرسم لا ينتهي عندما يُرسم: إنه ينتهي عندما **يفهم القارئ الرسالة**. اليوم، الأمران معًا.',
    goals: ['الرسم بـ Seaborn: `barplot` و`boxplot` و`histplot` و`scatterplot` و`heatmap`', 'تقسيم الرسم حسب المجموعات بـ `hue`', 'قراءة **مخطط الصندوق** (boxplot)', 'تحويل رسم افتراضي إلى رسم واضح: **رسالة واحدة، إزالة الزوائد، إبراز**'],
    parts: [
      {title: 'Seaborn', steps: [
        {title: 'ما الذي تضيفه Seaborn', blocks: [
          text('**Seaborn** مبنية على Matplotlib. تأخذ **DataFrame** و**أسماء أعمدة**، وتحسب الإحصاءات بنفسها (المتوسطات، الأعداد، التشتت). ورسومها جميلة افتراضيًا.',
            'الشكل دائمًا نفسه: `sns.نوع(data=df, x="عمود", y="عمود", hue="عمود")`. بالعُرف: `import seaborn as sns`. ويمكن دائمًا استعمال `plt.title` و`plt.xlabel`… على رسم Seaborn.')
        ]},
        {title: 'barplot: متوسط لكل مجموعة مع درجة عدم اليقين', blocks: [
          code(py`
            import seaborn as sns
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            sns.barplot(data=df, x="city", y="math")
            plt.title("Mean math grade per city")
            plt.show()`, {note: 'أول `import seaborn` يقوم بتنزيلها (حوالي 10 ثوانٍ).'}),
          text('تحسب Seaborn **المتوسط لكل مدينة** بنفسها. الخطوط السوداء الصغيرة تمثّل **عدم اليقين**: الخط الطويل يعني «مع تلاميذ آخرين، قد يكون هذا المتوسط مختلفًا كثيرًا». المجموعات الصغيرة لها خطوط طويلة.'),
          note('pip', 'انظر إلى أطار: تلميذ واحد، لذلك لا يوجد خط أصلًا. الرسم يذكّرك بأن هذا العمود غير موثوق، تمامًا كما قلنا عن `count` في الحصة 13.')
        ]},
        {title: 'boxplot: تشتت كل مجموعة', blocks: [
          text('**مخطط الصندوق** (boxplot) يلخّص توزيع مجموعة في بضع علامات:',
            '- **الصندوق** يحتوي 50 % من القيم في الوسط (من الربيع الأول إلى الثالث)؛', '- **الخط داخل** الصندوق هو **الوسيط**؛', '- **الشوارب** تمتد إلى أصغر وأكبر القيم المعتادة؛', '- **النقاط** خارجها قيم غير معتادة (قيم شاذة).',
            'إنه يقارن **التشتت** وليس المتوسطات فقط.'),
          code(py`
            import seaborn as sns
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            sns.boxplot(data=df, x="gender", y="math", color="#f2c230")
            plt.title("Math grades by gender")
            plt.show()`)
        ]},
        {title: 'hue: لون لكل مجموعة', blocks: [
          text('`hue="عمود"` تلوّن العلامات حسب المجموعة وتضيف مفتاحًا (legend). إنها تضيف معلومة ثالثة إلى رسم بمحورين.'),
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
            plt.show()`, {note: '`multiple="dodge"` تضع أعمدة المجموعتين جنبًا إلى جنب.'})
        ]},
        {title: 'heatmap: كل معاملات الارتباط دفعة واحدة', blocks: [
          text('`df.corr()` تحسب معامل الارتباط لـ**كل زوج** من أعمدة الأعداد. و`sns.heatmap` تعرض هذا الجدول بالألوان: كلما كان اللون أغمق كانت العلاقة أقوى. و`annot=True` تكتب الأعداد.'),
          code(py`
            import seaborn as sns
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            corr = df[["math", "physics", "french", "english", "study_hours"]].corr()
            sns.heatmap(corr, annot=True, fmt=".2f", cmap="Blues", vmin=0, vmax=1)
            plt.title("Correlations")
            plt.show()`),
          note('owl', 'أيّ مادة أكثر ارتباطًا بساعات المراجعة؟ وأيّ مادتين تسيران معًا أكثر؟')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'في مخطط الصندوق، الخط في وسط الصندوق هو…', options: [
            {t: 'المتوسط', why: 'مخططات الصندوق تستعمل الوسيط.'}, {t: 'الوسيط', ok: true, why: 'نصف القيم تحته ونصفها فوقه.'}, {t: 'القيمة العظمى', why: 'القيمة العظمى في نهاية الشارب العلوي (أو نقطة شاذة).'}]}),
          quiz({q: 'ماذا تفعل `hue="gender"` في رسم Seaborn؟', options: [
            {t: 'تلوّن العلامات حسب الجنس مع مفتاح', ok: true, why: 'لون لكل مجموعة.'}, {t: 'تصفّي لتحتفظ بجنس واحد', why: 'كل الصفوف محفوظة.'}, {t: 'ترتّب حسب الجنس', why: 'لا ترتّب.'}]}),
          quiz({q: 'في `barplot`، لأحد الأعمدة خط أسود طويل جدًا. ماذا يعني ذلك؟', options: [
            {t: 'هذه المجموعة لها أفضل متوسط', why: 'الخط يتعلق بعدم اليقين لا بالقيمة.'}, {t: 'هذا المتوسط غير مؤكد (قيم قليلة أو مختلفة جدًا)', ok: true, why: 'احذر قبل استخلاص النتائج منه.'}, {t: 'هناك خطأ في البيانات', why: 'ليس بالضرورة.'}]})
        ]}
      ]},

      {title: 'من الرسم إلى الرسالة', steps: [
        {title: 'الرسم الافتراضي', blocks: [
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("bac.csv")
            df.plot(x="year", y=["candidates", "admitted", "rate"], kind="bar")
            plt.show()`, {title: 'قبل'}),
          note('owl', 'ما رسالة هذا الرسم؟ صعب القول: النسبة (≈ 20) غير مرئية بجانب المترشحين (≈ 50 000)، وهناك ثلاثة ألوان، ومفتاح يجب فكّه، ولا عنوان.')
        ]},
        {title: 'ثلاث قواعد', blocks: [
          text('### 1. رسم واحد، رسالة واحدة', 'قرّر **ما يجب أن يتذكره القارئ**، ثم اعرض ذلك فقط. رسالتان؟ رسمان.',
            '### 2. أزِل الزوائد', 'احذف ما لا يساعد: خطوط الإطار، الألوان الزائدة، المفتاح إذا أمكن الكتابة مباشرة، العلامات الكثيرة على المحاور.',
            '### 3. أبرِز', 'الرمادي للسياق، و**لون واحد** لما يهم. واجعل **العنوان هو الرسالة** وليس الموضوع.')
        ]},
        {title: 'الرسم «بعد»', blocks: [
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
            plt.show()`, {title: 'بعد'}),
          text('ما الذي تغيّر: سلسلة واحدة فقط (النسبة)، خط رمادي للسياق، النقطتان المهمتان بـ**الأزرق** مع **تسميات مباشرة** (بدون مفتاح)، عنوان **يصرّح** بالنتيجة، بدون خطَّي الإطار في الأعلى واليمين، والمصدر.'),
          note('ele', 'رمادي للسياق، لون واحد للنقطة، تسميات مباشرة، وعنوان **يصرّح** بالنتيجة. يفهم القارئ في 3 ثوانٍ.')
        ]},
        {title: 'رسالة صادقة', blocks: [
          text('العنوان-الرسالة يجب أن يكون **صحيحًا** بالنسبة للبيانات. قبل كتابة «تضاعفت ثلاث مرات» تحقّق: 7.5 ← 22.1 هي × 2.9، إذن «تضاعفت ثلاث مرات تقريبًا» صحيحة.',
            'وكن حذرًا أيضًا مع **الرسوم الدائرية**: العين تقارن الزوايا بشكل سيئ. قد تصلح مع 2–3 أجزاء مختلفة جدًا؛ وإلا فالأعمدة المرتبة أوضح.'),
          note('bug', 'محور مقطوع، فترة مختارة على المقاس، تأثير ثلاثي الأبعاد: طرق كلاسيكية للتضليل، عن قصد أو بدونه. يجب أن يصمد رسمك أمام قارئ متشكّك.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'ما أفضل عنوان للرسم «بعد»؟', options: [
            {t: '«نسبة الباكالوريا»', why: 'هذا الموضوع: ما زال على القارئ أن يجد الرسالة.'},
            {t: '«نسبة النجاح في الباكالوريا، 2015–2025»', why: 'أفضل، لكنه ما زال موضوعًا.'},
            {t: '«تضاعفت نسبة النجاح في الباكالوريا ثلاث مرات تقريبًا بين 2015 و2024»', ok: true, why: 'إنه **يقول** ما يجب رؤيته، والرسم هو الدليل.'}
          ]}),
          quiz({q: 'تريد أن تُظهر أن **المواد الغذائية** (Food) تجلب أغلب رقم معاملات المتجر. أفضل اختيار؟', options: [
            {t: 'رسم دائري بـ 4 أجزاء', why: 'الأجزاء صعبة المقارنة.'},
            {t: 'أعمدة أفقية مرتبة، Food ملوّنة والباقي رمادي', ok: true, why: 'سهلة المقارنة، والإبراز يجعل الرسالة واضحة.'},
            {t: 'خط لكل فئة عبر الأشهر', why: 'هذا يجيب عن سؤال آخر: تطوّر رقم المعاملات.'}
          ]}),
          quiz({q: 'لماذا نحذف المفتاح ونكتب التسميات بجانب البيانات مباشرة؟', options: [
            {t: 'المفاتيح ممنوعة', why: 'ليست ممنوعة؛ لكنها تتطلب جهدًا.'}, {t: 'لكي لا يضطر القارئ إلى الذهاب والإياب بين المفتاح والرسم', ok: true, why: 'جهد أقل وفهم أسرع.'}, {t: 'لأن ذلك يكبّر الرسم', why: 'الحجم ليس المقصود.'}]})
        ]}
      ]},

      {title: 'تطبيق', steps: [
        {title: 'دورك الآن', blocks: [
          exercise({title: 'مخطط صندوق بـ Seaborn', level: 1,
            task: ['ارسم **مخطط صندوق** لـ `study_hours` حسب `city` من `students.csv`، مع عنوان.'],
            starter: 'import seaborn as sns\nimport matplotlib.pyplot as plt\nimport pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import matplotlib.pyplot as plt
              ax = plt.gca()
              check(len(ax.get_xticklabels()) == 6, "صندوق لكل مدينة (6)")
              check((ax.get_title() + ax.get_title("left")) != "", "للرسم عنوان")`,
            hint: '`sns.boxplot(data=df, x="city", y="study_hours")` ثم `plt.title(...)`',
            solution: py`
              import seaborn as sns
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("students.csv")
              sns.boxplot(data=df, x="city", y="study_hours")
              plt.title("Weekly study hours per city")`}),
          exercise({title: 'إبراز عمود واحد', level: 2,
            task: ['ارسم **رقم المعاملات حسب الفئة** في المتجر كأعمدة أفقية مرتبة. لوّن **Food** بـ `"#3776ab"` وكل الأعمدة الأخرى بالرمادي `"#b9c0cc"`. اكتب **عنوانًا-رسالة**.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\nfull = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")\nfull["revenue"] = full["quantity"] * full["unit_price"]\nrev = full.groupby("category")["revenue"].sum().sort_values()\n',
            check: py`
              import matplotlib.pyplot as plt
              import matplotlib.colors as mc
              ax = plt.gca()
              bars = ax.patches
              check(len(bars) == 4, "4 أعمدة")
              cols = [mc.to_hex(b.get_facecolor()) for b in bars]
              check(cols.count("#3776ab") == 1, "عمود واحد بالضبط أزرق")
              check(cols.count("#b9c0cc") == 3, "الثلاثة الأخرى رمادية")
              check(len(ax.get_title() + ax.get_title("left")) > 15, "عنوان-رسالة حقيقي (جملة)")`,
            hint: 'ابنِ قائمة ألوان: `colors = ["#3776ab" if c == "Food" else "#b9c0cc" for c in rev.index]`، ثم `plt.barh(rev.index, rev.values, color=colors)`.',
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
          exercise({title: 'إصلاح الرسم القبيح', level: 3,
            task: ['الشيفرة أدناه ترسم رسمًا سيئًا لـ**عدد المترشحين للباكالوريا**. حسّنه:', '- عنوان-رسالة (جملة)', '- محور y يبدأ من **0**', '- احذف خطَّي الإطار في الأعلى واليمين', '- لون واحد، واسم للمحور y'],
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
              check(ax.get_ylim()[0] == 0, "المحور y يبدأ من 0")
              check(len(set(mc.to_hex(b.get_facecolor()) for b in ax.patches)) == 1, "لكل الأعمدة لون واحد")
              check(len(ax.get_title() + ax.get_title("left")) > 15, "عنوان-رسالة")
              check(not ax.spines["top"].get_visible() and not ax.spines["right"].get_visible(), "حُذف خطّا الإطار في الأعلى واليمين")
              check(ax.get_ylabel() != "", "اسم للمحور y")`,
            hint: '`plt.ylim(0, 60000)`، لون واحد `color=`، و`ax = plt.gca()` ثم `ax.spines["top"].set_visible(False)`.',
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
            explain: ['مع محور يبدأ من 40 000، بدت سنة 2025 وكأنها **أربعة أضعاف** 2015. من 0 ترى الحقيقة: عدد المترشحين **مستقر** تقريبًا. القصة في **النسبة** لا في عدد المترشحين.']})
        ]}
      ]},

      {title: 'الخلاصة', steps: [
        {title: 'ما يجب تذكّره', blocks: [
          note('ele', '- Seaborn: `sns.barplot / boxplot / histplot / scatterplot(data=df, x=, y=, hue=)` و`sns.heatmap(df.corr())`.', '- مخطط الصندوق: الصندوق = 50 % في الوسط، الخط = الوسيط، النقاط = القيم الشاذة.',
            '- رسم واحد، رسالة واحدة. **أزِل الزوائد**، **أبرِز** شيئًا واحدًا، واجعل **العنوان هو الرسالة**.', '- تحقّق من صدق الرسالة ومن أمانة المحور.')
        ]},
        {title: 'واجب منزلي', blocks: [
          exercise({homework: true, title: 'رسم واحد، رسالة واحدة', level: 3,
            task: ['اختر **سؤالًا واحدًا** عن `students.csv` أو `sales.csv`. اصنع **رسمًا واحدًا** يجيب عنه باتباع القواعد الثلاث. اطبع السؤال والجواب في جملة لكل منهما.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\n',
            check: py`
              import matplotlib.pyplot as plt
              ax = plt.gca()
              check(len(ax.get_title() + ax.get_title("left")) > 15, "للرسم عنوان-رسالة")
              check(len([l for l in OUTPUT.split("\n") if l.strip()]) >= 2, "السؤال والجواب مطبوعان")`,
            hint: 'مثال سؤال: «هل يحصل التلاميذ الذين يراجعون أكثر على درجات أفضل في الرياضيات؟» ← سحابة نقاط، إبراز، عنوان.',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("students.csv")
              print("السؤال: هل يحصل التلاميذ الذين يراجعون أكثر على درجات أفضل في الرياضيات؟")
              r = df["study_hours"].corr(df["math"])
              print(f"الجواب: نعم، العلاقة متوسطة (معامل الارتباط {r:.2f}).")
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
