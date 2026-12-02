/* Séance 3 · Texte et conversions — Français */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's02',
    intro: 'Les données sont pleines de texte : noms, villes, réponses tapées par des personnes. Aujourd’hui : manipuler du texte, demander une valeur à l’utilisateur, et transformer du texte en nombre.',
    goals: ['assembler, mesurer et découper des chaînes', 'nettoyer du texte avec les méthodes de chaînes', 'écrire des phrases propres avec les **f-strings**', 'lire une valeur avec `input()` et la convertir avec `int()` / `float()`', 'lire un message d’erreur sans paniquer'],
    parts: [
      {title: 'Travailler avec du texte', steps: [
        {title: 'Qu’est-ce qu’une chaîne ?', blocks: [
          text('Une **chaîne de caractères** (`str`) est un morceau de texte : une suite de caractères entre guillemets. Un caractère, c’est une lettre, un chiffre, une espace, un signe de ponctuation, un emoji…',
            'On peut utiliser des guillemets doubles `"…"` ou simples `\'…\'`. Choisissez ceux qui ne sont **pas** dans votre texte :'),
          code(py`
            city = "Nouakchott"
            sentence = "Aujourd'hui il fait chaud"   # doubles, à cause de l'apostrophe
            quote = 'Il a dit "bonjour"'             # simples, à cause des " à l'intérieur
            print(city)
            print(sentence)
            print(quote)`),
          text('Une chaîne peut aussi être **vide** : `""`. C’est toujours une chaîne, avec 0 caractère.')
        ]},
        {title: 'Assembler et répéter', blocks: [
          text('Deux opérateurs marchent sur les chaînes :', '- `+` **colle** deux chaînes : `"Rosso" + "Kiffa"` donne `"RossoKiffa"` — aucune espace n’est ajoutée !', '- `*` **répète** une chaîne : `"-" * 10` donne `"----------"`.'),
          code(py`
            first = "Fatimetou"
            last = "Sall"
            full = first + " " + last      # on ajoute l'espace nous-mêmes
            print(full)
            print("=" * 20)
            print("Ha" * 3)`),
          note('bug', '`+` avec des chaînes n’**additionne** pas : `"10" + "5"` donne `"105"`. Et mélanger texte et nombre, `"Âge : " + 18`, est une erreur (on verra comment la corriger plus bas).')
        ]},
        {title: 'Longueur et positions', blocks: [
          text('`len(s)` donne le nombre de caractères d’une chaîne, espaces comprises.',
            'Chaque caractère a une **position** appelée **indice**. Python compte **à partir de 0** : le premier caractère est en position 0, le deuxième en 1, etc. Les positions négatives comptent depuis la fin : `-1` est le dernier caractère.'),
          code(py`
            name = "Rosso"
            print(len(name))
            print(name[0])     # R
            print(name[1])     # o
            print(name[-1])    # o (le dernier)`),
          text('| Caractère | R | o | s | s | o |', '|---|---|---|---|---|---|', '| Indice | 0 | 1 | 2 | 3 | 4 |', '| Depuis la fin | -5 | -4 | -3 | -2 | -1 |'),
          text('Une **tranche** `s[a:b]` prend les caractères de la position `a` jusqu’à `b`, **`b` non compris**.'),
          code(py`
            word = "Nouadhibou"
            print(word[0:4])    # positions 0, 1, 2, 3
            print(word[:4])     # pareil : depuis le début
            print(word[4:])     # de la position 4 jusqu'à la fin`)
        ]},
        {title: 'Les méthodes des chaînes', blocks: [
          text('Les chaînes ont des **méthodes** : des outils qu’on appelle avec un **point** après la valeur, comme `name.upper()`. Les plus utiles pour les données :',
            '| Méthode | Ce qu’elle fait | Exemple → résultat |', '|---|---|---|',
            '| `.upper()` | tout en majuscules | `"rosso".upper()` → `"ROSSO"` |', '| `.lower()` | tout en minuscules | `"ROSSO".lower()` → `"rosso"` |',
            '| `.title()` | majuscule au début de chaque mot | `"el mina".title()` → `"El Mina"` |', '| `.strip()` | enlève les espaces aux deux bouts | `"  Atar ".strip()` → `"Atar"` |',
            '| `.replace(a, b)` | remplace a par b | `"12,5".replace(",", ".")` → `"12.5"` |'),
          code(py`
            city = "  nouakchott  "
            print(len(city))
            print(city.strip())
            print(city.upper())
            print(city.strip().title())     # on peut enchaîner les méthodes`),
          text('**Une chaîne ne change jamais.** Une méthode rend une **nouvelle** chaîne ; l’originale reste la même. Pour garder le résultat, rangez-le : `city = city.strip()`.'),
          code(py`
            word = "data"
            word.upper()          # le résultat est perdu
            print(word)
            word = word.upper()   # le résultat est rangé
            print(word)`),
          note('ele', 'Dans les vraies données, la même ville s’écrit ` Nouakchott`, `NOUAKCHOTT` et `nouakchott`. `.strip()`, `.lower()` et `.title()` servent à les rendre identiques.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`print("10" + "5")`,
            options: [
              {t: '15', why: 'Ce sont des chaînes (guillemets !), pas des nombres.'},
              {t: '105', ok: true, why: 'Avec des chaînes, `+` colle les textes.'},
              {t: '10 5', why: '`+` n’ajoute pas d’espace.'}
            ]}),
          quiz({q: 'Pour `s = "Python"`, que vaut `s[2]` ?', options: [
            {t: '`"y"`', why: 'La position 0 est `P`, la position 1 est `y`…'},
            {t: '`"t"`', ok: true, why: 'P=0, y=1, **t=2**.'},
            {t: '`"Py"`', why: 'Un indice donne un seul caractère. `s[0:2]` donnerait `"Py"`.'}
          ]}),
          predict({code: py`print(len(" ab "))`,
            options: [{t: '2', why: 'Les espaces sont aussi des caractères.'}, {t: '4', ok: true, why: 'espace, a, b, espace : 4 caractères.'}]}),
          predict({code: py`
            word = "data"
            word.upper()
            print(word)`,
            options: [
              {t: 'DATA', why: 'Les méthodes ne modifient pas la chaîne d’origine.'},
              {t: 'data', ok: true, why: '`word.upper()` rend une nouvelle chaîne, perdue ici.'}
            ]}),
          predict({code: py`print("Nouadhibou"[:4])`,
            options: [{t: 'Noua', ok: true, why: 'Positions 0 à 3.'}, {t: 'Nouad', why: 'La fin d’une tranche est exclue.'}, {t: 'ibou', why: 'Ce serait `[-4:]`.'}]})
        ]}
      ]},

      {title: 'Les f-strings : des phrases propres', steps: [
        {title: 'Mettre des valeurs dans un texte', blocks: [
          text('On veut souvent une phrase qui contient des valeurs : « Aicha a 18 ans. » Avec `+` c’est pénible, et avec des nombres ça échoue même.',
            'Une **f-string** règle le problème : mettez un `f` juste avant le guillemet ouvrant, et écrivez n’importe quelle variable ou calcul entre **accolades** `{ }`. Python remplace chaque `{…}` par sa valeur.'),
          code(py`
            name = "Cheikh"
            age = 18
            print(f"{name} a {age} ans.")
            print(f"L'an prochain, {name} aura {age + 1} ans.")`),
          text('Entre les accolades on peut mettre une variable, un calcul, même un appel de méthode : `{name.upper()}`.')
        ]},
        {title: 'Mettre en forme les nombres', blocks: [
          text('Après la valeur, deux-points `:` permettent de choisir **comment** le nombre est affiché :',
            '| Format | Sens | `x = 1234.5678` donne |', '|---|---|---|',
            '| `{x:.2f}` | 2 décimales | `1234.57` |', '| `{x:.0f}` | sans décimale (arrondi) | `1235` |', '| `{x:,.0f}` | séparateur de milliers | `1,235` |'),
          code(py`
            average = 13.4567
            rate = 18.818
            population = 1446761
            print(f"Moyenne : {average:.2f} / 20")
            print(f"Taux : {rate:.1f} %")
            print(f"Population : {population:,}")`),
          note('pip', 'La valeur elle-même ne change pas : seule sa **présentation** change. `average` vaut toujours 13.4567.')
        ]},
        {title: 'Le f oublié', blocks: [
          text('L’erreur la plus fréquente avec les f-strings : oublier le `f`. Les accolades deviennent alors de simples caractères :'),
          code(py`
            city = "Kaédi"
            print("Bienvenue à {city}")      # pas de f
            print(f"Bienvenue à {city}")     # avec f`),
          note('bug', 'Si vous voyez `{quelque_chose}` affiché tel quel, vous avez oublié le **f**.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            rate = 18.818
            print(f"Taux : {rate:.1f}%")`,
            options: [
              {t: 'Taux : 18.818%', why: '`:.1f` change la présentation du nombre.'},
              {t: 'Taux : 18.8%', ok: true, why: 'Une décimale, arrondie.'},
              {t: 'Taux : {rate:.1f}%', why: 'Il y a un `f` avant les guillemets.'}
            ]}),
          predict({code: py`
            city = "Kaédi"
            print("Bienvenue à {city}")`,
            options: [
              {t: 'Bienvenue à Kaédi', why: 'Regardez le début de la chaîne…'},
              {t: 'Bienvenue à {city}', ok: true, why: 'Sans le `f`, les accolades sont de simples caractères.'}
            ]}),
          predict({code: py`
            a = 7
            print(f"{a} x 2 = {a * 2}")`,
            options: [{t: '7 x 2 = 14', ok: true, why: 'Chaque `{…}` est calculé et remplacé.'}, {t: '{a} x 2 = {a * 2}', why: 'Il y a un `f`.'}, {t: '7 x 2 = a * 2', why: 'Entre accolades, Python calcule.'}]})
        ]}
      ]},

      {title: 'Saisie et conversions', steps: [
        {title: 'Demander à l’utilisateur : input()', blocks: [
          text('`input("question")` affiche la question, **attend** que l’utilisateur tape quelque chose et appuie sur Entrée, puis **renvoie ce qu’il a tapé**. Rangez-le dans une variable pour l’utiliser.'),
          code(py`
            name = input("Comment vous appelez-vous ? ")
            print(f"Bonjour, {name} !")`, {note: 'Une petite fenêtre s’ouvre : tapez votre prénom et appuyez sur OK.'}),
          note('bug', '`input()` renvoie **toujours** un `str`, même si l’utilisateur tape `17`. Pour Python, `"17"` est du texte.')
        ]},
        {title: 'Convertir : int(), float(), str()', blocks: [
          text('Pour calculer avec ce que l’utilisateur a tapé, on le **convertit**. Trois fonctions transforment une valeur en un autre type :',
            '| Fonction | Convertit en | Exemple |', '|---|---|---|',
            '| `int(x)` | nombre entier | `int("2008")` → `2008` |', '| `float(x)` | nombre décimal | `float("12.5")` → `12.5` |', '| `str(x)` | texte | `str(18)` → `"18"` |'),
          code(py`
            year = int(input("Année de naissance ? "))
            age = 2026 - year
            print(f"Vous avez environ {age} ans.")`, {inputs: ['2008'], note: 'Cette cellule répond `2008` automatiquement.'}),
          code(py`
            print(int("42") + 1)
            print(float("12.5") * 2)
            print("Âge : " + str(18))
            print(int(12.9))       # int() coupe les décimales, il n'arrondit pas`)
        ]},
        {title: 'Quand la conversion échoue', blocks: [
          text('Une conversion ne marche que si le texte ressemble **vraiment** au type demandé. `int("bonjour")` est impossible, tout comme `int("12.5")` (un int n’a pas de point décimal).'),
          code(py`print(int("12.5"))`, {expectError: true, title: 'Lisez l’erreur'}),
          text('La solution : d’abord en `float`, puis en `int` : `int(float("12.5"))` donne `12`.')
        ]},
        {title: 'Lire un message d’erreur', blocks: [
          text('Les erreurs sont des messages **pour vous aider**. Lisez-les **par le bas** :',
            '1. La **dernière ligne** donne le type d’erreur et ce qui s’est passé.', '2. Au-dessus, Python indique **quelle ligne** de votre code.', '3. Corrigez cette ligne, relancez.'),
          text('| Erreur | Signifie en général |', '|---|---|',
            '| `NameError` | une faute de frappe dans un nom, ou une variable jamais créée |', '| `TypeError` | des types mélangés : texte + nombre |',
            '| `ValueError` | bon type, valeur impossible : `int("bonjour")` |', '| `SyntaxError` | une parenthèse, un guillemet ou deux-points manquant |'),
          code(py`
            age = 18
            print("Âge : " + age)`, {expectError: true, title: 'Une TypeError', note: 'Deux façons de corriger : `"Âge : " + str(age)` ou `f"Âge : {age}"`.'})
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({q: 'L’utilisateur tape `2008`. Que se passe-t-il ?', code: py`
            year = input("Année de naissance ? ")
            age = 2026 - year
            print(age)`, inputs: ['2008'],
            options: [
              {t: 'Année de naissance ? 2008\n18', why: 'Rappelez-vous le type renvoyé par `input()`.'},
              {t: 'TypeError', ok: true, why: '`year` est le texte `"2008"` : Python refuse de soustraire un texte d’un nombre.'},
              {t: 'NameError', why: 'Tous les noms existent. Le problème est le type.'}
            ], mono: true}),
          quiz({q: 'Comment transformer le texte `"12.5"` en nombre entier `12` ?', options: [
            {t: '`int("12.5")`', why: '`int()` refuse un texte avec un point décimal.'},
            {t: '`int(float("12.5"))`', ok: true, why: 'Texte → float (12.5) → int (12).'},
            {t: '`round("12.5")`', why: '`round` attend un nombre, pas du texte.'}
          ]}),
          quiz({q: 'Vous obtenez `TypeError: can only concatenate str (not "int") to str`. Qu’avez-vous probablement écrit ?', options: [
            {t: '`"Âge : " + 18`', ok: true, why: 'Texte + nombre. Corrigez avec `str(18)` ou une f-string.'},
            {t: '`print(Age)`', why: 'Ce serait une `NameError`.'},
            {t: '`int("18")`', why: 'Cela marche très bien.'}
          ]}),
          predict({code: py`print(int(9.99))`,
            options: [{t: '10', why: '`int()` n’arrondit pas.'}, {t: '9', ok: true, why: '`int()` coupe la partie décimale.'}]})
        ]}
      ]},

      {title: 'Pratique', steps: [
        {title: 'À vous de jouer', blocks: [
          exercise({title: 'Bonjour, vous', level: 1,
            task: ['Demandez son **prénom** à l’utilisateur avec `input()`, puis affichez `Bonjour, <prénom> !` avec une f-string.', 'Le correcteur répondra **Aminata**.'],
            inputs: ['Aminata'], starter: '',
            check: py`check("Bonjour, Aminata !" in OUTPUT, "Affiche exactement : Bonjour, Aminata !")`,
            hint: '`name = input("Votre prénom ? ")` puis `print(f"Bonjour, {name} !")`',
            solution: py`
              name = input("Votre prénom ? ")
              print(f"Bonjour, {name} !")`}),
          exercise({title: 'Quel âge avez-vous ?', level: 2,
            task: ['Demandez une **année de naissance**, et affichez l’âge en 2026 sous la forme `Vous avez 18 ans.`', 'Le correcteur répondra **2008**. Rangez l’âge dans une variable `age`.'],
            inputs: ['2008'], starter: 'year = input("Année de naissance ? ")\n',
            check: py`
              check(age == 18, "age vaut 18 (et c'est un nombre, pas du texte)")
              check("Vous avez 18 ans." in OUTPUT, "Affiche : Vous avez 18 ans.")`,
            hint: 'Convertissez la réponse avec `int(...)` avant de soustraire.',
            solution: py`
              year = int(input("Année de naissance ? "))
              age = 2026 - year
              print(f"Vous avez {age} ans.")`}),
          exercise({title: 'Une ligne de bulletin', level: 2,
            task: ['Un élève a 3 notes : **12**, **15.5** et **9**.', 'Calculez la moyenne `average` et affichez-la **avec 2 décimales**, comme : `Moyenne : 12.17 / 20`'],
            starter: 'g1 = 12\ng2 = 15.5\ng3 = 9\n',
            check: py`
              check(abs(average - 12.1666) < 0.01, "average est correct")
              check("Moyenne : 12.17 / 20" in OUTPUT, "Affiche : Moyenne : 12.17 / 20")`,
            hint: 'Les parenthèses comptent : `(g1 + g2 + g3) / 3`. Puis `{average:.2f}` dans une f-string.',
            solution: py`
              g1 = 12
              g2 = 15.5
              g3 = 9
              average = (g1 + g2 + g3) / 3
              print(f"Moyenne : {average:.2f} / 20")`}),
          exercise({title: 'Les initiales', level: 2,
            task: ['À partir de `first = "Mohamed"` et `last = "Vall"`, créez `initials` = `"M.V."` avec des indices, puis affichez-le.'],
            starter: 'first = "Mohamed"\nlast = "Vall"\n',
            check: py`check(initials == "M.V.", "initials vaut 'M.V.'")`,
            hint: '`first[0]` est la première lettre. Assemblez avec `+ "." +`.',
            solution: py`
              first = "Mohamed"
              last = "Vall"
              initials = first[0] + "." + last[0] + "."
              print(initials)`}),
          exercise({title: 'Nettoyer un nom de ville', level: 3,
            task: ['Un fichier contient la ville `"   nOUADHIBOU "`.', 'Créez `clean` = le même nom **sans espaces** aux bouts et avec **seulement la première lettre en majuscule** : `Nouadhibou`. Affichez-le.'],
            starter: 'raw = "   nOUADHIBOU "\n',
            check: py`check(clean == "Nouadhibou", "clean vaut exactement 'Nouadhibou'")`,
            hint: 'On peut enchaîner les méthodes : `raw.strip().title()`.',
            solution: py`
              raw = "   nOUADHIBOU "
              clean = raw.strip().title()
              print(clean)`})
        ]}
      ]},

      {title: 'Bilan', steps: [
        {title: 'Ce qu’il faut retenir', blocks: [
          note('ele', '- `+` colle les chaînes, `*` les répète, `len()` compte les caractères.', '- Les indices commencent à **0** ; `s[-1]` est le dernier caractère ; `s[a:b]` exclut `b`.',
            '- Les méthodes `.strip() .lower() .upper() .title() .replace()` rendent une **nouvelle** chaîne.', '- f-strings : `f"{name} a {x:.2f}"`. Pas de `f`, pas de remplacement.',
            '- `input()` donne toujours du texte : convertissez avec `int()` / `float()`.', '- Lisez les erreurs par la **dernière ligne**.')
        ]},
        {title: 'Devoir', blocks: [
          exercise({homework: true, title: 'Un ticket de caisse', level: 2,
            task: ['Affichez le ticket pour **4** paquets de thé vert à **120** MRU chacun, exactement ainsi :', '`Article : Thé vert`', '`Quantité : 4`', '`Prix unitaire : 120 MRU`', '`Total : 480 MRU`'],
            starter: 'item = "Thé vert"\nquantity = 4\nprice = 120\n',
            check: py`
              for line in ["Article : Thé vert", "Quantité : 4", "Prix unitaire : 120 MRU", "Total : 480 MRU"]:
                  check(line in OUTPUT, "Affiche : " + line)`,
            hint: 'Une f-string par ligne. Le total vaut `quantity * price`.',
            solution: py`
              item = "Thé vert"
              quantity = 4
              price = 120
              print(f"Article : {item}")
              print(f"Quantité : {quantity}")
              print(f"Prix unitaire : {price} MRU")
              print(f"Total : {quantity * price} MRU")`})
        ]}
      ]}
    ]
  });
})();
