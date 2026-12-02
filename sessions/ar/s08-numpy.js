/* الحصة 9 · أساسيات NumPy — العربية */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's08',
    intro: 'في الحصة الماضية كتبت حلقات لكل شيء. **NumPy** تحسب على **كل القيم دفعة واحدة**، في سطر واحد، وبسرعة أكبر بكثير. ومكتبة pandas مبنية عليها.',
    goals: ['إنشاء **مصفوفة** NumPy', 'الحساب على مصفوفة كاملة بدون حلقة', 'التلخيص بـ `.mean() .std() .min() .max() .sum() .argmax()`', 'التصفية بـ**قناع** منطقي'],
    parts: [
      {title: 'المصفوفات', steps: [
        {title: 'لماذا NumPy؟', blocks: [
          text('قوائم بايثون مرنة لكنها بطيئة في الحساب وطويلة الكتابة: لإضافة 2 إلى كل درجة تحتاج حلقة. **NumPy** (Numerical Python) تقدّم كائنًا جديدًا هو **المصفوفة** (array)، مصمّمًا للأعداد:',
            '- العملية الواحدة تُطبَّق على **كل القيم** دفعة واحدة (بدون حلقة)؛', '- إنها **أسرع بكثير** (عشرات المرات) مع البيانات الكبيرة؛', '- إنها أساس pandas وMatplotlib وأغلب أدوات البيانات.',
            'بالعُرف، نستوردها باسم `np`.')
        ]},
        {title: 'من القائمة إلى المصفوفة', blocks: [
          text('`np.array(قائمة)` تحوّل قائمة إلى مصفوفة. لكل قيم المصفوفة **نفس النوع**، ويسمّى `dtype`: `int64` للأعداد الصحيحة و`float64` للعشرية.'),
          code(py`
            import numpy as np

            grades = np.array([12, 8, 15, 10, 17, 9])
            print(grades)
            print(type(grades))
            print(grades.size, grades.dtype)
            print(grades[0], grades[-1], grades[1:3])   # الفهارس والشرائح كالعادة`, {note: 'أول `import numpy` يستغرق بضع ثوانٍ في المتصفح.'}),
          code(py`
            import numpy as np
            print(np.arange(2015, 2026))      # مثل range() لكنها مصفوفة
            print(np.array([1, 2.5, 3]))      # عدد عشري واحد ← الكل عشري`)
        ]},
        {title: 'الرياضيات على الكل دفعة واحدة', blocks: [
          text('هذا قلب NumPy: العمليات **المتجهية**. `مصفوفة + 2` تضيف 2 إلى كل قيمة؛ و`مصفوفة * 1.1` تضرب كل قيمة. بين مصفوفتين **بنفس الحجم**، تتم العمليات **قيمة بقيمة**: الأولى مع الأولى، والثانية مع الثانية…'),
          code(py`
            import numpy as np
            grades = np.array([12, 8, 15])
            print(grades + 2)
            print(grades * 1.1)
            print(grades >= 10)`),
          code(py`
            import numpy as np
            candidates = np.array([41986, 45026, 49993, 50045, 44717, 49755, 46587, 47251, 44861, 47217, 53148])
            admitted   = np.array([3134, 2667, 3975, 6445, 3245, 7200, 3742, 5655, 6735, 10422, 10002])

            rates = admitted / candidates * 100     # 11 قسمة بدون حلقة
            print(rates.round(1))
            failed = candidates - admitted
            print(failed)`, {title: 'بيانات الباكالوريا الحقيقية: كل النسب في سطر واحد'})
        ]},
        {title: 'القائمة أم المصفوفة', blocks: [
          text('انتبه: الرمز نفسه يفعل أشياء مختلفة مع القوائم والمصفوفات.',
            '| العملية | القائمة `[1, 2]` | المصفوفة `np.array([1, 2])` |', '|---|---|---|',
            '| `* 2` | تكرار: `[1, 2, 1, 2]` | ضرب: `[2 4]` |', '| `+ 2` | خطأ | جمع: `[3 4]` |', '| `+ [3, 4]` | ربط: `[1, 2, 3, 4]` | جمع قيمة بقيمة: `[4 6]` |'),
          code(py`
            import numpy as np
            print([1, 2] * 2)
            print(np.array([1, 2]) * 2)
            print([1, 2] + [3, 4])
            print(np.array([1, 2]) + np.array([3, 4]))`),
          note('pip', 'المصفوفة تُطبع **بدون فواصل** بين القيم: `[2 4]`. هكذا تتعرّف عليها.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            import numpy as np
            grades = np.array([12, 8, 15])
            print(grades + 2)`,
            options: [
              {t: '[14 10 17]', ok: true, why: 'تضيف NumPy العدد 2 إلى كل قيمة.'},
              {t: '[12, 8, 15, 2]', why: 'هذا إلحاق في النهاية. المصفوفات تحسب.'},
              {t: 'TypeError', why: 'هذا يحدث مع القائمة لا مع المصفوفة.'}
            ]}),
          predict({code: py`
            import numpy as np
            print([1, 2] * 2)
            print(np.array([1, 2]) * 2)`,
            options: [
              {t: '[2, 4]\n[2 4]', why: 'القائمة `* 2` لا تضرب الأعداد.'},
              {t: '[1, 2, 1, 2]\n[2 4]', ok: true, why: 'القائمة `* 2` تكرّر؛ والمصفوفة `* 2` تضرب.'},
              {t: '[1, 2, 1, 2]\n[1 2 1 2]', why: 'المصفوفات تحسب.'}
            ]}),
          predict({code: py`
            import numpy as np
            a = np.array([10, 20, 30])
            b = np.array([1, 2, 3])
            print(a - b)`,
            options: [{t: '[ 9 18 27]', ok: true, why: 'قيمة بقيمة: 10-1، 20-2، 30-3.'}, {t: '[9, 18, 27]', why: 'المصفوفة تُطبع بدون فواصل.'}, {t: '54', why: 'لا يوجد جمع هنا، بل طرح قيمة بقيمة.'}]})
        ]}
      ]},

      {title: 'التلخيص', steps: [
        {title: 'عدد واحد لقيم كثيرة', blocks: [
          text('للمصفوفة **طرق** تلخّص كل قيمها في عدد واحد:',
            '| الطريقة | تعطي |', '|---|---|', '| `a.sum()` | المجموع |', '| `a.mean()` | المتوسط |', '| `np.median(a)` | الوسيط |', '| `a.min()` و`a.max()` | الأصغر والأكبر |', '| `a.std()` | الانحراف المعياري (التشتت) |'),
          code(py`
            import numpy as np
            rates = np.array([7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8])
            print("المتوسط ", rates.mean().round(2))
            print("الوسيط  ", np.median(rates))
            print("الانحراف", rates.std().round(2))
            print("الأصغر  ", rates.min(), " الأكبر", rates.max())
            print("المجموع ", rates.sum().round(1))`)
        ]},
        {title: 'الانحراف المعياري', blocks: [
          text('المتوسط يخبرنا أين تقع القيم **في المتوسط**. و**الانحراف المعياري** (`std`) يخبرنا كم هي **متشتّتة** حول المتوسط.',
            '- انحراف صغير: القيم قريبة من بعضها؛', '- انحراف كبير: القيم مختلفة جدًا.',
            'تقريبًا، هو المسافة النموذجية بين قيمة والمتوسط.'),
          code(py`
            import numpy as np
            class_a = np.array([11, 12, 12, 13, 12])
            class_b = np.array([4, 18, 6, 17, 15])
            print("A: المتوسط", class_a.mean(), " الانحراف", class_a.std().round(2))
            print("B: المتوسط", class_b.mean(), " الانحراف", class_b.std().round(2))`, {note: 'نفس المتوسط (12)، وقسمان مختلفان جدًا.'}),
          note('ele', 'لا تصف البيانات بالمتوسط وحده أبدًا: أضف **التشتت** (الانحراف المعياري، أو الأصغر والأكبر).')
        ]},
        {title: 'أين القيمة العظمى؟ argmax', blocks: [
          text('`a.max()` تعطي أكبر **قيمة**. و`a.argmax()` تعطي **موضعها**. بالموضع يمكن قراءة مصفوفة أخرى في نفس المكان، مثل السنة.'),
          code(py`
            import numpy as np
            years = np.arange(2015, 2026)
            rates = np.array([7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8])
            i = rates.argmax()
            print("الموضع", i, "← السنة", years[i], "النسبة", rates[i])
            j = rates.argmin()
            print("الأسوأ:", years[j], rates[j])`),
          note('pip', 'هل تتذكر تمرين «أفضل سنة» بحلقة ومتغيرين؟ `argmax()` تفعله في سطر واحد.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          quiz({q: 'قسمان متوسط كل منهما 12/20. القسم A: الانحراف = 0.5. القسم B: الانحراف = 5. ماذا تستنتج؟', options: [
            {t: 'القسم A أفضل', why: 'نفس المتوسط: لا أحد أفضل في المتوسط.'},
            {t: 'في القسم A الجميع تقريبًا قريب من 12؛ وفي القسم B الدرجات مختلفة جدًا', ok: true, why: 'هذا ما يقيسه الانحراف المعياري: التشتت.'},
            {t: 'لا شيء: الانحراف المعياري غير مفيد', why: 'المتوسط وحده يُخفي مدى اختلاف التلاميذ.'}
          ]}),
          predict({code: py`
            import numpy as np
            a = np.array([4, 9, 2, 9])
            print(a.max(), a.argmax())`,
            options: [{t: '9 1', ok: true, why: 'القيمة العظمى 9؛ وموضعها الأول هو 1.'}, {t: '9 3', why: '`argmax` تعطي **أول** موضع للقيمة العظمى.'}, {t: '1 9', why: 'القيمة أولًا ثم الموضع.'}]}),
          predict({code: py`
            import numpy as np
            print(np.array([2, 4, 6]).mean())`,
            options: [{t: '4.0', ok: true, why: '(2 + 4 + 6) / 3 = 4، على شكل عدد عشري.'}, {t: '12', why: 'هذا هو المجموع.'}, {t: '4', why: '`.mean()` تعطي عددًا عشريًا.'}]})
        ]}
      ]},

      {title: 'الأقنعة: التصفية بدون حلقات', steps: [
        {title: 'المقارنة تعطي True / False لكل قيمة', blocks: [
          text('قارن مصفوفة بعدد، فتحصل على مصفوفة جديدة من **القيم المنطقية**، واحدة لكل قيمة. تُسمّى **قناعًا**.',
            'ضع القناع بين قوسين مربعين، `a[قناع]`، فتحتفظ **فقط بالقيم التي يكون فيها القناع True**: تصفية في سطر واحد.'),
          code(py`
            import numpy as np
            grades = np.array([12, 8, 15, 10, 17, 9])
            mask = grades >= 10
            print(mask)
            print(grades[mask])
            print(grades[grades >= 15])     # في سطر واحد`)
        ]},
        {title: 'العدّ والنِّسب', blocks: [
          text('`True` تُحسب **1** و`False` تُحسب **0**. إذن:', '- `(شرط).sum()` = **كم** قيمة تحقق الشرط؛', '- `(شرط).mean()` = **النسبة** (بين 0 و1).'),
          code(py`
            import numpy as np
            grades = np.array([12, 8, 15, 10, 17, 9])
            print("الناجحون:", (grades >= 10).sum())
            print("النسبة:", (grades >= 10).mean())
            print(f"{(grades >= 10).mean():.0%} نجحوا")`, {note: '`:.0%` تعرض النسبة كنسبة مئوية.'})
        ]},
        {title: 'جمع الشروط', blocks: [
          text('مع المصفوفات، `and` و`or` و`not` **لا** تعمل. استعمل الرموز، وضع **أقواسًا** حول كل شرط:',
            '- `&` تعني **و**', '- `|` تعني **أو**', '- `~` تعني **ليس**'),
          code(py`
            import numpy as np
            grades = np.array([12, 8, 15, 10, 17, 9])
            print(grades[(grades >= 10) & (grades < 15)])
            print(grades[(grades < 9) | (grades > 16)])
            print(grades[~(grades >= 10)])`),
          note('bug', 'بدون أقواس، تُحسب `grades >= 10 & grades < 15` بترتيب خاطئ وتعطي خطأً. دائمًا: `(…) & (…)`.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            import numpy as np
            grades = np.array([12, 8, 15, 10, 17, 9])
            print((grades >= 10).sum())`,
            options: [
              {t: '4', ok: true, why: 'True تُحسب 1: أربع درجات ≥ 10.'},
              {t: '54', why: 'نجمع قيم True/False لا الدرجات.'},
              {t: '[True False True True True False]', why: '`.sum()` تحوّل القناع إلى عدد واحد.'}
            ]}),
          predict({code: py`
            import numpy as np
            a = np.array([3, 12, 15, 8])
            print(a[a > 10])`,
            options: [{t: '[12 15]', ok: true, why: 'فقط القيم التي يكون فيها `a > 10` صحيحًا.'}, {t: '[False True True False]', why: 'هذا هو القناع نفسه. `a[قناع]` تعطي القيم.'}, {t: '2', why: 'هذا يكون `(a > 10).sum()`.'}]}),
          quiz({q: 'ماذا تعطي `(np.array([3, 12, 15, 8]) >= 10).mean()`؟', options: [
            {t: '0.5', ok: true, why: 'قيمتان من 4 ≥ 10: نسبة 0.5 (50 %).'}, {t: '2', why: 'هذا يكون `.sum()`.'}, {t: '9.5', why: 'هذا متوسط القيم وليس متوسط القناع.'}]}),
          quiz({q: 'أيّ سطر يحتفظ بالدرجات بين 10 و14؟', options: [
            {t: '`g[g >= 10 and g <= 14]`', why: '`and` لا تعمل مع المصفوفات.'}, {t: '`g[(g >= 10) & (g <= 14)]`', ok: true, why: '`&` مع أقواس حول كل شرط.'}, {t: '`g[g >= 10 & g <= 14]`', why: 'بدون أقواس يكون الترتيب خاطئًا.'}]})
        ]}
      ]},

      {title: 'تطبيق', steps: [
        {title: 'دورك الآن', blocks: [
          exercise({title: 'نقاط إضافية', level: 1,
            task: ['أعطِ **نقطتين إضافيتين** للجميع، في سطر واحد، بدون حلقة. احفظ النتيجة في `new_grades`.'],
            starter: 'import numpy as np\ngrades = np.array([12, 8, 15, 10, 17, 9])\n',
            check: py`
              import numpy as np
              check(isinstance(new_grades, np.ndarray), "new_grades مصفوفة")
              check(list(new_grades) == [14, 10, 17, 12, 19, 11], "كل درجة زادت 2")
              check("for " not in CODE, "بدون حلقة")`,
            hint: '`new_grades = grades + 2`',
            solution: py`
              import numpy as np
              grades = np.array([12, 8, 15, 10, 17, 9])
              new_grades = grades + 2
              print(new_grades)`}),
          exercise({title: 'ملخّص القسم', level: 2,
            task: ['احسب `avg` و`spread` (الانحراف المعياري) و`n_passed` (كم عدد من لديهم 10 على الأقل). بدون حلقة!'],
            starter: 'import numpy as np\ngrades = np.array([12, 8, 15, 10, 17, 9, 14, 6, 11, 13])\n',
            check: py`
              check(abs(avg - 11.5) < 1e-9, "avg يساوي 11.5")
              check(abs(spread - 3.2015621) < 1e-4, "spread هو الانحراف المعياري (حوالي 3.20)")
              check(n_passed == 7, "n_passed يساوي 7")`,
            hint: '`.mean()` و`.std()` و`(grades >= 10).sum()`.',
            solution: py`
              import numpy as np
              grades = np.array([12, 8, 15, 10, 17, 9, 14, 6, 11, 13])
              avg = grades.mean()
              spread = grades.std()
              n_passed = (grades >= 10).sum()
              print(avg, spread, n_passed)`}),
          exercise({title: 'سنوات الباكالوريا الجيدة', level: 2,
            task: ['بنسب الباكالوريا الحقيقية، أنشئ مصفوفة `good_years` فيها **السنوات** التي تجاوزت فيها النسبة **12 %**.'],
            starter: 'import numpy as np\nyears = np.arange(2015, 2026)\nrates = np.array([7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8])\n',
            check: py`check(list(good_years) == [2018, 2020, 2023, 2024, 2025], "good_years تساوي [2018, 2020, 2023, 2024, 2025]")`,
            hint: 'اصنع قناعًا على `rates` ثم استعمله على `years`: `years[rates > 12]`.',
            solution: py`
              import numpy as np
              years = np.arange(2015, 2026)
              rates = np.array([7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8])
              good_years = years[rates > 12]
              print(good_years)`}),
          exercise({title: 'الراسبون في كل سنة', level: 2,
            task: ['بالأرقام الحقيقية أدناه، احسب المصفوفة `failed` (المترشحون − الناجحون)، ثم `worst` = **السنة** التي كان فيها أكبر عدد من الراسبين.'],
            starter: 'import numpy as np\nyears = np.arange(2015, 2026)\ncandidates = np.array([41986, 45026, 49993, 50045, 44717, 49755, 46587, 47251, 44861, 47217, 53148])\nadmitted = np.array([3134, 2667, 3975, 6445, 3245, 7200, 3742, 5655, 6735, 10422, 10002])\n',
            check: py`
              import numpy as np
              check(list(failed) == list(candidates - admitted), "failed يساوي candidates - admitted")
              check(worst == 2017, "worst يساوي 2017")`,
            hint: '`failed = candidates - admitted`، ثم `years[failed.argmax()]`.',
            solution: py`
              import numpy as np
              years = np.arange(2015, 2026)
              candidates = np.array([41986, 45026, 49993, 50045, 44717, 49755, 46587, 47251, 44861, 47217, 53148])
              admitted = np.array([3134, 2667, 3975, 6445, 3245, 7200, 3742, 5655, 6735, 10422, 10002])
              failed = candidates - admitted
              worst = years[failed.argmax()]
              print(worst, failed.max())`}),
          exercise({title: 'الحلقة أم NumPy: من الأسرع؟', level: 3,
            task: ['شغّل هذه الشيفرة كما هي. إنها تجمع مربعات مليون عدد مرتين: بحلقة ثم بـ NumPy. كم مرة NumPy أسرع؟', 'احفظ النسبة في `speedup`.'],
            starter: py`
              import numpy as np
              import time

              t0 = time.time()
              total = 0
              for x in range(1_000_000):
                  total += x * x
              t_loop = time.time() - t0

              t0 = time.time()
              a = np.arange(1_000_000)
              total_np = (a * a).sum()
              t_np = time.time() - t0

              print(f"الحلقة: {t_loop:.3f} ث")
              print(f"numpy: {t_np:.4f} ث")
              # speedup = ?
              `,
            check: py`check(abs(speedup - t_loop / t_np) < 1e-6, "speedup = t_loop / t_np")`,
            hint: '`speedup = t_loop / t_np`',
            solution: py`
              import numpy as np
              import time

              t0 = time.time()
              total = 0
              for x in range(1_000_000):
                  total += x * x
              t_loop = time.time() - t0

              t0 = time.time()
              a = np.arange(1_000_000)
              total_np = (a * a).sum()
              t_np = time.time() - t0

              speedup = t_loop / t_np
              print(f"NumPy أسرع بحوالي {speedup:.0f} مرة")`})
        ]}
      ]},

      {title: 'الخلاصة', steps: [
        {title: 'ما يجب تذكّره', blocks: [
          note('ele', '- `import numpy as np`؛ `np.array([...])` و`np.arange(a, b)`. نوع واحد لكل القيم (`dtype`).', '- الرياضيات تُطبَّق على **كل قيمة**: `a * 2` و`a / b` (قيمة بقيمة).',
            '- التلخيص: `.sum() .mean() .std() .min() .max() .argmax()` و`np.median(a)`. انظر دائمًا إلى **التشتت**.', '- الأقنعة: `a[a > 10]`؛ العدّ بـ `(a > 10).sum()`، والنسبة بـ `.mean()`؛ وجمع الشروط بـ `&` `|` `~` مع الأقواس.')
        ]},
        {title: 'واجب منزلي', blocks: [
          exercise({homework: true, title: 'رمي النرد', level: 2,
            task: ['حاكِ **1000** رمية نرد بـ `np.random.randint(1, 7, 1000)` (البذرة مثبّتة أدناه).', 'احفظ في `counts` قائمة من 6 أعداد: كم مرة ظهر 1 و2 … و6. يجب أن يكون كل منها قريبًا من 1000 / 6 ≈ 167.'],
            starter: 'import numpy as np\nnp.random.seed(0)\nrolls = np.random.randint(1, 7, 1000)\n',
            check: py`
              import numpy as np
              np.random.seed(0)
              r = np.random.randint(1, 7, 1000)
              check(list(counts) == [int((r == k).sum()) for k in range(1, 7)], "counts فيها الأعداد الصحيحة للأوجه من 1 إلى 6")`,
            hint: 'لكل وجه `k` من 1 إلى 6: `(rolls == k).sum()`. قائمة الاستيعاب مناسبة جدًا.',
            solution: py`
              import numpy as np
              np.random.seed(0)
              rolls = np.random.randint(1, 7, 1000)
              counts = [int((rolls == k).sum()) for k in range(1, 7)]
              print(counts)`})
        ]}
      ]}
    ]
  });
})();
