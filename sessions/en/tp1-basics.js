/* TP 1 · Patterns and algorithms (classes 1, 2, 3, 5) — English */
(function () {
  const {text, exercise, note, teacher, py} = B;

  Course.session({
    id: 'tp1',
    intro: "No new lesson today: **14 programs** to write on your own, from easy to hard. Each program reads its input with `input()` and must print **exactly** the expected output. The computer tests it like an online judge.",
    goals: ["turn a drawing (a triangle, a pyramid…) into a loop and a formula", "read input with `input()` and convert it", "build strings and numbers step by step with accumulators", "use `//` and `%` to cut numbers, bytes and letters"],
    parts: [
      {title: "Before you start", steps: [
        {title: "How this TP works", blocks: [
          text("Each exercise is a small problem, like on programming contest sites:",
               "- **Input**: what your program reads with `input()`, one line at a time;",
               "- **Output**: what it must print, exactly;",
               "- an **example** of input and output.",
               "Press **▶ Run** to try your program on the example. Press **Check**: your program is run again on **4 tests** (the example + 3 hidden inputs). For each test you see ✓ or ✗, and what was expected.",
               "- ★ exercises 1–5: one idea at a time",
               "- ★★ exercises 6–10: two loops or a list",
               "- ★★★ exercises 11–14: real algorithms"),
          note('ele', "Use `input()` **without** a question inside: the tests only give the values. Spaces at the **end** of a line are ignored, but spaces at the **start** count.",
                    "Method for patterns: draw it on paper, number the lines, count the spaces and the stars of line `i`, find the formula, then code."),
          note('bug', "Your program must work for **every** input, not only the example: never type the answer, compute it from `n`."),
          teacher("Only classes 1, 2, 3 and 5 are needed: `input`, `int`, `str`, `+ * // %`, string repetition, `for` + `range` (with a step), accumulators, lists. No `if`.",
                  "Suggested timing (1h30): ★ in the first 30 min, ★★ in the next 40 min, ★★★ at the end or as homework.")
        ]}
      ]},

      {title: "Level ★ · One idea at a time", steps: [
        {title: "Repeating a string in a loop", blocks: [
          exercise({title: "Triangle of stars", level: 1,
            task: ["Draw a triangle of `*` with `n` lines: line 1 has 1 star, line 2 has 2 stars… line `n` has `n` stars.",
                   "**Input:** one whole number `n` (1 ≤ n ≤ 20)",
                   "**Output:** `n` lines of stars",
                   "<p class=\"io-label\">Example: input</p>",
                   "```\n4\n```",
                   "<p class=\"io-label\">Example: output</p>",
                   "```\n*\n**\n***\n****\n```"],
            inputs: ["4"],
            starter: "n = int(input())\n",
            check: py`
              check("for " in CODE, "You used a for loop")
              TEST(["4"], "*\n**\n***\n****")
              TEST(["1"], "*")
              TEST(["6"], "*\n**\n***\n****\n*****\n******")
              TEST(["3"], "*\n**\n***")`,
            hint: "`\"*\" * 3` gives `***`. Loop with `range(1, n + 1)` so that `i` goes from 1 to `n`.",
            solution: py`
              n = int(input())
              for i in range(1, n + 1):
                  print("*" * i)`})
        ]},
        {title: "Counting down with range()", blocks: [
          exercise({title: "Upside-down triangle", level: 1,
            task: ["Same triangle, upside down: the first line has `n` stars, the last line has 1.",
                   "**Input:** one whole number `n` (1 ≤ n ≤ 20)",
                   "**Output:** `n` lines of stars, from `n` down to 1",
                   "<p class=\"io-label\">Example: input</p>",
                   "```\n4\n```",
                   "<p class=\"io-label\">Example: output</p>",
                   "```\n****\n***\n**\n*\n```"],
            inputs: ["4"],
            starter: "n = int(input())\n",
            check: py`
              check("for " in CODE, "You used a for loop")
              TEST(["4"], "****\n***\n**\n*")
              TEST(["1"], "*")
              TEST(["7"], "*******\n******\n*****\n****\n***\n**\n*")
              TEST(["2"], "**\n*")`,
            hint: "`range(n, 0, -1)` counts `n, n-1, … 1`: the third number is the step, here −1.",
            solution: py`
              n = int(input())
              for i in range(n, 0, -1):
                  print("*" * i)`})
        ]},
        {title: "Spaces count too", blocks: [
          exercise({title: "Triangle on the right", level: 1,
            task: ["Draw the triangle of exercise 1, but stuck to the **right**: each line starts with spaces so that all lines end in the same column.",
                   "**Input:** one whole number `n` (1 ≤ n ≤ 20)",
                   "**Output:** `n` lines: spaces, then stars",
                   "<p class=\"io-label\">Example: input</p>",
                   "```\n4\n```",
                   "<p class=\"io-label\">Example: output</p>",
                   "```\n   *\n  **\n ***\n****\n```"],
            inputs: ["4"],
            starter: "n = int(input())\n",
            check: py`
              check("for " in CODE, "You used a for loop")
              TEST(["4"], "   *\n  **\n ***\n****")
              TEST(["1"], "*")
              TEST(["6"], "     *\n    **\n   ***\n  ****\n *****\n******")
              TEST(["2"], " *\n**")`,
            hint: "On line `i` there are `n - i` spaces, then `i` stars. Strings can be added: `\" \" * 2 + \"*\" * 3`.",
            solution: py`
              n = int(input())
              for i in range(1, n + 1):
                  print(" " * (n - i) + "*" * i)`})
        ]},
        {title: "Building a string step by step", blocks: [
          exercise({title: "Number staircase", level: 1,
            task: ["Each line adds the next number at the end of the line before: `1`, then `12`, then `123`…",
                   "**Input:** one whole number `n` (1 ≤ n ≤ 9)",
                   "**Output:** `n` lines",
                   "<p class=\"io-label\">Example: input</p>",
                   "```\n5\n```",
                   "<p class=\"io-label\">Example: output</p>",
                   "```\n1\n12\n123\n1234\n12345\n```"],
            inputs: ["5"],
            starter: "n = int(input())\nline = \"\"\n",
            check: py`
              check("for " in CODE, "You used a for loop")
              TEST(["5"], "1\n12\n123\n1234\n12345")
              TEST(["1"], "1")
              TEST(["9"], "1\n12\n123\n1234\n12345\n123456\n1234567\n12345678\n123456789")
              TEST(["3"], "1\n12\n123")`,
            hint: "Keep a string `line` that grows: `line = line + str(i)`. `str` turns the number into text so it can be glued.",
            explain: "`1 + 2` is `3`, but `\"1\" + \"2\"` is `\"12\"`: the same `+` adds numbers and glues text.",
            solution: py`
              n = int(input())
              line = ""
              for i in range(1, n + 1):
                  line = line + str(i)
                  print(line)`})
        ]},
        {title: "Bytes and sizes (class 1) with // and %", blocks: [
          exercise({title: "From bytes to GB, MB and KB", level: 1,
            task: ["A file size is given in **bytes**. Write it in GB, MB, KB and bytes, like a computer does. Remember class 1: 1 KB = 1024 B, 1 MB = 1024 KB, 1 GB = 1024 MB.",
                   "**Input:** one whole number: the size in bytes",
                   "**Output:** one line: `GB MB KB B`, with the units, like the example",
                   "<p class=\"io-label\">Example: input</p>",
                   "```\n5000000\n```",
                   "<p class=\"io-label\">Example: output</p>",
                   "```\n0 GB 4 MB 786 KB 832 B\n```"],
            inputs: ["5000000"],
            starter: "size = int(input())\n",
            check: py`
              TEST(["5000000"], "0 GB 4 MB 786 KB 832 B")
              TEST(["1024"], "0 GB 0 MB 1 KB 0 B")
              TEST(["3221225473"], "3 GB 0 MB 0 KB 1 B")
              TEST(["999"], "0 GB 0 MB 0 KB 999 B")`,
            hint: "Like giving change: `//` gives how many GB, `%` what is left; continue with what is left for MB, then KB.",
            solution: py`
              size = int(input())
              gb = size // (1024 * 1024 * 1024)
              size = size % (1024 * 1024 * 1024)
              mb = size // (1024 * 1024)
              size = size % (1024 * 1024)
              kb = size // 1024
              b = size % 1024
              print(gb, "GB", mb, "MB", kb, "KB", b, "B")`})
        ]}
      ]},

      {title: "Level ★★ · Two loops, lists", steps: [
        {title: "A pattern with a formula", blocks: [
          exercise({title: "Pyramid", level: 2,
            task: ["Draw a centred pyramid of `n` lines. Line 1 has 1 star, line 2 has 3, line 3 has 5… (always 2 more).",
                   "**Input:** one whole number `n` (1 ≤ n ≤ 20)",
                   "**Output:** `n` lines: the pyramid",
                   "<p class=\"io-label\">Example: input</p>",
                   "```\n4\n```",
                   "<p class=\"io-label\">Example: output</p>",
                   "```\n   *\n  ***\n *****\n*******\n```"],
            inputs: ["4"],
            starter: "n = int(input())\n",
            check: py`
              check("for " in CODE, "You used a for loop")
              TEST(["4"], "   *\n  ***\n *****\n*******")
              TEST(["1"], "*")
              TEST(["6"], "     *\n    ***\n   *****\n  *******\n *********\n***********")
              TEST(["2"], " *\n***")`,
            hint: "Write a small table on paper: line `i` → how many spaces? how many stars? You will find `n - i` spaces and `2 * i - 1` stars.",
            explain: "The method matters more than the code: draw the pattern, count, find the formula, then write the loop. It works for every pattern.",
            solution: py`
              n = int(input())
              for i in range(1, n + 1):
                  print(" " * (n - i) + "*" * (2 * i - 1))`})
        ]},
        {title: "A loop inside a loop", blocks: [
          exercise({title: "Multiplication grid", level: 2,
            task: ["Print the multiplication grid of size `n`: line `i` contains `i×1, i×2, … i×n`, separated by one space. (Spaces at the end of a line are ignored.)",
                   "**Input:** one whole number `n` (1 ≤ n ≤ 12)",
                   "**Output:** `n` lines of `n` numbers",
                   "<p class=\"io-label\">Example: input</p>",
                   "```\n4\n```",
                   "<p class=\"io-label\">Example: output</p>",
                   "```\n1 2 3 4\n2 4 6 8\n3 6 9 12\n4 8 12 16\n```"],
            inputs: ["4"],
            starter: "n = int(input())\n",
            check: py`
              check("for " in CODE, "You used a for loop")
              TEST(["4"], "1 2 3 4\n2 4 6 8\n3 6 9 12\n4 8 12 16")
              TEST(["1"], "1")
              TEST(["6"], "1 2 3 4 5 6\n2 4 6 8 10 12\n3 6 9 12 15 18\n4 8 12 16 20 24\n5 10 15 20 25 30\n6 12 18 24 30 36")
              TEST(["3"], "1 2 3\n2 4 6\n3 6 9")`,
            hint: "The outer loop makes the lines (`i`), the inner loop makes the numbers of one line (`j`). Build the line in a string `row`, start it with `\"\"` for each line, print it after the inner loop.",
            solution: py`
              n = int(input())
              for i in range(1, n + 1):
                  row = ""
                  for j in range(1, n + 1):
                      row = row + str(i * j) + " "
                  print(row)`})
        ]},
        {title: "A counter that continues", blocks: [
          exercise({title: "Floyd’s triangle", level: 2,
            task: ["Write the numbers 1, 2, 3… in a triangle: 1 number on line 1, 2 numbers on line 2, and so on. The counting never restarts.",
                   "**Input:** one whole number `n`: the number of lines (1 ≤ n ≤ 15)",
                   "**Output:** `n` lines, numbers separated by one space",
                   "<p class=\"io-label\">Example: input</p>",
                   "```\n4\n```",
                   "<p class=\"io-label\">Example: output</p>",
                   "```\n1\n2 3\n4 5 6\n7 8 9 10\n```"],
            inputs: ["4"],
            starter: "n = int(input())\nk = 1\n",
            check: py`
              check("for " in CODE, "You used a for loop")
              TEST(["4"], "1\n2 3\n4 5 6\n7 8 9 10")
              TEST(["1"], "1")
              TEST(["6"], "1\n2 3\n4 5 6\n7 8 9 10\n11 12 13 14 15\n16 17 18 19 20 21")
              TEST(["2"], "1\n2 3")`,
            hint: "Two loops again, but the counter `k` is created **before** both loops and never reset: `k = k + 1` after each number.",
            solution: py`
              n = int(input())
              k = 1
              for i in range(1, n + 1):
                  row = ""
                  for j in range(i):
                      row = row + str(k) + " "
                      k = k + 1
                  print(row)`})
        ]},
        {title: "Going through the characters of a text", blocks: [
          exercise({title: "Reverse a number", level: 2,
            task: ["A number is read **as text**. Print it backwards (keep the zeros: `1000` gives `0001`), then the sum of its digits.",
                   "**Input:** one line of digits",
                   "**Output:** 2 lines: the reversed number, then the sum of the digits",
                   "<p class=\"io-label\">Example: input</p>",
                   "```\n2026\n```",
                   "<p class=\"io-label\">Example: output</p>",
                   "```\n6202\n10\n```"],
            inputs: ["2026"],
            starter: "number = input()\n",
            check: py`
              check("for " in CODE, "You used a for loop")
              TEST(["2026"], "6202\n10")
              TEST(["7"], "7\n7")
              TEST(["123456789"], "987654321\n45")
              TEST(["1000"], "0001\n1")`,
            hint: "`for digit in number:` gives one character at a time. Put each new character **in front**: `reverse = digit + reverse`. `int(digit)` turns `\"7\"` into `7` for the sum.",
            solution: py`
              number = input()
              reverse = ""
              total = 0
              for digit in number:
                  reverse = digit + reverse
                  total = total + int(digit)
              print(reverse)
              print(total)`})
        ]},
        {title: "Filling a list with input()", blocks: [
          exercise({title: "Class report", level: 2,
            task: ["The first line gives the number of students `n`, then come `n` grades, one per line. Print the average, the highest grade and the lowest grade.",
                   "**Input:** `n`, then `n` grades (they can have decimals)",
                   "**Output:** 3 lines, each with **2 decimals**: average, highest, lowest",
                   "<p class=\"io-label\">Example: input</p>",
                   "```\n4\n12\n8.5\n15\n10\n```",
                   "<p class=\"io-label\">Example: output</p>",
                   "```\n11.38\n15.00\n8.50\n```"],
            inputs: ["4", "12", "8.5", "15", "10"],
            starter: "n = int(input())\ngrades = []\n",
            check: py`
              check("for " in CODE, "You used a for loop")
              TEST(["4", "12", "8.5", "15", "10"], "11.38\n15.00\n8.50")
              TEST(["1", "13"], "13.00\n13.00\n13.00")
              TEST(["5", "20", "0", "10", "10", "7.25"], "9.45\n20.00\n0.00")
              TEST(["3", "9.5", "9.5", "9.5"], "9.50\n9.50\n9.50")`,
            hint: "Call `input()` inside a `for i in range(n):` loop and `append` each grade, converted with `float`. Then `sum`, `len`, `max`, `min`, and `{x:.2f}` in an f-string.",
            solution: py`
              n = int(input())
              grades = []
              for i in range(n):
                  grades.append(float(input()))
              average = sum(grades) / len(grades)
              print(f"{average:.2f}")
              print(f"{max(grades):.2f}")
              print(f"{min(grades):.2f}")`})
        ]}
      ]},

      {title: "Level ★★★ · Real algorithms", steps: [
        {title: "Two patterns put together", blocks: [
          exercise({title: "Diamond", level: 3,
            task: ["Draw a diamond: the pyramid of exercise 6 with `n` lines, then the same pyramid upside down **without repeating** the widest line. In total: `2n − 1` lines.",
                   "**Input:** one whole number `n` (1 ≤ n ≤ 20)",
                   "**Output:** `2n − 1` lines: the diamond",
                   "<p class=\"io-label\">Example: input</p>",
                   "```\n3\n```",
                   "<p class=\"io-label\">Example: output</p>",
                   "```\n  *\n ***\n*****\n ***\n  *\n```"],
            inputs: ["3"],
            starter: "n = int(input())\n",
            check: py`
              check("for " in CODE, "You used a for loop")
              TEST(["3"], "  *\n ***\n*****\n ***\n  *")
              TEST(["1"], "*")
              TEST(["5"], "    *\n   ***\n  *****\n *******\n*********\n *******\n  *****\n   ***\n    *")
              TEST(["2"], " *\n***\n *")`,
            hint: "Two loops one **after** the other. The second one counts down: `range(n - 1, 0, -1)`, with the same formula for spaces and stars.",
            solution: py`
              n = int(input())
              for i in range(1, n + 1):
                  print(" " * (n - i) + "*" * (2 * i - 1))
              for i in range(n - 1, 0, -1):
                  print(" " * (n - i) + "*" * (2 * i - 1))`})
        ]},
        {title: "Letters are numbers (class 1) and %", blocks: [
          exercise({title: "Caesar cipher", level: 3,
            task: ["Julius Caesar hid his messages by moving each letter `k` places forward in the alphabet. After `Z` we start again at `A`: with `k = 3`, `X → A`, `Y → B`, `Z → C`.",
                   "Encode the word (capital letters A–Z only).",
                   "**Input:** 2 lines: the word, then `k` (0 ≤ k ≤ 100)",
                   "**Output:** the encoded word",
                   "<p class=\"io-label\">Example: input</p>",
                   "```\nPYTHON\n3\n```",
                   "<p class=\"io-label\">Example: output</p>",
                   "```\nSBWKRQ\n```"],
            inputs: ["PYTHON", "3"],
            starter: "word = input()\nk = int(input())\n",
            check: py`
              check("for " in CODE, "You used a for loop")
              TEST(["PYTHON", "3"], "SBWKRQ")
              TEST(["XYZ", "3"], "ABC")
              TEST(["NOUAKCHOTT", "13"], "ABHNXPUBGG")
              TEST(["DATA", "26"], "DATA")`,
            hint: "Turn each letter into a position 0–25: `ord(letter) - ord(\"A\")`. Add `k`, then `% 26` brings 26, 27… back to 0, 1…. Then `chr(... + ord(\"A\"))`.",
            explain: "`%` is the \"clock\" operator: like 14 h is 2 o’clock (14 % 12), position 28 is letter 2 (28 % 26). You will meet this trick again and again.",
            solution: py`
              word = input()
              k = int(input())
              secret = ""
              for letter in word:
                  position = ord(letter) - ord("A")
                  new_position = (position + k) % 26
                  secret = secret + chr(new_position + ord("A"))
              print(secret)`})
        ]},
        {title: "Binary by hand (class 1)", blocks: [
          exercise({title: "A byte by hand", level: 3,
            task: ["In class 1, a byte is 8 bits. Write the number `n` (0 to 255) as **exactly 8 bits**, with zeros in front if needed. `bin()` is **not allowed**: compute the bits yourself.",
                   "Method: `n % 2` is the last bit, then `n // 2` removes it. Repeat 8 times; each new bit goes **in front**.",
                   "**Input:** one whole number `n` (0 ≤ n ≤ 255)",
                   "**Output:** 8 characters `0` or `1`",
                   "<p class=\"io-label\">Example: input</p>",
                   "```\n45\n```",
                   "<p class=\"io-label\">Example: output</p>",
                   "```\n00101101\n```"],
            inputs: ["45"],
            starter: "n = int(input())\nbits = \"\"\n",
            check: py`
              check("for " in CODE, "You used a for loop")
              check("bin(" not in CODE, "No bin(): the bits are calculated by hand")
              TEST(["45"], "00101101")
              TEST(["0"], "00000000")
              TEST(["255"], "11111111")
              TEST(["128"], "10000000")`,
            hint: "`for i in range(8):` then two lines: `bits = str(n % 2) + bits` and `n = n // 2`.",
            explain: "This is exactly how the computer stores the number 45 in one byte: 00101101 = 32 + 8 + 4 + 1.",
            solution: py`
              n = int(input())
              bits = ""
              for i in range(8):
                  bits = str(n % 2) + bits
                  n = n // 2
              print(bits)`})
        ]},
        {title: "The final challenge", blocks: [
          exercise({title: "Number pyramid", level: 3,
            task: ["Draw a pyramid of numbers: each line counts up from 1 to `i`, then back down to 1, and is centred like the pyramid of exercise 6.",
                   "**Input:** one whole number `n` (1 ≤ n ≤ 9)",
                   "**Output:** `n` lines: the number pyramid",
                   "<p class=\"io-label\">Example: input</p>",
                   "```\n4\n```",
                   "<p class=\"io-label\">Example: output</p>",
                   "```\n   1\n  121\n 12321\n1234321\n```"],
            inputs: ["4"],
            starter: "n = int(input())\n",
            check: py`
              check("for " in CODE, "You used a for loop")
              TEST(["4"], "   1\n  121\n 12321\n1234321")
              TEST(["1"], "1")
              TEST(["9"], "        1\n       121\n      12321\n     1234321\n    123454321\n   12345654321\n  1234567654321\n 123456787654321\n12345678987654321")
              TEST(["2"], " 1\n121")`,
            hint: "Cut each line in three parts: the spaces (`n - i`), the part going up (`1…i`), the part going down (`i-1…1`). Build the two number parts with two small loops.",
            explain: "Each line reads the same in both directions (1234321): it is a **palindrome**. Splitting a hard pattern into small parts is the real skill of this TP.",
            solution: py`
              n = int(input())
              for i in range(1, n + 1):
                  up = ""
                  for j in range(1, i + 1):
                      up = up + str(j)
                  down = ""
                  for j in range(i - 1, 0, -1):
                      down = down + str(j)
                  print(" " * (n - i) + up + down)`})
        ]}
      ]},

      {title: "Wrap-up", steps: [
        {title: "How did it go?", blocks: [
          text("- Exercises **1–5**: you can turn a simple drawing into a loop.",
               "- Exercises **6–10**: you can find a formula and nest two loops.",
               "- Exercises **11–14**: you can split a hard problem into small parts. That is what programmers do all day!"),
          note('ele', "Not finished? Continue at home: your code stays saved in this browser. Read the hint before the solution.")
        ]}
      ]}
    ]
  });
})();
