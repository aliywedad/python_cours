/* TP 1 · Values, text, lists and loops — English */
(function () {
  const {text, exercise, note, teacher, py} = B;

  Course.session({
    id: 'tp1',
    intro: "No new lesson today: **14 problems** to solve on your own, from easy to hard, on classes 1, 2, 3 and 5. The computer checks every answer.",
    goals: ["use variables, operators (`//`, `%`, `**`) and types without help", "clean, cut and build text, and print it with f-strings", "read values with `input()` and convert them", "go through lists with `for`, and compute totals, lists and statistics with accumulators"],
    parts: [
      {title: "Before you start", steps: [
        {title: "How this TP works", blocks: [
          text("This TP has **14 exercises**, from easy to hard:",
               "- ★ exercises 1–5: one idea at a time",
               "- ★★ exercises 6–10: two ideas together",
               "- ★★★ exercises 11–14: small real programs",
               "For each exercise: read the task, write your code, press **▶ Run** to test it, then **Check**. The checklist tells you what is right and what is still missing."),
          note('ele', "Stuck? Press **Hint**. After 2 failed checks, you can show the solution. Try first: you learn by searching, not by reading the answer.",
                    "The menu at the bottom of the screen jumps straight to any exercise. Your code is saved in this browser."),
          note('bug', "An error is not a failure. Read the **last line** of the message: it names the problem (`NameError`, `TypeError`…), and the line number shows where."),
          teacher("Suggested timing (1h30): ★ in the first 30 min, ★★ in the next 40 min, ★★★ at the end or as homework.",
                  "Exercise 11 introduces `.split()` (not seen in class): explain it in one minute if needed. No exercise needs `if`.")
        ]}
      ]},

      {title: "Level ★ · One idea at a time", steps: [
        {title: "Calculating with decimals", blocks: [
          exercise({title: "The road to Nouadhibou", level: 1,
            task: ["Four friends drive from Nouakchott to Nouadhibou: **470 km**. The car uses **7 litres per 100 km**, and one litre costs **49.6 MRU**.",
                   "Compute `litres` (the fuel for the trip), `cost` (the total price) and `per_person` (each friend pays the same share).",
                   "Print the share with **2 decimals**, like: `Each friend pays 123.45 MRU`"],
            starter: "distance = 470        # km\nconsumption = 7       # litres per 100 km\nprice = 49.6          # MRU per litre\nfriends = 4\n",
            check: py`
              check(abs(litres - 32.9) < 1e-6, "litres is 32.9 (7 litres for each 100 km)")
              check(abs(cost - 1631.84) < 1e-6, "cost is 1631.84")
              check(abs(per_person - 407.96) < 1e-6, "per_person is 407.96")
              check("407.96" in OUTPUT, "The share is printed with 2 decimals: 407.96")`,
            hint: "\"Per 100 km\" means: multiply by the consumption, then divide by 100. Then litres × price, then ÷ friends. In an f-string, `{per_person:.2f}` gives 2 decimals.",
            solution: py`
              distance = 470
              consumption = 7
              price = 49.6
              friends = 4
              litres = distance * consumption / 100
              cost = litres * price
              per_person = cost / friends
              print(f"Each friend pays {per_person:.2f} MRU")`})
        ]},
        {title: "Bytes and sizes (class 1)", blocks: [
          exercise({title: "How many photos fit on a USB key?", level: 1,
            task: ["A USB key holds **16 GB**. A phone photo weighs **3 MB**. Remember class 1: **1 GB = 1024 MB**.",
                   "Compute `total_mb` (the size of the key in MB), `photos` (how many **whole** photos fit) and `left_mb` (the MB left over).",
                   "Do not type the results yourself: Python calculates them, with `//` and `%`. Then print them."],
            starter: "key_gb = 16\nphoto_mb = 3\n",
            check: py`
              check(total_mb == 16384, "total_mb is 16384 (16 × 1024)")
              check(photos == 5461, "photos is 5461")
              check(left_mb == 1, "left_mb is 1")
              check("16384" not in CODE and "5461" not in CODE, "The results are calculated by Python, not typed")
              check("//" in CODE and "%" in CODE, "You used // and %")`,
            hint: "First `total_mb = key_gb * 1024`. Then `//` gives the number of whole photos, and `%` gives what is left.",
            solution: py`
              key_gb = 16
              photo_mb = 3
              total_mb = key_gb * 1024
              photos = total_mb // photo_mb
              left_mb = total_mb % photo_mb
              print(total_mb, "MB")
              print(f"{photos} photos, {left_mb} MB left")`})
        ]},
        {title: "Whole division and remainder", blocks: [
          exercise({title: "Give change with the fewest notes", level: 1,
            task: ["A shop must give back `amount` MRU with notes of **1000, 500, 200 and 100**, always the biggest note first.",
                   "Compute `n1000`, `n500`, `n200`, `n100` (how many notes of each kind) and `rest` (what is still to give in coins).",
                   "Your code must work for **any** amount: the checker will also test it with another amount. Use only `//` and `%`."],
            starter: "amount = 2780\n",
            check: py`
              check([n1000, n500, n200, n100] == [2, 1, 1, 0], "2780 MRU = 2 × 1000, 1 × 500, 1 × 200, 0 × 100")
              check(rest == 80, "rest is 80")
              other = {"print": lambda *a, **k: None}
              try:
                  exec(CODE.replace("2780", "3950", 1), other)
                  same = [other.get(k) for k in ("n1000", "n500", "n200", "n100", "rest")] == [3, 1, 2, 0, 50]
              except Exception:
                  same = False
              check(same, "With amount = 3950 your code also finds 3 × 1000, 1 × 500, 2 × 200, 0 × 100 and 50 left")`,
            hint: "`amount // 1000` is the number of 1000 notes. `amount % 1000` is what is left to give: continue with it for the 500 notes, and so on.",
            explain: "You can reuse the same variable: `amount = amount % 1000` keeps only what is left. This \"divide, keep the rest, continue\" idea is used everywhere: seconds → hours/minutes, centimetres → metres…",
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
              print("Coins:", rest, "MRU")`})
        ]},
        {title: "Letters are numbers (class 1)", blocks: [
          exercise({title: "The letter P in binary", level: 1,
            task: ["In class 1 you saw that every character is stored as a **number**, and every number as **bits**.",
                   "For the letter in `letter`, compute `code` (its number, with `ord`), `bits` (that number in binary, **without** the `0b` at the start) and `size` (how many bits).",
                   "Print one line, like: `A → 65 → 1000001 (7 bits)`"],
            starter: "letter = \"P\"\n",
            check: py`
              check(code == 80, "code is 80 (ord gives the number of the letter)")
              check(bits == "1010000", "bits is \"1010000\", without 0b")
              check(size == 7, "size is 7")
              check("1010000" in OUTPUT and "0b" not in OUTPUT, "The binary number is printed without 0b")
              check("1010000" not in CODE, "bits is calculated by Python, not typed")`,
            hint: "`bin(80)` gives the **text** `\"0b1010000\"`. A slice `[2:]` keeps everything from position 2, so it removes the first 2 characters. `len` counts the bits.",
            explain: "Try other letters: `\"a\"` (97) is not `\"A\"` (65). For the computer, small and capital letters are different numbers: that is why `\"Nouakchott\" == \"nouakchott\"` is False.",
            solution: py`
              letter = "P"
              code = ord(letter)
              bits = bin(code)[2:]
              size = len(bits)
              print(f"{letter} → {code} → {bits} ({size} bits)")`})
        ]},
        {title: "Cleaning text and f-strings (class 3)", blocks: [
          exercise({title: "A clean student card", level: 1,
            task: ["A registration form was filled in a hurry: the three values below are **text**, with extra spaces and wrong capitals.",
                   "Create `first_name` (capital first letter, the rest small), `last_name` (all in CAPITALS) and `age`: the age in 2026, as a **number**.",
                   "Print the card on one line: `Card: Fatimetou SIDI, 17 years old`"],
            starter: "first = \"  fATIMETOU \"\nlast = \"sidi   \"\nbirth = \" 2009 \"\n",
            check: py`
              check(first_name == "Fatimetou", "first_name is \"Fatimetou\" (no spaces, capital F only)")
              check(last_name == "SIDI", "last_name is \"SIDI\"")
              check(type(age) == int and age == 17, "age is the number 17 (int), not the text \"17\"")
              check("Fatimetou SIDI" in OUTPUT and "17" in OUTPUT, "The card is printed: Fatimetou SIDI, 17…")`,
            hint: "Methods can be chained: `first.strip().title()`. For the age, convert the text with `int(...)` before subtracting.",
            solution: py`
              first = "  fATIMETOU "
              last = "sidi   "
              birth = " 2009 "
              first_name = first.strip().title()
              last_name = last.strip().upper()
              age = 2026 - int(birth.strip())
              print(f"Card: {first_name} {last_name}, {age} years old")`})
        ]}
      ]},

      {title: "Level ★★ · Two ideas together", steps: [
        {title: "Slicing and replacing text", blocks: [
          exercise({title: "Format a phone number", level: 2,
            task: ["A phone number was copied with spaces and the country code `+222`: it is in `raw`.",
                   "Create `digits` (only the digits: no spaces, no `+`), then `local` (the 8 digits **after** the country code `222`), then `pretty`: the local number written in pairs, like `12 34 56 78`.",
                   "Print `pretty`. Python must build it: do not type the number yourself."],
            starter: "raw = \" +222 36 45 12 78 \"\n",
            check: py`
              check(digits == "22236451278", "digits is \"22236451278\" (no spaces, no +)")
              check(local == "36451278", "local is \"36451278\" (the 8 digits after 222)")
              check(pretty == "36 45 12 78", "pretty is \"36 45 12 78\"")
              check("36451278" not in CODE and "36 45 12 78" not in CODE.replace(raw, ""), "The number is built with slices, not typed")
              check("36 45 12 78" in OUTPUT, "pretty is printed")`,
            hint: "`.replace(\" \", \"\")` removes every space. The country code has 3 digits, so the local number starts at position 3: `digits[3:]`. For `pretty`, join 4 slices of 2 digits with `\" \"` between them.",
            solution: py`
              raw = " +222 36 45 12 78 "
              digits = raw.replace(" ", "").replace("+", "")
              local = digits[3:]
              pretty = local[0:2] + " " + local[2:4] + " " + local[4:6] + " " + local[6:8]
              print(pretty)`})
        ]},
        {title: "Characters and bytes in a loop", blocks: [
          exercise({title: "Why is Arabic text heavier?", level: 2,
            task: ["Class 1: `len(word)` counts **characters**, while `len(word.encode(\"utf-8\"))` counts **bytes**. A Latin letter takes 1 byte; `é` and an Arabic letter take 2.",
                   "With a `for` loop, print one line per word, like: `été: 3 characters, 5 bytes`",
                   "Add them up in `total_chars` and `total_bytes`, and print the two totals at the end."],
            starter: "words = [\"Python\", \"café\", \"مرحبا\", \"Nouakchott\"]\ntotal_chars = 0\ntotal_bytes = 0\n",
            check: py`
              check("for " in CODE, "You used a for loop")
              lines = OUTPUT.split("\n")
              ok = True
              for w in ["Python", "café", "مرحبا", "Nouakchott"]:
                  ok = ok and any(w in l and str(len(w)) in l and str(len(w.encode("utf-8"))) in l for l in lines)
              check(ok, "One line per word, with its characters and its bytes")
              check(total_chars == 25, "total_chars is 25")
              check(total_bytes == 31, "total_bytes is 31")`,
            hint: "Inside the loop, compute the two numbers for **one** word, print them, then add them to the totals. The totals are created **before** the loop.",
            explain: "`مرحبا` has 5 characters but 10 bytes. This is why a file of Arabic text is about twice as big as the same number of Latin letters.",
            solution: py`
              words = ["Python", "café", "مرحبا", "Nouakchott"]
              total_chars = 0
              total_bytes = 0
              for word in words:
                  n_chars = len(word)
                  n_bytes = len(word.encode("utf-8"))
                  print(f"{word}: {n_chars} characters, {n_bytes} bytes")
                  total_chars = total_chars + n_chars
                  total_bytes = total_bytes + n_bytes
              print("Total:", total_chars, "characters,", total_bytes, "bytes")`})
        ]},
        {title: "Building a string in a loop", blocks: [
          exercise({title: "A secret code", level: 2,
            task: ["A very old way to hide a word: replace each letter with the **next** one in the alphabet (A → B, B → C…). With `ord` and `chr` it is easy: `chr(ord(\"A\") + 1)` is `\"B\"`.",
                   "With a `for` loop over `word`, build `secret`: it starts as an empty string `\"\"` and gets one more letter at each turn. Print it.",
                   "Then decode it: build `back` from `secret` with the opposite shift. `back` must be the original word again."],
            starter: "word = \"HAL\"\nsecret = \"\"\n",
            check: py`
              check("for " in CODE, "You used a for loop")
              check(secret == "IBM", "secret is \"IBM\"")
              check(back == "HAL", "back is \"HAL\" again")
              check("IBM" not in CODE, "secret is built by the loop, not typed")`,
            hint: "Accumulator, but with text: `secret = secret + chr(ord(letter) + 1)`. For `back`, start again from `\"\"` and use `- 1`.",
            explain: "HAL is the computer of a famous 1968 film. Shift each letter by one and you get IBM. The author always said it was a coincidence!",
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
        {title: "Accumulating into a list", blocks: [
          exercise({title: "A week of sales", level: 2,
            task: ["A small shop wrote down its sales (in MRU) for the 7 days of a week.",
                   "Build the list `running`: the total **since the first day**, day after day. The first value is 120, the second 120 + 95 = 215, and so on.",
                   "Print one line per day, like: `Day 2: sold 95, total 215`"],
            starter: "sales = [120, 95, 143, 80, 210, 175, 60]\nrunning = []\ntotal = 0\n",
            check: py`
              check(running == [120, 215, 358, 438, 648, 823, 883], "running is [120, 215, 358, 438, 648, 823, 883]")
              check("for " in CODE and "append" in CODE, "The list is filled by a for loop with append")
              check(all(str(t) in OUTPUT for t in [215, 358, 438, 648, 823, 883]), "The total of each day is printed")`,
            hint: "Two things change at each turn: `total` grows, and you `append` it to `running`. `range(len(sales))` gives the positions 0…6; the day number is `i + 1`.",
            explain: "This \"running total\" (cumulative sum) is used a lot in data analysis. In class 10, pandas will do it in one word: `.cumsum()`.",
            solution: py`
              sales = [120, 95, 143, 80, 210, 175, 60]
              running = []
              total = 0
              for i in range(len(sales)):
                  total = total + sales[i]
                  running.append(total)
                  print(f"Day {i + 1}: sold {sales[i]}, total {total}")
              print(running)`})
        ]},
        {title: "Statistics with lists", blocks: [
          exercise({title: "Average, median and spread", level: 2,
            task: ["The 7 grades of a group are in `grades`. Compute:",
                   "- `average`: the mean;",
                   "- `median`: the value in the **middle** once the grades are sorted (with 7 values, it is at position `7 // 2`);",
                   "- `spread`: the highest grade minus the lowest.",
                   "Print: `Average: … / Median: … / Spread: …`, with the average rounded to 2 decimals."],
            starter: "grades = [12, 8.5, 15, 10, 17, 9, 13.5]\n",
            check: py`
              check(abs(average - 85 / 7) < 1e-9, "average is 85 / 7 (about 12.14)")
              check(median == 12, "median is 12 (the middle of the sorted grades)")
              check(spread == 8.5, "spread is 8.5 (17 − 8.5)")
              check("12.14" in OUTPUT, "The average is printed with 2 decimals: 12.14")
              check("sorted(" in CODE or ".sort(" in CODE, "The grades are sorted with sorted()")`,
            hint: "`sorted(grades)` gives a **new** sorted list. Its middle element: `ordered[len(ordered) // 2]`. `max` and `min` give the extremes.",
            explain: "Why look at the median? One very bad or very good grade pulls the average a lot but barely moves the median. Analysts always look at both.",
            solution: py`
              grades = [12, 8.5, 15, 10, 17, 9, 13.5]
              average = sum(grades) / len(grades)
              ordered = sorted(grades)
              median = ordered[len(ordered) // 2]
              spread = max(grades) - min(grades)
              print(f"Average: {average:.2f} / Median: {median} / Spread: {spread}")`})
        ]}
      ]},

      {title: "Level ★★★ · Small real programs", steps: [
        {title: "A loop inside a loop, and split() (new)", blocks: [
          exercise({title: "Computer acronyms", level: 3,
            task: ["**New tool:** `text.split()` cuts a text at its spaces and gives a **list** of words: `\"central processing unit\".split()` gives `[\"central\", \"processing\", \"unit\"]`.",
                   "For each term of `terms` (computer words), build its acronym: the first letter of each word, in capitals. Add it to the list `acronyms`.",
                   "Print each one like: `CPU = central processing unit`"],
            starter: "terms = [\"central processing unit\", \"random access memory\", \"solid state drive\",\n         \"universal serial bus\", \"graphics processing unit\"]\nacronyms = []\n",
            check: py`
              check(".split()" in CODE, "You used .split()")
              check(acronyms == ["CPU", "RAM", "SSD", "USB", "GPU"], "acronyms is [\"CPU\", \"RAM\", \"SSD\", \"USB\", \"GPU\"]")
              check(all(a not in CODE for a in ["CPU", "RAM", "SSD", "USB", "GPU"]), "The acronyms are built by the loops, not typed")
              check("GPU = graphics processing unit" in OUTPUT, "Each acronym is printed, like GPU = graphics processing unit")`,
            hint: "Two loops, one inside the other: the outer one goes through the terms, the inner one through the words of **one** term. Start each term with `short = \"\"`. `word[0]` is the first letter.",
            explain: "Look at the indentation: `short = \"\"` and `acronyms.append(short)` are in the outer loop (once per term); `short = short + …` is in the inner loop (once per word).",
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
        {title: "Repeating text: a chart made of #", blocks: [
          exercise({title: "A bar chart without a library", level: 3,
            task: ["Before the real charts (class 14), you can already draw one with text: `\"#\" * 5` gives `#####`.",
                   "For each year, print a bar with **one `#` per percentage point** of the bac pass rate (rounded with `round()`), then the rate, like: `2014 | ######## 8.1`",
                   "Under the chart, compute `average` (the mean rate) and print it with **1 decimal**."],
            starter: "years = [2019, 2020, 2021, 2022, 2023, 2024, 2025]\nrates = [7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]   # real bac pass rates, in %\n",
            check: py`
              lines = OUTPUT.split("\n")
              ok = True
              for y, r in zip([2019, 2020, 2021, 2022, 2023, 2024, 2025], [7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]):
                  ok = ok and any(l.startswith(str(y)) and l.count("#") == round(r) for l in lines)
              check(ok, "One line per year, starting with the year, with round(rate) # signs (2024: 22)")
              check("zip(" in CODE or "range(" in CODE, "The two lists are read together in a loop")
              check(abs(average - 97.7 / 7) < 1e-9, "average is the mean of the 7 rates")
              check("14.0" in OUTPUT, "The average is printed with 1 decimal: 14.0")`,
            hint: "`for year, rate in zip(years, rates):` gives the two values together. `\"#\" * round(rate)` is the bar. For one decimal: `{average:.1f}`.",
            explain: "Did you see 2020? `round(14.5)` gives **14**, not 15: Python rounds an exact .5 to the nearest **even** number. Good to know before you round data.",
            solution: py`
              years = [2019, 2020, 2021, 2022, 2023, 2024, 2025]
              rates = [7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]
              for year, rate in zip(years, rates):
                  bar = "#" * round(rate)
                  print(f"{year} | {bar} {rate}")
              average = sum(rates) / len(rates)
              print(f"Average: {average:.1f} %")`})
        ]},
        {title: "Two lists together: the real bac data", blocks: [
          exercise({title: "Eleven years of the Mauritanian bac", level: 3,
            task: ["Here are the **real** results of the bac from 2015 to 2025: the number of candidates and the number of admitted students.",
                   "1. Build `rates`: the pass rate of each year in %, rounded to **1 decimal** with `round(x, 1)`.",
                   "2. Build `changes`: from 2016 on, the rate minus the rate of the year before, rounded to 1 decimal. (2016: 5.9 − 7.5 = −1.6, so `changes` has 10 values.)",
                   "3. Compute `best_jump` (the biggest rise in one year) and `total_admitted` (all the admitted students of the 11 years), and print one line per year plus these two results."],
            starter: "years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]\ncandidates = [41986, 45026, 49993, 50045, 44717, 49755, 46587, 47251, 44861, 47217, 53148]\nadmitted = [3134, 2667, 3975, 6445, 3245, 7200, 3742, 5655, 6735, 10422, 10002]\n",
            check: py`
              want_rates = [7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]
              want_changes = [-1.6, 2.1, 4.9, -5.6, 7.2, -6.5, 4.0, 3.0, 7.1, -3.3]
              check(len(rates) == 11 and all(abs(x - y) < 1e-6 for x, y in zip(rates, want_rates)), "rates has 11 values: 7.5, 5.9, 8.0 … 18.8")
              check(len(changes) == 10 and all(abs(x - y) < 1e-6 for x, y in zip(changes, want_changes)), "changes has 10 values: -1.6, 2.1, 4.9 … -3.3")
              check(abs(best_jump - 7.2) < 1e-6, "best_jump is 7.2 (from 2019 to 2020)")
              check(total_admitted == 63222, "total_admitted is 63222")
              check("22.1" not in CODE and "63222" not in CODE, "The results are calculated, not typed")`,
            hint: "Rates: a loop on `zip(candidates, admitted)`. Changes: a loop on the **positions** `range(1, len(rates))`, comparing `rates[i]` with `rates[i - 1]`. Then `max` and `sum`.",
            explain: "Your rates are exactly the official ones in `bac.csv`. In class 10 you will do all of this with pandas in three lines; now you know what pandas does inside.",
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
              print("Biggest rise in one year:", best_jump, "points")
              print("Admitted 2015–2025:", total_admitted)`})
        ]},
        {title: "input() in a loop: the final challenge", blocks: [
          exercise({title: "A cash register", level: 3,
            task: ["Write a small cash register. It first asks **how many** different products were bought. Then, for each product, it asks its **name**, its **price** and the **quantity**.",
                   "For each product, print a line like `2 x rice at 45.0 = 90.0 MRU`. At the end, print the number of items and the total, like `Items: 9` and `TOTAL: 123.00 MRU`.",
                   "Store the total price in `total` and the number of items in `items`. The checker answers: `3`, then `bread`, `20`, `4`, then `milk`, `35`, `2`, then `tea`, `150`, `1`."],
            inputs: ["3", "bread", "20", "4", "milk", "35", "2", "tea", "150", "1"],
            starter: "n = int(input(\"How many products? \"))\ntotal = 0\nitems = 0\n",
            check: py`
              check(CODE.count("input(") >= 4 and "for " in CODE, "The questions are asked inside a for loop")
              check(items == 7, "items is 7 (4 + 2 + 1)")
              check(abs(total - 300) < 1e-9, "total is 300 (80 + 70 + 150)")
              check("300.00" in OUTPUT, "The total is printed with 2 decimals: 300.00")
              check(all(x in OUTPUT for x in ["80.0", "70.0", "150.0"]), "One line per product: 80.0, 70.0 and 150.0")`,
            hint: "`for i in range(n):` repeats the questions n times. `input` always gives **text**: convert the price with `float(...)` and the quantity with `int(...)`. Two accumulators: `total` and `items`.",
            solution: py`
              n = int(input("How many products? "))
              total = 0
              items = 0
              for i in range(n):
                  name = input("Name? ")
                  price = float(input("Price? "))
                  qty = int(input("Quantity? "))
                  line = price * qty
                  print(f"{qty} x {name} at {price} = {line} MRU")
                  total = total + line
                  items = items + qty
              print(f"Items: {items}")
              print(f"TOTAL: {total:.2f} MRU")`})
        ]}
      ]},

      {title: "Wrap-up", steps: [
        {title: "How did it go?", blocks: [
          text("- Exercises **1–5** done: you master values, calculations and clean text.",
               "- Exercises **6–10** done: you can combine text, lists and loops.",
               "- Exercises **11–14** done: you can already write small real programs. Well done!"),
          note('ele', "Not finished? Continue at home: your code stays saved. Read the hints before the solutions.")
        ]}
      ]}
    ]
  });
})();
