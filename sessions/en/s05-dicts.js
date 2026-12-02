/* Class 6 · Dictionaries — English */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's05',
    intro: 'A list finds values by **position**. A dictionary finds them by **name**. And a list of dictionaries is… a table. This is the bridge to pandas.',
    goals: ['create a dict and read values by **key**', 'add, change and loop over keys and values', '**count** things with a dict', 'see a list of dicts as a **table** of data'],
    parts: [
      {title: 'Key → value', steps: [
        {title: 'What is a dictionary?', blocks: [
          text('In a list, you find a value by its **position**: `grades[2]`. But what is in position 2? You have to remember. For a student card, it is much clearer to say "the **name**", "the **city**", "the **math** grade".',
            'A **dictionary** (`dict`) stores **pairs** `key: value`, between **curly braces** `{ }`. The **key** is a label (usually a string), the **value** can be anything. You find a value by its key, like a word in a real dictionary.'),
          code(py`
            student = {"name": "Mariem", "age": 18, "city": "Rosso", "math": 14.5}
            print(student)
            print(student["name"])
            print(student["math"])
            print(len(student))      # number of pairs`),
          note('ele', 'List: `lst[0]` (a position). Dict: `d["name"]` (a key). Same square brackets to read, different meaning.')
        ]},
        {title: 'Adding and changing', blocks: [
          text('Writing `d[key] = value` does one of two things:', '- if the key **does not exist** yet, the pair is **added**;', '- if the key **already exists**, its value is **replaced**.', 'Keys are **unique**: a dict cannot have the same key twice.'),
          code(py`
            student = {"name": "Mariem", "age": 18}
            student["city"] = "Rosso"     # new key → added
            student["age"] = 19           # existing key → replaced
            print(student)
            print("city" in student)      # is this key there?
            del student["age"]            # remove a key
            print(student)`)
        ]},
        {title: 'A missing key', blocks: [
          text('Reading a key that does not exist is an error, `KeyError`. It usually comes from a typo or a capital letter.'),
          code(py`
            student = {"name": "Mariem", "age": 18}
            print(student["phone"])`, {expectError: true, title: 'Read the error'}),
          text('`.get(key)` is the safe way: it gives `None` (or a default value that you choose) instead of crashing.'),
          code(py`
            student = {"name": "Mariem", "age": 18}
            print(student.get("phone"))
            print(student.get("phone", "unknown"))
            print(student.get("name", "unknown"))`)
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            prices = {"tea": 120, "sugar": 45}
            prices["tea"] = 130
            prices["rice"] = 1150
            print(len(prices))`,
            options: [{t: '2', why: 'One new key was added.'}, {t: '3', ok: true, why: '`tea` is replaced (still one key), `rice` is new.'}, {t: '4', why: 'Keys are unique.'}]}),
          predict({code: py`
            d = {"a": 1, "b": 2}
            print(d.get("c", 0) + d["b"])`,
            options: [{t: '2', ok: true, why: '`"c"` is missing, so `.get` gives the default 0. 0 + 2 = 2.'}, {t: 'KeyError', why: '`.get` never raises an error.'}, {t: '3', why: 'There is no `"c"` in the dict.'}]}),
          quiz({q: 'How do you read the city of `student = {"name": "Ely", "city": "Atar"}`?', options: [
            {t: '`student[1]`', why: 'Dicts use keys, not positions.'}, {t: '`student["city"]`', ok: true, why: 'The key, between quotes, inside square brackets.'}, {t: '`student.city`', why: 'That syntax does not work for dicts.'}]})
        ]}
      ]},

      {title: 'Looping and counting', steps: [
        {title: 'Going through a dict', blocks: [
          text('A `for` loop over a dict goes through its **keys**. Three methods give you what you need:', '- `.keys()`: the keys', '- `.values()`: the values', '- `.items()`: the pairs (key, value), the most useful'),
          code(py`
            stock = {"tea": 40, "sugar": 25, "rice": 8}
            for product in stock:
                print(product)
            print(sum(stock.values()), "items in total")
            for product, qty in stock.items():
                print(f"{product}: {qty}")`)
        ]},
        {title: 'Counting with a dict', blocks: [
          text('A very common question in data: **how many times** does each value appear? A dict is perfect for it: the **key** is the thing, the **value** is its count.',
            'For each element: if it is already in the dict, add 1; otherwise, create it with 1.'),
          code(py`
            orders = ["tea", "rice", "tea", "milk", "tea", "rice"]
            counts = {}
            for item in orders:
                if item in counts:
                    counts[item] += 1
                else:
                    counts[item] = 1
            print(counts)`),
          text('`.get` makes it shorter: `counts.get(item, 0)` is the current count, or 0 the first time.'),
          code(py`
            orders = ["tea", "rice", "tea", "milk", "tea", "rice"]
            counts = {}
            for item in orders:
                counts[item] = counts.get(item, 0) + 1
            print(counts)`, {title: 'Shorter with .get()'}),
          note('ele', 'The counting line to remember: `d[x] = d.get(x, 0) + 1`.')
        ]},
        {title: 'Tuples, briefly', blocks: [
          text('A **tuple** is like a list with round brackets `( )`, but it **cannot change**. You meet them when a function returns several values, or with `.items()`. You can **unpack** a tuple into several variables.'),
          code(py`
            point = (18.08, -15.97)      # latitude, longitude of Nouakchott
            lat, lon = point             # unpacking
            print(lat, lon)
            print(point[0])`),
          code(py`
            point = (18.08, -15.97)
            point[0] = 0`, {expectError: true, title: 'A tuple cannot change'})
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            letters = {}
            for ch in "banana":
                letters[ch] = letters.get(ch, 0) + 1
            print(letters["a"])`,
            options: [{t: '3', ok: true, why: 'b-**a**-n-**a**-n-**a**: three a.'}, {t: '1', why: 'Each "a" adds 1.'}, {t: '6', why: 'That is the total number of letters.'}]}),
          predict({code: py`
            d = {"x": 2, "y": 5}
            for k, v in d.items():
                print(k, v * 10)`,
            options: [{t: 'x 20\ny 50', ok: true, why: '`.items()` gives each key with its value.'}, {t: 'x y\n20 50', why: 'Each turn prints one pair.'}, {t: '20\n50', why: 'The key `k` is printed too.'}]}),
          quiz({q: 'Which method gives the pairs (key, value) of a dict?', options: [
            {t: '`.keys()`', why: 'Only the keys.'}, {t: '`.values()`', why: 'Only the values.'}, {t: '`.items()`', ok: true, why: 'Pairs, perfect for `for k, v in d.items():`.'}]})
        ]}
      ]},

      {title: 'A list of dicts is a table', steps: [
        {title: 'Rows and columns', blocks: [
          text('Now look at a **list of dicts** where all dicts have the same keys. Each dict is a **row**, each key is a **column**. This is exactly the shape of a spreadsheet, a CSV file, or a pandas table.'),
          code(py`
            students = [
                {"name": "Aminata", "city": "Nouakchott", "math": 15.5},
                {"name": "Sidi",    "city": "Kaédi",      "math": 7.0},
                {"name": "Mariem",  "city": "Rosso",      "math": 12.0},
                {"name": "Brahim",  "city": "Nouakchott", "math": 9.5},
            ]
            for s in students:
                print(f"{s['name']:<10} {s['city']:<12} {s['math']}")`, {note: '`:<10` pads the text to 10 characters, so the columns line up.'}),
          text('To read one cell: first the **row** (a position in the list), then the **column** (a key of the dict): `students[1]["city"]` is `"Kaédi"`.')
        ]},
        {title: 'Asking questions to the table', blocks: [
          text('With the patterns of class 5, we can already ask real questions to this table:'),
          code(py`
            students = [
                {"name": "Aminata", "city": "Nouakchott", "math": 15.5},
                {"name": "Sidi",    "city": "Kaédi",      "math": 7.0},
                {"name": "Mariem",  "city": "Rosso",      "math": 12.0},
                {"name": "Brahim",  "city": "Nouakchott", "math": 9.5},
            ]
            # Who is from Nouakchott?  (a filter)
            for s in students:
                if s["city"] == "Nouakchott":
                    print(s["name"])

            # Average in math  (an accumulator)
            total = 0
            for s in students:
                total += s["math"]
            print("Average:", total / len(students))`),
          note('pip', 'Keep this code in mind. In class 10, pandas does each of these questions in **one line**: `df[df["city"] == "Nouakchott"]` and `df["math"].mean()`.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'How do you get the **city of the second student**?', options: [
            {t: '`students["city"][1]`', why: '`students` is a list: start with the position.'},
            {t: '`students[1]["city"]`', ok: true, why: 'First the row `[1]`, then the column `["city"]`.'},
            {t: '`students[2]["city"]`', why: 'Positions start at 0: the second one is `[1]`.'}
          ]}),
          predict({code: py`
            rows = [{"n": "A", "g": 12}, {"n": "B", "g": 8}, {"n": "C", "g": 15}]
            n = 0
            for r in rows:
                if r["g"] >= 10:
                    n += 1
            print(n)`,
            options: [{t: '2', ok: true, why: 'A (12) and C (15) have at least 10.'}, {t: '3', why: 'B has 8.'}, {t: '1', why: 'Two rows match.'}]}),
          quiz({q: 'In a list of dicts, what does each **key** represent?', options: [
            {t: 'A row', why: 'Each dict is a row.'}, {t: 'A column', ok: true, why: 'Every row has the same keys: they are the columns.'}, {t: 'A file', why: 'The whole list could come from a file.'}]})
        ]}
      ]},

      {title: 'Practice', steps: [
        {title: 'Your turn', blocks: [
          exercise({title: 'A student card', level: 1,
            task: ['Create a dict `me` with the keys `"name"`, `"age"`, `"city"` and `"grade"`, then print each value with a sentence like `City: Atar`.'],
            starter: 'me = {}\n',
            check: py`
              check(isinstance(me, dict), "me is a dict")
              check(all(k in me for k in ["name", "age", "city", "grade"]), "me has the 4 keys: name, age, city, grade")
              check(str(me.get("city", "§")) in OUTPUT, "The city is printed")`,
            hint: '`me = {"name": "Ely", "age": 17, "city": "Atar", "grade": 13}` then `print(f"City: {me[\'city\']}")`',
            solution: py`
              me = {"name": "Ely", "age": 17, "city": "Atar", "grade": 13}
              print(f"Name: {me['name']}")
              print(f"Age: {me['age']}")
              print(f"City: {me['city']}")
              print(f"Grade: {me['grade']}")`}),
          exercise({title: 'Word count', level: 2,
            task: ['Count how many times each word appears in `sentence`. Store the result in a dict `counts`.', 'Tip: `sentence.split()` cuts the sentence into a list of words.'],
            starter: 'sentence = "data is good and good data is rare"\n',
            check: py`check(counts == {"data": 2, "is": 2, "good": 2, "and": 1, "rare": 1}, "counts has the right number for every word")`,
            hint: '`for w in sentence.split():` then `counts[w] = counts.get(w, 0) + 1`.',
            solution: py`
              sentence = "data is good and good data is rare"
              counts = {}
              for w in sentence.split():
                  counts[w] = counts.get(w, 0) + 1
              print(counts)`}),
          exercise({title: 'The best student', level: 2,
            task: ['In the table `students`, find the **name** of the student with the best math grade. Store it in `best_name`.'],
            starter: py`
              students = [
                  {"name": "Aminata", "city": "Nouakchott", "math": 15.5},
                  {"name": "Sidi", "city": "Kaédi", "math": 7.0},
                  {"name": "Mariem", "city": "Rosso", "math": 16.0},
                  {"name": "Brahim", "city": "Nouakchott", "math": 9.5},
              ]
              `,
            check: py`check(best_name == "Mariem", "best_name is Mariem")`,
            hint: 'Keep the **best row so far**: `best = students[0]`, then compare `s["math"] > best["math"]`.',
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
          exercise({title: 'Average per city', level: 3,
            task: ['Build a dict `avg_by_city` that gives the **average math grade of each city**: `{"Nouakchott": 12.5, "Kaédi": 7.0, "Rosso": 16.0}`.', 'This is a **group by**, the most important operation in data analysis. You will do it with pandas later.'],
            starter: py`
              students = [
                  {"name": "Aminata", "city": "Nouakchott", "math": 15.5},
                  {"name": "Sidi", "city": "Kaédi", "math": 7.0},
                  {"name": "Mariem", "city": "Rosso", "math": 16.0},
                  {"name": "Brahim", "city": "Nouakchott", "math": 9.5},
              ]
              `,
            check: py`
              check(set(avg_by_city) == {"Nouakchott", "Kaédi", "Rosso"}, "One key per city")
              check(abs(avg_by_city.get("Nouakchott", 0) - 12.5) < 1e-9, "Nouakchott: 12.5")
              check(avg_by_city.get("Rosso") == 16.0 and avg_by_city.get("Kaédi") == 7.0, "Rosso: 16.0 and Kaédi: 7.0")`,
            hint: 'Two dicts: `totals` and `counts`, filled in one loop. Then a second loop: `avg_by_city[c] = totals[c] / counts[c]`.',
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

      {title: 'Wrap-up', steps: [
        {title: 'What you take away', blocks: [
          note('ele', '- `d = {"key": value}`; read with `d["key"]` or `d.get("key", default)`.', '- `d["new"] = x` adds or replaces. Keys are unique. `del d["key"]` removes.',
            '- `for k, v in d.items():` goes through the pairs.', '- Counting: `d[x] = d.get(x, 0) + 1`.', '- A **list of dicts** = a table: `rows[i]["column"]`.')
        ]},
        {title: 'Homework', blocks: [
          exercise({homework: true, title: 'A contact book', level: 2,
            task: ['Start from the dict `contacts` (name → phone).', '1. Add `"Yacoub": "22 45 67 89"`.', '2. Change Hawa’s number to `"33 00 11 22"`.', '3. Remove Sidi.', '4. Print every contact as `Name: number`.'],
            starter: 'contacts = {"Hawa": "22 11 22 33", "Sidi": "46 77 88 99"}\n',
            check: py`
              check(contacts.get("Yacoub") == "22 45 67 89", "Yacoub was added")
              check(contacts.get("Hawa") == "33 00 11 22", "Hawa has her new number")
              check("Sidi" not in contacts, "Sidi was removed")
              check("Yacoub: 22 45 67 89" in OUTPUT, "Contacts are printed as Name: number")`,
            hint: '`del contacts["Sidi"]` removes a key.',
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
