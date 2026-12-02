/* الحصة 16 · المنهجية الكاملة — العربية */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's15',
    intro: 'كل شيء معًا. أولًا **المنهجية**، ثم **تحليل موجَّه كامل** من البداية إلى النهاية. بعد ذلك تبدأ **مشروعك** النهائي.',
    goals: ['اتباع الخطوات الست للتحليل: **سؤال ← تحميل ← تنظيف ← استكشاف ← رسم ← استنتاج**', 'كتابة أسئلة تستطيع البيانات الإجابة عنها', 'بدء مشروعك النهائي'],
    parts: [
      {title: 'الخطوات الست', steps: [
        {title: 'منهجية لا وصفة', blocks: [
          text('كل تحليل بيانات، صغيرًا كان أو كبيرًا، يتبع نفس الطريق:',
            '| الخطوة | ماذا تفعل | الأدوات |', '|---|---|---|',
            '| 1. السؤال | اكتب بدقة ما تريد معرفته | جملة |',
            '| 2. التحميل | اقرأ البيانات وانظر إليها | `read_csv` و`head` و`info` |',
            '| 3. التنظيف | أصلح الأنواع والقيم الناقصة والتكرارات والنصوص | الحصة 12 |',
            '| 4. الاستكشاف | صفِّ، جمِّع، احسب | الحصتان 11 و13 |',
            '| 5. الرسم | أظهر الجواب | الحصتان 14 و15 |',
            '| 6. الاستنتاج | أجب في جملة بالأرقام واذكر الحدود | جملة |'),
          text('إنها حلقة أكثر منها خطًا مستقيمًا: أثناء الاستكشاف، كثيرًا ما تكتشف مشكلة تنظيف جديدة أو سؤالًا أفضل. هذا طبيعي.')
        ]},
        {title: 'أسئلة جيدة', blocks: [
          text('كل شيء يبدأ بالسؤال. سؤال التحليل الجيد هو سؤال:',
            '- **دقيق**: تعرف متى أجبت عنه؛', '- **ممكن** بالأعمدة المتوفرة لديك؛', '- **مفيد** لشخص ما (أستاذ، تاجر، قارئ).',
            '| مبهم جدًا | أفضل |', '|---|---|',
            '| «ماذا عن المتجر؟» | «أيّ فئة منتجات تجلب أكبر رقم معاملات، وهل الأمر نفسه في كل مدينة؟» |',
            '| «هل التلاميذ جيدون؟» | «ما نسبة التلاميذ الذين لديهم 10 على الأقل في الرياضيات، في كل مدينة؟» |',
            '| «لماذا يشتري الناس الشاي؟» | (البيانات لا تقول **لماذا**: لا معلومات عن الدوافع.) |'),
          note('ele', 'البيانات تجيب عن **ماذا** و**كم** و**أين** و**متى**. ونادرًا ما تجيب عن **لماذا**.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'أيّ سؤال تحليل **جيد**؟', options: [
            {t: '«ماذا عن المتجر؟»', why: 'مبهم جدًا: لا يمكن معرفة متى أجبت عنه.'},
            {t: '«أيّ فئة منتجات تجلب أكبر رقم معاملات، وهل الأمر نفسه في كل مدينة؟»', ok: true, why: 'دقيق، وممكن بأعمدتنا، والجواب يمكن أن يكون رقمًا ورسمًا.'},
            {t: '«لماذا يشتري الناس الشاي؟»', why: 'البيانات لا تستطيع أن تقول لماذا.'}
          ]}),
          quiz({q: 'أثناء الاستكشاف وجدت مدينة مكتوبة بطريقتين. ماذا تفعل؟', options: [
            {t: 'أتجاهل ذلك', why: 'ستكون أعدادك حسب المدينة خاطئة.'}, {t: 'أعود إلى خطوة التنظيف، أصلح، وأدوّن ذلك', ok: true, why: 'المنهجية حلقة: نعود إلى الوراء عندما نكتشف مشكلة.'}, {t: 'أحذف تلك المدينة', why: 'ستفقد بيانات حقيقية.'}]})
        ]}
      ]},

      {title: 'تحليل موجَّه: المتجر', steps: [
        {title: '1 · السؤال', blocks: [
          note('pip', '**السؤال:** «يريد صاحب المتجر تجهيز مخزون يوليو. أيّ **الفئات** تُباع أكثر، وكيف **تطوّرت** المبيعات من يناير إلى يونيو، وهل **نواكشوط** مختلفة عن المدن الأخرى؟»'),
          teacher('قم بهذا الجزء مباشرة، حوالي 30 دقيقة. اطلب من القسم توقّع كل جواب قبل تشغيل الخلية.')
        ]},
        {title: '2 · التحميل والنظر', blocks: [
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv", parse_dates=["date"])
            products = pd.read_csv("products.csv")
            print(sales.shape, products.shape)
            print(sales.dtypes)
            sales.head()`)
        ]},
        {title: '3 · التنظيف والتحضير', blocks: [
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv", parse_dates=["date"])
            products = pd.read_csv("products.csv")

            print("القيم الناقصة في sales:", sales.isna().sum().sum())
            print("الطلبيات المكررة:", sales["order_id"].duplicated().sum())

            full = sales.merge(products, on="product_id", how="left")
            print("طلبيات بدون معلومات منتج:", full["product"].isna().sum())
            print(full[full["product"].isna()])

            full = full.dropna(subset=["product"])           # طلبية واحدة من 110: نحذفها ونذكر ذلك
            full["revenue"] = full["quantity"] * full["unit_price"]
            full["month"] = full["date"].dt.month
            full["area"] = full["city"].where(full["city"] == "Nouakchott", "Other cities")
            print(full.shape)`, {note: '`.where(شرط, بديل)` تحتفظ بالقيمة حيث يتحقق الشرط وتضع `بديل` في غير ذلك.'}),
          note('ele', 'دوّن كل قرار: «حُذفت طلبية واحدة لمنتج غير معروف (P13)».')
        ]},
        {title: '4 · الاستكشاف', blocks: [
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
            pd.pivot_table(full, values="revenue", index="category", columns="area", aggfunc="sum").round(0)`, {note: '`.assign(...)` تُنشئ أعمدة داخل سلسلة؛ و`merge` بدون `how` هو دمج «inner».'}),
          note('owl', 'هل حصة Food نفسها في نواكشوط وفي غيرها؟ احسبها من الجدول قبل النظر إلى الرسم.')
        ]},
        {title: '5 · الرسم', blocks: [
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
        {title: '6 · الاستنتاج', blocks: [
          note('ele', '**الجواب:** المواد الغذائية تمثّل **ثلاثة أرباع** رقم المعاملات (75 %) في النصف الأول من 2026، فهي الأولوية في مخزون يوليو. وهذا صحيح في نواكشوط (74 %) كما في المدن الأخرى (78 %)، ونواكشوط تقدّم حوالي نصف الطلبيات. رقم المعاملات الشهري يتقلّب كثيرًا (من حوالي 5 600 أوقية في مايو إلى 25 000 في أبريل) دون اتجاه واضح.',
            '**الحدود:** 6 أشهر فقط، حوالي 110 طلبيات (عيّنة صغيرة)، بيانات خيالية؛ وحُذفت طلبية واحدة (منتج غير معروف).'),
          text('الاستنتاج الجيد: جملة لكل سؤال **بالأرقام**، ثم **الحدود**: ما قد يجعل الاستنتاج خاطئًا أو أقل يقينًا.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'لماذا نكتب **الحدود**؟', options: [
            {t: 'لنبدو متواضعين', why: 'المسألة مسألة صدق وفائدة.'},
            {t: 'ليعرف القارئ إلى أيّ حد يمكن الوثوق بالاستنتاج', ok: true, why: 'مع 110 طلبيات خلال 6 أشهر، قد يكون «الاتجاه» مجرد صدفة. ذكر ذلك جزء من التحليل الجيد.'},
            {t: 'لأن الأساتذة يحبون ذلك', why: 'القرّاء يحتاجونه، وليس الأساتذة فقط.'}
          ]}),
          quiz({q: 'كانت لإحدى الطلبيات منتج غير معروف. ماذا فعلنا؟', options: [
            {t: 'اخترعنا لها سعرًا', why: 'لا تخترع البيانات أبدًا.'}, {t: 'حذفناها ودوّنّا ذلك', ok: true, why: 'طلبية واحدة من 110: قرار صغير موثّق.'}, {t: 'احتفظنا بها برقم معاملات 0', why: 'هذا يُخفي المشكلة في المجاميع.'}]})
        ]}
      ]},

      {title: 'مشروعك النهائي', steps: [
        {title: 'دفتر الشروط', blocks: [
          text('وحدك أو في ثنائي، حلّل **مجموعة بيانات واحدة** وقدّمها في الحصة القادمة (5 دقائق).',
            '### ما تسلّمه', '1. **3 أسئلة** عن البيانات', '2. **التنظيف** الذي قمت به (ولماذا)', '3. **الأجوبة** بـ `groupby` / التصفية', '4. **3 إلى 4 رسوم** تتبع قواعد الحصة 15', '5. **استنتاج**: جملة لكل سؤال بالأرقام، مع الحدود'),
          text('### مجموعات البيانات الممكنة', '- `bac.csv` (حقيقية) + بحثك الخاص عن الباكالوريا', '- `students.csv` أو `students_dirty.csv` (ابدأ من الملف غير المرتب: عمل أكثر ونقاط أكثر)', '- `sales.csv` + `products.csv`', '- أي ملف CSV تجده (بوابات البيانات المفتوحة، مدرستك، نادٍ، متجر…)، **بعد موافقة الأستاذ**'),
          teacher('سلّم التقييم المقترح (المشروع النهائي = 40 % من نقطة المقرر):', '| المعيار | النقاط |', '|---|---|', '| أسئلة واضحة وممكنة | 3 |', '| تنظيف منجز ومشروح | 4 |', '| تحليل صحيح (تصفية، groupby، merge) | 5 |', '| الرسوم: النوع الصحيح، العنوان = الرسالة، محاور مسمّاة وصادقة | 5 |', '| استنتاج بالأرقام والحدود | 3 |', '| **المجموع** | **20** |')
        ]},
        {title: 'ابدأ هنا', blocks: [
          exercise({title: 'هيكل المشروع', level: 3,
            task: ['املأ هذا الهيكل بـ**مشروعك**. المصحّح يتحقق من البنية فقط: 3 أسئلة مطبوعة على الأقل، خطوة تنظيف، `groupby`، ورسم واحد على الأقل بعنوان.', 'شيفرتك محفوظة في هذا المتصفح: عُد وأكمل في البيت.'],
            starter: py`
              import pandas as pd
              import matplotlib.pyplot as plt

              # 1. الأسئلة
              print("Q1: ...")
              print("Q2: ...")
              print("Q3: ...")

              # 2. التحميل
              df = pd.read_csv("students_dirty.csv")

              # 3. التنظيف (واطبع ما غيّرته)

              # 4. الاستكشاف (groupby، التصفية)

              # 5. الرسم (العنوان = الرسالة)

              # 6. الاستنتاج
              print("A1: ...")
              `,
            check: py`
              import matplotlib.pyplot as plt
              qs = [l for l in OUTPUT.split("\n") if l.strip().startswith("Q") and "..." not in l]
              check(len(qs) >= 3, "طُبعت 3 أسئلة حقيقية (أسطر تبدأ بـ Q وبدون '...')")
              check(any(w in CODE for w in ["dropna", "fillna", "drop_duplicates", "to_numeric", ".str.", "to_datetime"]), "توجد خطوة تنظيف")
              check("groupby" in CODE or "pivot_table" in CODE, "يوجد groupby أو pivot_table")
              axes = plt.gcf().get_axes()
              check(len(axes) >= 1 and any((a.get_title() + a.get_title("left")) for a in axes), "يوجد رسم واحد على الأقل بعنوان")`,
            hint: 'استعمل التحليل الموجَّه أعلاه نموذجًا، خطوة بخطوة.',
            solution: py`
              import pandas as pd
              import matplotlib.pyplot as plt

              print("Q1: أيّ مدينة لها أفضل معدل؟")
              print("Q2: هل يحصل من يراجعون أكثر على درجات أفضل؟")
              print("Q3: هل يوجد فرق بين البنات والأولاد في الفرنسية؟")

              df = pd.read_csv("students_dirty.csv")
              n0 = len(df)
              df = df.drop_duplicates()
              df["city"] = df["city"].str.strip().str.title()
              df["gender"] = df["gender"].str.upper()
              df["french"] = pd.to_numeric(df["french"].str.replace(",", "."), errors="coerce")
              df.loc[df["math"] > 20, "math"] = float("nan")
              print(f"التنظيف: حُذف {n0 - len(df)} تكرار، وُحّدت المدن والجنس، وحُذفت درجة مستحيلة واحدة")

              df["average"] = df[["math", "physics", "french", "english"]].mean(axis=1)
              by_city = df.groupby("city")["average"].agg(["count", "mean"]).round(1)
              print(by_city)
              r = df["study_hours"].corr(df["average"])
              by_gender = df.groupby("gender")["french"].mean().round(1)

              plt.scatter(df["study_hours"], df["average"], color="#3776ab")
              plt.title("More study hours, better averages", loc="left")
              plt.xlabel("Study hours per week")
              plt.ylabel("Average / 20")

              print(f"A1: {by_city['mean'].idxmax()} لها أفضل معدل، لكن بعض المدن فيها تلاميذ قليلون جدًا.")
              print(f"A2: نعم، معامل الارتباط {r:.2f}.")
              print(f"A3: البنات {by_gender['F']} مقابل الأولاد {by_gender['M']} في الفرنسية.")`})
        ]}
      ]}
    ]
  });
})();
