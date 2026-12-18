/* TP 1 · Valeurs, texte, listes et boucles — Français */
(function () {
  const {text, exercise, note, teacher, py} = B;

  Course.session({
    id: 'tp1',
    intro: "Pas de nouveau cours aujourd’hui : **14 problèmes** à résoudre seuls, du plus facile au plus difficile, sur les séances 1, 2, 3 et 5. L’ordinateur vérifie chaque réponse.",
    goals: ["utiliser variables, opérateurs (`//`, `%`, `**`) et types sans aide", "nettoyer, découper et construire du texte, et l’afficher avec des f-strings", "lire des valeurs avec `input()` et les convertir", "parcourir des listes avec `for`, et calculer totaux, listes et statistiques avec des accumulateurs"],
    parts: [
      {title: "Avant de commencer", steps: [
        {title: "Comment marche ce TP", blocks: [
          text("Ce TP a **14 exercices**, du plus facile au plus difficile :",
               "- ★ exercices 1–5 : une idée à la fois",
               "- ★★ exercices 6–10 : deux idées ensemble",
               "- ★★★ exercices 11–14 : de petits vrais programmes",
               "Pour chaque exercice : lisez la consigne, écrivez votre code, appuyez sur **▶ Exécuter** pour le tester, puis sur **Vérifier**. La liste de contrôle dit ce qui est juste et ce qui manque encore."),
          note('ele', "Bloqué ? Appuyez sur **Indice**. Après 2 vérifications ratées, vous pouvez afficher la solution. Cherchez d’abord : on apprend en cherchant, pas en lisant la réponse.",
                    "Le menu en bas de l’écran va directement à n’importe quel exercice. Votre code est gardé dans ce navigateur."),
          note('bug', "Une erreur n’est pas un échec. Lisez la **dernière ligne** du message : elle nomme le problème (`NameError`, `TypeError`…), et le numéro de ligne montre où."),
          teacher("Rythme conseillé (1h30) : les ★ pendant les 30 premières minutes, les ★★ pendant les 40 suivantes, les ★★★ à la fin ou à la maison.",
                  "L’exercice 11 introduit `.split()` (pas vu en cours) : expliquez-le en une minute si besoin. Aucun exercice n’a besoin de `if`.")
        ]}
      ]},

      {title: "Niveau ★ · Une idée à la fois", steps: [
        {title: "Calculer avec des décimaux", blocks: [
          exercise({title: "La route de Nouadhibou", level: 1,
            task: ["Quatre amis vont en voiture de Nouakchott à Nouadhibou : **470 km**. La voiture consomme **7 litres aux 100 km**, et un litre coûte **49,6 MRU** (en Python : `49.6`).",
                   "Calculez `litres` (le carburant du voyage), `cost` (le prix total) et `per_person` (chaque ami paie la même part).",
                   "Affichez la part avec **2 décimales**, comme : `Chaque ami paie 123.45 MRU`"],
            starter: "distance = 470        # km\nconsumption = 7       # litres aux 100 km\nprice = 49.6          # MRU par litre\nfriends = 4\n",
            check: py`
              check(abs(litres - 32.9) < 1e-6, "litres vaut 32.9 (7 litres par tranche de 100 km)")
              check(abs(cost - 1631.84) < 1e-6, "cost vaut 1631.84")
              check(abs(per_person - 407.96) < 1e-6, "per_person vaut 407.96")
              check("407.96" in OUTPUT, "La part est affichée avec 2 décimales : 407.96")`,
            hint: "« Aux 100 km » : multipliez par la consommation, puis divisez par 100. Ensuite litres × prix, puis ÷ amis. Dans une f-string, `{per_person:.2f}` donne 2 décimales.",
            solution: py`
              distance = 470
              consumption = 7
              price = 49.6
              friends = 4
              litres = distance * consumption / 100
              cost = litres * price
              per_person = cost / friends
              print(f"Chaque ami paie {per_person:.2f} MRU")`})
        ]},
        {title: "Octets et tailles (séance 1)", blocks: [
          exercise({title: "Combien de photos sur une clé USB ?", level: 1,
            task: ["Une clé USB contient **16 Go**. Une photo de téléphone pèse **3 Mo**. Souvenez-vous de la séance 1 : **1 Go = 1024 Mo**.",
                   "Calculez `total_mb` (la taille de la clé en Mo), `photos` (combien de photos **entières** tiennent) et `left_mb` (les Mo qui restent).",
                   "Ne tapez pas les résultats vous-même : Python les calcule, avec `//` et `%`. Puis affichez-les."],
            starter: "key_gb = 16\nphoto_mb = 3\n",
            check: py`
              check(total_mb == 16384, "total_mb vaut 16384 (16 × 1024)")
              check(photos == 5461, "photos vaut 5461")
              check(left_mb == 1, "left_mb vaut 1")
              check("16384" not in CODE and "5461" not in CODE, "Les résultats sont calculés par Python, pas tapés")
              check("//" in CODE and "%" in CODE, "Vous avez utilisé // et %")`,
            hint: "D’abord `total_mb = key_gb * 1024`. Ensuite `//` donne le nombre de photos entières, et `%` ce qui reste.",
            solution: py`
              key_gb = 16
              photo_mb = 3
              total_mb = key_gb * 1024
              photos = total_mb // photo_mb
              left_mb = total_mb % photo_mb
              print(total_mb, "Mo")
              print(f"{photos} photos, {left_mb} Mo restants")`})
        ]},
        {title: "Division entière et reste", blocks: [
          exercise({title: "Rendre la monnaie avec le moins de billets", level: 1,
            task: ["Une boutique doit rendre `amount` MRU avec des billets de **1000, 500, 200 et 100**, toujours le plus gros billet d’abord.",
                   "Calculez `n1000`, `n500`, `n200`, `n100` (combien de billets de chaque sorte) et `rest` (ce qu’il reste à rendre en pièces).",
                   "Votre code doit marcher pour **n’importe quel** montant : le correcteur le testera aussi avec un autre montant. Utilisez seulement `//` et `%`."],
            starter: "amount = 2780\n",
            check: py`
              check([n1000, n500, n200, n100] == [2, 1, 1, 0], "2780 MRU = 2 × 1000, 1 × 500, 1 × 200, 0 × 100")
              check(rest == 80, "rest vaut 80")
              other = {"print": lambda *a, **k: None}
              try:
                  exec(CODE.replace("2780", "3950", 1), other)
                  same = [other.get(k) for k in ("n1000", "n500", "n200", "n100", "rest")] == [3, 1, 2, 0, 50]
              except Exception:
                  same = False
              check(same, "Avec amount = 3950, votre code trouve aussi 3 × 1000, 1 × 500, 2 × 200, 0 × 100 et 50 de reste")`,
            hint: "`amount // 1000` est le nombre de billets de 1000. `amount % 1000` est ce qu’il reste à rendre : continuez avec lui pour les billets de 500, etc.",
            explain: "On peut réutiliser la même variable : `amount = amount % 1000` ne garde que le reste. L’idée « diviser, garder le reste, continuer » sert partout : secondes → heures/minutes, centimètres → mètres…",
            solution: py`
              amount = 2780
              n1000 = amount // 1000
              amount = amount % 1000
              n500 = amount // 500
              amount = amount % 500
              n200 = amount // 200
              amount = amount % 200
              n100 = amount // 100
              rest = amount % 100
              print(n1000, "x 1000,", n500, "x 500,", n200, "x 200,", n100, "x 100")
              print("Pièces :", rest, "MRU")`})
        ]},
        {title: "Les lettres sont des nombres (séance 1)", blocks: [
          exercise({title: "La lettre P en binaire", level: 1,
            task: ["En séance 1, vous avez vu que chaque caractère est rangé comme un **nombre**, et chaque nombre comme des **bits**.",
                   "Pour la lettre de `letter`, calculez `code` (son nombre, avec `ord`), `bits` (ce nombre en binaire, **sans** le `0b` du début) et `size` (combien de bits).",
                   "Affichez une ligne, comme : `A → 65 → 1000001 (7 bits)`"],
            starter: "letter = \"P\"\n",
            check: py`
              check(code == 80, "code vaut 80 (ord donne le nombre de la lettre)")
              check(bits == "1010000", "bits vaut \"1010000\", sans 0b")
              check(size == 7, "size vaut 7")
              check("1010000" in OUTPUT and "0b" not in OUTPUT, "Le nombre binaire est affiché sans 0b")
              check("1010000" not in CODE, "bits est calculé par Python, pas tapé")`,
            hint: "`bin(80)` donne le **texte** `\"0b1010000\"`. Une tranche `[2:]` garde tout à partir de la position 2 : elle enlève les 2 premiers caractères. `len` compte les bits.",
            explain: "Essayez d’autres lettres : `\"a\"` (97) n’est pas `\"A\"` (65). Pour l’ordinateur, minuscules et majuscules sont des nombres différents : c’est pour cela que `\"Nouakchott\" == \"nouakchott\"` vaut False.",
            solution: py`
              letter = "P"
              code = ord(letter)
              bits = bin(code)[2:]
              size = len(bits)
              print(f"{letter} → {code} → {bits} ({size} bits)")`})
        ]},
        {title: "Nettoyer du texte et f-strings (séance 3)", blocks: [
          exercise({title: "Une fiche élève propre", level: 1,
            task: ["Un formulaire d’inscription a été rempli trop vite : les trois valeurs ci-dessous sont du **texte**, avec des espaces en trop et de mauvaises majuscules.",
                   "Créez `first_name` (première lettre en majuscule, le reste en minuscules), `last_name` (tout en MAJUSCULES) et `age` : l’âge en 2026, sous forme de **nombre**.",
                   "Affichez la fiche sur une ligne : `Fiche : Fatimetou SIDI, 17 ans`"],
            starter: "first = \"  fATIMETOU \"\nlast = \"sidi   \"\nbirth = \" 2009 \"\n",
            check: py`
              check(first_name == "Fatimetou", "first_name vaut \"Fatimetou\" (sans espaces, seul le F en majuscule)")
              check(last_name == "SIDI", "last_name vaut \"SIDI\"")
              check(type(age) == int and age == 17, "age est le nombre 17 (int), pas le texte \"17\"")
              check("Fatimetou SIDI" in OUTPUT and "17" in OUTPUT, "La fiche est affichée : Fatimetou SIDI, 17…")`,
            hint: "Les méthodes s’enchaînent : `first.strip().title()`. Pour l’âge, convertissez le texte avec `int(...)` avant la soustraction.",
            solution: py`
              first = "  fATIMETOU "
              last = "sidi   "
              birth = " 2009 "
              first_name = first.strip().title()
              last_name = last.strip().upper()
              age = 2026 - int(birth.strip())
              print(f"Fiche : {first_name} {last_name}, {age} ans")`})
        ]}
      ]},

      {title: "Niveau ★★ · Deux idées ensemble", steps: [
        {title: "Découper et remplacer du texte", blocks: [
          exercise({title: "Mettre en forme un numéro de téléphone", level: 2,
            task: ["Un numéro de téléphone a été copié avec des espaces et l’indicatif `+222` : il est dans `raw`.",
                   "Créez `digits` (seulement les chiffres : ni espaces, ni `+`), puis `local` (les 8 chiffres **après** l’indicatif `222`), puis `pretty` : le numéro local écrit par paires, comme `12 34 56 78`.",
                   "Affichez `pretty`. C’est Python qui doit le construire : ne tapez pas le numéro vous-même."],
            starter: "raw = \" +222 36 45 12 78 \"\n",
            check: py`
              check(digits == "22236451278", "digits vaut \"22236451278\" (ni espaces, ni +)")
              check(local == "36451278", "local vaut \"36451278\" (les 8 chiffres après 222)")
              check(pretty == "36 45 12 78", "pretty vaut \"36 45 12 78\"")
              check("36451278" not in CODE and "36 45 12 78" not in CODE.replace(raw, ""), "Le numéro est construit avec des tranches, pas tapé")
              check("36 45 12 78" in OUTPUT, "pretty est affiché")`,
            hint: "`.replace(\" \", \"\")` enlève tous les espaces. L’indicatif a 3 chiffres : le numéro local commence donc à la position 3, `digits[3:]`. Pour `pretty`, collez 4 tranches de 2 chiffres avec `\" \"` entre elles.",
            solution: py`
              raw = " +222 36 45 12 78 "
              digits = raw.replace(" ", "").replace("+", "")
              local = digits[3:]
              pretty = local[0:2] + " " + local[2:4] + " " + local[4:6] + " " + local[6:8]
              print(pretty)`})
        ]},
        {title: "Caractères et octets dans une boucle", blocks: [
          exercise({title: "Pourquoi le texte arabe est-il plus lourd ?", level: 2,
            task: ["Séance 1 : `len(word)` compte les **caractères**, alors que `len(word.encode(\"utf-8\"))` compte les **octets**. Une lettre latine prend 1 octet ; `é` et une lettre arabe en prennent 2.",
                   "Avec une boucle `for`, affichez une ligne par mot, comme : `été : 3 caractères, 5 octets`",
                   "Additionnez-les dans `total_chars` et `total_bytes`, et affichez les deux totaux à la fin."],
            starter: "words = [\"Python\", \"café\", \"مرحبا\", \"Nouakchott\"]\ntotal_chars = 0\ntotal_bytes = 0\n",
            check: py`
              check("for " in CODE, "Vous avez utilisé une boucle for")
              lines = OUTPUT.split("\n")
              ok = True
              for w in ["Python", "café", "مرحبا", "Nouakchott"]:
                  ok = ok and any(w in l and str(len(w)) in l and str(len(w.encode("utf-8"))) in l for l in lines)
              check(ok, "Une ligne par mot, avec ses caractères et ses octets")
              check(total_chars == 25, "total_chars vaut 25")
              check(total_bytes == 31, "total_bytes vaut 31")`,
            hint: "Dans la boucle, calculez les deux nombres pour **un** mot, affichez-les, puis ajoutez-les aux totaux. Les totaux sont créés **avant** la boucle.",
            explain: "`مرحبا` a 5 caractères mais 10 octets. C’est pourquoi un fichier de texte arabe est environ deux fois plus gros que le même nombre de lettres latines.",
            solution: py`
              words = ["Python", "café", "مرحبا", "Nouakchott"]
              total_chars = 0
              total_bytes = 0
              for word in words:
                  n_chars = len(word)
                  n_bytes = len(word.encode("utf-8"))
                  print(f"{word} : {n_chars} caractères, {n_bytes} octets")
                  total_chars = total_chars + n_chars
                  total_bytes = total_bytes + n_bytes
              print("Total :", total_chars, "caractères,", total_bytes, "octets")`})
        ]},
        {title: "Construire une chaîne dans une boucle", blocks: [
          exercise({title: "Un code secret", level: 2,
            task: ["Une très vieille façon de cacher un mot : remplacer chaque lettre par la **suivante** dans l’alphabet (A → B, B → C…). Avec `ord` et `chr` c’est facile : `chr(ord(\"A\") + 1)` vaut `\"B\"`.",
                   "Avec une boucle `for` sur `word`, construisez `secret` : il commence vide `\"\"` et reçoit une lettre de plus à chaque tour. Affichez-le.",
                   "Puis décodez-le : construisez `back` à partir de `secret` avec le décalage inverse. `back` doit redonner le mot de départ."],
            starter: "word = \"HAL\"\nsecret = \"\"\n",
            check: py`
              check("for " in CODE, "Vous avez utilisé une boucle for")
              check(secret == "IBM", "secret vaut \"IBM\"")
              check(back == "HAL", "back redonne \"HAL\"")
              check("IBM" not in CODE, "secret est construit par la boucle, pas tapé")`,
            hint: "Un accumulateur, mais avec du texte : `secret = secret + chr(ord(letter) + 1)`. Pour `back`, repartez de `\"\"` et utilisez `- 1`.",
            explain: "HAL est l’ordinateur d’un célèbre film de 1968. Décalez chaque lettre d’un cran et vous obtenez IBM. L’auteur a toujours dit que c’était une coïncidence !",
            solution: py`
              word = "HAL"
              secret = ""
              for letter in word:
                  secret = secret + chr(ord(letter) + 1)
              print(secret)
              back = ""
              for letter in secret:
                  back = back + chr(ord(letter) - 1)
              print(back)`})
        ]},
        {title: "Accumuler dans une liste", blocks: [
          exercise({title: "Une semaine de ventes", level: 2,
            task: ["Une petite boutique a noté ses ventes (en MRU) pour les 7 jours d’une semaine.",
                   "Construisez la liste `running` : le total **depuis le premier jour**, jour après jour. La première valeur est 120, la deuxième 120 + 95 = 215, et ainsi de suite.",
                   "Affichez une ligne par jour, comme : `Jour 2 : vendu 95, total 215`"],
            starter: "sales = [120, 95, 143, 80, 210, 175, 60]\nrunning = []\ntotal = 0\n",
            check: py`
              check(running == [120, 215, 358, 438, 648, 823, 883], "running vaut [120, 215, 358, 438, 648, 823, 883]")
              check("for " in CODE and "append" in CODE, "La liste est remplie par une boucle for avec append")
              check(all(str(t) in OUTPUT for t in [215, 358, 438, 648, 823, 883]), "Le total de chaque jour est affiché")`,
            hint: "Deux choses changent à chaque tour : `total` augmente, et vous l’ajoutez à `running` avec `append`. `range(len(sales))` donne les positions 0…6 ; le numéro du jour est `i + 1`.",
            explain: "Ce « total cumulé » sert beaucoup en analyse de données. En séance 10, pandas le fera en un mot : `.cumsum()`.",
            solution: py`
              sales = [120, 95, 143, 80, 210, 175, 60]
              running = []
              total = 0
              for i in range(len(sales)):
                  total = total + sales[i]
                  running.append(total)
                  print(f"Jour {i + 1} : vendu {sales[i]}, total {total}")
              print(running)`})
        ]},
        {title: "Statistiques avec des listes", blocks: [
          exercise({title: "Moyenne, médiane et étendue", level: 2,
            task: ["Les 7 notes d’un groupe sont dans `grades`. Calculez :",
                   "- `average` : la moyenne ;",
                   "- `median` : la valeur du **milieu** une fois les notes triées (avec 7 valeurs, elle est à la position `7 // 2`) ;",
                   "- `spread` : la note la plus haute moins la plus basse.",
                   "Affichez : `Moyenne : … / Médiane : … / Étendue : …`, avec la moyenne à 2 décimales."],
            starter: "grades = [12, 8.5, 15, 10, 17, 9, 13.5]\n",
            check: py`
              check(abs(average - 85 / 7) < 1e-9, "average vaut 85 / 7 (environ 12.14)")
              check(median == 12, "median vaut 12 (le milieu des notes triées)")
              check(spread == 8.5, "spread vaut 8.5 (17 − 8.5)")
              check("12.14" in OUTPUT, "La moyenne est affichée avec 2 décimales : 12.14")
              check("sorted(" in CODE or ".sort(" in CODE, "Les notes sont triées avec sorted()")`,
            hint: "`sorted(grades)` donne une **nouvelle** liste triée. Son élément du milieu : `ordered[len(ordered) // 2]`. `max` et `min` donnent les extrêmes.",
            explain: "Pourquoi la médiane ? Une note très mauvaise ou très bonne tire beaucoup la moyenne, mais bouge à peine la médiane. Les analystes regardent toujours les deux.",
            solution: py`
              grades = [12, 8.5, 15, 10, 17, 9, 13.5]
              average = sum(grades) / len(grades)
              ordered = sorted(grades)
              median = ordered[len(ordered) // 2]
              spread = max(grades) - min(grades)
              print(f"Moyenne : {average:.2f} / Médiane : {median} / Étendue : {spread}")`})
        ]}
      ]},

      {title: "Niveau ★★★ · De petits vrais programmes", steps: [
        {title: "Une boucle dans une boucle, et split() (nouveau)", blocks: [
          exercise({title: "Les sigles de l’informatique", level: 3,
            task: ["**Nouvel outil :** `text.split()` coupe un texte à ses espaces et donne une **liste** de mots : `\"central processing unit\".split()` donne `[\"central\", \"processing\", \"unit\"]`.",
                   "Pour chaque terme de `terms` (des mots de l’informatique, en anglais), construisez son sigle : la première lettre de chaque mot, en majuscule. Ajoutez-le à la liste `acronyms`.",
                   "Affichez chacun comme : `CPU = central processing unit`"],
            starter: "terms = [\"central processing unit\", \"random access memory\", \"solid state drive\",\n         \"universal serial bus\", \"graphics processing unit\"]\nacronyms = []\n",
            check: py`
              check(".split()" in CODE, "Vous avez utilisé .split()")
              check(acronyms == ["CPU", "RAM", "SSD", "USB", "GPU"], "acronyms vaut [\"CPU\", \"RAM\", \"SSD\", \"USB\", \"GPU\"]")
              check(all(a not in CODE for a in ["CPU", "RAM", "SSD", "USB", "GPU"]), "Les sigles sont construits par les boucles, pas tapés")
              check("GPU = graphics processing unit" in OUTPUT, "Chaque sigle est affiché, comme GPU = graphics processing unit")`,
            hint: "Deux boucles, l’une dans l’autre : celle du dehors parcourt les termes, celle du dedans les mots d’**un** terme. Commencez chaque terme par `short = \"\"`. `word[0]` est la première lettre.",
            explain: "Regardez l’indentation : `short = \"\"` et `acronyms.append(short)` sont dans la boucle du dehors (une fois par terme) ; `short = short + …` est dans la boucle du dedans (une fois par mot).",
            solution: py`
              terms = ["central processing unit", "random access memory", "solid state drive",
                       "universal serial bus", "graphics processing unit"]
              acronyms = []
              for term in terms:
                  short = ""
                  for word in term.split():
                      short = short + word[0].upper()
                  acronyms.append(short)
                  print(short, "=", term)`})
        ]},
        {title: "Répéter du texte : un graphique en #", blocks: [
          exercise({title: "Un diagramme en barres sans bibliothèque", level: 3,
            task: ["Avant les vrais graphiques (séance 14), vous pouvez déjà en dessiner un avec du texte : `\"#\" * 5` donne `#####`.",
                   "Pour chaque année, affichez une barre avec **un `#` par point de pourcentage** du taux de réussite au bac (arrondi avec `round()`), puis le taux, comme : `2014 | ######## 8.1`",
                   "Sous le graphique, calculez `average` (le taux moyen) et affichez-le avec **1 décimale**."],
            starter: "years = [2019, 2020, 2021, 2022, 2023, 2024, 2025]\nrates = [7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]   # vrais taux de réussite au bac, en %\n",
            check: py`
              lines = OUTPUT.split("\n")
              ok = True
              for y, r in zip([2019, 2020, 2021, 2022, 2023, 2024, 2025], [7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]):
                  ok = ok and any(l.startswith(str(y)) and l.count("#") == round(r) for l in lines)
              check(ok, "Une ligne par année, qui commence par l’année, avec round(rate) signes # (2024 : 22)")
              check("zip(" in CODE or "range(" in CODE, "Les deux listes sont lues ensemble dans une boucle")
              check(abs(average - 97.7 / 7) < 1e-9, "average est la moyenne des 7 taux")
              check("14.0" in OUTPUT, "La moyenne est affichée avec 1 décimale : 14.0")`,
            hint: "`for year, rate in zip(years, rates):` donne les deux valeurs ensemble. `\"#\" * round(rate)` est la barre. Pour une décimale : `{average:.1f}`.",
            explain: "Avez-vous vu 2020 ? `round(14.5)` donne **14**, pas 15 : Python arrondit un .5 exact vers le nombre **pair** le plus proche. Bon à savoir avant d’arrondir des données.",
            solution: py`
              years = [2019, 2020, 2021, 2022, 2023, 2024, 2025]
              rates = [7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]
              for year, rate in zip(years, rates):
                  bar = "#" * round(rate)
                  print(f"{year} | {bar} {rate}")
              average = sum(rates) / len(rates)
              print(f"Moyenne : {average:.1f} %")`})
        ]},
        {title: "Deux listes ensemble : les vraies données du bac", blocks: [
          exercise({title: "Onze ans de bac mauritanien", level: 3,
            task: ["Voici les **vrais** résultats du bac de 2015 à 2025 : le nombre de candidats et le nombre d’admis.",
                   "1. Construisez `rates` : le taux de réussite de chaque année en %, arrondi à **1 décimale** avec `round(x, 1)`.",
                   "2. Construisez `changes` : à partir de 2016, le taux moins le taux de l’année d’avant, arrondi à 1 décimale. (2016 : 5.9 − 7.5 = −1.6, donc `changes` a 10 valeurs.)",
                   "3. Calculez `best_jump` (la plus forte hausse en un an) et `total_admitted` (tous les admis des 11 années), et affichez une ligne par année plus ces deux résultats."],
            starter: "years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]\ncandidates = [41986, 45026, 49993, 50045, 44717, 49755, 46587, 47251, 44861, 47217, 53148]\nadmitted = [3134, 2667, 3975, 6445, 3245, 7200, 3742, 5655, 6735, 10422, 10002]\n",
            check: py`
              want_rates = [7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8]
              want_changes = [-1.6, 2.1, 4.9, -5.6, 7.2, -6.5, 4.0, 3.0, 7.1, -3.3]
              check(len(rates) == 11 and all(abs(x - y) < 1e-6 for x, y in zip(rates, want_rates)), "rates a 11 valeurs : 7.5, 5.9, 8.0 … 18.8")
              check(len(changes) == 10 and all(abs(x - y) < 1e-6 for x, y in zip(changes, want_changes)), "changes a 10 valeurs : -1.6, 2.1, 4.9 … -3.3")
              check(abs(best_jump - 7.2) < 1e-6, "best_jump vaut 7.2 (de 2019 à 2020)")
              check(total_admitted == 63222, "total_admitted vaut 63222")
              check("22.1" not in CODE and "63222" not in CODE, "Les résultats sont calculés, pas tapés")`,
            hint: "Taux : une boucle sur `zip(candidates, admitted)`. Variations : une boucle sur les **positions** `range(1, len(rates))`, en comparant `rates[i]` à `rates[i - 1]`. Puis `max` et `sum`.",
            explain: "Vos taux sont exactement les taux officiels de `bac.csv`. En séance 10 vous ferez tout cela avec pandas en trois lignes ; maintenant vous savez ce que pandas fait à l’intérieur.",
            solution: py`
              years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
              candidates = [41986, 45026, 49993, 50045, 44717, 49755, 46587, 47251, 44861, 47217, 53148]
              admitted = [3134, 2667, 3975, 6445, 3245, 7200, 3742, 5655, 6735, 10422, 10002]

              rates = []
              for c, a in zip(candidates, admitted):
                  rates.append(round(a / c * 100, 1))

              changes = []
              for i in range(1, len(rates)):
                  changes.append(round(rates[i] - rates[i - 1], 1))

              best_jump = max(changes)
              total_admitted = sum(admitted)

              for i in range(len(years)):
                  print(f"{years[i]}: {rates[i]} %")
              print("Plus forte hausse en un an :", best_jump, "points")
              print("Admis 2015–2025 :", total_admitted)`})
        ]},
        {title: "input() dans une boucle : le défi final", blocks: [
          exercise({title: "Une caisse enregistreuse", level: 3,
            task: ["Écrivez une petite caisse enregistreuse. Elle demande d’abord **combien** de produits différents ont été achetés. Puis, pour chaque produit, elle demande son **nom**, son **prix** et la **quantité**.",
                   "Pour chaque produit, affichez une ligne comme `2 x riz à 45.0 = 90.0 MRU`. À la fin, affichez le nombre d’articles et le total, comme `Articles : 9` et `TOTAL : 123.00 MRU`.",
                   "Gardez le prix total dans `total` et le nombre d’articles dans `items`. Le correcteur répond : `3`, puis `pain`, `20`, `4`, puis `lait`, `35`, `2`, puis `thé`, `150`, `1`."],
            inputs: ["3", "pain", "20", "4", "lait", "35", "2", "thé", "150", "1"],
            starter: "n = int(input(\"Combien de produits ? \"))\ntotal = 0\nitems = 0\n",
            check: py`
              check(CODE.count("input(") >= 4 and "for " in CODE, "Les questions sont posées dans une boucle for")
              check(items == 7, "items vaut 7 (4 + 2 + 1)")
              check(abs(total - 300) < 1e-9, "total vaut 300 (80 + 70 + 150)")
              check("300.00" in OUTPUT, "Le total est affiché avec 2 décimales : 300.00")
              check(all(x in OUTPUT for x in ["80.0", "70.0", "150.0"]), "Une ligne par produit : 80.0, 70.0 et 150.0")`,
            hint: "`for i in range(n):` répète les questions n fois. `input` donne toujours du **texte** : convertissez le prix avec `float(...)` et la quantité avec `int(...)`. Deux accumulateurs : `total` et `items`.",
            solution: py`
              n = int(input("Combien de produits ? "))
              total = 0
              items = 0
              for i in range(n):
                  name = input("Nom ? ")
                  price = float(input("Prix ? "))
                  qty = int(input("Quantité ? "))
                  line = price * qty
                  print(f"{qty} x {name} à {price} = {line} MRU")
                  total = total + line
                  items = items + qty
              print(f"Articles : {items}")
              print(f"TOTAL : {total:.2f} MRU")`})
        ]}
      ]},

      {title: "Bilan", steps: [
        {title: "Comment ça s’est passé ?", blocks: [
          text("- Exercices **1–5** réussis : vous maîtrisez les valeurs, les calculs et le texte propre.",
               "- Exercices **6–10** réussis : vous savez combiner texte, listes et boucles.",
               "- Exercices **11–14** réussis : vous savez déjà écrire de petits vrais programmes. Bravo !"),
          note('ele', "Pas fini ? Continuez à la maison : votre code reste enregistré. Lisez les indices avant les solutions.")
        ]}
      ]}
    ]
  });
})();
