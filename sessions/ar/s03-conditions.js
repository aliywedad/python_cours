/* الحصة 4 · الشروط — العربية */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's03',
    intro: 'تصبح البرامج مثيرة للاهتمام عندما **تقرّر**. ناجح أم راسب؟ مدينة كبيرة أم صغيرة؟ اليوم يتعلّم بايثون أن يختار.',
    goals: ['مقارنة القيم بـ `== != < > <= >=`', 'كتابة `if / elif / else` بإزاحة صحيحة', 'جمع الشروط بـ `and` و`or` و`not`'],
    parts: [
      {title: 'صحيح أو خطأ', steps: [
        {title: 'عوامل المقارنة', blocks: [
          text('**المقارنة** سؤال جوابه نعم أو لا عن قيمتين. يجيب بايثون بقيمة منطقية: `True` أو `False` (نوع `bool` من الحصة 2).',
            '| العامل | السؤال | مثال | الجواب |', '|---|---|---|---|',
            '| `==` | يساوي؟ | `12 == 12` | `True` |', '| `!=` | يختلف؟ | `12 != 10` | `True` |',
            '| `<` | أصغر؟ | `8 < 10` | `True` |', '| `>` | أكبر؟ | `8 > 10` | `False` |',
            '| `<=` | أصغر أو يساوي؟ | `10 <= 10` | `True` |', '| `>=` | أكبر أو يساوي؟ | `9.5 >= 10` | `False` |'),
          code(py`
            grade = 12
            print(grade >= 10)
            print(grade == 20)
            print(grade != 12)
            print(grade < 15)`),
          note('bug', '`=` **تحفظ** قيمة، و`==` **تقارن** بين قيمتين. هذا أكثر خلط شائع عند المبتدئين.')
        ]},
        {title: 'مقارنة النصوص', blocks: [
          text('`==` تعمل أيضًا مع السلاسل النصية. السلسلتان متساويتان فقط إذا كان **كل رمز** متطابقًا: الحروف الكبيرة والمسافات والحركات مشمولة.'),
          code(py`
            print("Atar" == "Atar")
            print("Atar" == "atar")         # A كبيرة مقابل a صغيرة
            print("Atar" == "Atar ")        # مسافة في النهاية
            print("atar ".strip() == "atar")`),
          text('لهذا **ننظّف** النص (`.strip()`، `.lower()`) قبل مقارنته. ستراه مرارًا مع البيانات الحقيقية.')
        ]},
        {title: 'القيمة المنطقية قيمة كغيرها', blocks: [
          text('يمكن **حفظ** نتيجة المقارنة في متغير، مثل أي قيمة أخرى. هذا يجعل الشيفرة أوضح.'),
          code(py`
            grade = 14.5
            passed = grade >= 10
            excellent = grade >= 16
            print("ناجح:", passed)
            print("ممتاز:", excellent)
            print(type(passed))`)
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            city = "Nouakchott "
            print(city == "Nouakchott")`,
            options: [
              {t: 'True', why: 'انظر جيدًا إلى نهاية السلسلة الأولى.'},
              {t: 'False', ok: true, why: 'توجد **مسافة** في نهاية `city`: السلسلتان غير متطابقتين.'}
            ]}),
          predict({code: py`print(10 >= 10, 10 > 10)`,
            options: [{t: 'True True', why: '`>` صارمة.'}, {t: 'True False', ok: true, why: '10 يساوي 10، فـ `>=` صحيحة، لكنه ليس أكبر منه.'}, {t: 'False False', why: '`>=` تشمل المساواة.'}]}),
          quiz({q: 'أيّ سطر **يقارن** `x` بـ 5؟', options: [
            {t: '`x = 5`', why: 'هذا **يحفظ** 5 في `x`.'}, {t: '`x == 5`', ok: true, why: 'علامتا `=`: مقارنة تعطي True أو False.'}, {t: '`x := 5`', why: 'هذا نوع آخر من الإسناد، وليس مقارنة.'}]})
        ]}
      ]},

      {title: 'if وelif وelse', steps: [
        {title: 'if: نفّذ فقط إذا…', blocks: [
          text('`if` تنفّذ أسطرًا **فقط إذا** كان الشرط صحيحًا. شكلها دائمًا نفسه:',
            '- الكلمة `if`، ثم الشرط، ثم **نقطتان** `:`', '- ثم الأسطر التابعة له، **مُزاحة** بـ 4 مسافات: هذه هي **الكتلة**.',
            'إذا كان الشرط خاطئًا، **يتخطى** بايثون الكتلة كلها ويواصل بعدها.'),
          code(py`
            grade = 14
            if grade >= 10:
                print("ناجح")
                print("مبروك!")
            print("نهاية البرنامج")`, {note: 'غيّر `grade` إلى 7 وأعد التشغيل: يختفي السطران المُزاحان، ويبقى الأخير.'}),
          note('ele', '**الإزاحة** (المسافات في بداية السطر) ليست زينة في بايثون: إنها تحدد الأسطر التي تنتمي إلى `if`.')
        ]},
        {title: 'else: وإلا…', blocks: [
          text('`else` تعطي كتلة ثانية تُنفَّذ عندما يكون الشرط **خاطئًا**. تُنفَّذ كتلة واحدة فقط من الاثنتين، وليس كلتاهما أبدًا.'),
          code(py`
            grade = 8
            if grade >= 10:
                print("ناجح")
            else:
                print("راسب: موعدنا في الدورة القادمة")`),
          note('pip', '`else` **بدون شرط** وتنتهي بنقطتين: تلتقط كل ما لم تأخذه `if`.')
        ]},
        {title: 'elif: أكثر من حالتين', blocks: [
          text('عندما تكون هناك أكثر من حالتين، أضف `elif` (وإلا إذا). يختبر بايثون الشروط **من الأعلى إلى الأسفل** وينفّذ **أول كتلة فقط يكون شرطها صحيحًا**، ثم يقفز إلى النهاية.'),
          code(py`
            grade = 15
            if grade >= 16:
                print("حسن جدًا")
            elif grade >= 14:
                print("حسن")
            elif grade >= 12:
                print("مستحسن")
            elif grade >= 10:
                print("مقبول")
            else:
                print("راسب")`, {note: 'جرّب 16 و11 و3.'}),
          text('هنا، 15 ليس ≥ 16 لكنه ≥ 14: يطبع بايثون «حسن» **ويتوقف**. لا يختبر `>= 12` أبدًا، مع أنه صحيح أيضًا.'),
          note('bug', 'بما أن بايثون يتوقف عند أول شرط صحيح، فإن **الترتيب مهم**: ضع الشرط الأشد أولًا. إذا بدأت بـ `>= 10` فكل من فوق 10 سيحصل على «مقبول».')
        ]},
        {title: 'أخطاء الإزاحة', blocks: [
          text('بعد النقطتين `:` **ينتظر** بايثون كتلة مُزاحة. إذا غابت، يظهر خطأ `IndentationError`.'),
          code(py`
            age = 20
            if age >= 18:
            print("راشد")`, {expectError: true, title: 'شغّلها واقرأ الخطأ'}),
          note('pip', 'في هذا المقرر، مفتاح Tab يُدرج 4 مسافات، والضغط على Enter بعد `:` يزيح السطر التالي تلقائيًا.')
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({q: 'ماذا يُطبع عندما `grade = 7`؟', code: py`
            grade = 7
            if grade >= 10:
                print("Passed")
                print("Congratulations!")
            print("End of the program")`,
            options: [
              {t: 'End of the program', ok: true, why: 'الشرط خاطئ: الكتلة المُزاحة كلها تُتخطّى. السطر الأخير خارج الكتلة.'},
              {t: 'Congratulations!\nEnd of the program', why: '`Congratulations!` داخل الكتلة.'},
              {t: '(لا شيء)', why: 'السطر الأخير غير مُزاح: يُنفَّذ دائمًا.'}
            ]}),
          predict({code: py`
            grade = 17
            if grade >= 10:
                print("Pass")
            elif grade >= 16:
                print("Very good")`,
            options: [
              {t: 'Pass', ok: true, why: '17 >= 10 صحيح، فيتوقف بايثون هناك. الشرط الأشد أولًا!'},
              {t: 'Very good', why: 'بايثون لا يصل إلى هناك أبدًا.'},
              {t: 'Pass\nVery good', why: 'مع `elif` تُنفَّذ **كتلة واحدة** على الأكثر.'}
            ]}),
          predict({code: py`
            x = 5
            if x > 3:
                print("A")
            if x > 4:
                print("B")
            else:
                print("C")`,
            options: [{t: 'A', why: 'هناك **جملتا** `if` منفصلتان.'}, {t: 'A\nB', ok: true, why: 'جملتا `if` مستقلتان: تُختبر كلتاهما. و`else` تتبع الثانية فقط.'}, {t: 'A\nC', why: '5 > 4 صحيح.'}]}),
          quiz({q: 'ما الناقص في `if grade >= 10` (وحده في سطره)؟', options: [
            {t: 'أقواس', why: 'لا حاجة للأقواس حول الشرط.'}, {t: 'نقطتان `:` في النهاية', ok: true, why: 'كل سطر `if` أو `elif` أو `else` ينتهي بـ `:`.'}, {t: 'الكلمة `then`', why: 'لا توجد `then` في بايثون.'}]})
        ]}
      ]},

      {title: 'جمع الشروط', steps: [
        {title: 'and وor وnot', blocks: [
          text('أحيانًا لا يكفي شرط واحد. ثلاث كلمات تجمع الشروط:',
            '| العامل | صحيح عندما… | مثال |', '|---|---|---|',
            '| `a and b` (و) | **كلاهما** صحيح | الدرجة ≥ 10 **و** حاضر |', '| `a or b` (أو) | **واحد على الأقل** صحيح | من روصو **أو** من كيهيدي |', '| `not a` (ليس) | `a` خاطئ | **ليس** غائبًا |'),
          code(py`
            age = 17
            has_id = True
            print(age >= 18 and has_id)    # False: أحدهما خاطئ
            print(age >= 18 or has_id)     # True: أحدهما صحيح
            print(not has_id)              # False`),
          text('| a | b | a and b | a or b |', '|---|---|---|---|', '| True | True | True | True |', '| True | False | False | True |', '| False | True | False | True |', '| False | False | False | False |')
        ]},
        {title: 'المجالات والأقواس', blocks: [
          text('لاختبار ما إذا كانت قيمة **بين** حدّين، يقبل بايثون كتابة الرياضيات `10 <= grade < 12`.'),
          code(py`
            grade = 13
            if grade >= 10 and grade < 12:
                print("مقبول")
            if 12 <= grade < 14:          # نفس الفكرة باختصار
                print("مستحسن")`),
          text('عندما **تخلط** `and` و`or`، ينفّذ بايثون `and` أولًا (مثل × قبل +). استعمل **الأقواس** لتقول ما تريده بالضبط:'),
          code(py`
            avg = 12
            city = "Nouakchott"
            age = 17
            # القاعدة: المعدل ≥ 14، و(من خارج نواكشوط أو أقل من 18 سنة)
            print(avg >= 14 and city != "Nouakchott" or age < 18)     # خطأ: True!
            print(avg >= 14 and (city != "Nouakchott" or age < 18))   # صحيح: False`),
          note('bug', 'خلط `and` و`or` بدون أقواس خطأ كلاسيكي. ضع الأقواس دائمًا.')
        ]},
        {title: 'اختباران مفيدان: الأعداد الزوجية وin', blocks: [
          text('هل تتذكر `%`، باقي القسمة؟ العدد **زوجي** عندما يكون باقي قسمته على 2 صفرًا.'),
          code(py`
            n = 2026
            if n % 2 == 0:
                print(n, "عدد زوجي")
            else:
                print(n, "عدد فردي")`),
          text('`in` تختبر ما إذا كان جزء من نص موجودًا **داخل** نص آخر. وهي تعطي قيمة منطقية أيضًا.'),
          code(py`
            answer = "نعم، بالتأكيد"
            print("نعم" in answer)
            print("لا" in answer)`)
        ]},
        {title: 'تحقّق من فهمك', review: true, blocks: [
          predict({code: py`
            a = True
            b = False
            print(a and b, a or b, not b)`,
            options: [{t: 'False True True', ok: true, why: '`and` تحتاج الاثنين، `or` تحتاج واحدًا، و`not False` تساوي True.'}, {t: 'True True False', why: '`and` تحتاج أن يكون الاثنان صحيحين.'}, {t: 'False False True', why: '`or` تحتاج واحدًا فقط.'}]}),
          quiz({q: 'قاعدة المنحة: «المعدل **14 على الأقل**، و**إما** من خارج نواكشوط **أو** أقل من 18 سنة». أيّ شرط صحيح؟', options: [
            {t: '`avg >= 14 and city != "Nouakchott" or age < 18`', why: 'بدون أقواس يحصل عليها كل من هو أقل من 18 سنة حتى بمعدل ضعيف.'},
            {t: '`avg >= 14 and (city != "Nouakchott" or age < 18)`', ok: true, why: 'الأقواس تجمع جزء «إما… أو» كما في الجملة.'},
            {t: '`avg >= 14 or city != "Nouakchott" and age < 18`', why: 'كل من لديه 14 يحصل عليها مهما كان الباقي.'}
          ]}),
          predict({code: py`print(15 % 2 == 0)`,
            options: [{t: 'True', why: '15 = 2 × 7 + 1.'}, {t: 'False', ok: true, why: 'الباقي 1: إذن 15 فردي.'}]}),
          predict({code: py`print("شاي" in "شاي أخضر")`,
            options: [{t: 'True', ok: true, why: '«شاي» موجودة داخل «شاي أخضر».'}, {t: 'False', why: '`in` تبحث عن الجزء في أي مكان من النص.'}]})
        ]}
      ]},

      {title: 'تطبيق', steps: [
        {title: 'دورك الآن', blocks: [
          exercise({title: 'موجب أم سالب أم صفر', level: 1,
            task: ['للعدد `n`، اطبع كلمة **واحدة فقط** من: `موجب`، `سالب`، `صفر`.', 'المصحّح يجرّب شيفرتك بـ `n = -4`.'],
            starter: 'n = -4\n',
            check: py`check(OUTPUT.strip() == "سالب", "مع n = -4، يطبع فقط: سالب")`,
            hint: 'ثلاث حالات: `if n > 0:` … `elif n < 0:` … `else:`',
            solution: py`
              n = -4
              if n > 0:
                  print("موجب")
              elif n < 0:
                  print("سالب")
              else:
                  print("صفر")`}),
          exercise({title: 'ناجح أم راسب', level: 1,
            task: ['اطلب درجة من 20 بـ `input()` (حوّلها إلى `float`!). اطبع `ناجح` إذا كانت 10 على الأقل، و`راسب` في غير ذلك.', 'المصحّح يجيب **9.5**.'],
            inputs: ['9.5'], starter: '',
            check: py`check("راسب" in OUTPUT and "ناجح" not in OUTPUT, "مع 9.5 يطبع راسب (وليس ناجح)")`,
            hint: '`grade = float(input("الدرجة؟ "))`',
            solution: py`
              grade = float(input("الدرجة؟ "))
              if grade >= 10:
                  print("ناجح")
              else:
                  print("راسب")`}),
          exercise({title: 'تقديرات الباكالوريا', level: 2,
            task: ['احفظ في متغير `level` النص المناسب لـ `grade`:', '- 16 فما فوق ← `"حسن جدًا"`', '- من 14 إلى 16 ← `"حسن"`', '- من 12 إلى 14 ← `"مستحسن"`', '- من 10 إلى 12 ← `"مقبول"`', '- أقل من 10 ← `"راسب"`', 'ثم اطبع `level`.'],
            starter: 'grade = 13.5\n',
            check: py`check(level == "مستحسن", "مع grade = 13.5 يكون level هو 'مستحسن'")`,
            hint: 'ابدأ بالأعلى: `if grade >= 16: level = "حسن جدًا"`، ثم `elif grade >= 14:` …',
            solution: py`
              grade = 13.5
              if grade >= 16:
                  level = "حسن جدًا"
              elif grade >= 14:
                  level = "حسن"
              elif grade >= 12:
                  level = "مستحسن"
              elif grade >= 10:
                  level = "مقبول"
              else:
                  level = "راسب"
              print(level)`}),
          exercise({title: 'ثمن التذكرة', level: 2,
            task: ['تذكرة المتحف ثمنها **200** أوقية. الأطفال **أقل من 12 سنة** والأشخاص **65 سنة فما فوق** يدفعون **100**. أنشئ `price` للمتغير `age` واطبعه.', 'المصحّح يستعمل `age = 70`.'],
            starter: 'age = 70\n',
            check: py`check(price == 100, "مع age = 70 يكون price هو 100")`,
            hint: 'شرط واحد مع `or`: `if age < 12 or age >= 65:`',
            solution: py`
              age = 70
              if age < 12 or age >= 65:
                  price = 100
              else:
                  price = 200
              print(price)`}),
          exercise({title: 'هل كانت سنة باكالوريا جيدة؟', level: 3,
            task: ['في 2024: **47 217** مترشحًا و**10 422** ناجحًا.', 'احسب نسبة النجاح `rate` بالمائة. ثم اطبع `سنة جيدة` إذا تجاوزت النسبة **15 %**، و`سنة متوسطة` إذا كانت بين 10 و15 %، و`سنة صعبة` في غير ذلك.'],
            starter: 'candidates = 47217\nadmitted = 10422\n',
            check: py`
              check(abs(rate - 22.07) < 0.01, "rate يساوي تقريبًا 22.07")
              check("سنة جيدة" in OUTPUT, "يطبع: سنة جيدة")`,
            hint: 'rate = admitted / candidates * 100',
            solution: py`
              candidates = 47217
              admitted = 10422
              rate = admitted / candidates * 100
              if rate > 15:
                  print("سنة جيدة")
              elif rate >= 10:
                  print("سنة متوسطة")
              else:
                  print("سنة صعبة")`})
        ]}
      ]},

      {title: 'الخلاصة', steps: [
        {title: 'ما يجب تذكّره', blocks: [
          note('ele', '- المقارنات `== != < > <= >=` تعطي `True` أو `False`. `==` تقارن و`=` تحفظ.', '- `if شرط:` ثم كتلة **مُزاحة**. `elif` للحالات الأخرى، و`else` للباقي.',
            '- يتوقف بايثون عند **أول** شرط صحيح: الأشد أولًا.', '- `and` (الاثنان)، `or` (واحد على الأقل)، `not`. تخلطها؟ استعمل **الأقواس**.')
        ]},
        {title: 'واجب منزلي', blocks: [
          exercise({homework: true, title: 'السنة الكبيسة', level: 3,
            task: ['السنة **كبيسة** إذا كانت تقبل القسمة على 4، **باستثناء** السنوات التي تقبل القسمة على 100، **إلا إذا** كانت تقبل القسمة على 400.', 'أنشئ `is_leap` (`True` أو `False`) للمتغير `year` واطبعه. أمثلة: 2024 ← True، 1900 ← False، 2000 ← True.'],
            starter: 'year = 1900\n',
            check: py`check(is_leap is False, "مع 1900 يكون is_leap هو False")`,
            hint: '`is_leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0`',
            solution: py`
              year = 1900
              is_leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0
              print(is_leap)`})
        ]}
      ]}
    ]
  });
})();
