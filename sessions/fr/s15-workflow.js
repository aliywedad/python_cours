/* Séance 16 · La démarche complète — Français */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's15',
    intro: 'Tout ensemble. D’abord la **méthode**, puis une **analyse guidée complète** du début à la fin. Ensuite vous commencez **votre** projet final.',
    goals: ['suivre les 6 étapes d’une analyse : **question → charger → nettoyer → explorer → graphique → conclure**', 'écrire des questions auxquelles les données peuvent répondre', 'commencer votre projet final'],
    parts: [
      {title: 'Les 6 étapes', steps: [
        {title: 'Une méthode, pas une recette', blocks: [
          text('Toute analyse de données, petite ou grande, suit le même chemin :',
            '| Étape | Ce que vous faites | Outils |', '|---|---|---|',
            '| 1. Question | Écrire précisément ce que vous voulez savoir | une phrase |',
            '| 2. Charger | Lire les données et les regarder | `read_csv`, `head`, `info` |',
            '| 3. Nettoyer | Corriger types, valeurs manquantes, doublons, texte | séance 12 |',
            '| 4. Explorer | Filtrer, regrouper, calculer | séances 11, 13 |',
            '| 5. Graphique | Montrer la réponse | séances 14, 15 |',
            '| 6. Conclure | Répondre en une phrase, avec des chiffres, et dire les limites | une phrase |'),
          text('C’est plus une boucle qu’une ligne : en explorant, on découvre souvent un nouveau problème de nettoyage, ou une meilleure question. C’est normal.')
        ]},
        {title: 'De bonnes questions', blocks: [
          text('Tout commence par la question. Une bonne question d’analyse est :',
            '- **précise** : on sait quand on y a répondu ;', '- **possible** avec les colonnes qu’on a ;', '- **utile** à quelqu’un (un enseignant, un commerçant, un lecteur).',
            '| Trop vague | Mieux |', '|---|---|',
            '| « Et la boutique ? » | « Quelle catégorie de produits rapporte le plus, et est-ce pareil dans chaque ville ? » |',
            '| « Les élèves sont-ils bons ? » | « Quelle part des élèves a au moins 10 en maths, par ville ? » |',
            '| « Pourquoi les gens achètent-ils du thé ? » | (Les données ne disent pas **pourquoi** : aucune information sur les motivations.) |'),
          note('ele', 'Les données répondent à **quoi**, **combien**, **où**, **quand**. Rarement à **pourquoi**.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Laquelle est une **bonne** question d’analyse ?', options: [
            {t: '« Et la boutique ? »', why: 'Trop vague : on ne peut pas savoir quand on y a répondu.'},
            {t: '« Quelle catégorie de produits rapporte le plus, et est-ce pareil dans chaque ville ? »', ok: true, why: 'Précise, possible avec nos colonnes, et la réponse peut être un chiffre et un graphique.'},
            {t: '« Pourquoi les gens achètent-ils du thé ? »', why: 'Les données ne peuvent pas dire pourquoi.'}
          ]}),
          quiz({q: 'Vous explorez et vous trouvez une ville écrite de deux façons. Que faites-vous ?', options: [
            {t: 'L’ignorer', why: 'Vos comptes par ville seraient faux.'}, {t: 'Revenir à l’étape de nettoyage, corriger, et le noter', ok: true, why: 'La méthode est une boucle : on revient en arrière quand on découvre un problème.'}, {t: 'Supprimer cette ville', why: 'Vous perdriez de vraies données.'}]})
        ]}
      ]},

      {title: 'Une analyse guidée : la boutique', steps: [
        {title: '1 · La question', blocks: [
          note('pip', '**Question :** « Le commerçant veut préparer son stock de juillet. Quelles **catégories** se vendent le plus, comment les ventes ont-elles **évolué** de janvier à juin, et **Nouakchott** est-elle différente des autres villes ? »'),
          teacher('Faire cette partie en direct, environ 30 minutes. Demandez à la classe de prédire chaque réponse avant d’exécuter la cellule.')
        ]},
        {title: '2 · Charger et regarder', blocks: [
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv", parse_dates=["date"])
            products = pd.read_csv("products.csv")
            print(sales.shape, products.shape)
            print(sales.dtypes)
            sales.head()`)
        ]},
        {title: '3 · Nettoyer et préparer', blocks: [
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv", parse_dates=["date"])
            products = pd.read_csv("products.csv")

            print("manquantes dans sales :", sales.isna().sum().sum())
            print("commandes en double :", sales["order_id"].duplicated().sum())

            full = sales.merge(products, on="product_id", how="left")
            print("commandes sans info produit :", full["product"].isna().sum())
            print(full[full["product"].isna()])

            full = full.dropna(subset=["product"])           # 1 commande sur 110 : on la retire, et on le DIT
            full["revenue"] = full["quantity"] * full["unit_price"]
            full["month"] = full["date"].dt.month
            full["area"] = full["city"].where(full["city"] == "Nouakchott", "Autres villes")
            print(full.shape)`, {note: '`.where(condition, autre)` garde la valeur là où la condition est vraie, et met `autre` ailleurs.'}),
          note('ele', 'Notez chaque décision : « 1 commande avec un produit inconnu (P13) a été retirée. »')
        ]},
        {title: '4 · Explorer', blocks: [
          code(py`
            import pandas as pd
            full = pd.read_csv("sales.csv", parse_dates=["date"]).merge(pd.read_csv("products.csv"), on="product_id").assign(
                revenue=lambda d: d["quantity"] * d["unit_price"], month=lambda d: d["date"].dt.month)
            full["area"] = full["city"].where(full["city"] == "Nouakchott", "Autres villes")

            by_cat = full.groupby("category")["revenue"].sum().sort_values(ascending=False)
            print((by_cat / by_cat.sum() * 100).round(1))
            print()
            print(full.groupby("month")["revenue"].sum())
            print()
            pd.pivot_table(full, values="revenue", index="category", columns="area", aggfunc="sum").round(0)`, {note: '`.assign(...)` crée des colonnes dans un enchaînement ; `merge` sans `how` est une jointure « inner ».'}),
          note('owl', 'La part de Food est-elle la même à Nouakchott et ailleurs ? Calculez-la à partir du tableau avant de regarder le graphique.')
        ]},
        {title: '5 · Graphique', blocks: [
          code(py`
            import pandas as pd
            import matplotlib.pyplot as plt
            full = pd.read_csv("sales.csv", parse_dates=["date"]).merge(pd.read_csv("products.csv"), on="product_id").assign(
                revenue=lambda d: d["quantity"] * d["unit_price"], month=lambda d: d["date"].dt.month)

            fig, (a1, a2) = plt.subplots(1, 2, figsize=(11, 3.8))
            by_cat = full.groupby("category")["revenue"].sum().sort_values()
            a1.barh(by_cat.index, by_cat.values, color=["#3776ab" if c == "Food" else "#b9c0cc" for c in by_cat.index])
            a1.set_title("L'alimentation rapporte l'essentiel", loc="left", fontweight="bold")
            a1.set_xlabel("Chiffre d'affaires janv.-juin 2026 (MRU)")

            per_month = full.groupby("month")["revenue"].sum()
            a2.plot(per_month.index, per_month.values, marker="o", color="#3776ab")
            a2.set_ylim(0, per_month.max() * 1.2)
            a2.set_xticks(range(1, 7), ["janv", "févr", "mars", "avr", "mai", "juin"])
            a2.set_title("Chiffre d'affaires mensuel", loc="left", fontweight="bold")
            for a in (a1, a2):
                a.spines["top"].set_visible(False)
                a.spines["right"].set_visible(False)
            plt.tight_layout()
            plt.show()`)
        ]},
        {title: '6 · Conclure', blocks: [
          note('ele', '**Réponse :** l’alimentation représente **les trois quarts** du chiffre d’affaires (75 %) au premier semestre 2026 : c’est la priorité du stock de juillet. C’est vrai à Nouakchott (74 %) comme dans les autres villes (78 %), et Nouakchott passe environ la moitié des commandes. Le chiffre d’affaires mensuel saute beaucoup (d’environ 5 600 MRU en mai à 25 000 en avril) sans tendance claire.',
            '**Limites :** seulement 6 mois, environ 110 commandes (un petit échantillon), données imaginaires ; une commande retirée (produit inconnu).'),
          text('Une bonne conclusion : une phrase par question, **avec des chiffres**, puis les **limites** : ce qui pourrait rendre la conclusion fausse, ou moins sûre.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Pourquoi écrire les **limites** ?', options: [
            {t: 'Pour paraître modeste', why: 'C’est une question d’honnêteté et d’utilité.'},
            {t: 'Pour que le lecteur sache jusqu’où on peut faire confiance à la conclusion', ok: true, why: 'Avec 110 commandes sur 6 mois, une « tendance » peut être due au hasard. Le dire fait partie d’une bonne analyse.'},
            {t: 'Les enseignants aiment ça', why: 'Les lecteurs en ont besoin, pas seulement les enseignants.'}
          ]}),
          quiz({q: 'Une commande avait un produit inconnu. Qu’avons-nous fait ?', options: [
            {t: 'Nous lui avons inventé un prix', why: 'N’inventez jamais de données.'}, {t: 'Nous l’avons retirée et l’avons noté', ok: true, why: '1 commande sur 110 : une petite décision documentée.'}, {t: 'Nous l’avons gardée avec un chiffre d’affaires de 0', why: 'Cela cacherait le problème dans les totaux.'}]})
        ]}
      ]},

      {title: 'Votre projet final', steps: [
        {title: 'Le cahier des charges', blocks: [
          text('Seul ou en binôme, analysez **un jeu de données** et présentez-le à la prochaine séance (5 minutes).',
            '### Ce que vous rendez', '1. **3 questions** sur les données', '2. Le **nettoyage** effectué (et pourquoi)', '3. Les **réponses**, avec `groupby` / filtres', '4. **3 à 4 graphiques** qui suivent les règles de la séance 15', '5. Une **conclusion** : une phrase par question, avec des chiffres, et les limites'),
          text('### Jeux de données possibles', '- `bac.csv` (réel) + vos propres recherches sur le bac', '- `students.csv` ou `students_dirty.csv` (partir du fichier sale : plus de travail, plus de points)', '- `sales.csv` + `products.csv`', '- tout CSV que vous trouvez (portails de données ouvertes, votre école, un club, une boutique…), **à valider avec l’enseignant**'),
          teacher('Barème proposé (projet final = 40 % de la note du cours) :', '| Critère | Points |', '|---|---|', '| Questions claires et réalisables | 3 |', '| Nettoyage fait et expliqué | 4 |', '| Analyse correcte (filtres, groupby, merge) | 5 |', '| Graphiques : bon type, titre = message, axes nommés et honnêtes | 5 |', '| Conclusion avec chiffres et limites | 3 |', '| **Total** | **20** |')
        ]},
        {title: 'Commencez ici', blocks: [
          exercise({title: 'Squelette du projet', level: 3,
            task: ['Remplissez ce squelette avec **votre** projet. Le correcteur vérifie seulement la structure : au moins 3 questions affichées, une étape de nettoyage, un `groupby`, et au moins un graphique avec un titre.', 'Votre code est enregistré dans ce navigateur : revenez et continuez à la maison.'],
            starter: py`
              import pandas as pd
              import matplotlib.pyplot as plt

              # 1. QUESTIONS
              print("Q1 : ...")
              print("Q2 : ...")
              print("Q3 : ...")

              # 2. CHARGER
              df = pd.read_csv("students_dirty.csv")

              # 3. NETTOYER (et afficher ce que vous avez changé)

              # 4. EXPLORER (groupby, filtres)

              # 5. GRAPHIQUE (titre = message)

              # 6. CONCLURE
              print("R1 : ...")
              `,
            check: py`
              import matplotlib.pyplot as plt
              qs = [l for l in OUTPUT.split("\n") if l.strip().startswith("Q") and "..." not in l]
              check(len(qs) >= 3, "3 vraies questions sont affichées (lignes qui commencent par Q, sans '...')")
              check(any(w in CODE for w in ["dropna", "fillna", "drop_duplicates", "to_numeric", ".str.", "to_datetime"]), "Il y a une étape de nettoyage")
              check("groupby" in CODE or "pivot_table" in CODE, "Il y a un groupby ou un pivot_table")
              axes = plt.gcf().get_axes()
              check(len(axes) >= 1 and any((a.get_title() + a.get_title("left")) for a in axes), "Il y a au moins un graphique avec un titre")`,
            hint: 'Reprenez l’analyse guidée ci-dessus comme modèle, étape par étape.',
            solution: py`
              import pandas as pd
              import matplotlib.pyplot as plt

              print("Q1 : Quelle ville a la meilleure moyenne ?")
              print("Q2 : Les élèves qui révisent plus ont-ils de meilleures notes ?")
              print("Q3 : Y a-t-il un écart entre filles et garçons en français ?")

              df = pd.read_csv("students_dirty.csv")
              n0 = len(df)
              df = df.drop_duplicates()
              df["city"] = df["city"].str.strip().str.title()
              df["gender"] = df["gender"].str.upper()
              df["french"] = pd.to_numeric(df["french"].str.replace(",", "."), errors="coerce")
              df.loc[df["math"] > 20, "math"] = float("nan")
              print(f"Nettoyage : {n0 - len(df)} doublons retirés, villes et genre harmonisés, 1 note impossible retirée")

              df["average"] = df[["math", "physics", "french", "english"]].mean(axis=1)
              by_city = df.groupby("city")["average"].agg(["count", "mean"]).round(1)
              print(by_city)
              r = df["study_hours"].corr(df["average"])
              by_gender = df.groupby("gender")["french"].mean().round(1)

              plt.scatter(df["study_hours"], df["average"], color="#3776ab")
              plt.title("Plus d'heures de révision, de meilleures moyennes", loc="left")
              plt.xlabel("Heures de révision par semaine")
              plt.ylabel("Moyenne / 20")

              print(f"R1 : {by_city['mean'].idxmax()} a la meilleure moyenne, mais certaines villes ont très peu d'élèves.")
              print(f"R2 : oui, corrélation {r:.2f}.")
              print(f"R3 : filles {by_gender['F']} contre garçons {by_gender['M']} en français.")`})
        ]}
      ]}
    ]
  });
})();
