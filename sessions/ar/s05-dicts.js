/* الحصة 6 · القواميس — العربية */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's05',
    intro: 'القائمة تجد القيم بـ**الموضع**. القاموس يجدها بـ**الاسم**. وقائمة من القواميس هي… جدول. هذا هو الجسر نحو pandas.',
    goals: ['إنشاء قاموس وقراءة القيم بـ**المفتاح**', 'إضافة القيم وتغييرها والمرور على المفاتيح والقيم', '**عدّ** الأشياء بقاموس', 'رؤية قائمة القواميس على أنها **جدول** بيانات'],
    parts: [
      {title: 'مفتاح ← قيمة', steps: [
        {title: 'ما هو القاموس؟', blocks: [
          text('في القائمة نجد القيمة بـ**موضعها**: `grades[2]`. لكن ماذا يوجد في الموضع 2؟ يجب أن تتذكر. أما بطاقة التلميذ فمن الأوضح أن نقول «**الاسم**»، «**المدينة**»، «درجة **الرياضيات**».',
            '**القاموس** (`dict`) يحفظ **أزواجًا** `مفتاح: قيمة` بين **قوسين معقوفين** `{ }`. **المفتاح** بطاقة (غالبًا نص)، و**القيمة** يمكن أن تكون أي شيء. نجد القيمة بمفتاحها، مثل كلمة في قاموس حقيقي.'),
          code(py`
            student = {"name": "مريم", "age": 18, "city": "روصو", "math": 14.5}
            print(student)
            print(student["name"])
            print(student["math"])
            print(len(student))      # عدد الأزواج`),
          note('ele', 'القائمة: `lst[0]` (موضع). القاموس: `d["name"]` (مفتاح). نفس الأقواس المربعة للقراءة، بمعنى مختلف.')
        ]},
        {title: 'الإضافة والتغيير', blocks: [
          text('كتابة `d[مفتاح] = قيمة` تفعل أحد أمرين:', '- إذا كان المفتاح **غير موجود** بعد، يُ**ضاف** الزوج؛', '- إذا كان المفتاح **موجودًا**، تُ**ستبدل** قيمته.', 'المفاتيح **فريدة**: لا يمكن أن يحتوي القاموس نفس المفتاح مرتين.'),
          code(py`
            student = {"name": "مريم", "age": 18}
            student["city"] = "روصو"      # مفتاح جديد ← يُضاف
            student["age"] = 19           # مفتاح موجود ← يُستبدل
            print(student)
            print("city" in student)      # هل هذا المفتاح موجود؟
            del student["age"]            # حذف مفتاح
            print(student)`)
        ]},
        {title: 'مفتاح غير موجود', blocks: [
          text('قراءة مفتاح غير موجود تعطي خطأ `KeyError`. يأتي غالبًا من خطأ في الكتابة أو من حرف كبير.'),
          code(py`
            student = {"name": "مريم", "age": 18}
            print(student["phone"])`, {expectError: true, title: 'اقرأ الخطأ'}),
          text('`.get(مفتاح)` هي الطريقة الآمنة: تعطي `None` (أو قيمة افتراضية تختارها) بدلًا من التوقف بخطأ.'),
          code(py`
            student = {"name": "مريم", "age": 18}
            print(student.get("phone"))
            print(student.get("phone", "غير معروف"))
            print(student.get("name", "غير معروف"))`)
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            prices = {"tea": 120, "sugar": 45}
            prices["tea"] = 130
            prices["rice"] = 1150
            print(len(prices))`,
            options: [{t: '2', why: 'أُضيف مفتاح جديد.'}, {t: '3', ok: true, why: '`tea` استُبدلت (يبقى مفتاحًا واحدًا)، و`rice` جديد.'}, {t: '4', why: 'المفاتيح فريدة.'}]}),
          predict({code: py`
            d = {"a": 1, "b": 2}
            print(d.get("c", 0) + d["b"])`,
            options: [{t: '2', ok: true, why: '`"c"` غير موجود، فتعطي `.get` القيمة الافتراضية 0. 0 + 2 = 2.'}, {t: 'KeyError', why: '`.get` لا تُظهر خطأً أبدًا.'}, {t: '3', why: 'لا يوجد `"c"` في القاموس.'}]}),
          quiz({q: 'كيف تقرأ مدينة `student = {"name": "Ely", "city": "Atar"}`؟', options: [
            {t: '`student[1]`', why: 'القواميس تستعمل المفاتيح لا المواضع.'}, {t: '`student["city"]`', ok: true, why: 'المفتاح بين علامات تنصيص داخل أقواس مربعة.'}, {t: '`student.city`', why: 'هذه الكتابة لا تعمل مع القواميس.'}]})
        ]}
      ]},

      {title: 'المرور والعدّ', steps: [
        {title: 'المرور على قاموس', blocks: [
          text('حلقة `for` على قاموس تمرّ على **مفاتيحه**. ثلاث طرق تعطيك ما تحتاجه:', '- `.keys()`: المفاتيح', '- `.values()`: القيم', '- `.items()`: الأزواج (مفتاح، قيمة)، وهي الأكثر فائدة'),
          code(py`
            stock = {"شاي": 40, "سكر": 25, "أرز": 8}
            for product in stock:
                print(product)
            print(sum(stock.values()), "قطعة في المجموع")
            for product, qty in stock.items():
                print(f"{product}: {qty}")`)
        ]},
        {title: 'العدّ بقاموس', blocks: [
          text('سؤال شائع جدًا في البيانات: **كم مرة** تظهر كل قيمة؟ القاموس مثالي لذلك: **المفتاح** هو الشيء، و**القيمة** عدد مراته.',
            'لكل عنصر: إذا كان موجودًا في القاموس نضيف 1؛ وإلا ننشئه بالقيمة 1.'),
          code(py`
            orders = ["شاي", "أرز", "شاي", "حليب", "شاي", "أرز"]
            counts = {}
            for item in orders:
                if item in counts:
                    counts[item] += 1
                else:
                    counts[item] = 1
            print(counts)`),
          text('`.get` تختصر الشيفرة: `counts.get(item, 0)` هي العدد الحالي، أو 0 في المرة الأولى.'),
          code(py`
            orders = ["شاي", "أرز", "شاي", "حليب", "شاي", "أرز"]
            counts = {}
            for item in orders:
                counts[item] = counts.get(item, 0) + 1
            print(counts)`, {title: 'أقصر مع .get()'}),
          note('ele', 'سطر العدّ الذي يجب حفظه: `d[x] = d.get(x, 0) + 1`.')
        ]},
        {title: 'الصفوف (tuples) باختصار', blocks: [
          text('**الصف** (tuple) يشبه القائمة لكن بأقواس عادية `( )`، و**لا يمكن تغييره**. نصادفه عندما تُرجع دالة عدة قيم، أو مع `.items()`. يمكن **تفكيك** الصف في عدة متغيرات.'),
          code(py`
            point = (18.08, -15.97)      # خط العرض وخط الطول لنواكشوط
            lat, lon = point             # التفكيك
            print(lat, lon)
            print(point[0])`),
          code(py`
            point = (18.08, -15.97)
            point[0] = 0`, {expectError: true, title: 'الصف لا يتغير'})
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            letters = {}
            for ch in "banana":
                letters[ch] = letters.get(ch, 0) + 1
            print(letters["a"])`,
            options: [{t: '3', ok: true, why: 'b-**a**-n-**a**-n-**a**: ثلاثة a.'}, {t: '1', why: 'كل «a» تضيف 1.'}, {t: '6', why: 'هذا هو عدد الحروف الكلي.'}]}),
          predict({code: py`
            d = {"x": 2, "y": 5}
            for k, v in d.items():
                print(k, v * 10)`,
            options: [{t: 'x 20\ny 50', ok: true, why: '`.items()` تعطي كل مفتاح مع قيمته.'}, {t: 'x y\n20 50', why: 'كل دورة تطبع زوجًا واحدًا.'}, {t: '20\n50', why: 'المفتاح `k` يُطبع أيضًا.'}]}),
          quiz({q: 'أيّ طريقة تعطي أزواج (مفتاح، قيمة) القاموس؟', options: [
            {t: '`.keys()`', why: 'المفاتيح فقط.'}, {t: '`.values()`', why: 'القيم فقط.'}, {t: '`.items()`', ok: true, why: 'الأزواج، وهي مثالية لـ `for k, v in d.items():`.'}]})
        ]}
      ]},

      {title: 'قائمة القواميس جدول', steps: [
        {title: 'الصفوف والأعمدة', blocks: [
          text('انظر الآن إلى **قائمة من القواميس** لها كلها نفس المفاتيح. كل قاموس **صف**، وكل مفتاح **عمود**. هذا بالضبط شكل الجدول في برنامج الجداول، أو ملف CSV، أو جدول pandas.'),
          code(py`
            students = [
                {"name": "Aminata", "city": "Nouakchott", "math": 15.5},
                {"name": "Sidi",    "city": "Kaédi",      "math": 7.0},
                {"name": "Mariem",  "city": "Rosso",      "math": 12.0},
                {"name": "Brahim",  "city": "Nouakchott", "math": 9.5},
            ]
            for s in students:
                print(f"{s['name']:<10} {s['city']:<12} {s['math']}")`, {note: '`:<10` تكمل النص حتى 10 رموز لتصطف الأعمدة.'}),
          text('لقراءة خانة واحدة: أولًا **الصف** (موضع في القائمة)، ثم **العمود** (مفتاح في القاموس): `students[1]["city"]` تساوي `"Kaédi"`.')
        ]},
        {title: 'طرح الأسئلة على الجدول', blocks: [
          text('بأنماط الحصة 5 يمكننا منذ الآن طرح أسئلة حقيقية على هذا الجدول:'),
          code(py`
            students = [
                {"name": "Aminata", "city": "Nouakchott", "math": 15.5},
                {"name": "Sidi",    "city": "Kaédi",      "math": 7.0},
                {"name": "Mariem",  "city": "Rosso",      "math": 12.0},
                {"name": "Brahim",  "city": "Nouakchott", "math": 9.5},
            ]
            # من هم تلاميذ نواكشوط؟  (تصفية)
            for s in students:
                if s["city"] == "Nouakchott":
                    print(s["name"])

            # متوسط الرياضيات  (مُراكِم)
            total = 0
            for s in students:
                total += s["math"]
            print("المتوسط:", total / len(students))`),
          note('pip', 'احفظ هذه الشيفرة في ذهنك. في الحصة 10، تجيب pandas عن كل سؤال منها في **سطر واحد**: `df[df["city"] == "Nouakchott"]` و`df["math"].mean()`.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'كيف تحصل على **مدينة التلميذ الثاني**؟', options: [
            {t: '`students["city"][1]`', why: '`students` قائمة: ابدأ بالموضع.'},
            {t: '`students[1]["city"]`', ok: true, why: 'أولًا الصف `[1]`، ثم العمود `["city"]`.'},
            {t: '`students[2]["city"]`', why: 'المواضع تبدأ من 0: الثاني هو `[1]`.'}
          ]}),
          predict({code: py`
            rows = [{"n": "A", "g": 12}, {"n": "B", "g": 8}, {"n": "C", "g": 15}]
            n = 0
            for r in rows:
                if r["g"] >= 10:
                    n += 1
            print(n)`,
            options: [{t: '2', ok: true, why: 'A (12) وC (15) لديهما 10 على الأقل.'}, {t: '3', why: 'B لديه 8.'}, {t: '1', why: 'صفّان يحققان الشرط.'}]}),
          quiz({q: 'في قائمة من القواميس، ماذا يمثّل كل **مفتاح**؟', options: [
            {t: 'صفًّا', why: 'كل قاموس صف.'}, {t: 'عمودًا', ok: true, why: 'كل الصفوف لها نفس المفاتيح: إنها الأعمدة.'}, {t: 'ملفًّا', why: 'القائمة كلها قد تأتي من ملف.'}]})
        ]}
      ]},

      {title: 'تطبيق', steps: [
        {title: 'دورك الآن', blocks: [
          exercise({title: 'بطاقة تلميذ', level: 1,
            task: ['أنشئ قاموسًا `me` بالمفاتيح `"name"` و`"age"` و`"city"` و`"grade"`، ثم اطبع كل قيمة في جملة مثل `المدينة: أطار`.'],
            starter: 'me = {}\n',
            check: py`
              check(isinstance(me, dict), "me قاموس")
              check(all(k in me for k in ["name", "age", "city", "grade"]), "me فيه المفاتيح الأربعة: name وage وcity وgrade")
              check(str(me.get("city", "§")) in OUTPUT, "المدينة مطبوعة")`,
            hint: '`me = {"name": "علي", "age": 17, "city": "أطار", "grade": 13}` ثم `print(f"المدينة: {me[\'city\']}")`',
            solution: py`
              me = {"name": "علي", "age": 17, "city": "أطار", "grade": 13}
              print(f"الاسم: {me['name']}")
              print(f"العمر: {me['age']}")
              print(f"المدينة: {me['city']}")
              print(f"الدرجة: {me['grade']}")`}),
          exercise({title: 'عدّ الكلمات', level: 2,
            task: ['عُدّ كم مرة تظهر كل كلمة في `sentence`. احفظ النتيجة في قاموس `counts`.', 'نصيحة: `sentence.split()` تقطع الجملة إلى قائمة كلمات.'],
            starter: 'sentence = "البيانات مفيدة و البيانات نادرة و مفيدة"\n',
            check: py`check(counts == {"البيانات": 2, "مفيدة": 2, "و": 2, "نادرة": 1}, "counts فيه العدد الصحيح لكل كلمة")`,
            hint: '`for w in sentence.split():` ثم `counts[w] = counts.get(w, 0) + 1`.',
            solution: py`
              sentence = "البيانات مفيدة و البيانات نادرة و مفيدة"
              counts = {}
              for w in sentence.split():
                  counts[w] = counts.get(w, 0) + 1
              print(counts)`}),
          exercise({title: 'أفضل تلميذ', level: 2,
            task: ['في الجدول `students`، جد **اسم** التلميذ صاحب أفضل درجة في الرياضيات. احفظه في `best_name`.'],
            starter: py`
              students = [
                  {"name": "Aminata", "city": "Nouakchott", "math": 15.5},
                  {"name": "Sidi", "city": "Kaédi", "math": 7.0},
                  {"name": "Mariem", "city": "Rosso", "math": 16.0},
                  {"name": "Brahim", "city": "Nouakchott", "math": 9.5},
              ]
              `,
            check: py`check(best_name == "Mariem", "best_name هو Mariem")`,
            hint: 'احتفظ بـ**أفضل صف حتى الآن**: `best = students[0]`، ثم قارن `s["math"] > best["math"]`.',
            solution: py`
              students = [
                  {"name": "Aminata", "city": "Nouakchott", "math": 15.5},
                  {"name": "Sidi", "city": "Kaédi", "math": 7.0},
                  {"name": "Mariem", "city": "Rosso", "math": 16.0},
                  {"name": "Brahim", "city": "Nouakchott", "math": 9.5},
              ]
              best = students[0]
              for s in students:
                  if s["math"] > best["math"]:
                      best = s
              best_name = best["name"]
              print(best_name)`}),
          exercise({title: 'المتوسط حسب المدينة', level: 3,
            task: ['ابنِ قاموسًا `avg_by_city` يعطي **متوسط درجة الرياضيات في كل مدينة**: `{"Nouakchott": 12.5, "Kaédi": 7.0, "Rosso": 16.0}`.', 'هذا **تجميع** (group by)، أهم عملية في تحليل البيانات. ستقوم بها بـ pandas لاحقًا.'],
            starter: py`
              students = [
                  {"name": "Aminata", "city": "Nouakchott", "math": 15.5},
                  {"name": "Sidi", "city": "Kaédi", "math": 7.0},
                  {"name": "Mariem", "city": "Rosso", "math": 16.0},
                  {"name": "Brahim", "city": "Nouakchott", "math": 9.5},
              ]
              `,
            check: py`
              check(set(avg_by_city) == {"Nouakchott", "Kaédi", "Rosso"}, "مفتاح واحد لكل مدينة")
              check(abs(avg_by_city.get("Nouakchott", 0) - 12.5) < 1e-9, "Nouakchott: 12.5")
              check(avg_by_city.get("Rosso") == 16.0 and avg_by_city.get("Kaédi") == 7.0, "Rosso: 16.0 وKaédi: 7.0")`,
            hint: 'قاموسان: `totals` و`counts` يُملآن في حلقة واحدة. ثم حلقة ثانية: `avg_by_city[c] = totals[c] / counts[c]`.',
            solution: py`
              students = [
                  {"name": "Aminata", "city": "Nouakchott", "math": 15.5},
                  {"name": "Sidi", "city": "Kaédi", "math": 7.0},
                  {"name": "Mariem", "city": "Rosso", "math": 16.0},
                  {"name": "Brahim", "city": "Nouakchott", "math": 9.5},
              ]
              totals = {}
              counts = {}
              for s in students:
                  c = s["city"]
                  totals[c] = totals.get(c, 0) + s["math"]
                  counts[c] = counts.get(c, 0) + 1
              avg_by_city = {}
              for c in totals:
                  avg_by_city[c] = totals[c] / counts[c]
              print(avg_by_city)`})
        ]}
      ]},

      {title: 'الخلاصة', steps: [
        {title: 'ما يجب تذكّره', blocks: [
          note('ele', '- `d = {"مفتاح": قيمة}`؛ نقرأ بـ `d["مفتاح"]` أو `d.get("مفتاح", افتراضي)`.', '- `d["جديد"] = x` تضيف أو تستبدل. المفاتيح فريدة. `del d["مفتاح"]` تحذف.',
            '- `for k, v in d.items():` تمرّ على الأزواج.', '- العدّ: `d[x] = d.get(x, 0) + 1`.', '- **قائمة من القواميس** = جدول: `rows[i]["عمود"]`.')
        ]},
        {title: 'واجب منزلي', blocks: [
          exercise({homework: true, title: 'دفتر العناوين', level: 2,
            task: ['ابدأ من القاموس `contacts` (اسم ← هاتف).', '1. أضف `"Yacoub": "22 45 67 89"`.', '2. غيّر رقم Hawa إلى `"33 00 11 22"`.', '3. احذف Sidi.', '4. اطبع كل جهة اتصال بالشكل `الاسم: الرقم`.'],
            starter: 'contacts = {"Hawa": "22 11 22 33", "Sidi": "46 77 88 99"}\n',
            check: py`
              check(contacts.get("Yacoub") == "22 45 67 89", "أُضيف Yacoub")
              check(contacts.get("Hawa") == "33 00 11 22", "لدى Hawa رقمها الجديد")
              check("Sidi" not in contacts, "حُذف Sidi")
              check("Yacoub: 22 45 67 89" in OUTPUT, "جهات الاتصال مطبوعة بالشكل الاسم: الرقم")`,
            hint: '`del contacts["Sidi"]` تحذف مفتاحًا.',
            solution: py`
              contacts = {"Hawa": "22 11 22 33", "Sidi": "46 77 88 99"}
              contacts["Yacoub"] = "22 45 67 89"
              contacts["Hawa"] = "33 00 11 22"
              del contacts["Sidi"]
              for name, phone in contacts.items():
                  print(f"{name}: {phone}")`})
        ]}
      ]}
    ]
  });
})();
