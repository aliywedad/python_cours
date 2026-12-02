/* الحصة 5 · القوائم والحلقات — العربية */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's04',
    intro: 'البيانات ليست قيمة واحدة أبدًا: إنها **قيم كثيرة**. القوائم تحفظها والحلقات تمرّ عليها. بهاتين الأداتين يمكنك منذ الآن حساب مجموع ومتوسط وقيمة عظمى.',
    goals: ['إنشاء **قائمة** وتعديلها', 'قراءة القيم بالفهرس وبالشرائح', 'التكرار بـ `for` و`range()`', 'حساب مجموع وعدد وقيمة عظمى **يدويًا** بمُراكِم'],
    parts: [
      {title: 'القوائم', steps: [
        {title: 'قيم كثيرة في متغير واحد', blocks: [
          text('تخيّل درجات قسم فيه 30 تلميذًا. 30 متغيرًا `g1` و`g2`… `g30`؟ مستحيل الاستعمال. **القائمة** تحفظ قيمًا كثيرة معًا، **بالترتيب**، تحت اسم واحد.',
            'تُكتب القائمة بين **قوسين مربعين** `[ ]`، والقيم مفصولة بفواصل. يمكن أن تحتوي أعدادًا أو نصوصًا أو خليطًا منهما.'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            cities = ["نواكشوط", "روصو", "أطار"]
            empty = []
            print(grades)
            print(cities)
            print(len(grades))      # كم عدد القيم`),
          text('مثل رموز السلسلة النصية، لكل قيمة موضع يبدأ من **0**. `lst[0]` هي الأولى و`lst[-1]` هي الأخيرة.'),
          code(py`
            cities = ["نواكشوط", "روصو", "أطار"]
            print(cities[0])
            print(cities[2])
            print(cities[-1])`),
          note('bug', 'طلب موضع غير موجود (`cities[3]` هنا) يعطي خطأ `IndexError`. آخر موضع صحيح هو `len(lst) - 1`.')
        ]},
        {title: 'الشرائح', blocks: [
          text('تمامًا كما في السلاسل النصية، `lst[a:b]` تأخذ القيم من الموضع `a` **حتى b دون أن تشمله**. ترك `a` أو `b` فارغًا يعني «من البداية» أو «حتى النهاية». والعدد الثالث هو **الخطوة**.'),
          code(py`
            years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
            print(years[0:3])    # الثلاث الأولى
            print(years[:3])     # نفس الشيء
            print(years[-3:])    # الثلاث الأخيرة
            print(years[::2])    # واحدة من كل اثنتين`),
          note('ele', 'الفهارس والشرائح تعمل بنفس الطريقة في السلاسل النصية والقوائم: نبدأ من 0 والنهاية غير مشمولة.')
        ]},
        {title: 'تعديل القائمة', blocks: [
          text('بخلاف السلاسل النصية، القوائم **يمكن أن تتغير**: يمكن إضافة القيم واستبدالها وحذفها.',
            '| العملية | ماذا تفعل |', '|---|---|', '| `lst.append(x)` | تضيف `x` في النهاية |', '| `lst[i] = x` | تستبدل القيمة في الموضع `i` |',
            '| `lst.remove(x)` | تحذف أول `x` |', '| `x in lst` | هل `x` في القائمة؟ (True / False) |'),
          code(py`
            cities = ["نواكشوط", "روصو"]
            cities.append("كيفة")
            print(cities)
            cities[1] = "أطار"
            print(cities)
            cities.remove("نواكشوط")
            print(cities)
            print("كيفة" in cities, "روصو" in cities)`),
          note('bug', '`lst.append(x)` تعدّل القائمة ولا تُرجع **شيئًا**. كتابة `lst = lst.append(x)` تُتلف قائمتك: تصبح `None`.')
        ]},
        {title: 'دوال جاهزة', blocks: [
          text('لدى بايثون دوال جاهزة لقوائم الأعداد:', '- `sum(lst)`: المجموع', '- `min(lst)` و`max(lst)`: الأصغر والأكبر', '- `sorted(lst)`: نسخة **جديدة** مرتبة (`reverse=True` للأكبر أولًا)'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            print(sum(grades), min(grades), max(grades))
            print(sum(grades) / len(grades))      # المتوسط
            print(sorted(grades))
            print(sorted(grades, reverse=True))
            print(grades)                         # لم تتغير`),
          text('اليوم سنعيد أيضًا بناء `sum` و`max` **يدويًا** بالحلقات. ليس لأن بايثون يحتاج ذلك، بل لأن هذه هي الطريقة لتتعلّم التفكير كمبرمج، وستساعدك على فهم pandas لاحقًا.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            x = [10, 20, 30, 40, 50]
            print(x[1:3])`,
            options: [
              {t: '[10, 20, 30]', why: 'الموضع 1 هو 20.'},
              {t: '[20, 30]', ok: true, why: 'الموضعان 1 و2. النهاية (3) غير مشمولة.'},
              {t: '[20, 30, 40]', why: 'نهاية الشريحة غير مشمولة.'}
            ]}),
          predict({code: py`
            x = [3, 1, 2]
            x.append(5)
            print(len(x), x[-1])`,
            options: [{t: '4 5', ok: true, why: '`append` تضيف 5 في النهاية: 4 قيم، والأخيرة 5.'}, {t: '3 2', why: '`append` عدّلت القائمة.'}, {t: '4 3', why: '`-1` هي الأخيرة.'}]}),
          quiz({q: 'تريد الدرجات مرتبة من الأفضل إلى الأضعف، **دون تغيير** `grades`. أيّ سطر؟', options: [
            {t: '`sorted(grades, reverse=True)`', ok: true, why: '`sorted` تُرجع قائمة جديدة مرتبة؛ و`reverse=True` تضع الأكبر أولًا.'},
            {t: '`grades[::-1]`', why: 'هذا يعكس الترتيب لكنه لا يرتّب.'},
            {t: '`max(grades)`', why: 'هذا يعطي الأفضل فقط.'}
          ]}),
          quiz({q: 'إذا كان `cities = ["A", "B", "C"]`، ماذا تعطي `cities[3]`؟', options: [
            {t: '`"C"`', why: '"C" في الموضع 2.'}, {t: 'خطأ `IndexError`', ok: true, why: 'المواضع هي 0 و1 و2. لا يوجد موضع 3.'}, {t: '`None`', why: 'بايثون يُظهر خطأً بدلًا من ذلك.'}]})
        ]}
      ]},

      {title: 'حلقة for', steps: [
        {title: 'افعل شيئًا لكل قيمة', blocks: [
          text('**الحلقة** تكرّر كتلة من الشيفرة. حلقة `for` تكرّرها **مرة واحدة لكل قيمة في القائمة**:'),
          code(py`
            cities = ["نواكشوط", "نواذيبو", "روصو"]
            for city in cities:
                print("مرحبًا", city)
            print("انتهى")`),
          text('اقرأها هكذا: «**لكل** `city` **في** `cities`، نفّذ الكتلة المُزاحة». كيف تعمل:',
            '1. يأخذ `city` القيمة الأولى «نواكشوط» وتُنفَّذ الكتلة؛', '2. يأخذ `city` القيمة الثانية وتُنفَّذ الكتلة مرة أخرى؛', '3. … حتى القيمة الأخيرة. ثم يواصل بايثون بعد الحلقة.',
            'أنت من يختار الاسم `city`: اختر اسمًا يصف **عنصرًا واحدًا** (`city` لـ `cities`، و`g` أو `grade` لـ `grades`).'),
          note('ele', 'نفس قواعد `if`: نقطتان `:` في نهاية سطر `for`، وكتلة مُزاحة.')
        ]},
        {title: 'range(): العدّ', blocks: [
          text('لتكرار شيء عددًا من المرات، أو للعدّ، استعمل `range()`:',
            '- `range(5)` ← 0، 1، 2، 3، 4 (5 قيم، و5 **غير** مشمولة)', '- `range(2, 6)` ← 2، 3، 4، 5', '- `range(0, 20, 5)` ← 0، 5، 10، 15 (بخطوة 5)'),
          code(py`
            for i in range(5):
                print("الدورة", i)`),
          code(py`
            for year in range(2020, 2026):
                print(year)`),
          note('pip', '`list(range(…))` تحوّل range إلى قائمة لترى كل قيمها مرة واحدة.')
        ]},
        {title: 'الموضع والقيمة معًا', blocks: [
          text('أحيانًا تكون لدينا قائمتان مترابطتان: السنوات والنسب. ثلاث طرق للمرور عليهما:'),
          code(py`
            years = [2023, 2024, 2025]
            rates = [15.0, 22.1, 18.8]

            for i in range(len(years)):          # 1. بالمواضع
                print(years[i], rates[i])

            for year, rate in zip(years, rates): # 2. zip: أزواج من القيم
                print(f"{year}: {rate} %")

            for i, year in enumerate(years):     # 3. enumerate: الموضع + القيمة
                print(i, year)`),
          text('`zip` هي الأوضح عندما تكون لدينا قائمتان بنفس الطول.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            for n in [3, 1, 2]:
                print(n * 10)`,
            options: [
              {t: '60', why: 'الكتلة تُنفَّذ مرة **لكل قيمة**.'},
              {t: '30\n10\n20', ok: true, why: 'الحلقة تحافظ على ترتيب القائمة.'},
              {t: '10\n20\n30', why: 'الحلقة لا ترتّب.'}
            ]}),
          predict({code: py`print(list(range(2, 10, 3)))`,
            options: [
              {t: '[2, 5, 8]', ok: true, why: 'نبدأ من 2، نضيف 3، ونتوقف **قبل** 10.'},
              {t: '[2, 5, 8, 11]', why: '11 تتجاوز 10.'},
              {t: '[2, 3, 4, 5, 6, 7, 8, 9]', why: 'العدد الثالث هو الخطوة.'}
            ]}),
          quiz({q: 'كم مرة تنفّذ `for i in range(4):` كتلتها؟', options: [
            {t: '3', why: '0، 1، 2، 3…'}, {t: '4', ok: true, why: 'يأخذ i القيم 0 و1 و2 و3: أربع مرات.'}, {t: '5', why: '4 غير مشمولة.'}]}),
          predict({code: py`
            for word in ["tea", "rice"]:
                print(word.upper())
            print("end")`,
            options: [{t: 'TEA\nRICE\nend', ok: true, why: 'تدور الحلقة مرتين، ثم يُنفَّذ السطر الأخير (غير المُزاح) مرة واحدة.'}, {t: 'TEA\nend\nRICE\nend', why: '`print("end")` خارج الحلقة.'}, {t: 'tea\nrice\nend', why: '`.upper()` تُطبَّق.'}]})
        ]}
      ]},

      {title: 'المُراكِمات: الحساب يدويًا', steps: [
        {title: 'نمط المجموع', blocks: [
          text('كيف تعمل `sum()` من الداخل؟ بـ**مُراكِم**: متغير يجمع النتيجة شيئًا فشيئًا خلال الحلقة.',
            '1. **قبل** الحلقة، أنشئ الصندوق بقيمة بداية: `total = 0`.', '2. **داخل** الحلقة، حدّثه بكل قيمة: `total = total + g`.', '3. **بعد** الحلقة، يحتوي الصندوق النتيجة.'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            total = 0
            for g in grades:
                total = total + g
                print("بعد", g, "← المجموع =", total)
            print("المجموع:", total)
            print("المتوسط:", total / len(grades))`, {note: '`print` داخل الحلقة يُظهر الصندوق وهو يكبر. احذفه عندما تفهم.'}),
          note('bug', 'ضع `total = 0` **قبل** الحلقة. داخلها سيعود إلى 0 في كل دورة.')
        ]},
        {title: 'العدّ', blocks: [
          text('لـ**عدّ** القيم التي تحقق شرطًا، يبدأ المُراكِم من 0 ويزيد 1 فقط عندما يكون الشرط صحيحًا. `x += 1` اختصار لـ `x = x + 1`.'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            passed = 0
            for g in grades:
                if g >= 10:
                    passed += 1
            print(passed, "تلاميذ ناجحون من", len(grades))`),
          text('لاحظ **مستويي** الإزاحة: `if` داخل `for`، و`passed += 1` داخل `if`.')
        ]},
        {title: 'القيمة العظمى يدويًا', blocks: [
          text('الفكرة: احتفظ بـ**أفضل قيمة حتى الآن**. ابدأ بالقيمة الأولى من القائمة، ثم قارنها بكل قيمة؛ إذا كانت قيمة أكبر، تصبح هي الأفضل الجديدة.'),
          code(py`
            rates = [7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]
            best = rates[0]
            for r in rates:
                if r > best:
                    best = r
            print("أفضل نسبة نجاح في الباكالوريا 2015–2025:", best, "%")`, {title: 'نسب الباكالوريا الحقيقية'}),
          text('لماذا نبدأ بـ `rates[0]` وليس بـ 0؟ لأنه لو كانت كل القيم سالبة لـ«فاز» الصفر مع أنه غير موجود في القائمة.')
        ]},
        {title: 'بناء قائمة جديدة', blocks: [
          text('آخر نمط: **التصفية**. نبدأ بقائمة فارغة ونضيف بـ `append` القيم التي نريد الاحتفاظ بها فقط.'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            good = []
            for g in grades:
                if g >= 12:
                    good.append(g)
            print(good)`),
          note('pip', 'احفظ هذه الأنماط الأربعة (المجموع، العدّ، القيمة العظمى، التصفية). pandas تفعل كلًّا منها في سطر واحد، وستفهم ما تفعله من الداخل.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            count = 0
            for w in ["tea", "rice", "tea", "milk", "tea"]:
                if w == "tea":
                    count += 1
            print(count)`,
            options: [{t: '3', ok: true, why: '"tea" تظهر 3 مرات.'}, {t: '5', why: 'تُعدّ فقط الكلمات المساوية لـ "tea".'}, {t: '1', why: '`count` يستمر في الزيادة لأنه أُنشئ قبل الحلقة.'}]}),
          predict({code: py`
            total = 0
            for i in range(1, 4):
                total += i
            print(total)`,
            options: [{t: '6', ok: true, why: '1 + 2 + 3 = 6.'}, {t: '10', why: '4 غير مشمولة.'}, {t: '3', why: '`total` يجمع كل القيم.'}]}),
          predict({q: 'أين الخطأ؟ ماذا تطبع هذه الشيفرة؟', code: py`
            for g in [5, 7, 9]:
                total = 0
                total += g
            print(total)`,
            options: [{t: '21', why: 'انظر أين يوجد `total = 0`.'}, {t: '9', ok: true, why: '`total` يعود إلى 0 في كل دورة: تبقى القيمة الأخيرة فقط. ضع `total = 0` قبل الحلقة.'}, {t: '0', why: 'الدورة الأخيرة تضيف 9.'}]}),
          quiz({q: 'لماذا نبدأ بـ `best = rates[0]` وليس `best = 0`؟', options: [
            {t: 'لأنه أسرع', why: 'السرعة ليست المقصودة.'},
            {t: 'مع أعداد سالبة فقط، `best = 0` تعطي جوابًا خاطئًا', ok: true, why: 'في `[-5, -2, -9]` القيمة العظمى -2 وليست 0.'},
            {t: 'بايثون لا يقبل 0', why: 'يقبله، لكن النتيجة قد تكون خاطئة.'}
          ]})
        ]}
      ]},

      {title: 'تطبيق', steps: [
        {title: 'دورك الآن', blocks: [
          exercise({title: 'اطبع كل درجة', level: 1,
            task: ['اطبع كل درجة من القائمة في سطر مستقل، بحلقة `for`.'],
            starter: 'grades = [12, 8, 15, 10, 17, 9]\n',
            check: py`check(OUTPUT.split() == ["12", "8", "15", "10", "17", "9"], "طُبعت الدرجات الست، واحدة في كل سطر، بالترتيب")`,
            hint: '`for g in grades:` ثم `print(g)` مُزاحة.',
            solution: py`
              grades = [12, 8, 15, 10, 17, 9]
              for g in grades:
                  print(g)`}),
          exercise({title: 'المجموع والمتوسط والقيمة العظمى بدون مساعدة', level: 2,
            task: ['احسب `total` و`average` و`biggest` **بدون** `sum()` أو `max()`: بحلقة فقط.'],
            starter: 'grades = [12, 8, 15, 10, 17, 9]\n',
            check: py`
              check("sum(" not in CODE and "max(" not in CODE, "بدون sum() أو max(): حلقة فقط")
              check(total == 71, "total يساوي 71")
              check(abs(average - 71 / 6) < 1e-9, "average يساوي total / 6")
              check(biggest == 17, "biggest يساوي 17")`,
            hint: 'مُراكِمان في نفس الحلقة: `total = 0` و`biggest = grades[0]` قبل الحلقة.',
            solution: py`
              grades = [12, 8, 15, 10, 17, 9]
              total = 0
              biggest = grades[0]
              for g in grades:
                  total = total + g
                  if g > biggest:
                      biggest = g
              average = total / len(grades)
              print(total, average, biggest)`}),
          exercise({title: 'كم عدد الناجحين؟', level: 2,
            task: ['عُدّ في `passed` عدد التلاميذ الذين لديهم **10 فما فوق**، واطبع `4 / 6 ناجحون`.'],
            starter: 'grades = [12, 8, 15, 10, 17, 9]\n',
            check: py`
              check(passed == 4, "passed يساوي 4")
              check("4 / 6 ناجحون" in OUTPUT, "يطبع: 4 / 6 ناجحون")`,
            hint: 'عدّاد يبدأ من 0، و`+= 1` داخل `if`. استعمل `len(grades)` للعدد 6.',
            solution: py`
              grades = [12, 8, 15, 10, 17, 9]
              passed = 0
              for g in grades:
                  if g >= 10:
                      passed += 1
              print(f"{passed} / {len(grades)} ناجحون")`}),
          exercise({title: 'فوق المتوسط', level: 3,
            task: ['ابنِ قائمة `above` فيها فقط الدرجات **الأكبر تمامًا من متوسط** القسم.'],
            starter: 'grades = [12, 8, 15, 10, 17, 9]\n',
            check: py`check(above == [12, 15, 17], "above تساوي [12, 15, 17]")`,
            hint: 'خطوتان: احسب المتوسط أولًا، ثم حلقة تملأ `above` بـ `append`.',
            solution: py`
              grades = [12, 8, 15, 10, 17, 9]
              average = sum(grades) / len(grades)
              above = []
              for g in grades:
                  if g > average:
                      above.append(g)
              print(above)`}),
          exercise({title: 'أفضل سنة باكالوريا', level: 3,
            task: ['بالقائمتين، جد **السنة** ذات أعلى نسبة نجاح. احفظها في `best_year`.'],
            starter: 'years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]\nrates = [7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]\n',
            check: py`check(best_year == 2024, "best_year يساوي 2024")`,
            hint: 'احتفظ بقيمتين «الأفضل حتى الآن»: أفضل نسبة وسنتها. مرّ بـ `zip(years, rates)`.',
            solution: py`
              years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
              rates = [7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]
              best_rate = rates[0]
              best_year = years[0]
              for y, r in zip(years, rates):
                  if r > best_rate:
                      best_rate = r
                      best_year = y
              print(best_year, best_rate)`})
        ]}
      ]},

      {title: 'الخلاصة', steps: [
        {title: 'ما يجب تذكّره', blocks: [
          note('ele', '- القائمة: `[a, b, c]`، `len()`، `lst[0]`، `lst[-1]`، `lst[a:b]` (دون b).', '- `.append()`، `in`، `sum min max sorted`.',
            '- `for x in lst:` تنفّذ الكتلة مرة لكل قيمة. `range(n)` تعدّ من 0 إلى n-1. `zip` تمرّ على قائمتين معًا.',
            '- المُراكِم: أنشئه **قبل** الحلقة، وحدّثه **داخلها**، واقرأه **بعدها**.')
        ]},
        {title: 'واجب منزلي', blocks: [
          exercise({homework: true, title: 'جدول الضرب', level: 1,
            task: ['اطبع جدول ضرب `n` من 1 إلى 10، مثل `7 x 1 = 7` … `7 x 10 = 70`.'],
            starter: 'n = 7\n',
            check: py`
              lines = [l for l in OUTPUT.split("\n") if l.strip()]
              check(len(lines) == 10, "طُبعت 10 أسطر")
              check("7 x 1 = 7" in OUTPUT and "7 x 10 = 70" in OUTPUT, "من 7 x 1 = 7 إلى 7 x 10 = 70")`,
            hint: '`for i in range(1, 11):` مع f-string.',
            solution: py`
              n = 7
              for i in range(1, 11):
                  print(f"{n} x {i} = {n * i}")`})
        ]}
      ]}
    ]
  });
})();
