/* Class 3 · Text and conversions — English */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's02',
    intro: 'Data is full of text: names, cities, answers typed by people. Today you learn to handle text, to ask the user for a value, and to turn text into numbers.',
    goals: ['join, measure and cut strings', 'clean text with string methods', 'build clean sentences with **f-strings**', 'read a value with `input()` and convert it with `int()` / `float()`', 'read an error message without panic'],
    parts: [
      {title: 'Working with text', steps: [
        {title: 'What is a string?', blocks: [
          text('A **string** (`str`) is a piece of text: a sequence of characters between quotes. A character is a letter, a digit, a space, a punctuation mark, an emoji…',
            'You can use double quotes `"…"` or single quotes `\'…\'`. Choose the one that is **not** inside your text:'),
          code(py`
            city = "Nouakchott"
            sentence = "It's hot today"          # double quotes, because of the ' inside
            quote = 'He said "hello"'           # single quotes, because of the " inside
            print(city)
            print(sentence)
            print(quote)`),
          text('A string can also be **empty**: `""`. It is still a string, with 0 characters.')
        ]},
        {title: 'Joining and repeating', blocks: [
          text('Two operators work on strings:', '- `+` **joins** (glues) two strings: `"Rosso" + "Kiffa"` gives `"RossoKiffa"` — no space is added!', '- `*` **repeats** a string: `"-" * 10` gives `"----------"`.'),
          code(py`
            first = "Fatimetou"
            last = "Sall"
            full = first + " " + last      # we add the space ourselves
            print(full)
            print("=" * 20)
            print("Ha" * 3)`),
          note('bug', '`+` with strings does **not** add numbers: `"10" + "5"` gives `"105"`. And mixing text and number, `"Age: " + 18`, is an error (we will see how to fix it below).')
        ]},
        {title: 'Length and positions', blocks: [
          text('`len(s)` gives the number of characters of a string, spaces included.',
            'Each character has a **position** called an **index**. Python counts **from 0**: the first character is at position 0, the second at 1, and so on. Negative positions count from the end: `-1` is the last character.'),
          code(py`
            name = "Rosso"
            print(len(name))
            print(name[0])     # R
            print(name[1])     # o
            print(name[-1])    # o (the last one)`),
          text('| Character | R | o | s | s | o |', '|---|---|---|---|---|---|', '| Index | 0 | 1 | 2 | 3 | 4 |', '| From the end | -5 | -4 | -3 | -2 | -1 |'),
          text('A **slice** `s[a:b]` takes the characters from position `a` up to `b`, **`b` not included**.'),
          code(py`
            word = "Nouadhibou"
            print(word[0:4])    # positions 0, 1, 2, 3
            print(word[:4])     # same: from the start
            print(word[4:])     # from position 4 to the end`)
        ]},
        {title: 'String methods', blocks: [
          text('Strings come with **methods**: tools you call with a **dot** after the value, like `name.upper()`. The most useful ones for data:',
            '| Method | What it does | Example → result |', '|---|---|---|',
            '| `.upper()` | all capitals | `"rosso".upper()` → `"ROSSO"` |', '| `.lower()` | all small letters | `"ROSSO".lower()` → `"rosso"` |',
            '| `.title()` | capital first letter of each word | `"el mina".title()` → `"El Mina"` |', '| `.strip()` | remove spaces at both ends | `"  Atar ".strip()` → `"Atar"` |',
            '| `.replace(a, b)` | replace a with b | `"12,5".replace(",", ".")` → `"12.5"` |'),
          code(py`
            city = "  nouakchott  "
            print(len(city))
            print(city.strip())
            print(city.upper())
            print(city.strip().title())     # methods can be chained`),
          text('**Strings never change.** A method gives back a **new** string; the original stays the same. To keep the result, store it: `city = city.strip()`.'),
          code(py`
            word = "data"
            word.upper()          # the result is lost
            print(word)
            word = word.upper()   # the result is stored
            print(word)`),
          note('ele', 'Real data writes the same city as ` Nouakchott`, `NOUAKCHOTT` and `nouakchott`. `.strip()`, `.lower()` and `.title()` are how we make them equal.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`print("10" + "5")`,
            options: [
              {t: '15', why: 'These are strings (quotes!), not numbers.'},
              {t: '105', ok: true, why: 'With strings, `+` glues the texts together.'},
              {t: '10 5', why: '`+` does not add a space.'}
            ]}),
          quiz({q: 'For `s = "Python"`, what is `s[2]`?', options: [
            {t: '`"y"`', why: 'Position 0 is `P`, position 1 is `y`…'},
            {t: '`"t"`', ok: true, why: 'P=0, y=1, **t=2**.'},
            {t: '`"Py"`', why: 'One index gives one character. `s[0:2]` would give `"Py"`.'}
          ]}),
          predict({code: py`print(len(" ab "))`,
            options: [{t: '2', why: 'Spaces are characters too.'}, {t: '4', ok: true, why: 'space, a, b, space: 4 characters.'}]}),
          predict({code: py`
            word = "data"
            word.upper()
            print(word)`,
            options: [
              {t: 'DATA', why: 'Methods do not change the original string.'},
              {t: 'data', ok: true, why: '`word.upper()` returns a new string, which is lost here.'}
            ]}),
          predict({code: py`print("Nouadhibou"[:4])`,
            options: [{t: 'Noua', ok: true, why: 'Positions 0 to 3.'}, {t: 'Nouad', why: 'The end of a slice is excluded.'}, {t: 'ibou', why: 'That would be `[-4:]`.'}]})
        ]}
      ]},

      {title: 'f-strings: clean sentences', steps: [
        {title: 'Putting values inside text', blocks: [
          text('We often want a sentence that contains values: "Aicha is 18 years old." With `+` it is painful, and with numbers it even fails.',
            'An **f-string** solves this: put an `f` just before the opening quote, and write any variable or calculation between **curly braces** `{ }`. Python replaces each `{…}` with its value.'),
          code(py`
            name = "Cheikh"
            age = 18
            print(f"{name} is {age} years old.")
            print(f"Next year {name} will be {age + 1}.")`),
          text('Inside the braces you can put a variable, a calculation, even a method call: `{name.upper()}`.')
        ]},
        {title: 'Formatting numbers', blocks: [
          text('After the value, a colon `:` lets you choose **how** the number is shown:',
            '| Format | Meaning | `x = 1234.5678` gives |', '|---|---|---|',
            '| `{x:.2f}` | 2 decimals | `1234.57` |', '| `{x:.0f}` | no decimals (rounded) | `1235` |', '| `{x:,.0f}` | thousands separator | `1,235` |'),
          code(py`
            average = 13.4567
            rate = 18.818
            population = 1446761
            print(f"Average: {average:.2f} / 20")
            print(f"Rate: {rate:.1f}%")
            print(f"Population: {population:,}")`),
          note('pip', 'The value itself does not change: only the way it is **shown**. `average` is still 13.4567.')
        ]},
        {title: 'The forgotten f', blocks: [
          text('The most common f-string mistake is to forget the `f`. Then the braces are just characters:'),
          code(py`
            city = "Kaédi"
            print("Welcome to {city}")      # no f
            print(f"Welcome to {city}")     # with f`),
          note('bug', 'If you see `{something}` printed literally, you forgot the **f**.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            rate = 18.818
            print(f"Rate: {rate:.1f}%")`,
            options: [
              {t: 'Rate: 18.818%', why: '`:.1f` changes how the number is shown.'},
              {t: 'Rate: 18.8%', ok: true, why: 'One decimal, rounded.'},
              {t: 'Rate: {rate:.1f}%', why: 'There is an `f` before the quotes.'}
            ]}),
          predict({code: py`
            city = "Kaédi"
            print("Welcome to {city}")`,
            options: [
              {t: 'Welcome to Kaédi', why: 'Look at the start of the string…'},
              {t: 'Welcome to {city}', ok: true, why: 'Without the `f`, the braces are just characters.'}
            ]}),
          predict({code: py`
            a = 7
            print(f"{a} x 2 = {a * 2}")`,
            options: [{t: '7 x 2 = 14', ok: true, why: 'Each `{…}` is computed and replaced.'}, {t: '{a} x 2 = {a * 2}', why: 'There is an `f`.'}, {t: '7 x 2 = a * 2', why: 'Inside braces, Python computes.'}]})
        ]}
      ]},

      {title: 'Input and conversions', steps: [
        {title: 'Asking the user: input()', blocks: [
          text('`input("question")` shows the question, **waits** for the user to type something and press Enter, then **returns what they typed**. Store it in a variable to use it.'),
          code(py`
            name = input("What is your name? ")
            print(f"Hello, {name}!")`, {note: 'A small dialog box opens: type your name and press OK.'}),
          note('bug', '`input()` **always** returns a `str`, even if the user types `17`. For Python, `"17"` is text.')
        ]},
        {title: 'Converting: int(), float(), str()', blocks: [
          text('To calculate with what the user typed, we **convert** it. Three functions turn a value into another type:',
            '| Function | Converts to | Example |', '|---|---|---|',
            '| `int(x)` | whole number | `int("2008")` → `2008` |', '| `float(x)` | decimal number | `float("12.5")` → `12.5` |', '| `str(x)` | text | `str(18)` → `"18"` |'),
          code(py`
            year = int(input("Birth year? "))
            age = 2026 - year
            print(f"You are about {age} years old.")`, {inputs: ['2008'], note: 'This cell answers `2008` automatically.'}),
          code(py`
            print(int("42") + 1)
            print(float("12.5") * 2)
            print("Age: " + str(18))
            print(int(12.9))       # int() cuts the decimals, it does not round`)
        ]},
        {title: 'When conversion fails', blocks: [
          text('A conversion works only if the text **really** looks like the type you ask for. `int("hello")` is impossible, and so is `int("12.5")` (an int has no decimal point).'),
          code(py`print(int("12.5"))`, {expectError: true, title: 'Read the error'}),
          text('The fix: first to `float`, then to `int`: `int(float("12.5"))` gives `12`.')
        ]},
        {title: 'How to read an error', blocks: [
          text('Errors are messages **to help you**. Read them from the **bottom**:',
            '1. The **last line** gives the type of error and what happened.', '2. Above it, Python shows **which line** of your code.', '3. Fix that line, run again.'),
          text('| Error | Usually means |', '|---|---|',
            '| `NameError` | a typo in a name, or the variable was never created |', '| `TypeError` | mixing types: text + number |',
            '| `ValueError` | right type, impossible value: `int("hello")` |', '| `SyntaxError` | a missing bracket, quote or colon |'),
          code(py`
            age = 18
            print("Age: " + age)`, {expectError: true, title: 'A TypeError', note: 'Fix it in two ways: `"Age: " + str(age)` or `f"Age: {age}"`.'})
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({q: 'The user types `2008`. What happens?', code: py`
            year = input("Birth year? ")
            age = 2026 - year
            print(age)`, inputs: ['2008'],
            options: [
              {t: 'Birth year? 2008\n18', why: 'Remember the type returned by `input()`.'},
              {t: 'TypeError', ok: true, why: '`year` is the text `"2008"`: Python refuses to subtract text from a number.'},
              {t: 'NameError', why: 'All the names exist. The problem is the type.'}
            ], mono: true}),
          quiz({q: 'How do you turn the text `"12.5"` into the whole number `12`?', options: [
            {t: '`int("12.5")`', why: '`int()` refuses text with a decimal point.'},
            {t: '`int(float("12.5"))`', ok: true, why: 'Text → float (12.5) → int (12).'},
            {t: '`round("12.5")`', why: '`round` needs a number, not text.'}
          ]}),
          quiz({q: 'You get `TypeError: can only concatenate str (not "int") to str`. What did you probably write?', options: [
            {t: '`"Age: " + 18`', ok: true, why: 'Text + number. Fix with `str(18)` or an f-string.'},
            {t: '`print(Age)`', why: 'That would be a `NameError`.'},
            {t: '`int("18")`', why: 'That works fine.'}
          ]}),
          predict({code: py`print(int(9.99))`,
            options: [{t: '10', why: '`int()` does not round.'}, {t: '9', ok: true, why: '`int()` cuts the decimal part.'}]})
        ]}
      ]},

      {title: 'Practice', steps: [
        {title: 'Your turn', blocks: [
          exercise({title: 'Hello, you', level: 1,
            task: ['Ask the user for their **name** with `input()`, then print `Hello, <name>!` using an f-string.', 'The checker will answer **Aminata**.'],
            inputs: ['Aminata'], starter: '',
            check: py`check("Hello, Aminata!" in OUTPUT, "Prints exactly: Hello, Aminata!")`,
            hint: '`name = input("Your name? ")` then `print(f"Hello, {name}!")`',
            solution: py`
              name = input("Your name? ")
              print(f"Hello, {name}!")`}),
          exercise({title: 'How old are you?', level: 2,
            task: ['Ask for a **birth year**, and print the age in 2026 as `You are 18 years old.`', 'The checker will answer **2008**. Store the age in a variable `age`.'],
            inputs: ['2008'], starter: 'year = input("Birth year? ")\n',
            check: py`
              check(age == 18, "age is 18 (and it is a number, not text)")
              check("You are 18 years old." in OUTPUT, "Prints: You are 18 years old.")`,
            hint: 'Convert the answer with `int(...)` before subtracting.',
            solution: py`
              year = int(input("Birth year? "))
              age = 2026 - year
              print(f"You are {age} years old.")`}),
          exercise({title: 'Report card line', level: 2,
            task: ['A student has 3 grades: **12**, **15.5** and **9**.', 'Compute the `average` and print it **with 2 decimals**, like: `Average: 12.17 / 20`'],
            starter: 'g1 = 12\ng2 = 15.5\ng3 = 9\n',
            check: py`
              check(abs(average - 12.1666) < 0.01, "average is correct")
              check("Average: 12.17 / 20" in OUTPUT, "Prints: Average: 12.17 / 20")`,
            hint: 'Brackets matter: `(g1 + g2 + g3) / 3`. Then `{average:.2f}` in an f-string.',
            solution: py`
              g1 = 12
              g2 = 15.5
              g3 = 9
              average = (g1 + g2 + g3) / 3
              print(f"Average: {average:.2f} / 20")`}),
          exercise({title: 'Initials', level: 2,
            task: ['From `first = "Mohamed"` and `last = "Vall"`, create `initials` = `"M.V."` using indexes, then print it.'],
            starter: 'first = "Mohamed"\nlast = "Vall"\n',
            check: py`check(initials == "M.V.", "initials is 'M.V.'")`,
            hint: '`first[0]` is the first letter. Join with `+ "." +`.',
            solution: py`
              first = "Mohamed"
              last = "Vall"
              initials = first[0] + "." + last[0] + "."
              print(initials)`}),
          exercise({title: 'Clean a messy city name', level: 3,
            task: ['A file contains the city `"   nOUADHIBOU "`.', 'Create `clean` = the same name **without spaces** at the ends and with **only the first letter in capital**: `Nouadhibou`. Print it.'],
            starter: 'raw = "   nOUADHIBOU "\n',
            check: py`check(clean == "Nouadhibou", "clean is exactly 'Nouadhibou'")`,
            hint: 'You can chain methods: `raw.strip().title()`.',
            solution: py`
              raw = "   nOUADHIBOU "
              clean = raw.strip().title()
              print(clean)`})
        ]}
      ]},

      {title: 'Wrap-up', steps: [
        {title: 'What you take away', blocks: [
          note('ele', '- `+` joins strings, `*` repeats them, `len()` counts characters.', '- Indexes start at **0**; `s[-1]` is the last character; `s[a:b]` excludes `b`.',
            '- Methods `.strip() .lower() .upper() .title() .replace()` return a **new** string.', '- f-strings: `f"{name} has {x:.2f}"`. No `f`, no replacement.',
            '- `input()` always gives text: convert with `int()` / `float()`.', '- Read errors from the **last line**.')
        ]},
        {title: 'Homework', blocks: [
          exercise({homework: true, title: 'A shop receipt', level: 2,
            task: ['Print a receipt for **4** packs of green tea at **120** MRU each, exactly like this:', '`Item: Green tea`', '`Quantity: 4`', '`Unit price: 120 MRU`', '`Total: 480 MRU`'],
            starter: 'item = "Green tea"\nquantity = 4\nprice = 120\n',
            check: py`
              for line in ["Item: Green tea", "Quantity: 4", "Unit price: 120 MRU", "Total: 480 MRU"]:
                  check(line in OUTPUT, "Prints: " + line)`,
            hint: 'One f-string per line. The total is `quantity * price`.',
            solution: py`
              item = "Green tea"
              quantity = 4
              price = 120
              print(f"Item: {item}")
              print(f"Quantity: {quantity}")
              print(f"Unit price: {price} MRU")
              print(f"Total: {quantity * price} MRU")`})
        ]}
      ]}
    ]
  });
})();
