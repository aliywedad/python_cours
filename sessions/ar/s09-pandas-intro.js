/* الحصة 10 · pandas 1 · اكتشاف جدول — العربية */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's09',
    intro: '**pandas** هي الأداة الأساسية لتحليل البيانات في بايثون. الجدول يُسمّى `DataFrame`. اليوم: نحمّل ملفًا، وننظر إليه من كل الجوانب، ونختار الصفوف والأعمدة التي نريدها.',
    goals: ['تحميل ملف CSV بـ `pd.read_csv`', 'الاستكشاف بـ `shape` و`head` و`info` و`describe`', 'اختيار الأعمدة والصفوف بـ `[]` و`loc` و`iloc`', 'إعادة المشروع المصغّر للحصة 7 في أسطر قليلة'],
    parts: [
      {title: 'أول DataFrame لك', steps: [
        {title: 'ما هي pandas؟', blocks: [
          text('**pandas** مكتبة لـ**الجداول**. تقدّم كائنين:',
            '- **DataFrame**: جدول كامل بأعمدة مسمّاة وصفوف؛', '- **Series**: عمود واحد (مثل مصفوفة NumPy مع بطاقات).',
            'لكل صف بطاقة تُسمّى **الفهرس** (index) (افتراضيًا 0، 1، 2…). تستعمل pandas مكتبة NumPy من الداخل، لذلك كل حيل الحصة 9 (الحساب على أعمدة كاملة، الأقنعة) تعمل هنا أيضًا. بالعُرف نستوردها باسم `pd`.')
        ]},
        {title: 'تحميل ملف', blocks: [
          text('`pd.read_csv("ملف.csv")` تقرأ ملف CSV وتُرجع DataFrame. تقرأ pandas الترويسة، وتفصل الأعمدة، و**تخمّن الأنواع** (الأعداد تصبح أعدادًا).'),
          code(py`
            import pandas as pd

            df = pd.read_csv("bac.csv")
            df`, {title: 'ملف الباكالوريا الحقيقي مرة أخرى', note: 'السطر الأخير هو `df` فقط: في الدفتر، كتابة متغير وحده **تعرضه**. هنا يظهر على شكل جدول.'}),
          note('pip', 'في الحصة 8 احتجنا `with open` و`DictReader` وحلقة لتحويل كل عمود. pandas فعلت كل ذلك في سطر واحد.')
        ]},
        {title: 'نظرة أولى: shape وhead وtail', blocks: [
          text('قد يحتوي الجدول الحقيقي آلاف الصفوف: لا نطبعه كاملًا أبدًا. ثلاث أدوات لأخذ فكرة أولى:',
            '- `df.shape`: الحجم بالشكل **(الصفوف، الأعمدة)**؛', '- `df.head(n)`: أول n صفوف (5 افتراضيًا)؛', '- `df.tail(n)`: آخر n صفوف.'),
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
        {title: 'info(): الأنواع والقيم الناقصة', blocks: [
          text('`df.info()` تعرض كل عمود مع:', '- عدد القيم **غير الناقصة** (إذا كان أقل من عدد الصفوف فهناك قيم ناقصة)؛', '- **النوع**: `int64` (أعداد صحيحة)، `float64` (أعداد عشرية)، `object` (نص).'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.info()`),
          note('bug', 'إذا ظهر عمود أعداد بالنوع `object` فهو يحتوي **نصًّا** (مثل `"12,5"` أو `"غائب"`). ستتعلّم إصلاح ذلك في الحصة 12.')
        ]},
        {title: 'describe(): إحصاءات في سطر واحد', blocks: [
          text('`df.describe()` تحسب لكل عمود أعداد: `count` و`mean` و`std` و`min` و**الربيعات** `25%` و`50%` و`75%` و`max`.',
            'الربيعات تقسم القيم المرتبة إلى أربعة أجزاء متساوية: `25%` من القيم تحت الربيع الأول، و`50%` تحت الثاني (وهو **الوسيط**)، و`75%` تحت الثالث.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.describe().round(1)`),
          note('ele', 'ابدأ كل تحليل دائمًا بـ `shape` و`head()` و`info()` و`describe()`. قبل الإجابة عن أي سؤال، اعرف **ما يحتويه الجدول**.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: '`df.shape` تعطي `(40, 10)`. ماذا يعني ذلك؟', options: [
            {t: '40 عمودًا و10 صفوف', why: 'الترتيب دائمًا (الصفوف، الأعمدة).'},
            {t: '40 صفًّا و10 أعمدة', ok: true, why: '40 تلميذًا (صفوف)، و10 معلومات لكل واحد (أعمدة).'},
            {t: '400 خانة', why: 'هذا 40 × 10، لكن `shape` تعطي البعدين.'}
          ]}),
          quiz({q: 'في `describe()`، أيّ سطر هو **الوسيط**؟', options: [
            {t: '`mean`', why: 'هذا المتوسط.'}, {t: '`50%`', ok: true, why: 'نصف القيم تحته: الوسيط.'}, {t: '`std`', why: 'هذا التشتت.'}]}),
          quiz({q: '`info()` تعرض `math  38 non-null  float64` لجدول من 40 صفًّا. ماذا تخبرك؟', options: [
            {t: 'درجتان في الرياضيات ناقصتان', ok: true, why: '38 قيمة من 40 موجودة.'}, {t: 'في العمود 38 قيمة مختلفة', why: '«non-null» تعدّ القيم الموجودة لا المختلفة.'}, {t: 'العمود نص', why: '`float64` تعني أعدادًا عشرية.'}]}),
          predict({code: py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            print(len(df), len(df.columns))`,
            options: [{t: '11 4', ok: true, why: '11 سنة (صفوف)، و4 أعمدة: year وcandidates وadmitted وrate.'}, {t: '4 11', why: '`len(df)` تعدّ الصفوف.'}, {t: '44', why: 'يُطبع عددان.'}]})
        ]}
      ]},

      {title: 'اختيار الأعمدة', steps: [
        {title: 'عمود واحد = Series', blocks: [
          text('`df["الاسم"]` تعطي عمودًا واحدًا على شكل **Series**. كل ملخّصات NumPy تعمل عليها: `.mean()` و`.median()` و`.std()` و`.min()` و`.max()` و`.sum()`…'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            math = df["math"]
            print(type(math))
            print(math.head())
            print("المتوسط:", math.mean(), " الأكبر:", math.max())`),
          text('`df.math` اختصار لـ `df["math"]`. لا يعمل إذا كان الاسم فيه مسافات أو رموز خاصة، لذلك `df["…"]` هي العادة الآمنة.')
        ]},
        {title: 'عدة أعمدة = DataFrame', blocks: [
          text('للاحتفاظ بعدة أعمدة، أعطِ **قائمة** أسماء: `df[["a", "b"]]`. النتيجة DataFrame أصغر.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df[["name", "city", "math"]].head()`),
          note('bug', 'زوجان من الأقواس: الخارجيان **يختاران**، والداخليان يصنعان **قائمة**. `df["name", "city"]` تعطي `KeyError`.')
        ]},
        {title: 'أسماء الأعمدة والقيم الفريدة', blocks: [
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print(df.columns)
            print(df["city"].unique())
            print(df["city"].nunique(), "مدن مختلفة")`),
          text('`.unique()` تسرد القيم المختلفة في عمود، و`.nunique()` تعدّها. مفيدة جدًا مع أعمدة النصوص لرؤية الفئات (واكتشاف أخطاء الكتابة).')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'أيّ سطر يعطي جدولًا فيه العمودان `name` و`math` فقط؟', options: [
            {t: '`df["name", "math"]`', why: 'زوج واحد من الأقواس: تبحث pandas عن عمود واحد اسمه ("name", "math").'},
            {t: '`df[["name", "math"]]`', ok: true, why: 'قائمة أسماء داخل الأقواس.'},
            {t: '`df.name.math`', why: 'هذا لا يختار عمودين.'}
          ]}),
          predict({code: py`
            import pandas as pd
            s = pd.Series([12, 8, 15])
            print(s.mean(), s.max())`,
            options: [{t: '11.666666666666666 15', ok: true, why: '(12 + 8 + 15) / 3 وأكبر قيمة.'}, {t: '35 15', why: '`.mean()` هي المتوسط لا المجموع.'}, {t: '11.67 15', why: 'pandas لا تقرّب من تلقاء نفسها.'}]}),
          quiz({q: 'ماذا تعطي `df["city"].nunique()`؟', options: [
            {t: 'قائمة المدن', why: 'هذه `.unique()`.'}, {t: 'عدد المدن المختلفة', ok: true, why: '«n» unique: العدد.'}, {t: 'عدد الصفوف', why: 'هذا `len(df)`.'}]})
        ]}
      ]},

      {title: 'اختيار الصفوف', steps: [
        {title: 'iloc: بالموضع', blocks: [
          text('`df.iloc[…]` (integer location) تختار الصفوف بـ**الموضع** مثل القائمة: 0 هو الصف الأول، و-1 الأخير، والشرائح تعمل.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            print(df.iloc[0])          # الصف الأول على شكل Series
            df.iloc[-3:]               # آخر 3 صفوف`)
        ]},
        {title: 'loc: بالبطاقة وبالشرط', blocks: [
          text('`df.loc[الصفوف، الأعمدة]` تختار بـ**البطاقة**. يمكن أن تكون الصفوف **شرطًا** (قناعًا، تمامًا كما في NumPy)، والأعمدة اسمًا أو قائمة أسماء.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df.loc[df["year"] >= 2022, ["year", "rate"]]`),
          text('اقرأها هكذا: «الصفوف **حيث** year ≥ 2022، والعمودان year وrate».')
        ]},
        {title: 'فهرس ذو معنى', blocks: [
          text('افتراضيًا يكون الفهرس 0، 1، 2… `set_index("عمود")` تستعمل عمودًا كبطاقات للصفوف. عندها تستطيع `loc` إيجاد صف بمعناه.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df = df.set_index("year")       # السنوات تصبح بطاقات الصفوف
            print(df.loc[2024])
            print(df.loc[2024, "rate"])`),
          note('ele', '`iloc` = **الموضع** (0، 1، 2…). `loc` = **البطاقة** (أو الشرط). مع الفهرس الافتراضي يتشابهان؛ وبعد `set_index` يختلفان.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'بعد `set_index("year")`، كيف تحصل على نسبة 2019؟', options: [
            {t: '`df.iloc[2019, "rate"]`', why: '`iloc` تستعمل المواضع، ولا يوجد موضع 2019.'},
            {t: '`df.loc[2019, "rate"]`', ok: true, why: '`loc` تستعمل البطاقات: السنة أصبحت بطاقة الصف.'},
            {t: '`df["rate"][4]`', why: 'تجنّب خلط المواضع والبطاقات بهذا الشكل.'}
          ]}),
          predict({code: py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            print(len(df.loc[df["rate"] > 15]))`,
            options: [{t: '2', ok: true, why: 'فقط 2024 (22.1) و2025 (18.8). سنة 2023 تساوي 15.0 بالضبط.'}, {t: '3', why: '15.0 ليست أكبر تمامًا من 15.'}, {t: '11', why: 'الشرط يحتفظ فقط بالصفوف المطابقة.'}]}),
          quiz({q: 'أيّ سطر يعطي **الصف الأول** من DataFrame؟', options: [
            {t: '`df.iloc[0]`', ok: true, why: 'الموضع 0.'}, {t: '`df[0]`', why: '`df[0]` تبحث عن **عمود** اسمه 0.'}, {t: '`df.loc[-1]`', why: 'لا توجد بطاقة -1، و-1 تعني الأخير على أي حال.'}]})
        ]}
      ]},

      {title: 'المشروع المصغّر بـ pandas', steps: [
        {title: 'الحصة 8 في 6 أسطر', blocks: [
          text('تذكّر المشروع المصغّر للحصة 7: حوالي 30 سطرًا بـ `csv` والحلقات والمُراكِمات. هذا هو بـ pandas.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")

            print("السنوات:", len(df))
            print("متوسط النسبة:", df["rate"].mean().round(1))
            print("أفضل سنة:", df.loc[df["rate"].idxmax(), "year"])
            print("أسوأ سنة:", df.loc[df["rate"].idxmin(), "year"])
            print("مجموع المترشحين:", df["candidates"].sum())`),
          text('`.idxmax()` تعطي **بطاقة** الصف الذي فيه القيمة العظمى (مثل `argmax` في NumPy لكن مع الفهرس). ثم `df.loc[تلك_البطاقة, "year"]` تقرأ سنة ذلك الصف.'),
          note('owl', 'قارن بشيفرتك في الحصة 8. نفس الأجوبة؟ كم سطرًا احتجت؟')
        ]}
      ]},

      {title: 'تطبيق', steps: [
        {title: 'دورك الآن', blocks: [
          exercise({title: 'التحميل والقياس', level: 1,
            task: ['حمّل `students.csv` في `df`. احفظ عدد الصفوف في `n_rows` وعدد الأعمدة في `n_cols`.'],
            starter: 'import pandas as pd\n',
            check: py`
              check(n_rows == 40, "n_rows يساوي 40")
              check(n_cols == 10, "n_cols يساوي 10")`,
            hint: '`n_rows, n_cols = df.shape`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              n_rows, n_cols = df.shape
              print(n_rows, n_cols)`}),
          exercise({title: 'خمسة أعداد', level: 2,
            task: ['من `students.csv` احسب: `avg_math` (المتوسط)، `med_math` (الوسيط)، `best_english` (أكبر درجة إنجليزية)، `total_hours` (مجموع study_hours)، `n_cities` (عدد المدن المختلفة).'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(abs(avg_math - d.math.mean()) < 1e-9, "avg_math صحيح")
              check(med_math == d.math.median(), "med_math صحيح")
              check(best_english == d.english.max(), "best_english صحيح")
              check(total_hours == d.study_hours.sum(), "total_hours صحيح")
              check(n_cities == 6, "n_cities يساوي 6")`,
            hint: '`df["math"].mean()` و`.median()` و`.max()` و`.sum()` و`.nunique()`.',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              avg_math = df["math"].mean()
              med_math = df["math"].median()
              best_english = df["english"].max()
              total_hours = df["study_hours"].sum()
              n_cities = df["city"].nunique()
              print(avg_math, med_math, best_english, total_hours, n_cities)`}),
          exercise({title: 'جدول فرعي', level: 2,
            task: ['أنشئ `small`: الأعمدة `name` و`city` و`math` فقط، لأول **10** تلاميذ.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              check(list(small.columns) == ["name", "city", "math"], "small فيه الأعمدة name وcity وmath (بهذا الترتيب)")
              check(len(small) == 10, "small فيه 10 صفوف")
              check(small.iloc[0]["name"] == "Aminata", "يبدأ بالتلميذ الأول")`,
            hint: '`df[["name", "city", "math"]].head(10)`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              small = df[["name", "city", "math"]].head(10)
              small`}),
          exercise({title: 'تلاميذ روصو', level: 2,
            task: ['باستعمال `loc`، أنشئ `rosso`: صفوف تلاميذ **Rosso**، مع العمودين `name` و`math` فقط.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(list(rosso.columns) == ["name", "math"], "العمودان name وmath فقط")
              check(len(rosso) == int((d.city == "Rosso").sum()), "صف واحد لكل تلميذ من روصو")`,
            hint: '`df.loc[df["city"] == "Rosso", ["name", "math"]]`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              rosso = df.loc[df["city"] == "Rosso", ["name", "math"]]
              rosso`}),
          exercise({title: 'من الأفضل في الرياضيات؟', level: 3,
            task: ['احفظ في `best` **اسم** التلميذ صاحب أعلى درجة في الرياضيات (الأول عند التساوي).'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(best == d.loc[d.math.idxmax(), "name"], "best هو الاسم الصحيح")`,
            hint: '`df.loc[df["math"].idxmax(), "name"]`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              best = df.loc[df["math"].idxmax(), "name"]
              print(best)`})
        ]}
      ]},

      {title: 'الخلاصة', steps: [
        {title: 'ما يجب تذكّره', blocks: [
          note('ele', '- `import pandas as pd`؛ `df = pd.read_csv("ملف.csv")`. DataFrame = جدول؛ Series = عمود.', '- الاستكشاف: `df.shape` و`df.head()` و`df.info()` و`df.describe()`.',
            '- عمود: `df["col"]`. عدة أعمدة: `df[["a", "b"]]`. `.unique()` و`.nunique()`.', '- الصفوف: `df.iloc[pos]` (الموضع)، `df.loc[بطاقة_أو_شرط, أعمدة]` (البطاقة).', '- `.idxmax()` / `.idxmin()` تجدان **أين** توجد القيمة العظمى / الصغرى.')
        ]},
        {title: 'واجب منزلي', blocks: [
          exercise({homework: true, title: '5 ملاحظات', level: 2,
            task: ['استكشف `sales.csv` (طلبيات متجر خيالي) بـ `shape` و`head` و`info` و`describe` و`unique`…', 'ثم **اطبع 5 جمل** عن البيانات، في كل منها عدد. مثال: `يوجد 110 طلبية.`'],
            starter: 'import pandas as pd\nsales = pd.read_csv("sales.csv")\n',
            check: py`
              lines = [l for l in OUTPUT.split("\n") if l.strip() and any(c.isdigit() for c in l) and len(l.split()) >= 3]
              check(len(lines) >= 5, "5 جمل مطبوعة على الأقل فيها عدد (وُجد " + str(len(lines)) + ")")`,
            hint: 'أفكار: عدد الطلبيات، أول وآخر تاريخ، عدد المدن، أكبر كمية، متوسط الكمية.',
            solution: py`
              import pandas as pd
              sales = pd.read_csv("sales.csv")
              print(f"يوجد {len(sales)} طلبية.")
              print(f"الطلبيات من {sales['date'].min()} إلى {sales['date'].max()}.")
              print(f"الزبائن يأتون من {sales['city'].nunique()} مدن.")
              print(f"أكبر طلبية فيها {sales['quantity'].max()} قطعة.")
              print(f"في المتوسط، في الطلبية {sales['quantity'].mean():.1f} قطعة.")`})
        ]}
      ]}
    ]
  });
})();
