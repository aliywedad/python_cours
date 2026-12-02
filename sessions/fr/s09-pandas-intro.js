/* Séance 10 · pandas 1 · Découvrir un tableau — Français */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's09',
    intro: '**pandas** est l’outil principal de l’analyse de données en Python. Un tableau s’appelle un `DataFrame`. Aujourd’hui : charger un fichier, le regarder sous tous les angles, et choisir les lignes et colonnes voulues.',
    goals: ['charger un CSV avec `pd.read_csv`', 'explorer avec `shape`, `head`, `info`, `describe`', 'sélectionner colonnes et lignes avec `[]`, `loc`, `iloc`', 'refaire le mini-projet de la séance 8 en quelques lignes'],
    parts: [
      {title: 'Votre premier DataFrame', steps: [
        {title: 'Qu’est-ce que pandas ?', blocks: [
          text('**pandas** est une bibliothèque pour les **tableaux**. Elle apporte deux objets :',
            '- un **DataFrame** : un tableau entier, avec des **colonnes** nommées et des **lignes** ;', '- une **Series** : une seule colonne (comme un tableau NumPy avec des étiquettes).',
            'Chaque ligne a une étiquette appelée l’**index** (par défaut 0, 1, 2…). pandas utilise NumPy à l’intérieur : toutes les astuces de la séance 9 (calculs sur des colonnes entières, masques) marchent ici aussi. Par convention, on l’importe sous le nom `pd`.')
        ]},
        {title: 'Charger un fichier', blocks: [
          text('`pd.read_csv("fichier.csv")` lit un fichier CSV et renvoie un DataFrame. pandas lit l’en-tête, sépare les colonnes, et **devine les types** (les nombres deviennent des nombres).'),
          code(py`
            import pandas as pd

            df = pd.read_csv("bac.csv")
            df`, {title: 'Le vrai fichier du bac, encore', note: 'La dernière ligne est juste `df` : dans un notebook, écrire une variable seule l’**affiche**. Ici elle apparaît sous forme de tableau.'}),
          note('pip', 'En séance 8, il fallait un `with open`, un `DictReader` et une boucle pour convertir chaque colonne. pandas a tout fait en une ligne.')
        ]},
        {title: 'Premier coup d’œil : shape, head, tail', blocks: [
          text('Un vrai tableau peut avoir des milliers de lignes : on ne l’affiche jamais en entier. Trois outils pour se faire une première idée :',
            '- `df.shape` : la taille, sous la forme **(lignes, colonnes)** ;', '- `df.head(n)` : les n premières lignes (5 par défaut) ;', '- `df.tail(n)` : les n dernières lignes.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print(df.shape)
            df.head()`),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.tail(3)`)
        ]},
        {title: 'info() : types et valeurs manquantes', blocks: [
          text('`df.info()` liste chaque colonne avec :', '- le nombre de valeurs **non manquantes** (s’il est inférieur au nombre de lignes, des valeurs manquent) ;', '- le **type** : `int64` (entiers), `float64` (décimaux), `object` (texte).'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.info()`),
          note('bug', 'Si une colonne de nombres affiche `object`, elle contient du **texte** (par exemple `"12,5"` ou `"absent"`). Vous apprendrez à corriger cela en séance 12.')
        ]},
        {title: 'describe() : des statistiques en une ligne', blocks: [
          text('`df.describe()` calcule, pour chaque colonne de nombres : `count`, `mean`, `std`, `min`, les **quartiles** `25%`, `50%`, `75%`, et `max`.',
            'Les quartiles coupent les valeurs triées en quatre parts égales : `25%` des valeurs sont sous le premier quartile, `50%` sous le deuxième (c’est la **médiane**), `75%` sous le troisième.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df.describe().round(1)`),
          note('ele', 'Commencez toujours une analyse par `shape`, `head()`, `info()` et `describe()`. Avant de répondre à une question, sachez **ce qu’il y a dans le tableau**.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: '`df.shape` donne `(40, 10)`. Qu’est-ce que cela signifie ?', options: [
            {t: '40 colonnes, 10 lignes', why: 'L’ordre est toujours (lignes, colonnes).'},
            {t: '40 lignes, 10 colonnes', ok: true, why: '40 élèves (lignes), 10 informations chacun (colonnes).'},
            {t: '400 cases', why: 'C’est 40 × 10, mais `shape` donne les deux tailles.'}
          ]}),
          quiz({q: 'Dans `describe()`, quelle ligne est la **médiane** ?', options: [
            {t: '`mean`', why: 'C’est la moyenne.'}, {t: '`50%`', ok: true, why: 'La moitié des valeurs est en dessous : la médiane.'}, {t: '`std`', why: 'C’est la dispersion.'}]}),
          quiz({q: '`info()` affiche `math  38 non-null  float64` pour un tableau de 40 lignes. Qu’est-ce que cela vous dit ?', options: [
            {t: '2 notes de maths manquent', ok: true, why: '38 valeurs sur 40 sont présentes.'}, {t: 'La colonne a 38 valeurs différentes', why: '« non-null » compte les valeurs présentes, pas les valeurs différentes.'}, {t: 'La colonne est du texte', why: '`float64` signifie nombres décimaux.'}]}),
          predict({code: py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            print(len(df), len(df.columns))`,
            options: [{t: '11 4', ok: true, why: '11 années (lignes), 4 colonnes : year, candidates, admitted, rate.'}, {t: '4 11', why: '`len(df)` compte les lignes.'}, {t: '44', why: 'Deux nombres sont affichés.'}]})
        ]}
      ]},

      {title: 'Sélectionner des colonnes', steps: [
        {title: 'Une colonne = une Series', blocks: [
          text('`df["nom"]` donne une colonne, sous forme de **Series**. Tous les résumés de NumPy marchent dessus : `.mean()`, `.median()`, `.std()`, `.min()`, `.max()`, `.sum()`…'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            math = df["math"]
            print(type(math))
            print(math.head())
            print("moyenne :", math.mean(), " max :", math.max())`),
          text('`df.math` est un raccourci pour `df["math"]`. Il ne marche pas si le nom contient des espaces ou des caractères spéciaux : `df["…"]` est l’habitude la plus sûre.')
        ]},
        {title: 'Plusieurs colonnes = un DataFrame', blocks: [
          text('Pour garder plusieurs colonnes, donnez une **liste** de noms : `df[["a", "b"]]`. Le résultat est un DataFrame plus petit.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            df[["name", "city", "math"]].head()`),
          note('bug', 'Deux paires de crochets : les extérieurs **sélectionnent**, les intérieurs forment une **liste**. `df["name", "city"]` donne une `KeyError`.')
        ]},
        {title: 'Noms des colonnes et valeurs uniques', blocks: [
          code(py`
            import pandas as pd
            df = pd.read_csv("students.csv")
            print(df.columns)
            print(df["city"].unique())
            print(df["city"].nunique(), "villes différentes")`),
          text('`.unique()` liste les valeurs différentes d’une colonne, `.nunique()` les compte. Très utile sur les colonnes de texte, pour voir les catégories (et repérer les fautes d’orthographe).')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Quelle ligne donne un tableau avec seulement les colonnes `name` et `math` ?', options: [
            {t: '`df["name", "math"]`', why: 'Une seule paire de crochets : pandas cherche une seule colonne appelée ("name", "math").'},
            {t: '`df[["name", "math"]]`', ok: true, why: 'Une liste de noms dans les crochets.'},
            {t: '`df.name.math`', why: 'Cela ne sélectionne pas deux colonnes.'}
          ]}),
          predict({code: py`
            import pandas as pd
            s = pd.Series([12, 8, 15])
            print(s.mean(), s.max())`,
            options: [{t: '11.666666666666666 15', ok: true, why: '(12 + 8 + 15) / 3 et la plus grande valeur.'}, {t: '35 15', why: '`.mean()` est la moyenne, pas la somme.'}, {t: '11.67 15', why: 'pandas n’arrondit pas tout seul.'}]}),
          quiz({q: 'Que donne `df["city"].nunique()` ?', options: [
            {t: 'La liste des villes', why: 'C’est `.unique()`.'}, {t: 'Le nombre de villes différentes', ok: true, why: '« n » unique : le compte.'}, {t: 'Le nombre de lignes', why: 'C’est `len(df)`.'}]})
        ]}
      ]},

      {title: 'Sélectionner des lignes', steps: [
        {title: 'iloc : par position', blocks: [
          text('`df.iloc[…]` (integer location) sélectionne des lignes par **position**, comme une liste : 0 est la première ligne, -1 la dernière, et les tranches marchent.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            print(df.iloc[0])          # la première ligne, sous forme de Series
            df.iloc[-3:]               # les 3 dernières lignes`)
        ]},
        {title: 'loc : par étiquette et par condition', blocks: [
          text('`df.loc[lignes, colonnes]` sélectionne par **étiquette**. Les lignes peuvent être une **condition** (un masque, exactement comme avec NumPy), et les colonnes un nom ou une liste de noms.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df.loc[df["year"] >= 2022, ["year", "rate"]]`),
          text('Lisez-le ainsi : « les lignes **où** year ≥ 2022, les colonnes year et rate ».')
        ]},
        {title: 'Un index qui a du sens', blocks: [
          text('Par défaut, l’index est 0, 1, 2… `set_index("colonne")` utilise une colonne comme étiquettes des lignes. Ensuite `loc` peut trouver une ligne par son sens.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            df = df.set_index("year")       # les années deviennent les étiquettes des lignes
            print(df.loc[2024])
            print(df.loc[2024, "rate"])`),
          note('ele', '`iloc` = **position** (0, 1, 2…). `loc` = **étiquette** (ou condition). Avec l’index par défaut, les deux se ressemblent ; après `set_index`, ils diffèrent.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Après `set_index("year")`, comment obtenir le taux de 2019 ?', options: [
            {t: '`df.iloc[2019, "rate"]`', why: '`iloc` utilise des positions, et il n’y a pas de position 2019.'},
            {t: '`df.loc[2019, "rate"]`', ok: true, why: '`loc` utilise des étiquettes : l’année est maintenant l’étiquette de la ligne.'},
            {t: '`df["rate"][4]`', why: 'Évitez de mélanger positions et étiquettes ainsi.'}
          ]}),
          predict({code: py`
            import pandas as pd
            df = pd.read_csv("bac.csv")
            print(len(df.loc[df["rate"] > 15]))`,
            options: [{t: '2', ok: true, why: 'Seulement 2024 (22.1) et 2025 (18.8). 2023 vaut exactement 15.0.'}, {t: '3', why: '15.0 n’est pas strictement supérieur à 15.'}, {t: '11', why: 'La condition ne garde que les lignes qui correspondent.'}]}),
          quiz({q: 'Quelle ligne donne la **première ligne** d’un DataFrame ?', options: [
            {t: '`df.iloc[0]`', ok: true, why: 'La position 0.'}, {t: '`df[0]`', why: '`df[0]` cherche une **colonne** appelée 0.'}, {t: '`df.loc[-1]`', why: 'Il n’y a pas d’étiquette -1, et -1 voudrait dire la dernière de toute façon.'}]})
        ]}
      ]},

      {title: 'Le mini-projet, en pandas', steps: [
        {title: 'La séance 8 en 6 lignes', blocks: [
          text('Rappelez-vous le mini-projet de la séance 8 : environ 30 lignes avec `csv`, des boucles et des accumulateurs. Le voici avec pandas.'),
          code(py`
            import pandas as pd
            df = pd.read_csv("bac.csv")

            print("Années :", len(df))
            print("Taux moyen :", df["rate"].mean().round(1))
            print("Meilleure année :", df.loc[df["rate"].idxmax(), "year"])
            print("Pire année :", df.loc[df["rate"].idxmin(), "year"])
            print("Total des candidats :", df["candidates"].sum())`),
          text('`.idxmax()` donne l’**étiquette** de la ligne où se trouve le maximum (comme `argmax` en NumPy, mais avec l’index). Ensuite `df.loc[cette_étiquette, "year"]` lit l’année de cette ligne.'),
          note('owl', 'Comparez avec votre code de la séance 8. Mêmes réponses ? Combien de lignes vous a-t-il fallu ?')
        ]}
      ]},

      {title: 'Pratique', steps: [
        {title: 'À vous de jouer', blocks: [
          exercise({title: 'Charger et mesurer', level: 1,
            task: ['Chargez `students.csv` dans `df`. Rangez le nombre de lignes dans `n_rows` et le nombre de colonnes dans `n_cols`.'],
            starter: 'import pandas as pd\n',
            check: py`
              check(n_rows == 40, "n_rows vaut 40")
              check(n_cols == 10, "n_cols vaut 10")`,
            hint: '`n_rows, n_cols = df.shape`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              n_rows, n_cols = df.shape
              print(n_rows, n_cols)`}),
          exercise({title: 'Cinq nombres', level: 2,
            task: ['À partir de `students.csv`, calculez : `avg_math` (moyenne), `med_math` (médiane), `best_english` (max d’anglais), `total_hours` (somme de study_hours), `n_cities` (nombre de villes différentes).'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(abs(avg_math - d.math.mean()) < 1e-9, "avg_math est correct")
              check(med_math == d.math.median(), "med_math est correct")
              check(best_english == d.english.max(), "best_english est correct")
              check(total_hours == d.study_hours.sum(), "total_hours est correct")
              check(n_cities == 6, "n_cities vaut 6")`,
            hint: '`df["math"].mean()`, `.median()`, `.max()`, `.sum()`, `.nunique()`.',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              avg_math = df["math"].mean()
              med_math = df["math"].median()
              best_english = df["english"].max()
              total_hours = df["study_hours"].sum()
              n_cities = df["city"].nunique()
              print(avg_math, med_math, best_english, total_hours, n_cities)`}),
          exercise({title: 'Un sous-tableau', level: 2,
            task: ['Créez `small` : seulement les colonnes `name`, `city` et `math`, pour les **10 premiers** élèves.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              check(list(small.columns) == ["name", "city", "math"], "small a les colonnes name, city, math (dans cet ordre)")
              check(len(small) == 10, "small a 10 lignes")
              check(small.iloc[0]["name"] == "Aminata", "Il commence par le premier élève")`,
            hint: '`df[["name", "city", "math"]].head(10)`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              small = df[["name", "city", "math"]].head(10)
              small`}),
          exercise({title: 'Les élèves de Rosso', level: 2,
            task: ['Avec `loc`, créez `rosso` : les lignes des élèves de **Rosso**, avec seulement les colonnes `name` et `math`.'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(list(rosso.columns) == ["name", "math"], "Seulement les colonnes name et math")
              check(len(rosso) == int((d.city == "Rosso").sum()), "Une ligne par élève de Rosso")`,
            hint: '`df.loc[df["city"] == "Rosso", ["name", "math"]]`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              rosso = df.loc[df["city"] == "Rosso", ["name", "math"]]
              rosso`}),
          exercise({title: 'Qui est le meilleur en maths ?', level: 3,
            task: ['Rangez dans `best` le **nom** de l’élève qui a la meilleure note de maths (le premier en cas d’égalité).'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students.csv")\n',
            check: py`
              import pandas as pd
              d = pd.read_csv("students.csv")
              check(best == d.loc[d.math.idxmax(), "name"], "best est le bon nom")`,
            hint: '`df.loc[df["math"].idxmax(), "name"]`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students.csv")
              best = df.loc[df["math"].idxmax(), "name"]
              print(best)`})
        ]}
      ]},

      {title: 'Bilan', steps: [
        {title: 'Ce qu’il faut retenir', blocks: [
          note('ele', '- `import pandas as pd` ; `df = pd.read_csv("fichier.csv")`. Un DataFrame = un tableau ; une Series = une colonne.', '- Explorer : `df.shape`, `df.head()`, `df.info()`, `df.describe()`.',
            '- Une colonne : `df["col"]`. Plusieurs : `df[["a", "b"]]`. `.unique()`, `.nunique()`.', '- Lignes : `df.iloc[pos]` (position), `df.loc[étiquette_ou_condition, colonnes]` (étiquette).', '- `.idxmax()` / `.idxmin()` trouvent **où** est le max / le min.')
        ]},
        {title: 'Devoir', blocks: [
          exercise({homework: true, title: '5 observations', level: 2,
            task: ['Explorez `sales.csv` (commandes d’une boutique imaginaire) avec `shape`, `head`, `info`, `describe`, `unique`…', 'Puis **affichez 5 phrases** sur les données, chacune avec un nombre. Exemple : `Il y a 110 commandes.`'],
            starter: 'import pandas as pd\nsales = pd.read_csv("sales.csv")\n',
            check: py`
              lines = [l for l in OUTPUT.split("\n") if l.strip() and any(c.isdigit() for c in l) and len(l.split()) >= 3]
              check(len(lines) >= 5, "Au moins 5 phrases affichées contiennent un nombre (" + str(len(lines)) + " trouvées)")`,
            hint: 'Idées : nombre de commandes, première et dernière date, nombre de villes, plus grande quantité, quantité moyenne.',
            solution: py`
              import pandas as pd
              sales = pd.read_csv("sales.csv")
              print(f"Il y a {len(sales)} commandes.")
              print(f"Les commandes vont du {sales['date'].min()} au {sales['date'].max()}.")
              print(f"Les clients viennent de {sales['city'].nunique()} villes.")
              print(f"La plus grosse commande a {sales['quantity'].max()} articles.")
              print(f"En moyenne, une commande a {sales['quantity'].mean():.1f} articles.")`})
        ]}
      ]}
    ]
  });
})();
