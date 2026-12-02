/* Class 9 · NumPy essentials — English */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's08',
    intro: 'Last class you wrote loops for everything. **NumPy** does a calculation on **all the values at once**, in one line, and much faster. pandas is built on top of it.',
    goals: ['create a NumPy **array**', 'compute on a whole array without a loop', 'summarise with `.mean() .std() .min() .max() .sum() .argmax()`', 'filter with a **boolean mask**'],
    parts: [
      {title: 'Arrays', steps: [
        {title: 'Why NumPy?', blocks: [
          text('Python lists are flexible, but slow for calculations and verbose: to add 2 to every grade you need a loop. **NumPy** (Numerical Python) gives a new kind of object, the **array**, made for numbers:',
            '- one operation applies to **every value** at once (no loop to write);', '- it is **much faster** (tens of times) on big data;', '- it is the foundation of pandas, Matplotlib and almost all data tools.',
            'By convention we import it as `np`.')
        ]},
        {title: 'From list to array', blocks: [
          text('`np.array(list)` turns a list into an array. All values of an array have the **same type**, called its `dtype`: `int64` for whole numbers, `float64` for decimals.'),
          code(py`
            import numpy as np

            grades = np.array([12, 8, 15, 10, 17, 9])
            print(grades)
            print(type(grades))
            print(grades.size, grades.dtype)
            print(grades[0], grades[-1], grades[1:3])   # indexes and slices work as usual`, {note: 'The first `import numpy` takes a few seconds in the browser.'}),
          code(py`
            import numpy as np
            print(np.arange(2015, 2026))      # like range(), but an array
            print(np.array([1, 2.5, 3]))      # one float → all floats`)
        ]},
        {title: 'Maths on everything at once', blocks: [
          text('This is the heart of NumPy: **vectorised** operations. `array + 2` adds 2 to every value; `array * 1.1` multiplies every value. Between two arrays of the **same size**, operations work **value by value**: the 1st with the 1st, the 2nd with the 2nd…'),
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

            rates = admitted / candidates * 100     # 11 divisions, no loop
            print(rates.round(1))
            failed = candidates - admitted
            print(failed)`, {title: 'Real bac data: all the rates in one line'})
        ]},
        {title: 'List vs array', blocks: [
          text('Careful: the same symbol does different things on lists and on arrays.',
            '| Operation | List `[1, 2]` | Array `np.array([1, 2])` |', '|---|---|---|',
            '| `* 2` | repeats: `[1, 2, 1, 2]` | multiplies: `[2 4]` |', '| `+ 2` | error | adds: `[3 4]` |', '| `+ [3, 4]` | joins: `[1, 2, 3, 4]` | adds value by value: `[4 6]` |'),
          code(py`
            import numpy as np
            print([1, 2] * 2)
            print(np.array([1, 2]) * 2)
            print([1, 2] + [3, 4])
            print(np.array([1, 2]) + np.array([3, 4]))`),
          note('pip', 'An array prints **without commas** between values: `[2 4]`. That is how you recognise it.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            import numpy as np
            grades = np.array([12, 8, 15])
            print(grades + 2)`,
            options: [
              {t: '[14 10 17]', ok: true, why: 'NumPy adds 2 to every value.'},
              {t: '[12, 8, 15, 2]', why: 'That would be appending. Arrays do maths.'},
              {t: 'TypeError', why: 'That happens with a list, not with an array.'}
            ]}),
          predict({code: py`
            import numpy as np
            print([1, 2] * 2)
            print(np.array([1, 2]) * 2)`,
            options: [
              {t: '[2, 4]\n[2 4]', why: 'A list `* 2` does not multiply the numbers.'},
              {t: '[1, 2, 1, 2]\n[2 4]', ok: true, why: 'A list `* 2` repeats; an array `* 2` multiplies.'},
              {t: '[1, 2, 1, 2]\n[1 2 1 2]', why: 'Arrays do maths.'}
            ]}),
          predict({code: py`
            import numpy as np
            a = np.array([10, 20, 30])
            b = np.array([1, 2, 3])
            print(a - b)`,
            options: [{t: '[ 9 18 27]', ok: true, why: 'Value by value: 10-1, 20-2, 30-3.'}, {t: '[9, 18, 27]', why: 'An array prints without commas.'}, {t: '54', why: 'No sum here, only a subtraction value by value.'}]})
        ]}
      ]},

      {title: 'Summaries', steps: [
        {title: 'One number for many', blocks: [
          text('An array has **methods** that summarise all its values in one number:',
            '| Method | Gives |', '|---|---|', '| `a.sum()` | the total |', '| `a.mean()` | the mean |', '| `np.median(a)` | the median |', '| `a.min()`, `a.max()` | the smallest, the biggest |', '| `a.std()` | the standard deviation (spread) |'),
          code(py`
            import numpy as np
            rates = np.array([7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8])
            print("mean  ", rates.mean().round(2))
            print("median", np.median(rates))
            print("std   ", rates.std().round(2))
            print("min   ", rates.min(), " max", rates.max())
            print("sum   ", rates.sum().round(1))`)
        ]},
        {title: 'The standard deviation', blocks: [
          text('The mean tells where the values are **on average**. The **standard deviation** (`std`) tells how **spread out** they are around the mean.',
            '- small std: the values are close to each other;', '- large std: the values are very different.',
            'Roughly, it is the typical distance between a value and the mean.'),
          code(py`
            import numpy as np
            class_a = np.array([11, 12, 12, 13, 12])
            class_b = np.array([4, 18, 6, 17, 15])
            print("A: mean", class_a.mean(), " std", class_a.std().round(2))
            print("B: mean", class_b.mean(), " std", class_b.std().round(2))`, {note: 'Same mean (12), very different classes.'}),
          note('ele', 'Never describe data with the mean alone: add the **spread** (std, or min and max).')
        ]},
        {title: 'Where is the max? argmax', blocks: [
          text('`a.max()` gives the biggest **value**. `a.argmax()` gives its **position**. With the position you can read another array at the same place, for example the year.'),
          code(py`
            import numpy as np
            years = np.arange(2015, 2026)
            rates = np.array([7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8])
            i = rates.argmax()
            print("position", i, "→ year", years[i], "rate", rates[i])
            j = rates.argmin()
            print("worst:", years[j], rates[j])`),
          note('pip', 'Remember the "best year" exercise with a loop and two variables? `argmax()` does it in one line.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'Two classes both have a mean of 12/20. Class A: std = 0.5. Class B: std = 5. What can you say?', options: [
            {t: 'Class A is better', why: 'Same mean: neither is better on average.'},
            {t: 'In class A almost everyone is close to 12; in class B grades are very different', ok: true, why: 'That is what std measures: the spread.'},
            {t: 'Nothing: std is not useful', why: 'The mean alone hides how different the students are.'}
          ]}),
          predict({code: py`
            import numpy as np
            a = np.array([4, 9, 2, 9])
            print(a.max(), a.argmax())`,
            options: [{t: '9 1', ok: true, why: 'The max is 9; its first position is 1.'}, {t: '9 3', why: '`argmax` gives the **first** position of the max.'}, {t: '1 9', why: 'Value first, then position.'}]}),
          predict({code: py`
            import numpy as np
            print(np.array([2, 4, 6]).mean())`,
            options: [{t: '4.0', ok: true, why: '(2 + 4 + 6) / 3 = 4, as a float.'}, {t: '12', why: 'That is the sum.'}, {t: '4', why: '`.mean()` gives a float.'}]})
        ]}
      ]},

      {title: 'Masks: filtering without loops', steps: [
        {title: 'A comparison gives True / False for each value', blocks: [
          text('Compare an array with a number, and you get a new array of **booleans**, one per value. This is called a **mask**.',
            'Put a mask inside square brackets, `a[mask]`, and you keep **only the values where the mask is True**: a filter in one line.'),
          code(py`
            import numpy as np
            grades = np.array([12, 8, 15, 10, 17, 9])
            mask = grades >= 10
            print(mask)
            print(grades[mask])
            print(grades[grades >= 15])     # in one line`)
        ]},
        {title: 'Counting and proportions', blocks: [
          text('`True` counts as **1** and `False` as **0**. So:', '- `(condition).sum()` = **how many** values respect the condition;', '- `(condition).mean()` = the **proportion** (between 0 and 1).'),
          code(py`
            import numpy as np
            grades = np.array([12, 8, 15, 10, 17, 9])
            print("passed:", (grades >= 10).sum())
            print("share:", (grades >= 10).mean())
            print(f"{(grades >= 10).mean():.0%} passed")`, {note: '`:.0%` shows a proportion as a percentage.'})
        ]},
        {title: 'Combining conditions', blocks: [
          text('With arrays, `and`, `or` and `not` do **not** work. Use the symbols, and put **brackets** around each condition:',
            '- `&` means **and**', '- `|` means **or**', '- `~` means **not**'),
          code(py`
            import numpy as np
            grades = np.array([12, 8, 15, 10, 17, 9])
            print(grades[(grades >= 10) & (grades < 15)])
            print(grades[(grades < 9) | (grades > 16)])
            print(grades[~(grades >= 10)])`),
          note('bug', 'Without the brackets, `grades >= 10 & grades < 15` is computed in the wrong order and gives an error. Always: `(…) & (…)`.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          predict({code: py`
            import numpy as np
            grades = np.array([12, 8, 15, 10, 17, 9])
            print((grades >= 10).sum())`,
            options: [
              {t: '4', ok: true, why: 'True counts as 1: four grades are ≥ 10.'},
              {t: '54', why: 'We sum the True/False values, not the grades.'},
              {t: '[True False True True True False]', why: '`.sum()` turns the mask into one number.'}
            ]}),
          predict({code: py`
            import numpy as np
            a = np.array([3, 12, 15, 8])
            print(a[a > 10])`,
            options: [{t: '[12 15]', ok: true, why: 'Only the values where `a > 10` is True.'}, {t: '[False True True False]', why: 'That is the mask itself. `a[mask]` gives the values.'}, {t: '2', why: 'That would be `(a > 10).sum()`.'}]}),
          quiz({q: 'What does `(np.array([3, 12, 15, 8]) >= 10).mean()` give?', options: [
            {t: '0.5', ok: true, why: '2 values out of 4 are ≥ 10: a proportion of 0.5 (50 %).'}, {t: '2', why: 'That would be `.sum()`.'}, {t: '9.5', why: 'That is the mean of the values, not of the mask.'}]}),
          quiz({q: 'Which line keeps the grades between 10 and 14?', options: [
            {t: '`g[g >= 10 and g <= 14]`', why: '`and` does not work on arrays.'}, {t: '`g[(g >= 10) & (g <= 14)]`', ok: true, why: '`&` with brackets around each condition.'}, {t: '`g[g >= 10 & g <= 14]`', why: 'Without brackets, the order is wrong.'}]})
        ]}
      ]},

      {title: 'Practice', steps: [
        {title: 'Your turn', blocks: [
          exercise({title: 'Bonus points', level: 1,
            task: ['Give **2 bonus points** to everyone, in one line, without a loop. Store the result in `new_grades`.'],
            starter: 'import numpy as np\ngrades = np.array([12, 8, 15, 10, 17, 9])\n',
            check: py`
              import numpy as np
              check(isinstance(new_grades, np.ndarray), "new_grades is an array")
              check(list(new_grades) == [14, 10, 17, 12, 19, 11], "every grade has +2")
              check("for " not in CODE, "No loop")`,
            hint: '`new_grades = grades + 2`',
            solution: py`
              import numpy as np
              grades = np.array([12, 8, 15, 10, 17, 9])
              new_grades = grades + 2
              print(new_grades)`}),
          exercise({title: 'Class summary', level: 2,
            task: ['Compute `avg`, `spread` (the standard deviation) and `n_passed` (how many have at least 10). No loop!'],
            starter: 'import numpy as np\ngrades = np.array([12, 8, 15, 10, 17, 9, 14, 6, 11, 13])\n',
            check: py`
              check(abs(avg - 11.5) < 1e-9, "avg is 11.5")
              check(abs(spread - 3.2015621) < 1e-4, "spread is the std (about 3.20)")
              check(n_passed == 7, "n_passed is 7")`,
            hint: '`.mean()`, `.std()`, and `(grades >= 10).sum()`.',
            solution: py`
              import numpy as np
              grades = np.array([12, 8, 15, 10, 17, 9, 14, 6, 11, 13])
              avg = grades.mean()
              spread = grades.std()
              n_passed = (grades >= 10).sum()
              print(avg, spread, n_passed)`}),
          exercise({title: 'Good bac years', level: 2,
            task: ['With the real bac rates, make an array `good_years` with the **years** where the rate was above **12 %**.'],
            starter: 'import numpy as np\nyears = np.arange(2015, 2026)\nrates = np.array([7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8])\n',
            check: py`check(list(good_years) == [2018, 2020, 2023, 2024, 2025], "good_years is [2018, 2020, 2023, 2024, 2025]")`,
            hint: 'Make a mask on `rates`, then use it on `years`: `years[rates > 12]`.',
            solution: py`
              import numpy as np
              years = np.arange(2015, 2026)
              rates = np.array([7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8])
              good_years = years[rates > 12]
              print(good_years)`}),
          exercise({title: 'Failures per year', level: 2,
            task: ['With the real numbers below, compute the array `failed` (candidates − admitted), then `worst` = the **year** with the most failed candidates.'],
            starter: 'import numpy as np\nyears = np.arange(2015, 2026)\ncandidates = np.array([41986, 45026, 49993, 50045, 44717, 49755, 46587, 47251, 44861, 47217, 53148])\nadmitted = np.array([3134, 2667, 3975, 6445, 3245, 7200, 3742, 5655, 6735, 10422, 10002])\n',
            check: py`
              import numpy as np
              check(list(failed) == list(candidates - admitted), "failed is candidates - admitted")
              check(worst == 2017, "worst is 2017")`,
            hint: '`failed = candidates - admitted`, then `years[failed.argmax()]`.',
            solution: py`
              import numpy as np
              years = np.arange(2015, 2026)
              candidates = np.array([41986, 45026, 49993, 50045, 44717, 49755, 46587, 47251, 44861, 47217, 53148])
              admitted = np.array([3134, 2667, 3975, 6445, 3245, 7200, 3742, 5655, 6735, 10422, 10002])
              failed = candidates - admitted
              worst = years[failed.argmax()]
              print(worst, failed.max())`}),
          exercise({title: 'Loop vs NumPy: who is faster?', level: 3,
            task: ['Run this code as is. It sums the squares of 1 million numbers twice: with a loop, then with NumPy. How many times faster is NumPy?', 'Store the ratio in `speedup`.'],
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

              print(f"loop:  {t_loop:.3f} s")
              print(f"numpy: {t_np:.4f} s")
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
              print(f"NumPy is about {speedup:.0f} times faster")`})
        ]}
      ]},

      {title: 'Wrap-up', steps: [
        {title: 'What you take away', blocks: [
          note('ele', '- `import numpy as np`; `np.array([...])`, `np.arange(a, b)`. One type for all values (`dtype`).', '- Maths works on **every value**: `a * 2`, `a / b` (value by value).',
            '- Summaries: `.sum() .mean() .std() .min() .max() .argmax()`, `np.median(a)`. Always look at the **spread**.', '- Masks: `a[a > 10]`; count with `(a > 10).sum()`, proportion with `.mean()`; combine with `&` `|` `~` and brackets.')
        ]},
        {title: 'Homework', blocks: [
          exercise({homework: true, title: 'Rolling dice', level: 2,
            task: ['Simulate **1000** rolls of a die with `np.random.randint(1, 7, 1000)` (fixed seed below).', 'Store in `counts` a list of 6 numbers: how many 1s, 2s, … 6s. Each should be close to 1000 / 6 ≈ 167.'],
            starter: 'import numpy as np\nnp.random.seed(0)\nrolls = np.random.randint(1, 7, 1000)\n',
            check: py`
              import numpy as np
              np.random.seed(0)
              r = np.random.randint(1, 7, 1000)
              check(list(counts) == [int((r == k).sum()) for k in range(1, 7)], "counts has the right numbers for faces 1 to 6")`,
            hint: 'For each face `k` from 1 to 6: `(rolls == k).sum()`. A list comprehension works well.',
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
