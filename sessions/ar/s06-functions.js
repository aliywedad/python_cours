/* الحصة 7 · الدوال — العربية */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's06',
    intro: 'أنت **تستعمل** الدوال منذ البداية: `print` و`len` و`round`. اليوم **تكتب** دوالك الخاصة، وتبني صندوق أدوات إحصائيًا صغيرًا: المتوسط، والوسيط، والمدى.',
    goals: ['تعريف دالة بـ `def` واستدعاؤها', 'تمرير **معاملات** و**إرجاع** نتيجة', 'التفريق بين `print` و`return`', 'كتابة `mean()` و`median()` و`stats()` بنفسك'],
    parts: [
      {title: 'دوالك الخاصة', steps: [
        {title: 'لماذا الدوال؟', blocks: [
          text('تخيّل أنك تحسب نسبة النجاح في 10 أماكن من برنامجك. إذا تغيّرت القاعدة، يجب أن تصلحها 10 مرات، وستنسى واحدة. **الدالة** تعطي **اسمًا** لقطعة من الشيفرة، فتكتبها **مرة واحدة** وتستعملها في كل مكان.',
            'أنت تستعمل الدوال منذ الحصة 2: `print()` و`len()` و`round()` و`sum()`. كتبها شخص ما من أجلك. الآن تكتب أنت دوالك.')
        ]},
        {title: 'def: عرّف ثم استدعِ', blocks: [
          text('تُنشأ الدالة بـ `def`:', '- الكلمة `def`، ثم **اسم** الدالة، ثم **أقواس**، ثم نقطتان `:`', '- ثم **الجسم**: الأسطر المُزاحة التي ستنفّذها الدالة.',
            'تعريف الدالة **لا يُظهر شيئًا**: إنه فقط يعلّم بايثون كلمة جديدة. تُنفَّذ الشيفرة عندما **تستدعي** الدالة بكتابة اسمها مع الأقواس.'),
          code(py`
            def say_welcome():
                print("مرحبًا بك في درس بايثون!")
                print("اليوم: الدوال.")

            say_welcome()      # الاستدعاء الأول
            say_welcome()      # الاستدعاء الثاني: نفس السطرين مرة أخرى`)
        ]},
        {title: 'المعاملات: إعطاء معلومات للدالة', blocks: [
          text('تحتاج أغلب الدوال إلى معلومات لتعمل. نكتب **المعاملات** بين أقواس `def`: إنها متغيرات تستقبل القيم المعطاة عند الاستدعاء (**الوسائط**).'),
          code(py`
            def greet(name):
                print(f"مرحبًا يا {name}! أهلًا بك في الدرس.")

            greet("عائشة")      # name يستقبل "عائشة"
            greet("عمر")        # name يستقبل "عمر"`),
          code(py`
            def show_rate(year, admitted, candidates):
                rate = admitted / candidates * 100
                print(f"{year}: {rate:.1f} %")

            show_rate(2024, 10422, 47217)
            show_rate(2025, 10002, 53148)`, {title: 'عدة معاملات', note: 'تُعطى الوسائط **بنفس ترتيب** المعاملات.'})
        ]},
        {title: 'return: إرجاع نتيجة', blocks: [
          text('يمكن للدالة أن **تُرجع قيمة** إلى الشيفرة التي استدعتها، بـ `return`. عندها **يُستبدل الاستدعاء بتلك القيمة**: يمكنك حفظها أو طباعتها أو استعمالها في عملية حسابية.'),
          code(py`
            def rate(admitted, candidates):
                return admitted / candidates * 100

            r2024 = rate(10422, 47217)
            r2025 = rate(10002, 53148)
            print(round(r2024, 1), round(r2025, 1))
            print("التغيّر:", round(r2025 - r2024, 1), "نقطة")`, {title: 'بيانات الباكالوريا الحقيقية'}),
          note('ele', 'تخيّل الدالة آلة: القيم **تدخل** عبر المعاملات، والنتيجة **تخرج** عبر `return`.')
        ]},
        {title: 'print ليست return', blocks: [
          text('هذا أهم تمييز في هذه الحصة:', '- `print` **تعرض** قيمة على الشاشة لإنسان. لا يستطيع البرنامج استعمالها بعد ذلك.', '- `return` **تُعيد** قيمة إلى البرنامج، فيستطيع مواصلة العمل بها.',
            'الدالة **بدون** `return` تُرجع `None`، وهي قيمة خاصة تعني «لا شيء».'),
          code(py`
            def double_print(x):
                print(x * 2)

            def double_return(x):
                return x * 2

            a = double_print(5)     # تعرض 10، لكن a يستقبل None
            b = double_return(5)    # لا تعرض شيئًا، وb يستقبل 10
            print("a =", a, " b =", b)
            print(double_return(5) + 1)`),
          note('bug', 'إذا رأيت `None` حيث كنت تنتظر عددًا، فقد كتبت على الأرجح `print` بدلًا من `return` في دالتك.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            def double_print(x):
                print(x * 2)

            def double_return(x):
                return x * 2

            a = double_print(5)
            b = double_return(5)
            print(a, b)`,
            options: [
              {t: '10\n10 10', why: 'ماذا تُرجع الدالة بدون `return`؟'},
              {t: '10\nNone 10', ok: true, why: '`double_print` تعرض 10 لكنها تُرجع `None`. `double_return` تُرجع 10.'},
              {t: 'None 10', why: '`double_print(5)` تطبع 10 عند استدعائها.'}
            ]}),
          quiz({q: 'كتبتَ `def hello(): print("Hi")` ولم يظهر شيء. لماذا؟', options: [
            {t: 'في الدالة خطأ', why: 'لا يوجد خطأ.'}, {t: 'عُرّفت الدالة لكنها لم تُستدعَ أبدًا', ok: true, why: 'أضف `hello()` في سطر جديد لتنفيذها.'}, {t: '`print` لا تعمل داخل دالة', why: 'بل تعمل.'}]}),
          predict({code: py`
            def add(a, b):
                return a + b

            print(add(2, 3) * 10)`,
            options: [{t: '50', ok: true, why: '`add(2, 3)` تُستبدل بـ 5، ثم 5 × 10.'}, {t: '23', why: '`add` تُرجع عددًا لا نصًّا.'}, {t: '5', why: 'النتيجة تُضرب في 10.'}]})
        ]}
      ]},

      {title: 'المزيد عن الدوال', steps: [
        {title: 'القيم الافتراضية والوسائط المسمّاة', blocks: [
          text('يمكن أن يكون للمعامل **قيمة افتراضية**: إذا لم يعطها المستدعي، تُستعمل القيمة الافتراضية. ويمكن تمرير الوسائط **بأسمائها** بأي ترتيب.'),
          code(py`
            def percent(part, total, decimals=1):
                return round(part / total * 100, decimals)

            print(percent(10002, 53148))              # decimals = 1 (افتراضي)
            print(percent(10002, 53148, 3))           # decimals = 3
            print(percent(total=53148, part=10002))   # بالأسماء، بأي ترتيب`),
          note('pip', 'لقد استعملت هذا من قبل: `round(x, 1)` و`sorted(lst, reverse=True)`. `reverse` وسيط مسمّى له قيمة افتراضية.')
        ]},
        {title: 'المتغيرات تعيش داخل دالتها', blocks: [
          text('المتغير الذي يُنشأ **داخل** دالة يكون **محليًا**: لا يوجد إلا أثناء تنفيذ الدالة، ثم يختفي. بقية البرنامج لا تراه.',
            'هذا أمر جيد: لا تتداخل الدوال في متغيرات بعضها. كل شيء **يدخل** عبر المعاملات و**يخرج** عبر `return`.'),
          code(py`
            def f():
                inside = 42
                return inside

            result = f()          # الطريقة الصحيحة لإخراج القيمة
            print(result)
            print(inside)         # NameError: inside كان موجودًا داخل f فقط`, {expectError: true})
        ]},
        {title: 'return توقف الدالة', blocks: [
          text('بمجرد تنفيذ `return`، **تنتهي الدالة فورًا**: الأسطر التي بعدها لا تُنفَّذ. هذا يجعل بعض الدوال قصيرة جدًا:'),
          code(py`
            def level(grade):
                if grade >= 16:
                    return "حسن جدًا"
                if grade >= 14:
                    return "حسن"
                if grade >= 12:
                    return "مستحسن"
                if grade >= 10:
                    return "مقبول"
                return "راسب"

            for g in [17, 13, 9.5, 14]:
                print(g, level(g))`, {note: 'لا حاجة لـ `elif`: أول `return` يُنفَّذ يُنهي الدالة.'})
        ]},
        {title: 'إرجاع عدة قيم', blocks: [
          text('يمكن للدالة أن تُرجع **عدة قيم** مفصولة بفواصل. يجمعها بايثون في صف (tuple) يمكن **تفكيكه** في عدة متغيرات.'),
          code(py`
            def min_max(values):
                return min(values), max(values)

            low, high = min_max([12, 8, 15, 10, 17, 9])
            print("من", low, "إلى", high)`)
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            def f():
                inside = 42
                return inside

            f()
            print(inside)`,
            options: [{t: '42', why: '`inside` لا يوجد إلا **أثناء** تنفيذ `f`.'}, {t: 'NameError', ok: true, why: 'المتغير المُنشأ داخل دالة محلي. أخرجه بـ `x = f()`.'}], mono: true}),
          predict({code: py`
            def f(x):
                return x + 1
                print("hi")

            print(f(1))`,
            options: [{t: '2', ok: true, why: '`print("hi")` بعد `return`: لا تُنفَّذ أبدًا.'}, {t: 'hi\n2', why: '`return` تُنهي الدالة فورًا.'}, {t: 'None', why: 'يوجد `return x + 1`.'}]}),
          predict({code: py`
            def power(x, n=2):
                return x ** n

            print(power(3), power(2, 5))`,
            options: [{t: '9 32', ok: true, why: '`power(3)` تستعمل n = 2: 3² = 9. و`power(2, 5)` = 2⁵ = 32.'}, {t: '6 10', why: '`**` أُسّ وليست ضربًا.'}, {t: '9 25', why: 'في `power(2, 5)`، x = 2 وn = 5.'}]})
        ]}
      ]},

      {title: 'صندوق أدوات إحصائي', steps: [
        {title: 'mean(): المتوسط', blocks: [
          text('**المتوسط** هو مجموع القيم مقسومًا على عددها. لنضع مُراكِم الحصة 5 داخل دالة لنستعمله مع أي قائمة.'),
          code(py`
            def mean(values):
                total = 0
                for v in values:
                    total += v
                return total / len(values)

            print(mean([12, 8, 15, 10, 17, 9]))
            print(mean([7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]))`)
        ]},
        {title: 'median(): القيمة الوسطى', blocks: [
          text('**الوسيط** هو القيمة التي في **المنتصف** بعد ترتيب القائمة: نصف القيم تحته ونصفها فوقه.',
            '- عدد **فردي** من القيم: هي القيمة التي في المنتصف تمامًا. `[3, 5, 9]` ← 5.', '- عدد **زوجي**: توجد قيمتان في المنتصف، والوسيط هو متوسطهما. `[3, 5, 9, 11]` ← (5 + 9) / 2 = 7.',
            'في بايثون، إذا كانت `s` مرتبة و`n = len(s)`، فموضع المنتصف هو `n // 2`.'),
          code(py`
            def median(values):
                s = sorted(values)          # نسخة مرتبة: القائمة الأصلية لا تتغير
                n = len(s)
                mid = n // 2
                if n % 2 == 1:              # فردي
                    return s[mid]
                return (s[mid - 1] + s[mid]) / 2   # زوجي

            print(median([3, 9, 5]))
            print(median([12, 8, 15, 10, 17, 9]))`, {note: 'الحالة الزوجية: بعد الترتيب `[8, 9, 10, 12, 15, 17]`، القيمتان الوسطيان 10 و12، والوسيط 11.'})
        ]},
        {title: 'عندما يختلف المتوسط والوسيط', blocks: [
          text('لماذا مقياسان لـ«المركز»؟ لأن المتوسط **يتأثر بالقيم المتطرفة** والوسيط لا يتأثر.',
            'رواتب متجر صغير بآلاف الأوقية: `[30, 32, 35, 38, 400]`. الأخير راتب صاحب المتجر.'),
          code(py`
            salaries = [30, 32, 35, 38, 400]
            print("المتوسط:", sum(salaries) / len(salaries))
            s = sorted(salaries)
            print("الوسيط:", s[len(s) // 2])`),
          text('المتوسط، 107، لا يصف **أحدًا** في المتجر. أما الوسيط، 35، فيصف موظفًا عاديًا. لهذا تستعمل التقارير الراتب أو الدخل **الوسيط**.'),
          note('ele', 'هل في البيانات قيم متطرفة كبيرة؟ انظر إلى **الوسيط**، وليس إلى المتوسط وحده.')
        ]},
        {title: 'إضافة: قوائم الاستيعاب (comprehensions)', blocks: [
          text('طريقة قصيرة لبناء قائمة من قائمة أخرى، ستراها كثيرًا في شيفرة الآخرين: `[عبارة for x in قائمة]`، مع `if شرط` اختياريًا.'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            bonus = [g + 1 for g in grades]
            passed = [g for g in grades if g >= 10]
            print(bonus)
            print(passed)`),
          note('pip', 'اقرأ `[g + 1 for g in grades]` هكذا: «g + 1، **لكل** g في grades». إنه نمط القائمة الفارغة + append في سطر واحد.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'الرواتب: `[30, 32, 35, 38, 400]`. أيّ عدد يصف **موظفًا عاديًا** أفضل؟', options: [
            {t: 'المتوسط: 107', why: 'راتب صاحب المتجر 400 يرفع المتوسط. لا أحد يكسب حوالي 107.'},
            {t: 'الوسيط: 35', ok: true, why: 'الوسيط لا يتحرك بسبب قيمة متطرفة واحدة.'}
          ]}),
          predict({code: py`
            s = sorted([7, 1, 4, 10])
            print((s[1] + s[2]) / 2)`,
            options: [{t: '5.5', ok: true, why: 'بعد الترتيب: [1, 4, 7, 10]. القيمتان الوسطيان 4 و7.'}, {t: '2.5', why: 'رتّب أولًا!'}, {t: '5.0', why: '(4 + 7) / 2 = 5.5.'}]}),
          predict({code: py`print([x * 2 for x in [1, 2, 3] if x != 2])`,
            options: [{t: '[2, 6]', ok: true, why: '`if` تستبعد 2؛ ويُضاعف 1 و3.'}, {t: '[2, 4, 6]', why: '`if` تحذف x = 2.'}, {t: '[1, 3]', why: 'القيم تُضاعف.'}]})
        ]}
      ]},

      {title: 'تطبيق', steps: [
        {title: 'دورك الآن', blocks: [
          exercise({title: 'مساحة المستطيل', level: 1,
            task: ['اكتب دالة `area(length, width)` **تُرجع** المساحة.'],
            starter: 'def area(length, width):\n    \n',
            check: py`
              check(area(8.5, 6) == 51, "area(8.5, 6) تُرجع 51")
              check(area(2, 3) == 6, "area(2, 3) تُرجع 6")`,
            hint: 'سطر واحد في الجسم: `return length * width`.',
            solution: py`
              def area(length, width):
                  return length * width`}),
          exercise({title: 'دالة mean() الخاصة بك', level: 2,
            task: ['اكتب `mean(values)` التي تُرجع متوسط قائمة، **بدون** استعمال `sum()`.'],
            starter: 'def mean(values):\n    \n',
            check: py`
              check("sum(" not in CODE, "بدون sum(): استعمل حلقة")
              check(mean([12, 8, 15, 10, 17, 9]) == 71 / 6, "mean([12, 8, 15, 10, 17, 9]) صحيحة")
              check(mean([5]) == 5, "mean([5]) تُرجع 5")`,
            hint: 'مُراكِم `total = 0`، ثم حلقة، ثم `return total / len(values)`.',
            solution: py`
              def mean(values):
                  total = 0
                  for v in values:
                      total += v
                  return total / len(values)`}),
          exercise({title: 'التقدير في دالة', level: 2,
            task: ['اكتب `level(grade)` التي تُرجع `"حسن جدًا"` (≥ 16) أو `"حسن"` (≥ 14) أو `"مستحسن"` (≥ 12) أو `"مقبول"` (≥ 10) أو `"راسب"`.'],
            starter: 'def level(grade):\n    \n',
            check: py`
              check(level(17) == "حسن جدًا" and level(14) == "حسن", "17 ← حسن جدًا، 14 ← حسن")
              check(level(12.5) == "مستحسن" and level(10) == "مقبول" and level(3) == "راسب", "12.5 ← مستحسن، 10 ← مقبول، 3 ← راسب")`,
            hint: '`if … return` لكل تقدير من الأعلى إلى الأدنى، ثم `return "راسب"` في الأخير.',
            solution: py`
              def level(grade):
                  if grade >= 16:
                      return "حسن جدًا"
                  if grade >= 14:
                      return "حسن"
                  if grade >= 12:
                      return "مستحسن"
                  if grade >= 10:
                      return "مقبول"
                  return "راسب"`}),
          exercise({title: 'median()', level: 3,
            task: ['اكتب `median(values)`. يجب أن تعمل مع عدد **فردي** و**زوجي** من القيم، و**ألّا** تغيّر القائمة الأصلية.'],
            starter: 'def median(values):\n    \n',
            check: py`
              check(median([3, 1, 2]) == 2, "median([3, 1, 2]) تساوي 2")
              check(median([12, 8, 15, 10, 17, 9]) == 11, "median([12, 8, 15, 10, 17, 9]) تساوي 11")
              data = [5, 1, 4]
              median(data)
              check(data == [5, 1, 4], "القائمة الأصلية لم تتغير (استعمل sorted() وليس .sort())")`,
            hint: '`s = sorted(values)` تصنع **نسخة** مرتبة. ثم استعمل `len(s) // 2` و`% 2`.',
            solution: py`
              def median(values):
                  s = sorted(values)
                  n = len(s)
                  mid = n // 2
                  if n % 2 == 1:
                      return s[mid]
                  return (s[mid - 1] + s[mid]) / 2`}),
          exercise({title: 'الصندوق الكامل: stats()', level: 3,
            task: ['اكتب `stats(values)` التي تُرجع **قاموسًا** بالمفاتيح `"min"` و`"max"` و`"mean"` و`"median"`.', 'يمكنك تعريف `mean` و`median` في نفس الخلية وإعادة استعمالهما.'],
            starter: 'def stats(values):\n    \n',
            check: py`
              r = stats([12, 8, 15, 10, 17, 9])
              check(isinstance(r, dict), "stats() تُرجع قاموسًا")
              check(r.get("min") == 8 and r.get("max") == 17, "min يساوي 8 وmax يساوي 17")
              check(abs(r.get("mean", 0) - 71 / 6) < 1e-9, "mean صحيح")
              check(r.get("median") == 11, "median يساوي 11")`,
            hint: '`return {"min": min(values), "max": max(values), "mean": mean(values), "median": median(values)}`',
            solution: py`
              def mean(values):
                  return sum(values) / len(values)

              def median(values):
                  s = sorted(values)
                  mid = len(s) // 2
                  if len(s) % 2 == 1:
                      return s[mid]
                  return (s[mid - 1] + s[mid]) / 2

              def stats(values):
                  return {"min": min(values), "max": max(values), "mean": mean(values), "median": median(values)}

              print(stats([12, 8, 15, 10, 17, 9]))`})
        ]}
      ]},

      {title: 'الخلاصة', steps: [
        {title: 'ما يجب تذكّره', blocks: [
          note('ele', '- `def name(params):` + جسم مُزاح. لا يحدث شيء حتى **تستدعيها**: `name(args)`.', '- `return` تُرجع قيمة وتوقف الدالة. بدون `return` ← `None`. `print` تعرض فقط.',
            '- القيم الافتراضية `def f(x, n=2)`، والوسائط المسمّاة `f(n=3, x=1)`.', '- متغيرات الدالة **محلية**.', '- المتوسط يتأثر بالقيم المتطرفة، و**الوسيط** لا يتأثر.')
        ]},
        {title: 'واجب منزلي', blocks: [
          exercise({homework: true, title: 'الأعداد الأولية', level: 3,
            task: ['1. اكتب `is_prime(n)` التي تُرجع `True` إذا كان `n` عددًا أوليًا (لا يقبل القسمة إلا على 1 وعلى نفسه)، و`False` في غير ذلك. العدد 1 ليس أوليًا.', '2. ابنِ القائمة `primes` لكل الأعداد الأولية الأصغر من 50.'],
            starter: 'def is_prime(n):\n    \n',
            check: py`
              check(is_prime(7) is True and is_prime(9) is False and is_prime(1) is False and is_prime(2) is True, "is_prime تعمل مع 1 و2 و7 و9")
              check(primes == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47], "primes قائمة الأعداد الأولية الـ15 الأصغر من 50")`,
            hint: 'جرّب كل القواسم `d` من 2 إلى n - 1: إذا كان `n % d == 0` فأرجع `False`. بعد الحلقة أرجع `True`.',
            solution: py`
              def is_prime(n):
                  if n < 2:
                      return False
                  for d in range(2, n):
                      if n % d == 0:
                          return False
                  return True

              primes = [n for n in range(50) if is_prime(n)]
              print(primes)`})
        ]}
      ]}
    ]
  });
})();
