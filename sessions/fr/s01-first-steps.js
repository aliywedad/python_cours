/* Séance 2 · Premiers pas — Français
   print, variables, types, calculs.
   Chaque partie : explications + exemples d'abord, puis une étape « review » avec les questions. */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's01',
    intro: 'Vos premiers programmes. À la fin de la séance, Python saura afficher, retenir et calculer pour vous.',
    goals: ['afficher quelque chose à l’écran avec `print()`', 'ranger des valeurs dans des **variables**', 'reconnaître les 4 **types** de base : int, float, str, bool', 'calculer avec `+ - * / // % **`'],
    parts: [
      {title: 'Découvrir Python', steps: [
        {title: 'De la séance 1 à votre premier programme', blocks: [
          text('En séance 1, vous avez vu que le **processeur** suit des instructions, l’une après l’autre, très vite, et qu’un **programme** est une liste de ces instructions. Le processeur n’a aucune imagination : il fait **exactement** ce que dit le programme, rien de plus.',
            'On écrit les programmes dans un **langage de programmation**. Le nôtre est **Python** : il se lit presque comme de l’anglais, et l’**interpréteur** Python transforme chaque ligne en instructions pour le processeur. Python lit vos lignes **l’une après l’autre, de haut en bas**.',
            'Rappel : dans ce cours, Python tourne **dans cette page**. Rien à installer.'),
          code(py`
            print("Bonjour tout le monde !")
            print("Bienvenue dans le cours de Python")`, {title: 'Votre premier programme', note: 'Appuyez sur **▶ Exécuter** (ou Ctrl+Entrée). La première fois, Python met quelques secondes à se charger.'}),
          text('Deux lignes, deux instructions. Python a exécuté la première, puis la seconde : c’est pour cela que « Bonjour » arrive en premier.'),
          note('pip', 'Chaque bloc sombre est du **vrai Python** que vous pouvez modifier. Changez le texte entre les guillemets et relancez. Vous ne pouvez rien casser : le bouton ↺ remet le code d’origine.'),
          teacher('Prévoir 5 minutes : tout le monde exécute la cellule et change le message. Vérifiez que Python se charge sur chaque poste (internet nécessaire la première fois).')
        ]},
        {title: 'print() en détail', blocks: [
          text('`print()` est une **fonction** : un outil tout prêt, avec un nom, suivi de parenthèses. Ce que vous mettez entre les parenthèses s’affiche à l’écran.',
            '- Pour afficher du **texte**, mettez-le entre guillemets : `print("Rosso")`.',
            '- Pour afficher **plusieurs choses**, séparez-les par des virgules : Python met une espace entre elles.',
            '- `print()` sans rien dedans affiche une **ligne vide**.'),
          code(py`
            print("Nouakchott", "Nouadhibou", "Rosso")
            print("Élèves :", 30)
            print()
            print("Terminé")`),
          text('Tout ce qui suit un `#` est un **commentaire**. Python l’ignore complètement. Les commentaires sont des notes pour les humains : pour vous la semaine prochaine, ou pour un camarade qui lit votre code.'),
          code(py`
            # Cette ligne est un commentaire : Python la saute
            print("Cette ligne s'exécute")   # un commentaire peut aussi suivre du code
            # print("Celle-ci ne s'exécute pas")`)
        ]},
        {title: 'Texte ou calcul ?', blocks: [
          text('C’est l’idée la plus importante d’aujourd’hui. Python traite ce que vous écrivez **différemment** selon les guillemets :',
            '- **Avec des guillemets** `"…"`, c’est du **texte**. Python l’affiche tel quel, il n’essaie pas de le comprendre.',
            '- **Sans guillemets**, Python le **lit** comme une instruction ou un calcul, et calcule le résultat.'),
          code(py`
            print(10 + 5)
            print("10 + 5")
            print(10 * 3, "c'est dix fois trois")`),
          note('ele', 'Les guillemets `"…"` signifient **texte**. Sans guillemets, Python calcule.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            print(2 + 3)
            print("2 + 3")`,
            options: [
              {t: '5\n5', why: 'Regardez les guillemets de la deuxième ligne.'},
              {t: '5\n2 + 3', ok: true, why: 'Sans guillemets Python **calcule** ; avec des guillemets c’est du **texte**, affiché tel quel.'},
              {t: '2 + 3\n2 + 3', why: 'La première ligne n’a pas de guillemets : Python calcule.'}
            ]}),
          predict({code: py`print("Rosso", "Kiffa")`,
            options: [
              {t: 'RossoKiffa', why: 'La virgule dans `print` ajoute quelque chose entre les valeurs.'},
              {t: 'Rosso Kiffa', ok: true, why: '`print` sépare les valeurs par une **espace**.'},
              {t: 'Rosso, Kiffa', why: 'La virgule sépare les valeurs dans le code ; elle n’est pas affichée.'}
            ]}),
          quiz({q: 'Que fait Python d’une ligne qui commence par `#` ?', options: [
            {t: 'Il l’affiche', why: 'Seul `print()` affiche.'},
            {t: 'Il l’ignore : c’est un commentaire', ok: true, why: 'Les commentaires sont pour les humains. Python les saute.'},
            {t: 'Il affiche une erreur', why: 'Un commentaire est parfaitement valide.'}
          ]})
        ]}
      ]},

      {title: 'Les variables', steps: [
        {title: 'Une variable est une boîte avec une étiquette', blocks: [
          text('Les programmes ont besoin de **retenir** des choses : un prix, un nom, un nombre d’élèves. Une **variable** est un nom qui désigne une valeur, comme une boîte avec une étiquette.',
            'On crée une variable avec `=` :', '> `city = "Kiffa"` se lit : « mets la valeur **"Kiffa"** dans une boîte étiquetée **city** ».',
            'Ensuite, chaque fois que vous écrivez `city` (sans guillemets !), Python le remplace par sa valeur.'),
          code(py`
            city = "Kiffa"
            students = 32
            print(city)
            print(students)
            print("Il y a", students, "élèves à", city)`),
          note('bug', 'En Python, `=` ne veut **pas** dire « égal » comme en maths. Il veut dire **affecter** : « range le côté droit dans le nom de gauche ». `x = 5` se lit « x reçoit 5 ».'),
          note('pip', 'Dans ce cours, les noms de variables sont en anglais (`city`, `price`, `total`), comme dans la plupart des programmes et des fichiers de données. Le texte entre guillemets, lui, peut être en français.')
        ]},
        {title: 'Une variable peut changer', blocks: [
          text('Une variable peut recevoir une nouvelle valeur à tout moment : l’ancienne est **remplacée**.',
            'Plus surprenant au début : une variable peut servir à calculer sa propre nouvelle valeur. Python fait toujours deux choses, **dans cet ordre** :',
            '1. calculer le côté droit du `=`, avec les valeurs actuelles ;', '2. ranger le résultat dans le nom de gauche.'),
          code(py`
            score = 10
            print("départ :", score)
            score = score + 5      # côté droit : 10 + 5 = 15, puis score reçoit 15
            print("après +5 :", score)
            score = score * 2
            print("après ×2 :", score)`),
          text('Ce schéma `x = x + quelque chose` est partout en programmation : compter des personnes, additionner une facture, mettre à jour un score.'),
          code(py`
            a = 1
            b = a       # b reçoit la VALEUR de a (1), pas le nom a
            a = 2
            print(a, b)`, {title: 'Copier une valeur', note: '`b` garde 1 : changer `a` ensuite ne change pas `b`.'})
        ]},
        {title: 'Règles pour les noms', blocks: [
          text('Un nom de variable :',
            '- utilise des **lettres, des chiffres et `_`** (tiret bas) ;', '- **ne commence pas par un chiffre** (`2nd` est interdit, `second` est permis) ;', '- **n’a pas d’espace** (`student count` est interdit, `student_count` est permis) ;',
            '- **distingue majuscules et minuscules** : `City` et `city` sont deux noms différents.',
            'Convention en Python : des mots en minuscules reliés par `_`, et des noms qui **disent ce qu’il y a dedans** : `price`, `nb_students`, `average_grade`. Évitez `x`, `a`, `toto`.'),
          note('bug', 'N’appelez jamais une variable `print`, `input`, `list` ou `sum` : vous cacheriez l’outil Python qui porte ce nom.'),
          code(py`
            city = "Atar"
            print(City)`, {title: 'Exécutez et lisez l’erreur', expectError: true, note: 'Les erreurs sont normales. Lisez la **dernière ligne** : `NameError` signifie que Python ne connaît pas ce nom. Ici : un C majuscule.'})
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            score = 10
            score = score + 5
            print(score)`,
            options: [
              {t: '10', why: 'La deuxième ligne modifie `score`.'},
              {t: '15', ok: true, why: 'Python calcule d’abord `10 + 5`, puis range 15 dans `score`.'},
              {t: 'score + 5', why: 'Pas de guillemets : Python calcule.'}
            ]}),
          predict({code: py`
            a = 1
            b = a
            a = 2
            print(b)`,
            options: [
              {t: '1', ok: true, why: '`b` a reçu la **valeur** 1. Changer `a` après ne touche pas `b`.'},
              {t: '2', why: '`b = a` copie la valeur à ce moment-là.'}
            ]}),
          quiz({q: 'Quel nom est un nom de variable **valide** et bien choisi ?', options: [
            {t: '`2nd_city`', why: 'Un nom ne peut pas **commencer** par un chiffre.'},
            {t: '`student count`', why: 'Pas d’espace dans un nom.'},
            {t: '`student_count`', ok: true, why: 'Des lettres et `_`, et il dit ce qu’il contient. C’est le style Python.'},
            {t: '`print`', why: 'Ça marche, mais ça cache la fonction `print` !'}
          ]}),
          quiz({q: 'Vous avez écrit `price = 1150` puis `print(Price)`. Que se passe-t-il ?', options: [
            {t: 'Ça affiche 1150', why: 'Les majuscules comptent.'},
            {t: 'Une `NameError`', ok: true, why: '`Price` (P majuscule) n’a jamais été créé. Seul `price` existe.'},
            {t: 'Ça affiche Price', why: 'Il n’y a pas de guillemets : Python cherche une variable.'}
          ]})
        ]}
      ]},

      {title: 'Les types de valeurs', steps: [
        {title: 'int : les nombres entiers', blocks: [
          text('Chaque valeur en Python a un **type**. Le type décide de ce qu’on peut faire avec la valeur. Il y a 4 types de base ; découvrons-les un par un.',
            '**`int`** (integer, entier) est un **nombre entier**, sans virgule : `32`, `-4`, `2026`, `0`. On l’utilise pour **compter** : élèves, candidats, années.'),
          code(py`
            candidates = 53148
            year = 2025
            print(candidates, year)
            print(type(candidates))`, {note: '`type(x)` donne le type de `x`.'}),
          note('bug', 'N’écrivez pas d’espace ni de point dans un nombre : `53 148` ou `53.148` ne valent pas 53148. Python accepte `53_148` si vous voulez le rendre lisible.')
        ]},
        {title: 'float : les nombres décimaux', blocks: [
          text('**`float`** est un nombre **à virgule** : `12.5`, `3.0`, `-0.1`. On l’utilise pour les **mesures** : notes, prix avec centimes, taux, températures.'),
          code(py`
            grade = 14.5
            rate = 18.8
            temperature = 35.0
            print(grade, rate, temperature)
            print(type(grade))
            print(type(35.0))`),
          note('bug', 'Python utilise un **point**, jamais une virgule : `12.5`, pas `12,5`. Écrire `12,5` crée deux nombres, 12 et 5 !'),
          text('Tout nombre écrit avec un `.` est un float, même si la partie décimale vaut 0 : `3.0` est un float, `3` est un int.')
        ]},
        {title: 'str : le texte', blocks: [
          text('**`str`** (string, chaîne de caractères) est du **texte**, entre guillemets. Les guillemets simples `\'…\'` ou doubles `"…"` marchent tous les deux ; utilisez simplement les mêmes au début et à la fin.',
            'Une chaîne peut contenir des lettres, des espaces, de la ponctuation… et des chiffres. **Des chiffres entre guillemets sont du texte, pas un nombre.**'),
          code(py`
            name = "Aminata"
            city = 'Nouadhibou'
            phone = "22 45 67 89"
            empty = ""
            print(name, city, phone)
            print(type(name))
            print(type("42"))`),
          note('ele', '`42` est un nombre. `"42"` est un texte qui ressemble à un nombre. Quand on lit des données dans des fichiers, tout arrive d’abord sous forme de texte : cette différence comptera beaucoup.')
        ]},
        {title: 'bool : vrai ou faux', blocks: [
          text('**`bool`** (booléen) n’a que deux valeurs possibles : `True` (vrai) et `False` (faux), avec une majuscule et sans guillemets.',
            'Les booléens sont les réponses aux **questions oui / non** : l’élève est-il admis ? La note dépasse-t-elle 10 ? Python les crée quand il **compare** des choses.'),
          code(py`
            admitted = True
            print(admitted, type(admitted))
            print(14 > 10)     # 14 est-il plus grand que 10 ?
            print(7 > 10)`),
          text('Nous utiliserons beaucoup les booléens en séance 4, pour prendre des décisions.'),
          text('| Type | Nom | Exemples | Sert à |', '|---|---|---|---|',
            '| `int` | nombre entier | `32`, `-4`, `2026` | compter |', '| `float` | nombre décimal | `12.5`, `3.0` | mesurer |',
            '| `str` | texte | `"Rosso"`, `"42"` | noms, mots |', '| `bool` | vrai / faux | `True`, `False` | réponses oui / non |')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`print(type("42"))`,
            options: [
              {t: "<class 'int'>", why: 'Regardez les guillemets.'},
              {t: "<class 'str'>", ok: true, why: 'Entre guillemets, c’est du **texte**, même avec des chiffres dedans.'},
              {t: "<class 'float'>", why: 'Il n’y a pas de point décimal, et il y a des guillemets.'}
            ]}),
          predict({code: py`print(type(3.0))`,
            options: [
              {t: "<class 'int'>", why: '3.0 a un point décimal.'},
              {t: "<class 'float'>", ok: true, why: 'Tout nombre écrit avec un `.` est un float.'}
            ]}),
          quiz({q: 'Quel type utiliser pour ranger **le nombre de candidats** au bac ?', options: [
            {t: '`int`', ok: true, why: 'On **compte** des candidats : un nombre entier.'},
            {t: '`float`', why: 'Il n’y a pas de demi-candidat.'},
            {t: '`bool`', why: 'Un bool vaut seulement True ou False.'}
          ]}),
          quiz({q: 'Quelle valeur est un `bool` ?', options: [
            {t: '`"True"`', why: 'Avec des guillemets, c’est du texte.'}, {t: '`True`', ok: true, why: 'Sans guillemets, avec un T majuscule : un booléen.'}, {t: '`true`', why: 'Python exige un T majuscule ; `true` donne une NameError.'}
          ]})
        ]}
      ]},

      {title: 'Calculer', steps: [
        {title: 'Les opérateurs', blocks: [
          text('Python est une excellente calculatrice. Les symboles de calcul s’appellent des **opérateurs** :',
            '| Opérateur | Sens | Exemple | Résultat |', '|---|---|---|---|',
            '| `+` | addition | `4 + 3` | `7` |', '| `-` | soustraction | `4 - 3` | `1` |', '| `*` | multiplication | `4 * 3` | `12` |',
            '| `/` | division | `7 / 2` | `3.5` |', '| `//` | division entière | `7 // 2` | `3` |', '| `%` | reste (modulo) | `7 % 2` | `1` |', '| `**` | puissance | `2 ** 3` | `8` |'),
          code(py`
            print(4 + 3, 4 - 3, 4 * 3)
            print(7 / 2)
            print(2 ** 10)`),
          text('On peut aussi calculer avec des variables, et ranger le résultat dans une nouvelle variable.'),
          code(py`
            price = 120          # un paquet de thé vert, en MRU
            quantity = 4
            total = price * quantity
            print("Total :", total, "MRU")`)
        ]},
        {title: 'Division, division entière, reste', blocks: [
          text('Il y a trois façons de diviser, et chacune répond à une question différente :',
            '- `/` donne le résultat **exact**, toujours sous forme de `float` : `10 / 2` vaut `5.0`.',
            '- `//` répond à « **combien de fois** ça rentre ? » : `17 // 5` vaut `3` (5 rentre 3 fois dans 17).',
            '- `%` répond à « **combien il reste** ? » : `17 % 5` vaut `2` (17 = 5 × 3 + 2).'),
          code(py`
            print(17 / 5)
            print(17 // 5)
            print(17 % 5)
            print(10 / 2)`),
          code(py`
            minutes = 135
            hours = minutes // 60
            rest = minutes % 60
            print(minutes, "minutes =", hours, "h", rest, "min")`, {title: 'Un vrai usage : convertir des minutes'}),
          note('ele', '`n % 2 == 0` est le test classique des nombres **pairs** : le reste de la division par 2 vaut 0.')
        ]},
        {title: 'L’ordre des opérations', blocks: [
          text('Python suit les règles des maths : d’abord `**`, puis `*` `/` `//` `%`, puis `+` `-`. Utilisez des **parenthèses** pour choisir l’ordre vous-même.'),
          code(py`
            print(2 + 3 * 4)      # la multiplication d'abord
            print((2 + 3) * 4)    # les parenthèses d'abord
            g1, g2 = 12, 16
            print(g1 + g2 / 2)    # moyenne fausse !
            print((g1 + g2) / 2)  # bonne moyenne`),
          note('bug', 'Pour une moyenne, mettez **toujours** des parenthèses : `(a + b) / 2`. Sans elles, seul `b` est divisé.')
        ]},
        {title: 'Données réelles : le bac 2025', blocks: [
          text('Utilisons ce que nous avons appris sur des **chiffres réels** : le bac mauritanien 2025 a compté 53 148 candidats et 10 002 admis. Quel est le taux d’admission ?'),
          code(py`
            candidates = 53148
            admitted = 10002
            rate = admitted / candidates * 100
            print("Taux d'admission :", rate)
            print("Arrondi :", round(rate, 1), "%")`, {note: '`round(x, 1)` arrondit à 1 décimale.'}),
          text('Trois lignes de Python et nous avons une vraie statistique. L’analyse de données est faite de ça.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            print(7 // 2)
            print(7 % 2)`,
            options: [
              {t: '3.5\n1', why: '`//` ne donne pas de décimales.'},
              {t: '3\n1', ok: true, why: '7 = 2 × **3** + **1**.'},
              {t: '3\n0', why: 'Que reste-t-il après 2 × 3 = 6, pour arriver à 7 ?'}
            ]}),
          predict({code: py`print(10 / 2)`,
            options: [{t: '5', why: 'Regardez le type du résultat de `/`.'}, {t: '5.0', ok: true, why: '`/` donne toujours un float.'}]}),
          predict({code: py`print(2 + 3 * 4)`,
            options: [{t: '20', why: 'La multiplication passe d’abord.'}, {t: '14', ok: true, why: '`3 * 4` d’abord, puis `+ 2`.'}]}),
          quiz({q: 'Comment calculer la moyenne de `a` et `b` ?', options: [
            {t: '`a + b / 2`', why: 'Seul `b` est divisé.'}, {t: '`(a + b) / 2`', ok: true, why: 'Les parenthèses d’abord : la somme, puis la division.'}, {t: '`a + b // 2`', why: 'Mauvais ordre, et `//` coupe les décimales.'}]})
        ]}
      ]},

      {title: 'Pratique', steps: [
        {title: 'À vous de jouer', blocks: [
          exercise({title: 'Présentez-vous', level: 1,
            task: ['Affichez **3 lignes** : votre prénom, votre âge, votre ville.', 'Exemple :', '- `Aminata`', '- `19`', '- `Nouakchott`'],
            starter: '# Écrivez 3 lignes print()\n',
            check: py`
              lines = [l for l in OUTPUT.split("\n") if l.strip()]
              check(len(lines) == 3, "Exactement 3 lignes sont affichées (vous en avez affiché " + str(len(lines)) + ")")
              check(any(any(c.isdigit() for c in l) for l in lines), "Une des lignes contient votre âge (un nombre)")`,
            hint: 'Un `print(...)` par ligne. Le texte va entre guillemets ; un nombre n’en a pas besoin.',
            solution: py`
              print("Aminata")
              print(19)
              print("Nouakchott")`}),
          exercise({title: 'La facture', level: 1,
            task: ['Un sac de riz coûte **1150** MRU. Vous en achetez **3**.', '1. Créez une variable `price` et une variable `quantity`.', '2. Créez `total` = prix × quantité.', '3. Affichez le total.'],
            starter: 'price = \nquantity = \n',
            check: py`
              check(price == 1150, "price vaut 1150")
              check(quantity == 3, "quantity vaut 3")
              check(total == price * quantity, "total vaut price × quantity")
              check(str(total) in OUTPUT, "Le total est affiché")`,
            hint: 'La multiplication s’écrit `*`. Puis `print(total)`.',
            solution: py`
              price = 1150
              quantity = 3
              total = price * quantity
              print(total)`}),
          exercise({title: 'Il fait chaud à Nouakchott', level: 2,
            task: ['Aujourd’hui il fait **35 °C**. Convertissez en Fahrenheit avec **F = C × 9 / 5 + 32**.', 'Rangez le résultat dans une variable `fahrenheit` et affichez une phrase comme `35 °C = 95.0 °F`.'],
            starter: 'celsius = 35\n',
            check: py`
              check(abs(fahrenheit - 95) < 1e-9, "fahrenheit vaut 95")
              check("95" in OUTPUT, "Le résultat est affiché")`,
            hint: 'Écrivez la formule telle quelle : `celsius * 9 / 5 + 32`. Puis `print(celsius, "°C =", fahrenheit, "°F")`.',
            solution: py`
              celsius = 35
              fahrenheit = celsius * 9 / 5 + 32
              print(celsius, "°C =", fahrenheit, "°F")`}),
          exercise({title: 'Minutes et heures', level: 2,
            task: ['Un film dure **157** minutes. Utilisez `//` et `%` pour créer `hours` et `minutes_left`, puis affichez `2 h 37 min`.'],
            starter: 'duration = 157\n',
            check: py`
              check(hours == 2, "hours vaut 2")
              check(minutes_left == 37, "minutes_left vaut 37")
              check("2 h 37 min" in OUTPUT, "Affiche : 2 h 37 min")`,
            hint: '`hours = duration // 60` et `minutes_left = duration % 60`. Puis `print(hours, "h", minutes_left, "min")`.',
            solution: py`
              duration = 157
              hours = duration // 60
              minutes_left = duration % 60
              print(hours, "h", minutes_left, "min")`}),
          exercise({title: 'Les secondes d’une journée', level: 3,
            task: ['Sans calculatrice : combien de **secondes** y a-t-il dans une journée ? Et dans une semaine ?', 'Créez `day_seconds` et `week_seconds`, puis affichez les deux.'],
            starter: '',
            check: py`
              check(day_seconds == 86400, "day_seconds est correct")
              check(week_seconds == 604800, "week_seconds est correct")`,
            hint: 'Un jour = 24 heures, une heure = 60 minutes, une minute = 60 secondes. Une semaine = 7 jours : réutilisez `day_seconds` !',
            solution: py`
              day_seconds = 24 * 60 * 60
              week_seconds = 7 * day_seconds
              print(day_seconds, week_seconds)`})
        ]}
      ]},

      {title: 'Bilan', steps: [
        {title: 'Ce qu’il faut retenir', blocks: [
          note('ele', '- `print()` affiche ; les guillemets signifient **texte** ; `#` commence un commentaire.', '- `nom = valeur` range une valeur. Noms : minuscules, `_`, pas d’espace, pas de chiffre au début, majuscules comptées.',
            '- 4 types : `int` (compter), `float` (mesurer), `str` (texte), `bool` (True / False). `type()` dit lequel.',
            '- `/` donne un float, `//` combien de fois ça rentre, `%` ce qui reste. Des parenthèses pour les moyennes.')
        ]},
        {title: 'Devoir', blocks: [
          exercise({homework: true, title: 'Le rectangle', level: 1,
            task: ['Une salle de classe mesure **8.5 m** de long et **6 m** de large.', 'Calculez son aire `area` (longueur × largeur) et son périmètre `perimeter` (2 × (longueur + largeur)), puis affichez les deux.'],
            starter: 'length = 8.5\nwidth = 6\n',
            check: py`
              check(area == 51, "area vaut 51")
              check(perimeter == 29, "perimeter vaut 29")`,
            hint: 'N’oubliez pas les parenthèses dans la formule du périmètre.',
            solution: py`
              length = 8.5
              width = 6
              area = length * width
              perimeter = 2 * (length + width)
              print("Aire :", area)
              print("Périmètre :", perimeter)`})
        ]}
      ]}
    ]
  });
})();
