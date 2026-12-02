/* الحصة 8 · الملفات، الوحدات، مشروع مصغّر — العربية
   المشروع المصغّر: تحليل bac.csv ببايثون فقط (نعيده بـ pandas في الحصة 10). */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, html, py} = B;

  Course.session({
    id: 's07',
    intro: 'البيانات الحقيقية تعيش في **ملفات**. اليوم تفتح ملفًا وتقرؤه وتجيب عن أسئلة حقيقية حول الباكالوريا الموريتانية، بما تعرفه من بايثون فقط.',
    goals: ['استعمال وحدة بـ `import`', 'قراءة ملف نصي وملف CSV (`csv.DictReader`)', 'تحويل القيم النصية إلى أعداد', 'حماية الشيفرة بـ `try / except`', 'إنهاء تحليل بيانات صغير ببايثون فقط'],
    parts: [
      {title: 'الوحدات', steps: [
        {title: 'import: استعارة الأدوات', blocks: [
          text('يأتي بايثون مع مئات الأدوات الجاهزة، مجمّعة في **وحدات** (modules): `math` للرياضيات، و`statistics` للإحصاء، و`random` للصدفة، و`csv` لملفات CSV… لا تُحمَّل تلقائيًا. `import` تجعل الوحدة متاحة، ثم نستعمل أدواتها بـ**نقطة**: `module.tool`.'),
          code(py`
            import math
            print(math.sqrt(81))          # الجذر التربيعي
            print(math.pi)
            print(math.ceil(4.1), math.floor(4.9))   # التقريب للأعلى وللأسفل`),
          code(py`
            import statistics
            grades = [12, 8, 15, 10, 17, 9]
            print(statistics.mean(grades))
            print(statistics.median(grades))`, {note: '`statistics.median` تعطي 11، مثل دالتك `median()` من الحصة الماضية. أنت الآن تعرف ما يحدث داخلها.'})
        ]},
        {title: 'طرق أخرى للاستيراد', blocks: [
          text('ثلاثة أشكال ستصادفها:', '- `import math` ← تكتب `math.sqrt(16)`', '- `from math import sqrt` ← تكتب `sqrt(16)` مباشرة', '- `import statistics as st` ← **اسم مختصر**: `st.mean(…)`'),
          code(py`
            from statistics import mean, median
            print(mean([1, 2, 3]), median([1, 2, 3, 10]))

            import random
            random.seed(1)                 # نفس الأعداد «العشوائية» في كل مرة
            print(random.randint(1, 6))    # حجر نرد
            print(random.choice(["روصو", "أطار", "كيفة"]))`),
          note('ele', 'في تحليل البيانات ستكتب هذه الأسطر في بداية كل دفتر تقريبًا: `import pandas as pd` و`import numpy as np` و`import matplotlib.pyplot as plt`.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'بعد `import math`، كيف تستدعي الجذر التربيعي؟', options: [
            {t: '`sqrt(16)`', why: 'مع `import math` اكتب اسم الوحدة أولًا.'},
            {t: '`math.sqrt(16)`', ok: true, why: 'الوحدة، ثم نقطة، ثم الدالة.'},
            {t: '`math(sqrt(16))`', why: '`math` ليست دالة.'}
          ]}),
          quiz({q: 'ماذا تفعل `import pandas as pd`؟', options: [
            {t: 'تثبّت pandas', why: '`import` تحمّل فقط وحدة مثبّتة من قبل.'}, {t: 'تحمّل pandas تحت الاسم المختصر `pd`', ok: true, why: 'ثم نكتب `pd.read_csv(…)` بدلًا من `pandas.read_csv(…)`.'}, {t: 'تنشئ متغيرًا pd = "pandas"', why: 'إنها تعطي الوصول إلى الوحدة كلها.'}]}),
          predict({code: py`
            import math
            print(math.floor(7.9) + math.ceil(0.1))`,
            options: [{t: '8', ok: true, why: 'floor(7.9) = 7 وceil(0.1) = 1.'}, {t: '9', why: '`floor` تقرّب للأسفل: 7.'}, {t: '8.0', why: 'floor وceil تعطيان أعدادًا صحيحة.'}]})
        ]}
      ]},

      {title: 'قراءة ملف', steps: [
        {title: 'ما هو ملف CSV؟', blocks: [
          text('**CSV** تعني Comma-Separated Values (قيم مفصولة بفواصل). إنه ملف **نصي** بسيط حيث:', '- كل **سطر** هو **صف** من الجدول؛', '- **الفواصل** تفصل بين **الأعمدة**؛', '- **السطر الأول** يحتوي عادة أسماء الأعمدة (**الترويسة**).',
            'يمكن فتح ملف CSV في برنامج جداول أو في محرّر نصوص. هذه الأسطر الأولى من `bac.csv`، النتائج الحقيقية للباكالوريا الموريتانية:'),
          html('<pre class="csv-preview" dir="ltr">year,candidates,admitted,rate\n2015,41986,3134,7.5\n2016,45026,2667,5.9\n2017,49993,3975,8.0</pre>'),
          note('pip', 'هذا الملف جاهز داخل بايثون المتصفح. على حاسوبك، ضع ملف CSV في نفس مجلد دفترك. صفحة **البيانات** تسمح بتنزيله.')
        ]},
        {title: 'فتح ملف وقراءته', blocks: [
          text('`open("الاسم")` تفتح ملفًا. أفضل طريقة هي داخل كتلة `with`: يُ**غلق الملف تلقائيًا** في نهاية الكتلة، حتى عند حدوث خطأ. `f.read()` تعطي كل المحتوى في **سلسلة نصية واحدة**.'),
          code(py`
            with open("bac.csv") as f:
                content = f.read()
            print(content)
            print(type(content), len(content), "رمزًا")`),
          text('يمكن أيضًا قراءة الملف **سطرًا سطرًا** بحلقة `for`: كل دورة تعطي سطرًا (سلسلة نصية في آخرها `\\n`). `.strip()` تحذفه، و`.split(",")` تقطع السطر عند كل فاصلة.'),
          code(py`
            with open("bac.csv") as f:
                for line in f:
                    parts = line.strip().split(",")
                    print(parts)`)
        ]},
        {title: 'csv.DictReader: الصفوف كقواميس', blocks: [
          text('التقطيع اليدوي يعمل لكنه ينكسر بسهولة (فاصلة داخل اسم…). وحدة `csv` تفعل ذلك بشكل صحيح. `csv.DictReader` تقرأ الترويسة وتحوّل **كل صف إلى قاموس** مفاتيحه أسماء الأعمدة. تذكّر: قائمة من القواميس جدول!'),
          code(py`
            import csv
            with open("bac.csv") as f:
                rows = list(csv.DictReader(f))

            print(len(rows), "صفًّا")
            print(rows[0])
            print(rows[0]["admitted"], type(rows[0]["admitted"]))`),
          note('bug', 'كل ما يُقرأ من ملف نصي هو **نص**: `"3134"` وليس `3134`. قبل الحساب **حوّل**.'),
          code(py`
            import csv
            with open("bac.csv") as f:
                rows = list(csv.DictReader(f))

            for r in rows:
                r["year"] = int(r["year"])
                r["candidates"] = int(r["candidates"])
                r["admitted"] = int(r["admitted"])
                r["rate"] = float(r["rate"])
            print(rows[-1])`, {title: 'حوّل مرة واحدة في البداية', note: 'عادة جيدة: حوّل كل الأعمدة بعد القراءة مباشرة، ثم اعمل بأعداد حقيقية.'})
        ]},
        {title: 'كتابة ملف', blocks: [
          text('`open("الاسم", "w")` تفتح ملفًا لـ**الكتابة** (يُنشأ، أو **يُستبدل** إن كان موجودًا). `f.write(نص)` تكتب نصًّا؛ أضف `\\n` بنفسك للانتقال إلى السطر التالي. `"a"` (append) تضيف في النهاية بدلًا من الاستبدال.'),
          code(py`
            with open("report.txt", "w") as f:
                f.write("تقرير الباكالوريا\n")
                f.write("أفضل نسبة: 22.1 % في 2024\n")

            with open("report.txt") as f:
                print(f.read())`)
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({q: 'كل قيمة تُقرأ من ملف هي…', code: py`
            with open("bac.csv") as f:
                lines = f.readlines()
            year = lines[1].split(",")[0]
            print(type(year))`,
            options: [{t: "<class 'int'>", why: 'الملف نص. بايثون لا يخمّن.'}, {t: "<class 'str'>", ok: true, why: 'كل شيء في ملف نصي هو نص. حوّل بـ `int(year)`.'}], mono: true}),
          predict({code: py`print("2024,47217,10422".split(","))`,
            options: [{t: "['2024', '47217', '10422']", ok: true, why: '`split(",")` تقطع عند كل فاصلة وتعطي قائمة نصوص.'}, {t: '[2024, 47217, 10422]', why: 'القطع ما زالت نصوصًا.'}, {t: "['2024,47217,10422']", why: 'النص يُقطع عند كل فاصلة.'}]}),
          quiz({q: 'ماذا تفعل `open("data.txt", "w")` إذا كان `data.txt` موجودًا؟', options: [
            {t: 'تضيف في النهاية', why: 'هذه `"a"`.'}, {t: 'تستبدل المحتوى', ok: true, why: '`"w"` تبدأ من ملف فارغ. انتبه!'}, {t: 'تُظهر خطأ', why: 'لا خطأ: المحتوى القديم يضيع.'}]}),
          quiz({q: 'مع `csv.DictReader`، كل صف هو…', options: [
            {t: 'قاموس مفاتيحه أسماء الأعمدة', ok: true, why: 'لهذا نكتب `row["rate"]` بدلًا من `row[3]`.'}, {t: 'قائمة أعداد', why: 'القيم نصوص، والصف قاموس.'}, {t: 'سلسلة نصية طويلة', why: 'هذا ما تعطيه `f.read()`.'}]})
        ]}
      ]},

      {title: 'عندما تسوء الأمور: try / except', steps: [
        {title: 'التقاط خطأ', blocks: [
          text('البيانات الحقيقية غير مرتبة: خانة فارغة، `"n/a"`، خطأ كتابة. عادةً، قيمة سيئة واحدة توقف البرنامج كله بخطأ. `try / except` تسمح بـ**التقاط** الخطأ وتقرير ما نفعل:',
            '- الشيفرة داخل `try:` تُجرَّب؛', '- إذا حدث خطأ من النوع المذكور، يقفز بايثون إلى `except …:` بدلًا من التوقف.'),
          code(py`
            values = ["12", "15.5", "n/a", "", "9"]
            numbers = []
            for v in values:
                try:
                    numbers.append(float(v))
                except ValueError:
                    print("تم تجاهل:", repr(v))
            print(numbers)`, {note: '`repr(v)` تعرض القيمة مع علامات التنصيص لترى السلسلة الفارغة `\'\'`.'}),
          note('bug', 'لا تكتب `except:` وحدها لأنها تُخفي **كل** الأخطاء: ستُخفي أيضًا أخطاء الكتابة الخاصة بك. سمِّ الخطأ المتوقع: `except ValueError:`.')
        ]},
        {title: 'السؤال حتى يكون الجواب صحيحًا', blocks: [
          text('`while شرط:` تكرّر كتلة **ما دام** الشرط صحيحًا. `while True:` تكرّر إلى ما لا نهاية… حتى تخرج `break` من الحلقة. مع `try` نحصل على سؤال متين:'),
          code(py`
            while True:
                answer = input("درجة بين 0 و20: ")
                try:
                    grade = float(answer)
                    if 0 <= grade <= 20:
                        break              # الخروج من الحلقة
                    print("خارج المجال، أعد المحاولة.")
                except ValueError:
                    print("هذا ليس عددًا، أعد المحاولة.")
            print("حسنًا:", grade)`, {inputs: ['مرحبا', '25', '14.5'], title: 'حلقة while', note: 'هذه الخلية تجيب `مرحبا` ثم `25` ثم `14.5`.'})
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            try:
                x = int("abc")
                print("converted")
            except ValueError:
                print("not a number")`,
            options: [{t: 'not a number', ok: true, why: '`int("abc")` تفشل: يقفز بايثون إلى `except`، و`print("converted")` لا تُنفَّذ أبدًا.'}, {t: 'converted', why: 'التحويل يفشل أولًا.'}, {t: 'ValueError', why: 'الخطأ يُلتقط بـ `except`.'}]}),
          quiz({q: 'لماذا `except ValueError:` أفضل من `except:` وحدها؟', options: [
            {t: 'لأنها أسرع', why: 'السرعة ليست المقصودة.'}, {t: 'لأنها تلتقط الخطأ المتوقع فقط وتُظهر أخطاءك الأخرى', ok: true, why: '`except` وحدها تُخفي أيضًا `NameError` سببها خطأ كتابة.'}, {t: 'لأن except وحدها ممنوعة', why: 'مسموح بها لكنها خطيرة.'}]}),
          predict({code: py`
            n = 0
            while n < 3:
                n += 1
            print(n)`,
            options: [{t: '3', ok: true, why: 'تتوقف الحلقة عندما يصبح `n < 3` خاطئًا، أي عندما n = 3.'}, {t: '2', why: 'تزداد n مرة أخيرة عندما تساوي 2.'}, {t: '0', why: 'الحلقة تدور قبل print.'}]})
        ]}
      ]},

      {title: 'مشروع مصغّر: الباكالوريا 2015–2025', steps: [
        {title: 'الأسئلة', blocks: [
          text('أنت محلّل بيانات في جريدة. باستعمال `csv` والحلقات والقواميس ودوالك **فقط**، أجب:',
            '1. كم سنة في الملف؟', '2. ما **متوسط** نسبة النجاح؟', '3. أيّ سنة كانت فيها **أفضل** نسبة؟ وأسوأ نسبة؟', '4. كم مترشحًا في المجموع خلال السنوات الإحدى عشرة؟', '5. اكتب تقريرًا قصيرًا في `report.txt`.'),
          note('owl', 'قبل الحساب: انظر إلى الملف. أيّ سنة **تظن** أنها الأفضل؟ اكتب تخمينك ثم تحقّق.'),
          teacher('يعمل التلاميذ في ثنائيات حوالي 40 دقيقة. هذا المشروع المصغّر مُقيَّم (20 %). في الحصة 10 يعيدونه بـ pandas في حوالي 5 أسطر: المقارنة هي الهدف.')
        ]},
        {title: 'الخطوة 1 · التحميل والتحويل', blocks: [
          exercise({title: 'تحميل الجدول', level: 1,
            task: ['اقرأ `bac.csv` في قائمة قواميس `rows`، وحوّل `year` و`candidates` و`admitted` إلى `int` و`rate` إلى `float`.'],
            starter: 'import csv\n\n',
            check: py`
              check(len(rows) == 11, "rows فيها 11 صفًّا")
              check(all(isinstance(r["year"], int) and isinstance(r["admitted"], int) for r in rows), "year وadmitted من نوع int")
              check(all(isinstance(r["rate"], float) for r in rows), "rate من نوع float")`,
            hint: 'انسخ نمط خطوة «csv.DictReader».',
            solution: py`
              import csv
              with open("bac.csv") as f:
                  rows = list(csv.DictReader(f))
              for r in rows:
                  r["year"] = int(r["year"])
                  r["candidates"] = int(r["candidates"])
                  r["admitted"] = int(r["admitted"])
                  r["rate"] = float(r["rate"])
              print(rows[0])`})
        ]},
        {title: 'الخطوة 2 · الإجابة عن الأسئلة', blocks: [
          exercise({title: 'التحليل', level: 3,
            task: ['أنشئ هذه المتغيرات:', '- `n_years`: عدد السنوات', '- `avg_rate`: متوسط العمود `rate`', '- `best_year` و`worst_year`', '- `total_candidates`', 'اطبع جملة قصيرة لكل منها.'],
            starter: py`
              import csv
              with open("bac.csv") as f:
                  rows = list(csv.DictReader(f))
              for r in rows:
                  r["year"] = int(r["year"])
                  r["candidates"] = int(r["candidates"])
                  r["admitted"] = int(r["admitted"])
                  r["rate"] = float(r["rate"])

              # تحليلك هنا
              `,
            check: py`
              check(n_years == 11, "n_years يساوي 11")
              check(abs(avg_rate - 12.0) < 0.001, "avg_rate يساوي 12.0")
              check(best_year == 2024, "best_year يساوي 2024")
              check(worst_year == 2016, "worst_year يساوي 2016")
              check(total_candidates == 520586, "total_candidates يساوي 520 586")`,
            hint: ['- `n_years = len(rows)`', '- حلقة واحدة بمُراكِمين لمجموع النسب ومجموع المترشحين', '- نمط «الأفضل حتى الآن» لأفضل وأسوأ سنة، بمقارنة `r["rate"]`'],
            solution: py`
              import csv
              with open("bac.csv") as f:
                  rows = list(csv.DictReader(f))
              for r in rows:
                  r["year"] = int(r["year"])
                  r["candidates"] = int(r["candidates"])
                  r["admitted"] = int(r["admitted"])
                  r["rate"] = float(r["rate"])

              n_years = len(rows)
              total_rate = 0
              total_candidates = 0
              best = rows[0]
              worst = rows[0]
              for r in rows:
                  total_rate += r["rate"]
                  total_candidates += r["candidates"]
                  if r["rate"] > best["rate"]:
                      best = r
                  if r["rate"] < worst["rate"]:
                      worst = r
              avg_rate = total_rate / n_years
              best_year = best["year"]
              worst_year = worst["year"]

              print(f"{n_years} سنة من البيانات")
              print(f"متوسط النسبة: {avg_rate:.1f} %")
              print(f"أفضل سنة: {best_year} ({best['rate']} %)")
              print(f"أسوأ سنة: {worst_year} ({worst['rate']} %)")
              print(f"مجموع المترشحين: {total_candidates}")`,
            explain: ['لاحظ: متوسط النسب السنوية (12.0 %) ليس بالضبط مجموع الناجحين / مجموع المترشحين (63 222 / 520 586 = 12.1 %). السنوات التي فيها مترشحون أكثر يجب أن يكون وزنها أكبر. الفرق هنا صغير لكنه قد يكون كبيرًا. سؤال جيد للقسم: أيّهما هو متوسط النسبة «الحقيقي»؟']})
        ]},
        {title: 'الخطوة 3 · كتابة التقرير', blocks: [
          exercise({title: 'report.txt', level: 2,
            task: ['اكتب ملف `report.txt` من 3 أسطر على الأقل يلخّص نتائجك (أفضل سنة، أسوأ سنة، متوسط النسبة). ثم أعد قراءته واطبعه.'],
            starter: '',
            check: py`
              txt = open("report.txt").read()
              check(len([l for l in txt.split("\n") if l.strip()]) >= 3, "report.txt فيه 3 أسطر على الأقل")
              check("2024" in txt and "2016" in txt, "أفضل سنة (2024) وأسوأ سنة (2016) موجودتان في التقرير")`,
            hint: '`with open("report.txt", "w") as f:` ثم `f.write("...\\n")` ثلاث مرات.',
            solution: py`
              with open("report.txt", "w") as f:
                  f.write("تقرير الباكالوريا 2015-2025\n")
                  f.write("أفضل سنة: 2024 (22.1 %)\n")
                  f.write("أسوأ سنة: 2016 (5.9 %)\n")
                  f.write("متوسط النسبة: 12.0 %\n")
              print(open("report.txt").read())`})
        ]}
      ]},

      {title: 'الخلاصة', steps: [
        {title: 'ما يجب تذكّره', blocks: [
          note('ele', '- `import module` ثم `module.tool()`. `from module import tool`. `as` تعطي اسمًا مختصرًا.', '- `with open("ملف") as f:` تقرأ ملفًا؛ `"w"` تكتب (تستبدل)، و`"a"` تضيف.',
            '- `csv.DictReader` ← قائمة قواميس. **كل شيء نص**: حوّل أولًا.', '- `try / except ValueError:` تنجو من القيم السيئة. `while` تكرّر ما دام الشرط صحيحًا.'),
          note('pip', 'قمت للتوّ بتحليل كامل بالحلقات: أسطر كثيرة لأسئلة بسيطة. في الحصة القادمة تفعل **NumPy** ثم **pandas** نفس الشيء في أسطر قليلة. لكنك الآن تعرف ما تفعله من الداخل.')
        ]},
        {title: 'واجب منزلي', blocks: [
          exercise({homework: true, title: 'ملف التلاميذ: من يراجع أكثر؟', level: 3,
            task: ['اقرأ `students.csv` (40 تلميذًا خياليًا). احسب:', '- `avg_math`: متوسط درجة الرياضيات', '- `top_student`: **اسم** التلميذ صاحب أكبر `study_hours` (الأول عند التساوي)', '- `city_counts`: قاموس فيه عدد التلاميذ في كل مدينة'],
            starter: 'import csv\n\n',
            check: py`
              import csv
              with open("students.csv") as f:
                  rs = list(csv.DictReader(f))
              m = sum(float(r["math"]) for r in rs) / len(rs)
              check(abs(avg_math - m) < 1e-6, "avg_math صحيح")
              best = max(rs, key=lambda r: int(r["study_hours"]))
              check(top_student == best["name"], "top_student هو الاسم الصحيح")
              cc = {}
              for r in rs:
                  cc[r["city"]] = cc.get(r["city"], 0) + 1
              check(city_counts == cc, "city_counts صحيح")`,
            hint: 'نفس نمط المشروع المصغّر. حوّل `math` بـ `float()` و`study_hours` بـ `int()`.',
            solution: py`
              import csv
              with open("students.csv") as f:
                  rows = list(csv.DictReader(f))

              total = 0
              best = rows[0]
              city_counts = {}
              for r in rows:
                  total += float(r["math"])
                  if int(r["study_hours"]) > int(best["study_hours"]):
                      best = r
                  city_counts[r["city"]] = city_counts.get(r["city"], 0) + 1
              avg_math = total / len(rows)
              top_student = best["name"]
              print(avg_math, top_student, city_counts)`})
        ]}
      ]}
    ]
  });
})();
