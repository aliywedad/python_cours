/* Séance 17 · Présentations et quiz final — Français */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's16',
    intro: 'Dernière séance ! D’abord vous **présentez** votre analyse. Puis un **quiz de 20 questions** sur tout le cours. La page compte les questions réussies du premier coup.',
    goals: ['présenter une analyse en 5 minutes', 'réviser tout le cours en 20 questions'],
    parts: [
      {title: 'Présenter votre analyse', steps: [
        {title: '5 minutes, 4 parties', blocks: [
          text('Une bonne présentation raconte une courte histoire : une question, les données, ce que vous avez trouvé, ce que cela signifie.',
            '| Partie | Durée | Que dire |', '|---|---|---|',
            '| Question | 30 s | Que vouliez-vous savoir, et pourquoi est-ce intéressant ? |',
            '| Données et nettoyage | 1 min | Quel fichier, combien de lignes, ce que vous avez corrigé |',
            '| Résultats | 3 min | Un graphique par question. Dites d’abord le **message**, puis montrez le graphique comme preuve |',
            '| Conclusion | 30 s | Les réponses en une phrase chacune, et les limites |'),
          note('ele', 'Commencez chaque graphique par son message : « L’alimentation fait les trois quarts du chiffre d’affaires », **puis** montrez les barres. Le public ne doit jamais se demander quoi regarder.'),
          note('bug', 'Ne montrez pas votre code sur les diapositives. Montrez les **résultats**. Gardez le code prêt si quelqu’un pose la question.'),
          teacher('Pour une classe de 20 : 5 min d’exposé + 1 min de questions chacun ≈ 2 h. Répartissez sur la première partie de la séance, ou demandez des exposés de 3 minutes. Note finale proposée : devoirs 20 %, mini-projet 20 %, projet final 40 %, quiz final 20 %.')
        ]}
      ]},

      {title: 'Quiz final · Les bases de Python', steps: [
        {title: 'Questions 1–5', review: true, blocks: [
          predict({q: '**1.** Qu’affiche ce code ?', code: py`
            x = "5"
            y = 3
            print(x * y)`,
            options: [{t: '15', why: '`x` est du texte.'}, {t: '555', ok: true, why: 'Texte × nombre répète le texte.'}, {t: 'TypeError', why: '`str * int` est permis (répétition). `str + int` ne l’est pas.'}]}),
          predict({q: '**2.** Qu’affiche ce code ?', code: py`print(17 // 5, 17 % 5)`,
            options: [{t: '3 2', ok: true, why: '17 = 5 × 3 + 2.'}, {t: '3.4 2', why: '`//` est la division entière.'}, {t: '2 3', why: 'Le quotient d’abord, puis le reste.'}]}),
          predict({q: '**3.** Qu’affiche ce code ?', code: py`
            grade = 12
            if grade >= 16:
                print("Très bien")
            elif grade >= 10:
                print("Passable")
            else:
                print("Ajourné")`,
            options: [{t: 'Très bien', why: '12 < 16.'}, {t: 'Passable', ok: true, why: 'La première condition vraie est `grade >= 10`.'}, {t: 'Passable\nAjourné', why: 'Un seul bloc d’un if / elif / else s’exécute.'}]}),
          predict({q: '**4.** Qu’affiche ce code ?', code: py`
            x = [4, 8, 15, 16, 23, 42]
            print(x[1:3], x[-1])`,
            options: [{t: '[4, 8, 15] 42', why: 'L’indice 1 est 8.'}, {t: '[8, 15] 42', ok: true, why: 'Positions 1 et 2 (3 exclue), et la dernière valeur.'}, {t: '[8, 15, 16] 23', why: 'La fin d’une tranche est exclue ; -1 est la dernière.'}]}),
          predict({q: '**5.** Qu’affiche ce code ?', code: py`
            total = 0
            for n in [2, 5, 1]:
                total += n
            print(total)`,
            options: [{t: '8', ok: true, why: 'Un accumulateur : 0 + 2 + 5 + 1.'}, {t: '1', why: '`+=` ajoute, il ne remplace pas.'}, {t: '[2, 5, 1]', why: '`total` est un nombre.'}]})
        ]}
      ]},

      {title: 'Quiz final · Collections, fonctions, fichiers', steps: [
        {title: 'Questions 6–10', review: true, blocks: [
          predict({q: '**6.** Qu’affiche ce code ?', code: py`
            d = {"tea": 120, "rice": 1150}
            d["tea"] = 130
            print(d["tea"], len(d))`,
            options: [{t: '130 2', ok: true, why: 'Remplacer une clé n’en ajoute pas.'}, {t: '120 2', why: 'La deuxième ligne remplace la valeur.'}, {t: '130 3', why: 'Les clés sont uniques.'}]}),
          quiz({q: '**7.** Quelle ligne compte combien de fois chaque mot apparaît, dans un dict `counts` ?', options: [
            {t: '`counts[w] = counts.get(w, 0) + 1`', ok: true, why: 'Le compte actuel (ou 0), plus un.'},
            {t: '`counts[w] = 1`', why: 'Cela remet toujours à 1.'},
            {t: '`counts.append(w)`', why: 'Les dicts n’ont pas de `append`.'}]}),
          predict({q: '**8.** Qu’affiche ce code ?', code: py`
            def f(x):
                print(x * 2)

            r = f(4)
            print(r)`,
            options: [{t: '8\n8', why: '`f` n’a pas de `return`.'}, {t: '8\nNone', ok: true, why: '`f` affiche 8 mais renvoie `None`.'}, {t: 'None', why: '`f(4)` affiche quand même 8.'}]}),
          quiz({q: '**9.** La médiane de `[3, 100, 5, 4, 6]` vaut…', options: [
            {t: '23.6', why: 'C’est la moyenne, tirée vers le haut par 100.'}, {t: '5', ok: true, why: 'Trié : 3, 4, **5**, 6, 100.'}, {t: '4', why: 'Triez d’abord !'}]}),
          quiz({q: '**10.** Vous lisez un CSV avec `csv.DictReader`. Quel est le type de `row["age"]` ?', options: [
            {t: '`int`', why: 'Python ne devine pas les types en lisant un fichier texte.'}, {t: '`str`', ok: true, why: 'Tout ce qu’on lit dans un fichier est du texte. Convertissez avec `int()`.'}, {t: '`float`', why: 'Seulement si vous le convertissez.'}]})
        ]}
      ]},

      {title: 'Quiz final · NumPy et pandas', steps: [
        {title: 'Questions 11–15', review: true, blocks: [
          predict({q: '**11.** Qu’affiche ce code ?', code: py`
            import numpy as np
            a = np.array([4, 12, 15, 8])
            print((a >= 10).sum())`,
            options: [{t: '2', ok: true, why: 'True compte pour 1 : deux valeurs sont ≥ 10.'}, {t: '27', why: 'On additionne le masque, pas les valeurs.'}, {t: '39', why: 'C’est la somme de toutes les valeurs.'}]}),
          quiz({q: '**12.** `df.shape` vaut `(250, 8)`. Le tableau a…', options: [
            {t: '250 lignes, 8 colonnes', ok: true, why: 'Toujours (lignes, colonnes).'}, {t: '8 lignes, 250 colonnes', why: 'Les lignes d’abord.'}, {t: '2000 lignes', why: 'C’est le nombre de cases.'}]}),
          quiz({q: '**13.** Quelle ligne garde les élèves de Rosso **avec** maths ≥ 12 ?', options: [
            {t: '`df[df["city"] == "Rosso" and df["math"] >= 12]`', why: '`and` ne marche pas sur des colonnes : `ValueError`.'},
            {t: '`df[(df["city"] == "Rosso") & (df["math"] >= 12)]`', ok: true, why: '`&` avec des parenthèses autour de chaque condition.'},
            {t: '`df["Rosso"]["math"] >= 12`', why: '« Rosso » est une valeur, pas une colonne.'}]}),
          quiz({q: '**14.** « La moyenne de maths par ville » en pandas, c’est…', options: [
            {t: '`df.groupby("city")["math"].mean()`', ok: true, why: 'Découper par ville, calculer la moyenne de maths, assembler.'},
            {t: '`df["city"].mean()`', why: 'On ne peut pas faire la moyenne de noms de villes.'},
            {t: '`df.sort_values("city").mean()`', why: 'Trier ne crée pas de groupes.'}]}),
          predict({q: '**15.** Qu’affiche ce code ?', code: py`
            import pandas as pd
            df = pd.DataFrame({"x": [3, 1, 2]})
            df.sort_values("x")
            print(list(df["x"]))`,
            options: [{t: '[1, 2, 3]', why: 'Le résultat a-t-il été rangé ?'}, {t: '[3, 1, 2]', ok: true, why: '`sort_values` rend un nouveau tableau ; `df` est inchangé.'}]})
        ]}
      ]},

      {title: 'Quiz final · Nettoyage et graphiques', steps: [
        {title: 'Questions 16–20', review: true, blocks: [
          quiz({q: '**16.** Une colonne de notes est de type `object` au lieu de `float`. La raison la plus probable ?', options: [
            {t: 'Il y a des valeurs manquantes', why: 'NaN seul garde une colonne float.'},
            {t: 'Certaines valeurs sont du texte, comme "12,5" ou "absent"', ok: true, why: 'Une seule valeur non numérique transforme toute la colonne en texte. Corrigez avec `pd.to_numeric(..., errors="coerce")`.'},
            {t: 'Les notes sont trop grandes', why: 'La taille ne change pas le type.'}]}),
          quiz({q: '**17.** Après `sales.merge(products, on="product_id", how="left")`, certains prix valent `NaN`. Pourquoi ?', options: [
            {t: 'Ces produits sont gratuits', why: 'NaN signifie manquant, pas 0.'},
            {t: 'Certains `product_id` de `sales` n’existent pas dans `products`', ok: true, why: 'Une jointure left garde chaque vente ; sans correspondance, les nouvelles colonnes sont vides.'},
            {t: 'merge crée toujours des NaN', why: 'Seulement quand les clés ne correspondent pas.'}]}),
          quiz({q: '**18.** Vous voulez montrer comment le taux du bac a **évolué de 2015 à 2025**. Quel graphique ?', options: [
            {t: 'Courbe', ok: true, why: 'Évolution dans le temps → courbe.'}, {t: 'Camembert', why: 'Un camembert montre les parts d’un tout, pas le temps.'}, {t: 'Histogramme', why: 'Un histogramme montre la répartition d’une variable.'}]}),
          quiz({q: '**19.** Quel est le meilleur **titre** de graphique ?', options: [
            {t: '« Chiffre d’affaires par catégorie »', why: 'C’est le sujet.'}, {t: '« L’alimentation rapporte les trois quarts du chiffre d’affaires »', ok: true, why: 'Le titre énonce le message ; le graphique le prouve.'}, {t: '« Graphique 1 »', why: 'Ne dit rien.'}]}),
          quiz({q: '**20.** Le nuage de points heures de révision / notes montre une corrélation de 0.5. On peut dire…', options: [
            {t: 'Réviser plus **cause** de meilleures notes', why: 'Corrélation n’est pas causalité.'},
            {t: 'Les élèves qui révisent plus **ont tendance** à avoir de meilleures notes', ok: true, why: 'Un lien, décrit honnêtement. D’autres facteurs peuvent expliquer les deux.'},
            {t: 'Il n’y a pas de lien', why: '0.5 est un lien positif net.'}]})
        ]}
      ]},

      {title: 'Et après ?', steps: [
        {title: 'Vous y êtes arrivé', blocks: [
          note('pip', 'En 17 séances, vous êtes passé de `print("Bonjour")` à une analyse complète avec pandas et des graphiques. Regardez la fin de cette page pour votre score.'),
          text('### Continuer', '- Installez **Anaconda** ou utilisez **Google Colab**, et refaites un exercice par jour sur votre ordinateur.',
            '- Trouvez des données ouvertes : statistiques nationales, Banque mondiale, portails de données ouvertes. Posez vos propres questions.',
            '- Prochains sujets : **graphiques interactifs** (Plotly), **statistiques** (scipy, statsmodels), **apprentissage automatique** (scikit-learn).'),
          exercise({title: 'Dernier défi', level: 3,
            task: ['En une cellule, avec `bac.csv` : calculez le nombre de candidats **ajournés** par année, trouvez l’année qui a le **plus d’ajournés**, et rangez-la dans `worst_failures`.'],
            starter: 'import pandas as pd\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("bac.csv")
              d["f"] = d.candidates - d.admitted
              check(worst_failures == d.loc[d.f.idxmax(), "year"], "worst_failures est correct")`,
            hint: 'Une nouvelle colonne `failed = candidates - admitted`, puis `.idxmax()` et `.loc`.',
            solution: py`
              import pandas as pd
              df = pd.read_csv("bac.csv")
              df["failed"] = df["candidates"] - df["admitted"]
              worst_failures = df.loc[df["failed"].idxmax(), "year"]
              print(worst_failures, df["failed"].max())`})
        ]}
      ]}
    ]
  });
})();
