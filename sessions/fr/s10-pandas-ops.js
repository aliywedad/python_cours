/* Séance 11 · pandas 2 · Filtrer, trier, calculer — Français */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's10',
    intro: 'Vous savez maintenant charger et regarder un tableau. Aujourd’hui vous lui **posez des questions** : qui ? combien ? lesquels sont les meilleurs ? Et vous **créez** de nouvelles colonnes à partir des anciennes.',
    goals: ['filtrer des lignes avec des conditions (`&`, `|`, `isin`)', 'trier avec `sort_values`, `nlargest`', 'créer des colonnes à partir de calculs, de conditions et de fonctions', 'compter des catégories avec `value_counts`'],
    parts: [
      {title: 'Filtrer des lignes', steps: [
        {title: 'Une condition sélectionne des lignes', blocks: [
          text('Filtrer en pandas marche exactement comme les masques NumPy :', '1. une condition sur une colonne, `df["city"] == "Rosso"`, donne une Series de True / False, un par ligne ;', '2. mettez-la dans `df[ … ]` et vous gardez seulement les lignes où elle vaut True.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            mask = df["city"] == "Rosso"
            print(mask.head())
            from_rosso = df[mask]
            print(len(from_rosso), "élèves de Rosso")
            from_rosso[["name", "city", "math"]]`),
          text('Lisez `df[df["city"] == "Rosso"]` ainsi : « les lignes de `df` **où** la ville vaut Rosso ». Toute comparaison marche : `==`, `!=`, `<`, `>=`…')
        ]},
        {title: 'Plusieurs conditions', blocks: [
          text('Mêmes règles qu’avec NumPy : `&` (et), `|` (ou), `~` (non), et des **parenthèses** autour de chaque condition.',
            'Pour « une de ces valeurs », `.isin([...])` est plus court que plusieurs `|`.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            strong_girls = df[(df["gender"] == "F") & (df["math"] >= 15)]
            strong_girls[["name", "math"]]`),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            north = df[df["city"].isin(["Nouadhibou", "Atar"])]
            print(north["city"].unique(), len(north))`),
          note('bug', '`df[df.math > 10 and df.age < 18]` lève une `ValueError`. Écrivez `df[(df.math > 10) & (df.age < 18)]`.')
        ]},
        {title: 'Compter avec un filtre', blocks: [
          text('Souvent on ne veut pas les lignes, seulement **combien** il y en a. L’astuce NumPy marche : `.sum()` d’une condition compte, `.mean()` donne la proportion.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print("Admis en maths :", (df["math"] >= 10).sum())
            print("Part d'admis :", round((df["math"] >= 10).mean() * 100, 1), "%")
            print("Moyenne de maths à Nouakchott :", df[df["city"] == "Nouakchott"]["math"].mean().round(2))`),
          note('ele', 'Lisez les enchaînements de gauche à droite : **filtrer** les lignes, **prendre** une colonne, **calculer**.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            print(len(df[df["rate"] > 15]))`,
            options: [{t: '2', ok: true, why: 'Seulement 2024 (22.1) et 2025 (18.8). 2023 vaut exactement 15.0, et `>` est strict.'}, {t: '3', why: '15.0 n’est pas strictement supérieur à 15.'}, {t: '11', why: 'Le filtre ne garde que les lignes qui correspondent.'}]}),
          quiz({q: 'Quelle ligne garde les élèves d’Atar **ou** de Kiffa ?', options: [
            {t: '`df[df["city"] == "Atar" or "Kiffa"]`', why: '`or` ne marche pas sur des colonnes, et la deuxième partie n’est pas une comparaison.'},
            {t: '`df[df["city"].isin(["Atar", "Kiffa"])]`', ok: true, why: '`.isin` = « fait partie de ces valeurs ».'},
            {t: '`df[df["city"] == ["Atar", "Kiffa"]]`', why: 'On ne peut pas comparer une colonne à une liste ainsi.'}
          ]}),
          quiz({q: '`df[df["city"] == "Atar"]["math"].mean()` donne…', options: [
            {t: 'La moyenne de maths de toute la classe', why: 'Le filtre passe d’abord.'}, {t: 'La moyenne de maths des élèves d’Atar', ok: true, why: 'Filtrer, prendre la colonne, calculer.'}, {t: 'Une erreur', why: 'Cet enchaînement est valide.'}]})
        ]}
      ]},

      {title: 'Trier', steps: [
        {title: 'sort_values', blocks: [
          text('`df.sort_values("colonne")` trie les lignes selon une colonne, du plus petit au plus grand. Ajoutez `ascending=False` pour le plus grand d’abord. Avec une **liste** de colonnes, pandas trie par la première, puis par la seconde à égalité.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df.sort_values("rate", ascending=False).head(3)`, {title: 'Le top 3 des années du bac'}),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.sort_values(["city", "math"], ascending=[True, False])[["city", "name", "math"]].head(8)`, {note: 'Tri par ville (A→Z), et dans chaque ville par maths (le meilleur d’abord).'})
        ]},
        {title: 'Les méthodes rendent un nouveau tableau', blocks: [
          text('Comme les méthodes des chaînes, la plupart des méthodes pandas **ne modifient pas** le tableau : elles en **rendent un nouveau**. Si vous ne rangez pas le résultat, il est perdu.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df.sort_values("rate")              # résultat perdu
            print(df["year"].iloc[0])           # toujours 2015
            df = df.sort_values("rate")         # résultat rangé
            print(df["year"].iloc[0])           # maintenant 2016, la pire année`),
          note('bug', 'Si « rien ne s’est passé » après une méthode pandas, vous avez probablement oublié `df = …`.')
        ]},
        {title: 'nlargest et nsmallest', blocks: [
          text('Pour « les n premiers » ou « les n derniers », `nlargest(n, "colonne")` et `nsmallest(n, "colonne")` sont plus courts que trier puis `head`.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print(df.nlargest(3, "study_hours")[["name", "study_hours", "math"]])
            print(df.nsmallest(3, "math")[["name", "math"]])`)
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df.sort_values("rate")
            print(df.iloc[0]["year"])`,
            options: [
              {t: '2016.0', why: '`sort_values` ne modifie pas `df`…'},
              {t: '2015.0', ok: true, why: '`sort_values` rend un nouveau tableau ; `df` est inchangé. Écrivez `df = df.sort_values("rate")` pour le garder.'},
              {t: '2024.0', why: 'Et de toute façon, sans `ascending=False`, le plus petit vient d’abord.'}
            ]}),
          quiz({q: 'Quelle ligne donne les 5 meilleures notes d’anglais, la meilleure d’abord ?', options: [
            {t: '`df.sort_values("english").head(5)`', why: 'Cela trie du plus petit au plus grand : ce sont les 5 pires.'},
            {t: '`df.nlargest(5, "english")`', ok: true, why: 'Les 5 plus grandes valeurs, la meilleure d’abord. `sort_values("english", ascending=False).head(5)` marche aussi.'},
            {t: '`df["english"].max(5)`', why: '`max` donne une seule valeur.'}
          ]})
        ]}
      ]},

      {title: 'Créer des colonnes', steps: [
        {title: 'Des calculs sur des colonnes entières', blocks: [
          text('`df["nouvelle"] = …` ajoute une colonne (ou la remplace si elle existe). Le calcul se fait **ligne par ligne**, sans boucle, comme avec NumPy.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df["failed"] = df["candidates"] - df["admitted"]
            df["rate_check"] = (df["admitted"] / df["candidates"] * 100).round(1)
            df.tail(3)`)
        ]},
        {title: 'Une moyenne sur plusieurs colonnes', blocks: [
          text('`.mean()` sur plusieurs colonnes calcule par défaut **une moyenne par colonne** (en descendant les lignes). Avec `axis=1`, il calcule **une moyenne par ligne** (à travers les colonnes) : parfait pour la moyenne d’un élève.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            subjects = ["math", "physics", "french", "english"]
            print(df[subjects].mean().round(2))           # une par matière
            df["average"] = df[subjects].mean(axis=1).round(2)   # une par élève
            df[["name"] + subjects + ["average"]].head()`),
          note('ele', '`axis=0` (par défaut) = en descendant les lignes, un résultat par **colonne**. `axis=1` = à travers les colonnes, un résultat par **ligne**.')
        ]},
        {title: 'Une colonne à partir d’une condition', blocks: [
          text('Une comparaison donne une colonne de True / False. `np.where(condition, si_vrai, si_faux)` donne une colonne de deux valeurs possibles : un `if / else` vectorisé.'),
          code(py`
            import pandas as pd
            import numpy as np
            df = pd.read_csv("students.csv")
            df["passed"] = df["math"] >= 10
            df["result"] = np.where(df["math"] >= 10, "Admis", "Ajourné")
            df[["name", "math", "passed", "result"]].head()`)
        ]},
        {title: 'apply : votre fonction sur chaque valeur', blocks: [
          text('Pour plus de deux cas, écrivez une fonction (séance 7) et appliquez-la avec `.apply()` : pandas l’appelle sur **chaque valeur** de la colonne et construit une nouvelle colonne avec les résultats.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")

            def level(g):
                if g >= 16: return "Très bien"
                if g >= 14: return "Bien"
                if g >= 12: return "Assez bien"
                if g >= 10: return "Passable"
                return "Ajourné"

            df["level"] = df["math"].apply(level)
            df[["name", "math", "level"]].head(8)`, {note: 'Remarquez : `apply(level)`, sans parenthèses après `level`. On donne la fonction elle-même, pandas l’appelle.'})
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Quelle ligne donne la moyenne de maths et de physique **de chaque élève** ?', options: [
            {t: '`df[["math", "physics"]].mean()`', why: 'Sans `axis=1`, on obtient une moyenne par matière.'},
            {t: '`df[["math", "physics"]].mean(axis=1)`', ok: true, why: '`axis=1` : à travers les colonnes, un résultat par ligne.'},
            {t: '`df["math"] + df["physics"] / 2`', why: 'Les parenthèses ! Seule la physique est divisée.'}
          ]}),
          predict({code: py`
            import pandas as pd
            import numpy as np
            s = pd.Series([12, 8, 15])
            print(" ".join(np.where(s >= 10, "A", "J")))`,
            options: [{t: 'A J A', ok: true, why: '12 ≥ 10 → A, 8 → J, 15 → A.'}, {t: 'A A A', why: '8 est sous 10.'}, {t: 'True False True', why: '`np.where` remplace True / False par les deux valeurs données.'}]}),
          predict({code: py`
            import pandas as pd
            df = pd.DataFrame({"price": [100, 250], "qty": [3, 2]})
            df["total"] = df["price"] * df["qty"]
            print(list(df["total"]))`,
            options: [{t: '[300, 500]', ok: true, why: 'Ligne par ligne : 100 × 3 et 250 × 2.'}, {t: '[800]', why: 'Un résultat par ligne, pas un total.'}, {t: '[350, 5]', why: '`*` multiplie, ligne par ligne.'}]})
        ]}
      ]},

      {title: 'Compter les catégories', steps: [
        {title: 'value_counts', blocks: [
          text('`colonne.value_counts()` compte combien de fois **chaque valeur** apparaît, de la plus fréquente à la moins fréquente. C’est le dict de comptage de mots de la séance 6, en un appel.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df["city"].value_counts()`),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print(df["city"].value_counts(normalize=True).round(2))
            print(df["city"].value_counts().idxmax())`, {note: '`normalize=True` donne des proportions ; `.idxmax()` donne la valeur la plus fréquente.'})
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Dans `sales.csv`, quelle ligne répond à « quel produit est commandé le plus souvent ? »', options: [
            {t: '`sales["product_id"].max()`', why: 'Le `max` d’un identifiant est le texte « le plus grand », pas le plus fréquent.'},
            {t: '`sales["product_id"].value_counts().idxmax()`', ok: true, why: 'Compter chaque produit, puis prendre l’étiquette du plus grand compte.'},
            {t: '`sales["quantity"].sum()`', why: 'C’est le nombre total d’articles vendus.'}
          ]}),
          predict({code: py`
            import pandas as pd
            s = pd.Series(["thé", "riz", "thé", "thé"])
            print(s.value_counts()["thé"])`,
            options: [{t: '3', ok: true, why: '« thé » apparaît 3 fois.'}, {t: '1', why: '`value_counts` compte toutes les apparitions.'}, {t: '0.75', why: 'Ce serait avec `normalize=True`.'}]})
        ]}
      ]},

      {title: 'Pratique', steps: [
        {title: 'À vous de jouer', blocks: [
          exercise({title: 'Filtrer les années du bac', level: 1,
            task: ['Créez `recent` : les lignes de `bac.csv` à partir de **2020**.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("bac.csv")\n',
            check: py`check(list(recent["year"]) == [2020, 2021, 2022, 2023, 2024, 2025], "recent contient les années 2020 à 2025")`,
            hint: '`df[df["year"] >= 2020]`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("bac.csv")
              recent = df[df["year"] >= 2020]
              recent`}),
          exercise({title: 'Trier et top 5', level: 2,
            task: ['À partir de `students.csv`, créez `top5` : les **5 meilleurs élèves en anglais**, le meilleur d’abord, avec seulement les colonnes `name` et `english`.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(list(top5.columns) == ["name", "english"], "Seulement les colonnes name et english")
              check(len(top5) == 5, "5 lignes")
              check(list(top5["english"]) == sorted(d["english"], reverse=True)[:5], "Les 5 meilleures notes, la meilleure d'abord")`,
            hint: '`df.sort_values("english", ascending=False).head(5)[["name", "english"]]`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              top5 = df.sort_values("english", ascending=False).head(5)[["name", "english"]]
              top5`}),
          exercise({title: 'La colonne moyenne', level: 2,
            task: ['Ajoutez une colonne `average` (moyenne de math, physics, french, english pour chaque élève). Puis rangez dans `n_above_12` le nombre d’élèves qui ont une moyenne d’**au moins 12**.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              a = d[["math", "physics", "french", "english"]].mean(axis=1)
              check("average" in df.columns, "df a une colonne average")
              check(((df["average"] - a).abs() < 0.01).all(), "average est correct pour chaque élève")
              check(n_above_12 == int((a >= 12).sum()), "n_above_12 est correct")`,
            hint: '`.mean(axis=1)` sur les 4 colonnes. Puis `(df["average"] >= 12).sum()`.',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              df["average"] = df[["math", "physics", "french", "english"]].mean(axis=1)
              n_above_12 = (df["average"] >= 12).sum()
              print(n_above_12)`}),
          exercise({title: 'Travailleurs et performants', level: 3,
            task: ['Combien d’élèves révisent **au moins 8 heures** par semaine **et** ont **au moins 14** en maths ? Rangez la réponse dans `n`, et leurs noms (une liste) dans `names`.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              sel = d[(d.study_hours >= 8) & (d.math >= 14)]
              check(n == len(sel), "n est correct")
              check(sorted(list(names)) == sorted(sel.name), "names est correct")`,
            hint: 'Deux conditions avec `&` et des parenthèses. `list(selection["name"])` donne les noms.',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              sel = df[(df["study_hours"] >= 8) & (df["math"] >= 14)]
              n = len(sel)
              names = list(sel["name"])
              print(n, names)`}),
          exercise({title: 'Le produit le plus populaire', level: 2,
            task: ['Dans `sales.csv`, rangez dans `top_product` le `product_id` qui apparaît dans le **plus de commandes**.'],
            starter: 'import pandas as pd\nsales = pd.read_csv("sales.csv")\n',
            check: py`
              import pandas as pd
              s = pd.read_csv("sales.csv")
              check(top_product == s["product_id"].value_counts().idxmax(), "top_product est correct")`,
            hint: '`.value_counts().idxmax()`',
            solution: py`
              import pandas as pd
              sales = pd.read_csv("sales.csv")
              top_product = sales["product_id"].value_counts().idxmax()
              print(top_product)`})
        ]}
      ]},

      {title: 'Bilan', steps: [
        {title: 'Ce qu’il faut retenir', blocks: [
          note('ele', '- Filtrer : `df[df["col"] > x]` ; combiner avec `&` `|` et des parenthèses ; `.isin([...])`.', '- Trier : `df.sort_values("col", ascending=False)` ; `nlargest(n, "col")`.',
            '- Nouvelle colonne : `df["nouvelle"] = calcul` ; `.mean(axis=1)` à travers les colonnes ; `np.where(cond, a, b)` ; `.apply(fonction)`.', '- Compter les catégories : `.value_counts()`.', '- Les méthodes rendent un **nouveau** tableau : `df = df.…` pour le garder.')
        ]},
        {title: 'Devoir', blocks: [
          exercise({homework: true, title: 'Les premiers et les derniers', level: 2,
            task: ['Avec `students.csv` et une colonne `average` (moyenne des 4 matières) :', '- `top5_names` : les noms des 5 meilleures moyennes (la meilleure d’abord)', '- `bottom5_names` : les noms des 5 plus basses moyennes (la plus basse d’abord)'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              d["a"] = d[["math", "physics", "french", "english"]].mean(axis=1)
              check(list(top5_names) == list(d.nlargest(5, "a")["name"]), "top5_names est correct")
              check(list(bottom5_names) == list(d.nsmallest(5, "a")["name"]), "bottom5_names est correct")`,
            hint: '`df.nlargest(5, "average")["name"]` et `nsmallest`.',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              df["average"] = df[["math", "physics", "french", "english"]].mean(axis=1)
              top5_names = list(df.nlargest(5, "average")["name"])
              bottom5_names = list(df.nsmallest(5, "average")["name"])
              print(top5_names)
              print(bottom5_names)`})
        ]}
      ]}
    ]
  });
})();
