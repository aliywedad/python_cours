/* الحصة 13 · التجميع والدمج — العربية */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's12',
    intro: '«ما المتوسط **في كل مدينة**؟» «كم بعنا **في كل فئة**؟» هذه الأسئلة تحتاج إلى **مجموعات**. وعندما تكون المعلومات في ملفين، **ندمجهما**.',
    goals: ['التلخيص حسب المجموعات بـ `groupby`', 'حساب عدة إحصاءات دفعة واحدة بـ `agg`', 'بناء جدول متقاطع بـ `pivot_table`', 'دمج جدولين بـ `merge` والتحقق من المفاتيح'],
    parts: [
      {title: 'groupby', steps: [
        {title: 'قسّم، احسب، اجمع', blocks: [
          text('`groupby` تجيب عن كل الأسئلة من نوع «**… في كل …**»: متوسط الدرجة في كل مدينة، مجموع المبيعات في كل شهر، عدد التلاميذ حسب العمر. تقوم بثلاثة أشياء:',
            '1. **تقسيم** الجدول إلى مجموعات، واحدة لكل قيمة في عمود المفتاح (مجموعة لكل مدينة)؛', '2. **حساب** شيء على كل مجموعة (متوسط، مجموع، عدد)؛', '3. **جمع** النتائج في جدول صغير جديد: صف لكل مجموعة.'),
          code(py`
            import pandas as pd
            df = pd.DataFrame({"city": ["Rosso", "Atar", "Rosso", "Atar", "Rosso"],
                               "math": [12, 8, 15, 10, 9]})
            print(df)
            print()
            print(df.groupby("city")["math"].mean())`, {title: 'مثال صغير جدًا', note: 'Rosso: (12 + 15 + 9) / 3 = 12. Atar: (8 + 10) / 2 = 9.'}),
          text('اقرأ `df.groupby("city")["math"].mean()` هكذا: «جمّع حسب المدينة، خذ عمود الرياضيات، واحسب متوسط كل مجموعة».'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.groupby("city")["math"].mean().round(2)`, {title: 'على الجدول الحقيقي'}),
          note('pip', 'هل تتذكر تمرين «المتوسط حسب المدينة» في الحصة 6 بقاموسين وحلقتين؟ هذا هو نفس الشيء في سطر واحد.')
        ]},
        {title: 'ترتيب المجموعات وعدّها', blocks: [
          text('نتيجة `groupby` هي Series (قيمة لكل مجموعة): يمكن ترتيبها مثل أي Series. و`.size()` تعدّ **صفوف** كل مجموعة.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print(df.groupby("city")["math"].mean().sort_values(ascending=False).round(1))
            print()
            print(df.groupby("city").size())`)
        ]},
        {title: 'عدة إحصاءات: agg', blocks: [
          text('`.agg([...])` تحسب عدة إحصاءات دفعة واحدة. ومع **النتائج المسمّاة** `اسم_جديد=("عمود", "دالة")` تختار أسماء أعمدة النتيجة.'),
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
            ).round(1)`, {title: 'نتائج مسمّاة'}),
          note('bug', 'المجموعة الصغيرة تعطي متوسطًا هشًّا. في `students.csv` لا يوجد في أطار إلا تلميذ **واحد**: «متوسطها» شخص واحد. انظر دائمًا إلى `count` بجانب المتوسط.')
        ]},
        {title: 'مفتاحان والجداول المتقاطعة', blocks: [
          text('يمكن التجميع حسب **عمودين**: مجموعة لكل **تركيبة** (المدينة والجنس). و`pd.pivot_table` تُظهر نفس النتيجة على شكل **شبكة**، مثل الجدول المحوري في برامج الجداول: مفتاح في الصفوف والآخر في الأعمدة.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.groupby(["city", "gender"])["math"].mean().round(1)`),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            pd.pivot_table(df, values="math", index="city", columns="gender", aggfunc="mean").round(1)`, {title: 'pivot_table', note: '`NaN` = لا تلميذ في تلك الخانة. `fill_value=0` تضع 0 بدلها، لكن انتبه: 0 لا تعني «لا أحد».'})
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            df = pd.DataFrame({"city": ["A", "B", "A", "B", "A"], "x": [1, 2, 3, 4, 5]})
            print(df.groupby("city")["x"].sum()["A"])`,
            options: [{t: '9', ok: true, why: 'المجموعة A فيها x = 1 و3 و5: مجموعها 9.'}, {t: '15', why: 'هذا مجموع كل الصفوف.'}, {t: '3', why: 'هذا عدد صفوف A (`size`).'}]}),
          quiz({q: '«كم تلميذًا في كل مدينة؟» أيّ سطر؟', options: [
            {t: '`df.groupby("city").size()`', ok: true, why: 'عدد الصفوف في كل مدينة. و`df["city"].value_counts()` تعطي نفس الشيء مرتبًا.'},
            {t: '`df.groupby("city")["math"].mean()`', why: 'هذا متوسط الدرجة في كل مدينة.'},
            {t: '`df["city"].sum()`', why: 'جمع أسماء المدن لا معنى له.'}
          ]}),
          quiz({q: 'مدينة متوسطها 18 / 20 و`count` فيها 1. ماذا تستنتج؟', options: [
            {t: 'إنها أفضل مدينة', why: 'بتلميذ واحد، إنها درجة شخص واحد وليست متوسط مدينة.'},
            {t: 'النتيجة هشّة: تلميذ واحد فقط', ok: true, why: 'اقرأ دائمًا العدد بجانب المتوسط.'},
            {t: 'هناك خطأ', why: 'لا خطأ، فقط مجموعة صغيرة جدًا.'}
          ]})
        ]}
      ]},

      {title: 'دمج جدولين', steps: [
        {title: 'المعلومات في ملفين', blocks: [
          text('البيانات الحقيقية غالبًا موزعة على عدة جداول لتجنّب تكرار المعلومات. متجرنا لديه:', '- `sales.csv`: صف لكل **طلبية** (التاريخ، product_id، المدينة، الكمية)؛', '- `products.csv`: صف لكل **منتج** (الاسم، الفئة، سعر الوحدة).',
            '`sales` يعرف **أيّ** منتج طُلب، لكنه لا يعرف سعره ولا فئته. العمود المشترك بينهما، `product_id`، هو **المفتاح** الذي يربطهما.'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            print(sales.head(3))
            print()
            print(products.head(3))`)
        ]},
        {title: 'merge', blocks: [
          text('`sales.merge(products, on="product_id", how="left")` تمرّ على كل صف من `sales`، وتجد صف `products` الذي له نفس `product_id`، وتضيف أعمدته. للنتيجة نفس عدد صفوف `sales` مع أعمدة أكثر.'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            full = sales.merge(products, on="product_id", how="left")
            full["revenue"] = full["quantity"] * full["unit_price"]
            full.head()`)
        ]},
        {title: 'عندما لا تتطابق المفاتيح', blocks: [
          text('وماذا لو كانت لطلبية `product_id` غير موجود في `products`؟ مع `how="left"` تُحفظ الطلبية، لكن الأعمدة الجديدة تكون **فارغة** (`NaN`).'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            full = sales.merge(products, on="product_id", how="left")
            print(full["product"].isna().sum(), "طلبية بدون معلومات منتج")
            full[full["product"].isna()]`),
          note('bug', 'المنتج `P13` موجود في `sales` لكنه غير موجود في `products`. تحقّق **دائمًا** من القيم الناقصة بعد الدمج: إنها تكشف مفاتيح غير متطابقة (أخطاء كتابة، منتجات ناقصة…).')
        ]},
        {title: 'أنواع الدمج', blocks: [
          text('المعامل `how` يحدد الصفوف المحتفظ بها:',
            '| `how=` | يحتفظ بـ |', '|---|---|', '| `"left"` | كل صفوف الجدول الأيسر (+ المطابقات) |', '| `"inner"` | فقط الصفوف التي لها مطابقة في الجدولين |', '| `"right"` | كل صفوف الجدول الأيمن |', '| `"outer"` | كل شيء من الجدولين |'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            print(len(sales.merge(products, on="product_id", how="left")))
            print(len(sales.merge(products, on="product_id", how="inner")))`),
          note('ele', 'عند الشك، استعمل `how="left"` من الجدول الرئيسي (هنا المبيعات)، ثم ابحث عن `NaN`.')
        ]},
        {title: 'الدمج ثم التجميع', blocks: [
          text('بعد دمج الجداول، تعمل كل الأدوات معًا: يمكن حساب رقم المعاملات ثم التجميع حسب عمود جاء من الجدول الآخر.'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            full = sales.merge(products, on="product_id", how="left")
            full["revenue"] = full["quantity"] * full["unit_price"]
            full.groupby("category")["revenue"].sum().sort_values(ascending=False)`, {title: 'رقم المعاملات حسب الفئة'}),
          note('ele', 'السلسلة الكلاسيكية في تحليل البيانات: **الدمج** ← **حساب** عمود ← **التجميع** ← **الترتيب**.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            print(len(sales), len(sales.merge(products, on="product_id", how="inner")))`,
            options: [{t: '110 110', why: 'طلبية واحدة ليس لها منتج مطابق.'}, {t: '110 109', ok: true, why: '`inner` تحذف الطلبية التي فيها `P13`.'}, {t: '110 12', why: 'الدمج لا يختصر إلى صف لكل منتج.'}]}),
          quiz({q: 'بعد دمج «left»، بعض الأسعار `NaN`. لماذا؟', options: [
            {t: 'هذه المنتجات مجانية', why: 'NaN تعني ناقصة وليست 0.'}, {t: 'بعض قيم `product_id` في الجدول الأيسر غير موجودة في الأيمن', ok: true, why: 'تُحفظ الصفوف لكن لا يوجد ما يُضاف إليها.'}, {t: 'merge تُنشئ دائمًا NaN', why: 'فقط عندما لا تتطابق المفاتيح.'}]}),
          quiz({q: '«أيّ فئة تجلب أكثر؟» بأيّ ترتيب؟', options: [
            {t: 'تجميع ← دمج ← ترتيب', why: 'لا يمكن التجميع حسب الفئة قبل الحصول عليها: إنها في الملف الآخر.'},
            {t: 'دمج ← عمود رقم المعاملات ← تجميع حسب الفئة ← ترتيب', ok: true, why: 'أولًا جلب الفئة والسعر، ثم الحساب، ثم التلخيص.'},
            {t: 'ترتيب ← دمج ← تجميع', why: 'الترتيب أولًا لا يفيد.'}]})
        ]}
      ]},

      {title: 'تطبيق', steps: [
        {title: 'دورك الآن', blocks: [
          exercise({title: 'المتوسط حسب المدينة', level: 1,
            task: ['أنشئ `avg_city`: متوسط درجة **الإنجليزية** في كل مدينة (Series)، مرتبًا من الأفضل إلى الأضعف.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              exp = d.groupby("city")["english"].mean().sort_values(ascending=False)
              check(list(avg_city.index) == list(exp.index), "المدن بالترتيب الصحيح (الأفضل أولًا)")
              check(((avg_city - exp).abs() < 1e-9).all(), "القيم هي متوسط درجة الإنجليزية")`,
            hint: '`df.groupby("city")["english"].mean().sort_values(ascending=False)`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              avg_city = df.groupby("city")["english"].mean().sort_values(ascending=False)
              avg_city`}),
          exercise({title: 'جدول ملخّص', level: 2,
            task: ['أنشئ `summary`: صف لكل مدينة بـ 3 أعمدة: `students` (العدد)، و`avg_math`، و`avg_hours` (متوسط ساعات المراجعة).'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(set(["students", "avg_math", "avg_hours"]) <= set(summary.columns), "الأعمدة students وavg_math وavg_hours")
              check(int(summary.loc["Nouakchott", "students"]) == int((d.city == "Nouakchott").sum()), "students هو العدد في كل مدينة")
              check(abs(summary.loc["Rosso", "avg_math"] - d[d.city == "Rosso"].math.mean()) < 1e-9, "avg_math صحيح")`,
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
          exercise({title: 'رقم المعاملات حسب المدينة', level: 3,
            task: ['ادمج `sales.csv` مع `products.csv`، واحسب رقم معاملات كل طلبية (الكمية × سعر الوحدة)، ثم احفظ في `rev_city` **مجموع رقم المعاملات في كل مدينة**، الأكبر أولًا.'],
            starter: 'import pandas as pd\nsales = pd.read_csv("sales.csv")\nproducts = pd.read_csv("products.csv")\n',
            check: py`
              import pandas as pd
              s = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")
              s["r"] = s.quantity * s.unit_price
              exp = s.groupby("city")["r"].sum().sort_values(ascending=False)
              check(list(rev_city.index) == list(exp.index), "المدن بالترتيب الصحيح")
              check(((rev_city - exp).abs() < 1e-6).all(), "المجاميع صحيحة")`,
            hint: 'دمج ← `full["revenue"] = …` ← `groupby("city")["revenue"].sum()` ← `sort_values(ascending=False)`',
            solution: py`
              import pandas as pd
              sales = pd.read_csv("sales.csv")
              products = pd.read_csv("products.csv")
              full = sales.merge(products, on="product_id", how="left")
              full["revenue"] = full["quantity"] * full["unit_price"]
              rev_city = full.groupby("city")["revenue"].sum().sort_values(ascending=False)
              rev_city`}),
          exercise({title: 'جدول متقاطع', level: 3,
            task: ['بالمبيعات المدموجة، ابنِ `grid`: جدولًا متقاطعًا **المدن في الصفوف** و**الفئات في الأعمدة** و**مجموع الكمية** في كل خانة. املأ الخانات الفارغة بـ 0.'],
            starter: 'import pandas as pd\nfull = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")\n',
            check: py`
              import pandas as pd
              f = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")
              exp = pd.pivot_table(f, values="quantity", index="city", columns="category", aggfunc="sum", fill_value=0)
              check(sorted(grid.index) == sorted(exp.index), "صف لكل مدينة")
              check(sorted(grid.columns) == sorted(exp.columns), "عمود لكل فئة")
              check(int(grid.loc["Nouakchott", "Food"]) == int(exp.loc["Nouakchott", "Food"]), "القيم هي مجاميع الكميات")
              check(int(grid.isna().sum().sum()) == 0, "لا خانات فارغة (fill_value=0)")`,
            hint: '`pd.pivot_table(full, values="quantity", index="city", columns="category", aggfunc="sum", fill_value=0)`',
            solution: py`
              import pandas as pd
              full = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")
              grid = pd.pivot_table(full, values="quantity", index="city", columns="category", aggfunc="sum", fill_value=0)
              grid`})
        ]}
      ]},

      {title: 'الخلاصة', steps: [
        {title: 'ما يجب تذكّره', blocks: [
          note('ele', '- `df.groupby("مفتاح")["col"].mean()`: قسّم، احسب، اجمع؛ نتيجة لكل مجموعة.', '- `.size()` تعدّ الصفوف في كل مجموعة؛ و`.agg(اسم=("col", "دالة"), …)` لعدة إحصاءات. انظر إلى `count`!',
            '- `pd.pivot_table(df, values=, index=, columns=, aggfunc=)` للشبكة.', '- `a.merge(b, on="مفتاح", how="left")`؛ ثم ابحث عن `NaN` (مفاتيح بلا مطابقة).')
        ]},
        {title: 'واجب منزلي', blocks: [
          exercise({homework: true, title: 'ثلاثة أسئلة، ثلاثة groupby', level: 2,
            task: ['أجب بـ `groupby` على `students.csv`:', '- `q1`: المدينة ذات **أعلى متوسط** لساعات المراجعة', '- `q2`: **الجنس** صاحب أعلى متوسط في الفرنسية (`"F"` أو `"M"`)', '- `q3`: العمر الذي فيه **أكبر عدد من التلاميذ**'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(q1 == d.groupby("city").study_hours.mean().idxmax(), "q1 صحيح")
              check(q2 == d.groupby("gender").french.mean().idxmax(), "q2 صحيح")
              check(q3 == d.groupby("age").size().idxmax(), "q3 صحيح")`,
            hint: 'كل واحد هو `df.groupby(…)[…].mean().idxmax()` أو `.size().idxmax()`.',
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
