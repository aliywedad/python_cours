# Python for Data Analysis: interactive course (EN · FR · AR)

17 classes of 1h30 for complete beginners, in **English, French and Arabic**: Class 1 explains how a computer works, then the classes go from `print()` to a full pandas analysis. There is no fixed calendar: teach at your own pace, and do two classes in one when a subject is easy.
Python runs **in the browser** (Pyodide). Students install nothing.

## Open it

```bash
cd course
./start.sh            # then open http://localhost:8000
```

The server tells browsers to check for new versions, so your edits appear on the next reload.
If you change files in `core/` or `assets/` and a browser still shows the old version, raise the `?v=5` number in `index.html`.

Python needs **internet the first time** it loads (about 15 s). The browser caches it after that.

| URL | Effect |
|---|---|
| `index.html` | the language chosen in the header menu (remembered) |
| `index.html?lang=fr` (or `en`, `ar`) | force a language |
| `index.html?prof#/s01` | **teacher mode**: solutions appear at once and teacher notes become visible |
| `index.html#/s01/9` | open class 2 directly at step 9 (the address changes as you move, so you can copy it) |

In a class, the **Continue** bar stays at the bottom of the screen: click it or press **Enter**. The menu next to it (`9 / 21 · …`) jumps straight to any step.

Without `?prof`, a student sees the **Show solution** button only after 2 failed checks.
Progress and code are saved in each browser (localStorage), separately for each language.

## How a session is organised

At the top of each class, a yellow box links it to the previous one ("Last time… Today…"). These texts are the `bridge` field of each class in `course.js`.
Classes are numbered in the order of the list in `course.js` (Class 1, 2, 3…). The file names (`s00`, `s01`…) are only internal names and never change, so saved progress is kept.
If you insert or move a class, the lessons that cite another class by number ("as in class 8") need updating: search the files for `class `, `séance ` and `الحصة `.

Each session is made of **parts**. Each part follows the same rhythm:

1. **explanation steps**: the idea, why it matters, how it works, examples to run, common mistakes (🐞) and things to remember (🐘);
2. a final **"Check your understanding"** step (🦉) with all the quizzes of the part.

Then a **Practice** part (auto-checked exercises) and a **Wrap-up** (summary + homework).

## Files

```
course/
├── index.html            page shell (no need to edit)
├── course.js             ← THE PLAN: titles in 3 languages, your name, the 16 sessions
├── sessions/
│   ├── en/               ← one file per session, in English
│   ├── fr/               ← the same sessions in French
│   └── ar/               ← the same sessions in Arabic
├── data/
│   ├── make_datasets.py  ← edit the datasets here, then: python3 make_datasets.py
│   ├── datasets.js       generated (do not edit by hand)
│   └── csv/              the same files as .csv, for Jupyter / Colab
├── core/
│   ├── i18n.js           ← the words of the interface (buttons, messages) in 3 languages
│   └── …                 the engine (Python runner, editor, quizzes, router)
└── assets/style.css      look and feel (colours at the top, dark mode, right-to-left)
```

To change one session in one language, edit only `sessions/<lang>/<file>.js`.
If a file is missing in a language, the course shows the English version with a small notice:
you can add a new session in English first and translate it later.

## Editing a session

```js
Course.session({
  id: 's03',
  intro: 'One sentence shown under the title.',
  goals: ['what students can do at the end', '…'],
  parts: [
    {title: 'Part title', steps: [
      {title: 'An explanation step', blocks: [
        text('A paragraph with **bold** and `code`.', '- a bullet', '| a | table |'),
        code(py`
          print("runnable example")`, {title: 'Label', note: 'small text under the cell'}),
        note('bug', 'A common mistake.')
      ]},
      {title: 'Check your understanding', review: true, blocks: [
        quiz({...}), predict({...})       // the quizzes go at the END of the part
      ]}
    ]}
  ]
});
```

### The blocks

| Block | What it does |
|---|---|
| `text('line', 'line', …)` | Text. One argument per line. Supports `**bold**`, `*italic*`, `` `code` ``, `[link](url)`, `- list`, `1. list`, `### heading`, `> quote`, `| tables |` (do not put a `|` inside a table cell), and a block between two lines of three backticks, shown exactly as typed (for a program's input and output) |
| `code(py\`…\`, {title, note, inputs, expectError})` | Editable cell with ▶ Run. Variables are shared between the cells of a session, like Jupyter |
| `quiz({q, options: [{t, ok, why}]})` | Multiple choice. Give one `ok: true`. Each `why` explains **that** option |
| `predict({code, options, q})` | "What will this print?" Students choose, then run the real code |
| `exercise({title, level, task, starter, check, hint, solution, inputs, homework, explain})` | Exercise with automatic checks (see below) |
| `note('pip' \| 'owl' \| 'bug' \| 'ele', 'line', …)` | Mascot box. **pip** example/tip · **owl** question · **bug** common mistake · **ele** remember |
| `teacher('line', …)` | Visible only in teacher mode (`?prof`) |
| `html('<raw html>')` | Raw HTML (add `html` to the `const {…} = B` line at the top of the file) |

Write Python inside `` py`…` `` so you can indent it with the JavaScript around it, and `\n` stays `\n`.

### Writing exercise checks

`check` is Python. It runs **after** the student's code, with access to the student's variables, plus:

- `check(condition, "message")`: one line in the checklist (✓ or ✗), written in the language of the file
- `OUTPUT`: everything the student's code printed
- `CODE`: the student's code as text (for example, to forbid `sum(`)
- `TEST(["4"], "   *\n  ***")`: runs the student's program **again** with these inputs and compares what it prints with the expected text (spaces at the end of a line are ignored). The student sees ✓, or the expected and the printed output side by side. This is how the TP exercises are checked.
- for charts: `plt.gca()` is the student's chart (`get_title()`, `patches` = bars, `get_lines()`…)

If the student's code is missing a variable the check uses, they see (in their language):
"Your code must create a variable or function called `total`."

### Translating

- Variable names, column names and file names stay in English in every language (like in real code and data).
- Text between quotes, comments, task descriptions and check messages are translated.
- If a check compares printed text (`"Passed" in OUTPUT`), translate the task, the solution and the check together.
- Arabic: chart titles and labels stay in Latin letters, because Matplotlib does not join Arabic letters by default.

### Adding a session

1. Write `sessions/en/sNN-name.js` (copy an existing one and change its `id`).
2. Add a line to `sessions` in `course.js` with the same `id`, the `file` name, titles in 3 languages and a `bridge` (last time → today).
3. Translate it into `sessions/fr/` and `sessions/ar/` when you are ready.

## Practical work (TP)

TPs are exercise sessions with no new lesson. They appear in their own **Practical work (TP)** section at the end of the plan (the **TP** link in the header goes there) and are numbered TP 1, TP 2…

- The list is `tps` in `course.js` (same fields as a class). The files are `sessions/<lang>/tp1-basics.js`, written like a class.
- **TP 1** (`tp1-basics.js`): 14 judge-style programs on classes 1, 2, 3 and 5 (star triangles, pyramid, diamond, Floyd's triangle, multiplication grid, Caesar cipher, binary by hand…). Each one reads `input()` and must print an exact output; **Check** runs it on 4 tests (the example + 3 hidden inputs). Exercises 1–5 are ★, 6–10 are ★★ and 11–14 are ★★★. One exercise per step, so the step menu jumps straight to any exercise. No exercise needs `if`.
- To add TP 2: write `sessions/en/tp2-….js` with `id: 'tp2'`, then add a line to `tps` in `course.js`.

## Datasets

| File | Content |
|---|---|
| `bac.csv` | **Real** results of the Mauritanian bac 2015–2025 (source: public rimdata repository) |
| `students.csv` | 40 imaginary students: city, grades, study hours |
| `students_dirty.csv` | Messy version for the cleaning session |
| `products.csv`, `sales.csv` | Imaginary shop, for groupby / merge / dates. One order uses an unknown product on purpose |

Inside the course, `pd.read_csv("bac.csv")` works directly. The **Data** page lets students download them.
