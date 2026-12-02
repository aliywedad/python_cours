/* Séance 15 · Seaborn et raconter une histoire — Français */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's14',
    intro: 'Seaborn trace des graphiques statistiques en une ligne. Mais un graphique n’est pas terminé quand il est tracé : il est terminé quand le lecteur **comprend le message**. Aujourd’hui, les deux.',
    goals: ['tracer avec Seaborn : `barplot`, `boxplot`, `histplot`, `scatterplot`, `heatmap`', 'séparer un graphique par groupe avec `hue`', 'lire une **boîte à moustaches**', 'transformer un graphique par défaut en graphique clair : **un message, épurer, mettre en valeur**'],
    parts: [
      {title: 'Seaborn', steps: [
        {title: 'Ce que Seaborn apporte', blocks: [
          text('**Seaborn** est construit sur Matplotlib. Il prend un **DataFrame** et des **noms de colonnes**, et calcule lui-même les statistiques (moyennes, comptes, dispersions). Ses graphiques sont beaux par défaut.',
            'La forme est toujours la même : `sns.type(data=df, x="colonne", y="colonne", hue="colonne")`. Par convention : `import seaborn as sns`. On peut toujours utiliser `plt.title`, `plt.xlabel`… sur un graphique Seaborn.')
        ]},
        {title: 'barplot : une moyenne par groupe, avec son incertitude', blocks: [
          code(py`
            import seaborn as sns
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            sns.barplot(data=df, x="city", y="math")
            plt.title("Note moyenne de maths par ville")
            plt.show()`, {note: 'Le premier `import seaborn` le télécharge (environ 10 s).'}),
          text('Seaborn calcule lui-même la **moyenne par ville**. Les petits traits noirs montrent l’**incertitude** : un long trait signifie « avec d’autres élèves, cette moyenne pourrait être assez différente ». Les petits groupes ont de longs traits.'),
          note('pip', 'Regardez Atar : un seul élève, donc pas de trait du tout. Le graphique rappelle que cette barre n’est pas fiable, exactement ce qu’on a dit sur le `count` en séance 13.')
        ]},
        {title: 'boxplot : la dispersion de chaque groupe', blocks: [
          text('Une **boîte à moustaches** (boxplot) résume la répartition d’un groupe en quelques repères :',
            '- la **boîte** contient les 50 % de valeurs du milieu (du 1ᵉʳ au 3ᵉ quartile) ;', '- le **trait dans** la boîte est la **médiane** ;', '- les **moustaches** vont jusqu’aux plus petites et plus grandes valeurs habituelles ;', '- les **points** au-delà sont des valeurs inhabituelles (valeurs aberrantes).',
            'Elle compare des **dispersions**, pas seulement des moyennes.'),
          code(py`
            import seaborn as sns
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            sns.boxplot(data=df, x="gender", y="math", color="#f2c230")
            plt.title("Notes de maths par genre")
            plt.show()`)
        ]},
        {title: 'hue : une couleur par groupe', blocks: [
          text('`hue="colonne"` colore les marques par groupe et ajoute une légende. Cela ajoute une troisième information à un graphique à deux axes.'),
          code(py`
            import seaborn as sns
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            sns.scatterplot(data=df, x="study_hours", y="math", hue="gender")
            plt.title("Heures de révision et note de maths")
            plt.show()`),
          code(py`
            import seaborn as sns
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            sns.histplot(data=df, x="french", hue="gender", bins=range(0, 22, 2), multiple="dodge")
            plt.show()`, {note: '`multiple="dodge"` met les barres des deux groupes côte à côte.'})
        ]},
        {title: 'heatmap : toutes les corrélations d’un coup', blocks: [
          text('`df.corr()` calcule la corrélation de **chaque paire** de colonnes de nombres. `sns.heatmap` montre ce tableau en couleurs : plus c’est foncé, plus le lien est fort. `annot=True` écrit les nombres.'),
          code(py`
            import seaborn as sns
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("students.csv")
            corr = df[["math", "physics", "french", "english", "study_hours"]].corr()
            sns.heatmap(corr, annot=True, fmt=".2f", cmap="Blues", vmin=0, vmax=1)
            plt.title("Corrélations")
            plt.show()`),
          note('owl', 'Quelle matière est la plus liée aux heures de révision ? Quelles deux matières vont le plus ensemble ?')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Dans une boîte à moustaches, le trait au milieu de la boîte est…', options: [
            {t: 'la moyenne', why: 'Les boîtes à moustaches utilisent la médiane.'}, {t: 'la médiane', ok: true, why: 'La moitié des valeurs est en dessous, la moitié au-dessus.'}, {t: 'le maximum', why: 'Le maximum est au bout de la moustache du haut (ou un point aberrant).'}]}),
          quiz({q: 'Que fait `hue="gender"` dans un graphique Seaborn ?', options: [
            {t: 'Il colore les marques selon le genre, avec une légende', ok: true, why: 'Une couleur par groupe.'}, {t: 'Il filtre pour garder un seul genre', why: 'Toutes les lignes sont gardées.'}, {t: 'Il trie par genre', why: 'Il ne trie pas.'}]}),
          quiz({q: 'Dans un `barplot`, une barre a un très long trait noir. Qu’est-ce que cela signifie ?', options: [
            {t: 'Ce groupe a la meilleure moyenne', why: 'Le trait parle d’incertitude, pas de la valeur.'}, {t: 'Cette moyenne est incertaine (peu de valeurs, ou très différentes)', ok: true, why: 'Prudence avant d’en tirer des conclusions.'}, {t: 'Il y a une erreur dans les données', why: 'Pas forcément.'}]})
        ]}
      ]},

      {title: 'Du graphique au message', steps: [
        {title: 'Le graphique par défaut', blocks: [
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("bac.csv")
            df.plot(x="year", y=["candidates", "admitted", "rate"], kind="bar")
            plt.show()`, {title: 'Avant'}),
          note('owl', 'Quel est le message de ce graphique ? Difficile à dire : le taux (≈ 20) est invisible à côté des candidats (≈ 50 000), il y a trois couleurs, une légende à décoder, et pas de titre.')
        ]},
        {title: 'Trois règles', blocks: [
          text('### 1. Un graphique, un message', 'Décidez **ce que le lecteur doit retenir**, puis ne montrez que cela. Deux messages ? Deux graphiques.',
            '### 2. Épurer', 'Retirez ce qui n’aide pas : cadres, couleurs en trop, la légende si on peut étiqueter directement, trop de graduations.',
            '### 3. Mettre en valeur', 'Du gris pour le contexte, **une couleur** pour ce qui compte. Et faites du **titre le message**, pas le sujet.')
        ]},
        {title: 'Le graphique « après »', blocks: [
          code(py`
            import matplotlib.pyplot as plt
            import pandas as pd

            df = pd.read_csv("bac.csv")
            fig, ax = plt.subplots(figsize=(8, 4))
            ax.plot(df["year"], df["rate"], color="#b9c0cc", linewidth=2.5)
            ax.scatter([2015, 2024], [7.5, 22.1], color="#3776ab", s=60, zorder=3)
            ax.annotate("7.5 %", (2015, 7.5), xytext=(0, -18), textcoords="offset points", ha="center", color="#3776ab", fontweight="bold")
            ax.annotate("22.1 %", (2024, 22.1), xytext=(0, 10), textcoords="offset points", ha="center", color="#3776ab", fontweight="bold")
            ax.set_title("Le taux d'admission au bac a presque triplé entre 2015 et 2024", loc="left", fontsize=13, fontweight="bold")
            ax.set_ylim(0, 25)
            ax.set_ylabel("% des candidats admis")
            for side in ["top", "right"]:
                ax.spines[side].set_visible(False)
            fig.text(0.01, -0.03, "Source : rimdata, résultats nationaux du bac 2015-2025", fontsize=8, color="gray")
            plt.show()`, {title: 'Après'}),
          text('Ce qui a changé : une seule série (le taux), une courbe grise pour le contexte, les deux points importants en **bleu** avec des **étiquettes directes** (pas de légende), un titre qui **énonce** le résultat, plus de cadre en haut et à droite, la source.'),
          note('ele', 'Du gris pour le contexte, une couleur pour le point, des étiquettes directes, un titre qui **énonce** le résultat. Le lecteur comprend en 3 secondes.')
        ]},
        {title: 'Un message honnête', blocks: [
          text('Un titre-message doit être **vrai** pour les données. Avant d’écrire « triplé », vérifiez : 7.5 → 22.1 fait × 2.9, donc « presque triplé » est juste.',
            'Soyez aussi prudent avec les **camemberts** : l’œil compare mal les angles. Ils peuvent marcher avec 2–3 parts très différentes ; sinon, des barres triées sont plus claires.'),
          note('bug', 'Un axe tronqué, une période choisie sur mesure, un effet 3D : des façons classiques de tromper, exprès ou non. Votre graphique doit résister à un lecteur sceptique.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Quel est le meilleur titre pour le graphique « après » ?', options: [
            {t: '« Taux du bac »', why: 'C’est le sujet : le lecteur doit encore trouver le message.'},
            {t: '« Taux d’admission au bac, 2015–2025 »', why: 'Mieux, mais toujours un sujet.'},
            {t: '« Le taux d’admission au bac a presque triplé entre 2015 et 2024 »', ok: true, why: 'Il **dit** quoi voir. Le graphique en est la preuve.'}
          ]}),
          quiz({q: 'Vous voulez montrer que l’**alimentation** (Food) rapporte l’essentiel du chiffre d’affaires de la boutique. Meilleur choix ?', options: [
            {t: 'Un camembert à 4 parts', why: 'Les parts sont difficiles à comparer.'},
            {t: 'Des barres horizontales triées, Food en couleur et les autres en gris', ok: true, why: 'Facile à comparer, et la mise en valeur rend le message évident.'},
            {t: 'Une courbe par catégorie au fil des mois', why: 'Cela répond à une autre question : l’évolution du chiffre d’affaires.'}
          ]}),
          quiz({q: 'Pourquoi retirer la légende et écrire les étiquettes à côté des données ?', options: [
            {t: 'Les légendes sont interdites', why: 'Elles ne le sont pas ; elles demandent juste un effort.'}, {t: 'Le lecteur n’a pas à faire des allers-retours entre la légende et le graphique', ok: true, why: 'Moins d’effort, compréhension plus rapide.'}, {t: 'Cela agrandit le graphique', why: 'La taille n’est pas la question.'}]})
        ]}
      ]},

      {title: 'Pratique', steps: [
        {title: 'À vous de jouer', blocks: [
          exercise({title: 'Une boîte à moustaches Seaborn', level: 1,
            task: ['Tracez une **boîte à moustaches** de `study_hours` par `city` à partir de `students.csv`, avec un titre.'],
            starter: 'import seaborn as sns\nimport matplotlib.pyplot as plt\nimport pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import matplotlib.pyplot as plt
              ax = plt.gca()
              check(len(ax.get_xticklabels()) == 6, "Une boîte par ville (6)")
              check((ax.get_title() + ax.get_title("left")) != "", "Le graphique a un titre")`,
            hint: '`sns.boxplot(data=df, x="city", y="study_hours")` puis `plt.title(...)`',
            solution: py`
              import seaborn as sns
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("students.csv")
              sns.boxplot(data=df, x="city", y="study_hours")
              plt.title("Heures de révision par semaine, par ville")`}),
          exercise({title: 'Mettre une barre en valeur', level: 2,
            task: ['Tracez le **chiffre d’affaires par catégorie** de la boutique en barres horizontales triées. Coloriez **Food** en `"#3776ab"` et toutes les autres barres en gris `"#b9c0cc"`. Écrivez un **titre-message**.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\nfull = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")\nfull["revenue"] = full["quantity"] * full["unit_price"]\nrev = full.groupby("category")["revenue"].sum().sort_values()\n',
            check: py`
              import matplotlib.pyplot as plt
              import matplotlib.colors as mc
              ax = plt.gca()
              bars = ax.patches
              check(len(bars) == 4, "4 barres")
              cols = [mc.to_hex(b.get_facecolor()) for b in bars]
              check(cols.count("#3776ab") == 1, "Exactement une barre est bleue")
              check(cols.count("#b9c0cc") == 3, "Les 3 autres sont grises")
              check(len(ax.get_title() + ax.get_title("left")) > 15, "Un vrai titre-message (une phrase)")`,
            hint: 'Construisez une liste de couleurs : `colors = ["#3776ab" if c == "Food" else "#b9c0cc" for c in rev.index]`, puis `plt.barh(rev.index, rev.values, color=colors)`.',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              full = pd.read_csv("sales.csv").merge(pd.read_csv("products.csv"), on="product_id", how="left")
              full["revenue"] = full["quantity"] * full["unit_price"]
              rev = full.groupby("category")["revenue"].sum().sort_values()
              colors = ["#3776ab" if c == "Food" else "#b9c0cc" for c in rev.index]
              plt.barh(rev.index, rev.values, color=colors)
              plt.title("L'alimentation rapporte les trois quarts du chiffre d'affaires", loc="left")
              plt.xlabel("Chiffre d'affaires, janv.-juin 2026 (MRU)")
              ax = plt.gca()
              ax.spines["top"].set_visible(False)
              ax.spines["right"].set_visible(False)`}),
          exercise({title: 'Réparer le graphique moche', level: 3,
            task: ['Le code ci-dessous fait un mauvais graphique du **nombre de candidats au bac**. Améliorez-le :', '- un titre-message (une phrase)', '- un axe y qui commence à **0**', '- retirer les bords du haut et de droite', '- une seule couleur, et un nom pour l’axe y'],
            starter: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("bac.csv")
              plt.bar(df["year"], df["candidates"], color=["red", "green", "blue", "orange", "purple", "pink", "cyan", "brown", "gray", "olive", "gold"])
              plt.ylim(40000, 54000)
              `,
            check: py`
              import matplotlib.pyplot as plt
              import matplotlib.colors as mc
              ax = plt.gca()
              check(ax.get_ylim()[0] == 0, "L'axe y commence à 0")
              check(len(set(mc.to_hex(b.get_facecolor()) for b in ax.patches)) == 1, "Toutes les barres ont une seule couleur")
              check(len(ax.get_title() + ax.get_title("left")) > 15, "Un titre-message")
              check(not ax.spines["top"].get_visible() and not ax.spines["right"].get_visible(), "Bords du haut et de droite retirés")
              check(ax.get_ylabel() != "", "Un nom pour l'axe y")`,
            hint: '`plt.ylim(0, 60000)`, une seule `color=`, `ax = plt.gca()` puis `ax.spines["top"].set_visible(False)`.',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("bac.csv")
              plt.bar(df["year"], df["candidates"], color="#b9c0cc")
              plt.ylim(0, 60000)
              plt.title("Entre 45 000 et 53 000 candidats chaque année", loc="left")
              plt.ylabel("Candidats")
              ax = plt.gca()
              ax.spines["top"].set_visible(False)
              ax.spines["right"].set_visible(False)`,
            explain: ['Avec un axe qui commençait à 40 000, 2025 avait l’air de valoir **quatre fois** 2015. Depuis 0, on voit la vérité : le nombre de candidats est assez **stable**. L’histoire est dans le **taux**, pas dans le nombre de candidats.']})
        ]}
      ]},

      {title: 'Bilan', steps: [
        {title: 'Ce qu’il faut retenir', blocks: [
          note('ele', '- Seaborn : `sns.barplot / boxplot / histplot / scatterplot(data=df, x=, y=, hue=)`, `sns.heatmap(df.corr())`.', '- Boîte à moustaches : boîte = les 50 % du milieu, trait = médiane, points = valeurs aberrantes.',
            '- Un graphique, un message. **Épurer**, **mettre en valeur** une chose, et faire du **titre le message**.', '- Vérifier que le message est vrai et l’axe honnête.')
        ]},
        {title: 'Devoir', blocks: [
          exercise({homework: true, title: 'Un graphique, un message', level: 3,
            task: ['Choisissez **une** question sur `students.csv` ou `sales.csv`. Faites **un** graphique qui y répond, en suivant les 3 règles. Affichez la question et la réponse en une phrase chacune.'],
            starter: 'import matplotlib.pyplot as plt\nimport pandas as pd\n',
            check: py`
              import matplotlib.pyplot as plt
              ax = plt.gca()
              check(len(ax.get_title() + ax.get_title("left")) > 15, "Le graphique a un titre-message")
              check(len([l for l in OUTPUT.split("\n") if l.strip()]) >= 2, "La question et la réponse sont affichées")`,
            hint: 'Exemple de question : « Les élèves qui révisent plus ont-ils de meilleures notes en maths ? » → nuage de points, mise en valeur, titre.',
            solution: py`
              import matplotlib.pyplot as plt
              import pandas as pd
              df = pd.read_csv("students.csv")
              print("Question : les élèves qui révisent plus ont-ils de meilleures notes en maths ?")
              r = df["study_hours"].corr(df["math"])
              print(f"Réponse : oui, le lien est modéré (corrélation {r:.2f}).")
              plt.scatter(df["study_hours"], df["math"], color="#3776ab", alpha=0.7)
              plt.title("Plus d'heures de révision, de meilleures notes (en moyenne)", loc="left")
              plt.xlabel("Heures de révision par semaine")
              plt.ylabel("Note de maths / 20")
              ax = plt.gca()
              ax.spines["top"].set_visible(False)
              ax.spines["right"].set_visible(False)`})
        ]}
      ]}
    ]
  });
})();
