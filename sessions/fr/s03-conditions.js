/* Séance 4 · Conditions — Français */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's03',
    intro: 'Les programmes deviennent intéressants quand ils **décident**. Admis ou ajourné ? Grande ville ou petite ? Aujourd’hui, Python apprend à choisir.',
    goals: ['comparer des valeurs avec `== != < > <= >=`', 'écrire `if / elif / else` avec la bonne indentation', 'combiner des conditions avec `and`, `or`, `not`'],
    parts: [
      {title: 'Vrai ou faux', steps: [
        {title: 'Les opérateurs de comparaison', blocks: [
          text('Une **comparaison** est une question oui / non sur deux valeurs. Python répond par un booléen : `True` ou `False` (le type `bool` de la séance 2).',
            '| Opérateur | Question | Exemple | Réponse |', '|---|---|---|---|',
            '| `==` | égal ? | `12 == 12` | `True` |', '| `!=` | différent ? | `12 != 10` | `True` |',
            '| `<` | plus petit ? | `8 < 10` | `True` |', '| `>` | plus grand ? | `8 > 10` | `False` |',
            '| `<=` | plus petit ou égal ? | `10 <= 10` | `True` |', '| `>=` | plus grand ou égal ? | `9.5 >= 10` | `False` |'),
          code(py`
            grade = 12
            print(grade >= 10)
            print(grade == 20)
            print(grade != 12)
            print(grade < 15)`),
          note('bug', '`=` **range** une valeur, `==` **compare** deux valeurs. C’est la confusion la plus fréquente chez les débutants.')
        ]},
        {title: 'Comparer du texte', blocks: [
          text('`==` marche aussi avec les chaînes. Deux chaînes sont égales seulement si **chaque caractère** est identique : majuscules, espaces et accents compris.'),
          code(py`
            print("Atar" == "Atar")
            print("Atar" == "atar")         # A majuscule contre a minuscule
            print("Atar" == "Atar ")        # une espace à la fin
            print("atar ".strip() == "atar")`),
          text('C’est pour cela qu’on **nettoie** le texte (`.strip()`, `.lower()`) avant de le comparer. Vous le reverrez sans cesse avec les vraies données.')
        ]},
        {title: 'Un booléen est une valeur', blocks: [
          text('Le résultat d’une comparaison peut être **rangé** dans une variable, comme n’importe quelle valeur. Le code devient plus lisible.'),
          code(py`
            grade = 14.5
            passed = grade >= 10
            excellent = grade >= 16
            print("admis :", passed)
            print("excellent :", excellent)
            print(type(passed))`)
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            city = "Nouakchott "
            print(city == "Nouakchott")`,
            options: [
              {t: 'True', why: 'Regardez très attentivement la fin de la première chaîne.'},
              {t: 'False', ok: true, why: 'Il y a une **espace** à la fin de `city` : les chaînes ne sont pas identiques.'}
            ]}),
          predict({code: py`print(10 >= 10, 10 > 10)`,
            options: [{t: 'True True', why: '`>` est strict.'}, {t: 'True False', ok: true, why: '10 est égal à 10, donc `>=` est vrai, mais il n’est pas strictement plus grand.'}, {t: 'False False', why: '`>=` inclut l’égalité.'}]}),
          quiz({q: 'Quelle ligne **compare** `x` à 5 ?', options: [
            {t: '`x = 5`', why: 'Ceci **range** 5 dans `x`.'}, {t: '`x == 5`', ok: true, why: 'Deux signes `=` : une comparaison, qui donne True ou False.'}, {t: '`x := 5`', why: 'C’est une autre sorte d’affectation, pas une comparaison.'}]})
        ]}
      ]},

      {title: 'if, elif, else', steps: [
        {title: 'if : le faire seulement si…', blocks: [
          text('`if` exécute des lignes **seulement si** une condition est vraie. Sa forme est toujours la même :',
            '- le mot `if`, la condition, et **deux-points** `:`', '- puis les lignes qui en dépendent, **décalées** de 4 espaces : c’est le **bloc**.',
            'Quand la condition est fausse, Python **saute** tout le bloc et continue après.'),
          code(py`
            grade = 14
            if grade >= 10:
                print("Admis")
                print("Félicitations !")
            print("Fin du programme")`, {note: 'Mettez `grade` à 7 et relancez : les deux lignes décalées disparaissent, la dernière reste.'}),
          note('ele', 'L’**indentation** (les espaces en début de ligne) n’est pas de la décoration en Python : elle dit quelles lignes appartiennent au `if`.')
        ]},
        {title: 'else : sinon…', blocks: [
          text('`else` donne un second bloc qui s’exécute quand la condition est **fausse**. Un seul des deux blocs s’exécute, jamais les deux.'),
          code(py`
            grade = 8
            if grade >= 10:
                print("Admis")
            else:
                print("Ajourné : rendez-vous à la prochaine session")`),
          note('pip', '`else` n’a **pas de condition** et se termine par deux-points : il attrape tout ce que le `if` n’a pas pris.')
        ]},
        {title: 'elif : plus de deux cas', blocks: [
          text('Avec plus de deux cas, ajoutez `elif` (sinon si). Python teste les conditions **de haut en bas** et exécute **seulement le premier bloc dont la condition est vraie**. Ensuite il saute à la fin.'),
          code(py`
            grade = 15
            if grade >= 16:
                print("Très bien")
            elif grade >= 14:
                print("Bien")
            elif grade >= 12:
                print("Assez bien")
            elif grade >= 10:
                print("Passable")
            else:
                print("Ajourné")`, {note: 'Essayez avec 16, 11 et 3.'}),
          text('Ici, 15 n’est pas ≥ 16, mais il est ≥ 14 : Python affiche « Bien » et **s’arrête**. Il ne teste jamais `>= 12`, même si c’est vrai aussi.'),
          note('bug', 'Comme Python s’arrête à la première condition vraie, **l’ordre compte** : mettez la condition la plus stricte en premier. Si vous commencez par `>= 10`, tout le monde au-dessus de 10 a « Passable ».')
        ]},
        {title: 'Erreurs d’indentation', blocks: [
          text('Après deux-points `:` Python **attend** un bloc décalé. S’il manque, vous obtenez une `IndentationError`.'),
          code(py`
            age = 20
            if age >= 18:
            print("Majeur")`, {expectError: true, title: 'Exécutez et lisez l’erreur'}),
          note('pip', 'Dans ce cours, la touche Tab insère 4 espaces, et Entrée après un `:` décale la ligne suivante pour vous.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({q: 'Qu’affiche ce code avec `grade = 7` ?', code: py`
            grade = 7
            if grade >= 10:
                print("Admis")
                print("Félicitations !")
            print("Fin du programme")`,
            options: [
              {t: 'Fin du programme', ok: true, why: 'La condition est fausse : tout le bloc décalé est sauté. La dernière ligne est hors du bloc.'},
              {t: 'Félicitations !\nFin du programme', why: '`Félicitations !` est dans le bloc.'},
              {t: '(rien)', why: 'La dernière ligne n’est pas décalée : elle s’exécute toujours.'}
            ]}),
          predict({code: py`
            grade = 17
            if grade >= 10:
                print("Passable")
            elif grade >= 16:
                print("Très bien")`,
            options: [
              {t: 'Passable', ok: true, why: '17 >= 10 est vrai, Python s’arrête là. La condition la plus stricte d’abord !'},
              {t: 'Très bien', why: 'Python n’y arrive jamais.'},
              {t: 'Passable\nTrès bien', why: 'Avec `elif`, **un seul** bloc au plus s’exécute.'}
            ]}),
          predict({code: py`
            x = 5
            if x > 3:
                print("A")
            if x > 4:
                print("B")
            else:
                print("C")`,
            options: [{t: 'A', why: 'Il y a **deux** `if` séparés.'}, {t: 'A\nB', ok: true, why: 'Deux `if` indépendants : les deux sont testés. Le `else` n’appartient qu’au second.'}, {t: 'A\nC', why: '5 > 4 est vrai.'}]}),
          quiz({q: 'Que manque-t-il à `if grade >= 10` (seul sur sa ligne) ?', options: [
            {t: 'Des parenthèses', why: 'Les parenthèses ne sont pas nécessaires autour de la condition.'}, {t: 'Deux-points `:` à la fin', ok: true, why: 'Chaque ligne `if`, `elif`, `else` se termine par `:`.'}, {t: 'Le mot `then`', why: 'Python n’a pas de `then`.'}]})
        ]}
      ]},

      {title: 'Combiner des conditions', steps: [
        {title: 'and, or, not', blocks: [
          text('Parfois une seule condition ne suffit pas. Trois mots permettent de les combiner :',
            '| Opérateur | Vrai quand… | Exemple |', '|---|---|---|',
            '| `a and b` (et) | **les deux** sont vrais | note ≥ 10 **et** présent |', '| `a or b` (ou) | **au moins un** est vrai | de Rosso **ou** de Kaédi |', '| `not a` (non) | `a` est faux | **pas** absent |'),
          code(py`
            age = 17
            has_id = True
            print(age >= 18 and has_id)    # False : l'un des deux est faux
            print(age >= 18 or has_id)     # True : l'un des deux est vrai
            print(not has_id)              # False`),
          text('| a | b | a and b | a or b |', '|---|---|---|---|', '| True | True | True | True |', '| True | False | False | True |', '| False | True | False | True |', '| False | False | False | False |')
        ]},
        {title: 'Intervalles et parenthèses', blocks: [
          text('Pour tester si une valeur est **entre** deux bornes, Python accepte la notation des maths `10 <= grade < 12`.'),
          code(py`
            grade = 13
            if grade >= 10 and grade < 12:
                print("Passable")
            if 12 <= grade < 14:          # même idée, plus court
                print("Assez bien")`),
          text('Quand vous **mélangez** `and` et `or`, Python fait `and` d’abord (comme × avant +). Mettez des **parenthèses** pour dire ce que vous voulez :'),
          code(py`
            avg = 12
            city = "Nouakchott"
            age = 17
            # Règle : moyenne ≥ 14, ET (hors de Nouakchott OU moins de 18 ans)
            print(avg >= 14 and city != "Nouakchott" or age < 18)     # faux : True !
            print(avg >= 14 and (city != "Nouakchott" or age < 18))   # juste : False`),
          note('bug', 'Mélanger `and` et `or` sans parenthèses est un bug classique. Mettez-en toujours.')
        ]},
        {title: 'Deux tests pratiques : nombres pairs et in', blocks: [
          text('Vous vous souvenez de `%`, le reste ? Un nombre est **pair** quand le reste de sa division par 2 vaut 0.'),
          code(py`
            n = 2026
            if n % 2 == 0:
                print(n, "est pair")
            else:
                print(n, "est impair")`),
          text('`in` teste si un morceau de texte est **dans** un autre. Il donne aussi un booléen.'),
          code(py`
            answer = "oui, bien sûr"
            print("oui" in answer)
            print("non" in answer)`)
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            a = True
            b = False
            print(a and b, a or b, not b)`,
            options: [{t: 'False True True', ok: true, why: '`and` exige les deux, `or` un seul, `not False` vaut True.'}, {t: 'True True False', why: '`and` exige que les deux soient vrais.'}, {t: 'False False True', why: '`or` n’en exige qu’un.'}]}),
          quiz({q: 'Règle de bourse : « moyenne **au moins 14**, et **soit** hors de Nouakchott, **soit** moins de 18 ans ». Quelle condition est juste ?', options: [
            {t: '`avg >= 14 and city != "Nouakchott" or age < 18`', why: 'Sans parenthèses, tous les moins de 18 ans l’obtiennent, même avec une mauvaise moyenne.'},
            {t: '`avg >= 14 and (city != "Nouakchott" or age < 18)`', ok: true, why: 'Les parenthèses regroupent la partie « soit… soit », comme dans la phrase.'},
            {t: '`avg >= 14 or city != "Nouakchott" and age < 18`', why: 'Quiconque a 14 l’obtient, quoi qu’il arrive.'}
          ]}),
          predict({code: py`print(15 % 2 == 0)`,
            options: [{t: 'True', why: '15 = 2 × 7 + 1.'}, {t: 'False', ok: true, why: 'Le reste vaut 1 : 15 est impair.'}]}),
          predict({code: py`print("thé" in "thé vert")`,
            options: [{t: 'True', ok: true, why: '« thé » apparaît dans « thé vert ».'}, {t: 'False', why: '`in` cherche le morceau n’importe où dans le texte.'}]})
        ]}
      ]},

      {title: 'Pratique', steps: [
        {title: 'À vous de jouer', blocks: [
          exercise({title: 'Positif, négatif ou nul', level: 1,
            task: ['Pour le nombre `n`, affichez **un seul** mot parmi : `positif`, `négatif`, `nul`.', 'Le correcteur essaie votre code avec `n = -4`.'],
            starter: 'n = -4\n',
            check: py`check(OUTPUT.strip() == "négatif", "Avec n = -4, affiche seulement : négatif")`,
            hint: 'Trois cas : `if n > 0:` … `elif n < 0:` … `else:`',
            solution: py`
              n = -4
              if n > 0:
                  print("positif")
              elif n < 0:
                  print("négatif")
              else:
                  print("nul")`}),
          exercise({title: 'Admis ou ajourné', level: 1,
            task: ['Demandez une note sur 20 avec `input()` (convertissez-la en `float` !). Affichez `Admis` si elle vaut au moins 10, `Ajourné` sinon.', 'Le correcteur répond **9.5**.'],
            inputs: ['9.5'], starter: '',
            check: py`check("Ajourné" in OUTPUT and "Admis" not in OUTPUT, "Avec 9.5, affiche Ajourné (et pas Admis)")`,
            hint: '`grade = float(input("Note ? "))`',
            solution: py`
              grade = float(input("Note ? "))
              if grade >= 10:
                  print("Admis")
              else:
                  print("Ajourné")`}),
          exercise({title: 'Les mentions du bac', level: 2,
            task: ['Rangez dans une variable `level` le bon texte pour `grade` :', '- 16 et plus → `"Très bien"`', '- de 14 à 16 → `"Bien"`', '- de 12 à 14 → `"Assez bien"`', '- de 10 à 12 → `"Passable"`', '- moins de 10 → `"Ajourné"`', 'Puis affichez `level`.'],
            starter: 'grade = 13.5\n',
            check: py`check(level == "Assez bien", "Avec grade = 13.5, level vaut 'Assez bien'")`,
            hint: 'Commencez par la plus haute : `if grade >= 16: level = "Très bien"`, puis `elif grade >= 14:` …',
            solution: py`
              grade = 13.5
              if grade >= 16:
                  level = "Très bien"
              elif grade >= 14:
                  level = "Bien"
              elif grade >= 12:
                  level = "Assez bien"
              elif grade >= 10:
                  level = "Passable"
              else:
                  level = "Ajourné"
              print(level)`}),
          exercise({title: 'Le prix du billet', level: 2,
            task: ['Un billet de musée coûte **200** MRU. Les enfants **de moins de 12 ans** et les personnes **de 65 ans ou plus** paient **100**. Créez `price` pour la variable `age` et affichez-le.', 'Le correcteur utilise `age = 70`.'],
            starter: 'age = 70\n',
            check: py`check(price == 100, "Avec age = 70, price vaut 100")`,
            hint: 'Une seule condition avec `or` : `if age < 12 or age >= 65:`',
            solution: py`
              age = 70
              if age < 12 or age >= 65:
                  price = 100
              else:
                  price = 200
              print(price)`}),
          exercise({title: 'Une bonne année de bac ?', level: 3,
            task: ['En 2024 : **47 217** candidats, **10 422** admis.', 'Calculez le taux d’admission `rate` en %. Puis affichez `Bonne année` si le taux dépasse **15 %**, `Année moyenne` s’il est entre 10 et 15 %, `Année difficile` sinon.'],
            starter: 'candidates = 47217\nadmitted = 10422\n',
            check: py`
              check(abs(rate - 22.07) < 0.01, "rate vaut environ 22.07")
              check("Bonne année" in OUTPUT, "Affiche : Bonne année")`,
            hint: 'rate = admitted / candidates * 100',
            solution: py`
              candidates = 47217
              admitted = 10422
              rate = admitted / candidates * 100
              if rate > 15:
                  print("Bonne année")
              elif rate >= 10:
                  print("Année moyenne")
              else:
                  print("Année difficile")`})
        ]}
      ]},

      {title: 'Bilan', steps: [
        {title: 'Ce qu’il faut retenir', blocks: [
          note('ele', '- Les comparaisons `== != < > <= >=` donnent `True` ou `False`. `==` compare, `=` range.', '- `if condition:` puis un bloc **décalé**. `elif` pour les autres cas, `else` pour le reste.',
            '- Python s’arrête à la **première** condition vraie : la plus stricte d’abord.', '- `and` (les deux), `or` (au moins un), `not`. Vous les mélangez ? Des **parenthèses**.')
        ]},
        {title: 'Devoir', blocks: [
          exercise({homework: true, title: 'Année bissextile', level: 3,
            task: ['Une année est **bissextile** si elle est divisible par 4, **sauf** les années divisibles par 100, **à moins qu’**elles soient divisibles par 400.', 'Créez `is_leap` (`True` ou `False`) pour la variable `year`, et affichez-le. Exemples : 2024 → True, 1900 → False, 2000 → True.'],
            starter: 'year = 1900\n',
            check: py`check(is_leap is False, "Avec 1900, is_leap vaut False")`,
            hint: '`is_leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0`',
            solution: py`
              year = 1900
              is_leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0
              print(is_leap)`})
        ]}
      ]}
    ]
  });
})();
