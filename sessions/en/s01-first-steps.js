/* Class 2 · First steps — English
   print, variables, types, arithmetic.
   Pattern of every part: explain + examples first, then a "review" step with the questions. */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's01',
    intro: 'Your first programs. By the end of today, Python will print, remember and calculate for you.',
    goals: ['show something on the screen with `print()`', 'store values in **variables**', 'recognise the 4 basic **types**: int, float, str, bool', 'calculate with `+ - * / // % **`'],
    parts: [
      {title: 'Meet Python', steps: [
        {title: 'From class 1 to your first program', blocks: [
          text('In class 1 you saw that the **processor** follows instructions, one after another, very fast, and that a **program** is a list of those instructions. The processor has no imagination: it does **exactly** what the program says, nothing more.',
            'We write programs in a **programming language**. Ours is **Python**: it reads almost like English, and the Python **interpreter** turns each line into instructions for the processor. Python reads your lines **one after another, from top to bottom**.',
            'Remember: in this course Python runs **inside this page**. Nothing to install.'),
          code(py`
            print("Hello, world!")
            print("Welcome to the Python course")`, {title: 'Your first program', note: 'Press **▶ Run** (or Ctrl+Enter). The first time, Python needs a few seconds to load.'}),
          text('Two lines, two instructions. Python ran the first one, then the second one: that is why "Hello, world!" comes first.'),
          note('pip', 'Every dark box is **real Python** that you can edit. Change the text between the quotes and run it again. You cannot break anything: the ↺ button puts the original code back.'),
          teacher('Spend 5 minutes here: everybody runs the cell and changes the message. Check that Python loads on every machine (it needs internet the first time).')
        ]},
        {title: 'print() in detail', blocks: [
          text('`print()` is a **function**: a ready-made tool with a name, followed by brackets. Whatever you put between the brackets is shown on the screen.',
            '- To show **text**, put it between quotes: `print("Rosso")`.',
            '- To show **several things**, separate them with commas: Python puts a space between them.',
            '- `print()` with nothing inside shows an **empty line**.'),
          code(py`
            print("Nouakchott", "Nouadhibou", "Rosso")
            print("Students:", 30)
            print()
            print("Done")`),
          text('Everything after a `#` is a **comment**. Python ignores it completely. Comments are notes for humans: for you next week, or for a classmate who reads your code.'),
          code(py`
            # This line is a comment: Python skips it
            print("This line runs")   # a comment can also follow some code
            # print("This one does not run")`)
        ]},
        {title: 'Text or calculation?', blocks: [
          text('This is the most important idea of today. Python treats what you write **differently** depending on the quotes:',
            '- **With quotes** `"…"`, it is **text**. Python shows it exactly as written, it does not try to understand it.',
            '- **Without quotes**, Python **reads** it as an instruction or a calculation, and computes the result.'),
          code(py`
            print(10 + 5)
            print("10 + 5")
            print(10 * 3, "is ten times three")`),
          note('ele', 'Quotes `"…"` mean **text**. Without quotes, Python computes.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            print(2 + 3)
            print("2 + 3")`,
            options: [
              {t: '5\n5', why: 'Look at the quotes on the second line.'},
              {t: '5\n2 + 3', ok: true, why: 'Without quotes Python **calculates**; with quotes it is **text**, shown exactly as written.'},
              {t: '2 + 3\n2 + 3', why: 'The first line has no quotes, so Python calculates it.'}
            ]}),
          predict({code: py`print("Rosso", "Kiffa")`,
            options: [
              {t: 'RossoKiffa', why: 'The comma in `print` adds something between the values.'},
              {t: 'Rosso Kiffa', ok: true, why: '`print` separates the values with a **space**.'},
              {t: 'Rosso, Kiffa', why: 'The comma separates the values in the code; it is not printed.'}
            ]}),
          quiz({q: 'What does Python do with a line that starts with `#`?', options: [
            {t: 'It prints it', why: 'Only `print()` prints.'},
            {t: 'It ignores it: it is a comment', ok: true, why: 'Comments are for humans. Python skips them.'},
            {t: 'It shows an error', why: 'A comment is perfectly valid.'}
          ]})
        ]}
      ]},

      {title: 'Variables', steps: [
        {title: 'A variable is a labelled box', blocks: [
          text('Programs need to **remember** things: a price, a name, a number of students. A **variable** is a name that points to a value, like a box with a label on it.',
            'You create a variable with `=`:', '> `city = "Kiffa"` reads: "put the value **"Kiffa"** in a box labelled **city**".',
            'After that, every time you write `city` (without quotes!), Python replaces it with its value.'),
          code(py`
            city = "Kiffa"
            students = 32
            print(city)
            print(students)
            print("There are", students, "students in", city)`),
          note('bug', 'In Python, `=` does **not** mean "equals" like in maths. It means **assign**: "store the right side into the name on the left". `x = 5` reads "x receives 5".')
        ]},
        {title: 'A variable can change', blocks: [
          text('A variable can receive a new value at any moment: the old one is **replaced**.',
            'Even stranger at first: a variable can be used to compute its own new value. Python always does two things, **in this order**:',
            '1. compute the right side of `=`, with the current values;', '2. store the result in the name on the left.'),
          code(py`
            score = 10
            print("start:", score)
            score = score + 5      # right side: 10 + 5 = 15, then score receives 15
            print("after +5:", score)
            score = score * 2
            print("after ×2:", score)`),
          text('This pattern `x = x + something` is everywhere in programming: counting people, adding up a bill, updating a score.'),
          code(py`
            a = 1
            b = a       # b receives the VALUE of a (1), not the name a
            a = 2
            print(a, b)`, {title: 'Copying a value', note: '`b` keeps 1: changing `a` later does not change `b`.'})
        ]},
        {title: 'Naming rules', blocks: [
          text('A variable name:',
            '- uses **letters, digits and `_`** (underscore);', '- **cannot start with a digit** (`2nd` is not allowed, `second` is);', '- **has no spaces** (`student count` is not allowed, `student_count` is);',
            '- is **case-sensitive**: `City` and `city` are two different names.',
            'Convention in Python: lowercase words joined with `_`, and names that **say what is inside**: `price`, `nb_students`, `average_grade`. Avoid `x`, `a`, `toto`.'),
          note('bug', 'Never call a variable `print`, `input`, `list` or `sum`: you would hide the Python tool with the same name.'),
          code(py`
            city = "Atar"
            print(City)`, {title: 'Run it and read the error', expectError: true, note: 'Errors are normal. Read the **last line**: `NameError` means Python does not know this name. Here: a capital C.'})
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            score = 10
            score = score + 5
            print(score)`,
            options: [
              {t: '10', why: 'The second line changes `score`.'},
              {t: '15', ok: true, why: 'Python computes `10 + 5` first, then stores 15 back into `score`.'},
              {t: 'score + 5', why: 'No quotes, so Python calculates.'}
            ]}),
          predict({code: py`
            a = 1
            b = a
            a = 2
            print(b)`,
            options: [
              {t: '1', ok: true, why: '`b` received the **value** 1. Changing `a` afterwards does not touch `b`.'},
              {t: '2', why: '`b = a` copies the value at that moment.'}
            ]}),
          quiz({q: 'Which name is a **valid** and well-chosen variable name?', options: [
            {t: '`2nd_city`', why: 'A name cannot **start** with a digit.'},
            {t: '`student count`', why: 'No spaces allowed in a name.'},
            {t: '`student_count`', ok: true, why: 'Letters and `_`, says what it contains. This is the Python style.'},
            {t: '`print`', why: 'It works, but it hides the `print` function!'}
          ]}),
          quiz({q: 'You wrote `price = 1150` and then `print(Price)`. What happens?', options: [
            {t: 'It prints 1150', why: 'Names are case-sensitive.'},
            {t: 'A `NameError`', ok: true, why: '`Price` (capital P) was never created. Only `price` exists.'},
            {t: 'It prints Price', why: 'There are no quotes, so Python looks for a variable.'}
          ]})
        ]}
      ]},

      {title: 'Types of values', steps: [
        {title: 'int: whole numbers', blocks: [
          text('Every value in Python has a **type**. The type decides what you can do with the value. There are 4 basic types; let us meet them one by one.',
            '**`int`** (integer) is a **whole number**, without a decimal point: `32`, `-4`, `2026`, `0`. Use it to **count**: students, candidates, years.'),
          code(py`
            candidates = 53148
            year = 2025
            print(candidates, year)
            print(type(candidates))`, {note: '`type(x)` tells you the type of `x`.'}),
          note('bug', 'Do not write spaces or dots inside a number: `53 148` or `53.148` are not 53148. Python allows `53_148` if you want to make it readable.')
        ]},
        {title: 'float: decimal numbers', blocks: [
          text('**`float`** is a number **with a decimal point**: `12.5`, `3.0`, `-0.1`. Use it for **measures**: grades, prices with cents, rates, temperatures.'),
          code(py`
            grade = 14.5
            rate = 18.8
            temperature = 35.0
            print(grade, rate, temperature)
            print(type(grade))
            print(type(35.0))`),
          note('bug', 'Python uses a **dot**, never a comma: `12.5`, not `12,5`. Writing `12,5` creates two numbers, 12 and 5!'),
          text('Any number written with a `.` is a float, even if the decimal part is 0: `3.0` is a float, `3` is an int.')
        ]},
        {title: 'str: text', blocks: [
          text('**`str`** (string) is **text**, between quotes. Single `\'…\'` or double `"…"` quotes both work; just use the same at the start and the end.',
            'A string can contain letters, spaces, punctuation… and digits. **Digits between quotes are text, not a number.**'),
          code(py`
            name = "Aminata"
            city = 'Nouadhibou'
            phone = "22 45 67 89"
            empty = ""
            print(name, city, phone)
            print(type(name))
            print(type("42"))`),
          note('ele', '`42` is a number. `"42"` is text that looks like a number. When we read data from files, everything arrives as text first: this difference will matter a lot.')
        ]},
        {title: 'bool: True or False', blocks: [
          text('**`bool`** (boolean) has only two possible values: `True` and `False` (with a capital letter, no quotes).',
            'Booleans are the answers to **yes / no questions**: is the student admitted? Is the grade above 10? Python creates them when it **compares** things.'),
          code(py`
            admitted = True
            print(admitted, type(admitted))
            print(14 > 10)     # is 14 bigger than 10?
            print(7 > 10)`),
          text('We will use booleans a lot in class 4, to make decisions.'),
          text('| Type | Name | Examples | Used for |', '|---|---|---|---|',
            '| `int` | whole number | `32`, `-4`, `2026` | counting |', '| `float` | decimal number | `12.5`, `3.0` | measuring |',
            '| `str` | text | `"Rosso"`, `"42"` | names, words |', '| `bool` | true / false | `True`, `False` | yes / no answers |')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`print(type("42"))`,
            options: [
              {t: "<class 'int'>", why: 'Look at the quotes.'},
              {t: "<class 'str'>", ok: true, why: 'Between quotes, it is **text**, even with digits inside.'},
              {t: "<class 'float'>", why: 'There is no decimal point, and there are quotes.'}
            ]}),
          predict({code: py`print(type(3.0))`,
            options: [
              {t: "<class 'int'>", why: '3.0 has a decimal point.'},
              {t: "<class 'float'>", ok: true, why: 'Any number written with a `.` is a float.'}
            ]}),
          quiz({q: 'Which type would you use to store **the number of candidates** of the bac?', options: [
            {t: '`int`', ok: true, why: 'You **count** candidates: a whole number.'},
            {t: '`float`', why: 'There is no half candidate.'},
            {t: '`bool`', why: 'A bool is only True or False.'}
          ]}),
          quiz({q: 'Which value is a `bool`?', options: [
            {t: '`"True"`', why: 'With quotes, it is text.'}, {t: '`True`', ok: true, why: 'No quotes, capital T: a boolean.'}, {t: '`true`', why: 'Python needs a capital T; `true` is a NameError.'}
          ]})
        ]}
      ]},

      {title: 'Calculating', steps: [
        {title: 'The operators', blocks: [
          text('Python is a very good calculator. The symbols for calculations are called **operators**:',
            '| Operator | Meaning | Example | Result |', '|---|---|---|---|',
            '| `+` | add | `4 + 3` | `7` |', '| `-` | subtract | `4 - 3` | `1` |', '| `*` | multiply | `4 * 3` | `12` |',
            '| `/` | divide | `7 / 2` | `3.5` |', '| `//` | whole division | `7 // 2` | `3` |', '| `%` | remainder (modulo) | `7 % 2` | `1` |', '| `**` | power | `2 ** 3` | `8` |'),
          code(py`
            print(4 + 3, 4 - 3, 4 * 3)
            print(7 / 2)
            print(2 ** 10)`),
          text('You can calculate with variables too, and store the result in a new variable.'),
          code(py`
            price = 120          # one pack of green tea, in MRU
            quantity = 4
            total = price * quantity
            print("Total:", total, "MRU")`)
        ]},
        {title: 'Division, whole division, remainder', blocks: [
          text('There are three ways to divide, and each answers a different question:',
            '- `/` gives the **exact** result, always as a `float`: `10 / 2` is `5.0`.',
            '- `//` answers "**how many times** does it fit?": `17 // 5` is `3` (5 fits 3 times in 17).',
            '- `%` answers "**what is left**?": `17 % 5` is `2` (17 = 5 × 3 + 2).'),
          code(py`
            print(17 / 5)
            print(17 // 5)
            print(17 % 5)
            print(10 / 2)`),
          code(py`
            minutes = 135
            hours = minutes // 60
            rest = minutes % 60
            print(minutes, "minutes =", hours, "h", rest, "min")`, {title: 'A real use: convert minutes'}),
          note('ele', '`n % 2 == 0` is the classic test for **even** numbers: the remainder of the division by 2 is 0.')
        ]},
        {title: 'Order of operations', blocks: [
          text('Python follows the rules of maths: first `**`, then `*` `/` `//` `%`, then `+` `-`. Use **brackets** to choose the order yourself.'),
          code(py`
            print(2 + 3 * 4)      # multiplication first
            print((2 + 3) * 4)    # brackets first
            g1, g2 = 12, 16
            print(g1 + g2 / 2)    # wrong average!
            print((g1 + g2) / 2)  # right average`),
          note('bug', 'For an average, **always** use brackets: `(a + b) / 2`. Without them, only `b` is divided.')
        ]},
        {title: 'Real data: the bac 2025', blocks: [
          text('Let us use what we learned on **real numbers**: the Mauritanian bac of 2025 had 53 148 candidates and 10 002 admitted. What is the admission rate?'),
          code(py`
            candidates = 53148
            admitted = 10002
            rate = admitted / candidates * 100
            print("Admission rate:", rate)
            print("Rounded:", round(rate, 1), "%")`, {note: '`round(x, 1)` rounds to 1 decimal.'}),
          text('Three lines of Python and we have a real statistic. This is what data analysis is made of.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            print(7 // 2)
            print(7 % 2)`,
            options: [
              {t: '3.5\n1', why: '`//` does not give decimals.'},
              {t: '3\n1', ok: true, why: '7 = 2 × **3** + **1**.'},
              {t: '3\n0', why: 'What is left after 2 × 3 = 6, to reach 7?'}
            ]}),
          predict({code: py`print(10 / 2)`,
            options: [{t: '5', why: 'Look at the type of the result of `/`.'}, {t: '5.0', ok: true, why: '`/` always gives a float.'}]}),
          predict({code: py`print(2 + 3 * 4)`,
            options: [{t: '20', why: 'Multiplication comes first.'}, {t: '14', ok: true, why: '`3 * 4` first, then `+ 2`.'}]}),
          quiz({q: 'How do you compute the average of `a` and `b`?', options: [
            {t: '`a + b / 2`', why: 'Only `b` is divided.'}, {t: '`(a + b) / 2`', ok: true, why: 'Brackets first: the sum, then the division.'}, {t: '`a + b // 2`', why: 'Wrong order, and `//` cuts the decimals.'}]})
        ]}
      ]},

      {title: 'Practice', steps: [
        {title: 'Your turn', blocks: [
          exercise({title: 'Introduce yourself', level: 1,
            task: ['Print **3 lines**: your name, your age, your city.', 'Example:', '- `Aminata`', '- `19`', '- `Nouakchott`'],
            starter: '# Write 3 print() lines\n',
            check: py`
              lines = [l for l in OUTPUT.split("\n") if l.strip()]
              check(len(lines) == 3, "Exactly 3 lines are printed (you printed " + str(len(lines)) + ")")
              check(any(any(c.isdigit() for c in l) for l in lines), "One of the lines contains your age (a number)")`,
            hint: 'One `print(...)` per line. Text goes between quotes; a number does not need them.',
            solution: py`
              print("Aminata")
              print(19)
              print("Nouakchott")`}),
          exercise({title: 'The shopping bill', level: 1,
            task: ['A bag of rice costs **1150** MRU. You buy **3** bags.', '1. Create a variable `price` and a variable `quantity`.', '2. Create `total` = price × quantity.', '3. Print the total.'],
            starter: 'price = \nquantity = \n',
            check: py`
              check(price == 1150, "price is 1150")
              check(quantity == 3, "quantity is 3")
              check(total == price * quantity, "total is price × quantity")
              check(str(total) in OUTPUT, "The total is printed")`,
            hint: 'Multiplication is `*`. Then `print(total)`.',
            solution: py`
              price = 1150
              quantity = 3
              total = price * quantity
              print(total)`}),
          exercise({title: 'It’s hot in Nouakchott', level: 2,
            task: ['Today it is **35 °C**. Convert to Fahrenheit with **F = C × 9 / 5 + 32**.', 'Store the result in a variable `fahrenheit` and print a sentence like `35 °C = 95.0 °F`.'],
            starter: 'celsius = 35\n',
            check: py`
              check(abs(fahrenheit - 95) < 1e-9, "fahrenheit is 95")
              check("95" in OUTPUT, "The result is printed")`,
            hint: 'Write the formula exactly: `celsius * 9 / 5 + 32`. Then `print(celsius, "°C =", fahrenheit, "°F")`.',
            solution: py`
              celsius = 35
              fahrenheit = celsius * 9 / 5 + 32
              print(celsius, "°C =", fahrenheit, "°F")`}),
          exercise({title: 'Minutes and hours', level: 2,
            task: ['A movie lasts **157** minutes. Use `//` and `%` to create `hours` and `minutes_left`, then print `2 h 37 min`.'],
            starter: 'duration = 157\n',
            check: py`
              check(hours == 2, "hours is 2")
              check(minutes_left == 37, "minutes_left is 37")
              check("2 h 37 min" in OUTPUT, "Prints: 2 h 37 min")`,
            hint: '`hours = duration // 60` and `minutes_left = duration % 60`. Then `print(hours, "h", minutes_left, "min")`.',
            solution: py`
              duration = 157
              hours = duration // 60
              minutes_left = duration % 60
              print(hours, "h", minutes_left, "min")`}),
          exercise({title: 'Seconds in a day', level: 3,
            task: ['Without a calculator: how many **seconds** are there in one day? And in one week?', 'Create `day_seconds` and `week_seconds`, then print both.'],
            starter: '',
            check: py`
              check(day_seconds == 86400, "day_seconds is correct")
              check(week_seconds == 604800, "week_seconds is correct")`,
            hint: 'A day = 24 hours, an hour = 60 minutes, a minute = 60 seconds. A week = 7 days: reuse `day_seconds`!',
            solution: py`
              day_seconds = 24 * 60 * 60
              week_seconds = 7 * day_seconds
              print(day_seconds, week_seconds)`})
        ]}
      ]},

      {title: 'Wrap-up', steps: [
        {title: 'What you take away', blocks: [
          note('ele', '- `print()` shows things; quotes mean **text**; `#` starts a comment.', '- `name = value` stores a value. Names: lowercase, `_`, no spaces, no digit first, case-sensitive.',
            '- 4 types: `int` (count), `float` (measure), `str` (text), `bool` (True / False). `type()` tells you which.',
            '- `/` gives a float, `//` how many times it fits, `%` what is left. Brackets for averages.')
        ]},
        {title: 'Homework', blocks: [
          exercise({homework: true, title: 'Rectangle', level: 1,
            task: ['A classroom is **8.5 m** long and **6 m** wide.', 'Compute its `area` (length × width) and its `perimeter` (2 × (length + width)), then print both.'],
            starter: 'length = 8.5\nwidth = 6\n',
            check: py`
              check(area == 51, "area is 51")
              check(perimeter == 29, "perimeter is 29")`,
            hint: 'Do not forget the brackets in the perimeter formula.',
            solution: py`
              length = 8.5
              width = 6
              area = length * width
              perimeter = 2 * (length + width)
              print("Area:", area)
              print("Perimeter:", perimeter)`})
        ]}
      ]}
    ]
  });
})();
