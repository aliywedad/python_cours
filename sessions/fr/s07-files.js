/* Séance 8 · Fichiers, modules, mini-projet — Français
   Mini-projet : analyser bac.csv en Python pur (refait avec pandas en séance 10). */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, html, py} = B;

  Course.session({
    id: 's07',
    intro: 'Les vraies données vivent dans des **fichiers**. Aujourd’hui vous en ouvrez un, vous le lisez, et vous répondez à de vraies questions sur le bac mauritanien, avec seulement le Python que vous connaissez déjà.',
    goals: ['utiliser un module avec `import`', 'lire un fichier texte et un fichier CSV (`csv.DictReader`)', 'convertir les valeurs texte en nombres', 'protéger du code avec `try / except`', 'terminer une petite analyse de données en Python pur'],
    parts: [
      {title: 'Les modules', steps: [
        {title: 'import : emprunter des outils', blocks: [
          text('Python est livré avec des centaines d’outils tout prêts, regroupés en **modules** : `math` pour les mathématiques, `statistics` pour les statistiques, `random` pour le hasard, `csv` pour les fichiers CSV… Ils ne sont pas chargés par défaut. `import` rend un module disponible, puis on utilise ses outils avec un **point** : `module.outil`.'),
          code(py`
            import math
            print(math.sqrt(81))          # racine carrée
            print(math.pi)
            print(math.ceil(4.1), math.floor(4.9))   # arrondi au-dessus, au-dessous`),
          code(py`
            import statistics
            grades = [12, 8, 15, 10, 17, 9]
            print(statistics.mean(grades))
            print(statistics.median(grades))`, {note: '`statistics.median` donne 11, comme **votre** `median()` de la séance dernière. Vous savez maintenant ce qui se passe à l’intérieur.'})
        ]},
        {title: 'D’autres façons d’importer', blocks: [
          text('Trois formes que vous rencontrerez :', '- `import math` → on écrit `math.sqrt(16)`', '- `from math import sqrt` → on écrit `sqrt(16)` directement', '- `import statistics as st` → un **surnom** : `st.mean(…)`'),
          code(py`
            from statistics import mean, median
            print(mean([1, 2, 3]), median([1, 2, 3, 10]))

            import random
            random.seed(1)                 # les mêmes nombres « au hasard » à chaque fois
            print(random.randint(1, 6))    # un dé
            print(random.choice(["Rosso", "Atar", "Kiffa"]))`),
          note('ele', 'En analyse de données, vous écrirez ces lignes en haut de presque chaque notebook : `import pandas as pd`, `import numpy as np`, `import matplotlib.pyplot as plt`.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Après `import math`, comment appeler la racine carrée ?', options: [
            {t: '`sqrt(16)`', why: 'Avec `import math`, écrivez d’abord le nom du module.'},
            {t: '`math.sqrt(16)`', ok: true, why: 'Module, point, fonction.'},
            {t: '`math(sqrt(16))`', why: '`math` n’est pas une fonction.'}
          ]}),
          quiz({q: 'Que fait `import pandas as pd` ?', options: [
            {t: 'Il installe pandas', why: '`import` charge seulement un module déjà installé.'}, {t: 'Il charge pandas sous le nom court `pd`', ok: true, why: 'Ensuite on écrit `pd.read_csv(…)` au lieu de `pandas.read_csv(…)`.'}, {t: 'Il crée une variable pd = "pandas"', why: 'Il donne accès à tout le module.'}]}),
          predict({code: py`
            import math
            print(math.floor(7.9) + math.ceil(0.1))`,
            options: [{t: '8', ok: true, why: 'floor(7.9) = 7 et ceil(0.1) = 1.'}, {t: '9', why: '`floor` arrondit vers le bas : 7.'}, {t: '8.0', why: 'floor et ceil donnent des entiers.'}]})
        ]}
      ]},

      {title: 'Lire un fichier', steps: [
        {title: 'Qu’est-ce qu’un fichier CSV ?', blocks: [
          text('**CSV** signifie Comma-Separated Values (valeurs séparées par des virgules). C’est un simple fichier **texte** où :', '- chaque **ligne** est une **ligne** du tableau ;', '- des **virgules** séparent les **colonnes** ;', '- la **première ligne** contient en général les noms des colonnes (l’**en-tête**).',
            'On peut ouvrir un CSV dans un tableur ou un éditeur de texte. Voici les premières lignes de `bac.csv`, les vrais résultats du bac mauritanien :'),
          html('<pre class="csv-preview" dir="ltr">year,candidates,admitted,rate\n2015,41986,3134,7.5\n2016,45026,2667,5.9\n2017,49993,3975,8.0</pre>'),
          note('pip', 'Ce fichier est prêt dans le Python du navigateur. Sur votre ordinateur, mettez le CSV dans le même dossier que votre notebook. La page **Données** permet de le télécharger.')
        ]},
        {title: 'Ouvrir et lire un fichier', blocks: [
          text('`open("nom")` ouvre un fichier. Le mieux est de le faire dans un bloc `with` : le fichier est **fermé automatiquement** à la fin du bloc, même en cas d’erreur. `f.read()` donne tout le contenu sous forme d’**une seule chaîne**.'),
          code(py`
            with open("bac.csv") as f:
                content = f.read()
            print(content)
            print(type(content), len(content), "caractères")`),
          text('Un fichier peut aussi se lire **ligne par ligne**, avec une boucle `for` : chaque tour donne une ligne (une chaîne, avec son `\\n` à la fin). `.strip()` l’enlève, `.split(",")` coupe la ligne à chaque virgule.'),
          code(py`
            with open("bac.csv") as f:
                for line in f:
                    parts = line.strip().split(",")
                    print(parts)`)
        ]},
        {title: 'csv.DictReader : des lignes en dicts', blocks: [
          text('Découper à la main marche, mais casse facilement (une virgule dans un nom…). Le module `csv` le fait correctement. `csv.DictReader` lit l’en-tête et transforme **chaque ligne en dict**, avec les noms de colonnes comme clés. Rappel : une liste de dicts est un tableau !'),
          code(py`
            import csv
            with open("bac.csv") as f:
                rows = list(csv.DictReader(f))

            print(len(rows), "lignes")
            print(rows[0])
            print(rows[0]["admitted"], type(rows[0]["admitted"]))`),
          note('bug', 'Tout ce qu’on lit dans un fichier texte est du **texte** : `"3134"`, pas `3134`. Avant de calculer, **convertissez**.'),
          code(py`
            import csv
            with open("bac.csv") as f:
                rows = list(csv.DictReader(f))

            for r in rows:
                r["year"] = int(r["year"])
                r["candidates"] = int(r["candidates"])
                r["admitted"] = int(r["admitted"])
                r["rate"] = float(r["rate"])
            print(rows[-1])`, {title: 'Convertir une fois, au début', note: 'Bonne habitude : convertir toutes les colonnes juste après la lecture, puis travailler avec de vrais nombres.'})
        ]},
        {title: 'Écrire un fichier', blocks: [
          text('`open("nom", "w")` ouvre un fichier en **écriture** (il est créé, ou **remplacé** s’il existe). `f.write(texte)` écrit du texte ; ajoutez `\\n` vous-même pour passer à la ligne. `"a"` (append) ajoute à la fin au lieu de remplacer.'),
          code(py`
            with open("report.txt", "w") as f:
                f.write("Rapport sur le bac\n")
                f.write("Meilleur taux : 22.1 % en 2024\n")

            with open("report.txt") as f:
                print(f.read())`)
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({q: 'Toute valeur lue dans un fichier est…', code: py`
            with open("bac.csv") as f:
                lines = f.readlines()
            year = lines[1].split(",")[0]
            print(type(year))`,
            options: [{t: "<class 'int'>", why: 'Un fichier, c’est du texte. Python ne devine pas.'}, {t: "<class 'str'>", ok: true, why: 'Tout dans un fichier texte est du texte. Convertissez avec `int(year)`.'}], mono: true}),
          predict({code: py`print("2024,47217,10422".split(","))`,
            options: [{t: "['2024', '47217', '10422']", ok: true, why: '`split(",")` coupe à chaque virgule et donne une liste de chaînes.'}, {t: '[2024, 47217, 10422]', why: 'Les morceaux sont toujours du texte.'}, {t: "['2024,47217,10422']", why: 'Le texte est coupé à chaque virgule.'}]}),
          quiz({q: 'Que fait `open("data.txt", "w")` si `data.txt` existe déjà ?', options: [
            {t: 'Il ajoute à la fin', why: 'C’est `"a"`.'}, {t: 'Il remplace le contenu', ok: true, why: '`"w"` repart d’un fichier vide. Attention !'}, {t: 'Il lève une erreur', why: 'Pas d’erreur : l’ancien contenu est perdu.'}]}),
          quiz({q: 'Avec `csv.DictReader`, chaque ligne est…', options: [
            {t: 'un dict dont les clés sont les noms de colonnes', ok: true, why: 'On écrit donc `row["rate"]` au lieu de `row[3]`.'}, {t: 'une liste de nombres', why: 'Les valeurs sont des chaînes, et la ligne est un dict.'}, {t: 'une longue chaîne', why: 'C’est ce que donne `f.read()`.'}]})
        ]}
      ]},

      {title: 'Quand ça se passe mal : try / except', steps: [
        {title: 'Attraper une erreur', blocks: [
          text('Les vraies données sont sales : une case vide, `"n/a"`, une faute de frappe. Normalement, une seule mauvaise valeur arrête tout le programme avec une erreur. `try / except` permet d’**attraper** l’erreur et de décider quoi faire :',
            '- le code dans `try:` est tenté ;', '- si une erreur du type indiqué se produit, Python saute dans `except …:` au lieu de s’arrêter.'),
          code(py`
            values = ["12", "15.5", "n/a", "", "9"]
            numbers = []
            for v in values:
                try:
                    numbers.append(float(v))
                except ValueError:
                    print("ignoré :", repr(v))
            print(numbers)`, {note: '`repr(v)` montre la valeur avec ses guillemets, pour voir une chaîne vide `\'\'`.'}),
          note('bug', 'N’écrivez pas un `except:` tout seul qui cache **toutes** les erreurs : vous cacheriez aussi vos propres fautes de frappe. Nommez l’erreur attendue : `except ValueError:`.')
        ]},
        {title: 'Redemander jusqu’à ce que ce soit bon', blocks: [
          text('`while condition:` répète un bloc **tant que** la condition est vraie. `while True:` répète indéfiniment… jusqu’à ce qu’un `break` sorte de la boucle. Avec `try`, on obtient une question robuste :'),
          code(py`
            while True:
                answer = input("Une note entre 0 et 20 : ")
                try:
                    grade = float(answer)
                    if 0 <= grade <= 20:
                        break              # sortir de la boucle
                    print("Hors limites, recommencez.")
                except ValueError:
                    print("Ce n'est pas un nombre, recommencez.")
            print("OK :", grade)`, {inputs: ['bonjour', '25', '14.5'], title: 'Une boucle while', note: 'Cette cellule répond `bonjour`, puis `25`, puis `14.5`.'})
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            try:
                x = int("abc")
                print("converti")
            except ValueError:
                print("pas un nombre")`,
            options: [{t: 'pas un nombre', ok: true, why: '`int("abc")` échoue : Python saute dans `except`, le `print("converti")` ne s’exécute jamais.'}, {t: 'converti', why: 'La conversion échoue d’abord.'}, {t: 'ValueError', why: 'L’erreur est attrapée par `except`.'}]}),
          quiz({q: 'Pourquoi `except ValueError:` vaut-il mieux qu’un `except:` tout seul ?', options: [
            {t: 'C’est plus rapide', why: 'La vitesse n’est pas la question.'}, {t: 'Il attrape seulement l’erreur attendue, et montre encore vos autres erreurs', ok: true, why: 'Un `except` seul cacherait aussi une `NameError` due à une faute de frappe.'}, {t: 'Un except seul est interdit', why: 'Il est permis, mais dangereux.'}]}),
          predict({code: py`
            n = 0
            while n < 3:
                n += 1
            print(n)`,
            options: [{t: '3', ok: true, why: 'La boucle s’arrête quand `n < 3` devient faux, c’est-à-dire quand n = 3.'}, {t: '2', why: 'n est augmenté une dernière fois quand il vaut 2.'}, {t: '0', why: 'La boucle tourne avant le print.'}]})
        ]}
      ]},

      {title: 'Mini-projet : le bac, 2015–2025', steps: [
        {title: 'Les questions', blocks: [
          text('Vous êtes analyste de données pour un journal. Avec **seulement** `csv`, des boucles, des dicts et vos fonctions, répondez :',
            '1. Combien d’années contient le fichier ?', '2. Quel est le taux d’admission **moyen** ?', '3. Quelle année a eu le **meilleur** taux ? Le pire ?', '4. Combien de candidats au total sur les 11 années ?', '5. Écrivez un court rapport dans `report.txt`.'),
          note('owl', 'Avant de calculer : regardez le fichier. Quelle année **pensez-vous** être la meilleure ? Notez votre intuition, puis vérifiez.'),
          teacher('Faire travailler les élèves en binômes environ 40 minutes. Ce mini-projet est noté (20 %). En séance 10, ils le refont en pandas en 5 lignes environ : le contraste est l’objectif.')
        ]},
        {title: 'Étape 1 · Charger et convertir', blocks: [
          exercise({title: 'Charger le tableau', level: 1,
            task: ['Lisez `bac.csv` dans une liste de dicts `rows`, et convertissez `year`, `candidates`, `admitted` en `int` et `rate` en `float`.'],
            starter: 'import csv\n\n',
            check: py`
              check(len(rows) == 11, "rows a 11 lignes")
              check(all(isinstance(r["year"], int) and isinstance(r["admitted"], int) for r in rows), "year et admitted sont des int")
              check(all(isinstance(r["rate"], float) for r in rows), "rate est un float")`,
            hint: 'Reprenez le schéma de l’étape « csv.DictReader ».',
            solution: py`
              import csv
              with open("bac.csv") as f:
                  rows = list(csv.DictReader(f))
              for r in rows:
                  r["year"] = int(r["year"])
                  r["candidates"] = int(r["candidates"])
                  r["admitted"] = int(r["admitted"])
                  r["rate"] = float(r["rate"])
              print(rows[0])`})
        ]},
        {title: 'Étape 2 · Répondre aux questions', blocks: [
          exercise({title: 'L’analyse', level: 3,
            task: ['Créez ces variables :', '- `n_years` : le nombre d’années', '- `avg_rate` : la moyenne de la colonne `rate`', '- `best_year`, `worst_year`', '- `total_candidates`', 'Affichez une courte phrase pour chacune.'],
            starter: py`
              import csv
              with open("bac.csv") as f:
                  rows = list(csv.DictReader(f))
              for r in rows:
                  r["year"] = int(r["year"])
                  r["candidates"] = int(r["candidates"])
                  r["admitted"] = int(r["admitted"])
                  r["rate"] = float(r["rate"])

              # votre analyse ici
              `,
            check: py`
              check(n_years == 11, "n_years vaut 11")
              check(abs(avg_rate - 12.0) < 0.001, "avg_rate vaut 12.0")
              check(best_year == 2024, "best_year vaut 2024")
              check(worst_year == 2016, "worst_year vaut 2016")
              check(total_candidates == 520586, "total_candidates vaut 520 586")`,
            hint: ['- `n_years = len(rows)`', '- une boucle avec des accumulateurs pour le total des taux et le total des candidats', '- le schéma « meilleur jusqu’ici » pour la meilleure et la pire année, en comparant `r["rate"]`'],
            solution: py`
              import csv
              with open("bac.csv") as f:
                  rows = list(csv.DictReader(f))
              for r in rows:
                  r["year"] = int(r["year"])
                  r["candidates"] = int(r["candidates"])
                  r["admitted"] = int(r["admitted"])
                  r["rate"] = float(r["rate"])

              n_years = len(rows)
              total_rate = 0
              total_candidates = 0
              best = rows[0]
              worst = rows[0]
              for r in rows:
                  total_rate += r["rate"]
                  total_candidates += r["candidates"]
                  if r["rate"] > best["rate"]:
                      best = r
                  if r["rate"] < worst["rate"]:
                      worst = r
              avg_rate = total_rate / n_years
              best_year = best["year"]
              worst_year = worst["year"]

              print(f"{n_years} années de données")
              print(f"Taux moyen : {avg_rate:.1f} %")
              print(f"Meilleure année : {best_year} ({best['rate']} %)")
              print(f"Pire année : {worst_year} ({worst['rate']} %)")
              print(f"Total des candidats : {total_candidates}")`,
            explain: ['Remarquez : la moyenne des taux annuels (12.0 %) n’est pas exactement total des admis / total des candidats (63 222 / 520 586 = 12.1 %). Les années avec plus de candidats devraient peser plus. Ici l’écart est petit, mais il peut être grand. Bonne question pour la classe : lequel est « le » taux moyen ?']})
        ]},
        {title: 'Étape 3 · Écrire le rapport', blocks: [
          exercise({title: 'report.txt', level: 2,
            task: ['Écrivez un fichier `report.txt` d’au moins 3 lignes qui résume vos résultats (meilleure année, pire année, taux moyen). Puis relisez-le et affichez-le.'],
            starter: '',
            check: py`
              txt = open("report.txt").read()
              check(len([l for l in txt.split("\n") if l.strip()]) >= 3, "report.txt a au moins 3 lignes")
              check("2024" in txt and "2016" in txt, "La meilleure (2024) et la pire (2016) années sont dans le rapport")`,
            hint: '`with open("report.txt", "w") as f:` puis `f.write("...\\n")` trois fois.',
            solution: py`
              with open("report.txt", "w") as f:
                  f.write("Rapport sur le bac 2015-2025\n")
                  f.write("Meilleure année : 2024 (22.1 %)\n")
                  f.write("Pire année : 2016 (5.9 %)\n")
                  f.write("Taux moyen : 12.0 %\n")
              print(open("report.txt").read())`})
        ]}
      ]},

      {title: 'Bilan', steps: [
        {title: 'Ce qu’il faut retenir', blocks: [
          note('ele', '- `import module` puis `module.outil()`. `from module import outil`. `as` donne un surnom.', '- `with open("fichier") as f:` lit un fichier ; `"w"` écrit (remplace), `"a"` ajoute.',
            '- `csv.DictReader` → une liste de dicts. **Tout est du texte** : convertissez d’abord.', '- `try / except ValueError:` survit aux mauvaises valeurs. `while` répète tant qu’une condition est vraie.'),
          note('pip', 'Vous venez de faire toute une analyse avec des boucles : beaucoup de lignes pour des questions simples. À la prochaine séance, **NumPy** puis **pandas** font la même chose en quelques lignes. Mais maintenant, vous savez ce qu’ils font à l’intérieur.')
        ]},
        {title: 'Devoir', blocks: [
          exercise({homework: true, title: 'Le fichier des élèves : qui révise le plus ?', level: 3,
            task: ['Lisez `students.csv` (40 élèves imaginaires). Calculez :', '- `avg_math` : la moyenne en maths', '- `top_student` : le **nom** de l’élève qui a le plus de `study_hours` (le premier en cas d’égalité)', '- `city_counts` : un dict avec le nombre d’élèves par ville'],
            starter: 'import csv\n\n',
            check: py`
              import csv
              with open("students.csv") as f:
                  rs = list(csv.DictReader(f))
              m = sum(float(r["math"]) for r in rs) / len(rs)
              check(abs(avg_math - m) < 1e-6, "avg_math est correct")
              best = max(rs, key=lambda r: int(r["study_hours"]))
              check(top_student == best["name"], "top_student est le bon nom")
              cc = {}
              for r in rs:
                  cc[r["city"]] = cc.get(r["city"], 0) + 1
              check(city_counts == cc, "city_counts est correct")`,
            hint: 'Même schéma que le mini-projet. Convertissez `math` avec `float()` et `study_hours` avec `int()`.',
            solution: py`
              import csv
              with open("students.csv") as f:
                  rows = list(csv.DictReader(f))

              total = 0
              best = rows[0]
              city_counts = {}
              for r in rows:
                  total += float(r["math"])
                  if int(r["study_hours"]) > int(best["study_hours"]):
                      best = r
                  city_counts[r["city"]] = city_counts.get(r["city"], 0) + 1
              avg_math = total / len(rows)
              top_student = best["name"]
              print(avg_math, top_student, city_counts)`})
        ]}
      ]}
    ]
  });
})();
