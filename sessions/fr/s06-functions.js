/* Séance 7 · Fonctions — Français */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's06',
    intro: 'Vous **utilisez** déjà des fonctions : `print`, `len`, `round`. Aujourd’hui vous **écrivez** les vôtres, et vous construisez une petite boîte à outils statistique : moyenne, médiane, étendue.',
    goals: ['définir une fonction avec `def` et l’appeler', 'passer des **paramètres** et **renvoyer** un résultat', 'faire la différence entre `print` et `return`', 'écrire vous-même `mean()`, `median()` et `stats()`'],
    parts: [
      {title: 'Vos propres fonctions', steps: [
        {title: 'Pourquoi des fonctions ?', blocks: [
          text('Imaginez que vous calculez un taux d’admission à 10 endroits de votre programme. Si la formule change, il faut la corriger 10 fois, et vous en oublierez une. Une **fonction** donne un **nom** à un morceau de code : on l’écrit **une fois** et on l’utilise partout.',
            'Vous utilisez des fonctions depuis la séance 2 : `print()`, `len()`, `round()`, `sum()`. Quelqu’un les a écrites pour vous. Maintenant, vous écrivez les vôtres.')
        ]},
        {title: 'def : définir, puis appeler', blocks: [
          text('Une fonction se crée avec `def` :', '- le mot `def`, le **nom** de la fonction, des **parenthèses**, et deux-points `:`', '- le **corps** : les lignes décalées que la fonction exécutera.',
            'Définir une fonction ne fait **rien de visible** : cela apprend seulement un nouveau mot à Python. Le code s’exécute quand on **appelle** la fonction, en écrivant son nom avec des parenthèses.'),
          code(py`
            def say_welcome():
                print("Bienvenue dans le cours de Python !")
                print("Aujourd'hui : les fonctions.")

            say_welcome()      # premier appel
            say_welcome()      # deuxième appel : les 2 mêmes lignes encore`)
        ]},
        {title: 'Les paramètres : donner des informations à une fonction', blocks: [
          text('La plupart des fonctions ont besoin d’informations pour travailler. On liste des **paramètres** entre les parenthèses de `def` : ce sont des variables qui reçoivent les valeurs données lors de l’appel (les **arguments**).'),
          code(py`
            def greet(name):
                print(f"Bonjour, {name} ! Bienvenue dans le cours.")

            greet("Aicha")      # name reçoit "Aicha"
            greet("Oumar")      # name reçoit "Oumar"`),
          code(py`
            def show_rate(year, admitted, candidates):
                rate = admitted / candidates * 100
                print(f"{year} : {rate:.1f} %")

            show_rate(2024, 10422, 47217)
            show_rate(2025, 10002, 53148)`, {title: 'Plusieurs paramètres', note: 'Les arguments sont donnés **dans le même ordre** que les paramètres.'})
        ]},
        {title: 'return : renvoyer un résultat', blocks: [
          text('Une fonction peut **renvoyer une valeur** au code qui l’a appelée, avec `return`. L’appel est alors **remplacé par cette valeur** : on peut la ranger, l’afficher, ou l’utiliser dans un calcul.'),
          code(py`
            def rate(admitted, candidates):
                return admitted / candidates * 100

            r2024 = rate(10422, 47217)
            r2025 = rate(10002, 53148)
            print(round(r2024, 1), round(r2025, 1))
            print("Évolution :", round(r2025 - r2024, 1), "points")`, {title: 'Les vraies données du bac'}),
          note('ele', 'Voyez une fonction comme une machine : les valeurs **entrent** par les paramètres, un résultat **sort** par `return`.')
        ]},
        {title: 'print n’est pas return', blocks: [
          text('C’est la distinction la plus importante de la séance :', '- `print` **affiche** une valeur à l’écran, pour un humain. Le programme ne peut pas s’en servir ensuite.', '- `return` **rend** une valeur au programme, qui peut continuer à travailler avec.',
            'Une fonction **sans** `return` renvoie `None`, une valeur spéciale qui signifie « rien ».'),
          code(py`
            def double_print(x):
                print(x * 2)

            def double_return(x):
                return x * 2

            a = double_print(5)     # affiche 10, mais a reçoit None
            b = double_return(5)    # n'affiche rien, b reçoit 10
            print("a =", a, " b =", b)
            print(double_return(5) + 1)`),
          note('bug', 'Si vous voyez `None` là où vous attendiez un nombre, vous avez probablement écrit `print` au lieu de `return` dans votre fonction.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            def double_print(x):
                print(x * 2)

            def double_return(x):
                return x * 2

            a = double_print(5)
            b = double_return(5)
            print(a, b)`,
            options: [
              {t: '10\n10 10', why: 'Que renvoie une fonction sans `return` ?'},
              {t: '10\nNone 10', ok: true, why: '`double_print` affiche 10 mais renvoie `None`. `double_return` renvoie 10.'},
              {t: 'None 10', why: '`double_print(5)` affiche quand même 10 lors de l’appel.'}
            ]}),
          quiz({q: 'Vous avez écrit `def hello(): print("Salut")` et rien n’apparaît. Pourquoi ?', options: [
            {t: 'La fonction contient une erreur', why: 'Il n’y a pas d’erreur.'}, {t: 'La fonction a été définie mais jamais appelée', ok: true, why: 'Ajoutez `hello()` sur une nouvelle ligne pour l’exécuter.'}, {t: '`print` ne marche pas dans une fonction', why: 'Si, il marche.'}]}),
          predict({code: py`
            def add(a, b):
                return a + b

            print(add(2, 3) * 10)`,
            options: [{t: '50', ok: true, why: '`add(2, 3)` est remplacé par 5, puis 5 × 10.'}, {t: '23', why: '`add` renvoie un nombre, pas du texte.'}, {t: '5', why: 'Le résultat est multiplié par 10.'}]})
        ]}
      ]},

      {title: 'Plus loin avec les fonctions', steps: [
        {title: 'Valeurs par défaut et arguments nommés', blocks: [
          text('Un paramètre peut avoir une **valeur par défaut** : si l’appel ne la donne pas, la valeur par défaut est utilisée. Et on peut passer les arguments **par leur nom**, dans n’importe quel ordre.'),
          code(py`
            def percent(part, total, decimals=1):
                return round(part / total * 100, decimals)

            print(percent(10002, 53148))              # decimals = 1 (par défaut)
            print(percent(10002, 53148, 3))           # decimals = 3
            print(percent(total=53148, part=10002))   # par nom, n'importe quel ordre`),
          note('pip', 'Vous l’avez déjà utilisé : `round(x, 1)`, `sorted(lst, reverse=True)`. `reverse` est un argument nommé avec une valeur par défaut.')
        ]},
        {title: 'Les variables vivent dans leur fonction', blocks: [
          text('Une variable créée **dans** une fonction est **locale** : elle n’existe que pendant l’exécution de la fonction, et disparaît ensuite. Le reste du programme ne la voit pas.',
            'C’est une bonne chose : les fonctions ne se marchent pas sur les pieds. Tout **entre** par les paramètres et **sort** par `return`.'),
          code(py`
            def f():
                inside = 42
                return inside

            result = f()          # la bonne manière de récupérer la valeur
            print(result)
            print(inside)         # NameError : inside n'existait que dans f`, {expectError: true})
        ]},
        {title: 'return arrête la fonction', blocks: [
          text('Dès qu’un `return` s’exécute, la fonction **se termine immédiatement** : les lignes suivantes ne sont pas exécutées. Cela rend certaines fonctions très courtes :'),
          code(py`
            def level(grade):
                if grade >= 16:
                    return "Très bien"
                if grade >= 14:
                    return "Bien"
                if grade >= 12:
                    return "Assez bien"
                if grade >= 10:
                    return "Passable"
                return "Ajourné"

            for g in [17, 13, 9.5, 14]:
                print(g, level(g))`, {note: 'Pas besoin de `elif` : le premier `return` exécuté termine la fonction.'})
        ]},
        {title: 'Renvoyer plusieurs valeurs', blocks: [
          text('Une fonction peut renvoyer **plusieurs valeurs** séparées par des virgules. Python les emballe dans un tuple, qu’on peut **déballer** dans plusieurs variables.'),
          code(py`
            def min_max(values):
                return min(values), max(values)

            low, high = min_max([12, 8, 15, 10, 17, 9])
            print("de", low, "à", high)`)
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            def f():
                inside = 42
                return inside

            f()
            print(inside)`,
            options: [{t: '42', why: '`inside` n’existe que **pendant** l’exécution de `f`.'}, {t: 'NameError', ok: true, why: 'Une variable créée dans une fonction est locale. Récupérez-la avec `x = f()`.'}], mono: true}),
          predict({code: py`
            def f(x):
                return x + 1
                print("salut")

            print(f(1))`,
            options: [{t: '2', ok: true, why: 'Le `print("salut")` est après `return` : il ne s’exécute jamais.'}, {t: 'salut\n2', why: '`return` termine la fonction immédiatement.'}, {t: 'None', why: 'Il y a un `return x + 1`.'}]}),
          predict({code: py`
            def power(x, n=2):
                return x ** n

            print(power(3), power(2, 5))`,
            options: [{t: '9 32', ok: true, why: '`power(3)` utilise n = 2 : 3² = 9. `power(2, 5)` = 2⁵ = 32.'}, {t: '6 10', why: '`**` est une puissance, pas une multiplication.'}, {t: '9 25', why: 'Dans `power(2, 5)`, x = 2 et n = 5.'}]})
        ]}
      ]},

      {title: 'Une boîte à outils statistique', steps: [
        {title: 'mean() : la moyenne', blocks: [
          text('La **moyenne** est la somme des valeurs divisée par leur nombre. Mettons l’accumulateur de la séance 5 dans une fonction, pour le réutiliser sur n’importe quelle liste.'),
          code(py`
            def mean(values):
                total = 0
                for v in values:
                    total += v
                return total / len(values)

            print(mean([12, 8, 15, 10, 17, 9]))
            print(mean([7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]))`)
        ]},
        {title: 'median() : la valeur du milieu', blocks: [
          text('La **médiane** est la valeur **au milieu** une fois la liste triée : la moitié des valeurs est en dessous, la moitié au-dessus.',
            '- Nombre **impair** de valeurs : c’est celle exactement au milieu. `[3, 5, 9]` → 5.', '- Nombre **pair** : il y a deux valeurs au milieu ; la médiane est leur moyenne. `[3, 5, 9, 11]` → (5 + 9) / 2 = 7.',
            'En Python, avec `s` trié et `n = len(s)`, la position du milieu est `n // 2`.'),
          code(py`
            def median(values):
                s = sorted(values)          # une copie triée : la liste d'origine ne change pas
                n = len(s)
                mid = n // 2
                if n % 2 == 1:              # impair
                    return s[mid]
                return (s[mid - 1] + s[mid]) / 2   # pair

            print(median([3, 9, 5]))
            print(median([12, 8, 15, 10, 17, 9]))`, {note: 'Cas pair : trié, c’est `[8, 9, 10, 12, 15, 17]` ; les deux valeurs du milieu sont 10 et 12, la médiane vaut 11.'})
        ]},
        {title: 'Quand moyenne et médiane ne sont pas d’accord', blocks: [
          text('Pourquoi deux mesures du « centre » ? Parce que la moyenne est **tirée par les valeurs extrêmes**, et pas la médiane.',
            'Salaires dans une petite boutique, en milliers de MRU : `[30, 32, 35, 38, 400]`. Le dernier est celui du patron.'),
          code(py`
            salaries = [30, 32, 35, 38, 400]
            print("moyenne :", sum(salaries) / len(salaries))
            s = sorted(salaries)
            print("médiane :", s[len(s) // 2])`),
          text('La moyenne, 107, ne décrit **personne** dans la boutique. La médiane, 35, décrit un employé typique. C’est pour cela que les rapports utilisent le salaire ou le revenu **médian**.'),
          note('ele', 'De grosses valeurs extrêmes dans les données ? Regardez la **médiane**, pas seulement la moyenne.')
        ]},
        {title: 'Bonus : les listes en compréhension', blocks: [
          text('Une façon courte de construire une liste à partir d’une autre, que vous verrez souvent dans le code des autres : `[expression for x in liste]`, avec éventuellement `if condition`.'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            bonus = [g + 1 for g in grades]
            passed = [g for g in grades if g >= 10]
            print(bonus)
            print(passed)`),
          note('pip', 'Lisez `[g + 1 for g in grades]` ainsi : « g + 1, **pour chaque** g de grades ». C’est le schéma liste vide + append en une ligne.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Salaires : `[30, 32, 35, 38, 400]`. Quel nombre décrit le mieux **un employé typique** ?', options: [
            {t: 'La moyenne : 107', why: 'Les 400 du patron tirent la moyenne vers le haut. Personne ne gagne environ 107.'},
            {t: 'La médiane : 35', ok: true, why: 'La médiane n’est pas déplacée par une seule valeur extrême.'}
          ]}),
          predict({code: py`
            s = sorted([7, 1, 4, 10])
            print((s[1] + s[2]) / 2)`,
            options: [{t: '5.5', ok: true, why: 'Trié : [1, 4, 7, 10]. Les deux valeurs du milieu sont 4 et 7.'}, {t: '2.5', why: 'Triez d’abord !'}, {t: '5.0', why: '(4 + 7) / 2 = 5.5.'}]}),
          predict({code: py`print([x * 2 for x in [1, 2, 3] if x != 2])`,
            options: [{t: '[2, 6]', ok: true, why: '2 est écarté par le `if` ; 1 et 3 sont doublés.'}, {t: '[2, 4, 6]', why: 'Le `if` retire x = 2.'}, {t: '[1, 3]', why: 'Les valeurs sont doublées.'}]})
        ]}
      ]},

      {title: 'Pratique', steps: [
        {title: 'À vous de jouer', blocks: [
          exercise({title: 'Aire d’un rectangle', level: 1,
            task: ['Écrivez une fonction `area(length, width)` qui **renvoie** l’aire.'],
            starter: 'def area(length, width):\n    \n',
            check: py`
              check(area(8.5, 6) == 51, "area(8.5, 6) renvoie 51")
              check(area(2, 3) == 6, "area(2, 3) renvoie 6")`,
            hint: 'Une ligne dans le corps : `return length * width`.',
            solution: py`
              def area(length, width):
                  return length * width`}),
          exercise({title: 'Votre propre mean()', level: 2,
            task: ['Écrivez `mean(values)` qui renvoie la moyenne d’une liste, **sans** utiliser `sum()`.'],
            starter: 'def mean(values):\n    \n',
            check: py`
              check("sum(" not in CODE, "Pas de sum() : utilisez une boucle")
              check(mean([12, 8, 15, 10, 17, 9]) == 71 / 6, "mean([12, 8, 15, 10, 17, 9]) est correct")
              check(mean([5]) == 5, "mean([5]) renvoie 5")`,
            hint: 'Accumulateur `total = 0`, une boucle, puis `return total / len(values)`.',
            solution: py`
              def mean(values):
                  total = 0
                  for v in values:
                      total += v
                  return total / len(values)`}),
          exercise({title: 'La mention, en fonction', level: 2,
            task: ['Écrivez `level(grade)` qui renvoie `"Très bien"` (≥ 16), `"Bien"` (≥ 14), `"Assez bien"` (≥ 12), `"Passable"` (≥ 10) ou `"Ajourné"`.'],
            starter: 'def level(grade):\n    \n',
            check: py`
              check(level(17) == "Très bien" and level(14) == "Bien", "17 → Très bien, 14 → Bien")
              check(level(12.5) == "Assez bien" and level(10) == "Passable" and level(3) == "Ajourné", "12.5 → Assez bien, 10 → Passable, 3 → Ajourné")`,
            hint: 'Un `if … return` par mention, de la plus haute à la plus basse, et un dernier `return "Ajourné"`.',
            solution: py`
              def level(grade):
                  if grade >= 16:
                      return "Très bien"
                  if grade >= 14:
                      return "Bien"
                  if grade >= 12:
                      return "Assez bien"
                  if grade >= 10:
                      return "Passable"
                  return "Ajourné"`}),
          exercise({title: 'median()', level: 3,
            task: ['Écrivez `median(values)`. Elle doit marcher avec un nombre **impair** et **pair** de valeurs, et ne doit **pas** modifier la liste d’origine.'],
            starter: 'def median(values):\n    \n',
            check: py`
              check(median([3, 1, 2]) == 2, "median([3, 1, 2]) vaut 2")
              check(median([12, 8, 15, 10, 17, 9]) == 11, "median([12, 8, 15, 10, 17, 9]) vaut 11")
              data = [5, 1, 4]
              median(data)
              check(data == [5, 1, 4], "La liste d'origine n'est pas modifiée (utilisez sorted(), pas .sort())")`,
            hint: '`s = sorted(values)` fait une **copie** triée. Puis utilisez `len(s) // 2` et `% 2`.',
            solution: py`
              def median(values):
                  s = sorted(values)
                  n = len(s)
                  mid = n // 2
                  if n % 2 == 1:
                      return s[mid]
                  return (s[mid - 1] + s[mid]) / 2`}),
          exercise({title: 'La boîte complète : stats()', level: 3,
            task: ['Écrivez `stats(values)` qui renvoie un **dict** avec les clés `"min"`, `"max"`, `"mean"` et `"median"`.', 'Vous pouvez définir `mean` et `median` dans la même cellule et les réutiliser.'],
            starter: 'def stats(values):\n    \n',
            check: py`
              r = stats([12, 8, 15, 10, 17, 9])
              check(isinstance(r, dict), "stats() renvoie un dict")
              check(r.get("min") == 8 and r.get("max") == 17, "min vaut 8 et max vaut 17")
              check(abs(r.get("mean", 0) - 71 / 6) < 1e-9, "mean est correct")
              check(r.get("median") == 11, "median vaut 11")`,
            hint: '`return {"min": min(values), "max": max(values), "mean": mean(values), "median": median(values)}`',
            solution: py`
              def mean(values):
                  return sum(values) / len(values)

              def median(values):
                  s = sorted(values)
                  mid = len(s) // 2
                  if len(s) % 2 == 1:
                      return s[mid]
                  return (s[mid - 1] + s[mid]) / 2

              def stats(values):
                  return {"min": min(values), "max": max(values), "mean": mean(values), "median": median(values)}

              print(stats([12, 8, 15, 10, 17, 9]))`})
        ]}
      ]},

      {title: 'Bilan', steps: [
        {title: 'Ce qu’il faut retenir', blocks: [
          note('ele', '- `def nom(params):` + un corps décalé. Rien ne se passe tant qu’on ne l’**appelle** pas : `nom(args)`.', '- `return` renvoie une valeur et arrête la fonction. Pas de `return` → `None`. `print` ne fait qu’afficher.',
            '- Valeurs par défaut `def f(x, n=2)`, arguments nommés `f(n=3, x=1)`.', '- Les variables d’une fonction sont **locales**.', '- La moyenne est tirée par les valeurs extrêmes ; la **médiane** non.')
        ]},
        {title: 'Devoir', blocks: [
          exercise({homework: true, title: 'Les nombres premiers', level: 3,
            task: ['1. Écrivez `is_prime(n)` qui renvoie `True` si `n` est un nombre premier (divisible seulement par 1 et par lui-même), `False` sinon. 1 n’est pas premier.', '2. Construisez la liste `primes` de tous les nombres premiers inférieurs à 50.'],
            starter: 'def is_prime(n):\n    \n',
            check: py`
              check(is_prime(7) is True and is_prime(9) is False and is_prime(1) is False and is_prime(2) is True, "is_prime marche pour 1, 2, 7 et 9")
              check(primes == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47], "primes est la liste des 15 nombres premiers inférieurs à 50")`,
            hint: 'Essayez tous les diviseurs `d` de 2 à n - 1 : si `n % d == 0`, renvoyez `False`. Après la boucle, renvoyez `True`.',
            solution: py`
              def is_prime(n):
                  if n < 2:
                      return False
                  for d in range(2, n):
                      if n % d == 0:
                          return False
                  return True

              primes = [n for n in range(50) if is_prime(n)]
              print(primes)`})
        ]}
      ]}
    ]
  });
})();
