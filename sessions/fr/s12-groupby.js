/* Séance 13 · Regrouper et joindre — Français */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's12',
    intro: '« Quelle est la moyenne **par ville** ? » « Combien a-t-on vendu **par catégorie** ? » Ces questions demandent des **groupes**. Et quand l’information est dans deux fichiers, on les **joint**.',
    goals: ['résumer par groupe avec `groupby`', 'calculer plusieurs statistiques d’un coup avec `agg`', 'construire un tableau croisé avec `pivot_table`', 'combiner deux tableaux avec `merge`, et vérifier les clés'],
    parts: [
      {title: 'groupby', steps: [
        {title: 'Découper, calculer, assembler', blocks: [
          text('`groupby` répond à toutes les questions de la forme « **… par …** » : la note moyenne par ville, le total des ventes par mois, le nombre d’élèves par âge. Il fait trois choses :',
            '1. **découper** le tableau en groupes, un par valeur de la colonne clé (un groupe par ville) ;', '2. **calculer** quelque chose sur chaque groupe (une moyenne, une somme, un compte) ;', '3. **assembler** les résultats dans un nouveau petit tableau : une ligne par groupe.'),
          code(py`
            import pandas as pd
            df = pd.DataFrame({"city": ["Rosso", "Atar", "Rosso", "Atar", "Rosso"],
                               "math": [12, 8, 15, 10, 9]})
            print(df)
            print()
            print(df.groupby("city")["math"].mean())`, {title: 'Un tout petit exemple', note: 'Rosso : (12 + 15 + 9) / 3 = 12. Atar : (8 + 10) / 2 = 9.'}),
          text('Lisez `df.groupby("city")["math"].mean()` ainsi : « regrouper par ville, prendre la colonne math, calculer la moyenne de chaque groupe ».'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.groupby("city")["math"].mean().round(2)`, {title: 'Sur le vrai tableau'}),
          note('pip', 'Vous vous souvenez de l’exercice « moyenne par ville » de la séance 6, avec deux dicts et deux boucles ? C’est la même chose, en une ligne.')
        ]},
        {title: 'Trier et compter les groupes', blocks: [
          text('Le résultat d’un `groupby` est une Series (une valeur par groupe) : on peut la trier comme n’importe quelle Series. `.size()` compte les **lignes** de chaque groupe.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print(df.groupby("city")["math"].mean().sort_values(ascending=False).round(1))
            print()
            print(df.groupby("city").size())`)
        ]},
        {title: 'Plusieurs statistiques : agg', blocks: [
          text('`.agg([...])` calcule plusieurs statistiques d’un coup. Avec des **résultats nommés**, `nouveau_nom=("colonne", "fonction")`, vous choisissez les noms des colonnes du résultat.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.groupby("city")["math"].agg(["count", "mean", "min", "max"]).round(1)`),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.groupby("gender").agg(
                students=("name", "count"),
                math=("math", "mean"),
                french=("french", "mean"),
                hours=("study_hours", "mean"),
            ).round(1)`, {title: 'Résultats nommés'}),
          note('bug', 'Un petit groupe donne une moyenne fragile. Dans `students.csv`, Atar n’a qu’**1** élève : sa « moyenne » est une seule personne. Regardez toujours le `count` à côté d’une moyenne.')
        ]},
        {title: 'Deux clés et tableaux croisés', blocks: [
          text('On peut regrouper par **deux** colonnes : un groupe par **combinaison** (ville et genre). `pd.pivot_table` montre le même résultat sous forme de **grille**, comme un tableau croisé dynamique dans un tableur : une clé en lignes, l’autre en colonnes.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.groupby(["city", "gender"])["math"].mean().round(1)`),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            pd.pivot_table(df, values="math", index="city", columns="gender", aggfunc="mean").round(1)`, {title: 'pivot_table', note: '`NaN` = aucun élève dans cette case. `fill_value=0` mettrait 0 à la place, mais attention : 0 ne veut pas dire « personne ».'})
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            df = pd.DataFrame({"city": ["A", "B", "A", "B", "A"], "x": [1, 2, 3, 4, 5]})
            print(df.groupby("city")["x"].sum()["A"])`,
            options: [{t: '9', ok: true, why: 'Le groupe A a x = 1, 3, 5 : leur somme vaut 9.'}, {t: '15', why: 'C’est la somme de toutes les lignes.'}, {t: '3', why: 'C’est le nombre de lignes de A (`size`).'}]}),
          quiz({q: '« Combien d’élèves par ville ? » Quelle ligne ?', options: [
            {t: '`df.groupby("city").size()`', ok: true, why: 'Un compte de lignes par ville. `df["city"].value_counts()` donne la même chose, triée.'},
            {t: '`df.groupby("city")["math"].mean()`', why: 'C’est la note moyenne par ville.'},
            {t: '`df["city"].sum()`', why: 'Additionner des noms de villes n’a pas de sens.'}
          ]}),
          quiz({q: 'Une ville a une moyenne de 18 / 20 avec un `count` de 1. Que concluez-vous ?', options: [
            {t: 'C’est la meilleure ville', why: 'Avec un seul élève, c’est la note d’une personne, pas une moyenne de ville.'},
            {t: 'Le résultat est fragile : un seul élève', ok: true, why: 'Lisez toujours le compte à côté d’une moyenne.'},
            {t: 'Il y a une erreur', why: 'Pas d’erreur, juste un très petit groupe.'}
          ]})
        ]}
      ]},

      {title: 'Joindre deux tableaux', steps: [
        {title: 'L’information dans deux fichiers', blocks: [
          text('Les vraies données sont souvent réparties en plusieurs tableaux, pour éviter de répéter l’information. Notre boutique a :', '- `sales.csv` : une ligne par **commande** (date, product_id, ville, quantité) ;', '- `products.csv` : une ligne par **produit** (nom, catégorie, prix unitaire).',
            '`sales` sait **quel** produit a été commandé, mais pas son prix ni sa catégorie. La colonne qu’ils partagent, `product_id`, est la **clé** qui les relie.'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            print(sales.head(3))
            print()
            print(products.head(3))`)
        ]},
        {title: 'merge', blocks: [
          text('`sales.merge(products, on="product_id", how="left")` parcourt chaque ligne de `sales`, trouve la ligne de `products` qui a le même `product_id`, et ajoute ses colonnes. Le résultat a autant de lignes que `sales`, avec plus de colonnes.'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            full = sales.merge(products, on="product_id", how="left")
            full["revenue"] = full["quantity"] * full["unit_price"]
            full.head()`)
        ]},
        {title: 'Quand les clés ne correspondent pas', blocks: [
          text('Et si une commande a un `product_id` absent de `products` ? Avec `how="left"`, la commande est gardée, mais les nouvelles colonnes sont **vides** (`NaN`).'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            full = sales.merge(products, on="product_id", how="left")
            print(full["product"].isna().sum(), "commande(s) sans information produit")
            full[full["product"].isna()]`),
          note('bug', 'Le produit `P13` est dans `sales` mais pas dans `products`. Vérifiez **toujours** les valeurs manquantes après un merge : elles révèlent des clés qui ne correspondent pas (fautes de frappe, produits manquants…).')
        ]},
        {title: 'Les types de jointure', blocks: [
          text('Le paramètre `how` décide quelles lignes sont gardées :',
            '| `how=` | garde |', '|---|---|', '| `"left"` | toutes les lignes du tableau de gauche (+ les correspondances) |', '| `"inner"` | seulement les lignes qui ont une correspondance dans les deux |', '| `"right"` | toutes les lignes du tableau de droite |', '| `"outer"` | tout, des deux tableaux |'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            print(len(sales.merge(products, on="product_id", how="left")))
            print(len(sales.merge(products, on="product_id", how="inner")))`),
          note('ele', 'Dans le doute, utilisez `how="left"` depuis le tableau principal (ici les ventes), puis cherchez les `NaN`.')
        ]},
        {title: 'Joindre, puis regrouper', blocks: [
          text('Une fois les tableaux joints, tous les outils marchent ensemble : on peut calculer un chiffre d’affaires, puis regrouper par une colonne venue de l’autre tableau.'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            full = sales.merge(products, on="product_id", how="left")
            full["revenue"] = full["quantity"] * full["unit_price"]
            full.groupby("category")["revenue"].sum().sort_values(ascending=False)`, {title: 'Chiffre d’affaires par catégorie'}),
          note('ele', 'L’enchaînement classique de l’analyse de données : **joindre** → **calculer** une colonne → **regrouper** → **trier**.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            products = pd.read_csv("products.csv")
            print(len(sales), len(sales.merge(products, on="product_id", how="inner")))`,
            options: [{t: '110 110', why: 'Une commande n’a pas de produit correspondant.'}, {t: '110 109', ok: true, why: '`inner` retire la commande avec `P13`.'}, {t: '110 12', why: 'Un merge ne réduit pas à une ligne par produit.'}]}),
          quiz({q: 'Après un merge « left », certains prix valent `NaN`. Pourquoi ?', options: [
            {t: 'Ces produits sont gratuits', why: 'NaN signifie manquant, pas 0.'}, {t: 'Certains `product_id` du tableau de gauche n’existent pas dans celui de droite', ok: true, why: 'Les lignes sont gardées, mais il n’y a rien à ajouter.'}, {t: 'merge crée toujours des NaN', why: 'Seulement quand les clés ne correspondent pas.'}]}),
          quiz({q: '« Quelle catégorie rapporte le plus ? » Dans quel ordre ?', options: [
            {t: 'regrouper → joindre → trier', why: 'On ne peut pas regrouper par catégorie avant de l’avoir : elle est dans l’autre fichier.'},
            {t: 'joindre → colonne chiffre d’affaires → regrouper par catégorie → trier', ok: true, why: 'D’abord ramener la catégorie et le prix, puis calculer, puis résumer.'},
            {t: 'trier → joindre → regrouper', why: 'Trier d’abord n’aide pas.'}]})
        ]}
      ]},

      {title: 'Pratique', steps: [
        {title: 'À vous de jouer', blocks: [
          exercise({title: 'Moyenne par ville', level: 1,
            task: ['Créez `avg_city` : la note moyenne d’**anglais** par ville (une Series), triée de la meilleure à la moins bonne.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              exp = d.groupby("city")["english"].mean().sort_values(ascending=False)
              check(list(avg_city.index) == list(exp.index), "Les villes dans le bon ordre (la meilleure d'abord)")
              check(((avg_city - exp).abs() < 1e-9).all(), "Les valeurs sont la note moyenne d'anglais")`,
            hint: '`df.groupby("city")["english"].mean().sort_values(ascending=False)`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              avg_city = df.groupby("city")["english"].mean().sort_values(ascending=False)
              avg_city`}),
          exercise({title: 'Un tableau résumé', level: 2,
            task: ['Créez `summary` : une ligne par ville avec 3 colonnes : `students` (le compte), `avg_math` et `avg_hours` (moyenne des heures de révision).'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(set(["students", "avg_math", "avg_hours"]) <= set(summary.columns), "Colonnes students, avg_math, avg_hours")
              check(int(summary.loc["Nouakchott", "students"]) == int((d.city == "Nouakchott").sum()), "students est le compte par ville")
              check(abs(summary.loc["Rosso", "avg_math"] - d[d.city == "Rosso"].math.mean()) < 1e-9, "avg_math est correct")`,
            hint: '`df.groupby("city").agg(students=("name", "count"), avg_math=("math", "mean"), avg_hours=("study_hours", "mean"))`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              summary = df.groupby("city").agg(
                  students=("name", "count"),
                  avg_math=("math", "mean"),
                  avg_hours=("study_hours", "mean"),
              )
              summary.round(1)`}),
          exercise({title: 'Chiffre d’affaires par ville', level: 3,
            task: ['Joignez `sales.csv` et `products.csv`, calculez le chiffre d’affaires de chaque commande (quantité × prix unitaire), puis rangez dans `rev_city` le **chiffre d’affaires total par ville**, le plus grand d’abord.'],
            starter: 'import pandas as pd\nsales = pd.read_csv("sales.csv")\nproducts = pd.read_csv("products.csv")\n',
            check: py`
              import pandas as pd
              s = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")
              s["r"] = s.quantity * s.unit_price
              exp = s.groupby("city")["r"].sum().sort_values(ascending=False)
              check(list(rev_city.index) == list(exp.index), "Les villes dans le bon ordre")
              check(((rev_city - exp).abs() < 1e-6).all(), "Les totaux sont corrects")`,
            hint: 'merge → `full["revenue"] = …` → `groupby("city")["revenue"].sum()` → `sort_values(ascending=False)`',
            solution: py`
              import pandas as pd
              sales = pd.read_csv("sales.csv")
              products = pd.read_csv("products.csv")
              full = sales.merge(products, on="product_id", how="left")
              full["revenue"] = full["quantity"] * full["unit_price"]
              rev_city = full.groupby("city")["revenue"].sum().sort_values(ascending=False)
              rev_city`}),
          exercise({title: 'Un tableau croisé', level: 3,
            task: ['Avec les ventes jointes, construisez `grid` : un tableau croisé avec les **villes en lignes**, les **catégories en colonnes**, et la **quantité totale** dans chaque case. Remplissez les cases vides avec 0.'],
            starter: 'import pandas as pd\nfull = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")\n',
            check: py`
              import pandas as pd
              f = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")
              exp = pd.pivot_table(f, values="quantity", index="city", columns="category", aggfunc="sum", fill_value=0)
              check(sorted(grid.index) == sorted(exp.index), "Une ligne par ville")
              check(sorted(grid.columns) == sorted(exp.columns), "Une colonne par catégorie")
              check(int(grid.loc["Nouakchott", "Food"]) == int(exp.loc["Nouakchott", "Food"]), "Les valeurs sont des quantités totales")
              check(int(grid.isna().sum().sum()) == 0, "Pas de case vide (fill_value=0)")`,
            hint: '`pd.pivot_table(full, values="quantity", index="city", columns="category", aggfunc="sum", fill_value=0)`',
            solution: py`
              import pandas as pd
              full = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")
              grid = pd.pivot_table(full, values="quantity", index="city", columns="category", aggfunc="sum", fill_value=0)
              grid`})
        ]}
      ]},

      {title: 'Bilan', steps: [
        {title: 'Ce qu’il faut retenir', blocks: [
          note('ele', '- `df.groupby("clé")["col"].mean()` : découper, calculer, assembler ; un résultat par groupe.', '- `.size()` compte les lignes par groupe ; `.agg(nom=("col", "fonction"), …)` pour plusieurs statistiques. Regardez le `count` !',
            '- `pd.pivot_table(df, values=, index=, columns=, aggfunc=)` pour une grille.', '- `a.merge(b, on="clé", how="left")` ; puis cherchez les `NaN` (clés sans correspondance).')
        ]},
        {title: 'Devoir', blocks: [
          exercise({homework: true, title: 'Trois questions, trois groupby', level: 2,
            task: ['Répondez avec `groupby` sur `students.csv` :', '- `q1` : la ville qui a la **plus forte moyenne** d’heures de révision', '- `q2` : le **genre** qui a la meilleure moyenne en français (`"F"` ou `"M"`)', '- `q3` : l’âge qui compte le **plus d’élèves**'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(q1 == d.groupby("city").study_hours.mean().idxmax(), "q1 est correct")
              check(q2 == d.groupby("gender").french.mean().idxmax(), "q2 est correct")
              check(q3 == d.groupby("age").size().idxmax(), "q3 est correct")`,
            hint: 'Chacune est `df.groupby(…)[…].mean().idxmax()` ou `.size().idxmax()`.',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              q1 = df.groupby("city")["study_hours"].mean().idxmax()
              q2 = df.groupby("gender")["french"].mean().idxmax()
              q3 = df.groupby("age").size().idxmax()
              print(q1, q2, q3)`})
        ]}
      ]}
    ]
  });
})();
