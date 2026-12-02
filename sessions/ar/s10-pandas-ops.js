/* الحصة 11 · pandas 2 · التصفية، الترتيب، الحساب — العربية */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's10',
    intro: 'أنت الآن تعرف كيف تحمّل جدولًا وتنظر إليه. اليوم **تطرح عليه الأسئلة**: من؟ كم؟ من هم الأفضل؟ و**تُنشئ** أعمدة جديدة من الأعمدة القديمة.',
    goals: ['تصفية الصفوف بالشروط (`&` و`|` و`isin`)', 'الترتيب بـ `sort_values` و`nlargest`', 'إنشاء أعمدة من عمليات حسابية وشروط ودوال', 'عدّ الفئات بـ `value_counts`'],
    parts: [
      {title: 'تصفية الصفوف', steps: [
        {title: 'الشرط يختار الصفوف', blocks: [
          text('التصفية في pandas تعمل تمامًا مثل أقنعة NumPy:', '1. شرط على عمود، `df["city"] == "Rosso"`، يعطي Series من True / False، واحدة لكل صف؛', '2. ضعه داخل `df[ … ]` فتحتفظ فقط بالصفوف التي يكون فيها True.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            mask = df["city"] == "Rosso"
            print(mask.head())
            from_rosso = df[mask]
            print(len(from_rosso), "تلاميذ من روصو")
            from_rosso[["name", "city", "math"]]`),
          text('اقرأ `df[df["city"] == "Rosso"]` هكذا: «صفوف `df` **حيث** المدينة تساوي Rosso». أيّ مقارنة تعمل: `==` و`!=` و`<` و`>=`…')
        ]},
        {title: 'عدة شروط', blocks: [
          text('نفس قواعد NumPy: `&` (و)، `|` (أو)، `~` (ليس)، و**أقواس** حول كل شرط.',
            'لعبارة «إحدى هذه القيم»، `.isin([...])` أقصر من عدة `|`.'),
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
          note('bug', '`df[df.math > 10 and df.age < 18]` تعطي `ValueError`. اكتب `df[(df.math > 10) & (df.age < 18)]`.')
        ]},
        {title: 'العدّ بالتصفية', blocks: [
          text('غالبًا لا نريد الصفوف نفسها، بل **عددها** فقط. حيلة NumPy تعمل: `.sum()` لشرط تعدّ، و`.mean()` تعطي النسبة.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print("الناجحون في الرياضيات:", (df["math"] >= 10).sum())
            print("نسبة الناجحين:", round((df["math"] >= 10).mean() * 100, 1), "%")
            print("متوسط الرياضيات في نواكشوط:", df[df["city"] == "Nouakchott"]["math"].mean().round(2))`),
          note('ele', 'اقرأ السلاسل من اليسار إلى اليمين: **صفِّ** الصفوف، ثم **خذ** عمودًا، ثم **احسب**.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            print(len(df[df["rate"] > 15]))`,
            options: [{t: '2', ok: true, why: 'فقط 2024 (22.1) و2025 (18.8). سنة 2023 تساوي 15.0 بالضبط، و`>` صارمة.'}, {t: '3', why: '15.0 ليست أكبر تمامًا من 15.'}, {t: '11', why: 'التصفية تحتفظ بالصفوف المطابقة فقط.'}]}),
          quiz({q: 'أيّ سطر يحتفظ بتلاميذ أطار **أو** كيفة؟', options: [
            {t: '`df[df["city"] == "Atar" or "Kiffa"]`', why: '`or` لا تعمل على الأعمدة، والجزء الثاني ليس مقارنة.'},
            {t: '`df[df["city"].isin(["Atar", "Kiffa"])]`', ok: true, why: '`.isin` = «من بين هذه القيم».'},
            {t: '`df[df["city"] == ["Atar", "Kiffa"]]`', why: 'لا يمكن مقارنة عمود بقائمة بهذا الشكل.'}
          ]}),
          quiz({q: '`df[df["city"] == "Atar"]["math"].mean()` تعطي…', options: [
            {t: 'متوسط الرياضيات في القسم كله', why: 'التصفية تأتي أولًا.'}, {t: 'متوسط الرياضيات لتلاميذ أطار', ok: true, why: 'صفِّ، ثم خذ العمود، ثم احسب.'}, {t: 'خطأ', why: 'هذه السلسلة صحيحة.'}]})
        ]}
      ]},

      {title: 'الترتيب', steps: [
        {title: 'sort_values', blocks: [
          text('`df.sort_values("عمود")` ترتّب الصفوف حسب عمود، من الأصغر إلى الأكبر. أضف `ascending=False` للأكبر أولًا. مع **قائمة** أعمدة، ترتّب pandas حسب الأول، ثم حسب الثاني عند التساوي.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df.sort_values("rate", ascending=False).head(3)`, {title: 'أفضل 3 سنوات في الباكالوريا'}),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.sort_values(["city", "math"], ascending=[True, False])[["city", "name", "math"]].head(8)`, {note: 'الترتيب حسب المدينة (A←Z)، وداخل كل مدينة حسب الرياضيات (الأفضل أولًا).'})
        ]},
        {title: 'الطرق تُرجع جدولًا جديدًا', blocks: [
          text('مثل طرق السلاسل النصية، أغلب طرق pandas **لا تغيّر** الجدول: إنها **تُرجع جدولًا جديدًا**. إذا لم تحفظ النتيجة، تضيع.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df.sort_values("rate")              # النتيجة ضاعت
            print(df["year"].iloc[0])           # ما زالت 2015
            df = df.sort_values("rate")         # النتيجة محفوظة
            print(df["year"].iloc[0])           # الآن 2016، أسوأ سنة`),
          note('bug', 'إذا «لم يحدث شيء» بعد طريقة من pandas، فقد نسيت على الأرجح `df = …`.')
        ]},
        {title: 'nlargest وnsmallest', blocks: [
          text('لـ«أفضل n» أو «أضعف n»، `nlargest(n, "عمود")` و`nsmallest(n, "عمود")` أقصر من الترتيب ثم `head`.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print(df.nlargest(3, "study_hours")[["name", "study_hours", "math"]])
            print(df.nsmallest(3, "math")[["name", "math"]])`)
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df.sort_values("rate")
            print(df.iloc[0]["year"])`,
            options: [
              {t: '2016.0', why: '`sort_values` لا تغيّر `df`…'},
              {t: '2015.0', ok: true, why: '`sort_values` تُرجع جدولًا جديدًا؛ و`df` لم يتغير. اكتب `df = df.sort_values("rate")` للاحتفاظ به.'},
              {t: '2024.0', why: 'وعلى أي حال، بدون `ascending=False` يأتي الأصغر أولًا.'}
            ]}),
          quiz({q: 'أيّ سطر يعطي أفضل 5 درجات في الإنجليزية، الأفضل أولًا؟', options: [
            {t: '`df.sort_values("english").head(5)`', why: 'هذا يرتّب من الأصغر: إنها أسوأ 5.'},
            {t: '`df.nlargest(5, "english")`', ok: true, why: 'أكبر 5 قيم، الأفضل أولًا. `sort_values("english", ascending=False).head(5)` تعمل أيضًا.'},
            {t: '`df["english"].max(5)`', why: '`max` تعطي قيمة واحدة.'}
          ]})
        ]}
      ]},

      {title: 'إنشاء الأعمدة', steps: [
        {title: 'الحساب على أعمدة كاملة', blocks: [
          text('`df["جديد"] = …` تضيف عمودًا (أو تستبدله إن كان موجودًا). يتم الحساب **صفًّا بصف** بدون حلقة، مثل NumPy.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df["failed"] = df["candidates"] - df["admitted"]
            df["rate_check"] = (df["admitted"] / df["candidates"] * 100).round(1)
            df.tail(3)`)
        ]},
        {title: 'متوسط عدة أعمدة', blocks: [
          text('`.mean()` على عدة أعمدة تحسب افتراضيًا **متوسطًا لكل عمود** (نزولًا عبر الصفوف). ومع `axis=1` تحسب **متوسطًا لكل صف** (عبر الأعمدة): مثالي لمعدل تلميذ.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            subjects = ["math", "physics", "french", "english"]
            print(df[subjects].mean().round(2))           # واحد لكل مادة
            df["average"] = df[subjects].mean(axis=1).round(2)   # واحد لكل تلميذ
            df[["name"] + subjects + ["average"]].head()`),
          note('ele', '`axis=0` (الافتراضي) = نزولًا عبر الصفوف، نتيجة لكل **عمود**. `axis=1` = عبر الأعمدة، نتيجة لكل **صف**.')
        ]},
        {title: 'عمود من شرط', blocks: [
          text('المقارنة تعطي عمودًا من True / False. و`np.where(شرط, إن_صح, إن_لم_يصح)` تعطي عمودًا بقيمتين ممكنتين: `if / else` متجهية.'),
          code(py`
            import pandas as pd
            import numpy as np
            df = pd.read_csv("students.csv")
            df["passed"] = df["math"] >= 10
            df["result"] = np.where(df["math"] >= 10, "ناجح", "راسب")
            df[["name", "math", "passed", "result"]].head()`)
        ]},
        {title: 'apply: دالتك على كل قيمة', blocks: [
          text('لأكثر من حالتين، اكتب دالة (الحصة 7) وطبّقها بـ `.apply()`: تستدعيها pandas على **كل قيمة** في العمود وتبني عمودًا جديدًا بالنتائج.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")

            def level(g):
                if g >= 16: return "حسن جدًا"
                if g >= 14: return "حسن"
                if g >= 12: return "مستحسن"
                if g >= 10: return "مقبول"
                return "راسب"

            df["level"] = df["math"].apply(level)
            df[["name", "math", "level"]].head(8)`, {note: 'لاحظ: `apply(level)` بدون أقواس بعد `level`. نعطي الدالة نفسها، وpandas تستدعيها.'})
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'أيّ سطر يعطي متوسط الرياضيات والفيزياء **لكل تلميذ**؟', options: [
            {t: '`df[["math", "physics"]].mean()`', why: 'بدون `axis=1` نحصل على متوسط لكل مادة.'},
            {t: '`df[["math", "physics"]].mean(axis=1)`', ok: true, why: '`axis=1`: عبر الأعمدة، نتيجة لكل صف.'},
            {t: '`df["math"] + df["physics"] / 2`', why: 'الأقواس! الفيزياء وحدها تُقسَم.'}
          ]}),
          predict({code: py`
            import pandas as pd
            import numpy as np
            s = pd.Series([12, 8, 15])
            print(" ".join(np.where(s >= 10, "P", "F")))`,
            options: [{t: 'P F P', ok: true, why: '12 ≥ 10 ← P، 8 ← F، 15 ← P.'}, {t: 'P P P', why: '8 أقل من 10.'}, {t: 'True False True', why: '`np.where` تستبدل True / False بالقيمتين المعطاتين.'}]}),
          predict({code: py`
            import pandas as pd
            df = pd.DataFrame({"price": [100, 250], "qty": [3, 2]})
            df["total"] = df["price"] * df["qty"]
            print(list(df["total"]))`,
            options: [{t: '[300, 500]', ok: true, why: 'صفًّا بصف: 100 × 3 و250 × 2.'}, {t: '[800]', why: 'نتيجة لكل صف وليس مجموعًا.'}, {t: '[350, 5]', why: '`*` تضرب صفًّا بصف.'}]})
        ]}
      ]},

      {title: 'عدّ الفئات', steps: [
        {title: 'value_counts', blocks: [
          text('`عمود.value_counts()` تعدّ كم مرة تظهر **كل قيمة**، مرتبة من الأكثر تكرارًا. إنه قاموس عدّ الكلمات من الحصة 6 في استدعاء واحد.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df["city"].value_counts()`),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print(df["city"].value_counts(normalize=True).round(2))
            print(df["city"].value_counts().idxmax())`, {note: '`normalize=True` تعطي نسبًا؛ و`.idxmax()` تعطي القيمة الأكثر تكرارًا.'})
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'في `sales.csv`، أيّ سطر يجيب عن «أيّ منتج يُطلب أكثر؟»', options: [
            {t: '`sales["product_id"].max()`', why: '`max` لمعرّف نصي هي النص «الأكبر» وليست الأكثر تكرارًا.'},
            {t: '`sales["product_id"].value_counts().idxmax()`', ok: true, why: 'عُدّ كل منتج، ثم خذ بطاقة أكبر عدد.'},
            {t: '`sales["quantity"].sum()`', why: 'هذا العدد الكلي للقطع المبيعة.'}
          ]}),
          predict({code: py`
            import pandas as pd
            s = pd.Series(["شاي", "أرز", "شاي", "شاي"])
            print(s.value_counts()["شاي"])`,
            options: [{t: '3', ok: true, why: '«شاي» تظهر 3 مرات.'}, {t: '1', why: '`value_counts` تعدّ كل الظهورات.'}, {t: '0.75', why: 'هذا يكون مع `normalize=True`.'}]})
        ]}
      ]},

      {title: 'تطبيق', steps: [
        {title: 'دورك الآن', blocks: [
          exercise({title: 'تصفية سنوات الباكالوريا', level: 1,
            task: ['أنشئ `recent`: صفوف `bac.csv` ابتداءً من **2020**.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("bac.csv")\n',
            check: py`check(list(recent["year"]) == [2020, 2021, 2022, 2023, 2024, 2025], "recent فيه السنوات من 2020 إلى 2025")`,
            hint: '`df[df["year"] >= 2020]`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("bac.csv")
              recent = df[df["year"] >= 2020]
              recent`}),
          exercise({title: 'الترتيب وأفضل 5', level: 2,
            task: ['من `students.csv`، أنشئ `top5`: **أفضل 5 تلاميذ في الإنجليزية**، الأفضل أولًا، مع العمودين `name` و`english` فقط.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(list(top5.columns) == ["name", "english"], "العمودان name وenglish فقط")
              check(len(top5) == 5, "5 صفوف")
              check(list(top5["english"]) == sorted(d["english"], reverse=True)[:5], "أفضل 5 درجات، الأفضل أولًا")`,
            hint: '`df.sort_values("english", ascending=False).head(5)[["name", "english"]]`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              top5 = df.sort_values("english", ascending=False).head(5)[["name", "english"]]
              top5`}),
          exercise({title: 'عمود المعدل', level: 2,
            task: ['أضف عمودًا `average` (متوسط math وphysics وfrench وenglish لكل تلميذ). ثم احفظ في `n_above_12` عدد التلاميذ الذين معدلهم **12 على الأقل**.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              a = d[["math", "physics", "french", "english"]].mean(axis=1)
              check("average" in df.columns, "df فيه عمود average")
              check(((df["average"] - a).abs() < 0.01).all(), "average صحيح لكل تلميذ")
              check(n_above_12 == int((a >= 12).sum()), "n_above_12 صحيح")`,
            hint: '`.mean(axis=1)` على الأعمدة الأربعة. ثم `(df["average"] >= 12).sum()`.',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              df["average"] = df[["math", "physics", "french", "english"]].mean(axis=1)
              n_above_12 = (df["average"] >= 12).sum()
              print(n_above_12)`}),
          exercise({title: 'مجتهدون وناجحون', level: 3,
            task: ['كم تلميذًا يراجع **8 ساعات على الأقل** في الأسبوع **و**لديه **14 على الأقل** في الرياضيات؟ احفظ الجواب في `n`، وأسماءهم (قائمة) في `names`.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              sel = d[(d.study_hours >= 8) & (d.math >= 14)]
              check(n == len(sel), "n صحيح")
              check(sorted(list(names)) == sorted(sel.name), "names صحيحة")`,
            hint: 'شرطان مع `&` وأقواس. `list(selection["name"])` تعطي الأسماء.',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              sel = df[(df["study_hours"] >= 8) & (df["math"] >= 14)]
              n = len(sel)
              names = list(sel["name"])
              print(n, names)`}),
          exercise({title: 'المنتج الأكثر طلبًا', level: 2,
            task: ['في `sales.csv`، احفظ في `top_product` قيمة `product_id` التي تظهر في **أكبر عدد من الطلبيات**.'],
            starter: 'import pandas as pd\nsales = pd.read_csv("sales.csv")\n',
            check: py`
              import pandas as pd
              s = pd.read_csv("sales.csv")
              check(top_product == s["product_id"].value_counts().idxmax(), "top_product صحيح")`,
            hint: '`.value_counts().idxmax()`',
            solution: py`
              import pandas as pd
              sales = pd.read_csv("sales.csv")
              top_product = sales["product_id"].value_counts().idxmax()
              print(top_product)`})
        ]}
      ]},

      {title: 'الخلاصة', steps: [
        {title: 'ما يجب تذكّره', blocks: [
          note('ele', '- التصفية: `df[df["col"] > x]`؛ الجمع بـ `&` و`|` مع الأقواس؛ `.isin([...])`.', '- الترتيب: `df.sort_values("col", ascending=False)`؛ `nlargest(n, "col")`.',
            '- عمود جديد: `df["جديد"] = عملية`؛ `.mean(axis=1)` عبر الأعمدة؛ `np.where(شرط, a, b)`؛ `.apply(دالة)`.', '- عدّ الفئات: `.value_counts()`.', '- الطرق تُرجع جدولًا **جديدًا**: `df = df.…` للاحتفاظ به.')
        ]},
        {title: 'واجب منزلي', blocks: [
          exercise({homework: true, title: 'الأوائل والأواخر', level: 2,
            task: ['مع `students.csv` وعمود `average` (متوسط المواد الأربع):', '- `top5_names`: أسماء أفضل 5 معدلات (الأفضل أولًا)', '- `bottom5_names`: أسماء أضعف 5 معدلات (الأضعف أولًا)'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              d["a"] = d[["math", "physics", "french", "english"]].mean(axis=1)
              check(list(top5_names) == list(d.nlargest(5, "a")["name"]), "top5_names صحيحة")
              check(list(bottom5_names) == list(d.nsmallest(5, "a")["name"]), "bottom5_names صحيحة")`,
            hint: '`df.nlargest(5, "average")["name"]` و`nsmallest`.',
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
