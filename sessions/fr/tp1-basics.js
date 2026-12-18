/* TP 1 · Motifs et algorithmes (séances 1, 2, 3, 5) — Français */
(function () {
  const {text, exercise, note, teacher, py} = B;

  Course.session({
    id: 'tp1',
    intro: "Pas de nouveau cours aujourd’hui : **14 programmes** à écrire seuls, du plus facile au plus difficile. Chaque programme lit ses données avec `input()` et doit afficher **exactement** la sortie attendue. L’ordinateur le teste comme un juge en ligne.",
    goals: ["transformer un dessin (un triangle, une pyramide…) en boucle et en formule", "lire des données avec `input()` et les convertir", "construire des chaînes et des nombres pas à pas avec des accumulateurs", "utiliser `//` et `%` pour découper des nombres, des octets et des lettres"],
    parts: [
      {title: "Avant de commencer", steps: [
        {title: "Comment marche ce TP", blocks: [
          text("Chaque exercice est un petit problème, comme sur les sites de concours de programmation :",
               "- **Entrée** : ce que votre programme lit avec `input()`, une ligne à la fois ;",
               "- **Sortie** : ce qu’il doit afficher, exactement ;",
               "- un **exemple** d’entrée et de sortie.",
               "Appuyez sur **▶ Exécuter** pour essayer votre programme sur l’exemple. Appuyez sur **Vérifier** : votre programme est relancé sur **4 tests** (l’exemple + 3 entrées cachées). Pour chaque test vous voyez ✓ ou ✗, et ce qui était attendu.",
               "- ★ exercices 1–5 : une idée à la fois",
               "- ★★ exercices 6–10 : deux boucles ou une liste",
               "- ★★★ exercices 11–14 : de vrais algorithmes"),
          note('ele', "Utilisez `input()` **sans** question à l’intérieur : les tests donnent seulement les valeurs. Les espaces en **fin** de ligne sont ignorés, mais les espaces au **début** comptent.",
                    "Méthode pour les motifs : dessinez-le sur papier, numérotez les lignes, comptez les espaces et les étoiles de la ligne `i`, trouvez la formule, puis codez."),
          note('bug', "Votre programme doit marcher pour **toutes** les entrées, pas seulement l’exemple : ne tapez jamais la réponse, calculez-la à partir de `n`."),
          teacher("Seules les séances 1, 2, 3 et 5 sont nécessaires : `input`, `int`, `str`, `+ * // %`, répétition de chaînes, `for` + `range` (avec un pas), accumulateurs, listes. Pas de `if`.",
                  "Rythme conseillé (1h30) : les ★ pendant les 30 premières minutes, les ★★ pendant les 40 suivantes, les ★★★ à la fin ou à la maison.")
        ]}
      ]},

      {title: "Niveau ★ · Une idée à la fois", steps: [
        {title: "Répéter une chaîne dans une boucle", blocks: [
          exercise({title: "Triangle d’étoiles", level: 1,
            task: ["Dessinez un triangle de `*` de `n` lignes : la ligne 1 a 1 étoile, la ligne 2 en a 2… la ligne `n` en a `n`.",
                   "**Entrée:** un nombre entier `n` (1 ≤ n ≤ 20)",
                   "**Sortie:** `n` lignes d’étoiles",
                   "<p class=\"io-label\">Exemple : entrée</p>",
                   "```\n4\n```",
                   "<p class=\"io-label\">Exemple : sortie</p>",
                   "```\n*\n**\n***\n****\n```"],
            inputs: ["4"],
            starter: "n = int(input())\n",
            check: py`
              check("for " in CODE, "Vous avez utilisé une boucle for")
              TEST(["4"], "*\n**\n***\n****")
              TEST(["1"], "*")
              TEST(["6"], "*\n**\n***\n****\n*****\n******")
              TEST(["3"], "*\n**\n***")`,
            hint: "`\"*\" * 3` donne `***`. Bouclez avec `range(1, n + 1)` pour que `i` aille de 1 à `n`.",
            solution: py`
              n = int(input())
              for i in range(1, n + 1):
                  print("*" * i)`})
        ]},
        {title: "Compter à rebours avec range()", blocks: [
          exercise({title: "Triangle à l’envers", level: 1,
            task: ["Le même triangle, à l’envers : la première ligne a `n` étoiles, la dernière en a 1.",
                   "**Entrée:** un nombre entier `n` (1 ≤ n ≤ 20)",
                   "**Sortie:** `n` lignes d’étoiles, de `n` jusqu’à 1",
                   "<p class=\"io-label\">Exemple : entrée</p>",
                   "```\n4\n```",
                   "<p class=\"io-label\">Exemple : sortie</p>",
                   "```\n****\n***\n**\n*\n```"],
            inputs: ["4"],
            starter: "n = int(input())\n",
            check: py`
              check("for " in CODE, "Vous avez utilisé une boucle for")
              TEST(["4"], "****\n***\n**\n*")
              TEST(["1"], "*")
              TEST(["7"], "*******\n******\n*****\n****\n***\n**\n*")
              TEST(["2"], "**\n*")`,
            hint: "`range(n, 0, -1)` compte `n, n-1, … 1` : le troisième nombre est le pas, ici −1.",
            solution: py`
              n = int(input())
              for i in range(n, 0, -1):
                  print("*" * i)`})
        ]},
        {title: "Les espaces comptent aussi", blocks: [
          exercise({title: "Triangle aligné à droite", level: 1,
            task: ["Dessinez le triangle de l’exercice 1, mais collé à **droite** : chaque ligne commence par des espaces pour que toutes les lignes finissent dans la même colonne.",
                   "**Entrée:** un nombre entier `n` (1 ≤ n ≤ 20)",
                   "**Sortie:** `n` lignes : des espaces, puis des étoiles",
                   "<p class=\"io-label\">Exemple : entrée</p>",
                   "```\n4\n```",
                   "<p class=\"io-label\">Exemple : sortie</p>",
                   "```\n   *\n  **\n ***\n****\n```"],
            inputs: ["4"],
            starter: "n = int(input())\n",
            check: py`
              check("for " in CODE, "Vous avez utilisé une boucle for")
              TEST(["4"], "   *\n  **\n ***\n****")
              TEST(["1"], "*")
              TEST(["6"], "     *\n    **\n   ***\n  ****\n *****\n******")
              TEST(["2"], " *\n**")`,
            hint: "Sur la ligne `i` il y a `n - i` espaces, puis `i` étoiles. Les chaînes s’additionnent : `\" \" * 2 + \"*\" * 3`.",
            solution: py`
              n = int(input())
              for i in range(1, n + 1):
                  print(" " * (n - i) + "*" * i)`})
        ]},
        {title: "Construire une chaîne pas à pas", blocks: [
          exercise({title: "Escalier de chiffres", level: 1,
            task: ["Chaque ligne ajoute le nombre suivant à la fin de la ligne d’avant : `1`, puis `12`, puis `123`…",
                   "**Entrée:** un nombre entier `n` (1 ≤ n ≤ 9)",
                   "**Sortie:** `n` lignes",
                   "<p class=\"io-label\">Exemple : entrée</p>",
                   "```\n5\n```",
                   "<p class=\"io-label\">Exemple : sortie</p>",
                   "```\n1\n12\n123\n1234\n12345\n```"],
            inputs: ["5"],
            starter: "n = int(input())\nline = \"\"\n",
            check: py`
              check("for " in CODE, "Vous avez utilisé une boucle for")
              TEST(["5"], "1\n12\n123\n1234\n12345")
              TEST(["1"], "1")
              TEST(["9"], "1\n12\n123\n1234\n12345\n123456\n1234567\n12345678\n123456789")
              TEST(["3"], "1\n12\n123")`,
            hint: "Gardez une chaîne `line` qui grandit : `line = line + str(i)`. `str` transforme le nombre en texte pour pouvoir le coller.",
            explain: "`1 + 2` vaut `3`, mais `\"1\" + \"2\"` vaut `\"12\"` : le même `+` additionne les nombres et colle le texte.",
            solution: py`
              n = int(input())
              line = ""
              for i in range(1, n + 1):
                  line = line + str(i)
                  print(line)`})
        ]},
        {title: "Octets et tailles (séance 1) avec // et %", blocks: [
          exercise({title: "Des octets aux GB, MB et KB", level: 1,
            task: ["Une taille de fichier est donnée en **octets**. Écrivez-la en GB, MB, KB et octets, comme un ordinateur. Souvenez-vous de la séance 1 : 1 KB = 1024 B, 1 MB = 1024 KB, 1 GB = 1024 MB. (En français : Go, Mo, Ko ; on garde ici les symboles anglais.)",
                   "**Entrée:** un nombre entier : la taille en octets",
                   "**Sortie:** une ligne : `GB MB KB B`, avec les unités, comme dans l’exemple",
                   "<p class=\"io-label\">Exemple : entrée</p>",
                   "```\n5000000\n```",
                   "<p class=\"io-label\">Exemple : sortie</p>",
                   "```\n0 GB 4 MB 786 KB 832 B\n```"],
            inputs: ["5000000"],
            starter: "size = int(input())\n",
            check: py`
              TEST(["5000000"], "0 GB 4 MB 786 KB 832 B")
              TEST(["1024"], "0 GB 0 MB 1 KB 0 B")
              TEST(["3221225473"], "3 GB 0 MB 0 KB 1 B")
              TEST(["999"], "0 GB 0 MB 0 KB 999 B")`,
            hint: "Comme rendre la monnaie : `//` donne combien de GB, `%` ce qui reste ; continuez avec le reste pour les MB, puis les KB.",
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

      {title: "Niveau ★★ · Deux boucles, des listes", steps: [
        {title: "Un motif avec une formule", blocks: [
          exercise({title: "Pyramide", level: 2,
            task: ["Dessinez une pyramide centrée de `n` lignes. La ligne 1 a 1 étoile, la ligne 2 en a 3, la ligne 3 en a 5… (toujours 2 de plus).",
                   "**Entrée:** un nombre entier `n` (1 ≤ n ≤ 20)",
                   "**Sortie:** `n` lignes : la pyramide",
                   "<p class=\"io-label\">Exemple : entrée</p>",
                   "```\n4\n```",
                   "<p class=\"io-label\">Exemple : sortie</p>",
                   "```\n   *\n  ***\n *****\n*******\n```"],
            inputs: ["4"],
            starter: "n = int(input())\n",
            check: py`
              check("for " in CODE, "Vous avez utilisé une boucle for")
              TEST(["4"], "   *\n  ***\n *****\n*******")
              TEST(["1"], "*")
              TEST(["6"], "     *\n    ***\n   *****\n  *******\n *********\n***********")
              TEST(["2"], " *\n***")`,
            hint: "Faites un petit tableau sur papier : ligne `i` → combien d’espaces ? combien d’étoiles ? Vous trouverez `n - i` espaces et `2 * i - 1` étoiles.",
            explain: "La méthode compte plus que le code : dessiner le motif, compter, trouver la formule, puis écrire la boucle. Ça marche pour tous les motifs.",
            solution: py`
              n = int(input())
              for i in range(1, n + 1):
                  print(" " * (n - i) + "*" * (2 * i - 1))`})
        ]},
        {title: "Une boucle dans une boucle", blocks: [
          exercise({title: "Grille de multiplication", level: 2,
            task: ["Affichez la grille de multiplication de taille `n` : la ligne `i` contient `i×1, i×2, … i×n`, séparés par un espace. (Les espaces en fin de ligne sont ignorés.)",
                   "**Entrée:** un nombre entier `n` (1 ≤ n ≤ 12)",
                   "**Sortie:** `n` lignes de `n` nombres",
                   "<p class=\"io-label\">Exemple : entrée</p>",
                   "```\n4\n```",
                   "<p class=\"io-label\">Exemple : sortie</p>",
                   "```\n1 2 3 4\n2 4 6 8\n3 6 9 12\n4 8 12 16\n```"],
            inputs: ["4"],
            starter: "n = int(input())\n",
            check: py`
              check("for " in CODE, "Vous avez utilisé une boucle for")
              TEST(["4"], "1 2 3 4\n2 4 6 8\n3 6 9 12\n4 8 12 16")
              TEST(["1"], "1")
              TEST(["6"], "1 2 3 4 5 6\n2 4 6 8 10 12\n3 6 9 12 15 18\n4 8 12 16 20 24\n5 10 15 20 25 30\n6 12 18 24 30 36")
              TEST(["3"], "1 2 3\n2 4 6\n3 6 9")`,
            hint: "La boucle du dehors fait les lignes (`i`), celle du dedans les nombres d’une ligne (`j`). Construisez la ligne dans une chaîne `row`, remise à `\"\"` à chaque ligne, et affichez-la après la boucle du dedans.",
            solution: py`
              n = int(input())
              for i in range(1, n + 1):
                  row = ""
                  for j in range(1, n + 1):
                      row = row + str(i * j) + " "
                  print(row)`})
        ]},
        {title: "Un compteur qui continue", blocks: [
          exercise({title: "Le triangle de Floyd", level: 2,
            task: ["Écrivez les nombres 1, 2, 3… en triangle : 1 nombre sur la ligne 1, 2 nombres sur la ligne 2, et ainsi de suite. On ne recommence jamais à compter.",
                   "**Entrée:** un nombre entier `n` : le nombre de lignes (1 ≤ n ≤ 15)",
                   "**Sortie:** `n` lignes, nombres séparés par un espace",
                   "<p class=\"io-label\">Exemple : entrée</p>",
                   "```\n4\n```",
                   "<p class=\"io-label\">Exemple : sortie</p>",
                   "```\n1\n2 3\n4 5 6\n7 8 9 10\n```"],
            inputs: ["4"],
            starter: "n = int(input())\nk = 1\n",
            check: py`
              check("for " in CODE, "Vous avez utilisé une boucle for")
              TEST(["4"], "1\n2 3\n4 5 6\n7 8 9 10")
              TEST(["1"], "1")
              TEST(["6"], "1\n2 3\n4 5 6\n7 8 9 10\n11 12 13 14 15\n16 17 18 19 20 21")
              TEST(["2"], "1\n2 3")`,
            hint: "Encore deux boucles, mais le compteur `k` est créé **avant** les deux boucles et jamais remis à zéro : `k = k + 1` après chaque nombre.",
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
        {title: "Parcourir les caractères d’un texte", blocks: [
          exercise({title: "Retourner un nombre", level: 2,
            task: ["Un nombre est lu **comme du texte**. Affichez-le à l’envers (gardez les zéros : `1000` donne `0001`), puis la somme de ses chiffres.",
                   "**Entrée:** une ligne de chiffres",
                   "**Sortie:** 2 lignes : le nombre à l’envers, puis la somme des chiffres",
                   "<p class=\"io-label\">Exemple : entrée</p>",
                   "```\n2026\n```",
                   "<p class=\"io-label\">Exemple : sortie</p>",
                   "```\n6202\n10\n```"],
            inputs: ["2026"],
            starter: "number = input()\n",
            check: py`
              check("for " in CODE, "Vous avez utilisé une boucle for")
              TEST(["2026"], "6202\n10")
              TEST(["7"], "7\n7")
              TEST(["123456789"], "987654321\n45")
              TEST(["1000"], "0001\n1")`,
            hint: "`for digit in number:` donne un caractère à la fois. Mettez chaque nouveau caractère **devant** : `reverse = digit + reverse`. `int(digit)` transforme `\"7\"` en `7` pour la somme.",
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
        {title: "Remplir une liste avec input()", blocks: [
          exercise({title: "Bilan de la classe", level: 2,
            task: ["La première ligne donne le nombre d’élèves `n`, puis viennent `n` notes, une par ligne. Affichez la moyenne, la meilleure note et la plus basse.",
                   "**Entrée:** `n`, puis `n` notes (elles peuvent avoir des décimales)",
                   "**Sortie:** 3 lignes, chacune avec **2 décimales** : moyenne, maximum, minimum",
                   "<p class=\"io-label\">Exemple : entrée</p>",
                   "```\n4\n12\n8.5\n15\n10\n```",
                   "<p class=\"io-label\">Exemple : sortie</p>",
                   "```\n11.38\n15.00\n8.50\n```"],
            inputs: ["4", "12", "8.5", "15", "10"],
            starter: "n = int(input())\ngrades = []\n",
            check: py`
              check("for " in CODE, "Vous avez utilisé une boucle for")
              TEST(["4", "12", "8.5", "15", "10"], "11.38\n15.00\n8.50")
              TEST(["1", "13"], "13.00\n13.00\n13.00")
              TEST(["5", "20", "0", "10", "10", "7.25"], "9.45\n20.00\n0.00")
              TEST(["3", "9.5", "9.5", "9.5"], "9.50\n9.50\n9.50")`,
            hint: "Appelez `input()` dans une boucle `for i in range(n):` et ajoutez chaque note avec `append`, convertie avec `float`. Puis `sum`, `len`, `max`, `min`, et `{x:.2f}` dans une f-string.",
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

      {title: "Niveau ★★★ · De vrais algorithmes", steps: [
        {title: "Deux motifs mis ensemble", blocks: [
          exercise({title: "Losange", level: 3,
            task: ["Dessinez un losange : la pyramide de l’exercice 6 sur `n` lignes, puis la même pyramide à l’envers **sans répéter** la ligne la plus large. Au total : `2n − 1` lignes.",
                   "**Entrée:** un nombre entier `n` (1 ≤ n ≤ 20)",
                   "**Sortie:** `2n − 1` lignes : le losange",
                   "<p class=\"io-label\">Exemple : entrée</p>",
                   "```\n3\n```",
                   "<p class=\"io-label\">Exemple : sortie</p>",
                   "```\n  *\n ***\n*****\n ***\n  *\n```"],
            inputs: ["3"],
            starter: "n = int(input())\n",
            check: py`
              check("for " in CODE, "Vous avez utilisé une boucle for")
              TEST(["3"], "  *\n ***\n*****\n ***\n  *")
              TEST(["1"], "*")
              TEST(["5"], "    *\n   ***\n  *****\n *******\n*********\n *******\n  *****\n   ***\n    *")
              TEST(["2"], " *\n***\n *")`,
            hint: "Deux boucles l’une **après** l’autre. La seconde compte à rebours : `range(n - 1, 0, -1)`, avec la même formule pour les espaces et les étoiles.",
            solution: py`
              n = int(input())
              for i in range(1, n + 1):
                  print(" " * (n - i) + "*" * (2 * i - 1))
              for i in range(n - 1, 0, -1):
                  print(" " * (n - i) + "*" * (2 * i - 1))`})
        ]},
        {title: "Les lettres sont des nombres (séance 1) et %", blocks: [
          exercise({title: "Le chiffre de César", level: 3,
            task: ["Jules César cachait ses messages en avançant chaque lettre de `k` places dans l’alphabet. Après `Z` on recommence à `A` : avec `k = 3`, `X → A`, `Y → B`, `Z → C`.",
                   "Codez le mot (lettres majuscules A–Z uniquement).",
                   "**Entrée:** 2 lignes : le mot, puis `k` (0 ≤ k ≤ 100)",
                   "**Sortie:** le mot codé",
                   "<p class=\"io-label\">Exemple : entrée</p>",
                   "```\nPYTHON\n3\n```",
                   "<p class=\"io-label\">Exemple : sortie</p>",
                   "```\nSBWKRQ\n```"],
            inputs: ["PYTHON", "3"],
            starter: "word = input()\nk = int(input())\n",
            check: py`
              check("for " in CODE, "Vous avez utilisé une boucle for")
              TEST(["PYTHON", "3"], "SBWKRQ")
              TEST(["XYZ", "3"], "ABC")
              TEST(["NOUAKCHOTT", "13"], "ABHNXPUBGG")
              TEST(["DATA", "26"], "DATA")`,
            hint: "Transformez chaque lettre en position 0–25 : `ord(letter) - ord(\"A\")`. Ajoutez `k`, puis `% 26` ramène 26, 27… à 0, 1…. Enfin `chr(... + ord(\"A\"))`.",
            explain: "`%` est l’opérateur « horloge » : comme 14 h c’est 2 h sur un cadran (14 % 12), la position 28 c’est la lettre 2 (28 % 26). Vous retrouverez souvent cette astuce.",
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
        {title: "Le binaire à la main (séance 1)", blocks: [
          exercise({title: "Un octet à la main", level: 3,
            task: ["En séance 1, un octet c’est 8 bits. Écrivez le nombre `n` (0 à 255) sur **exactement 8 bits**, avec des zéros devant si besoin. `bin()` est **interdit** : calculez les bits vous-même.",
                   "Méthode : `n % 2` est le dernier bit, puis `n // 2` l’enlève. Répétez 8 fois ; chaque nouveau bit se place **devant**.",
                   "**Entrée:** un nombre entier `n` (0 ≤ n ≤ 255)",
                   "**Sortie:** 8 caractères `0` ou `1`",
                   "<p class=\"io-label\">Exemple : entrée</p>",
                   "```\n45\n```",
                   "<p class=\"io-label\">Exemple : sortie</p>",
                   "```\n00101101\n```"],
            inputs: ["45"],
            starter: "n = int(input())\nbits = \"\"\n",
            check: py`
              check("for " in CODE, "Vous avez utilisé une boucle for")
              check("bin(" not in CODE, "Pas de bin() : les bits sont calculés à la main")
              TEST(["45"], "00101101")
              TEST(["0"], "00000000")
              TEST(["255"], "11111111")
              TEST(["128"], "10000000")`,
            hint: "`for i in range(8):` puis deux lignes : `bits = str(n % 2) + bits` et `n = n // 2`.",
            explain: "C’est exactement ainsi que l’ordinateur range le nombre 45 dans un octet : 00101101 = 32 + 8 + 4 + 1.",
            solution: py`
              n = int(input())
              bits = ""
              for i in range(8):
                  bits = str(n % 2) + bits
                  n = n // 2
              print(bits)`})
        ]},
        {title: "Le défi final", blocks: [
          exercise({title: "Pyramide de nombres", level: 3,
            task: ["Dessinez une pyramide de nombres : chaque ligne compte de 1 à `i`, puis redescend jusqu’à 1, et elle est centrée comme la pyramide de l’exercice 6.",
                   "**Entrée:** un nombre entier `n` (1 ≤ n ≤ 9)",
                   "**Sortie:** `n` lignes : la pyramide de nombres",
                   "<p class=\"io-label\">Exemple : entrée</p>",
                   "```\n4\n```",
                   "<p class=\"io-label\">Exemple : sortie</p>",
                   "```\n   1\n  121\n 12321\n1234321\n```"],
            inputs: ["4"],
            starter: "n = int(input())\n",
            check: py`
              check("for " in CODE, "Vous avez utilisé une boucle for")
              TEST(["4"], "   1\n  121\n 12321\n1234321")
              TEST(["1"], "1")
              TEST(["9"], "        1\n       121\n      12321\n     1234321\n    123454321\n   12345654321\n  1234567654321\n 123456787654321\n12345678987654321")
              TEST(["2"], " 1\n121")`,
            hint: "Coupez chaque ligne en trois morceaux : les espaces (`n - i`), la partie qui monte (`1…i`), la partie qui descend (`i-1…1`). Construisez les deux parties de chiffres avec deux petites boucles.",
            explain: "Chaque ligne se lit pareil dans les deux sens (1234321) : c’est un **palindrome**. Découper un motif difficile en petits morceaux, c’est la vraie compétence de ce TP.",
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

      {title: "Bilan", steps: [
        {title: "Comment ça s’est passé ?", blocks: [
          text("- Exercices **1–5** : vous savez transformer un dessin simple en boucle.",
               "- Exercices **6–10** : vous savez trouver une formule et imbriquer deux boucles.",
               "- Exercices **11–14** : vous savez découper un problème difficile en petits morceaux. C’est ce que font les programmeurs toute la journée !"),
          note('ele', "Pas fini ? Continuez à la maison : votre code reste enregistré dans ce navigateur. Lisez l’indice avant la solution.")
        ]}
      ]}
    ]
  });
})();
