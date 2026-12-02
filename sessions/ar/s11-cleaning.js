/* الحصة 12 · تنظيف البيانات — العربية */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's11',
    intro: 'البيانات الحقيقية **ليست نظيفة أبدًا**. كثيرًا ما يقول المحلّلون إنهم يقضون أغلب وقتهم في التنظيف. اليوم تحصل على ملف غير مرتب عمدًا وتجعله صالحًا للاستعمال خطوة بخطوة.',
    goals: ['**تشخيص** جدول: الأنواع، القيم الناقصة، التكرارات، طرق الكتابة', 'معالجة **القيم الناقصة** (`isna` و`dropna` و`fillna`)', 'إصلاح **الأنواع** (`to_numeric`) وتنظيف **النص** بـ `.str`', 'حذف **التكرارات** والقيم المستحيلة', 'التعامل مع **التواريخ**'],
    parts: [
      {title: 'التشخيص أولًا', steps: [
        {title: 'لماذا التنظيف مهم', blocks: [
          text('الحساب على بيانات غير نظيفة يعطي **جوابًا خاطئًا يبدو صحيحًا**. بعض الأمثلة:',
            '- نفس المدينة مكتوبة `Rosso` و`ROSSO` و` rosso`: تُظهر `value_counts` ثلاث مدن بدل واحدة؛', '- درجة مكتوبة `12,5` (بفاصلة): يصبح العمود كله نصًّا ويستحيل حساب المتوسط؛',
            '- صف منسوخ مرتين: يُحسب ذلك التلميذ مرتين؛', '- درجة 25 من 20: يرتفع المتوسط.',
            'التنظيف هو **إيجاد** هذه المشاكل، و**إصلاحها**، و**تدوين** ما غيّرناه.')
        ]},
        {title: 'الملف غير المرتب', blocks: [
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            raw.head(10)`, {title: 'students_dirty.csv'}),
          note('owl', 'انظر جيدًا إلى الصفوف الأولى. كم **مشكلة مختلفة** تلاحظ؟ دوّنها قبل المتابعة.')
        ]},
        {title: 'قائمة التشخيص', blocks: [
          text('خمسة فحوص تجد أغلب المشاكل تقريبًا:',
            '1. `shape`: كم صفًّا وكم عمودًا؟', '2. `dtypes` (أو `info()`): هل لكل عمود النوع الصحيح؟', '3. `isna().sum()`: كم قيمة ناقصة في كل عمود؟',
            '4. `duplicated().sum()`: كم صفًّا نسخة مطابقة؟', '5. `unique()` على أعمدة النص: هل الفئات مكتوبة بنفس الطريقة؟'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print(raw.shape)
            print()
            print(raw.dtypes)
            print()
            print("القيم الناقصة في كل عمود:")
            print(raw.isna().sum())
            print()
            print("الصفوف المكررة:", raw.duplicated().sum())`),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print(raw["city"].unique())
            print(raw["gender"].unique())
            print(raw["age"].unique())`)
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'لماذا العمود `age` من نوع `object` (نص) وليس عددًا؟', options: [
            {t: 'لأن الأعمار نصوص', why: 'الأعمار أعداد… إلا إذا كانت إحدى القيم ليست كذلك.'},
            {t: 'لأن إحدى القيم هي "17 ans"', ok: true, why: 'قيمة واحدة غير عددية تكفي: تحفظ pandas **العمود كله** كنص. ونفس الشيء لـ `french` مع `"12,5"`.'},
            {t: 'بسبب القيمة الناقصة', why: 'القيمة الناقصة وحدها تعطي عمودًا عشريًا (NaN عدد عشري).'}
          ]}),
          quiz({q: 'أيّ فحص يُظهر أن `Rosso` مكتوبة بعدة طرق؟', options: [
            {t: '`raw.shape`', why: 'الحجم فقط.'}, {t: '`raw["city"].unique()`', ok: true, why: 'تسرد كل طريقة كتابة مختلفة.'}, {t: '`raw.isna().sum()`', why: 'القيم الناقصة فقط.'}]}),
          quiz({q: '`raw.duplicated().sum()` تعطي 2. ماذا يعني ذلك؟', options: [
            {t: 'صفّان نسختان مطابقتان لصفوف سابقة', ok: true, why: 'كل قيمة مطابقة لصف سابق.'}, {t: 'عمودان لهما نفس الاسم', why: '`duplicated` تنظر إلى الصفوف.'}, {t: 'قيمتان ناقصتان', why: 'هذه `isna`.'}]})
        ]}
      ]},

      {title: 'القيم الناقصة', steps: [
        {title: 'NaN: ليست عددًا', blocks: [
          text('تُعلِّم pandas القيمة الناقصة بـ `NaN` («Not a Number»). الخانة الفارغة في ملف CSV تصبح `NaN` عند القراءة.',
            'أغلب العمليات الحسابية **تتجاهل** القيم الناقصة بصمت: يُحسب المتوسط على القيم الموجودة. عملي، لكنه خطير إذا كانت قيم كثيرة ناقصة.'),
          code(py`
            import pandas as pd
            import numpy as np
            s = pd.Series([10, np.nan, 20])
            print(s)
            print("المتوسط:", s.mean())
            print("الموجودة:", s.count(), "من", len(s))`)
        ]},
        {title: 'إيجاد القيم الناقصة', blocks: [
          text('`isna()` تعطي True حيث تنقص قيمة. مع `.sum()` نعدّها؛ وداخل `df[…]` نرى الصفوف المعنية.'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print(raw["math"].isna().sum(), "درجات رياضيات ناقصة")
            raw[raw["math"].isna()]`)
        ]},
        {title: 'الحذف أم الملء؟', blocks: [
          text('خياران:', '- **حذف** الصفوف: `dropna()` (كل الأعمدة) أو `dropna(subset=["math"])` (فقط حيث تنقص الرياضيات)؛', '- **ملء** الفراغات: `fillna(قيمة)`، مثلًا بالوسيط.'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print(len(raw), "صفًّا")
            print(len(raw.dropna()), "صفًّا بدون أي قيمة ناقصة")
            print(len(raw.dropna(subset=["math"])), "صفًّا فيه درجة رياضيات")`),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            filled = raw.copy()
            filled["math"] = filled["math"].fillna(filled["math"].median())
            print(filled["math"].isna().sum(), "ناقصة الآن")`, {title: 'الملء بالوسيط', note: '`.copy()` تُبقي الجدول الخام كما هو: احتفظ دائمًا بالبيانات الأصلية.'}),
          text('لا توجد قاعدة مثالية: الأمر يعتمد على **سبب** نقص القيمة. مهما كان اختيارك، **دوّنه** في تقريرك.'),
          note('bug', '`fillna(0)` خاطئة في الغالب. الدرجة الناقصة ليست صفرًا، والسعر الناقص ليس مجانيًا.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            import numpy as np
            s = pd.Series([10, np.nan, 20])
            print(s.mean())`,
            options: [{t: '15.0', ok: true, why: 'تتجاهل pandas القيمة NaN: (10 + 20) / 2.'}, {t: '10.0', why: 'هذا يعامل NaN كصفر: (10 + 0 + 20) / 3.'}, {t: 'nan', why: 'pandas تتجاهل القيم الناقصة افتراضيًا.'}]}),
          quiz({q: 'تلميذ ليست لديه درجة رياضيات لأنه كان **غائبًا**. ماذا تفعل لحساب متوسط القسم؟', options: [
            {t: 'أملأها بـ 0', why: 'هذا يوحي بأنه اجتاز الامتحان وحصل على 0.'},
            {t: 'أملأها بالمتوسط', why: 'هذا يخترع درجة ويُخفي أن التلميذ كان غائبًا.'},
            {t: 'أتركها ناقصة (أو أحذف الصف في هذا الحساب)، وأذكر ذلك', ok: true, why: 'الأمر يعتمد على سبب النقص؛ دوّن اختيارك.'}
          ]}),
          predict({code: py`
            import pandas as pd
            import numpy as np
            df = pd.DataFrame({"a": [1, np.nan, 3], "b": [4, 5, np.nan]})
            print(len(df.dropna()))`,
            options: [{t: '1', ok: true, why: 'الصف الأول وحده ليس فيه أي قيمة ناقصة.'}, {t: '2', why: 'في الصفين 2 و3 قيمة NaN في كل منهما.'}, {t: '3', why: '`dropna` تحذف الصفوف التي فيها NaN.'}]})
        ]}
      ]},

      {title: 'الأنواع والنصوص والتكرارات', steps: [
        {title: 'إصلاح أعمدة الأعداد', blocks: [
          text('عمود أعداد محفوظ كنص يجب **تحويله**. خطوتان:', '1. أصلح النص بـ `.str.replace` (فاصلة ← نقطة، حذف كلمة)؛', '2. حوّل بـ `pd.to_numeric`. مع `errors="coerce"`، ما لا يمكن أن يصبح عددًا يتحوّل إلى `NaN` بدل التوقف بخطأ.'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            df = raw.copy()

            df["french"] = pd.to_numeric(df["french"].str.replace(",", "."))
            df["age"] = pd.to_numeric(df["age"].str.replace(" ans", ""), errors="coerce")

            print(df.dtypes[["french", "age"]])
            print(df["french"].mean().round(2))`),
          note('ele', '`pd.to_numeric(col, errors="coerce")`: الطريقة الآمنة لتحويل عمود نصي إلى أعداد.')
        ]},
        {title: 'تنظيف النص بـ .str', blocks: [
          text('لعمود النص أداة `.str`: كل طريقة من طرق السلاسل النصية في الحصة 3، تُطبَّق على **العمود كله** دفعة واحدة: `.str.strip()` و`.str.lower()` و`.str.upper()` و`.str.title()` و`.str.replace()` و`.str.contains()`…'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            df = raw.copy()
            print("قبل:", df["city"].nunique(), "مدن")
            df["city"] = df["city"].str.strip().str.title()
            df["gender"] = df["gender"].str.upper()
            print("بعد:", df["city"].nunique(), "مدن")
            print(df["city"].value_counts())`)
        ]},
        {title: 'التكرارات', blocks: [
          text('`duplicated()` تُعلِّم الصفوف التي هي نسخ مطابقة لصف سابق؛ و`drop_duplicates()` تحذفها. مع `subset=["student_id"]` يمكن النظر إلى عمود واحد (المعرّف يجب أن يكون فريدًا).'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print("التكرارات:", raw.duplicated().sum())
            df = raw.drop_duplicates()
            print(len(raw), "←", len(df), "صفًّا")
            print(df["student_id"].duplicated().sum(), "معرّفات مكررة متبقية")`)
        ]},
        {title: 'القيم المستحيلة', blocks: [
          text('بعض القيم من النوع الصحيح لكنها **مستحيلة**: درجة فوق 20، عمر سالب، تاريخ في المستقبل. إنها غالبًا أخطاء إدخال. لا تحتفظ بها ولا تخمّنها: علِّمها كقيم ناقصة.'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print(raw[raw["math"] > 20][["name", "math"]])
            df = raw.copy()
            df.loc[df["math"] > 20, "math"] = float("nan")
            print("الأكبر الآن:", df["math"].max())`, {note: '`df.loc[شرط, "عمود"] = قيمة` تغيّر فقط الخانات التي يتحقق فيها الشرط.'})
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            s = pd.Series([" rosso", "ROSSO ", "Rosso"])
            print(s.str.strip().str.title().nunique())`,
            options: [{t: '3', why: 'بعد التنظيف، هل ما زالت مختلفة؟'}, {t: '1', ok: true, why: 'تصبح الثلاثة «Rosso».'}]}),
          predict({code: py`
            import pandas as pd
            s = pd.Series(["12", "13,5", "abs"])
            print(pd.to_numeric(s.str.replace(",", "."), errors="coerce").isna().sum())`,
            options: [{t: '1', ok: true, why: '«12» و«13.5» تتحولان؛ و«abs» تصبح NaN.'}, {t: '0', why: '«abs» لا يمكن أن تكون عددًا.'}, {t: 'ValueError', why: '`errors="coerce"` تمنع الخطأ.'}]}),
          quiz({q: 'ماذا تفعل بدرجة 25 / 20؟', options: [
            {t: 'أحتفظ بها', why: 'إنها مستحيلة: سترفع المتوسط.'}, {t: 'أستبدلها بـ 20', why: 'هذا تخمين.'}, {t: 'أعلّمها كناقصة (NaN) وأدوّن ذلك', ok: true, why: 'إنها خطأ إدخال؛ لا يمكننا معرفة القيمة الحقيقية.'}]})
        ]}
      ]},

      {title: 'التواريخ', steps: [
        {title: 'نص يجب أن يكون تاريخًا', blocks: [
          text('في ملف CSV، تاريخ مثل `2026-01-03` يُقرأ **كنص**. لا يمكن الحساب به (الفرق بالأيام، الشهر…). `pd.to_datetime` تحوّله إلى تاريخ حقيقي؛ و`parse_dates=[…]` تفعل ذلك أثناء القراءة.',
            'بعدها تعطي الأداة `.dt` (مثل `.str` للنص) أجزاء التاريخ: `.dt.year` و`.dt.month` و`.dt.day` و`.dt.day_name()`…'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            print(sales["date"].dtype)
            sales["date"] = pd.to_datetime(sales["date"])
            print(sales["date"].dtype)
            sales["month"] = sales["date"].dt.month
            sales["weekday"] = sales["date"].dt.day_name()
            sales.head()`, {note: '`day_name()` تعطي أسماء الأيام بالإنجليزية (Monday وTuesday…).'})
        ]},
        {title: 'الحساب بالتواريخ', blocks: [
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv", parse_dates=["date"])
            print(sales["date"].min(), "←", sales["date"].max())
            print((sales["date"].max() - sales["date"].min()).days, "يومًا")
            print(sales["date"].dt.month.value_counts().sort_index())`, {title: 'الطلبيات في كل شهر'}),
          text('الفرق بين تاريخين مدة زمنية؛ و`.days` تعطيها بالأيام. و`value_counts().sort_index()` تعدّ في كل شهر وترتّب الأشهر.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'بعد `pd.read_csv("sales.csv")` بدون `parse_dates`، يكون العمود `date`…', options: [
            {t: 'نصًّا', ok: true, why: 'ملف CSV نص: تبقى التواريخ نصوصًا حتى نحوّلها.'}, {t: 'تاريخًا', why: 'فقط مع `parse_dates` أو `pd.to_datetime`.'}, {t: 'عددًا', why: '`2026-01-03` ليس عددًا.'}]}),
          predict({code: py`
            import pandas as pd
            d = pd.to_datetime(pd.Series(["2026-03-15"]))
            print(d.dt.month[0])`,
            options: [{t: '3', ok: true, why: 'مارس هو الشهر 3.'}, {t: '15', why: 'هذا هو اليوم.'}, {t: '2026', why: 'هذه هي السنة.'}]})
        ]}
      ]},

      {title: 'تطبيق', steps: [
        {title: 'دورك الآن', blocks: [
          exercise({title: 'عدّ المشاكل', level: 1,
            task: ['لملف `students_dirty.csv`، احفظ في:', '- `n_missing`: العدد **الكلي** للقيم الناقصة في الجدول كله', '- `n_dup`: عدد الصفوف المكررة'],
            starter: 'import pandas as pd\nraw = pd.read_csv("students_dirty.csv")\n',
            check: py`
              check(n_missing == 4, "n_missing يساوي 4")
              check(n_dup == 2, "n_dup يساوي 2")`,
            hint: '`raw.isna().sum().sum()`: الجمع الأول يعدّ في كل عمود، والثاني يجمع الأعمدة.',
            solution: py`
              import pandas as pd
              raw = pd.read_csv("students_dirty.csv")
              n_missing = raw.isna().sum().sum()
              n_dup = raw.duplicated().sum()
              print(n_missing, n_dup)`}),
          exercise({title: 'تنظيف المدن', level: 2,
            task: ['نظّف العمود `city` في `df` بحيث لا تبقى إلا **5** مدن مختلفة مكتوبة بشكل صحيح (`Nouakchott` و`Rosso`…).'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students_dirty.csv")\n',
            check: py`
              check(df["city"].nunique() == 5, "5 مدن مختلفة فقط")
              check(set(df["city"]) <= {"Nouakchott", "Nouadhibou", "Rosso", "Kiffa", "Kaédi", "Atar"}, "الأسماء مكتوبة مثل 'Nouakchott'")`,
            hint: '`df["city"] = df["city"].str.strip().str.title()`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students_dirty.csv")
              df["city"] = df["city"].str.strip().str.title()
              print(df["city"].value_counts())`}),
          exercise({title: 'التنظيف الكامل', level: 3,
            task: ['اكتب التنظيف الكامل لـ `students_dirty.csv` في جدول `clean`:', '1. احذف الصفوف المكررة', '2. نظّف `city` (المسافات والحروف الكبيرة) و`gender` (حروف كبيرة)', '3. حوّل `age` و`french` إلى أعداد', '4. اجعل الدرجات المستحيلة (> 20) قيمًا ناقصة', '**لا** تحذف الصفوف التي فيها قيم ناقصة.'],
            starter: 'import pandas as pd\nraw = pd.read_csv("students_dirty.csv")\nclean = raw.copy()\n',
            check: py`
              import pandas as pd
              check(len(clean) == 24, "24 صفًّا (حُذفت التكرارات فقط)")
              check(clean["city"].nunique() == 5, "5 مدن نظيفة")
              check(set(clean["gender"]) == {"F", "M"}, "gender فيه F أو M فقط")
              check(pd.api.types.is_numeric_dtype(clean["age"]) and pd.api.types.is_numeric_dtype(clean["french"]), "age وfrench أعداد")
              check((clean[["math", "physics", "french", "english"]].max() <= 20).all(), "لا درجة فوق 20")
              check(12.5 in list(clean["french"]), "12,5 أصبحت 12.5")`,
            hint: ['- `clean = clean.drop_duplicates()`', '- `.str.strip().str.title()` و`.str.upper()`', '- `pd.to_numeric(clean["age"].str.replace(" ans", ""), errors="coerce")`', '- `clean.loc[clean["math"] > 20, "math"] = float("nan")`'],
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
          exercise({title: 'المبيعات حسب أيام الأسبوع', level: 2,
            task: ['اقرأ `sales.csv` مع التواريخ، واحفظ في `busiest_day` **اسم اليوم** الذي فيه أكبر عدد من الطلبيات (بالإنجليزية، مثل `"Monday"`).'],
            starter: 'import pandas as pd\n',
            check: py`
              import pandas as pd
              s = pd.read_csv("sales.csv", parse_dates=["date"])
              check(busiest_day == s["date"].dt.day_name().value_counts().idxmax(), "busiest_day صحيح")`,
            hint: '`parse_dates=["date"]`، ثم `.dt.day_name().value_counts().idxmax()`',
            solution: py`
              import pandas as pd
              sales = pd.read_csv("sales.csv", parse_dates=["date"])
              busiest_day = sales["date"].dt.day_name().value_counts().idxmax()
              print(busiest_day)`})
        ]}
      ]},

      {title: 'الخلاصة', steps: [
        {title: 'ما يجب تذكّره', blocks: [
          note('ele', '- **التشخيص**: `shape` و`dtypes` و`isna().sum()` و`duplicated().sum()` و`unique()`.', '- القيم الناقصة: `dropna` و`fillna`… و**دوّن** اختيارك. لا تستعمل `fillna(0)` دون تفكير أبدًا.',
            '- الأنواع: `pd.to_numeric(..., errors="coerce")`، و`pd.to_datetime` / `parse_dates` ثم `.dt`.', '- النص: `.str.strip() .str.title() .str.replace()`.', '- `drop_duplicates()`؛ القيم المستحيلة ← NaN. احتفظ بالبيانات الخام كما هي (`.copy()`).')
        ]},
        {title: 'واجب منزلي', blocks: [
          exercise({homework: true, title: 'تقرير تنظيف', level: 2,
            task: ['اطبع **تقرير تنظيف** قصيرًا لـ `students_dirty.csv`: سطر لكل مشكلة مع عددها، مثل `الصفوف المكررة: 2`. 4 أسطر على الأقل.'],
            starter: 'import pandas as pd\nraw = pd.read_csv("students_dirty.csv")\n',
            check: py`
              lines = [l for l in OUTPUT.split("\n") if ":" in l and any(c.isdigit() for c in l)]
              check(len(lines) >= 4, "4 أسطر على الأقل من نوع 'مشكلة: عدد'")
              check("2" in OUTPUT, "عدد التكرارات (2) مذكور")`,
            hint: 'عُدّ: التكرارات، القيم الناقصة، طرق كتابة المدن، الأعمار غير العددية، الدرجات فوق 20.',
            solution: py`
              import pandas as pd
              raw = pd.read_csv("students_dirty.csv")
              print("الصفوف المكررة:", raw.duplicated().sum())
              print("القيم الناقصة:", raw.isna().sum().sum())
              print("طرق كتابة المدن:", raw["city"].nunique(), "مقابل", raw["city"].str.strip().str.title().nunique(), "مدن حقيقية")
              bad_age = pd.to_numeric(raw["age"], errors="coerce").isna() & raw["age"].notna()
              print("أعمار مكتوبة كنص:", bad_age.sum())
              print("درجات فوق 20:", (raw[["math", "physics", "english"]] > 20).sum().sum())`})
        ]}
      ]}
    ]
  });
})();
