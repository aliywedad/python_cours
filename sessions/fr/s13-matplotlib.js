/* Séance 14 · Graphiques avec Matplotlib — Français */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's13',
    intro: 'Un tableau répond à des questions précises. Un **graphique** montre la forme des données en une seconde : une tendance, un écart, une valeur bizarre. Aujourd’hui : les quatre graphiques que vous utiliserez 90 % du temps.',
    goals: ['tracer une **courbe**, des **barres**, un **histogramme** et un **nuage de points**', 'ajouter un titre, des noms d’axes et une source', 'choisir le bon graphique selon la question', 'tracer directement depuis pandas, et mettre plusieurs graphiques côte à côte'],
    parts: [
      {title: 'Votre premier graphique', steps: [
        {title: 'Pourquoi des graphiques ?', blocks: [
          text('Regardez les 11 taux du bac : `7.5, 5.9, 8.0, 12.9, 7.3, 14.5, 8.0, 12.0, 15.0, 22.1, 18.8`. Le taux monte-t-il ? Avec des nombres, il faut lire et comparer dans sa tête. Avec un graphique, l’œil voit la **forme** tout de suite.',
            '**Matplotlib** est la bibliothèque de graphiques de base de Python (pandas et Seaborn l’utilisent à l’intérieur). Par convention : `import matplotlib.pyplot as plt`. La recette est toujours la même :', '1. tracer (`plt.plot`, `plt.bar`…) ;', '2. décorer (titre, noms d’axes…) ;', '3. afficher (`plt.show()`).')
        ]},
        {title: 'Une courbe dans le temps', blocks: [
          text('`plt.plot(x, y)` trace une **courbe** qui passe par les points (x, y) : parfait pour quelque chose qui évolue **dans le temps**.'),
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("bac.csv")
            plt.plot(df["year"], df["rate"])
            plt.show()`, {title: 'Le taux d’admission au bac', note: 'Le graphique apparaît sous le code. Le premier import de matplotlib prend quelques secondes.'}),
          note('owl', 'Que **voyez-vous** en deux secondes ? Écrivez une phrase avant de continuer.')
        ]},
        {title: 'Un graphique doit s’expliquer tout seul', blocks: [
          text('Un graphique sans explications oblige le lecteur à deviner. Chaque graphique a besoin :',
            '- d’un **titre** : idéalement le **message** (« …a presque triplé… »), pas seulement le sujet ;', '- de **noms d’axes**, avec les **unités** (%, MRU, élèves…) ;', '- d’un **axe honnête** : pour des montants et des taux, l’axe y commence en général à **0** ;', '- de la **source** des données.'),
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("bac.csv")
            plt.figure(figsize=(8, 4))
            plt.plot(df["year"], df["rate"], marker="o", color="#3776ab")
            plt.title("Le taux d'admission au bac a presque triplé entre 2015 et 2024")
            plt.xlabel("Année")
            plt.ylabel("Admis (% des candidats)")
            plt.ylim(0, 25)
            plt.grid(alpha=0.3)
            plt.figtext(0.01, -0.04, "Source : rimdata, résultats nationaux du bac", fontsize=8, color="gray")
            plt.show()`),
          text('`figsize=(largeur, hauteur)` fixe la taille en pouces ; `marker="o"` dessine les points ; `ylim(0, 25)` fixe l’axe ; `grid` ajoute un quadrillage léger.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Pourquoi `plt.ylim(0, 25)` ?', options: [
            {t: 'Pour que ce soit plus joli', why: 'C’est une question d’honnêteté, pas de beauté.'},
            {t: 'Pour que l’axe commence à 0 et que les évolutions soient montrées à leur vraie taille', ok: true, why: 'Sans cela, Matplotlib zoome sur les données, ce qui peut faire paraître énorme une petite évolution.'},
            {t: 'Parce qu’un taux ne peut pas dépasser 25', why: 'Il le pourrait ; 25 laisse juste de la place au-dessus de la plus grande valeur.'}
          ]}),
          quiz({q: 'Quel est le meilleur **titre** de graphique ?', options: [
            {t: '« Graphique 1 »', why: 'Ne dit rien.'}, {t: '« Taux du bac »', why: 'Seulement le sujet.'}, {t: '« Le taux d’admission au bac a presque triplé entre 2015 et 2024 »', ok: true, why: 'Le titre dit quoi voir ; le graphique le prouve.'}]}),
          quiz({q: 'Que trace `plt.plot(x, y)` ?', options: [
            {t: 'Des barres', why: 'C’est `plt.bar`.'}, {t: 'Une courbe qui passe par les points (x, y)', ok: true, why: 'Idéal pour une évolution dans le temps.'}, {t: 'Seulement des points séparés', why: 'C’est `plt.scatter`.'}]})
        ]}
      ]},

      {title: 'Quatre graphiques', steps: [
        {title: 'Les barres : comparer des catégories', blocks: [
          text('`plt.bar(catégories, valeurs)` trace des barres verticales ; `plt.barh` des barres horizontales, plus faciles à lire quand les noms sont longs. **Triez** les barres : le classement devient évident.'),
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            avg = df.groupby("city")["math"].mean().sort_values()

            plt.figure(figsize=(7, 4))
            plt.barh(avg.index, avg.values, color="#3776ab")
            plt.title("Note moyenne de maths par ville")
            plt.xlabel("Note sur 20")
            plt.xlim(0, 20)
            plt.show()`)
        ]},
        {title: 'L’histogramme : la répartition des valeurs', blocks: [
          text('Un **histogramme** découpe les valeurs en intervalles appelés **classes** (bins : 0–2, 2–4…) et dessine une barre avec le nombre de valeurs de chaque classe. Il montre la **forme** d’une répartition : centrée ? étalée ? deux groupes ?'),
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            plt.figure(figsize=(7, 4))
            plt.hist(df["math"], bins=range(0, 22, 2), color="#f2c230", edgecolor="white")
            plt.axvline(10, color="#d6453d", linestyle="--", label="moyenne requise")
            plt.title("Répartition des notes de maths")
            plt.xlabel("Note sur 20")
            plt.ylabel("Nombre d'élèves")
            plt.legend()
            plt.show()`),
          note('bug', 'Un diagramme en barres compare des **catégories** ; un histogramme montre la répartition d’**une colonne de nombres**. Ils se ressemblent mais répondent à des questions différentes.')
        ]},
        {title: 'Le nuage de points : y a-t-il un lien ?', blocks: [
          text('`plt.scatter(x, y)` dessine un **point** par ligne, avec deux colonnes de nombres. Il répond à : « ces deux choses vont-elles ensemble ? »',
            'La **corrélation** (entre -1 et 1) le mesure en un nombre : proche de 1 = elles montent ensemble ; proche de 0 = pas de lien ; proche de -1 = l’une monte quand l’autre descend.'),
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            plt.figure(figsize=(6, 4))
            plt.scatter(df["study_hours"], df["math"], alpha=0.7, color="#3776ab")
            plt.title("Les élèves qui révisent plus ont souvent de meilleures notes")
            plt.xlabel("Heures de révision par semaine")
            plt.ylabel("Note de maths")
            plt.show()

            print("corrélation :", df["study_hours"].corr(df["math"]).round(2))`),
          note('bug', '**Corrélation n’est pas causalité.** Peut-être que les élèves qui révisent plus ont aussi plus d’aide à la maison. Un graphique montre un lien, pas une cause.')
        ]},
        {title: 'Quel graphique ?', blocks: [
          text('Choisissez le graphique à partir de la **question** :',
            '| Question | Graphique |', '|---|---|', '| Comment ça évolue **dans le temps** ? | courbe |', '| Comment se comparent des **catégories** ? | barres (triées) |', '| Comment les valeurs sont-elles **réparties** ? | histogramme |', '| Deux nombres **vont-ils ensemble** ? | nuage de points |')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Vous voulez montrer le **nombre de commandes par ville** dans `sales.csv`. Quel graphique ?', options: [
            {t: 'Courbe', why: 'Les villes n’ont pas d’ordre dans le temps : une ligne entre elles ne veut rien dire.'},
            {t: 'Barres', ok: true, why: 'Comparer des catégories → des barres, triées de préférence.'},
            {t: 'Nuage de points', why: 'Il faut deux colonnes de nombres.'},
            {t: 'Histogramme', why: 'Un histogramme montre la répartition d’une colonne de nombres.'}
          ]}),
          quiz({q: 'Vous voulez savoir si les **élèves plus âgés** ont de **meilleures notes**. Quel graphique ?', options: [
            {t: 'Nuage de points : âge contre note', ok: true, why: 'Deux colonnes de nombres, on cherche un lien.'},
            {t: 'Courbe des notes', why: 'Les élèves ne sont pas dans un ordre de temps.'},
            {t: 'Une barre par élève', why: '40 barres : impossible de lire le lien.'}
          ]}),
          quiz({q: 'Une corrélation de 0.5 entre heures de révision et notes signifie…', options: [
            {t: 'Réviser cause les bonnes notes', why: 'Corrélation n’est pas causalité.'}, {t: 'Les élèves qui révisent plus ont tendance à avoir de meilleures notes', ok: true, why: 'Un lien positif, décrit honnêtement.'}, {t: 'Il n’y a pas de lien', why: '0.5 est un lien positif net.'}]})
        ]}
      ]},

      {title: 'Graphiques avec pandas, et plusieurs graphiques', steps: [
        {title: 'df.plot()', blocks: [
          text('pandas a un raccourci : `series.plot(kind=…)` ou `df.plot(kind=…)` trace directement avec Matplotlib, en utilisant l’index comme x. `kind` peut valoir `"line"`, `"bar"`, `"barh"`, `"hist"`, `"scatter"`.'),
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            sales = pd.read_csv("sales.csv", parse_dates=["date"])
            per_month = sales.groupby(sales["date"].dt.month)["quantity"].sum()
            per_month.plot(kind="bar", color="#3776ab", figsize=(7, 3.5), title="Articles vendus par mois (2026)")
            plt.xlabel("Mois")
            plt.ylabel("Articles")
            plt.show()`)
        ]},
        {title: 'Plusieurs graphiques côte à côte', blocks: [
          text('`fig, (ax1, ax2) = plt.subplots(1, 2)` crée une figure avec **1 ligne et 2 colonnes** de graphiques. Chaque graphique est un objet « axes » : on trace avec `ax1.plot(…)`, `ax1.bar(…)`, et on décore avec `ax1.set_title(…)`, `ax1.set_ylim(…)`.'),
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("bac.csv")
            fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 3.5))
            ax1.bar(df["year"], df["candidates"], color="#b9c0cc")
            ax1.set_title("Candidats")
            ax2.plot(df["year"], df["rate"], marker="o", color="#3776ab")
            ax2.set_title("Taux d'admission (%)")
            ax2.set_ylim(0, 25)
            plt.tight_layout()
            plt.show()`),
          note('pip', 'Les candidats restent autour de 45 000–53 000, alors que le taux bouge beaucoup. Deux graphiques, deux histoires différentes.')
        ]},
        {title: 'Enregistrer un graphique', blocks: [
          text('`plt.savefig("nom.png")` enregistre le graphique en image, pour le mettre dans un rapport ou une présentation. Appelez-le **avant** `plt.show()`.'),
          code(py`
            import matplotlib.pyplot as plt
            plt.plot([1, 2, 3], [2, 4, 3])
            plt.title("Test")
            plt.savefig("my_chart.png", dpi=150, bbox_inches="tight")
            print("enregistré")`, {note: 'Sur votre ordinateur, le PNG apparaît à côté de votre notebook.'})
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: '`fig, (a, b, c) = plt.subplots(1, 3)` crée…', options: [
            {t: '3 graphiques côte à côte', ok: true, why: '1 ligne, 3 colonnes.'}, {t: '3 graphiques les uns sous les autres', why: 'Ce serait `plt.subplots(3, 1)`.'}, {t: 'Un graphique avec 3 courbes', why: '`subplots` crée plusieurs graphiques séparés.'}]}),
          quiz({q: 'Avec un objet axes `ax`, comment mettre le titre ?', options: [
            {t: '`ax.title("…")`', why: 'Pour les objets axes, la méthode commence par `set_`.'}, {t: '`ax.set_title("…")`', ok: true, why: '`set_title`, `set_xlabel`, `set_ylim`…'}, {t: '`plt.title(ax, "…")`', why: '`plt.title` prend seulement le texte.'}]})
        ]}
      ]},

      {title: 'Pratique', steps: [
        {title: 'À vous de jouer', blocks: [
          exercise({title: 'Les candidats dans le temps', level: 1,
            task: ['Tracez une **courbe** du nombre de `candidates` par année à partir de `bac.csv`, avec un **titre** et les deux **noms d’axes**.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\ndf = pd.read_csv("bac.csv")\n',
            check: py`
              import matplotlib.pyplot as plt
              ax = plt.gca()
              check(len(ax.get_lines()) >= 1, "Il y a une courbe sur le graphique")
              check((ax.get_title() + ax.get_title("left")) != "", "Le graphique a un titre")
              check(ax.get_xlabel() != "" and ax.get_ylabel() != "", "Les deux axes ont un nom")`,
            hint: '`plt.plot(...)`, `plt.title(...)`, `plt.xlabel(...)`, `plt.ylabel(...)`.',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("bac.csv")
              plt.plot(df["year"], df["candidates"], marker="o")
              plt.title("Nombre de candidats au bac, 2015-2025")
              plt.xlabel("Année")
              plt.ylabel("Candidats")`}),
          exercise({title: 'Les commandes par ville', level: 2,
            task: ['Tracez un diagramme en **barres** avec le nombre de commandes par ville de `sales.csv`, trié, avec un titre.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\nsales = pd.read_csv("sales.csv")\n',
            check: py`
              import matplotlib.pyplot as plt
              ax = plt.gca()
              check(len(ax.patches) == 5, "5 barres (une par ville)")
              check((ax.get_title() + ax.get_title("left")) != "", "Le graphique a un titre")`,
            hint: '`counts = sales["city"].value_counts()` puis `plt.bar(counts.index, counts.values)` (ou `plt.barh`).',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              sales = pd.read_csv("sales.csv")
              counts = sales["city"].value_counts().sort_values()
              plt.barh(counts.index, counts.values, color="#3776ab")
              plt.title("Nouakchott passe la plupart des commandes")
              plt.xlabel("Nombre de commandes")`}),
          exercise({title: 'Les notes d’anglais', level: 2,
            task: ['Tracez un **histogramme** des notes d’anglais de `students.csv`, avec des classes de 2 points (0–2, 2–4, … 18–20), un titre et des noms d’axes.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import matplotlib.pyplot as plt
              ax = plt.gca()
              check(len(ax.patches) == 10, "10 classes de 2 points")
              check((ax.get_title() + ax.get_title("left")) != "" and ax.get_xlabel() != "", "Un titre et un nom pour l'axe x")`,
            hint: '`plt.hist(df["english"], bins=range(0, 22, 2))`',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("students.csv")
              plt.hist(df["english"], bins=range(0, 22, 2), edgecolor="white")
              plt.title("Répartition des notes d'anglais")
              plt.xlabel("Note sur 20")
              plt.ylabel("Élèves")`}),
          exercise({title: 'Français contre anglais', level: 3,
            task: ['Tracez un **nuage de points** de `french` (x) contre `english` (y), avec les noms d’axes. Puis calculez leur corrélation dans `r`.', 'Les élèves bons dans une langue ont-ils tendance à l’être dans l’autre ?'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              d = pd.read_csv("students.csv")
              ax = plt.gca()
              check(len(ax.collections) >= 1, "Il y a un nuage de points")
              check(ax.get_xlabel() != "" and ax.get_ylabel() != "", "Les deux axes ont un nom")
              check(abs(r - d.french.corr(d.english)) < 1e-9, "r est la corrélation")`,
            hint: '`plt.scatter(df["french"], df["english"])` et `df["french"].corr(df["english"])`',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("students.csv")
              plt.scatter(df["french"], df["english"], alpha=0.7)
              plt.xlabel("Note de français")
              plt.ylabel("Note d'anglais")
              r = df["french"].corr(df["english"])
              plt.title(f"Notes de français et d'anglais (r = {r:.2f})")`})
        ]}
      ]},

      {title: 'Bilan', steps: [
        {title: 'Ce qu’il faut retenir', blocks: [
          note('ele', '- `import matplotlib.pyplot as plt` ; `plt.plot`, `plt.bar` / `barh`, `plt.hist`, `plt.scatter` ; puis `plt.show()`.', '- Toujours : un titre (le message), des noms d’axes avec unités, un axe honnête, la source.',
            '- Temps → courbe. Catégories → barres (triées). Répartition → histogramme. Lien → nuage de points.', '- `plt.subplots(1, n)` pour plusieurs graphiques ; `ax.set_title`. `plt.savefig` pour enregistrer.', '- Corrélation n’est **pas** causalité.')
        ]},
        {title: 'Devoir', blocks: [
          exercise({homework: true, title: 'Trois graphiques, un jeu de données', level: 2,
            task: ['Avec `sales.csv` joint à `products.csv`, faites **trois** graphiques **différents** (par exemple : chiffre d’affaires par catégorie, articles par mois, répartition des quantités), côte à côte avec `plt.subplots(1, 3)`. Chacun doit avoir un titre.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\nfull = pd.read_csv("sales.csv", parse_dates=["date"]).merge(pd.read_csv("products.csv"), on="product_id", how="left")\nfull["revenue"] = full["quantity"] * full["unit_price"]\n',
            check: py`
              import matplotlib.pyplot as plt
              axes = plt.gcf().get_axes()
              check(len(axes) >= 3, "Au moins 3 graphiques dans la figure")
              check(all((a.get_title() + a.get_title("left")) != "" for a in axes), "Chaque graphique a un titre")`,
            hint: '`fig, (a1, a2, a3) = plt.subplots(1, 3, figsize=(14, 4))`, puis `a1.bar(...)`, `a1.set_title(...)`…',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              full = pd.read_csv("sales.csv", parse_dates=["date"]).merge(pd.read_csv("products.csv"), on="product_id", how="left")
              full["revenue"] = full["quantity"] * full["unit_price"]

              fig, (a1, a2, a3) = plt.subplots(1, 3, figsize=(14, 4))
              rev = full.groupby("category")["revenue"].sum().sort_values()
              a1.barh(rev.index, rev.values)
              a1.set_title("Chiffre d'affaires par catégorie (MRU)")
              per_month = full.groupby(full["date"].dt.month)["quantity"].sum()
              a2.plot(per_month.index, per_month.values, marker="o")
              a2.set_title("Articles vendus par mois")
              a3.hist(full["quantity"], bins=10)
              a3.set_title("Articles par commande")
              plt.tight_layout()`})
        ]}
      ]}
    ]
  });
})();
