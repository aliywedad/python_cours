/* Séance 6 · Dictionnaires — Français */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's05',
    intro: 'Une liste retrouve les valeurs par **position**. Un dictionnaire les retrouve par **nom**. Et une liste de dictionnaires, c’est… un tableau. C’est le pont vers pandas.',
    goals: ['créer un dict et lire des valeurs par **clé**', 'ajouter, modifier et parcourir les clés et les valeurs', '**compter** des choses avec un dict', 'voir une liste de dicts comme un **tableau** de données'],
    parts: [
      {title: 'Clé → valeur', steps: [
        {title: 'Qu’est-ce qu’un dictionnaire ?', blocks: [
          text('Dans une liste, on trouve une valeur par sa **position** : `grades[2]`. Mais qu’y a-t-il en position 2 ? Il faut s’en souvenir. Pour une fiche d’élève, c’est bien plus clair de dire « le **nom** », « la **ville** », « la note de **maths** ».',
            'Un **dictionnaire** (`dict`) range des **paires** `clé: valeur`, entre **accolades** `{ }`. La **clé** est une étiquette (souvent une chaîne), la **valeur** peut être n’importe quoi. On retrouve une valeur par sa clé, comme un mot dans un vrai dictionnaire.'),
          code(py`
            student = {"name": "Mariem", "age": 18, "city": "Rosso", "math": 14.5}
            print(student)
            print(student["name"])
            print(student["math"])
            print(len(student))      # nombre de paires`),
          note('ele', 'Liste : `lst[0]` (une position). Dict : `d["name"]` (une clé). Mêmes crochets pour lire, sens différent.')
        ]},
        {title: 'Ajouter et modifier', blocks: [
          text('Écrire `d[clé] = valeur` fait l’une de deux choses :', '- si la clé **n’existe pas** encore, la paire est **ajoutée** ;', '- si la clé **existe déjà**, sa valeur est **remplacée**.', 'Les clés sont **uniques** : un dict ne peut pas avoir deux fois la même clé.'),
          code(py`
            student = {"name": "Mariem", "age": 18}
            student["city"] = "Rosso"     # nouvelle clé → ajoutée
            student["age"] = 19           # clé existante → remplacée
            print(student)
            print("city" in student)      # cette clé existe-t-elle ?
            del student["age"]            # retirer une clé
            print(student)`)
        ]},
        {title: 'Une clé absente', blocks: [
          text('Lire une clé qui n’existe pas provoque une erreur, `KeyError`. Elle vient en général d’une faute de frappe ou d’une majuscule.'),
          code(py`
            student = {"name": "Mariem", "age": 18}
            print(student["phone"])`, {expectError: true, title: 'Lisez l’erreur'}),
          text('`.get(clé)` est la manière sûre : elle donne `None` (ou une valeur par défaut que vous choisissez) au lieu de planter.'),
          code(py`
            student = {"name": "Mariem", "age": 18}
            print(student.get("phone"))
            print(student.get("phone", "inconnu"))
            print(student.get("name", "inconnu"))`)
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            prices = {"tea": 120, "sugar": 45}
            prices["tea"] = 130
            prices["rice"] = 1150
            print(len(prices))`,
            options: [{t: '2', why: 'Une nouvelle clé a été ajoutée.'}, {t: '3', ok: true, why: '`tea` est remplacé (toujours une clé), `rice` est nouveau.'}, {t: '4', why: 'Les clés sont uniques.'}]}),
          predict({code: py`
            d = {"a": 1, "b": 2}
            print(d.get("c", 0) + d["b"])`,
            options: [{t: '2', ok: true, why: '`"c"` est absente, `.get` donne la valeur par défaut 0. 0 + 2 = 2.'}, {t: 'KeyError', why: '`.get` ne lève jamais d’erreur.'}, {t: '3', why: 'Il n’y a pas de `"c"` dans le dict.'}]}),
          quiz({q: 'Comment lire la ville de `student = {"name": "Ely", "city": "Atar"}` ?', options: [
            {t: '`student[1]`', why: 'Les dicts utilisent des clés, pas des positions.'}, {t: '`student["city"]`', ok: true, why: 'La clé, entre guillemets, dans des crochets.'}, {t: '`student.city`', why: 'Cette syntaxe ne marche pas pour les dicts.'}]})
        ]}
      ]},

      {title: 'Parcourir et compter', steps: [
        {title: 'Parcourir un dict', blocks: [
          text('Une boucle `for` sur un dict parcourt ses **clés**. Trois méthodes donnent ce dont on a besoin :', '- `.keys()` : les clés', '- `.values()` : les valeurs', '- `.items()` : les paires (clé, valeur), la plus utile'),
          code(py`
            stock = {"tea": 40, "sugar": 25, "rice": 8}
            for product in stock:
                print(product)
            print(sum(stock.values()), "articles au total")
            for product, qty in stock.items():
                print(f"{product} : {qty}")`)
        ]},
        {title: 'Compter avec un dict', blocks: [
          text('Une question très fréquente en données : **combien de fois** chaque valeur apparaît-elle ? Un dict est parfait : la **clé** est la chose, la **valeur** est son compte.',
            'Pour chaque élément : s’il est déjà dans le dict, on ajoute 1 ; sinon, on le crée avec 1.'),
          code(py`
            orders = ["tea", "rice", "tea", "milk", "tea", "rice"]
            counts = {}
            for item in orders:
                if item in counts:
                    counts[item] += 1
                else:
                    counts[item] = 1
            print(counts)`),
          text('`.get` raccourcit le code : `counts.get(item, 0)` est le compte actuel, ou 0 la première fois.'),
          code(py`
            orders = ["tea", "rice", "tea", "milk", "tea", "rice"]
            counts = {}
            for item in orders:
                counts[item] = counts.get(item, 0) + 1
            print(counts)`, {title: 'Plus court avec .get()'}),
          note('ele', 'La ligne de comptage à retenir : `d[x] = d.get(x, 0) + 1`.')
        ]},
        {title: 'Les tuples, en bref', blocks: [
          text('Un **tuple** ressemble à une liste avec des parenthèses `( )`, mais il **ne peut pas changer**. On en rencontre quand une fonction renvoie plusieurs valeurs, ou avec `.items()`. On peut **déballer** un tuple dans plusieurs variables.'),
          code(py`
            point = (18.08, -15.97)      # latitude, longitude de Nouakchott
            lat, lon = point             # déballage
            print(lat, lon)
            print(point[0])`),
          code(py`
            point = (18.08, -15.97)
            point[0] = 0`, {expectError: true, title: 'Un tuple ne peut pas changer'})
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            letters = {}
            for ch in "banana":
                letters[ch] = letters.get(ch, 0) + 1
            print(letters["a"])`,
            options: [{t: '3', ok: true, why: 'b-**a**-n-**a**-n-**a** : trois a.'}, {t: '1', why: 'Chaque « a » ajoute 1.'}, {t: '6', why: 'C’est le nombre total de lettres.'}]}),
          predict({code: py`
            d = {"x": 2, "y": 5}
            for k, v in d.items():
                print(k, v * 10)`,
            options: [{t: 'x 20\ny 50', ok: true, why: '`.items()` donne chaque clé avec sa valeur.'}, {t: 'x y\n20 50', why: 'Chaque tour affiche une paire.'}, {t: '20\n50', why: 'La clé `k` est aussi affichée.'}]}),
          quiz({q: 'Quelle méthode donne les paires (clé, valeur) d’un dict ?', options: [
            {t: '`.keys()`', why: 'Seulement les clés.'}, {t: '`.values()`', why: 'Seulement les valeurs.'}, {t: '`.items()`', ok: true, why: 'Les paires, parfait pour `for k, v in d.items():`.'}]})
        ]}
      ]},

      {title: 'Une liste de dicts est un tableau', steps: [
        {title: 'Lignes et colonnes', blocks: [
          text('Regardez maintenant une **liste de dicts** dont tous les dicts ont les mêmes clés. Chaque dict est une **ligne**, chaque clé est une **colonne**. C’est exactement la forme d’un tableur, d’un fichier CSV, ou d’un tableau pandas.'),
          code(py`
            students = [
                {"name": "Aminata", "city": "Nouakchott", "math": 15.5},
                {"name": "Sidi",    "city": "Kaédi",      "math": 7.0},
                {"name": "Mariem",  "city": "Rosso",      "math": 12.0},
                {"name": "Brahim",  "city": "Nouakchott", "math": 9.5},
            ]
            for s in students:
                print(f"{s['name']:<10} {s['city']:<12} {s['math']}")`, {note: '`:<10` complète le texte jusqu’à 10 caractères, pour aligner les colonnes.'}),
          text('Pour lire une case : d’abord la **ligne** (une position dans la liste), puis la **colonne** (une clé du dict) : `students[1]["city"]` vaut `"Kaédi"`.')
        ]},
        {title: 'Poser des questions au tableau', blocks: [
          text('Avec les schémas de la séance 5, on peut déjà poser de vraies questions à ce tableau :'),
          code(py`
            students = [
                {"name": "Aminata", "city": "Nouakchott", "math": 15.5},
                {"name": "Sidi",    "city": "Kaédi",      "math": 7.0},
                {"name": "Mariem",  "city": "Rosso",      "math": 12.0},
                {"name": "Brahim",  "city": "Nouakchott", "math": 9.5},
            ]
            # Qui vient de Nouakchott ?  (un filtre)
            for s in students:
                if s["city"] == "Nouakchott":
                    print(s["name"])

            # Moyenne en maths  (un accumulateur)
            total = 0
            for s in students:
                total += s["math"]
            print("Moyenne :", total / len(students))`),
          note('pip', 'Gardez ce code en tête. En séance 10, pandas fait chacune de ces questions en **une ligne** : `df[df["city"] == "Nouakchott"]` et `df["math"].mean()`.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Comment obtenir **la ville du deuxième élève** ?', options: [
            {t: '`students["city"][1]`', why: '`students` est une liste : commencez par la position.'},
            {t: '`students[1]["city"]`', ok: true, why: 'D’abord la ligne `[1]`, puis la colonne `["city"]`.'},
            {t: '`students[2]["city"]`', why: 'Les positions commencent à 0 : le deuxième est `[1]`.'}
          ]}),
          predict({code: py`
            rows = [{"n": "A", "g": 12}, {"n": "B", "g": 8}, {"n": "C", "g": 15}]
            n = 0
            for r in rows:
                if r["g"] >= 10:
                    n += 1
            print(n)`,
            options: [{t: '2', ok: true, why: 'A (12) et C (15) ont au moins 10.'}, {t: '3', why: 'B a 8.'}, {t: '1', why: 'Deux lignes correspondent.'}]}),
          quiz({q: 'Dans une liste de dicts, que représente chaque **clé** ?', options: [
            {t: 'Une ligne', why: 'Chaque dict est une ligne.'}, {t: 'Une colonne', ok: true, why: 'Toutes les lignes ont les mêmes clés : ce sont les colonnes.'}, {t: 'Un fichier', why: 'La liste entière pourrait venir d’un fichier.'}]})
        ]}
      ]},

      {title: 'Pratique', steps: [
        {title: 'À vous de jouer', blocks: [
          exercise({title: 'Une fiche d’élève', level: 1,
            task: ['Créez un dict `me` avec les clés `"name"`, `"age"`, `"city"` et `"grade"`, puis affichez chaque valeur avec une phrase comme `Ville : Atar`.'],
            starter: 'me = {}\n',
            check: py`
              check(isinstance(me, dict), "me est un dict")
              check(all(k in me for k in ["name", "age", "city", "grade"]), "me a les 4 clés : name, age, city, grade")
              check(str(me.get("city", "§")) in OUTPUT, "La ville est affichée")`,
            hint: '`me = {"name": "Ely", "age": 17, "city": "Atar", "grade": 13}` puis `print(f"Ville : {me[\'city\']}")`',
            solution: py`
              me = {"name": "Ely", "age": 17, "city": "Atar", "grade": 13}
              print(f"Nom : {me['name']}")
              print(f"Âge : {me['age']}")
              print(f"Ville : {me['city']}")
              print(f"Note : {me['grade']}")`}),
          exercise({title: 'Compter les mots', level: 2,
            task: ['Comptez combien de fois chaque mot apparaît dans `sentence`. Rangez le résultat dans un dict `counts`.', 'Astuce : `sentence.split()` coupe la phrase en une liste de mots.'],
            starter: 'sentence = "les données sont utiles et les données sont rares"\n',
            check: py`check(counts == {"les": 2, "données": 2, "sont": 2, "utiles": 1, "et": 1, "rares": 1}, "counts a le bon nombre pour chaque mot")`,
            hint: '`for w in sentence.split():` puis `counts[w] = counts.get(w, 0) + 1`.',
            solution: py`
              sentence = "les données sont utiles et les données sont rares"
              counts = {}
              for w in sentence.split():
                  counts[w] = counts.get(w, 0) + 1
              print(counts)`}),
          exercise({title: 'Le meilleur élève', level: 2,
            task: ['Dans le tableau `students`, trouvez le **nom** de l’élève qui a la meilleure note de maths. Rangez-le dans `best_name`.'],
            starter: py`
              students = [
                  {"name": "Aminata", "city": "Nouakchott", "math": 15.5},
                  {"name": "Sidi", "city": "Kaédi", "math": 7.0},
                  {"name": "Mariem", "city": "Rosso", "math": 16.0},
                  {"name": "Brahim", "city": "Nouakchott", "math": 9.5},
              ]
              `,
            check: py`check(best_name == "Mariem", "best_name vaut Mariem")`,
            hint: 'Gardez la **meilleure ligne jusqu’ici** : `best = students[0]`, puis comparez `s["math"] > best["math"]`.',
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
          exercise({title: 'Moyenne par ville', level: 3,
            task: ['Construisez un dict `avg_by_city` qui donne la **moyenne de maths de chaque ville** : `{"Nouakchott": 12.5, "Kaédi": 7.0, "Rosso": 16.0}`.', 'C’est un **regroupement** (group by), l’opération la plus importante de l’analyse de données. Vous la ferez avec pandas plus tard.'],
            starter: py`
              students = [
                  {"name": "Aminata", "city": "Nouakchott", "math": 15.5},
                  {"name": "Sidi", "city": "Kaédi", "math": 7.0},
                  {"name": "Mariem", "city": "Rosso", "math": 16.0},
                  {"name": "Brahim", "city": "Nouakchott", "math": 9.5},
              ]
              `,
            check: py`
              check(set(avg_by_city) == {"Nouakchott", "Kaédi", "Rosso"}, "Une clé par ville")
              check(abs(avg_by_city.get("Nouakchott", 0) - 12.5) < 1e-9, "Nouakchott : 12.5")
              check(avg_by_city.get("Rosso") == 16.0 and avg_by_city.get("Kaédi") == 7.0, "Rosso : 16.0 et Kaédi : 7.0")`,
            hint: 'Deux dicts : `totals` et `counts`, remplis dans une boucle. Puis une seconde boucle : `avg_by_city[c] = totals[c] / counts[c]`.',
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

      {title: 'Bilan', steps: [
        {title: 'Ce qu’il faut retenir', blocks: [
          note('ele', '- `d = {"clé": valeur}` ; on lit avec `d["clé"]` ou `d.get("clé", défaut)`.', '- `d["nouvelle"] = x` ajoute ou remplace. Les clés sont uniques. `del d["clé"]` retire.',
            '- `for k, v in d.items():` parcourt les paires.', '- Compter : `d[x] = d.get(x, 0) + 1`.', '- Une **liste de dicts** = un tableau : `rows[i]["colonne"]`.')
        ]},
        {title: 'Devoir', blocks: [
          exercise({homework: true, title: 'Un carnet d’adresses', level: 2,
            task: ['Partez du dict `contacts` (nom → téléphone).', '1. Ajoutez `"Yacoub": "22 45 67 89"`.', '2. Changez le numéro de Hawa en `"33 00 11 22"`.', '3. Retirez Sidi.', '4. Affichez chaque contact sous la forme `Nom : numéro`.'],
            starter: 'contacts = {"Hawa": "22 11 22 33", "Sidi": "46 77 88 99"}\n',
            check: py`
              check(contacts.get("Yacoub") == "22 45 67 89", "Yacoub a été ajouté")
              check(contacts.get("Hawa") == "33 00 11 22", "Hawa a son nouveau numéro")
              check("Sidi" not in contacts, "Sidi a été retiré")
              check("Yacoub : 22 45 67 89" in OUTPUT, "Les contacts sont affichés sous la forme Nom : numéro")`,
            hint: '`del contacts["Sidi"]` retire une clé.',
            solution: py`
              contacts = {"Hawa": "22 11 22 33", "Sidi": "46 77 88 99"}
              contacts["Yacoub"] = "22 45 67 89"
              contacts["Hawa"] = "33 00 11 22"
              del contacts["Sidi"]
              for name, phone in contacts.items():
                  print(f"{name} : {phone}")`})
        ]}
      ]}
    ]
  });
})();
