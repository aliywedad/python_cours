/* Séance 5 · Listes et boucles — Français */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's04',
    intro: 'Les données, ce n’est jamais une seule valeur : ce sont **beaucoup** de valeurs. Les listes les contiennent, les boucles les parcourent. Avec ces deux outils, vous savez déjà calculer un total, une moyenne, un maximum.',
    goals: ['créer et modifier une **liste**', 'lire des valeurs par indice et par tranche', 'répéter avec `for` et `range()`', 'calculer une somme, un compte et un maximum **à la main** avec un accumulateur'],
    parts: [
      {title: 'Les listes', steps: [
        {title: 'Beaucoup de valeurs dans une variable', blocks: [
          text('Imaginez les notes d’une classe de 30 élèves. 30 variables `g1`, `g2`… `g30` ? Impossible à utiliser. Une **liste** garde beaucoup de valeurs ensemble, **dans l’ordre**, sous un seul nom.',
            'Une liste s’écrit entre **crochets** `[ ]`, les valeurs séparées par des virgules. Elle peut contenir des nombres, des chaînes, ou un mélange.'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            cities = ["Nouakchott", "Rosso", "Atar"]
            empty = []
            print(grades)
            print(cities)
            print(len(grades))      # combien de valeurs`),
          text('Comme les caractères d’une chaîne, chaque valeur a une position qui commence à **0**. `lst[0]` est la première, `lst[-1]` la dernière.'),
          code(py`
            cities = ["Nouakchott", "Rosso", "Atar"]
            print(cities[0])
            print(cities[2])
            print(cities[-1])`),
          note('bug', 'Demander une position qui n’existe pas (`cities[3]` ici) provoque une `IndexError`. La dernière position valide est `len(lst) - 1`.')
        ]},
        {title: 'Les tranches', blocks: [
          text('Exactement comme pour les chaînes, `lst[a:b]` prend les valeurs de la position `a` **jusqu’à b, non compris**. Laisser `a` ou `b` vide signifie « depuis le début » ou « jusqu’à la fin ». Un troisième nombre est le **pas**.'),
          code(py`
            years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
            print(years[0:3])    # les 3 premières
            print(years[:3])     # pareil
            print(years[-3:])    # les 3 dernières
            print(years[::2])    # une sur deux`),
          note('ele', 'Indices et tranches marchent pareil sur les chaînes et les listes : on commence à 0, la fin est exclue.')
        ]},
        {title: 'Modifier une liste', blocks: [
          text('Contrairement aux chaînes, les listes **peuvent changer** : on peut ajouter, remplacer et retirer des valeurs.',
            '| Opération | Ce qu’elle fait |', '|---|---|', '| `lst.append(x)` | ajoute `x` à la fin |', '| `lst[i] = x` | remplace la valeur en position `i` |',
            '| `lst.remove(x)` | retire le premier `x` |', '| `x in lst` | `x` est-il dans la liste ? (True / False) |'),
          code(py`
            cities = ["Nouakchott", "Rosso"]
            cities.append("Kiffa")
            print(cities)
            cities[1] = "Atar"
            print(cities)
            cities.remove("Nouakchott")
            print(cities)
            print("Kiffa" in cities, "Rosso" in cities)`),
          note('bug', '`lst.append(x)` modifie la liste et ne renvoie **rien**. Écrire `lst = lst.append(x)` détruit votre liste : elle devient `None`.')
        ]},
        {title: 'Les fonctions toutes prêtes', blocks: [
          text('Python a des fonctions toutes prêtes pour les listes de nombres :', '- `sum(lst)` : le total', '- `min(lst)`, `max(lst)` : le plus petit et le plus grand', '- `sorted(lst)` : une **nouvelle** copie triée (`reverse=True` pour le plus grand d’abord)'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            print(sum(grades), min(grades), max(grades))
            print(sum(grades) / len(grades))      # la moyenne
            print(sorted(grades))
            print(sorted(grades, reverse=True))
            print(grades)                         # inchangée`),
          text('Aujourd’hui, nous allons aussi refaire `sum` et `max` **à la main** avec des boucles. Pas parce que Python en a besoin, mais parce que c’est ainsi qu’on apprend à raisonner comme un programmeur, et cela vous aidera à comprendre pandas plus tard.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            x = [10, 20, 30, 40, 50]
            print(x[1:3])`,
            options: [
              {t: '[10, 20, 30]', why: 'La position 1 est 20.'},
              {t: '[20, 30]', ok: true, why: 'Positions 1 et 2. La fin (3) n’est pas comprise.'},
              {t: '[20, 30, 40]', why: 'La fin d’une tranche est exclue.'}
            ]}),
          predict({code: py`
            x = [3, 1, 2]
            x.append(5)
            print(len(x), x[-1])`,
            options: [{t: '4 5', ok: true, why: '`append` ajoute 5 à la fin : 4 valeurs, la dernière est 5.'}, {t: '3 2', why: '`append` a modifié la liste.'}, {t: '4 3', why: '`-1` est la dernière.'}]}),
          quiz({q: 'Vous voulez les notes triées de la meilleure à la moins bonne, **sans modifier** `grades`. Quelle ligne ?', options: [
            {t: '`sorted(grades, reverse=True)`', ok: true, why: '`sorted` renvoie une nouvelle liste triée ; `reverse=True` met la plus grande en premier.'},
            {t: '`grades[::-1]`', why: 'Cela inverse l’ordre, mais ne trie pas.'},
            {t: '`max(grades)`', why: 'Cela donne seulement la meilleure.'}
          ]}),
          quiz({q: 'Pour `cities = ["A", "B", "C"]`, que donne `cities[3]` ?', options: [
            {t: '`"C"`', why: '"C" est en position 2.'}, {t: 'une `IndexError`', ok: true, why: 'Les positions sont 0, 1, 2. Il n’y a pas de position 3.'}, {t: '`None`', why: 'Python lève une erreur à la place.'}]})
        ]}
      ]},

      {title: 'La boucle for', steps: [
        {title: 'Faire quelque chose pour chaque valeur', blocks: [
          text('Une **boucle** répète un bloc de code. La boucle `for` le répète **une fois pour chaque valeur d’une liste** :'),
          code(py`
            cities = ["Nouakchott", "Nouadhibou", "Rosso"]
            for city in cities:
                print("Bonjour", city)
            print("Terminé")`),
          text('Lisez-la ainsi : « **pour chaque** `city` **dans** `cities`, fais le bloc décalé ». Comment ça marche :',
            '1. `city` reçoit la première valeur, `"Nouakchott"`, et le bloc s’exécute ;', '2. `city` reçoit la deuxième valeur, et le bloc s’exécute encore ;', '3. … jusqu’à la dernière valeur. Ensuite Python continue après la boucle.',
            'Le nom `city` est à vous de le choisir : prenez un nom qui décrit **un** élément (`city` pour `cities`, `g` ou `grade` pour `grades`).'),
          note('ele', 'Mêmes règles que pour `if` : deux-points `:` au bout de la ligne `for`, et un bloc décalé.')
        ]},
        {title: 'range() : compter', blocks: [
          text('Pour répéter quelque chose un certain nombre de fois, ou pour compter, utilisez `range()` :',
            '- `range(5)` → 0, 1, 2, 3, 4 (5 valeurs, 5 **non** compris)', '- `range(2, 6)` → 2, 3, 4, 5', '- `range(0, 20, 5)` → 0, 5, 10, 15 (un pas de 5)'),
          code(py`
            for i in range(5):
                print("tour", i)`),
          code(py`
            for year in range(2020, 2026):
                print(year)`),
          note('pip', '`list(range(…))` transforme un range en liste, pour voir toutes ses valeurs d’un coup.')
        ]},
        {title: 'Position et valeur ensemble', blocks: [
          text('Parfois on a deux listes qui vont ensemble : des années et des taux. Trois façons de les parcourir :'),
          code(py`
            years = [2023, 2024, 2025]
            rates = [15.0, 22.1, 18.8]

            for i in range(len(years)):          # 1. avec les positions
                print(years[i], rates[i])

            for year, rate in zip(years, rates): # 2. zip : des paires de valeurs
                print(f"{year} : {rate} %")

            for i, year in enumerate(years):     # 3. enumerate : position + valeur
                print(i, year)`),
          text('`zip` est le plus propre quand on a deux listes de même longueur.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            for n in [3, 1, 2]:
                print(n * 10)`,
            options: [
              {t: '60', why: 'Le bloc s’exécute une fois **par valeur**.'},
              {t: '30\n10\n20', ok: true, why: 'La boucle garde l’ordre de la liste.'},
              {t: '10\n20\n30', why: 'Une boucle ne trie pas.'}
            ]}),
          predict({code: py`print(list(range(2, 10, 3)))`,
            options: [
              {t: '[2, 5, 8]', ok: true, why: 'On part de 2, on ajoute 3, on s’arrête **avant** 10.'},
              {t: '[2, 5, 8, 11]', why: '11 dépasse 10.'},
              {t: '[2, 3, 4, 5, 6, 7, 8, 9]', why: 'Le troisième nombre est le pas.'}
            ]}),
          quiz({q: 'Combien de fois `for i in range(4):` exécute-t-il son bloc ?', options: [
            {t: '3', why: '0, 1, 2, 3…'}, {t: '4', ok: true, why: 'i prend 0, 1, 2, 3 : quatre fois.'}, {t: '5', why: '4 n’est pas compris.'}]}),
          predict({code: py`
            for word in ["tea", "rice"]:
                print(word.upper())
            print("fin")`,
            options: [{t: 'TEA\nRICE\nfin', ok: true, why: 'La boucle tourne deux fois, puis la dernière ligne (non décalée) s’exécute une fois.'}, {t: 'TEA\nfin\nRICE\nfin', why: '`print("fin")` est hors de la boucle.'}, {t: 'tea\nrice\nfin', why: '`.upper()` est appliqué.'}]})
        ]}
      ]},

      {title: 'Les accumulateurs : calculer à la main', steps: [
        {title: 'Le schéma du total', blocks: [
          text('Comment `sum()` marche-t-il à l’intérieur ? Avec un **accumulateur** : une variable qui collecte un résultat au fil de la boucle.',
            '1. **Avant** la boucle, créez la boîte avec une valeur de départ : `total = 0`.', '2. **Dans** la boucle, mettez-la à jour avec chaque valeur : `total = total + g`.', '3. **Après** la boucle, la boîte contient le résultat.'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            total = 0
            for g in grades:
                total = total + g
                print("après", g, "→ total =", total)
            print("Total :", total)
            print("Moyenne :", total / len(grades))`, {note: 'Le `print` dans la boucle montre la boîte qui grandit. Retirez-le quand vous avez compris.'}),
          note('bug', 'Mettez `total = 0` **avant** la boucle. Dans la boucle, il retomberait à 0 à chaque tour.')
        ]},
        {title: 'Compter', blocks: [
          text('Pour **compter** combien de valeurs respectent une condition, l’accumulateur part de 0 et augmente de 1 seulement quand la condition est vraie. `x += 1` est un raccourci pour `x = x + 1`.'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            passed = 0
            for g in grades:
                if g >= 10:
                    passed += 1
            print(passed, "élèves admis sur", len(grades))`),
          text('Remarquez les **deux niveaux** d’indentation : le `if` est dans le `for`, et `passed += 1` est dans le `if`.')
        ]},
        {title: 'Le maximum à la main', blocks: [
          text('Idée : garder la **meilleure valeur jusqu’ici**. On commence avec la première valeur de la liste ; puis on la compare à chaque valeur ; si une valeur est plus grande, elle devient la nouvelle meilleure.'),
          code(py`
            rates = [7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]
            best = rates[0]
            for r in rates:
                if r > best:
                    best = r
            print("Meilleur taux du bac 2015–2025 :", best, "%")`, {title: 'Les vrais taux du bac'}),
          text('Pourquoi commencer par `rates[0]` et pas par 0 ? Parce que si toutes les valeurs étaient négatives, 0 « gagnerait » alors qu’il n’est pas dans la liste.')
        ]},
        {title: 'Construire une nouvelle liste', blocks: [
          text('Dernier schéma : **filtrer**. On part d’une liste vide, et on fait `append` seulement des valeurs qu’on veut garder.'),
          code(py`
            grades = [12, 8, 15, 10, 17, 9]
            good = []
            for g in grades:
                if g >= 12:
                    good.append(g)
            print(good)`),
          note('pip', 'Gardez ces quatre schémas en tête (total, compte, max, filtre). pandas fait chacun d’eux en une ligne, et vous comprendrez ce qu’il fait à l’intérieur.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            count = 0
            for w in ["tea", "rice", "tea", "milk", "tea"]:
                if w == "tea":
                    count += 1
            print(count)`,
            options: [{t: '3', ok: true, why: '"tea" apparaît 3 fois.'}, {t: '5', why: 'Seuls les mots égaux à "tea" sont comptés.'}, {t: '1', why: '`count` continue de grandir, il est créé avant la boucle.'}]}),
          predict({code: py`
            total = 0
            for i in range(1, 4):
                total += i
            print(total)`,
            options: [{t: '6', ok: true, why: '1 + 2 + 3 = 6.'}, {t: '10', why: '4 n’est pas compris.'}, {t: '3', why: '`total` additionne chaque valeur.'}]}),
          predict({q: 'Où est l’erreur ? Qu’affiche ce code ?', code: py`
            for g in [5, 7, 9]:
                total = 0
                total += g
            print(total)`,
            options: [{t: '21', why: 'Regardez où est `total = 0`.'}, {t: '9', ok: true, why: '`total` repart de 0 à chaque tour : seule la dernière valeur reste. Mettez `total = 0` avant la boucle.'}, {t: '0', why: 'Le dernier tour ajoute 9.'}]}),
          quiz({q: 'Pourquoi commencer par `best = rates[0]` et pas `best = 0` ?', options: [
            {t: 'C’est plus rapide', why: 'La vitesse n’est pas la question.'},
            {t: 'Avec seulement des nombres négatifs, `best = 0` donnerait une réponse fausse', ok: true, why: 'Pour `[-5, -2, -9]` le maximum est -2, pas 0.'},
            {t: 'Python n’accepte pas 0', why: 'Il l’accepte, mais le résultat peut être faux.'}
          ]})
        ]}
      ]},

      {title: 'Pratique', steps: [
        {title: 'À vous de jouer', blocks: [
          exercise({title: 'Afficher chaque note', level: 1,
            task: ['Affichez chaque note de la liste sur sa propre ligne, avec une boucle `for`.'],
            starter: 'grades = [12, 8, 15, 10, 17, 9]\n',
            check: py`check(OUTPUT.split() == ["12", "8", "15", "10", "17", "9"], "Les 6 notes sont affichées, une par ligne, dans l'ordre")`,
            hint: '`for g in grades:` puis `print(g)` décalé.',
            solution: py`
              grades = [12, 8, 15, 10, 17, 9]
              for g in grades:
                  print(g)`}),
          exercise({title: 'Somme, moyenne et maximum sans aide', level: 2,
            task: ['Calculez `total`, `average` et `biggest` **sans** `sum()` ni `max()` : seulement une boucle.'],
            starter: 'grades = [12, 8, 15, 10, 17, 9]\n',
            check: py`
              check("sum(" not in CODE and "max(" not in CODE, "Ni sum() ni max() : seulement une boucle")
              check(total == 71, "total vaut 71")
              check(abs(average - 71 / 6) < 1e-9, "average vaut total / 6")
              check(biggest == 17, "biggest vaut 17")`,
            hint: 'Deux accumulateurs dans la même boucle : `total = 0` et `biggest = grades[0]` avant la boucle.',
            solution: py`
              grades = [12, 8, 15, 10, 17, 9]
              total = 0
              biggest = grades[0]
              for g in grades:
                  total = total + g
                  if g > biggest:
                      biggest = g
              average = total / len(grades)
              print(total, average, biggest)`}),
          exercise({title: 'Combien d’admis ?', level: 2,
            task: ['Comptez dans `passed` combien d’élèves ont **10 ou plus**, et affichez `4 / 6 admis`.'],
            starter: 'grades = [12, 8, 15, 10, 17, 9]\n',
            check: py`
              check(passed == 4, "passed vaut 4")
              check("4 / 6 admis" in OUTPUT, "Affiche : 4 / 6 admis")`,
            hint: 'Compteur à 0, `+= 1` dans un `if`. Utilisez `len(grades)` pour le 6.',
            solution: py`
              grades = [12, 8, 15, 10, 17, 9]
              passed = 0
              for g in grades:
                  if g >= 10:
                      passed += 1
              print(f"{passed} / {len(grades)} admis")`}),
          exercise({title: 'Au-dessus de la moyenne', level: 3,
            task: ['Construisez une liste `above` avec seulement les notes **strictement au-dessus de la moyenne** de la classe.'],
            starter: 'grades = [12, 8, 15, 10, 17, 9]\n',
            check: py`check(above == [12, 15, 17], "above vaut [12, 15, 17]")`,
            hint: 'Deux étapes : d’abord calculer la moyenne, puis une boucle qui remplit `above` avec `append`.',
            solution: py`
              grades = [12, 8, 15, 10, 17, 9]
              average = sum(grades) / len(grades)
              above = []
              for g in grades:
                  if g > average:
                      above.append(g)
              print(above)`}),
          exercise({title: 'La meilleure année du bac', level: 3,
            task: ['Avec les deux listes, trouvez l’**année** du meilleur taux d’admission. Rangez-la dans `best_year`.'],
            starter: 'years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]\nrates = [7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]\n',
            check: py`check(best_year == 2024, "best_year vaut 2024")`,
            hint: 'Gardez deux « meilleurs jusqu’ici » : le meilleur taux et son année. Parcourez avec `zip(years, rates)`.',
            solution: py`
              years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
              rates = [7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]
              best_rate = rates[0]
              best_year = years[0]
              for y, r in zip(years, rates):
                  if r > best_rate:
                      best_rate = r
                      best_year = y
              print(best_year, best_rate)`})
        ]}
      ]},

      {title: 'Bilan', steps: [
        {title: 'Ce qu’il faut retenir', blocks: [
          note('ele', '- Une liste : `[a, b, c]`, `len()`, `lst[0]`, `lst[-1]`, `lst[a:b]` (b exclu).', '- `.append()`, `in`, `sum min max sorted`.',
            '- `for x in lst:` exécute le bloc une fois par valeur. `range(n)` compte de 0 à n-1. `zip` parcourt deux listes ensemble.',
            '- Accumulateur : le créer **avant** la boucle, le mettre à jour **dedans**, le lire **après**.')
        ]},
        {title: 'Devoir', blocks: [
          exercise({homework: true, title: 'Table de multiplication', level: 1,
            task: ['Affichez la table de multiplication de `n` de 1 à 10, comme `7 x 1 = 7` … `7 x 10 = 70`.'],
            starter: 'n = 7\n',
            check: py`
              lines = [l for l in OUTPUT.split("\n") if l.strip()]
              check(len(lines) == 10, "10 lignes sont affichées")
              check("7 x 1 = 7" in OUTPUT and "7 x 10 = 70" in OUTPUT, "De 7 x 1 = 7 à 7 x 10 = 70")`,
            hint: '`for i in range(1, 11):` et une f-string.',
            solution: py`
              n = 7
              for i in range(1, 11):
                  print(f"{n} x {i} = {n * i}")`})
        ]}
      ]}
    ]
  });
})();
