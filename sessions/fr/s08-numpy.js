/* Séance 9 · L’essentiel de NumPy — Français */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's08',
    intro: 'La séance dernière, vous avez écrit des boucles pour tout. **NumPy** fait un calcul sur **toutes les valeurs d’un coup**, en une ligne, et bien plus vite. pandas est construit dessus.',
    goals: ['créer un **tableau** (array) NumPy', 'calculer sur tout un tableau sans boucle', 'résumer avec `.mean() .std() .min() .max() .sum() .argmax()`', 'filtrer avec un **masque** booléen'],
    parts: [
      {title: 'Les tableaux', steps: [
        {title: 'Pourquoi NumPy ?', blocks: [
          text('Les listes Python sont souples, mais lentes pour les calculs et bavardes : pour ajouter 2 à chaque note, il faut une boucle. **NumPy** (Numerical Python) apporte un nouvel objet, le **tableau** (array), fait pour les nombres :',
            '- une opération s’applique à **toutes les valeurs** d’un coup (pas de boucle à écrire) ;', '- c’est **bien plus rapide** (des dizaines de fois) sur de grandes données ;', '- c’est la base de pandas, de Matplotlib et de presque tous les outils de données.',
            'Par convention, on l’importe sous le nom `np`.')
        ]},
        {title: 'De la liste au tableau', blocks: [
          text('`np.array(liste)` transforme une liste en tableau. Toutes les valeurs d’un tableau ont le **même type**, appelé `dtype` : `int64` pour les entiers, `float64` pour les décimaux.'),
          code(py`
            import numpy as np

            grades = np.array([12, 8, 15, 10, 17, 9])
            print(grades)
            print(type(grades))
            print(grades.size, grades.dtype)
            print(grades[0], grades[-1], grades[1:3])   # indices et tranches comme d'habitude`, {note: 'Le premier `import numpy` prend quelques secondes dans le navigateur.'}),
          code(py`
            import numpy as np
            print(np.arange(2015, 2026))      # comme range(), mais un tableau
            print(np.array([1, 2.5, 3]))      # un float → tous en float`)
        ]},
        {title: 'Des maths sur tout d’un coup', blocks: [
          text('C’est le cœur de NumPy : les opérations **vectorisées**. `tableau + 2` ajoute 2 à chaque valeur ; `tableau * 1.1` multiplie chaque valeur. Entre deux tableaux de **même taille**, les opérations se font **valeur par valeur** : la 1ʳᵉ avec la 1ʳᵉ, la 2ᵉ avec la 2ᵉ…'),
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

            rates = admitted / candidates * 100     # 11 divisions, sans boucle
            print(rates.round(1))
            failed = candidates - admitted
            print(failed)`, {title: 'Vraies données du bac : tous les taux en une ligne'})
        ]},
        {title: 'Liste ou tableau', blocks: [
          text('Attention : le même symbole fait des choses différentes sur les listes et sur les tableaux.',
            '| Opération | Liste `[1, 2]` | Tableau `np.array([1, 2])` |', '|---|---|---|',
            '| `* 2` | répète : `[1, 2, 1, 2]` | multiplie : `[2 4]` |', '| `+ 2` | erreur | ajoute : `[3 4]` |', '| `+ [3, 4]` | colle : `[1, 2, 3, 4]` | additionne valeur par valeur : `[4 6]` |'),
          code(py`
            import numpy as np
            print([1, 2] * 2)
            print(np.array([1, 2]) * 2)
            print([1, 2] + [3, 4])
            print(np.array([1, 2]) + np.array([3, 4]))`),
          note('pip', 'Un tableau s’affiche **sans virgules** entre les valeurs : `[2 4]`. C’est ainsi qu’on le reconnaît.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            import numpy as np
            grades = np.array([12, 8, 15])
            print(grades + 2)`,
            options: [
              {t: '[14 10 17]', ok: true, why: 'NumPy ajoute 2 à chaque valeur.'},
              {t: '[12, 8, 15, 2]', why: 'Ce serait un ajout à la fin. Les tableaux font des maths.'},
              {t: 'TypeError', why: 'Cela arrive avec une liste, pas avec un tableau.'}
            ]}),
          predict({code: py`
            import numpy as np
            print([1, 2] * 2)
            print(np.array([1, 2]) * 2)`,
            options: [
              {t: '[2, 4]\n[2 4]', why: 'Une liste `* 2` ne multiplie pas les nombres.'},
              {t: '[1, 2, 1, 2]\n[2 4]', ok: true, why: 'Une liste `* 2` répète ; un tableau `* 2` multiplie.'},
              {t: '[1, 2, 1, 2]\n[1 2 1 2]', why: 'Les tableaux font des maths.'}
            ]}),
          predict({code: py`
            import numpy as np
            a = np.array([10, 20, 30])
            b = np.array([1, 2, 3])
            print(a - b)`,
            options: [{t: '[ 9 18 27]', ok: true, why: 'Valeur par valeur : 10-1, 20-2, 30-3.'}, {t: '[9, 18, 27]', why: 'Un tableau s’affiche sans virgules.'}, {t: '54', why: 'Pas de somme ici, seulement une soustraction valeur par valeur.'}]})
        ]}
      ]},

      {title: 'Résumer', steps: [
        {title: 'Un nombre pour beaucoup', blocks: [
          text('Un tableau a des **méthodes** qui résument toutes ses valeurs en un nombre :',
            '| Méthode | Donne |', '|---|---|', '| `a.sum()` | le total |', '| `a.mean()` | la moyenne |', '| `np.median(a)` | la médiane |', '| `a.min()`, `a.max()` | le plus petit, le plus grand |', '| `a.std()` | l’écart-type (la dispersion) |'),
          code(py`
            import numpy as np
            rates = np.array([7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8])
            print("moyenne   ", rates.mean().round(2))
            print("médiane   ", np.median(rates))
            print("écart-type", rates.std().round(2))
            print("min       ", rates.min(), " max", rates.max())
            print("somme     ", rates.sum().round(1))`)
        ]},
        {title: 'L’écart-type', blocks: [
          text('La moyenne dit où sont les valeurs **en moyenne**. L’**écart-type** (`std`) dit à quel point elles sont **dispersées** autour de la moyenne.',
            '- petit écart-type : les valeurs sont proches les unes des autres ;', '- grand écart-type : les valeurs sont très différentes.',
            'En gros, c’est la distance typique entre une valeur et la moyenne.'),
          code(py`
            import numpy as np
            class_a = np.array([11, 12, 12, 13, 12])
            class_b = np.array([4, 18, 6, 17, 15])
            print("A : moyenne", class_a.mean(), " écart-type", class_a.std().round(2))
            print("B : moyenne", class_b.mean(), " écart-type", class_b.std().round(2))`, {note: 'Même moyenne (12), classes très différentes.'}),
          note('ele', 'Ne décrivez jamais des données avec la moyenne seule : ajoutez la **dispersion** (écart-type, ou min et max).')
        ]},
        {title: 'Où est le maximum ? argmax', blocks: [
          text('`a.max()` donne la plus grande **valeur**. `a.argmax()` donne sa **position**. Avec la position, on peut lire un autre tableau au même endroit, par exemple l’année.'),
          code(py`
            import numpy as np
            years = np.arange(2015, 2026)
            rates = np.array([7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8])
            i = rates.argmax()
            print("position", i, "→ année", years[i], "taux", rates[i])
            j = rates.argmin()
            print("pire :", years[j], rates[j])`),
          note('pip', 'Vous vous souvenez de l’exercice « meilleure année » avec une boucle et deux variables ? `argmax()` le fait en une ligne.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Deux classes ont toutes les deux une moyenne de 12/20. Classe A : écart-type = 0.5. Classe B : écart-type = 5. Que peut-on dire ?', options: [
            {t: 'La classe A est meilleure', why: 'Même moyenne : aucune n’est meilleure en moyenne.'},
            {t: 'En classe A presque tout le monde est proche de 12 ; en classe B les notes sont très différentes', ok: true, why: 'C’est ce que mesure l’écart-type : la dispersion.'},
            {t: 'Rien : l’écart-type ne sert à rien', why: 'La moyenne seule cache à quel point les élèves sont différents.'}
          ]}),
          predict({code: py`
            import numpy as np
            a = np.array([4, 9, 2, 9])
            print(a.max(), a.argmax())`,
            options: [{t: '9 1', ok: true, why: 'Le max est 9 ; sa première position est 1.'}, {t: '9 3', why: '`argmax` donne la **première** position du max.'}, {t: '1 9', why: 'La valeur d’abord, puis la position.'}]}),
          predict({code: py`
            import numpy as np
            print(np.array([2, 4, 6]).mean())`,
            options: [{t: '4.0', ok: true, why: '(2 + 4 + 6) / 3 = 4, sous forme de float.'}, {t: '12', why: 'C’est la somme.'}, {t: '4', why: '`.mean()` donne un float.'}]})
        ]}
      ]},

      {title: 'Les masques : filtrer sans boucle', steps: [
        {title: 'Une comparaison donne True / False pour chaque valeur', blocks: [
          text('Comparez un tableau à un nombre, et vous obtenez un nouveau tableau de **booléens**, un par valeur. On l’appelle un **masque**.',
            'Mettez un masque entre crochets, `a[masque]`, et vous gardez **seulement les valeurs où le masque vaut True** : un filtre en une ligne.'),
          code(py`
            import numpy as np
            grades = np.array([12, 8, 15, 10, 17, 9])
            mask = grades >= 10
            print(mask)
            print(grades[mask])
            print(grades[grades >= 15])     # en une ligne`)
        ]},
        {title: 'Compter et proportions', blocks: [
          text('`True` compte pour **1** et `False` pour **0**. Donc :', '- `(condition).sum()` = **combien** de valeurs respectent la condition ;', '- `(condition).mean()` = la **proportion** (entre 0 et 1).'),
          code(py`
            import numpy as np
            grades = np.array([12, 8, 15, 10, 17, 9])
            print("admis :", (grades >= 10).sum())
            print("part :", (grades >= 10).mean())
            print(f"{(grades >= 10).mean():.0%} d'admis")`, {note: '`:.0%` affiche une proportion en pourcentage.'})
        ]},
        {title: 'Combiner des conditions', blocks: [
          text('Avec les tableaux, `and`, `or` et `not` ne marchent **pas**. Utilisez les symboles, et mettez des **parenthèses** autour de chaque condition :',
            '- `&` signifie **et**', '- `|` signifie **ou**', '- `~` signifie **non**'),
          code(py`
            import numpy as np
            grades = np.array([12, 8, 15, 10, 17, 9])
            print(grades[(grades >= 10) & (grades < 15)])
            print(grades[(grades < 9) | (grades > 16)])
            print(grades[~(grades >= 10)])`),
          note('bug', 'Sans les parenthèses, `grades >= 10 & grades < 15` est calculé dans le mauvais ordre et donne une erreur. Toujours : `(…) & (…)`.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            import numpy as np
            grades = np.array([12, 8, 15, 10, 17, 9])
            print((grades >= 10).sum())`,
            options: [
              {t: '4', ok: true, why: 'True compte pour 1 : quatre notes sont ≥ 10.'},
              {t: '54', why: 'On additionne les True/False, pas les notes.'},
              {t: '[True False True True True False]', why: '`.sum()` transforme le masque en un nombre.'}
            ]}),
          predict({code: py`
            import numpy as np
            a = np.array([3, 12, 15, 8])
            print(a[a > 10])`,
            options: [{t: '[12 15]', ok: true, why: 'Seulement les valeurs où `a > 10` vaut True.'}, {t: '[False True True False]', why: 'C’est le masque lui-même. `a[masque]` donne les valeurs.'}, {t: '2', why: 'Ce serait `(a > 10).sum()`.'}]}),
          quiz({q: 'Que donne `(np.array([3, 12, 15, 8]) >= 10).mean()` ?', options: [
            {t: '0.5', ok: true, why: '2 valeurs sur 4 sont ≥ 10 : une proportion de 0.5 (50 %).'}, {t: '2', why: 'Ce serait `.sum()`.'}, {t: '9.5', why: 'C’est la moyenne des valeurs, pas du masque.'}]}),
          quiz({q: 'Quelle ligne garde les notes entre 10 et 14 ?', options: [
            {t: '`g[g >= 10 and g <= 14]`', why: '`and` ne marche pas sur les tableaux.'}, {t: '`g[(g >= 10) & (g <= 14)]`', ok: true, why: '`&` avec des parenthèses autour de chaque condition.'}, {t: '`g[g >= 10 & g <= 14]`', why: 'Sans parenthèses, l’ordre est faux.'}]})
        ]}
      ]},

      {title: 'Pratique', steps: [
        {title: 'À vous de jouer', blocks: [
          exercise({title: 'Points bonus', level: 1,
            task: ['Donnez **2 points bonus** à tout le monde, en une ligne, sans boucle. Rangez le résultat dans `new_grades`.'],
            starter: 'import numpy as np\ngrades = np.array([12, 8, 15, 10, 17, 9])\n',
            check: py`
              import numpy as np
              check(isinstance(new_grades, np.ndarray), "new_grades est un tableau")
              check(list(new_grades) == [14, 10, 17, 12, 19, 11], "chaque note a +2")
              check("for " not in CODE, "Pas de boucle")`,
            hint: '`new_grades = grades + 2`',
            solution: py`
              import numpy as np
              grades = np.array([12, 8, 15, 10, 17, 9])
              new_grades = grades + 2
              print(new_grades)`}),
          exercise({title: 'Résumé de la classe', level: 2,
            task: ['Calculez `avg`, `spread` (l’écart-type) et `n_passed` (combien ont au moins 10). Sans boucle !'],
            starter: 'import numpy as np\ngrades = np.array([12, 8, 15, 10, 17, 9, 14, 6, 11, 13])\n',
            check: py`
              check(abs(avg - 11.5) < 1e-9, "avg vaut 11.5")
              check(abs(spread - 3.2015621) < 1e-4, "spread est l'écart-type (environ 3.20)")
              check(n_passed == 7, "n_passed vaut 7")`,
            hint: '`.mean()`, `.std()`, et `(grades >= 10).sum()`.',
            solution: py`
              import numpy as np
              grades = np.array([12, 8, 15, 10, 17, 9, 14, 6, 11, 13])
              avg = grades.mean()
              spread = grades.std()
              n_passed = (grades >= 10).sum()
              print(avg, spread, n_passed)`}),
          exercise({title: 'Les bonnes années du bac', level: 2,
            task: ['Avec les vrais taux du bac, faites un tableau `good_years` avec les **années** où le taux a dépassé **12 %**.'],
            starter: 'import numpy as np\nyears = np.arange(2015, 2026)\nrates = np.array([7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8])\n',
            check: py`check(list(good_years) == [2018, 2020, 2023, 2024, 2025], "good_years vaut [2018, 2020, 2023, 2024, 2025]")`,
            hint: 'Faites un masque sur `rates`, puis utilisez-le sur `years` : `years[rates > 12]`.',
            solution: py`
              import numpy as np
              years = np.arange(2015, 2026)
              rates = np.array([7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8])
              good_years = years[rates > 12]
              print(good_years)`}),
          exercise({title: 'Les ajournés par année', level: 2,
            task: ['Avec les vrais chiffres ci-dessous, calculez le tableau `failed` (candidats − admis), puis `worst` = l’**année** qui a eu le plus de candidats ajournés.'],
            starter: 'import numpy as np\nyears = np.arange(2015, 2026)\ncandidates = np.array([41986, 45026, 49993, 50045, 44717, 49755, 46587, 47251, 44861, 47217, 53148])\nadmitted = np.array([3134, 2667, 3975, 6445, 3245, 7200, 3742, 5655, 6735, 10422, 10002])\n',
            check: py`
              import numpy as np
              check(list(failed) == list(candidates - admitted), "failed vaut candidates - admitted")
              check(worst == 2017, "worst vaut 2017")`,
            hint: '`failed = candidates - admitted`, puis `years[failed.argmax()]`.',
            solution: py`
              import numpy as np
              years = np.arange(2015, 2026)
              candidates = np.array([41986, 45026, 49993, 50045, 44717, 49755, 46587, 47251, 44861, 47217, 53148])
              admitted = np.array([3134, 2667, 3975, 6445, 3245, 7200, 3742, 5655, 6735, 10422, 10002])
              failed = candidates - admitted
              worst = years[failed.argmax()]
              print(worst, failed.max())`}),
          exercise({title: 'Boucle ou NumPy : qui est le plus rapide ?', level: 3,
            task: ['Exécutez ce code tel quel. Il additionne les carrés d’un million de nombres deux fois : avec une boucle, puis avec NumPy. Combien de fois NumPy est-il plus rapide ?', 'Rangez le rapport dans `speedup`.'],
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

              print(f"boucle : {t_loop:.3f} s")
              print(f"numpy  : {t_np:.4f} s")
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
              print(f"NumPy est environ {speedup:.0f} fois plus rapide")`})
        ]}
      ]},

      {title: 'Bilan', steps: [
        {title: 'Ce qu’il faut retenir', blocks: [
          note('ele', '- `import numpy as np` ; `np.array([...])`, `np.arange(a, b)`. Un seul type pour toutes les valeurs (`dtype`).', '- Les maths s’appliquent à **chaque valeur** : `a * 2`, `a / b` (valeur par valeur).',
            '- Résumés : `.sum() .mean() .std() .min() .max() .argmax()`, `np.median(a)`. Regardez toujours la **dispersion**.', '- Masques : `a[a > 10]` ; compter avec `(a > 10).sum()`, proportion avec `.mean()` ; combiner avec `&` `|` `~` et des parenthèses.')
        ]},
        {title: 'Devoir', blocks: [
          exercise({homework: true, title: 'Lancer de dés', level: 2,
            task: ['Simulez **1000** lancers de dé avec `np.random.randint(1, 7, 1000)` (graine fixée ci-dessous).', 'Rangez dans `counts` une liste de 6 nombres : combien de 1, de 2, … de 6. Chacun devrait être proche de 1000 / 6 ≈ 167.'],
            starter: 'import numpy as np\nnp.random.seed(0)\nrolls = np.random.randint(1, 7, 1000)\n',
            check: py`
              import numpy as np
              np.random.seed(0)
              r = np.random.randint(1, 7, 1000)
              check(list(counts) == [int((r == k).sum()) for k in range(1, 7)], "counts a les bons nombres pour les faces 1 à 6")`,
            hint: 'Pour chaque face `k` de 1 à 6 : `(rolls == k).sum()`. Une liste en compréhension marche bien.',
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
