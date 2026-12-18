/* TP 1 · القيم والنصوص والقوائم والحلقات — العربية */
(function () {
  const {text, exercise, note, teacher, py} = B;

  Course.session({
    id: 'tp1',
    intro: "لا درس جديد اليوم: **14 مسألة** تحلّها وحدك، من الأسهل إلى الأصعب، حول الحصص 1 و2 و3 و5. والحاسوب يتحقق من كل إجابة.",
    goals: ["استعمال المتغيرات والعمليات (`//` و`%` و`**`) والأنواع دون مساعدة", "تنظيف النصوص وتقطيعها وبناؤها، وعرضها بـ f-strings", "قراءة القيم بـ `input()` وتحويلها", "المرور على القوائم بـ `for`، وحساب المجاميع والقوائم والإحصاءات بالمُراكِمات"],
    parts: [
      {title: "قبل أن تبدأ", steps: [
        {title: "كيف يجري هذا الـTP", blocks: [
          text("في هذا الـTP **14 تمرينًا**، من الأسهل إلى الأصعب:",
               "- ★ التمارين 1–5: فكرة واحدة في كل مرة",
               "- ★★ التمارين 6–10: فكرتان معًا",
               "- ★★★ التمارين 11–14: برامج حقيقية صغيرة",
               "في كل تمرين: اقرأ المطلوب، واكتب برنامجك، واضغط **▶ تشغيل** لتجربته، ثم **تحقّق**. تخبرك قائمة التحقق بما هو صحيح وبما ينقص."),
          note('ele', "عالق؟ اضغط **تلميح**. بعد محاولتين فاشلتين يمكنك عرض الحل. لكن حاول أولًا: نتعلم بالبحث، لا بقراءة الجواب.",
                    "القائمة في أسفل الشاشة تنقلك مباشرة إلى أي تمرين. وبرنامجك محفوظ في هذا المتصفح."),
          note('bug', "الخطأ ليس فشلًا. اقرأ **السطر الأخير** من الرسالة: فيه اسم المشكلة (`NameError` و`TypeError`…)، ورقم السطر يدلّ على مكانها."),
          teacher("توقيت مقترح (1h30): تمارين ★ في أول 30 دقيقة، و★★ في الأربعين دقيقة التالية، و★★★ في النهاية أو في المنزل.",
                  "التمرين 11 يقدّم `.split()` (لم يُدرس في الحصص): اشرحه في دقيقة إن لزم. لا يحتاج أي تمرين إلى `if`.")
        ]}
      ]},

      {title: "المستوى ★ · فكرة واحدة في كل مرة", steps: [
        {title: "الحساب بالأعداد العشرية", blocks: [
          exercise({title: "الطريق إلى نواذيبو", level: 1,
            task: ["أربعة أصدقاء يسافرون بالسيارة من نواكشوط إلى نواذيبو: **470 كم**. تستهلك السيارة **7 لترات لكل 100 كم**، وثمن اللتر **49.6 أوقية**.",
                   "احسب `litres` (الوقود اللازم للرحلة)، و`cost` (الثمن الكلي)، و`per_person` (يدفع كل صديق الحصة نفسها).",
                   "اعرض الحصة **برقمين بعد الفاصلة**، مثل: `يدفع كل صديق 123.45 MRU`"],
            starter: "distance = 470        # km\nconsumption = 7       # لتر لكل 100 كم\nprice = 49.6          # أوقية للتر\nfriends = 4\n",
            check: py`
              check(abs(litres - 32.9) < 1e-6, "litres يساوي 32.9 (‏7 لترات لكل 100 كم)")
              check(abs(cost - 1631.84) < 1e-6, "cost يساوي 1631.84")
              check(abs(per_person - 407.96) < 1e-6, "per_person يساوي 407.96")
              check("407.96" in OUTPUT, "الحصة معروضة برقمين بعد الفاصلة: 407.96")`,
            hint: "«لكل 100 كم» يعني: اضرب في الاستهلاك ثم اقسم على 100. بعد ذلك اللترات × الثمن، ثم ÷ عدد الأصدقاء. في f-string، ‏`{per_person:.2f}` يعطي رقمين بعد الفاصلة.",
            solution: py`
              distance = 470
              consumption = 7
              price = 49.6
              friends = 4
              litres = distance * consumption / 100
              cost = litres * price
              per_person = cost / friends
              print(f"يدفع كل صديق {per_person:.2f} MRU")`})
        ]},
        {title: "البايتات والأحجام (الحصة 1)", blocks: [
          exercise({title: "كم صورة تتسع لها ذاكرة USB؟", level: 1,
            task: ["تتسع ذاكرة USB لـ **16 جيغابايت**. حجم صورة الهاتف **3 ميغابايت**. تذكّر الحصة 1: **1 جيغابايت = 1024 ميغابايت**.",
                   "احسب `total_mb` (حجم الذاكرة بالميغابايت)، و`photos` (عدد الصور **الكاملة** التي تتسع لها)، و`left_mb` (الميغابايت المتبقية).",
                   "لا تكتب النتائج بنفسك: بايثون يحسبها باستعمال `//` و`%`. ثم اعرضها."],
            starter: "key_gb = 16\nphoto_mb = 3\n",
            check: py`
              check(total_mb == 16384, "total_mb يساوي 16384 (16 × 1024)")
              check(photos == 5461, "photos يساوي 5461")
              check(left_mb == 1, "left_mb يساوي 1")
              check("16384" not in CODE and "5461" not in CODE, "النتائج يحسبها بايثون ولم تُكتب يدويًا")
              check("//" in CODE and "%" in CODE, "استعملت // و%")`,
            hint: "أولًا `total_mb = key_gb * 1024`. ثم `//` يعطي عدد الصور الكاملة، و`%` يعطي الباقي.",
            solution: py`
              key_gb = 16
              photo_mb = 3
              total_mb = key_gb * 1024
              photos = total_mb // photo_mb
              left_mb = total_mb % photo_mb
              print(total_mb, "ميغابايت")
              print(f"{photos} صورة, {left_mb} ميغابايت متبقية")`})
        ]},
        {title: "القسمة الصحيحة والباقي", blocks: [
          exercise({title: "إرجاع الباقي بأقل عدد من الأوراق النقدية", level: 1,
            task: ["يجب على متجر أن يُرجع `amount` أوقية بأوراق نقدية من فئة **1000 و500 و200 و100**، بدءًا دائمًا بالورقة الأكبر.",
                   "احسب `n1000` و`n500` و`n200` و`n100` (عدد الأوراق من كل فئة) و`rest` (ما بقي ليُرجع قطعًا نقدية).",
                   "يجب أن يعمل برنامجك مع **أي** مبلغ: سيختبره المصحّح أيضًا بمبلغ آخر. استعمل فقط `//` و`%`."],
            starter: "amount = 2780\n",
            check: py`
              check([n1000, n500, n200, n100] == [2, 1, 1, 0], "2780 أوقية = 2 × 1000، 1 × 500، 1 × 200، 0 × 100")
              check(rest == 80, "rest يساوي 80")
              other = {"print": lambda *a, **k: None}
              try:
                  exec(CODE.replace("2780", "3950", 1), other)
                  same = [other.get(k) for k in ("n1000", "n500", "n200", "n100", "rest")] == [3, 1, 2, 0, 50]
              except Exception:
                  same = False
              check(same, "مع amount = 3950 يجد برنامجك أيضًا 3 × 1000، 1 × 500، 2 × 200، 0 × 100 والباقي 50")`,
            hint: "`amount // 1000` هو عدد أوراق 1000. و`amount % 1000` هو ما بقي: أكمل به لأوراق 500، وهكذا.",
            explain: "يمكن إعادة استعمال المتغير نفسه: `amount = amount % 1000` يحتفظ بالباقي فقط. فكرة «اقسم، احتفظ بالباقي، أكمل» تُستعمل في كل مكان: الثواني ← الساعات والدقائق، السنتيمترات ← الأمتار…",
            solution: py`
              amount = 2780
              n1000 = amount // 1000
              amount = amount % 1000
              n500 = amount // 500
              amount = amount % 500
              n200 = amount // 200
              amount = amount % 200
              n100 = amount // 100
              rest = amount % 100
              print(n1000, "x 1000,", n500, "x 500,", n200, "x 200,", n100, "x 100")
              print("القطع النقدية:", rest, "MRU")`})
        ]},
        {title: "الحروف أعداد (الحصة 1)", blocks: [
          exercise({title: "الحرف P بالنظام الثنائي", level: 1,
            task: ["رأيت في الحصة 1 أن كل حرف يُحفظ على شكل **عدد**، وكل عدد على شكل **بتات**.",
                   "للحرف الموجود في `letter`، احسب `code` (عدده باستعمال `ord`)، و`bits` (هذا العدد بالنظام الثنائي **بدون** `0b` في البداية)، و`size` (عدد البتات).",
                   "اعرض سطرًا واحدًا، مثل: `A → 65 → 1000001 (7 بت)`"],
            starter: "letter = \"P\"\n",
            check: py`
              check(code == 80, "code يساوي 80 (‏ord يعطي عدد الحرف)")
              check(bits == "1010000", "bits يساوي \"1010000\" بدون 0b")
              check(size == 7, "size يساوي 7")
              check("1010000" in OUTPUT and "0b" not in OUTPUT, "العدد الثنائي معروض بدون 0b")
              check("1010000" not in CODE, "bits يحسبه بايثون ولم يُكتب يدويًا")`,
            hint: "`bin(80)` يعطي **النص** `\"0b1010000\"`. الشريحة `[2:]` تحتفظ بكل شيء ابتداءً من الموضع 2، أي تحذف أول حرفين. و`len` يعدّ البتات.",
            explain: "جرّب حروفًا أخرى: `\"a\"` ‏(97) ليس `\"A\"` ‏(65). بالنسبة للحاسوب، الحروف الصغيرة والكبيرة أعداد مختلفة: لهذا `\"Nouakchott\" == \"nouakchott\"` يساوي False.",
            solution: py`
              letter = "P"
              code = ord(letter)
              bits = bin(code)[2:]
              size = len(bits)
              print(f"{letter} → {code} → {bits} ({size} بت)")`})
        ]},
        {title: "تنظيف النصوص وf-strings ‏(الحصة 3)", blocks: [
          exercise({title: "بطاقة تلميذ نظيفة", level: 1,
            task: ["مُلئت استمارة تسجيل على عجل: القيم الثلاث أدناه **نصوص**، فيها مسافات زائدة وحروف كبيرة في غير موضعها.",
                   "أنشئ `first_name` (الحرف الأول كبير والباقي صغير)، و`last_name` (كله بحروف كبيرة)، و`age`: العمر في 2026 على شكل **عدد**.",
                   "اعرض البطاقة في سطر واحد: `البطاقة: Fatimetou SIDI، العمر 17 سنة`"],
            starter: "first = \"  fATIMETOU \"\nlast = \"sidi   \"\nbirth = \" 2009 \"\n",
            check: py`
              check(first_name == "Fatimetou", "first_name يساوي \"Fatimetou\" (بلا مسافات، وF وحده كبير)")
              check(last_name == "SIDI", "last_name يساوي \"SIDI\"")
              check(type(age) == int and age == 17, "age هو العدد 17 (int) وليس النص \"17\"")
              check("Fatimetou SIDI" in OUTPUT and "17" in OUTPUT, "البطاقة معروضة: Fatimetou SIDI، ‏17…")`,
            hint: "يمكن تسلسل الطرائق: `first.strip().title()`. للعمر، حوّل النص بـ `int(...)` قبل الطرح.",
            solution: py`
              first = "  fATIMETOU "
              last = "sidi   "
              birth = " 2009 "
              first_name = first.strip().title()
              last_name = last.strip().upper()
              age = 2026 - int(birth.strip())
              print(f"البطاقة: {first_name} {last_name}، العمر {age} سنة")`})
        ]}
      ]},

      {title: "المستوى ★★ · فكرتان معًا", steps: [
        {title: "تقطيع النصوص واستبدالها", blocks: [
          exercise({title: "تنسيق رقم هاتف", level: 2,
            task: ["نُسخ رقم هاتف مع مسافات ورمز البلد `+222`: إنه في `raw`.",
                   "أنشئ `digits` (الأرقام فقط: بلا مسافات وبلا `+`)، ثم `local` (الأرقام الثمانية **بعد** رمز البلد `222`)، ثم `pretty`: الرقم المحلي مكتوبًا أزواجًا، مثل `12 34 56 78`.",
                   "اعرض `pretty`. يجب أن يبنيه بايثون: لا تكتب الرقم بنفسك."],
            starter: "raw = \" +222 36 45 12 78 \"\n",
            check: py`
              check(digits == "22236451278", "digits يساوي \"22236451278\" (بلا مسافات وبلا +)")
              check(local == "36451278", "local يساوي \"36451278\" (الأرقام الثمانية بعد 222)")
              check(pretty == "36 45 12 78", "pretty يساوي \"36 45 12 78\"")
              check("36451278" not in CODE and "36 45 12 78" not in CODE.replace(raw, ""), "الرقم مبني بالشرائح ولم يُكتب يدويًا")
              check("36 45 12 78" in OUTPUT, "pretty معروض")`,
            hint: "`.replace(\" \", \"\")` يحذف كل المسافات. رمز البلد من 3 أرقام، لذلك يبدأ الرقم المحلي من الموضع 3: `digits[3:]`. ولـ `pretty` اجمع 4 شرائح من رقمين بينها `\" \"`.",
            solution: py`
              raw = " +222 36 45 12 78 "
              digits = raw.replace(" ", "").replace("+", "")
              local = digits[3:]
              pretty = local[0:2] + " " + local[2:4] + " " + local[4:6] + " " + local[6:8]
              print(pretty)`})
        ]},
        {title: "الحروف والبايتات في حلقة", blocks: [
          exercise({title: "لماذا النص العربي أثقل؟", level: 2,
            task: ["الحصة 1: `len(word)` يعدّ **الحروف**، أما `len(word.encode(\"utf-8\"))` فيعدّ **البايتات**. الحرف اللاتيني يأخذ بايتًا واحدًا؛ و`é` والحرف العربي يأخذان بايتين.",
                   "باستعمال حلقة `for`، اعرض سطرًا لكل كلمة، مثل: `été: 3 حروف، 5 بايت`",
                   "اجمعها في `total_chars` و`total_bytes`، واعرض المجموعين في النهاية."],
            starter: "words = [\"Python\", \"café\", \"مرحبا\", \"Nouakchott\"]\ntotal_chars = 0\ntotal_bytes = 0\n",
            check: py`
              check("for " in CODE, "استعملت حلقة for")
              lines = OUTPUT.split("\n")
              ok = True
              for w in ["Python", "café", "مرحبا", "Nouakchott"]:
                  ok = ok and any(w in l and str(len(w)) in l and str(len(w.encode("utf-8"))) in l for l in lines)
              check(ok, "سطر لكل كلمة، مع عدد حروفها وبايتاتها")
              check(total_chars == 25, "total_chars يساوي 25")
              check(total_bytes == 31, "total_bytes يساوي 31")`,
            hint: "داخل الحلقة، احسب العددين لكلمة **واحدة**، واعرضهما، ثم أضفهما إلى المجموعين. المجموعان يُنشآن **قبل** الحلقة.",
            explain: "`مرحبا` فيها 5 حروف لكن 10 بايتات. لهذا يكون ملف النص العربي أكبر بنحو الضعف من ملف فيه العدد نفسه من الحروف اللاتينية.",
            solution: py`
              words = ["Python", "café", "مرحبا", "Nouakchott"]
              total_chars = 0
              total_bytes = 0
              for word in words:
                  n_chars = len(word)
                  n_bytes = len(word.encode("utf-8"))
                  print(f"{word}: {n_chars} حروف، {n_bytes} بايت")
                  total_chars = total_chars + n_chars
                  total_bytes = total_bytes + n_bytes
              print("المجموع:", total_chars, "حروف,", total_bytes, "بايت")`})
        ]},
        {title: "بناء نص داخل حلقة", blocks: [
          exercise({title: "رمز سرّي", level: 2,
            task: ["طريقة قديمة جدًا لإخفاء كلمة: استبدال كل حرف **بالحرف الذي يليه** في الأبجدية (A ← B، ‏B ← C…). مع `ord` و`chr` الأمر سهل: `chr(ord(\"A\") + 1)` يساوي `\"B\"`.",
                   "باستعمال حلقة `for` على `word`، ابنِ `secret`: يبدأ نصًا فارغًا `\"\"` ويُضاف إليه حرف في كل دورة. ثم اعرضه.",
                   "ثم فُكّ الرمز: ابنِ `back` انطلاقًا من `secret` بالإزاحة المعاكسة. يجب أن يعيد `back` الكلمة الأصلية."],
            starter: "word = \"HAL\"\nsecret = \"\"\n",
            check: py`
              check("for " in CODE, "استعملت حلقة for")
              check(secret == "IBM", "secret يساوي \"IBM\"")
              check(back == "HAL", "back يعيد \"HAL\"")
              check("IBM" not in CODE, "secret مبني بالحلقة ولم يُكتب يدويًا")`,
            hint: "مُراكِم، لكن بالنص: `secret = secret + chr(ord(letter) + 1)`. لـ `back` ابدأ من جديد من `\"\"` واستعمل `- 1`.",
            explain: "HAL هو الحاسوب في فيلم شهير من سنة 1968. أزِح كل حرف بمرتبة واحدة فتحصل على IBM. وقد قال المؤلف دائمًا إنها مصادفة!",
            solution: py`
              word = "HAL"
              secret = ""
              for letter in word:
                  secret = secret + chr(ord(letter) + 1)
              print(secret)
              back = ""
              for letter in secret:
                  back = back + chr(ord(letter) - 1)
              print(back)`})
        ]},
        {title: "التجميع داخل قائمة", blocks: [
          exercise({title: "أسبوع من المبيعات", level: 2,
            task: ["سجّل متجر صغير مبيعاته (بالأوقية) لأيام الأسبوع السبعة.",
                   "ابنِ القائمة `running`: المجموع **منذ اليوم الأول**، يومًا بعد يوم. القيمة الأولى 120، والثانية 120 + 95 = 215، وهكذا.",
                   "اعرض سطرًا لكل يوم، مثل: `اليوم 2: بيع 95، المجموع 215`"],
            starter: "sales = [120, 95, 143, 80, 210, 175, 60]\nrunning = []\ntotal = 0\n",
            check: py`
              check(running == [120, 215, 358, 438, 648, 823, 883], "running يساوي [120, 215, 358, 438, 648, 823, 883]")
              check("for " in CODE and "append" in CODE, "القائمة تُملأ بحلقة for مع append")
              check(all(str(t) in OUTPUT for t in [215, 358, 438, 648, 823, 883]), "مجموع كل يوم معروض")`,
            hint: "شيئان يتغيران في كل دورة: `total` يكبر، ثم تضيفه إلى `running` بـ `append`. ‏`range(len(sales))` يعطي المواضع 0…6؛ ورقم اليوم هو `i + 1`.",
            explain: "هذا «المجموع التراكمي» يُستعمل كثيرًا في تحليل البيانات. في الحصة 10 سيقوم به pandas بكلمة واحدة: `.cumsum()`.",
            solution: py`
              sales = [120, 95, 143, 80, 210, 175, 60]
              running = []
              total = 0
              for i in range(len(sales)):
                  total = total + sales[i]
                  running.append(total)
                  print(f"اليوم {i + 1}: بيع {sales[i]}، المجموع {total}")
              print(running)`})
        ]},
        {title: "الإحصاء بالقوائم", blocks: [
          exercise({title: "المتوسط والوسيط والمدى", level: 2,
            task: ["علامات مجموعة من 7 تلاميذ موجودة في `grades`. احسب:",
                   "- `average`: المتوسط؛",
                   "- `median`: القيمة التي في **الوسط** بعد ترتيب العلامات (مع 7 قيم تكون في الموضع `7 // 2`)؛",
                   "- `spread`: أعلى علامة ناقص أدنى علامة.",
                   "اعرض: `المتوسط: … / الوسيط: … / المدى: …` مع تقريب المتوسط إلى رقمين بعد الفاصلة."],
            starter: "grades = [12, 8.5, 15, 10, 17, 9, 13.5]\n",
            check: py`
              check(abs(average - 85 / 7) < 1e-9, "average يساوي 85 / 7 (حوالي 12.14)")
              check(median == 12, "median يساوي 12 (وسط العلامات المرتبة)")
              check(spread == 8.5, "spread يساوي 8.5 (17 − 8.5)")
              check("12.14" in OUTPUT, "المتوسط معروض برقمين بعد الفاصلة: 12.14")
              check("sorted(" in CODE or ".sort(" in CODE, "العلامات مرتبة بـ sorted()")`,
            hint: "`sorted(grades)` يعطي قائمة **جديدة** مرتبة. عنصرها الأوسط: `ordered[len(ordered) // 2]`. و`max` و`min` يعطيان الطرفين.",
            explain: "لماذا الوسيط؟ علامة سيئة جدًا أو ممتازة جدًا تؤثر كثيرًا في المتوسط، لكنها بالكاد تحرّك الوسيط. لذلك ينظر المحللون دائمًا إلى الاثنين.",
            solution: py`
              grades = [12, 8.5, 15, 10, 17, 9, 13.5]
              average = sum(grades) / len(grades)
              ordered = sorted(grades)
              median = ordered[len(ordered) // 2]
              spread = max(grades) - min(grades)
              print(f"المتوسط: {average:.2f} / الوسيط: {median} / المدى: {spread}")`})
        ]}
      ]},

      {title: "المستوى ★★★ · برامج حقيقية صغيرة", steps: [
        {title: "حلقة داخل حلقة، و split() ‏(جديد)", blocks: [
          exercise({title: "اختصارات الحاسوب", level: 3,
            task: ["**أداة جديدة:** `text.split()` يقطع النص عند المسافات ويعطي **قائمة** من الكلمات: `\"central processing unit\".split()` يعطي `[\"central\", \"processing\", \"unit\"]`.",
                   "لكل مصطلح في `terms` (كلمات من عالم الحاسوب، بالإنجليزية)، ابنِ اختصاره: الحرف الأول من كل كلمة، بحرف كبير. ثم أضفه إلى القائمة `acronyms`.",
                   "اعرض كل اختصار مثل: `CPU = central processing unit`"],
            starter: "terms = [\"central processing unit\", \"random access memory\", \"solid state drive\",\n         \"universal serial bus\", \"graphics processing unit\"]\nacronyms = []\n",
            check: py`
              check(".split()" in CODE, "استعملت ‎.split()")
              check(acronyms == ["CPU", "RAM", "SSD", "USB", "GPU"], "acronyms يساوي [\"CPU\", \"RAM\", \"SSD\", \"USB\", \"GPU\"]")
              check(all(a not in CODE for a in ["CPU", "RAM", "SSD", "USB", "GPU"]), "الاختصارات مبنية بالحلقات ولم تُكتب يدويًا")
              check("GPU = graphics processing unit" in OUTPUT, "كل اختصار معروض، مثل GPU = graphics processing unit")`,
            hint: "حلقتان، إحداهما داخل الأخرى: الخارجية تمرّ على المصطلحات، والداخلية على كلمات مصطلح **واحد**. ابدأ كل مصطلح بـ `short = \"\"`. و`word[0]` هو الحرف الأول.",
            explain: "انظر إلى الإزاحة: `short = \"\"` و`acronyms.append(short)` في الحلقة الخارجية (مرة لكل مصطلح)؛ أما `short = short + …` ففي الحلقة الداخلية (مرة لكل كلمة).",
            solution: py`
              terms = ["central processing unit", "random access memory", "solid state drive",
                       "universal serial bus", "graphics processing unit"]
              acronyms = []
              for term in terms:
                  short = ""
                  for word in term.split():
                      short = short + word[0].upper()
                  acronyms.append(short)
                  print(short, "=", term)`})
        ]},
        {title: "تكرار النص: رسم بياني من #", blocks: [
          exercise({title: "مخطط أعمدة بدون مكتبة", level: 3,
            task: ["قبل الرسوم البيانية الحقيقية (الحصة 14)، يمكنك أن ترسم واحدًا بالنص: `\"#\" * 5` يعطي `#####`.",
                   "لكل سنة، اعرض عمودًا فيه **علامة `#` واحدة لكل نقطة مئوية** من نسبة النجاح في الباكالوريا (مقرّبة بـ `round()`)، ثم النسبة، مثل: `2014 | ######## 8.1`",
                   "تحت الرسم، احسب `average` (متوسط النسبة) واعرضه **برقم واحد بعد الفاصلة**."],
            starter: "years = [2019, 2020, 2021, 2022, 2023, 2024, 2025]\nrates = [7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]   # نسب النجاح الحقيقية في الباكالوريا، بالنسبة المئوية\n",
            check: py`
              lines = OUTPUT.split("\n")
              ok = True
              for y, r in zip([2019, 2020, 2021, 2022, 2023, 2024, 2025], [7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]):
                  ok = ok and any(l.startswith(str(y)) and l.count("#") == round(r) for l in lines)
              check(ok, "سطر لكل سنة يبدأ بالسنة، وفيه round(rate) من علامات # (‏2024: ‏22)")
              check("zip(" in CODE or "range(" in CODE, "القائمتان تُقرآن معًا في حلقة")
              check(abs(average - 97.7 / 7) < 1e-9, "average هو متوسط النسب السبع")
              check("14.0" in OUTPUT, "المتوسط معروض برقم واحد بعد الفاصلة: 14.0")`,
            hint: "`for year, rate in zip(years, rates):` يعطي القيمتين معًا. ‏`\"#\" * round(rate)` هو العمود. ولرقم واحد بعد الفاصلة: `{average:.1f}`.",
            explain: "هل لاحظت سنة 2020؟ `round(14.5)` يعطي **14** لا 15: بايثون يقرّب ‎.5 بالضبط إلى أقرب عدد **زوجي**. من المفيد معرفة ذلك قبل تقريب البيانات.",
            solution: py`
              years = [2019, 2020, 2021, 2022, 2023, 2024, 2025]
              rates = [7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]
              for year, rate in zip(years, rates):
                  bar = "#" * round(rate)
                  print(f"{year} | {bar} {rate}")
              average = sum(rates) / len(rates)
              print(f"المتوسط: {average:.1f} %")`})
        ]},
        {title: "قائمتان معًا: بيانات الباكالوريا الحقيقية", blocks: [
          exercise({title: "إحدى عشرة سنة من الباكالوريا الموريتانية", level: 3,
            task: ["هذه هي النتائج **الحقيقية** للباكالوريا من 2015 إلى 2025: عدد المترشحين وعدد الناجحين.",
                   "1. ابنِ `rates`: نسبة النجاح لكل سنة بالمئة، مقرّبة إلى **رقم واحد بعد الفاصلة** بـ `round(x, 1)`.",
                   "2. ابنِ `changes`: ابتداءً من 2016، النسبة ناقص نسبة السنة السابقة، مقرّبة إلى رقم واحد بعد الفاصلة. (‏2016: ‏5.9 − 7.5 = −1.6، إذن في `changes` عشر قيم.)",
                   "3. احسب `best_jump` (أكبر ارتفاع في سنة واحدة) و`total_admitted` (كل الناجحين في السنوات الإحدى عشرة)، واعرض سطرًا لكل سنة مع هاتين النتيجتين."],
            starter: "years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]\ncandidates = [41986, 45026, 49993, 50045, 44717, 49755, 46587, 47251, 44861, 47217, 53148]\nadmitted = [3134, 2667, 3975, 6445, 3245, 7200, 3742, 5655, 6735, 10422, 10002]\n",
            check: py`
              want_rates = [7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]
              want_changes = [-1.6, 2.1, 4.9, -5.6, 7.2, -6.5, 4.0, 3.0, 7.1, -3.3]
              check(len(rates) == 11 and all(abs(x - y) < 1e-6 for x, y in zip(rates, want_rates)), "في rates إحدى عشرة قيمة: 7.5، 5.9، 8.0 … 18.8")
              check(len(changes) == 10 and all(abs(x - y) < 1e-6 for x, y in zip(changes, want_changes)), "في changes عشر قيم: -1.6، 2.1، 4.9 … -3.3")
              check(abs(best_jump - 7.2) < 1e-6, "best_jump يساوي 7.2 (من 2019 إلى 2020)")
              check(total_admitted == 63222, "total_admitted يساوي 63222")
              check("22.1" not in CODE and "63222" not in CODE, "النتائج محسوبة ولم تُكتب يدويًا")`,
            hint: "النسب: حلقة على `zip(candidates, admitted)`. التغيرات: حلقة على **المواضع** `range(1, len(rates))` بمقارنة `rates[i]` مع `rates[i - 1]`. ثم `max` و`sum`.",
            explain: "النسب التي حسبتها هي بالضبط النسب الرسمية في `bac.csv`. في الحصة 10 ستفعل كل هذا بـ pandas في ثلاثة أسطر؛ والآن تعرف ما يفعله pandas من الداخل.",
            solution: py`
              years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
              candidates = [41986, 45026, 49993, 50045, 44717, 49755, 46587, 47251, 44861, 47217, 53148]
              admitted = [3134, 2667, 3975, 6445, 3245, 7200, 3742, 5655, 6735, 10422, 10002]

              rates = []
              for c, a in zip(candidates, admitted):
                  rates.append(round(a / c * 100, 1))

              changes = []
              for i in range(1, len(rates)):
                  changes.append(round(rates[i] - rates[i - 1], 1))

              best_jump = max(changes)
              total_admitted = sum(admitted)

              for i in range(len(years)):
                  print(f"{years[i]}: {rates[i]} %")
              print("أكبر ارتفاع في سنة واحدة:", best_jump, "نقطة")
              print("الناجحون 2015–2025:", total_admitted)`})
        ]},
        {title: "input() داخل حلقة: التحدي الأخير", blocks: [
          exercise({title: "آلة صندوق المحاسبة", level: 3,
            task: ["اكتب آلة محاسبة صغيرة. تسأل أولًا عن **عدد** المنتجات المختلفة التي اشتُريت. ثم تسأل لكل منتج عن **اسمه** و**ثمنه** و**الكمية**.",
                   "لكل منتج، اعرض سطرًا مثل `2 x أرز بسعر 45.0 = 90.0 MRU`. وفي النهاية اعرض عدد القطع والمجموع، مثل `عدد القطع: 9` و`المجموع: 123.00 MRU`.",
                   "احفظ الثمن الكلي في `total` وعدد القطع في `items`. يجيب المصحّح: `3`، ثم `خبز`، `20`، `4`، ثم `حليب`، `35`، `2`، ثم `شاي`، `150`، `1`."],
            inputs: ["3", "خبز", "20", "4", "حليب", "35", "2", "شاي", "150", "1"],
            starter: "n = int(input(\"كم عدد المنتجات؟ \"))\ntotal = 0\nitems = 0\n",
            check: py`
              check(CODE.count("input(") >= 4 and "for " in CODE, "الأسئلة تُطرح داخل حلقة for")
              check(items == 7, "items يساوي 7 (‏4 + 2 + 1)")
              check(abs(total - 300) < 1e-9, "total يساوي 300 (‏80 + 70 + 150)")
              check("300.00" in OUTPUT, "المجموع معروض برقمين بعد الفاصلة: 300.00")
              check(all(x in OUTPUT for x in ["80.0", "70.0", "150.0"]), "سطر لكل منتج: 80.0 و70.0 و150.0")`,
            hint: "`for i in range(n):` يكرر الأسئلة n مرة. ‏`input` يعطي دائمًا **نصًا**: حوّل الثمن بـ `float(...)` والكمية بـ `int(...)`. مُراكِمان: `total` و`items`.",
            solution: py`
              n = int(input("كم عدد المنتجات؟ "))
              total = 0
              items = 0
              for i in range(n):
                  name = input("الاسم؟ ")
                  price = float(input("الثمن؟ "))
                  qty = int(input("الكمية؟ "))
                  line = price * qty
                  print(f"{qty} x {name} بسعر {price} = {line} MRU")
                  total = total + line
                  items = items + qty
              print(f"عدد القطع: {items}")
              print(f"المجموع: {total:.2f} MRU")`})
        ]}
      ]},

      {title: "الحصيلة", steps: [
        {title: "كيف سارت الأمور؟", blocks: [
          text("- أنجزت التمارين **1–5**: تتقن القيم والحساب وتنظيف النصوص.",
               "- أنجزت التمارين **6–10**: تعرف كيف تجمع بين النصوص والقوائم والحلقات.",
               "- أنجزت التمارين **11–14**: تستطيع منذ الآن كتابة برامج حقيقية صغيرة. أحسنت!"),
          note('ele', "لم تُنهِ؟ أكمل في المنزل: برنامجك يبقى محفوظًا. اقرأ التلميحات قبل الحلول.")
        ]}
      ]}
    ]
  });
})();
